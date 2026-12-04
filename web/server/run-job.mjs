// Runs one chat request and records its progress and result in a job store ({ get, setJSON }).
// Kept separate from the Netlify handler so it can be tested with an in-memory store.
import Anthropic from "@anthropic-ai/sdk";
import { askAgent, askTeam, createClient } from "./experts.mjs";

function explain(err) {
  if (err instanceof Anthropic.AuthenticationError) return "The Claude API rejected the API key. Check ANTHROPIC_API_KEY in Netlify, then redeploy.";
  if (err instanceof Anthropic.PermissionDeniedError) return "This API key can't use the requested model. Check the key's workspace and model access.";
  if (err instanceof Anthropic.RateLimitError) return "The Claude API rate limit was hit. Wait a minute and try again.";
  if (err instanceof Anthropic.BadRequestError) return `The Claude API rejected the request: ${err.message}`;
  if (err instanceof Anthropic.APIError) return `Claude API error${err.status ? ` ${err.status}` : ""}: ${err.message}`;
  return `Unexpected error: ${err?.message || err}`;
}

export async function runJob(store, { jobId, mode, agent, messages }, client = createClient()) {
  const job = {
    id: jobId,
    mode,
    agent: mode === "team" ? "orchestrator" : agent,
    status: "running",
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    steps: [],
    answer: "",
    usage: {},
    error: "",
  };
  // Serialize writes: several experts can finish at the same moment.
  let writing = Promise.resolve();
  const save = () => {
    job.updatedAt = new Date().toISOString();
    const snapshot = JSON.parse(JSON.stringify(job));
    writing = writing.then(() => store.setJSON(jobId, snapshot)).catch(() => {});
    return writing;
  };
  await save();

  try {
    if (!process.env.ANTHROPIC_API_KEY && !client.apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not set. Add it in Netlify (Site configuration, Environment variables), then redeploy.");
    }
    const result =
      mode === "team"
        ? await askTeam(client, messages, async (steps) => {
            job.steps = steps;
            await save();
          })
        : await askAgent(client, agent, messages);
    job.answer = result.answer;
    job.steps = result.steps || job.steps;
    job.usage = result.usage;
    job.status = "done";
  } catch (err) {
    job.status = "error";
    job.error = err instanceof Anthropic.APIError ? explain(err) : String(err?.message || err);
    console.error(`[experts28] job ${jobId} failed:`, err);
  }
  await save();
  return job;
}
