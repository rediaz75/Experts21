# Research: Opening a Web Design, Development & AI Automation Agency in Miami, FL

This folder is background research for a team of expert agents. Each agent should read this
index first, then the topic files relevant to its role.

**Business concept:** A Miami-based agency that designs and builds websites and web apps, and also
sells AI automations (chatbots, AI voice/phone agents, lead follow-up, workflow automation with tools
like n8n/Make/Zapier, CRM integrations, content pipelines) to small and mid-sized businesses.

**Research date:** December 2, 2026. Figures change; anything involving fees, laws, or salaries
should be re-checked before acting on it.

## Topic files

| # | File | What it covers | Most useful for |
|---|------|----------------|-----------------|
| 1 | [01-market.md](01-market.md) | Miami economy, tech ecosystem, SMB AI adoption, market sizing, pricing benchmarks | Strategy, finance |
| 2 | [02-target-customers.md](02-target-customers.md) | Priority verticals, customer profiles, buying triggers, offers per segment | Sales, marketing, product |
| 3 | [03-competitors.md](03-competitors.md) | Local agencies, AI-automation shops, DIY builders, offshore and freelance competition, positioning gaps | Strategy, sales |
| 4 | [04-startup-and-operating-costs.md](04-startup-and-operating-costs.md) | One-time startup costs, monthly operating costs, two budget scenarios, break-even math | Finance, operations |
| 5 | [05-permits-and-licenses.md](05-permits-and-licenses.md) | Entity formation, county/city business tax receipts, Certificate of Use, taxes, compliance | Legal/compliance, operations |
| 6 | [06-staffing.md](06-staffing.md) | Roles, Miami salary benchmarks, contractor rates, hiring sequence, employer obligations | HR, finance, operations |
| 7 | [07-marketing.md](07-marketing.md) | Positioning, channels, local events and networks, lead magnets, sales process | Marketing, sales |
| 8 | [08-risks.md](08-risks.md) | Biggest risks ranked, with mitigations | Every agent |
| — | [expert-roster.md](expert-roster.md) | The 26 advisory agents, one-line job descriptions, shared skills, and an agent × skill matrix | Building the agent team (built in `.claude/agents` and `.claude/skills`; see `CLAUDE.md`) |
| — | [how-to-talk-to-your-experts.md](how-to-talk-to-your-experts.md) | Example prompts: team questions via the orchestrator, single-expert questions, whole-team questions | Anyone using the agents |
| — | [agent-brains.md](agent-brains.md) | Model (opus/sonnet/haiku) chosen for each agent and why, plus each agent's name, voice and working style | Anyone using or changing the agents |

## Key takeaways (one-page summary)

1. **Demand is real but the market is crowded.** Miami-Dade has ~2.7M residents and roughly 79,000
   employer firms, plus a fast-growing tech scene. Clutch alone lists dozens of Miami web agencies,
   and several already sell "web design + AI automation" ([03](03-competitors.md)).
2. **The AI gap is the opening.** Surveys put small-business AI use anywhere from ~20% (Census) to
   ~55% (Thryv), but the Federal Reserve found only ~7% of small employers using AI have it fully
   built into the business. Most owners have tried ChatGPT; few have working automations. Sell
   implemented results, not "AI" ([01](01-market.md)).
3. **Bilingual is an advantage.** About 70.6% of Miami-Dade residents are Hispanic or Latino. Agencies
   that build and automate in both English and Spanish (and Portuguese for Brazilian clients) can serve
   customers most competitors don't serve well ([02](02-target-customers.md)).
4. **Cheap to start, expensive to scale.** Licenses and formation cost a few hundred dollars. The real
   costs are people (web developers earn roughly $70k–$100k in Miami), insurance (~$3k/yr for E&O +
   cyber + GL), and 3–6 months of runway. A lean founder-plus-contractors model can launch for roughly
   $15k–$30k; a 4-person studio needs about $150k–$250k for its first six months ([04](04-startup-and-operating-costs.md)).
5. **Licensing is light, but compliance isn't.** No state professional license is needed for web
   design. You need a Florida LLC, a Miami-Dade County Local Business Tax Receipt, and a city BTR (plus
   a Certificate of Use, or an "accessory use" approval for a home office, in the City of Miami). Pure
   web design services generally aren't subject to Florida sales tax ([05](05-permits-and-licenses.md)).
6. **The biggest risks are legal and liability risks tied to the AI and web work:** TCPA and Florida's
   FTSA for AI voice and SMS agents (statutory damages of $500+ per call or text), ADA website
   accessibility lawsuits (Florida had about 24% of all U.S. filings in 2025), AI mistakes made on a
   client's behalf, data breaches, and depending on AI vendors' prices and APIs. Also the usual agency
   risks: price competition, scope creep, client concentration, and cash flow ([08](08-risks.md)).

## How the agent team should use this

- Treat numbers as **benchmarks with sources**, not facts about this specific business.
- Each file ends with **"Implications for the agent team"**. Use those as starting instructions.
- Where a file says **"verify"**, a human (or a lawyer or CPA) should confirm before money or legal
  exposure is involved.
- Sources are listed at the bottom of each file. Vendor blogs (insurance brokers, agencies) are
  marked as lower-confidence than government and primary sources.
