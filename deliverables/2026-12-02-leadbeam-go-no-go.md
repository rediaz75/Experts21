# LeadBeam: go/no-go, what to negotiate, what to charge

*Team answer coordinated by Elena (orchestrator), December 2, 2026. Source document:
`knowledge/orchestrator/LeadBeam-Complete-Playbook.md` (compiled Nov 13, 2026), cited as "L<line>".
This replaces the orchestrator's earlier solo draft, which no expert had reviewed.*

**Experts consulted:** Nadia (offer-pricing-strategist), Simone (fractional-cfo), Theo (web-solutions-architect),
Helena (regulatory-compliance-counsel), Daniel (contracts-ip-counsel), Vera (red-team-reviewer).
One reconciliation round on price. Some experts had web or Python tools blocked, so a few legal, license and
GoHighLevel (GHL) facts are marked "re-verify", and Simone did her math by hand.

> Advisory only. The legal and contract points are research, not legal advice. Verify with a licensed Florida attorney.

## Working interpretation

LeadBeam is treated as a prospective client. The project is to build its Part 4 design system into the
Part 5 landing page.

## (a) Verdict: conditional go on the landing page only, not as written

- **Gate 0: confirm LeadBeam isn't your own brand.** Vera thinks it's more likely yours. The playbook coaches
  "you build the site yourself" (L29), gives "your costs and margin" (L83), asks for "the founder's past web
  work" (L1220), and copies our own #1 offer.
  - **If it is yours:** there's no fee and nothing to negotiate. The page costs about 194 founder hours
    (roughly $14,950 at $75/hr). Fix the product first, because Helena rates the GHL delivery stack no-go as specified.
- **Gate 1: qualify the budget first.** Walk away if LeadBeam can't commit at least $15k in cash with a 50%
  deposit. Nadia, Simone and Vera all expect it can't, and walking away is an acceptable outcome.
- **Gate 2: start with a paid spike.** About 20 hours for $3,750, paid upfront and credited to the build if they
  sign within 30 days. It tests whether LeadBeam will pay and whether Lighthouse >90 holds with their tag stack.
- **Never in scope:** building LeadBeam's delivery stack (missed-call text-back, AI SMS, AI voice). It competes
  directly in our #1 segment, and Helena rates it no-go as specified. It would need its own SOW and compliance gate.
- **Launch conditions:** Helena's builder launch blockers are fixed (below), and LeadBeam's Florida attorney
  signs off in writing on all claims and consent text.

## (b) Top three negotiation points

Two conditions sit above the ranking and aren't traded. If LeadBeam refuses either, we walk:
- **Liability and compliance:** LeadBeam is the sender and advertiser, its attorney certifies its claims, our
  liability is capped at fees, and we can refuse flagged content.
- **Freedom to compete:** no non-compete and no customer non-solicit, with an "independent development"
  carve-out in the NDA. Florida enforces these restraints (Fla. Stat. §542.335; re-verify).

| # | Point | Opening position | Walk-away |
|---|---|---|---|
| 1 | Scope lock and acceptance | Spec is the Nov 13 playbook plus an exclusions list. Acceptance is a checklist; Lighthouse is measured before their tracking tags go in. Their KPIs are not acceptance criteria. Change orders at $150/hr. | A fixed fee for "the PRD" with no exclusions, unlimited revisions, KPI-based acceptance, or a deadline with penalties |
| 2 | Payment and IP | 50/25/25. The final 25% is due at launch or 10 business days after staging acceptance, whichever is first, and before DNS cutover. IP transfers on full payment; LeadBeam's accounts are in its name from day one. | Deposit under 50%, IP before payment, or payment in equity, revenue share or deferral |
| 3 | Client dependencies and deemed acceptance | Their inputs are due in 5 business days, or the timeline slips. Silence for 5 days counts as acceptance. If inputs are more than 15 days late, we invoice work done. Stop work if unpaid work exceeds $5k. | No deemed acceptance, so their attorney, A2P texting registration or translator could hold our final payment indefinitely |

## (c) Price

