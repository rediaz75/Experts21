# LeadBeam: go/no-go, what to negotiate, what to charge

*Prepared by Elena (orchestrator), December 2, 2026. Source document: `knowledge/orchestrator/LeadBeam-Complete-Playbook.md` (compiled Nov 13, 2026), cited below as "Playbook L<line>".*

> **Process disclosure (read first).** In this run I had no tool for calling the expert agents (the Agent tool was not available), so **no expert agent was consulted**. Everything below is my own analysis. I used the team's documented methods (`pricing-packaging`, `contract-drafting`, `compliance-gate`, `assumption-stress-test`) and `docs/`. I have not invented any expert findings. Before you send a proposal, run this through `/ask-experts` so Nadia, Simone, Theo, Helena, Daniel and Vera can check it. All hour and margin figures are **my estimates**.

## Working interpretation (and how the answer changes if it's wrong)

**Assumed:** LeadBeam is a prospective client. "The project" means building what the playbook specifies for LeadBeam: the brand and design system (Part 4) implemented as the landing page in the PRD (Part 5), plus the LeadBeam System automation stack only if the document puts it in scope.

**What the document actually puts in scope:**
- **Clearly in scope: the landing page.** Part 5 is titled "Product Requirements Document: LeadBeam Landing Page" (L505). Its primary conversion is "Book a Free Lead Audit" (L511). The development priority list covers nav, hero, audit form, sections, pricing, calculator, demo and video, social proof, footer, the Spanish pass, dark mode and performance (L1185–1194). The landing page also needs live CRM plumbing: a GoHighLevel webhook that creates a contact and an opportunity and triggers a confirmation text and email (L926, L1140), call tracking with dynamic number insertion (L1123), and an analytics stack (L1121–1134).
- **Partly in scope: the brand.** Part 4 is a finished specification (palette, type, tokens, components at L273–501). That work is done and we only implement it. **No logo exists yet.** It is listed under "Design Assets Needed" (L1213), along with custom trade icons and an OG image (L1216, L1219).
- **Not in scope as written: the LeadBeam System delivery stack** (missed-call text-back, bilingual AI SMS and chat, 7-touch follow-up, review automation, AI voice receptionist). Parts 1 and 5 describe it as **LeadBeam's product, which LeadBeam builds for its own clients** (L52–59, L76–79, L508). The page's demo is "entirely simulated in the browser; no real calls or texts sent" (L879). The PRD only needs a "real CRM setup, with sample data" so it can take mockup screenshots (L1215). A "Text DEMO" line is optional (L880).

**If the interpretation is wrong:**
- **If LeadBeam is actually your own plan, the answer changes completely.** The playbook is written to "you", a West Kendall front-end developer who builds "the site yourself, so no subcontractor margin" (L29, L764, founder placeholder "Ramon" at L817). If that founder is you, there is no client and no fee. The question becomes "should we adopt this playbook?" Then docs/04 puts your own brand and site at $0–$1,500 in-house, and the compliance fixes below still apply.
- **If LeadBeam wants us to fulfil its client builds wholesale (white-label),** this becomes a wholesale-pricing and partnership decision, not a project quote.
- **If LeadBeam wants us to build its GoHighLevel delivery snapshot,** see Option D and the conflict discussion below.

---

## Recommendation
**Yes, with conditions. Don't take it as written.** Take on the **landing page only** (Part 4 implemented, Part 5 built), at a fixed fee for a locked phase. Lead with **"Launch Page" at $15,000** (50/25/25). Offer **"Foundation Sprint" at $7,500** as the down-sell and **"Full PRD" at $25,000** as the upsell, plus a **$350/month care plan**. Decline the delivery-stack build for now: it would equip a direct competitor in our #1 segment, and it would put us upstream of TCPA/FTSA exposure. Make four copy fixes a condition of launch: guarantee terms, statistic sourcing, calculator assumptions, and testimonial disclosure.

## Why

**1. The page itself is buildable and well specified, which is unusual.** The PRD gives copy, measurements, component names, formulas, accessibility rules and a testing checklist (L1196–1210). It already corrects its own contrast problem: the CTA moves to `#C2410C` because white on `#FF7A45` is only 2.6:1 (L293, L966). It also has an honesty rule: no invented testimonials or results (L515). Low ambiguity means lower scope-creep risk, if we lock the PRD version.

