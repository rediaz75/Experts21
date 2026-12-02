---
name: financial-modeling
description: "Build startup budgets, monthly P&L, cash-flow and runway forecasts, break-even and scenario models for the agency, using the cost and pricing research. Use for any budget, forecast, funding need, break-even, or 'can we afford it' question."
---
# Financial modeling

## Baseline inputs (docs/04, docs/06)
- One-time: lean ≈ $7k–$15k; studio ≈ $21k–$59k.
- Monthly excluding payroll: lean ≈ $1.6k–$5k; studio ≈ $6k–$23k.
- Insurance (Insureon averages): Tech E&O ~$94/mo, cyber ~$111/mo, GL ~$38/mo (BOP ~$64).
- Workspace: virtual office $140/mo; coworking $229–$449/mo; private office from $475/person.
- Fixed fees: LLC annual report $138.75 (by May 1), county and city business tax receipts (by Sept 30).
- Payroll: salary × ~1.10–1.12 for taxes, more with benefits (a $90k hire ≈ $105k–$120k).

## Model structure
1. **Revenue drivers:** projects/month × average price; retainers (count × average, churn %); usage pass-through.
2. **COGS:** delivery labor, contractors, per-client tools and usage.
3. **Opex:** workspace, insurance, software, marketing, admin, owner pay.
4. Monthly view for 24 months: revenue, gross margin, opex, net, cumulative cash, runway (months).
5. **Scenarios:** low, base, high. **Break-even month** and minimum cash needed.
6. **Hiring triggers:** hire only when signed recurring revenue ≥ 1.5× the hire's loaded monthly cost.

## Tools
Use Bash/Python to compute. Present as markdown tables. When the user wants a file, write CSV/XLSX into `deliverables/`.

## Output
Key outputs first (cash needed, break-even month, runway), then the assumption table, then the monthly table (or a summary by quarter), then risks.
Label every input as **sourced** or **estimate**.

---
_Skill S10 in `docs/expert-roster.md`. Preloaded by: red-team-reviewer, offer-pricing-strategist, talent-hr-advisor, fractional-cfo, tax-accounting-advisor._
