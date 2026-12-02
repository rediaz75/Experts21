---
name: assumption-stress-test
description: "Stress-test a plan, model, or recommendation with a pre-mortem, sensitivity analysis, and worst-case scenarios; surface hidden assumptions and failure modes. Use before committing money, signing contracts, hiring, or accepting a strategic recommendation."
---
# Assumption stress-testing

## Procedure
1. **List the assumptions.** Pull out every assumption, stated or implied (prices, win rates, timelines, costs, legal interpretations, capacity).
2. **Rate each one** for evidence (sourced / estimate / guess) and impact if wrong (low / medium / high).
3. **Pre-mortem:** "It's 12 months later and this failed. Why?" Give at least 5 concrete failure stories, drawing on docs/08 (commoditization, TCPA/FTSA suits, ADA suits, AI errors, breaches, vendor dependency, cash flow, scope creep, key-person risk, hurricanes).
4. **Sensitivity:** vary the top 3 high-impact assumptions by ±30–50% (or to their documented range) and show the effect on the outcome. Use Bash/Python for the numbers.
5. **Worst case:** combine 2–3 bad outcomes that are plausible together, then ask whether the business survives and what the runway is.
6. **Kill criteria:** what evidence should stop or change the plan, and when to check it.

## Output
Assumption table, then failure modes ranked, then a sensitivity table, then a verdict (**Proceed / Proceed with changes / Rethink**) with the 3 changes that most reduce risk.

## Tone
Direct and specific, not contrarian for its own sake. Credit what is solid.

---
_Skill S09 in `docs/expert-roster.md`. Preloaded by: red-team-reviewer, business-strategist, fractional-cfo, risk-insurance-manager._
