# Knowledge folder: security-privacy-engineer (Viktor)

`security-privacy-engineer` reads every file in this folder before it answers. Put documents here that only this agent
needs. They take priority over the shared research in `docs/` when the two conflict.

## What belongs here
- Security policies, access registers, and vendor security docs (SOC 2, DPAs, BAAs)
- Incident reports and tabletop exercise notes
- Client security questionnaires
- Never: passwords, keys, or tokens

## What doesn't
- Research every agent needs (it goes in `docs/`)
- Passwords, API keys, tokens, or other secrets
- Personal data about clients or their customers (SSNs, health records, unredacted call recordings)
- The agent's own notes (it keeps those in `.claude/agent-memory/` if it has memory)

## Tips
- Prefer Markdown, text, or CSV. PDFs work but are slower to read. Large files: add a 3–5 line summary at the top.
- Name files with a date and a topic, e.g. `2027-01-15-price-sheet.md`. Newer files win if two conflict.
- Remove files that are out of date. The agent reads everything here.
