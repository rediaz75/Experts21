// Run with: npm test   (regenerates the team data, then runs these tests against a mock Claude API)
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { startMockAnthropic } from "./mock-anthropic.mjs";
import { createClient, agentIds, expertIds } from "../server/experts.mjs";
import { runJob } from "../server/run-job.mjs";
import { checkMessages } from "../server/http.mjs";
import team from "../src/generated/team.json" with { type: "json" };

let mock;
const memoryStore = () => {
  const data = new Map();
  const writes = [];
  return { data, writes, setJSON: async (k, v) => (data.set(k, v), writes.push(v)), get: async (k) => data.get(k) };
};
const client = () => createClient({ apiKey: "test-key", baseURL: mock.url, maxRetries: 0 });

before(async () => (mock = await startMockAnthropic()));
after(() => mock.close());

test("roster is read from the repo with personas, models and knowledge", () => {
  assert.ok(team.agents.length >= 10 && team.agents.length <= 50);
  for (const a of team.agents) {
    assert.ok(a.name && a.voice && a.workingStyle, `${a.id} persona`);
    assert.match(a.modelId, /^claude-/);
  }
  const elena = team.agents.find((a) => a.id === "orchestrator");
  assert.equal(elena.name, "Elena");
  assert.ok(team.agents.every((a) => Array.isArray(a.knowledgeFiles)), "every agent lists its knowledge files");
  assert.ok(!expertIds().includes("orchestrator"));
  assert.deepEqual(agentIds().sort(), team.agents.map((a) => a.id).sort());
});

test("one expert: answers on its own model with cached library + agent prompt", async () => {
  const store = memoryStore();
  mock.requests.length = 0;
  const job = await runJob(store, { jobId: "job-agent-000000001", mode: "agent", agent: "fractional-cfo", messages: [{ role: "user", content: "Runway?" }] }, client());
  assert.equal(job.status, "done", job.error);
  assert.equal(job.answer, "Answer from fractional-cfo on claude-opus-5-5");
  const req = mock.requests[0];
  assert.equal(req.body.model, "claude-opus-5-5");
  assert.equal(req.body.system.length, 2);
  assert.ok(req.body.system.every((b) => b.cache_control?.type === "ephemeral"));
  assert.match(req.body.system[0].text, /docs\/01-market\.md/);
  assert.match(req.body.system[1].text, /Simone/);
  assert.match(req.body.system[1].text, /SKILL: financial-modeling/);
  assert.equal(req.body.fallbacks, "default");
  assert.match(req.headers["anthropic-beta"], /server-side-fallback-2026-07-01/);
  assert.deepEqual(req.body.thinking, { type: "adaptive" });
  assert.equal(store.data.get("job-agent-000000001").status, "done");
});

test("whole team: orchestrator consults experts in parallel on their own models, then combines", async () => {
  const store = memoryStore();
  mock.requests.length = 0;
  const job = await runJob(store, { jobId: "job-team-0000000001", mode: "team", messages: [{ role: "user", content: "Should we launch with home services first?" }] }, client());
  assert.equal(job.status, "done", job.error);
  assert.match(job.answer, /Combined team answer/);
  assert.match(job.answer, /Answer from fractional-cfo on claude-opus-5-5/);
  assert.match(job.answer, /Answer from red-team-reviewer on claude-opus-5-5/);
  assert.deepEqual(job.steps.map((s) => [s.agent, s.status, s.round]), [["fractional-cfo", "done", 1], ["red-team-reviewer", "done", 1]]);

  const orchestratorCalls = mock.requests.filter((r) => r.body.tools);
  assert.equal(orchestratorCalls.length, 2);
  assert.match(orchestratorCalls[0].body.system[1].text, /# Your knowledge folder \(knowledge\/orchestrator\/\)/, "orchestrator sees its knowledge folder");
  const second = orchestratorCalls[1].body.messages;
  assert.equal(second.at(-2).role, "assistant");
  assert.ok(second.at(-2).content.some((b) => b.type === "thinking"), "thinking blocks are passed back unchanged");
  assert.equal(second.at(-1).content[0].tool_use_id, "toolu_1");
  // Progress was saved while experts were running.
  assert.ok(store.writes.some((w) => w.steps?.some((s) => s.status === "running")));
  assert.ok(job.usage["claude-opus-5-5"].calls >= 4);
});

test("a bad API key becomes a readable error", async () => {
  const store = memoryStore();
  const bad = createClient({ apiKey: "wrong", baseURL: mock.url, maxRetries: 0 });
  const job = await runJob(store, { jobId: "job-badkey-00000001", mode: "agent", agent: "fractional-cfo", messages: [{ role: "user", content: "Hi" }] }, bad);
  assert.equal(job.status, "error");
  assert.match(job.error, /rejected the API key/);
});

test("conversation validation", () => {
  assert.equal(checkMessages([{ role: "user", content: "hi" }]), null);
  assert.match(checkMessages([]), /non-empty/);
  assert.match(checkMessages([{ role: "user", content: "a" }, { role: "user", content: "b" }]), /alternate/);
  assert.match(checkMessages([{ role: "user", content: "a" }, { role: "assistant", content: "b" }]), /end with a user/);
});