Cost basis: $75/hr blended (60/40 founder/offshore) plus $400 of direct cost per project. Hours are Theo's
estimates. All figures are *estimates*.

| | Spike | **Core (lead with this)** | Launch | Full (later phase only) |
|---|---|---|---|---|
| Hours P50 / P80 | ~20 | 113 / 135 | 194 / 235 | 284 / 345 |
| List price | $3,750 | **$17,500** | $29,500 | $42,000 |
| Gross margin P50 / P80 | ~60% | 49% / 40% | 49% / 39% | 48% / 37% |
| Walk-away floor | — | $15,000 | $25,000 | $36,500 |

- **Payment:** Core is 50/50 and Launch is 50/25/25, with the final payment always before DNS cutover.
- **Care plan:** $250/mo (Essentials) or $500/mo (Care + Edits), 6-month minimum, billed quarterly in advance.
- **Pass-through:** every account is in LeadBeam's name on its card. If we ever pay a vendor, we bill cost +20% with a $200 float.
- **Excluded:** copy, translation, legal pages, A2P registration, trademark clearance, video, and any results.
- **Margin risk:** a 30% overrun on top of P80 hours drops Launch to about 21% gross margin.
- **Capacity:** Launch takes most of a founder's month; Full would block selling (Simone).

## Compliance must-fixes before launch (Helena)

1. **SMS consent (top risk).** L1140 sends a text on every form submission, but the consent box at L923 is
   optional, and the calculator collects phone numbers with no consent box (L714). Text only when the box is
   checked, add the box to every form, never make it required, and log each consent.
2. **Accessibility.** Teal links (~3.07:1) and the focus ring (~2.83:1) fail contrast; success green fails for
   normal text; the CTA color is specified two ways (L295 vs L293/L966); the live feed and rotating text need a pause control.
3. **Claims.** Reword "Answered in under 60 seconds — guaranteed" to "text back" with a guarantee-terms page;
   L902 says "Live in 21 days" without the "or month one is free" remedy; label the "14 sec" chip (L574) as a
   sample; the 80% statistic's "Harvard Business Review" attribution looks wrong; disclose founding-client
   discounts next to testimonials.
4. **Calculator.** Make the 40% recovery rate adjustable and call the result revenue, not profit.
5. **Tracking and email.** Load Clarity and the Meta Pixel only after consent, with form masking; CAN-SPAM
   footers on report and newsletter emails; turn call recording off or play an announcement.
6. **FIPA** was overstated in the draft: contact-form data isn't "personal information" under §501.171. The real
   exposure is the GHL login credentials we'd hold.

## What changed from the solo draft

**Confirmed:** page only; fixed fee; no discounting; no non-compete; fix-first compliance status; ability to pay is the main risk.

**Changed:**
- Hours were 30–70% too low.
- Cost basis is $75/hr, not $55/hr (Simone: $55 was below the cheapest offshore rate in docs/06).
- Prices are now $17.5k / $29.5k / $42k instead of $7.5k / $15k / $25k. The Sprint was dropped (about $66/hr on Theo's hours) and the paid spike added.
- Care plan is $250 or $500 instead of $350 (the $350 plan was about 29% margin on its own scope).
- Deposit is 50%, not 40%.
- Negotiation points re-ranked: liability/compliance and freedom to compete became non-negotiable preconditions; client dependencies became point 3.

## Disagreements

- **Floors:** Vera wants stricter floors of about $17.6k for Core and $29.8k for Launch, which would make the list price the floor.

## Verify before acting

- Fla. Stat. §542.335 and other legal points (Helena and Daniel couldn't reach the web in this run).
- Third-party component licenses for MagicUI Pro, reactbits and 21st.dev (unverified).
- GHL features and pricing.
- Simone's hand calculations.

## Next steps

1. Confirm whether LeadBeam is a client or your own brand (Gate 0).
2. If a client: ask for its budget before writing a proposal; walk if under $15k cash with a 50% deposit.
3. Offer the $3,750 paid spike; lead the proposal with Core at $17,500.
4. Have Daniel draft the MSA/SOW with the two preconditions and the three negotiation points; attorney review.
