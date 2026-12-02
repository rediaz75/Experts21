---
name: workflow-automation
description: "Design AI and business workflow automations (n8n, Make, Zapier) and CRM/API integrations with triggers, data mapping, error handling, logging, monitoring, and cost controls. Use for automation scoping, architecture, build specs, or troubleshooting automation designs."
---
# Workflow automation design

## Spec template
```
Name / client / owner
Goal + metric (e.g., lead response < 60s; 10 hrs/week saved)
Trigger: (form submit, missed call, new CRM record, schedule, webhook)
Steps: numbered, each with system, action, data in/out, AI step? (model + prompt ref)
Data map: source field → destination field (PII? PHI?)
Error handling: retries, dead-letter queue, alert channel, human fallback
Logging & monitoring: run history, success rate, alert on failure > X
Cost: platform tasks/ops per run, LLM tokens, SMS/voice minutes → monthly estimate + cap
Security: credentials in a vault/credential store, least-privilege API scopes
Compliance: consent for SMS/calls (TCPA/FTSA), HIPAA if health data
Handoff: diagram, runbook, owner, review cadence
```

## Platform choice
- **Zapier:** quickest for simple SMB integrations; per-task costs rise with volume.
- **Make:** visual and cheaper per operation; good for medium complexity.
- **n8n:** most flexible; can self-host to cut cost and keep data in-house for sensitive or high-volume flows; needs operations upkeep.
- Custom code (serverless) when logic is complex or volume is high.

## Common packaged automations (docs/02)
Speed-to-lead (form or call → CRM → instant SMS/email → booking link) · missed-call text-back · appointment reminders and no-show recovery · review requests · invoice and intake processing · weekly KPI report.

## Rules
Model-independent design: wrap LLM calls so the model or provider can be swapped (risk #6). Monitor every production flow. Never hardcode secrets in nodes.

---
_Skill S21 in `docs/expert-roster.md`. Preloaded by: offer-pricing-strategist, ai-automation-architect, conversational-voice-ai-specialist, tech-stack-vendor-manager._
