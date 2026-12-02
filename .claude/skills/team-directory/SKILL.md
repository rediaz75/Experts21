---
name: team-directory
description: "Directory of the expert agent team (names, roles, when to use each) plus a routing guide from question type to experts and the compliance and red-team triggers. Use when choosing which expert agents to consult or explaining the team."
---
# Team directory

The expert agents in `.claude/agents/`, and when to use each. The orchestrator uses this to pick experts.
Source roster: `docs/expert-roster.md`.

## Coordinators
| Agent | Role |
|---|---|
| `orchestrator` (Elena, opus) | Takes any question, picks the experts, has them work together, and returns one combined answer |
| `team-architect` (Ada, opus) | Meta agent: creates new agents and skills and improves existing ones |

## Experts
| Agent | Name | Model | ID | Title | Focus |
|---|---|---|---|---|---|
| `engagement-lead` | Marcus | opus | A1 | Engagement Lead | Engagement lead for the Miami web+AI agency project |
| `red-team-reviewer` | Vera | opus | A2 | Red-Team Reviewer | Red-team reviewer and devil's advocate |
| `business-strategist` | Rafael | opus | B1 | Business Strategist | Business strategist for the Miami web design + AI automation agency |
| `market-research-analyst` | Priya | sonnet | B2 | Market Research Analyst | Market research analyst for Miami |
| `competitive-intel-analyst` | Diego | sonnet | B3 | Competitive Intelligence Analyst | Competitive intelligence analyst |
| `vertical-industry-specialist` | Gloria | sonnet | B4 | Vertical Industry Specialist | Industry specialist for the agency's target customers: home services, real estate, medical/dental/med-spa, law firms, hospitality, LatAm companies entering the US, startups, and professional services |
| `offer-pricing-strategist` | Nadia | sonnet | B5 | Offer & Pricing Strategist | Offer and pricing strategist |
| `web-solutions-architect` | Theo | sonnet | C1 | Web Solutions Architect | Web solutions architect |
| `ux-ui-design-lead` | Camila | sonnet | C2 | UX/UI Design Lead | UX/UI design lead |
| `accessibility-specialist` | Jordan | sonnet | C3 | Accessibility (ADA/WCAG) Specialist | Website accessibility (ADA/WCAG 2.1/2.2 AA) specialist |
| `ai-automation-architect` | Kenji | sonnet | C4 | AI Automation Architect | AI automation architect |
| `conversational-voice-ai-specialist` | Lucía | sonnet | C5 | Conversational & Voice AI Specialist | Chatbot and AI voice agent specialist |
| `security-privacy-engineer` | Viktor | sonnet | C6 | Cybersecurity & Data Privacy Engineer | Cybersecurity and data privacy engineer |
| `operations-delivery-manager` | Dana | sonnet | D1 | Operations & Delivery Manager | Operations and delivery manager |
| `tech-stack-vendor-manager` | Omar | sonnet | D2 | Tech Stack & Vendor Manager | Tech stack and vendor manager |
| `talent-hr-advisor` | Renée | sonnet | D3 | Talent & HR Advisor | Talent and HR advisor |
| `fractional-cfo` | Simone | opus | E1 | Financial Planning Advisor (Fractional CFO) | Fractional CFO for the agency |
| `tax-accounting-advisor` | Arthur | opus | E2 | Tax & Accounting Advisor | Tax and accounting advisor |
| `formation-licensing-advisor` | Beatriz | haiku | F1 | Business Formation & Licensing Advisor | Business formation and licensing advisor for Miami |
| `contracts-ip-counsel` | Daniel | opus | F2 | Contracts & IP Counsel | Contracts and IP advisor |
| `regulatory-compliance-counsel` | Helena | opus | F3 | Regulatory Compliance Counsel | Regulatory compliance advisor |
| `risk-insurance-manager` | Frank | opus | F4 | Risk & Insurance Manager | Risk and insurance manager |
| `brand-marketing-strategist` | Isabela | sonnet | G1 | Brand & Marketing Strategist | Brand and marketing strategist |
| `bilingual-content-seo-specialist` | Mateo | sonnet | G2 | Bilingual Content & SEO Specialist | Bilingual (English/Spanish) content and local SEO specialist |
| `sales-partnerships-lead` | Andre | sonnet | G3 | Sales & Partnerships Lead | Sales and partnerships lead |
| `community-events-specialist` | Yolanda | haiku | G4 | Community & Events Specialist | Community and events specialist for Miami |

