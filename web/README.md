# Experts28 web app: talk to your experts

A React chat app for the agent team in this repo.

- **Sidebar:** every agent, with its first name, voice (personality), role and model (opus, sonnet or haiku).
- **Chat window:** talk to one expert directly. Each expert keeps its own conversation, saved in your browser.
- **Ask the whole team:** your question goes to Elena, the orchestrator. She picks the experts, runs them in parallel
  on their own models, reconciles their answers and returns one combined answer. The answer includes
  collapsible **Expert notes** showing each expert's brief and reply.

The app reads the team **from this repo at build time**:

| Source | Used for |
|---|---|
| `.claude/agents/*.md` | Name, persona (name, voice, working style), model, description, system prompt |
| `.claude/skills/*/SKILL.md` | Skills each agent preloads (its `skills:` list) |
| `knowledge/<agent>/` | Each agent's knowledge documents (all text files except README.md) |
| `docs/*.md`, `CLAUDE.md` | The shared research library, given to every agent |
| `docs/agent-brains.md` | The sidebar groups |

When you change an agent, a skill, a knowledge document or the docs, push to GitHub and Netlify rebuilds the site with the change.

## How it keeps your API key safe

The browser never talks to the Claude API. It only calls this site's own Netlify Functions:

| Function | What it does |
|---|---|
| `ask-background` | A [Background Function](https://docs.netlify.com/build/functions/background-functions/). It calls the Claude API with your key and stores progress and the answer in Netlify Blobs. |
| `job` | Returns a job's progress or answer. The page checks it every 2 seconds. |
| `health` | Tells the page whether the key and password are set. It never returns the key. |

The key comes from the `ANTHROPIC_API_KEY` environment variable, which you set in Netlify. It isn't in the code, the
repo or the browser bundle. The answers run in a Background Function because a team answer takes several minutes:
normal Netlify Functions stop after 60 seconds, while Background Functions can run for up to 15 minutes.

**Protect your key with a password.** Anyone who finds the site URL could otherwise use your API credit. Set
`APP_PASSWORD` (step 4). The app then asks for it once per browser.

## Deploy to Netlify, step by step

You need a GitHub account with access to this repo, a Netlify account (free to create), and a Claude API key.

1. **Get a Claude API key.** Sign in at [platform.claude.com](https://platform.claude.com), go to **API keys**,
   create a key, and copy it. Add credit or a payment method under **Billing**: the API is pay-per-use.
   (Optional: set a monthly spend limit there, too.)
2. **Create the Netlify site from GitHub.**
   1. Sign in at [app.netlify.com](https://app.netlify.com).
   2. Click **Add new project** (or **Add new site**), then **Import an existing project**, then **GitHub**.
   3. Authorize Netlify if asked, then pick the `Experts28` repository.
3. **Leave the build settings as they are.** Netlify reads them from `netlify.toml` at the repo root:
   base directory `web`, build command `npm run build`, publish directory `dist`, functions directory `netlify/functions`.
   If the form shows other values, leave them empty, because `netlify.toml` takes precedence.
4. **Add the environment variables** before the first deploy, on the same screen
   (**Add environment variables**). You can also add them later under
   **Project configuration → Environment variables**.
   | Key | Value | Notes |
   |---|---|---|
   | `ANTHROPIC_API_KEY` | your key from step 1 | Required. Mark it **secret** if Netlify offers the option. It must be available to **Functions**. |
   | `APP_PASSWORD` | a password you choose | Strongly recommended. Without it the site is open to anyone with the link. |
   | `CLAUDE_EFFORT` | `low`, `medium`, `high`, `xhigh` or `max` | Optional; default `medium`. Higher means deeper answers, slower and costlier. |
5. **Deploy.** Click **Deploy**. The build takes about a minute. The log shows a line like
   `Experts28: 28 agents, 38 skills…` and lists `ask-background`, `health` and `job` under *Functions bundling*.
6. **Open the site** (the `https://<name>.netlify.app` link). Enter your `APP_PASSWORD`, pick an expert or **Ask the
   whole team**, and send a question.
   - A single expert usually answers in 15–90 seconds.
   - A team answer usually takes 2–8 minutes. You can switch to another expert while it runs.
7. **If you change an environment variable later,** redeploy so the functions pick it up:
   **Deploys → Trigger deploy → Deploy site**.

Every push to `main` redeploys automatically. Your conversations are stored in your browser (localStorage), so they
don't follow you to another device.

### Troubleshooting

| Symptom | Fix |
|---|---|
| Banner: "`ANTHROPIC_API_KEY` isn't set" | Add the variable (step 4), make sure its scope includes Functions, then redeploy (step 7). |
| "The Claude API rejected the API key" | Re-copy the key, update the variable, and redeploy. |
| "The background function never started" | Your Netlify plan may not include Background Functions; check your plan's features. Then look at **Logs → Functions → ask-background**. |
| "No answer after 16 minutes" | The team run hit the 15-minute limit. Ask a narrower question, or set `CLAUDE_EFFORT=low`. |
| Banner: "server functions aren't reachable" | You opened the plain Vite dev server. Use `netlify dev` (below) or the deployed site. |
| An expert doesn't know a new knowledge document | Only text files (`.md`, `.txt`, `.csv`, `.json`, `.yaml`, `.html`) are included. Push, then wait for the rebuild. |

## What's different from Claude Code

The prompts are the same as in `.claude/agents/`, but in the web app the agents have **no tools**. They can't
search the web, run code or write files. Instead, the research library, their skills and their knowledge folder are
included in their prompt. The orchestrator gets one tool, `consult_experts`, in place of Claude Code's Agent tool. It
runs a round of experts in parallel, with at most 3 rounds per question. For work that needs live web research or
saved files (deliverables, memory, editing agents with Ada), use Claude Code in the repo.

Model choices come from each agent's `model:` field:

| Field | Model |
|---|---|
| `opus` | `claude-opus-5-5` |
| `sonnet` | `claude-sonnet-5-5` |
| `haiku` | `claude-haiku-5-5` |

The shared library and each agent's prompt are prompt-cached, so repeat questions cost much less. If a model declines a
request for policy reasons, the API retries it on that model's default fallback model (server-side fallback).

## Run it locally

```bash
cd web
npm install
npm test
```

`npm test` regenerates the team data and runs the tests against a mock Claude API. It uses no key and costs nothing.

To run the whole site locally, including the functions, use the [Netlify CLI](https://docs.netlify.com/cli/get-started/) from the repo root:

```bash
npm install -g netlify-cli
```

```bash
ANTHROPIC_API_KEY=your-key APP_PASSWORD=choose-one netlify dev
```

## Files

```
netlify.toml                    (repo root) build settings Netlify reads automatically
web/scripts/build-team.mjs      reads agents, skills, knowledge and docs; writes the generated files below
web/src/                        React app (App.jsx, api.js, styles.css); src/generated/team.json is the public roster
web/server/                     server-only code: experts.mjs (Claude calls, orchestration), run-job.mjs, http.mjs;
                                server/generated/prompts.mjs holds the full prompts and is bundled into the functions only
web/netlify/functions/          ask-background.mjs, job.mjs, health.mjs
web/tests/                      tests and the mock Claude API
```
