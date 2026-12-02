# How to Talk to Your Experts

A quick guide to using the agent team. There are three ways to ask a question:

| You want… | Use |
|---|---|
| One combined answer from several experts | `/ask-experts <question>` (or ask for "the orchestrator") |
| One specialist's opinion | `@agent-<name> <question>` (or name the agent in plain English) |
| Every domain to weigh in on a big decision | `/ask-experts` with "consult the whole team" in the question |

Run these in Claude Code from this project folder, so the agents in `.claude/agents/` and the skills in
`.claude/skills/` are loaded. Agent names are listed in `CLAUDE.md` and `docs/expert-roster.md`.

---

## 1. Example prompts that get several experts working together

Each of these touches several domains, so the orchestrator brings in several experts, has them check
each other's work, and returns **one** answer. The "likely experts" line shows who the routing guide
(`team-directory` skill) should pick. The orchestrator makes the final call.

### Example A: First vertical and launch offer
```
/ask-experts We can only focus on one vertical for the first 6 months: home services (HVAC, roofing,
plumbing) or med-spas/aesthetics. Which should we pick, what should our first packaged offer be, and
what should we charge for it? Give me a recommendation with the numbers behind it.
```
**Likely experts:** business-strategist · vertical-industry-specialist · competitive-intel-analyst ·
offer-pricing-strategist · fractional-cfo · regulatory-compliance-counsel (HIPAA for med-spas; TCPA for
call/text automations) · red-team-reviewer (strategic + money decision)

### Example B: Launching the bilingual AI receptionist product
```
/ask-experts We want to sell a bilingual (English/Spanish) AI phone receptionist to Miami dental offices.
Design the offer end to end: how it works technically, what it costs us to run per month, what we charge,
what the law requires for calls and recordings in Florida, what goes in the contract, and the top risks.
```
**Likely experts:** conversational-voice-ai-specialist · ai-automation-architect · security-privacy-engineer ·
regulatory-compliance-counsel (TCPA/FTSA, recording consent, HIPAA) · contracts-ip-counsel ·
offer-pricing-strategist · risk-insurance-manager · red-team-reviewer

### Example C: Budget, first hire, and runway
```
/ask-experts I have $40,000 to start. Build me a plan for the first 12 months: lean or studio setup, when to
make the first hire and who, what insurance and licenses I need before taking clients, and how many months
of runway I'll have. Flag anything I must verify with a CPA or attorney.
```
**Likely experts:** fractional-cfo · talent-hr-advisor · tax-accounting-advisor · formation-licensing-advisor ·
risk-insurance-manager · operations-delivery-manager · red-team-reviewer

### Example D: 90-day go-to-market plan
```
/ask-experts Create our 90-day go-to-market plan to land our first 10 clients in Miami. Include positioning,
the channels to use and the budget for each, a bilingual content plan, which events to attend, a referral
partner list, and the sales process. Keep everything compliant with call/text and advertising rules.
```
**Likely experts:** brand-marketing-strategist · bilingual-content-seo-specialist · community-events-specialist ·
sales-partnerships-lead · competitive-intel-analyst · regulatory-compliance-counsel (CAN-SPAM, TCPA, FTC claims)

**Tips for good team questions**
- Say what **decision** you're making and any **constraints** (budget, timeline, what's already decided).
- Ask for the **outputs** you want: numbers, a table, a plan with owners, a contract checklist.
- Add "save it to deliverables" if you want a file (e.g. `deliverables/2026-12-02-first-vertical.md`).
- To steer routing, name experts: "…and make sure the red-team-reviewer checks the numbers."

---

## 2. Asking one specific agent

Use this when the question sits squarely in one domain and you want that specialist's own view, without coordination.

**@-mention (most direct).** Type `@` and pick the agent from the list, or type it manually:
```
@agent-fractional-cfo Build a 24-month cash-flow forecast for the lean scenario in docs/04, assuming 2
websites a month at $6,000 and 8 retainers at $500 by month 6. Show break-even and runway.
```
```
@agent-accessibility-specialist Run an accessibility audit on https://example.com and give me a
prioritized fix list.
```
```
@agent-contracts-ip-counsel Draft the IP and AI-use clauses for our Master Services Agreement.
```

**By first name:** every agent has one (see `docs/agent-brains.md`):
```
Ask Simone (the CFO) whether we can afford a first hire in month 4.
```

**Plain English (Claude picks up the agent's name):**
```
Have the regulatory-compliance-counsel run a compliance gate on this plan: an AI voice agent that calls
back leads who filled out a web form.
```

**Run one of an expert's skills yourself** (without the agent):
```
/compliance-gate AI SMS follow-up for real estate leads collected at open houses
/pricing-packaging three tiers for our Care + Growth website plan
```

**A whole session as one agent** (every message goes to it):
```bash
claude --agent fractional-cfo
```

---

## 3. Asking the whole team

`/ask-experts` normally brings in only the experts a question needs. For a big decision where you want
**every domain** to weigh in, say so explicitly:

```
/ask-experts Consult the whole team, every domain: business, technical, operations, finance, legal and
risk, marketing and sales. Question: Are we ready to launch the agency on February 1, 2027? Give each
domain's go / no-go, the blockers, and one combined launch-readiness verdict with a checklist.
```

Other ways to reach the team:
- **Plain English:** "Use the orchestrator to answer: …"
- **A whole session as the orchestrator:** `claude --agent orchestrator`. Every question you type is then routed to the team.
- **Get the answer as a document:** add "…and save the final answer to deliverables/".

A full-team run calls many agents, so it's slower and uses more tokens. Save it for big decisions.

---

## 4. Changing the team

```
/evolve-team Add a "hospitality-tech-specialist" expert for restaurants and hotels, reusing existing skills where possible.
/evolve-team
```
The second form (no argument) audits the team and suggests improvements without changing anything.

---

## 5. Troubleshooting

- **The orchestrator answers alone ("no expert agent was consulted").** The orchestrator was started as a
  background subagent, which doesn't get the Agent tool, so it can't call experts. Use `/ask-experts`, or run
  `claude --agent orchestrator`, so it runs in the foreground with the Agent tool.
- **Running the team non-interactively:** `claude -p "/ask-experts <question>"` works. Add
  `--permission-mode acceptEdits` if you want it to save the answer to `deliverables/`; without it, the write is
  refused and the answer is only returned as text.