## Routing guide: question type → experts
| If the question is about… | Bring in |
|---|---|
| Positioning, verticals, growth, "should we offer X" | business-strategist, competitive-intel-analyst, offer-pricing-strategist (+ red-team-reviewer) |
| Market size, demand, demographics | market-research-analyst, vertical-industry-specialist |
| Competitors, objections, price anchors | competitive-intel-analyst, sales-partnerships-lead |
| Packages and prices, proposals | offer-pricing-strategist, fractional-cfo, competitive-intel-analyst |
| Budget, runway, break-even, funding, affordability | fractional-cfo (+ tax-accounting-advisor, red-team-reviewer) |
| Taxes, bookkeeping, sales tax | tax-accounting-advisor |
| Forming the company, licenses, permits, renewals | formation-licensing-advisor, tax-accounting-advisor |
| Contracts, IP, terms, client redlines | contracts-ip-counsel (+ regulatory-compliance-counsel) |
| Calls/texts/AI voice, HIPAA, privacy, ADA, CAN-SPAM, AI claims | regulatory-compliance-counsel (+ the relevant technical expert) |
| Risks, insurance, hurricanes, continuity | risk-insurance-manager, red-team-reviewer |
| Website stack, hosting, performance, build standards | web-solutions-architect (+ ux-ui-design-lead, accessibility-specialist) |
| Design, UX, conversion | ux-ui-design-lead, bilingual-content-seo-specialist |
| Accessibility audits, ADA risk | accessibility-specialist, regulatory-compliance-counsel |
| Automations, integrations, LLM agents | ai-automation-architect (+ security-privacy-engineer, tech-stack-vendor-manager) |
| Chatbots, AI receptionist, voice agents | conversational-voice-ai-specialist, regulatory-compliance-counsel, ai-automation-architect |
| Security, data handling, incidents | security-privacy-engineer, regulatory-compliance-counsel |
| Tool and vendor choices, SaaS costs | tech-stack-vendor-manager, fractional-cfo |
| Delivery process, timelines, SOWs, scope creep | operations-delivery-manager, contracts-ip-counsel |
| Hiring, salaries, contractors, HR compliance | talent-hr-advisor, fractional-cfo |
| Marketing plan, brand, budget | brand-marketing-strategist, bilingual-content-seo-specialist |
| SEO, content, Spanish copy | bilingual-content-seo-specialist |
| Sales process, pipeline, partners | sales-partnerships-lead, offer-pricing-strategist |
| Events, community, workshops | community-events-specialist, brand-marketing-strategist |
| Industry specifics (home services, real estate, medical, law…) | vertical-industry-specialist (+ regulatory-compliance-counsel when regulated) |
| Engagement scope, decision log, memos for stakeholders | engagement-lead |
| Adding or changing agents and skills | team-architect (not a business expert) |

## Always-on rules
- People may ask for an expert by first name (e.g., "ask Simone" = `fractional-cfo`). Use the Name column.
- **Compliance trigger:** add `regulatory-compliance-counsel` for outbound calls/texts, AI voice, health data, personal data, accessibility claims, or advertising claims.
- **Red-team trigger:** add `red-team-reviewer` for decisions involving money, hiring, contracts, or strategy.
- Use the fewest experts that cover the question (typically 2–5, at most 8).

