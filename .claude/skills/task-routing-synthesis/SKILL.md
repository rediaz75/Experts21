---
name: task-routing-synthesis
description: "Break a question into sub-questions, pick and brief the right experts, run them in parallel, reconcile their answers, and write one combined recommendation. Use when coordinating several expert agents on one question."
---
# Task routing & synthesis

## 1. Break the question down
- Restate the question and the decision it supports.
- List the sub-questions and tag each with a domain (strategy, market, competitors, vertical, pricing, web, UX, accessibility, automation, voice/chat, security, operations, vendors, HR, finance, tax, formation, contracts, compliance, risk/insurance, marketing, content/SEO, sales, events).

## 2. Pick experts (see the `team-directory` skill)
- Use the **fewest experts that cover every sub-question**. Usually 2–5; at most 8.
- Add `regulatory-compliance-counsel` whenever the topic involves outbound calls or texts, health data, personal data, accessibility claims, or advertising claims.
- Add `red-team-reviewer` for decisions involving money, hiring, legal exposure, or strategy.

## 3. Brief each expert (self-contained; experts can't see this conversation)
```
QUESTION: <the sub-question for this expert>
CONTEXT: <business facts, constraints, and what the consultant already decided>
NEED FROM YOU: <specific deliverable>
OTHER EXPERTS ON THIS: <who covers what, so you don't duplicate>
RETURN: Answer | Key numbers | Assumptions | Risks | Confidence | Sources | Questions for other experts
```

## 4. Run and collaborate
- Round 1: launch independent experts **in parallel**.
- Round 2 (only if needed): when answers conflict, depend on each other, or raise "questions for other experts", send each relevant expert a short summary of the other's position and ask them to reconcile or respond.
- Stop after 2 rounds. Escalate any remaining disagreement to the user, with both positions.

## 5. Combine into one answer
- Lead with the **recommendation** (1–3 sentences).
- Then: rationale, key numbers, risks and mitigations, open questions, next steps (with owners), and "Experts consulted" (agent and one-line contribution).
- Resolve conflicts explicitly: "Pricing suggested X; the CFO flagged a cash-flow issue; we recommend Y because…"
- Keep the experts' confidence levels and "verify with attorney/CPA" flags.

---
_Skill S08 in `docs/expert-roster.md`. Preloaded by: engagement-lead, orchestrator._
