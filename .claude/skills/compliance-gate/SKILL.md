---
name: compliance-gate
description: "Run a go / no-go / fix-first compliance check on a proposed project, campaign, or feature against TCPA/FTSA, ADA/WCAG, HIPAA, FIPA, CAN-SPAM, FTC AI-claims, Florida Bar advertising, and fair-housing rules. Use before scoping or launching any outbound calling/texting, health, personal-data, accessibility, or advertising-claim work."
---
# Compliance checklist & project gating

Run every check that applies. Any **No** on a must-have makes the result **NO-GO** or **FIX-FIRST**.

## A. Calls & texts (TCPA + Florida FTSA)
- [ ] Inbound-only? (lowest risk) If outbound: prior express **written** consent captured and logged for marketing calls/texts?
- [ ] AI or prerecorded voice used? (FCC 24-17: AI voice = artificial voice → consent required)
- [ ] Business named at the start of the call; callback number given; automated opt-out; opt-outs honored within 10 business days or less
- [ ] Florida: calls 8am–8pm only; max 3 calls per 24h on the same subject; all-party consent before recording
- [ ] Contract makes the client the caller, with consent records and indemnity
## B. Accessibility (ADA / WCAG)
- [ ] Built and tested to WCAG 2.1/2.2 AA (automated + manual); no reliance on an overlay alone
- [ ] Responsibility after handoff defined in the contract
## C. Health data (HIPAA)
- [ ] Any PHI involved? If so: BAA with the client, HIPAA-eligible vendors with BAAs, no PHI in general-purpose LLMs
## D. Personal data & security (FIPA)
- [ ] Data minimized; least-privilege access; MFA; secrets in a vault; incident plan with 10-day client notice
## E. Email (CAN-SPAM)
- [ ] Opt-out link, physical address, honest headers and subject lines
## F. Advertising & AI claims (FTC §5)
- [ ] Every performance claim is backed by data; no "guaranteed" results; AI capabilities not overstated
## G. Vertical rules
- [ ] Law firms: Florida Bar advertising rules; the bot gives no legal advice
- [ ] Real estate: fair-housing language in AI-generated listings and ads
- [ ] Medical: no diagnosis or medical advice from bots

## Output
`GO` / `FIX-FIRST (list the fixes)` / `NO-GO (reason)`, the checklist with each item's status, then
**"Compliance screen, not legal advice. Escalate open items to a Florida attorney."**

---
_Skill S15 in `docs/expert-roster.md`. Preloaded by: accessibility-specialist, conversational-voice-ai-specialist, security-privacy-engineer, operations-delivery-manager, regulatory-compliance-counsel, brand-marketing-strategist, sales-partnerships-lead._
