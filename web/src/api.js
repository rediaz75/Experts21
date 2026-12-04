// Browser-side client. It only talks to this site's Netlify Functions; the Claude API key stays on the server.
const FN = "/.netlify/functions";
const POLL_MS = 2000;
const START_TIMEOUT_MS = 60_000; // job never appeared: the background function didn't start
const MAX_WAIT_MS = 16 * 60_000; // background functions stop after 15 minutes

// One-time move of chats and settings saved under the app's old name (experts21.*) to the new keys.
for (const key of ["password", "selected", "threads", "pending"]) {
  const old = localStorage.getItem(`experts21.${key}`);
  if (old !== null && localStorage.getItem(`experts28.${key}`) === null) localStorage.setItem(`experts28.${key}`, old);
  localStorage.removeItem(`experts21.${key}`);
}

export const getPassword = () => localStorage.getItem("experts28.password") || "";
export const setPassword = (p) => localStorage.setItem("experts28.password", p);
const headers = () => ({ "content-type": "application/json", "x-app-password": getPassword() });

export async function health() {
  const res = await fetch(`${FN}/health`, { headers: headers() });
  if (!res.ok || !(res.headers.get("content-type") || "").includes("json")) throw new Error(`health ${res.status}`);
  return res.json();
}

export function newJobId() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}-job`;
}

/** Starts a job in the background function. Resolves once Netlify accepted it. */
export async function startJob({ jobId, mode, agent, messages }) {
  const res = await fetch(`${FN}/ask-background`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ jobId, mode, agent, messages }),
  });
  if (res.status !== 202 && !res.ok) throw new Error(`Could not start the request (HTTP ${res.status}).`);
}

/** Polls a job until it is done or failed. onUpdate receives every snapshot (for progress). */
export async function waitForJob(jobId, startedAt, onUpdate, signal) {
  while (!signal?.aborted) {
    const res = await fetch(`${FN}/job?id=${encodeURIComponent(jobId)}`, { headers: headers() });
    if (res.status === 401) throw new Error("Wrong or missing app password.");
    if (!res.ok) throw new Error(`Status check failed (HTTP ${res.status}).`);
    const job = await res.json();
    onUpdate?.(job);
    if (job.status === "done") return job;
    if (job.status === "error") throw new Error(job.error || "The request failed.");
    const waited = Date.now() - startedAt;
    if (job.status === "queued" && waited > START_TIMEOUT_MS) {
      throw new Error(
        "The background function never started. Check that Background Functions are available on your Netlify plan, and look at the ask-background function log.",
      );
    }
    if (waited > MAX_WAIT_MS) throw new Error("No answer after 16 minutes. The background function probably timed out.");
    await new Promise((r) => setTimeout(r, POLL_MS));
  }
  throw new Error("Cancelled.");
}
