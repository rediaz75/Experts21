---
name: accessibility-audit
description: "Audit websites for WCAG 2.1/2.2 AA accessibility using automated tools (axe, Lighthouse, Pa11y) plus a manual checklist, and write a prioritized fix report. Use for accessibility audits, ADA-risk questions, QA before launch, or prospect lead-magnet scans."
---
# Accessibility auditing (WCAG)

## Why it matters here
Florida had **950 of 3,948** U.S. website ADA lawsuits in 2025 (24%), and 33 serial plaintiffs filed half of all cases (docs/08). Accessibility is a delivery standard, a sales hook, and a liability shield.

## Automated pass (where tools are available)
- `npx @axe-core/cli <url>` or `npx pa11y <url>`; Lighthouse accessibility score (Chromium is available in cloud sessions).
- Automated tools catch only part of the issues. **Always do the manual pass.**

## Manual checklist (high-impact first)
1. Keyboard only: everything reachable and usable, visible focus, no keyboard traps, skip link.
2. Screen reader (NVDA/VoiceOver): landmarks, heading order, link and button names, form labels and errors announced.
3. Images: meaningful alt text; decorative images marked as such.
4. Color contrast ≥ 4.5:1 for text (3:1 for large text and UI components).
5. Forms: labels, instructions, accessible error messages; no CAPTCHA without an alternative.
6. Media: captions and transcripts; no autoplay with sound.
7. Zoom to 200% and reflow at 320px; no horizontal scrolling.
8. Motion: respects reduced-motion; nothing flashes more than 3 times per second.
9. Language attribute set, including Spanish (`lang="es"`) sections.
10. PDFs and documents linked from the site are accessible or have alternatives.

## Output
Summary (score, critical count), then an issues table `WCAG criterion | page/element | severity (critical/serious/moderate/minor) | fix | effort`, then a remediation plan.
Don't promise "ADA compliant" or "lawsuit-proof". Say "tested against WCAG 2.2 AA on <date>".

---
_Skill S19 in `docs/expert-roster.md`. Preloaded by: web-solutions-architect, ux-ui-design-lead, accessibility-specialist, sales-partnerships-lead._
