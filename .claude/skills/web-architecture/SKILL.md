---
name: web-architecture
description: "Compare and choose web stacks (WordPress, Webflow, Next.js/Astro, Shopify), hosting, performance, SEO and security setup, and write reference architectures and build standards for repeatable agency delivery. Use for any technology choice or technical standard for websites and web apps."
---
# Web architecture & stack selection

## Default stack matrix
| Need | Recommended default | Why | Watch-outs |
|---|---|---|---|
| SMB brochure / lead-gen site where the client edits content | WordPress (block theme) or Webflow | Familiar editing; large ecosystem | WordPress needs updates and security; Webflow costs per seat |
| High-performance marketing site, startup | Next.js or Astro + headless CMS (Sanity/Contentful) on Vercel/Netlify/Cloudflare | Speed, Core Web Vitals, modern tooling | Needs a developer for changes |
| E-commerce | Shopify (or WooCommerce if WordPress is already in place) | Payments, apps, reliability | App sprawl; transaction fees |
| Web app / portal / MVP | Next.js + Postgres (Supabase) + auth | Fast build; scales | Security review required |

## Build standards (every project)
- Bilingual architecture (EN/ES routes, hreflang, translated metadata) from day one.
- WCAG 2.1/2.2 AA (see `accessibility-audit`).
- Core Web Vitals in the "good" range; images optimized; Lighthouse ≥ 90 on mobile.
- Technical SEO: schema (LocalBusiness), sitemap, robots, GBP-consistent NAP data.
- Security: TLS, MFA on admin accounts, least-privilege client accounts, backups, uptime monitoring, plugins kept to a minimum.
- Analytics and conversion tracking (forms, calls, bookings) wired to the CRM and automations.
- Handoff docs plus the care-plan option.

## Output
Recommendation with rationale, an alternatives table, a reference architecture (as a list or simple diagram), effort and cost range, and risks.

---
_Skill S18 in `docs/expert-roster.md`. Preloaded by: web-solutions-architect, ux-ui-design-lead, accessibility-specialist, tech-stack-vendor-manager._
