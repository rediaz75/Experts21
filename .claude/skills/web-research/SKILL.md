---
name: web-research
description: "Research the open web and vet sources: prefer government and primary sources, cite URL and date, flag stale or vendor-biased data. Use when a question needs facts, figures, laws, prices, or competitors that are not already in docs/ or may have changed."
---
# Web research & source vetting

## When to use
- The answer depends on a fact, number, law, fee, price, or company that is not in `docs/`, or the `docs/` figure may be stale (research date: Dec 2, 2026).

## Procedure
1. Check `docs/` first (see the `research-library` skill). Only search the web for what is missing or likely changed.
2. Write 2–4 targeted queries. Add "Miami", "Miami-Dade", or "Florida" when the question is local, and the current year when it is time-sensitive.
3. Rank every source:
   - **Tier 1 (cite first):** government and primary sources (sunbiz.org / dos.fl.gov, mdctaxcollector.gov, miami.gov, floridarevenue.com, census.gov, sba.gov, fcc.gov, ftc.gov, ecfr.gov, statutes at leg.state.fl.us).
   - **Tier 2:** reputable press, research firms, established salary or insurance data (Indeed, Glassdoor, Insureon), court records.
   - **Tier 3 (label "vendor source, lower confidence"):** agency blogs, SaaS vendor posts, and "best of" lists written by a competitor.
4. Cross-check any number that drives a decision against a second source. If sources disagree, report the range and name each source.
5. Record the publication or "as of" date. Flag anything older than 18 months, and any law or fee older than 12 months, as **possibly stale**.

## Output
- Each fact as: claim, then `[source name, URL, date, tier]`.
- A "Confidence" line: High (Tier 1, current), Medium (Tier 2 or cross-checked), or Low (single Tier 3 source).
- A "Gaps" line: anything you could not confirm.

## Guardrails
- Never invent a URL, statistic, or citation. If you cannot find it, say so.
- Don't send the user's or client's private details to external services.

---
_Skill S01 in `docs/expert-roster.md`. Preloaded by: red-team-reviewer, market-research-analyst, competitive-intel-analyst, vertical-industry-specialist, offer-pricing-strategist, accessibility-specialist, tech-stack-vendor-manager, talent-hr-advisor, tax-accounting-advisor, formation-licensing-advisor, regulatory-compliance-counsel, risk-insurance-manager, brand-marketing-strategist._
