# Experts28: Expert Agent Team for a Miami Web Design + AI Automation Agency

This project is an **advisory team of Claude Code agents** helping a consultant plan the launch of a
web design, development & AI automation agency in Miami, Florida. The team is 26 domain experts plus
an **orchestrator** that coordinates them and a **team-architect** meta agent that maintains the team.

## Layout
```
docs/                     Research library (market, customers, competitors, costs, licensing,
                          staffing, marketing, risks) + expert-roster.md (roles, skills, matrix)
.claude/agents/           28 subagents (26 experts + orchestrator + team-architect)
.claude/skills/<name>/    38 skills (SKILL.md each); preloaded into agents via `skills:`
.claude/scripts/validate_team.py   Consistency checker for agents, skills, and roster
knowledge/<agent-name>/   Per-agent documents; each agent reads its folder before answering
deliverables/             Saved answers, memos, models (written by agents when asked)
web/                      React + Netlify web app to chat with the team (see web/README.md; netlify.toml at root)
```

## How to use the team
- **Ask anything, and let it route:** "Use the orchestrator to answer: should we launch with home services or med-spas first?"
- **Slash command:** `/ask-experts <question>` runs the orchestrator in a subagent and returns one combined answer.
- **Talk to one expert directly:** `@agent-fractional-cfo build a 24-month cash-flow model for the lean scenario`,
  or "Have the regulatory-compliance-counsel check this AI receptionist plan."
- **Run a whole session as the orchestrator:** `claude --agent orchestrator`
- **Change the team:** `/evolve-team add a hospitality-tech expert`, or `/evolve-team` with no argument for an audit.
  Or ask the `team-architect` agent directly.
- **Use a skill yourself:** e.g. `/compliance-gate`, `/financial-modeling`, `/accessibility-audit https://example.com`.

**Main-session guidance:** for multi-domain business questions about this agency, delegate to the
`orchestrator` (or `/ask-experts`) instead of answering alone. For a single-domain question, delegate to the
matching expert. Requests to add or change agents or skills go to `team-architect`.

Example prompts: `docs/how-to-talk-to-your-experts.md`.

**Web app:** `web/` is a browser chat for the team (sidebar of agents, one-expert chats, "Ask the whole team" via the
orchestrator). It reads `.claude/agents`, skills, `knowledge/` and `docs/` at build time and calls the Claude API only from
Netlify Functions (`ANTHROPIC_API_KEY` env var). Deploy steps: `web/README.md`. After changing agents, run `cd web && npm test`.

## Brains, personas, knowledge
- **Models:** `opus` for strategy, legal, finance, risk, and coordination (10 agents); `sonnet` for most specialist work (16); `haiku` for fast lookups (2). The table is in `docs/agent-brains.md`.
- **Personas:** every agent has a first name, voice, and working style (e.g., Elena the orchestrator, Simone the CFO, Helena the compliance counsel). You can ask for experts by name.
- **Knowledge folders:** drop documents only one agent needs into `knowledge/<agent-name>/` (see each folder's README). The agent reads them before every answer, and they override `docs/` on conflicts.

## How the orchestrator works
1. Breaks the question down and picks the **fewest experts** that cover it (routing guide in the `team-directory` skill).
2. **Compliance trigger:** adds `regulatory-compliance-counsel` for outbound calls/texts, AI voice, health or
   personal data, accessibility claims, or advertising claims. **Red-team trigger:** adds `red-team-reviewer`
   for decisions about money, hiring, contracts, or strategy.
3. Runs experts in parallel with self-contained briefs, then a reconciliation round if they conflict (max 2 rounds).
4. Returns one answer: Recommendation · Why · Key numbers · Risks · Disagreements · Verify-before-acting · Next steps · Experts consulted.

## The team
| Group | Agents |
|---|---|
| Coordinators | `orchestrator`, `team-architect` |
| Leadership | `engagement-lead` (scope, decision log, memos), `red-team-reviewer` |
| Business | `business-strategist`, `market-research-analyst`, `competitive-intel-analyst`, `vertical-industry-specialist`, `offer-pricing-strategist` |
| Technical | `web-solutions-architect`, `ux-ui-design-lead`, `accessibility-specialist`, `ai-automation-architect`, `conversational-voice-ai-specialist`, `security-privacy-engineer` |
| Operations | `operations-delivery-manager`, `tech-stack-vendor-manager`, `talent-hr-advisor` |
| Finance | `fractional-cfo`, `tax-accounting-advisor` |
| Legal & risk | `formation-licensing-advisor`, `contracts-ip-counsel`, `regulatory-compliance-counsel`, `risk-insurance-manager` |
| Marketing & sales | `brand-marketing-strategist`, `bilingual-content-seo-specialist`, `sales-partnerships-lead`, `community-events-specialist` |

Full job descriptions, the 34 roster skills, and the agent × skill matrix are in `docs/expert-roster.md`.

## Skills
- **34 roster skills** (S01–S34): e.g. `web-research`, `research-library`, `market-sizing`, `pricing-packaging`,
  `financial-modeling`, `legal-research`, `compliance-gate`, `workflow-automation`, `voice-ai-telephony`,
  `accessibility-audit`, `bilingual-copywriting`, `local-seo`, `sales-pipeline`. Each is written once and
  preloaded into every agent that uses it.
- **Team skills:** `team-directory` (roster + routing guide), `agent-skill-authoring` (conventions for
  team-architect), `ask-experts` (runs the orchestrator), `evolve-team` (runs team-architect; manual only).

## Conventions (all agents)
- **Ground answers in `docs/`** (researched Dec 2, 2026). Cite files and URLs with dates. Label figures as *sourced* or *estimate*. Never invent statistics or citations.
- **Advisory only:** legal, tax, and insurance output is research, not professional advice. Flag it "verify with a licensed attorney/CPA/broker".
- Experts don't edit `docs/` or each other's files. They report corrections in their answers.
- Persistent agent memory (orchestrator, engagement-lead, competitive-intel-analyst, risk-insurance-manager,
  team-architect) lives in `.claude/agent-memory/<agent>/` and can be committed.
- Don't put secrets or client personal data in agent, skill, memory, or deliverable files.

## Maintaining the team
After any change to agents or skills, keep `docs/expert-roster.md` (roster, matrix, implementation map), the
`team-directory` skill, and this file in sync, then run:
```bash
python3 .claude/scripts/validate_team.py
```
Rules it enforces (from the Claude Code docs): `name` and `description` are required for agents; at most 32
preloaded skills per agent; skills with `disable-model-invocation: true` can't be preloaded; skill
descriptions ≤ 1,536 chars; `SKILL.md` < 500 lines; team size 10–50 agents; only coordinators get the `Agent` tool.
