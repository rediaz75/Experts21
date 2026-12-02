// Server-side only: every Claude API call happens here, inside a Netlify Function.
// The API key is read from the ANTHROPIC_API_KEY environment variable by the SDK and never reaches the browser.
import Anthropic from "@anthropic-ai/sdk";
import prompts from "./generated/prompts.mjs";

const EFFORTS = new Set(["low", "medium", "high", "xhigh", "max"]);
const EFFORT = EFFORTS.has(process.env.CLAUDE_EFFORT) ? process.env.CLAUDE_EFFORT : "medium";
const MAX_TOKENS = 64000; // streamed, so long answers don't hit HTTP timeouts
const MAX_CONSULT_CALLS = 3; // round 1, reconciliation, red team
const MAX_EXPERTS_PER_CALL = 8;
const NOT_CONSULTABLE = new Set(["orchestrator", "team-architect"]);

export const agentIds = () => Object.keys(prompts.agents);
export const expertIds = () => agentIds().filter((id) => !NOT_CONSULTABLE.has(id));

export function createClient(options = {}) {
  return new Anthropic({ maxRetries: 3, ...options });
}

// Two cached system blocks: the research library (identical for every agent, so one cache entry per model
// is shared by all agents on that model), then the agent's own prompt, skills and knowledge folder.
function systemFor(agentId) {
  return [
    { type: "text", text: prompts.library, cache_control: { type: "ephemeral" } },
    { type: "text", text: prompts.agents[agentId].system, cache_control: { type: "ephemeral" } },
  ];
}

function addUsage(total, model, usage = {}) {
  const u = (total[model] ||= { calls: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
  u.calls += 1;
  u.input += usage.input_tokens || 0;
  u.output += usage.output_tokens || 0;
  u.cacheRead += usage.cache_read_input_tokens || 0;
  u.cacheWrite += usage.cache_creation_input_tokens || 0;
}

async function callClaude(client, agentId, messages, usage, tools) {
  const stream = client.beta.messages.stream({
    model: prompts.agents[agentId].modelId,
    max_tokens: MAX_TOKENS,
    system: systemFor(agentId),
    messages,
    ...(tools ? { tools } : {}),
    thinking: { type: "adaptive" },
    output_config: { effort: EFFORT },
    // If a model declines for policy reasons, the API retries on its default fallback model.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
  });
  const message = await stream.finalMessage();
  addUsage(usage, message.model || prompts.agents[agentId].modelId, message.usage);
  return message;
}

const textOf = (message) =>
  message.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n\n")
    .trim();

function finish(message) {
  if (message.stop_reason === "refusal") {
    const why = message.stop_details?.explanation ? ` (${message.stop_details.explanation})` : "";
    return `The model declined to answer this request${why}. Try rephrasing the question.`;
  }
  const text = textOf(message);
  if (message.stop_reason === "max_tokens") return `${text}\n\n*(Answer cut off at the length limit.)*`;
  return text || "(No answer was returned.)";
}

/** One expert answers the conversation directly. */
export async function askAgent(client, agentId, messages) {
  if (!prompts.agents[agentId]) throw new Error(`Unknown agent '${agentId}'`);
  const usage = {};
  const message = await callClaude(client, agentId, messages, usage);
  return { answer: finish(message), usage };
}

const consultTool = () => ({
  name: "consult_experts",
  description:
    "Run one round of expert consultations in parallel. Each entry names an expert agent id and gives it a " +
    "self-contained brief. Returns every expert's full answer. Put all experts for a round in one call.",
  strict: true,
  input_schema: {
    type: "object",
    additionalProperties: false,
    required: ["consultations"],
    properties: {
      consultations: {
        type: "array",
        description: `One entry per expert, at most ${MAX_EXPERTS_PER_CALL}.`,
        items: {
          type: "object",
          additionalProperties: false,
          required: ["agent", "brief"],
          properties: {
            agent: { type: "string", enum: expertIds(), description: "Expert agent id, e.g. fractional-cfo" },
            brief: { type: "string", description: "Self-contained brief: the question, context, constraints, what to return" },
          },
        },
      },
    },
  },
});

/**
 * "Ask the whole team": the orchestrator plans, calls consult_experts (experts run in parallel on their own
 * models), reconciles, and writes one combined answer. `onStep` receives progress so the UI can show it.
 */
export async function askTeam(client, messages, onStep = async () => {}) {
  const usage = {};
  const steps = [];
  const tools = [consultTool()];
  const convo = [...messages];
  let consultCalls = 0;

  for (let turn = 0; turn < 8; turn++) {
    const message = await callClaude(client, "orchestrator", convo, usage, tools);
    // Keep the whole assistant turn (thinking blocks included) unchanged for the next request.
    convo.push({ role: "assistant", content: message.content });

    if (message.stop_reason === "pause_turn") continue;
    const calls = message.content.filter((b) => b.type === "tool_use");
    if (message.stop_reason !== "tool_use" || calls.length === 0) {
      return { answer: finish(message), steps, usage };
    }

    const results = [];
    for (const call of calls) {
      if (call.name !== "consult_experts") {
        results.push({ type: "tool_result", tool_use_id: call.id, is_error: true, content: `Unknown tool ${call.name}.` });
        continue;
      }
      if (consultCalls >= MAX_CONSULT_CALLS) {
        results.push({
          type: "tool_result", tool_use_id: call.id, is_error: true,
          content: `Limit of ${MAX_CONSULT_CALLS} consultation rounds reached. Write the final combined answer now.`,
        });
        continue;
      }
      const list = Array.isArray(call.input?.consultations) ? call.input.consultations : [];
      const valid = list.filter((c) => c && expertIds().includes(c.agent) && typeof c.brief === "string" && c.brief.trim());
      if (valid.length === 0) {
        results.push({ type: "tool_result", tool_use_id: call.id, is_error: true, content: "No valid consultations. Use expert ids from the team directory and give each a brief." });
        continue;
      }
      consultCalls += 1;
      const round = consultCalls;
      const batch = valid.slice(0, MAX_EXPERTS_PER_CALL).map((c) => {
        const step = { round, agent: c.agent, brief: c.brief, status: "running", answer: "" };
        steps.push(step);
        return step;
      });
      await onStep(steps);

      const answers = await Promise.all(
        batch.map(async (step) => {
          try {
            const message = await callClaude(client, step.agent, [{ role: "user", content: step.brief }], usage);
            step.answer = finish(message);
            step.status = "done";
          } catch (err) {
            step.answer = `Error: ${err?.message || err}`;
            step.status = "error";
          }
          await onStep(steps);
          return `## ${step.agent}${step.status === "error" ? " (failed)" : ""}\n\n${step.answer}`;
        }),
      );
      const skipped = valid.length > MAX_EXPERTS_PER_CALL ? `\n\n(Only the first ${MAX_EXPERTS_PER_CALL} experts were run.)` : "";
      results.push({ type: "tool_result", tool_use_id: call.id, content: answers.join("\n\n---\n\n") + skipped });
    }
    convo.push({ role: "user", content: results });
  }
  throw new Error("The orchestrator did not finish within the turn limit.");
}
