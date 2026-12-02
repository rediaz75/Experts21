---
name: security-privacy-controls
description: "Specify security and privacy controls for an agency handling client credentials and customer data: MFA/SSO, password vault, least privilege, secrets management, vendor DPAs/BAAs, logging, incident response, and FIPA breach duties. Use for security policies, client onboarding/offboarding, vendor reviews, or incident planning."
---
# Security & privacy controls

## Baseline controls (agency)
- Password manager with shared vaults per client; **MFA everywhere**; SSO where possible.
- Named, least-privilege accounts on client systems (no shared logins); access granted per project and **revoked at offboarding**.
- Secrets (API keys, tokens) in a vault or platform credential store, never in workflow nodes, code, docs, or chat.
- Managed devices: disk encryption, auto-updates, EDR/antivirus, screen lock.
- Backups for client sites and self-hosted automations; tested restores.
- Logging and alerts on automations and admin access.
- Vendor register with DPA/BAA status (see `vendor-evaluation`).

## Data handling
Data minimization; redact PII/PHI in logs and prompts; HIPAA-eligible vendors plus BAAs for health clients; prefer self-hosted n8n or enterprise tiers for sensitive flows.

## Incident response (FIPA, Fla. Stat. §501.171)
1. Contain, then preserve evidence, then assess what data and whose.
2. As a third-party agent, **notify the client (covered entity) within 10 days**.
3. The covered entity notifies affected individuals within **30 days**, and the Attorney General if **500+** Floridians are affected. Fines escalate to $500k.
4. Notify the cyber insurer early (policy conditions). Run a post-incident review.

## Output
A controls checklist with status, gaps ranked by risk, a policy or runbook draft, and an owner for each control.

---
_Skill S24 in `docs/expert-roster.md`. Preloaded by: ai-automation-architect, security-privacy-engineer, tech-stack-vendor-manager, regulatory-compliance-counsel, risk-insurance-manager._
