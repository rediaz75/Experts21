# 04 — Startup and Operating Costs

All figures are in USD. "Sourced" figures cite a source; everything else is a **planning estimate**
to refine with real quotes.

## One-time startup costs

| Item | Lean (founder + contractors) | Studio (3–5 people) | Basis |
|---|---|---|---|
| Florida LLC Articles of Organization | $125 | $125 | Sourced: Sunbiz ($100 filing + $25 registered agent designation) |
| Registered agent service (optional) | $0–$150 | $0–$150 | Estimate |
| Fictitious name (DBA), if trading under another name | $50 | $50 | Estimate: FL fictitious name filing |
| Miami-Dade County + city Business Tax Receipts, Certificate of Use | $100–$500 | $200–$800 | Sourced in part: see [05](05-permits-and-licenses.md) |
| Legal: operating agreement, MSA/SOW, DPA, AI-use and privacy templates | $1,500–$3,000 | $3,000–$7,500 | Estimate |
| Accounting setup (CPA consult, bookkeeping setup) | $500–$1,000 | $1,000–$2,500 | Estimate |
| Computers, monitors, peripherals | $2,500–$4,000 | $10,000–$20,000 | Estimate ($2.5k–$4k per person) |
| Brand identity + own website | $0–$1,500 (in-house) | $0–$3,000 | Estimate |
| Office deposit / furniture | $0 (coworking) | $2,000–$10,000 | Estimate |
| Launch marketing (photo/video, ads, events, collateral) | $2,000–$5,000 | $5,000–$15,000 | Estimate |
| **Subtotal (one-time)** | **≈ $7k–$15k** | **≈ $21k–$59k** | |

## Monthly operating costs

| Item | Lean / month | Studio / month | Basis |
|---|---|---|---|
| Workspace | $140 (virtual office) – $450 (coworking) | $1,500–$6,000 | Sourced: Mindspace virtual office $140, coworking $229–$289, private office from $475/person; Miami coworking median ~$449; Brickell serviced desks $350–$750 |
| Insurance: Tech E&O | ~$94 | $150–$250 | Sourced: Insureon web designer avg $94/mo |
| Insurance: Cyber | ~$111 | $150–$250 | Sourced: Insureon avg $111/mo |
| Insurance: General liability (or BOP ~$64) | ~$38 | $50–$100 | Sourced: Insureon |
| Workers' comp (if employees) | — | ~$17/employee | Sourced: MoneyGeek avg for web design |
| Software: design and dev (Figma, GitHub, IDE/AI coding tools) | $100–$200 | $300–$800 | Estimate |
| Software: Google Workspace/M365, Slack, PM tool | $50–$100 | $150–$400 | Estimate |
| Software: CRM, proposals, e-sign, accounting (QuickBooks/Xero) | $100–$250 | $250–$600 | Estimate |
| Automation platforms (n8n cloud/self-host, Make, Zapier) | $50–$200 | $200–$600 | Estimate |
| LLM APIs, voice/telephony, SMS for **internal + demo** use | $50–$300 | $300–$1,500 | Estimate (client usage passed through) |
| Hosting for client care plans (WP Engine, Vercel, Cloudflare, etc.) | $50–$300 | $300–$1,500 | Estimate (recovered via care plans) |
| Marketing (ads, events, memberships, content) | $500–$2,000 | $2,000–$8,000 | Estimate |
| Contractors (overflow dev/design) | variable | variable | See [06](06-staffing.md) |
| Payroll (salaries + ~10–12% employer taxes/benefits minimum) | $0 (owner draws) | $20,000–$40,000 | See [06](06-staffing.md) |
| Bookkeeping/CPA | $200–$500 | $500–$1,500 | Estimate |
| Phone, internet, misc. | $100–$200 | $300–$800 | Estimate |
| **Total (ex-payroll)** | **≈ $1.6k–$5k** | **≈ $6k–$23k** | |
| **Total incl. payroll** | **≈ $1.6k–$5k** | **≈ $26k–$63k** | |

Annual recurring government fees: Florida LLC annual report **$138.75** (due by May 1; **$400 late
fee**), plus county and city BTR renewals due by **September 30** each year.

## Scenario summary

| | Lean | Studio |
|---|---|---|
| One-time | $7k–$15k | $21k–$59k |
| Monthly burn | $1.6k–$5k | $26k–$63k |
| Recommended runway | 6 months of burn + one-time ≈ **$15k–$45k** | 6 months ≈ **$180k–$440k** (realistically ~$150k–$250k if launching with 3 people) |

## Break-even math (illustrative)

**Lean:** $4k/mo costs + a founder salary target of $6k/mo = $10k/mo needed.
- e.g., 1 website at $6k/mo + 8 automation/care retainers at $500 avg = $10k. **Achievable within 3–6 months**
  if the founder sells consistently.

**Studio (4 people):** ~$45k/mo costs.
- At 60% gross margin on delivery, it needs ~$75k/mo revenue: e.g., 6 websites at $8k avg ($48k) + 40
  retainers at $700 avg ($28k). **Typically 12–24 months** to reach this. Don't hire ahead of signed
  recurring revenue.

## Cost-control notes

- **Florida has no state personal income tax.** LLC pass-through profits aren't taxed at the state
  level. C-corps pay 5.5% Florida corporate income tax. Confirm entity and tax election with a CPA.
- **Coworking beats a lease** in year 1. Class A office in Brickell runs $80–$110/sq ft/yr
  full-service, Wynwood Class A $50–$70, and the citywide average is ~$60–$67/sq ft before CAM/NNN charges.
- **Pass through usage costs.** Bill LLM tokens, telephony minutes, and SMS at cost plus a margin with
  caps written into the SOW.
- **Self-host n8n** once volume justifies it to cut per-task platform fees.

## Implications for the agent team

- **Finance agent:** Start from the Lean scenario. Trigger the first hire only when signed recurring
  revenue covers ~1.5× the hire's loaded cost.
- **Operations agent:** Keep a SaaS register and review it monthly. Tool sprawl is the most common silent cost.
- **Pricing agent:** Every automation quote must separate the build fee, the retainer, and pass-through usage.

## Sources

- Florida Dept. of State, Division of Corporations: LLC fees ($138.75 annual report; $400 late fee) — dos.fl.gov/sunbiz
- Svetro, "How to Start a Florida LLC in 2026" ($125 Articles of Organization)
- Miami-Dade Tax Collector: Local Business Tax categories — mdctaxcollector.gov
- Mindspace, *Miami Office Space Costs 2026*; SquareFoot Blog (Brickell 2026); Workin.space; MatchOffice (coworking pricing)
- Insureon, *Web and UX/UI Designer Business Insurance Costs*; MoneyGeek, *Best Web Design Business Insurance (2026)*
- Florida Trend ("Follow the Laws": 5.5% corporate income tax); PayDay, *Florida Payroll Taxes 2026*
