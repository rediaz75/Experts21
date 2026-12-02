// Tells the browser whether the server is configured. Never returns the key itself.
import { json, passwordOk, passwordRequired } from "../../server/http.mjs";

export default async (req) =>
  json({
    apiKeyConfigured: Boolean(process.env.ANTHROPIC_API_KEY),
    passwordRequired: passwordRequired(),
    passwordOk: passwordOk(req),
  });
