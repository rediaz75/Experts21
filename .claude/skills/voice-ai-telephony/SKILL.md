---
name: voice-ai-telephony
description: "Configure AI voice agents and phone automation: telephony setup, call flows, bilingual scripts, disclosures, recording consent, opt-out handling, human handoff, and TCPA/FTSA-safe design. Use for AI receptionist, voice agent, missed-call, or outbound calling work."
---
# Voice & telephony AI

## Default design: inbound-first AI receptionist
1. Greeting: business's registered name; AI disclosure recommended ("I'm the virtual assistant for…"); language choice (EN/ES).
2. Intent detection → FAQ from the approved knowledge base → booking via the calendar or CRM integration.
3. **Human handoff:** transfer or callback on request, on low confidence, on emergencies, or on complaints.
4. Summary sent to the CRM plus a text or email to staff. Missed-call text-back only with appropriate consent.

## Legal requirements (docs/05, docs/08)
- AI-generated voice = "artificial voice" under the TCPA (FCC 24-17, Feb 2024).
- Outbound **telemarketing** with an AI voice needs **prior express written consent** (mobile and residential lines). Florida FTSA: $500/violation (up to 3×).
- Identify the business at the start, give a callback number, and offer an automated opt-out (voice or keypress). Honor revocations within 10 business days or less.
- Florida: calls 8am–8pm; max 3 calls per 24h on the same subject; **all-party consent to record**, so announce recording.
- **Never** use AI voice for cold outreach. Outbound only for consented, informational or transactional calls, after a `compliance-gate` GO.

## Build checklist
Number provisioning and caller ID, call flow diagram, bilingual scripts (fixed text for disclosures), latency target under about 1s, barge-in handling, fallback when systems are down, call logs with redaction, per-minute cost model and cap, monitoring and weekly QA review of transcripts.

## Output
Call flow, scripts (EN/ES), compliance checklist status, cost estimate, test plan.

---
_Skill S23 in `docs/expert-roster.md`. Preloaded by: conversational-voice-ai-specialist, regulatory-compliance-counsel._
