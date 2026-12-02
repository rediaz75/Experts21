// A tiny stand-in for the Claude Messages API, used by the tests (no real API key or spending needed).
// It streams server-sent events like the real API and records every request so tests can inspect them.
//   - Orchestrator with tools, first turn  -> calls consult_experts (fractional-cfo + red-team-reviewer)
//   - Orchestrator after tool results       -> a final combined answer
//   - Any other agent                       -> "Answer from <agent> on <model>"
import http from "node:http";

export function startMockAnthropic() {
  const requests = [];
  const server = http.createServer((req, res) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      const body = JSON.parse(raw || "{}");
      requests.push({ url: req.url, headers: req.headers, body });
      const key = req.headers["x-api-key"] || (req.headers.authorization || "").replace(/^Bearer /, "");
      if (key !== "test-key") {
        res.writeHead(401, { "content-type": "application/json" });
        return res.end(JSON.stringify({ type: "error", error: { type: "authentication_error", message: "invalid x-api-key" } }));
      }
      const agentText = body.system?.[1]?.text || "";
      const agent = (agentText.match(/\.claude\/agents\/([a-z0-9-]+)\.md/) || [])[1] || "unknown";
      const last = body.messages.at(-1);
      const hasToolResult = Array.isArray(last.content) && last.content.some((b) => b.type === "tool_result");

      let blocks, stop;
      if (body.tools?.length && !hasToolResult) {
        blocks = [
          { type: "thinking", thinking: "", signature: "sig" },
          {
            type: "tool_use",
            id: "toolu_1",
            name: "consult_experts",
            input: {
              consultations: [
                { agent: "fractional-cfo", brief: "Brief for Simone" },
                { agent: "red-team-reviewer", brief: "Brief for Vera" },
              ],
            },
          },
        ];
        stop = "tool_use";
      } else if (body.tools?.length) {
        const results = last.content.map((b) => b.content).join("\n");
        blocks = [{ type: "text", text: `## Recommendation\nCombined team answer.\n\nEXPERT INPUT SEEN:\n${results}` }];
        stop = "end_turn";
      } else {
        blocks = [{ type: "text", text: `Answer from ${agent} on ${body.model}` }];
        stop = "end_turn";
      }

      res.writeHead(200, { "content-type": "text/event-stream" });
      const send = (type, data) => res.write(`event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`);
      send("message_start", {
        message: {
          id: `msg_${requests.length}`, type: "message", role: "assistant", model: body.model, content: [],
          stop_reason: null, stop_sequence: null,
          usage: { input_tokens: 100, output_tokens: 1, cache_read_input_tokens: 25000, cache_creation_input_tokens: 0 },
        },
      });
      blocks.forEach((b, index) => {
        if (b.type === "text") {
          send("content_block_start", { index, content_block: { type: "text", text: "" } });
          send("content_block_delta", { index, delta: { type: "text_delta", text: b.text } });
        } else if (b.type === "thinking") {
          send("content_block_start", { index, content_block: { type: "thinking", thinking: "", signature: "" } });
          send("content_block_delta", { index, delta: { type: "signature_delta", signature: b.signature } });
        } else {
          send("content_block_start", { index, content_block: { type: "tool_use", id: b.id, name: b.name, input: {} } });
          send("content_block_delta", { index, delta: { type: "input_json_delta", partial_json: JSON.stringify(b.input) } });
        }
        send("content_block_stop", { index });
      });
      send("message_delta", { delta: { stop_reason: stop, stop_sequence: null }, usage: { output_tokens: 50 } });
      send("message_stop", {});
      res.end();
    });
  });
  return new Promise((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve({ url: `http://127.0.0.1:${server.address().port}`, requests, close: () => server.close() })),
  );
}