**2. Some things in the playbook are a problem to build as written.** These are their claims on their page, but we'd be shipping them.

| # | Issue (Playbook line) | Why it matters | Fix (condition of launch) |
|---|---|---|---|
| 1 | "Every lead answered in under 60 seconds — guaranteed" (L655). The hero says "60-second response guarantee" (L557). | "Answered" suggests a human answer, but the system sends an automated text. Carrier or A2P filtering delays are outside LeadBeam's control. The FTC treats guarantees as claims that need clear material terms (docs/05 FTC §5; docs/08 risk #10). | Reword to "Auto-text reply within 60 seconds". Link a Guarantee Terms page covering what counts as a lead, measurement, exclusions and remedy. LeadBeam's attorney approves it. |
| 2 | "Live in 21 days or month one is free" (L65, L558) | It depends on the client delivering assets and on A2P 10DLC approval timing. | Terms say the clock starts when the client's materials and carrier registration are complete. |
| 3 | Statistics (L595–599): "62% unanswered" and "85% never call back" come from a vendor blog. "80% less likely after 5 minutes" is attributed to HBR via a third-party calculator page. | These are secondhand, vendor-biased sources. The attribution chain for the 5-minute figure is weak. | Verify each figure against its primary source before launch, or soften it to "industry estimates suggest…" with the source shown. The PRD already requires source links (L608). |
| 4 | Calculator (L703–713): treats every missed call as a new prospect and assumes a fixed **40% recovery rate** "conservative" (L734), even though the business has no data yet. | The output is a performance-style claim. "Conservative" is an unsubstantiated claim. Repeat callers, existing customers and spam inflate the figure. | Expose the recovery rate as an adjustable input. Add an input for "% of missed calls that are new customers". Drop the word "conservative" until real client data exists. Keep the disclaimer at L715. |
| 5 | Founding-client deal: discount in exchange for a case study, a video testimonial and two referrals "if happy" (L69, L765) | FTC Endorsement Guides require disclosure of a material connection (here, a 50% discount). The FTC's 2024 rule on reviews and testimonials (16 CFR Part 465) bars incentives that depend on the review being positive. | Show "Founding client, received discounted setup" next to every testimonial. Make the incentive independent of sentiment. Keep written permissions (L780). |
| 6 | "Review-request automation that grows their star rating" (L56, L802) | If it filters happy customers to Google and unhappy ones elsewhere, that's review gating, which Google's policy and the FTC review rule prohibit. | Send the same review request to every customer. This mainly affects LeadBeam's product, not our page, but the page copy shouldn't promise rating growth. |
| 7 | SMS on the audit form (L923, L926, L1140), call tracking (L1123), Clarity session recording (L1133), Meta Pixel (L1122) | TCPA/FTSA: the form texts that person, and follow-ups may count as marketing. Florida requires all-party consent to record calls (docs/05, docs/08 risk #2). Session replay has drawn Florida wiretap-statute claims. | Unchecked consent box (already specified). Consent text, SMS Terms and Privacy Policy written by LeadBeam's attorney. Configure call tracking with no recording, or with a recording disclosure. Mask form fields in Clarity. Use a cookie-consent banner. |
| 8 | Integration logos (L848) | False "works with" claims and trademark use | The PRD already requires confirming each one (L849). Make it an acceptance item. |
| 9 | Small inconsistencies: DaisyUI theme names `leadtobooked-*` (L417, L1048) and the "Talk to Ramon" placeholder (L817) | Looks like an earlier brand name. It's harmless, but suggests the brand name may not be final. | Confirm the brand name **and a USPTO/Sunbiz clearance search** before we draw a logo. |

**Compliance gate (my screen, not Helena's): FIX-FIRST.**

| Check | Status |
|---|---|
| A. TCPA/FTSA | Open. Inbound form-triggered texts only. Consent language, SMS Terms and A2P 10DLC registration are pending LeadBeam's attorney. LeadBeam must be the sender by contract. |
| B. ADA/WCAG | Pass by design. 2.1 AA is specified at L1101–1110. Contract must say who is responsible after handoff. |
| C. HIPAA | N/A |
| D. FIPA/security | Open. Form PII goes to GHL. Need least-privilege access, our access removed at handoff, and a 10-day breach notice. |
| E. CAN-SPAM | Open. The newsletter needs an unsubscribe link and a physical address (L943). |
| F. FTC claims | **FIX-FIRST:** items 1–6 above. |
| G. Vertical rules | N/A for the page itself. |

*Compliance screen, not legal advice. Escalate open items to a Florida attorney.*

**3. Strategic conflict: LeadBeam is a direct competitor.** docs/02 ranks home services as our **#1** segment, with the same offer: "AI voice/SMS receptionist + booking + local SEO site" (docs/02 L13). LeadBeam sells exactly that, bilingual, in Miami-Dade (L20, L27). Building its public page is a normal paid job. Building its **delivery stack** (the GHL snapshot) would hand a competitor our core product. It would also put us upstream of every TCPA/FTSA claim from its clients' missed-call texts and AI calls (docs/08 risk #2: $500 per text, treble if willful). So: page yes, delivery stack no for now. Also refuse any non-compete or exclusivity covering home services.

**4. Red-team pass (my own; Vera did not review this).** The biggest risk isn't delivery. It's **willingness to pay.** LeadBeam is pre-revenue (L515). It prices its own website plus automation at $1,497–$4,997 (L77–79). Its founder is a front-end developer, and the PRD is "built for AI-assisted development tools like Cursor" (L1264). Expect "can you do it for $3–5k?" Don't discount (the playbook's own rule at L91). Shrink the scope instead, which is why the $7,500 Foundation Sprint exists. Kill criterion: if they won't pay at least the Sprint price with a 50% deposit, walk away.

## Key numbers

**Effort by deliverable (estimate, assuming AI-assisted development and copy-paste component libraries)**

| Deliverable (Playbook ref) | Sprint | Launch | Full |
|---|---|---|---|
| Kickoff, PRD walkthrough, asset intake | 4 | 6 | 8 |
| Next.js + next-intl `/` and `/es`, Tailwind tokens, DaisyUI theme, shared components (L1047–1099) | 14 | 14 | 16 |
| Nav + Hero (Live Lead Feed simplified in Sprint/Launch) (§1–2) | 8 | 10 | 14 |
| Problem, Solution, Features, Social Proof State A, Pricing + comparison, Integrations/Trust, Final CTA, Footer (§3–5, 7–9, 11, 13) | client builds | 30 | 36 |
| Missed-Revenue Calculator + tests against 5 cases (§6, L1200) | 10 | 10 | 12 |
| Audit form modal, GHL calendar embed, webhook, Turnstile (§12, L1139) | 12 | 14 | 16 |
| Live Text-Back Demo, Framer Motion, keyboard, aria-live (§10) | — | — | 16 |
| Dark mode, full MagicUI/reactbits animation set, exit intent, `?trade=` personalization | — | — | 22 |
| Logo + icon kit + 6 trade SVGs + OG image (L1213–1219) | — | — | 16 |
| GA4/GTM events, Clarity, consent banner, DNI (L1121–1134) | 2 | 8 | 10 |
| SEO meta, JSON-LD, sitemap, hreflang (L1112–1119) | 2 | 4 | 4 |
| Spanish implementation + native review (copy translation supplied by client) | 2 | 8 | 10 |
| QA: axe + VoiceOver/NVDA, Lighthouse tuning, cross-browser | 6 | 16 | 22 |
| PM, meetings, 2 revision rounds | 6 | 15 | 20 |
| **Total hours** | **~66** | **~135** | **~222** |

**Price and margin math**

| Item | Sprint | **Launch (recommended)** | Full | Basis |
|---|---|---|---|---|
| Fixed fee | $7,500 | **$15,000** | $25,000 | Estimate |
| Effective rate | $114/hr | $111/hr | $113/hr | Fee ÷ hours. Within docs/01 boutique $100–$150/hr (sourced) |
| Delivery cost at $55/hr blended | $3,630 | $7,425 | $12,210 | Estimate: founder + contractor mix. docs/06 lists dev agencies at $60–$100/hr and n8n specialists at $40–$100/hr (sourced) |
| Gross margin | 52% | **50.5%** | 51% | Meets the `pricing-packaging` target of ≥50–60% |
| Market anchor | — | docs/01: simple brochure site (agency) $2.5k–$8k; mid-tier $8k–$30k; boutique $5k–$35k+ | Same | Sourced (vendor sources, lower confidence) |
| Timeline | 2 weeks | 4–5 weeks | 6–8 weeks | Estimate |

Margin sensitivity: if hours overrun 30% on Launch (176h), GM falls to 35%. If we fall back to U.S. overflow help at $100–$150/hr (docs/06), Launch at $100/hr gives GM of about 10%. That is why scope lock and change orders are negotiation point #1.

**Recurring and pass-through**

| Line | Price | Basis |
|---|---|---|
| Care plan (recommended) | **$350/mo**, 3-month minimum: monitoring, monthly dependency and security patches, monthly axe scan + quarterly manual a11y check, up to 2 hrs of content edits (includes the State A → B social-proof swap), analytics health check | docs/01 hands-on care $150–$350/mo (sourced). About 3 hrs/mo of delivery ≈ $165 cost, so GM ≈ 53% (estimate) |
| Growth plan (optional) | $750/mo: care + 5 hrs/mo of A/B tests (L1226–1237) and new trade landing pages | Estimate |
| Pass-through (in **LeadBeam's own accounts, on its card**) | Vercel/Netlify, domain, GoHighLevel subscription, LC Phone/Twilio SMS and minutes, A2P 10DLC fees, LLM usage. If we ever pay one, bill at cost + 15% with a monthly cap in the SOW. | docs/04 cost-control notes. Playbook cites GHL $97/$297/mo (L83). Vendor blog, **verify current pricing** |
| Change orders | $125/hr, quoted before work starts | Within docs/01 $100–$150/hr |
| Option D: GHL delivery snapshot (Lead Engine tier, no voice) | **Not recommended now.** If later approved: ~80 hrs, **$10,000** + $400/mo upkeep + usage pass-through, and only after a full compliance gate | docs/01 simple automation $1.5k–$5k + chatbot $2.5k–$8k ranges (estimates) |

Sales tax: website design services are generally not taxable in Florida (docs/05, TAA 01A-019 reference), but hosting resale and care-plan bundles need checking. **Verify with a CPA.**

## The three things to negotiate (ranked)

| Rank | Point | Our opening position | Our walk-away |
|---|---|---|---|
| **1** | **Scope lock and acceptance criteria** | Fixed fee for one named phase, tied to "Playbook v. Nov 13, 2026." Inclusions and exclusions as in the effort table. 2 revision rounds. Client supplies Spanish copy, founder photo and video, the attorney-drafted legal pages and real GHL screenshots within 5 business days of request (delays pause the timeline). Lighthouse >90 mobile (L1058) is measured on the staging build **before** the client adds third-party tags (GTM, Pixel, Clarity, DNI, video). Change orders at $125/hr. | No fixed fee on "the whole PRD" without a phase boundary. No unlimited revisions. No Lighthouse >90 acceptance gate that includes their marketing scripts. No acceptance tied to conversion KPIs (L1247–1252 are their targets, not our deliverables). |
| **2** | **Liability and compliance allocation** | LeadBeam is the advertiser and the SMS/call **sender**. It owns all claims, guarantees, statistics, testimonials, consent and SMS language, approved by its attorney, and indemnifies us for them. **LeadBeam's 21-day and 60-second guarantees are its promises to its customers, not ours to LeadBeam.** We warrant only WCAG 2.1 AA at launch and conformance to the PRD. After handoff, content changes are on them unless they're on the care plan. Liability capped at fees paid. No consequential damages. Florida law, Miami-Dade venue. | We won't take on liability for their guarantees, TCPA/FTSA claims or the accuracy of their statistics. No uncapped indemnity from us. We won't publish the claims flagged in items 1–6 unless they're fixed or their counsel approves them in writing. |
| **3** | **Payment, IP and restrictive covenants** | 50% deposit, 25% at staging approval, 25% at launch. Net 7. Work pauses at 10 days late. 1.5%/mo late fee. IP (design, code, logo) assigns to LeadBeam **on full payment**. We keep our reusable components and starter code under a license. Third-party licenses listed (MagicUI, reactbits, 21st.dev, Heroicons; Inter and DM Serif Display are under the SIL Open Font License; check every component library's license, especially paid "Pro" items). GHL, Vercel, domain and analytics accounts are created in LeadBeam's name, with us as a removable user. Portfolio rights for us. | Deposit no lower than 40%. No IP transfer before final payment. **No equity, revenue share or "pay after we land clients" in place of cash.** **No non-compete or exclusivity in home services or Miami-Dade.** We keep our right to serve that segment. |

## Risks & mitigations

| Risk | Owner | Mitigation |
|---|---|---|
| Buyer can't pay, pushes for a $3–5k price | Founder / sales | Offer the Sprint down-sell. Don't discount. Walk away below the Sprint price. |
| Scope creep from a very detailed PRD and a developer-founder client | Delivery | Phase lock, CO rate, acceptance checklist taken from L1196–1210 |
| Lighthouse >90 conflicts with heavy animation, video and third-party tags | Delivery | Measure before tags are added. Lazy-load and code-split per L1097. Simplify animations below `md` (L404). |
| FTC/TCPA claims arising from their copy and texting | LeadBeam (contract), us (gate) | Fixes 1–7 above. LeadBeam is the sender. Their attorney signs off. |
| ADA suit against their site (Florida had ~950 suits in 2025, docs/05) | Us at launch, them after | Axe + manual screen-reader pass. Handoff clause. Care-plan monitoring. Tech E&O (docs/04 ~$94/mo) |
| Helping a direct competitor in our #1 segment | Founder | Page only. No delivery snapshot. No non-compete. Revisit if they propose a wholesale partnership. |
| Brand name not cleared (`leadtobooked` leftovers) | LeadBeam | Trademark search before logo work. Logo is a separate line item. |

**Compliance status: FIX-FIRST** (items 1–7 under Why).

## Disagreements & how they were resolved
No experts ran, so no disagreements between experts were recorded. There are two tensions I resolved myself; please have the team re-check them:
- **Margin vs. buyer affordability.** The ≥50% margin rule leads to $15k–$25k prices for a buyer who prices its own builds at about $3k. I kept the margin and offered a smaller-scope Sprint rather than a discount.
- **Revenue vs. competitive conflict.** I accepted the page and declined the delivery stack. Rafael (strategy) and Vera (red team) should confirm this. A wholesale or white-label partnership could change the calculation.

## Open questions / verify before acting
1. Is LeadBeam really a third party, or is it your own brand? (This flips the whole answer.)
2. Has LeadBeam cleared the "LeadBeam" name (USPTO, Sunbiz)? Is "leadtobooked" an earlier name?
3. **Florida attorney:** contract terms (cap, indemnity, sender role), LeadBeam's guarantee terms, SMS consent and A2P language, Clarity/session-replay and call-recording disclosures, FTC endorsement disclosure for founding clients. *Verify with a licensed Florida attorney.*
4. **CPA:** sales tax treatment of the build vs. the hosting/care plan. *Verify with a CPA.*
5. **Broker:** confirm our Tech E&O covers websites that carry client advertising claims and SMS consent capture. *Verify with a licensed insurance broker.*
6. Current GoHighLevel pricing and plan limits. The playbook relies on a vendor blog (L83).
7. Primary sources for the three page statistics (L595–599).
8. Licenses for every MagicUI, reactbits and 21st.dev component used.

## Next steps
1. **You, before a call:** confirm interpretation question 1 and LeadBeam's budget range (this week).
2. **Elena, via `/ask-experts`:** have Nadia and Simone check the hours and price, Theo the effort table, Helena the FIX-FIRST list, Daniel the redlines, and Vera the final go/no-go (before the proposal goes out).
3. **Sales:** send a three-option proposal (Sprint $7.5k / **Launch $15k** / Full $25k) + $350/mo care, with the claims-fix list attached as "launch conditions" (within 3 business days of the discovery call).
4. **Contracts:** an MSA + SOW from the `contract-drafting` template carrying the three negotiation positions above. Have it reviewed by a Florida attorney before signing.
5. **Delivery:** once the deposit clears, run kickoff and asset intake, and lock the PRD version (week 1).

## Experts consulted
- **None.** The Agent tool was unavailable in this run, so no expert agent was called. Analysis by Elena (orchestrator) using the team's `pricing-packaging`, `contract-drafting`, `compliance-gate` and `assumption-stress-test` methods, `docs/01`, `docs/02`, `docs/04`, `docs/05`, `docs/06` and `docs/08`, and the playbook. Re-run with experts before acting.
