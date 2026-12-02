---
name: labor-cost-calculator
description: "Compute fully loaded labor cost (salary + FICA + FUTA + Florida reemployment tax + benefits) and compare hiring an employee against contractors or offshore talent. Use for hiring decisions, rate setting, and delivery-cost estimates."
---
# Cost & payroll calculator

## Formulas (Florida, 2026; verify the current rates)
- Employer FICA = 7.65% of wages (Social Security 6.2% up to the annual wage base + Medicare 1.45%).
- FUTA = 0.6% effective on the first $7,000 = **$42/employee/yr** (when the state credit applies).
- Florida reemployment tax: new employer **2.7%** on the first $7,000 = **$189/employee/yr**.
- No Florida state income tax withholding.
- Workers' comp: roughly $17/employee/mo for web design (MoneyGeek); generally required at 4+ employees for non-construction businesses.
- Benefits: health often $500–$900/employee/mo if offered; add PTO and equipment ($2.5k–$4k one-time).
- **Loaded cost ≈ salary × 1.10–1.12 before benefits; × 1.2–1.3 with benefits.**
- Productive (billable) hours ≈ 1,300–1,500/yr for a full-time delivery role → loaded cost per billable hour.

## Benchmarks (docs/06)
Web developer $70.8k (Indeed) to $99.6k (Glassdoor); UX designer ~$77.9k; digital PM ~$87k–$131k; AI automation salaried $65k–$140k. Contractors: offshore n8n $10–$55/hr; experienced $40–$100/hr; senior AI-agent work $125–$250+/hr.

## Output
A table comparing employee vs U.S. contractor vs offshore for the role: annual cost, cost per billable hour, risks (quality, time zone, misclassification, IP), and a recommendation. Show the arithmetic (Bash/Python).

---
_Skill S11 in `docs/expert-roster.md`. Preloaded by: talent-hr-advisor, fractional-cfo, tax-accounting-advisor._
