# 05 — Permits, Licenses, Registrations & Compliance

> Not legal advice. Fees and rules change. Confirm with the issuing agency, a Florida business
> attorney, and a CPA before filing.

## Good news: no state professional license

Web design, software development, and AI automation consulting are **not licensed professions** in
Florida (unlike contractors, real estate, or CPAs). The requirements are entity registration, local
business tax receipts, tax registrations, and ongoing compliance.

## Step-by-step checklist

### 1. Choose and form the entity (State of Florida)
- **Florida LLC** is the usual choice. File Articles of Organization at **Sunbiz** (Division of Corporations).
  - Filing fee: **$125** ($100 + $25 registered agent designation).
  - **Annual report: $138.75**, due between Jan 1 and **May 1** every year. **$400 late fee** after May 1.
- Designate a registered agent with a Florida street address (yourself or a paid service).
- If operating under a brand name different from the legal name: register a **Fictitious Name (DBA)** with the state.
- **Federal BOI reporting:** FinCEN's March 2025 interim final rule exempted U.S.-formed companies from
  Beneficial Ownership Information reporting. *Verify the current status at filing time.*

### 2. Federal registrations
- **EIN** from the IRS (free, online). Needed for banking, payroll, and contractor 1099s.
- If hiring: Form I-9 for every employee. **E-Verify:** Florida law (2023, SB 1718) requires private
  employers with **25+ employees** to use E-Verify for new hires.

### 3. Miami-Dade County Local Business Tax Receipt (BTR)
- **Every business located in Miami-Dade County** (including home-based) needs a county BTR from the
  **Miami-Dade Tax Collector**.
- Tax year runs **Oct 1 – Sep 30**. Renewals are due by **Sept 30**, with bills mailed in July.
- Fees depend on business category, whether you're in a city or unincorporated area, and the number
  of employees. Many employee-based categories are **$45 (in a city) or $75 (unincorporated) for 1–10
  employees**, plus $4.50 or $7.50 per additional employee. *Confirm the exact category for "computer/
  web/consulting services" with the Tax Collector.*
- In a municipality, you usually get the **city BTR first**, then the county BTR.

### 4. City-level requirements (example: City of Miami)
- **Certificate of Use (CU):** required for most businesses with a physical location in the City of
  Miami. It confirms zoning allows the use. Fire and supplemental waste fees are assessed with the CU.
- **Home office:** apply for an **"Accessory Use"** certificate from the Office of Zoning instead of a CU.
- **Business Tax Receipt (City):** apply after the CU, online or at the Miami Riverside Center
  (444 SW 2nd Ave, 7th Floor). Exception: no CU needed if there's no physical location in the city but
  you do business there.
- **Other municipalities** (Miami Beach, Coral Gables, Doral, Aventura, etc.) have **their own** BTR and
  zoning rules. Coworking members should check whether the coworking operator's location needs its own BTR.

### 5. State tax registrations
- **Sales tax:** Per Florida DOR Technical Assistance Advisement 01A-019, **charges for web design
  services are generally not subject to Florida sales tax** (pure professional services). **But:**
  reselling taxable items (hardware, certain prewritten/"canned" software delivered in tangible form,
  printed materials) can be taxable, and taxable items **must be itemized separately** on invoices.
  Register for sales tax (Form DR-1) only if you make taxable sales. *Have a CPA review productized
  SaaS-like offers and hosting resale.*
- **Commercial rent sales tax:** Florida's business rent tax was repealed effective Oct 1, 2024 (2024
  tax package). *Verify for your lease.*
- **Reemployment (unemployment) tax:** register with Florida DOR when you hire employees. New employers
  start at **2.7%** on the first **$7,000** of each employee's wages (~$189/employee/yr).
- **Corporate income tax:** 5.5% applies to C-corps (and LLCs taxed as C-corps). Default LLCs are
  pass-through. **No state personal income tax.**

### 6. Ongoing legal and compliance obligations specific to this business

| Area | Rule | Why it matters to us |
|---|---|---|
| **Data breach** | Florida Information Protection Act (FIPA, §501.171): notify affected individuals within **30 days**; notify the Attorney General if **500+** Floridians are affected. Third-party agents (us, when holding client data) must notify the client within **10 days**. Fines escalate to $500k. | We hold client logins, CRM data, and customer PII in automations |
| **Privacy** | Florida Digital Bill of Rights mainly applies to companies with **>$1B revenue**, so it likely doesn't apply to us or most clients. Large clients may push its obligations onto us by contract. | Read client DPAs carefully |
| **Calls/texts** | TCPA (federal) + Florida Telephone Solicitation Act (FTSA, §501.059): AI voices count as "artificial voice" (FCC, Feb 2024). Marketing calls/texts need **prior express written consent**. FTSA damages are $500/violation (up to 3× if willful). Florida calling hours 8am–8pm, max 3 calls/24h on the same subject. Florida requires **all-party consent** to record calls. | Any AI voice agent or SMS automation we build or run |
| **Accessibility** | ADA Title III, applied to websites by courts. Florida had **~950** website ADA suits in 2025 (about 24% of the U.S. total). | Build to WCAG 2.1/2.2 AA; contract language on responsibility |
| **Email** | CAN-SPAM Act: opt-out, physical address, honest headers | Our own marketing + client email automations |
| **Health data** | HIPAA: Business Associate Agreements (BAAs) required if handling PHI | Medical/dental clients |
| **Advertising/AI claims** | FTC Act §5. The FTC's "Operation AI Comply" (2024) targeted deceptive AI claims. | Don't overpromise AI results in marketing |
| **Copyright** | U.S. Copyright Office: purely AI-generated material isn't copyrightable without human authorship | Contracts should address ownership of AI-assisted deliverables |

## Recommended documents (have an attorney draft or review)

- Master Services Agreement + Statement of Work templates (scope, change orders, IP transfer on payment, limitation of liability)
- Data Processing Agreement (DPA) and an AI-use disclosure
- Website accessibility clause (who maintains compliance after launch)
- Calling/texting consent language for AI voice/SMS deployments
- Independent contractor agreement with IP assignment and NDA
- Privacy policy and terms for the agency's own site

## Implications for the agent team

- **Legal/compliance agent:** Own this checklist and a renewal calendar (May 1 annual report;
  Sept 30 BTRs). Gate every voice/SMS, healthcare, and data-heavy project through a compliance review.
- **Operations agent:** Keep license receipts, insurance certificates, and the W-9 ready. Clients and
  coworking operators ask for them.

## Sources

- Florida Dept. of State, Division of Corporations: LLC fees and annual report instructions — dos.fl.gov/sunbiz, efile.sunbiz.org
- Miami-Dade Tax Collector: Local Business Tax Receipt; Categories and fees — mdctaxcollector.gov
- City of Miami: Get a Business Tax Receipt (BTR); Get a Certificate of Use (CU); *Miami Business Solutions Guide* — miami.gov
- Florida Dept. of Revenue: TAA 01A-019 (web design services); Sales and Use Tax overview — floridarevenue.com
- PayDay, *Florida Payroll Taxes 2026*; BEG HR (2.7% new-employer reemployment rate)
- FCC Declaratory Ruling FCC 24-17 (AI voices under TCPA); Fla. Stat. §501.059 (FTSA); summaries by NextLevel.ai, UseSimple.ai, Consig
- Fla. Stat. §501.171 (FIPA); jITSecure FIPA summary
- EcomBack, *2025 ADA Website Accessibility Lawsuits Annual Report*
