# 08 — Biggest Risks

Ranked by **likelihood × impact** for a new Miami web + AI agency. Each risk has mitigations the
agent team should turn into policies.

## 1. Commoditization and price pressure — *High likelihood, high impact*
AI site builders (Wix/Squarespace at $16–$39/mo), $175/mo subscription agencies, offshore
freelancers at $10–$55/hr, and plug-and-play AI receptionist SaaS all lower what clients expect to pay.
Several Miami agencies already market "web + AI."
**Mitigate:** specialize by vertical; sell outcomes with reporting; bilingual quality; productized
packages; recurring care/automation retainers; avoid one-off cheap builds.

## 2. Telephone and SMS law (TCPA + Florida FTSA) — *Medium likelihood, very high impact*
The FCC ruled (Feb 2024) that AI-generated voices are "artificial voices" under the TCPA. Telemarketing
calls/texts need **prior express written consent**. Florida's FTSA allows **$500 per call/text**
(treble if willful), and class actions are common in Florida. Florida also requires all-party consent
to record calls, limits calling hours to 8am–8pm, and caps calls at 3 per 24 hours on the same subject.
**Mitigate:** inbound-first voice agents; consent capture and logging built into every flow; opt-out
handling (honor within 10 business days or less); scripts that identify the business at the start; the
client is the "caller" by contract; legal review before any outbound campaign; never use AI voice for
cold outreach.

## 3. ADA website accessibility lawsuits — *High likelihood (for clients), medium–high impact*
**3,948** website ADA suits were filed in the U.S. in 2025; **950 (24%) were in Florida**, and 33
serial plaintiffs filed half of all cases. Clients sued over a site we built may blame us.
**Mitigate:** build to WCAG 2.1/2.2 AA; run automated and manual audits at launch; contract clause
defining responsibility after handoff (client content changes); offer accessibility monitoring in care
plans; carry Tech E&O. Don't rely solely on overlay widgets.

## 4. AI errors on a client's behalf — *Medium likelihood, high impact*
Chatbots and voice agents can hallucinate prices, policies, or medical/legal advice. Courts have held
companies responsible for what their chatbots say (e.g., *Moffatt v. Air Canada*, 2024, where Air
Canada had to honor a refund policy its chatbot invented).
**Mitigate:** retrieval from approved content only; guardrails and refusal rules; human handoff;
logging and review; disclaimers; no medical/legal advice; client sign-off on knowledge bases; limitation
of liability in the MSA; Tech E&O covering AI services (confirm with the insurer).

## 5. Data security and breach — *Medium likelihood, high impact*
We'll hold client admin logins, CRM/API keys, and customer PII flowing through automations. Florida's
FIPA requires us (as a third-party agent) to notify the client within 10 days. Fines escalate to $500k.
Industry data puts ransomware in most SMB breaches.
**Mitigate:** password manager and SSO; MFA everywhere; per-client least-privilege accounts; secrets in
a vault, not in workflow nodes; self-hosted or enterprise automation tiers for sensitive data; vendor
DPAs/BAAs; incident response plan; cyber insurance (~$111/mo avg).

## 6. AI vendor dependency — *High likelihood, medium impact*
LLM/voice/automation vendors change pricing, deprecate models, rate-limit, or change terms. A
token-cost spike or API change can break client automations and margins.
**Mitigate:** model-agnostic architecture (abstraction layer); pass-through usage billing with caps;
monitoring and alerts on every workflow; documented fallbacks; maintenance retainers that fund upkeep.

## 7. Cash flow and client concentration — *High likelihood, high impact*
Agencies fail from late payments, lumpy project revenue, and one big client leaving.
**Mitigate:** 50% deposits and milestone billing; autopay for retainers; no client over ~25% of
revenue; 3–6 months of runway; grow recurring revenue to 30–50% of the total.

## 8. Scope creep and unprofitable projects — *High likelihood, medium impact*
**Mitigate:** detailed SOWs, change-order process, fixed-scope packages, time tracking against
estimates, project post-mortems.

## 9. Talent cost and retention — *Medium likelihood, medium impact*
Miami tech salaries ($70k–$130k for developers) and cost of living are rising; startups compete for the
same people.
**Mitigate:** contractor bench; hire on signed recurring revenue; productivity via AI tooling; equity or
profit share for key hires; documentation so knowledge isn't held by one person.

## 10. Regulatory and claims risk around "AI" marketing — *Low–medium likelihood, medium impact*
The FTC's "Operation AI Comply" (2024) went after deceptive AI income and performance claims. AI laws
are evolving across states (and in the EU for any EU clients).
**Mitigate:** substantiate every claim with case-study data; avoid "guaranteed" results; the compliance
agent watches federal, Florida, and other relevant state AI rules each quarter.

## 11. Intellectual property — *Low–medium likelihood, medium impact*
Purely AI-generated content may not be copyrightable. Stock, font, and code licenses; client ownership
expectations.
**Mitigate:** clear IP clauses (assignment on full payment; licenses for reusable components);
human-authored creative direction; a license tracking checklist.

## 12. Hurricanes and business continuity — *Medium likelihood (seasonal), medium impact*
Miami's hurricane season runs June–November. Office and power outages, plus client emergencies (a
sudden spike in demand for home-services clients).
**Mitigate:** fully cloud-based operations; remote-capable team; backups and status monitoring; a
documented continuity plan; insurance review. Also an opportunity: pre-season automation offers.

## 13. Key-person risk — *High likelihood early, high impact*
The founder is sales, delivery, and operations at the start.
**Mitigate:** documented SOPs (the agent team can help maintain them); contractor bench; shared
password vault and client documentation from day one.

## Risk register template (for the agent team)

| ID | Risk | Owner agent | Likelihood (1–5) | Impact (1–5) | Score | Mitigation status | Review date |
|---|---|---|---|---|---|---|---|

## Sources

- FCC Declaratory Ruling FCC 24-17 (Feb 2024); 47 U.S.C. §227; 47 CFR 64.1200; Fla. Stat. §501.059 (FTSA): via NextLevel.ai, UseSimple.ai, Consig summaries
- EcomBack, *2025 ADA Website Accessibility Lawsuits Annual Report*; Miami Herald (2025 accessibility lawsuit increase); Seyfarth Shaw counts via Curbcut
- *Moffatt v. Air Canada*, 2024 BCCRT 149 (chatbot liability)
- Fla. Stat. §501.171 (FIPA); MoneyGeek (citing Verizon DBIR on SMB ransomware)
- FTC, "Operation AI Comply" (Sept 2024)
- U.S. Copyright Office, *Copyright and Artificial Intelligence* reports (2024–2025)
- Salary and competitor data: see [06](06-staffing.md) and [03](03-competitors.md)
