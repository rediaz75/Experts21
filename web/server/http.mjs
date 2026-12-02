// Shared helpers for the Netlify Functions: password check, request validation, job storage.
import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export const passwordRequired = () => Boolean(process.env.APP_PASSWORD);

/** True when no APP_PASSWORD is set, or the request carries the right one in the x-app-password header. */
export function passwordOk(req) {
  const expected = process.env.APP_PASSWORD;
  if (!expected) return true;
  const given = req.headers.get("x-app-password") || "";
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export const validJobId = (id) => typeof id === "string" && /^[A-Za-z0-9-]{16,64}$/.test(id);

const MAX_MESSAGES = 60;
const MAX_CHARS = 200_000;

/** Returns an error string, or null when the conversation is valid. */
export function checkMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0) return "messages must be a non-empty array";
  if (messages.length > MAX_MESSAGES) return `too many messages (max ${MAX_MESSAGES}); start a new chat`;
  let chars = 0;
  for (const [i, m] of messages.entries()) {
    if (!m || (m.role !== "user" && m.role !== "assistant")) return `message ${i}: role must be user or assistant`;
    if (typeof m.content !== "string" || !m.content.trim()) return `message ${i}: content must be non-empty text`;
    if (i > 0 && messages[i - 1].role === m.role) return `message ${i}: roles must alternate`;
    chars += m.content.length;
  }
  if (messages[0].role !== "user" || messages.at(-1).role !== "user") return "conversation must start and end with a user message";
  if (chars > MAX_CHARS) return "conversation is too long; start a new chat";
  return null;
}

export const jobStore = () => getStore({ name: "experts21-jobs", consistency: "strong" });
