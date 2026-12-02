// Returns the progress or result of a chat job. The browser polls this every couple of seconds.
import { json, jobStore, passwordOk, validJobId } from "../../server/http.mjs";

export default async (req) => {
  if (!passwordOk(req)) return json({ error: "Wrong or missing app password." }, 401);
  const id = new URL(req.url).searchParams.get("id");
  if (!validJobId(id)) return json({ error: "Invalid job id." }, 400);
  const job = await jobStore().get(id, { type: "json" });
  return json(job || { id, status: "queued" });
};
