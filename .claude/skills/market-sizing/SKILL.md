---
name: market-sizing
description: "Size markets and analyze data bottom-up (customer counts x adoption x price) using Census, SBA, and BTOS figures; produce tables and simple charts. Use for market size, demand, revenue potential, or segment comparisons."
---
# Market sizing & data analysis

## Method (bottom-up first)
1. Define the segment precisely: industry, geography (Miami-Dade vs a city), and firm size.
2. Count the businesses. Starting points: ~78,900 employer firms in Miami-Dade (Census ABS 2023); NAICS counts from Census County Business Patterns; plus non-employer firms where relevant.
3. Apply the reachable share. SMB AI adoption runs 17–55% depending on the survey (docs/01). Treat "fully integrated" (7%) as the gap that matters.
4. Multiply by realistic price points (docs/01 pricing benchmarks) and an achievable win rate.
5. Show the result as **TAM → SAM → realistic year-1 SOM**, with every assumption in a table.
6. Sanity-check top-down where possible, and reconcile any difference larger than 2×.

## Output
- An assumptions table (value, source or "estimate", sensitivity).
- A result table with low, base, and high cases.
- A one-line "so what" for strategy and finance.
- Use Bash/Python for any arithmetic beyond trivial, and show the formula.

## Guardrails
- Never present an estimate as a sourced fact.
- Prefer ranges over false precision.

---
_Skill S03 in `docs/expert-roster.md`. Preloaded by: business-strategist, market-research-analyst, offer-pricing-strategist, fractional-cfo, brand-marketing-strategist._
