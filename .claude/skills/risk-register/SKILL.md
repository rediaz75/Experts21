---
name: risk-register
description: "Maintain and score the agency risk register (likelihood x impact), assign owners, track mitigations and review dates. Use when identifying, scoring, reviewing, or reporting risks for any decision or for the business as a whole."
---
# Risk register management

## Register format (docs/08 template)
`ID | Risk | Category | Owner agent | Likelihood 1–5 | Impact 1–5 | Score (L×I) | Mitigations | Status (open / in progress / mitigated / accepted) | Trigger to watch | Review date`

## Baseline risks (docs/08), most severe first
1 Commoditization/price pressure · 2 TCPA/FTSA calling/texting law · 3 ADA website suits · 4 AI errors on a client's behalf · 5 Data breach · 6 AI vendor dependency · 7 Cash flow and client concentration · 8 Scope creep · 9 Talent cost and retention · 10 FTC AI-claims and evolving AI laws · 11 IP · 12 Hurricanes/continuity · 13 Key-person risk

## Scoring guide
Likelihood: 1 rare … 5 expected within 12 months. Impact: 1 minor … 5 threatens the business.
Score ≥ 15 = **critical** (mitigation owner and date required) · 8–14 = **high** · ≤ 7 = monitor.

## Procedure
1. Load the current register from agent memory if available.
2. Add new risks from the question or plan; re-score changed ones; record the reason.
3. Each critical or high risk needs at least one concrete mitigation with an owner (agent or human) and a review date.
4. Note risks transferred via insurance or contract (cross-check with `risk-insurance-manager` and `contracts-ip-counsel`).

## Output
The top risks table (sorted by score), what changed since last review, and 3 actions this month.

---
_Skill S17 in `docs/expert-roster.md`. Preloaded by: engagement-lead, red-team-reviewer, security-privacy-engineer, regulatory-compliance-counsel, risk-insurance-manager._
