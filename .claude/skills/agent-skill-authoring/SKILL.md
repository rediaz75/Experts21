---
name: agent-skill-authoring
description: "Conventions and checklist for creating or improving this project's Claude Code subagents (.claude/agents) and skills (.claude/skills): frontmatter fields, limits, house style, and the sync and validation procedure. Use when adding, editing, auditing, or removing agents or skills."
---
# Agent & skill authoring (this project)

Conventions for creating or improving the project's subagents and skills, based on the official
Claude Code docs (code.claude.com/docs/en/sub-agents and /skills).

## Subagents: `.claude/agents/<name>.md`
- The file starts with `---` on line 1 (otherwise it is read as documentation and skipped).
- **Required:** `name` (unique; lowercase-hyphen; no `:`; doesn't start with `-`) and `description` (when Claude should delegate; "Use proactively…" encourages auto-delegation). Keep descriptions short: combined agent descriptions above ~15k tokens trigger a startup warning.
- Optional fields used here: `tools` (comma list; omit to inherit all; include `Agent` only for coordinators), `disallowedTools`, `model` (`sonnet`/`opus`/`haiku`/`fable`/full ID/`inherit`), `skills` (YAML list; **full content preloaded**; max 32 names; cannot preload skills with `disable-model-invocation: true`), `memory` (`project` → `.claude/agent-memory/<name>/`, which also adds Read/Write/Edit), `color`, `effort`, `maxTurns`, `permissionMode`, `background`, `isolation`, `omitClaudeMd`.
- Field names are camelCase and must match exactly. Unknown fields are ignored silently.
- The body is the system prompt. Subagents do **not** see the parent conversation, so briefs must be self-contained.
- Nesting: subagents can spawn subagents up to 3 layers below the main conversation by default. Expert agents here do not get `Agent`; only the `orchestrator` does.
- Changes are picked up live (no restart needed) for `.claude/agents/`.

## Skills: `.claude/skills/<skill-name>/SKILL.md`
- The directory name is the `/command` (or set `name:`). Use lowercase-hyphen.
- `description`: what it does and when to use it, key use case first. `description` + `when_to_use` are truncated at **1,536 characters** in the listing. No `<` or `>`.
- Optional: `when_to_use`, `argument-hint`, `arguments`, `disable-model-invocation` (manual-only; can't be preloaded), `user-invocable: false` (background knowledge), `allowed-tools`, `context: fork` + `agent: <subagent>` (run in a subagent; the skill body becomes its task), `background: false` (wait for the result), `model`, `effort`, `paths`.
- Substitutions: `$ARGUMENTS`, `$0…`, `${CLAUDE_SKILL_DIR}`, `${CLAUDE_PROJECT_DIR}`.
- Keep `SKILL.md` under 500 lines. Move reference material into supporting files in the skill directory and link to them.

## House style for this team
- **Every agent sets `model:`** using the team rule: `opus` for deep strategy, legal, finance, risk, and coordination judgment; `sonnet` for most specialist work; `haiku` for fast, simple lookups (with judgment calls handed to an Opus colleague). Record the reason in `docs/agent-brains.md`.
- **Every agent has a persona:** a unique first name, a voice, and a working style, in a `## Persona` section placed right after the intro paragraph, with the line "personality shapes tone only".
- **Every agent reads its knowledge folder first:** a `## Before every answer: read your knowledge folder` section pointing at `knowledge/<name>/`, plus a `knowledge/<name>/README.md` listing what documents belong there.
- **Expert agent body sections:** Role & mission · Read first (docs) · Focus · Out of scope · Working method · Collaboration · Answer format · Guardrails.
- **Skill body sections:** purpose and when to use · procedure · output format · guardrails · facts with `docs/` references.
- Every expert preloads `research-library`. Legal, tax, and insurance outputs carry a "verify with a licensed professional" flag.
- Ground facts in `docs/`. Never invent statistics or citations.

## Change procedure (keep everything in sync)
1. Read the current files you'll touch and `docs/expert-roster.md`.
2. Make the change (new or edited agent or skill).
3. Update **all** of: `docs/agent-brains.md` (model, name, voice, style), `knowledge/README.md` and `knowledge/<name>/README.md`, `docs/expert-roster.md` (roster tables, skills tables, matrix, counts), the `team-directory` skill (agent table + routing guide), the agent's `skills:` list ↔ the skill's "Used by" in the roster, and `CLAUDE.md` (counts and tables).
4. Run `python3 .claude/scripts/validate_team.py` and fix every error.
5. Summarize what changed and why. Commit only if the user asked.

## Quality bar for a new expert
A distinct responsibility (not a duplicate), a clear "use when" description, 3–6 focus areas, explicit out-of-scope items and handoffs, and skills reused before new ones are created.
