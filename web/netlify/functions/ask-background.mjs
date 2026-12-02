// Background Function: answers can take several minutes (a team answer runs many experts), longer than a
// normal function may run. Netlify replies 202 to the browser at once and this keeps running (up to 15 min),
// writing progress and the final answer to Netlify Blobs. The browser polls /.netlify/functions/job.
import { agentIds } from "../../server/experts.mjs";
import { checkMessages, jobStore, passwordOk, validJobId } from "../../server/http.mjs";
import { runJob } from "../../server/run-job.mjs";

export default async (req) => {
  if (req.method !== "POST") return;
  let body;
  try {
    body = await req.json();
  } catch {
    return;
  }
  const { jobId, mode, agent, messages } = body || {};
  if (!validJobId(jobId)) return;
  const store = jobStore();
  const fail = (error) => store.setJSON(jobId, { id: jobId, status: "error", error, updatedAt: new Date().toISOString() });

  if (!passwordOk(req)) return fail("Wrong or missing app password.");
  if (mode !== "team" && mode !== "agent") return fail("mode must be 'team' or 'agent'.");
  if (mode === "agent" && !agentIds().includes(agent)) return fail(`Unknown agent '${agent}'.`);
  const problem = checkMessages(messages);
  if (problem) return fail(problem);

  await runJob(store, { jobId, mode, agent, messages: messages.map(({ role, content }) => ({ role, content })) });
};

export const config = { background: true };
