# Content Inventory — The RAS Website

This document records what is verified, what still needs confirmation, and what is deliberately placeholder content. Read it before editing copy, portfolio entries, articles, or legal pages.

**Status labels used here**

- **Verified** — taken from The RAS's existing public information and safe to publish.
- **Confirm** — plausible or brand-level statement, but needs the owner's sign-off before launch.
- **Placeholder** — intentionally illustrative and clearly labelled in the UI.
- **Draft** — written for the current build but pending legal review.

---

## 1. Verified business details

| Item                  | Value used on the site                                      | Where it appears                          |
| --------------------- | ----------------------------------------------------------- | ----------------------------------------- |
| Business name         | The RAS                                                     | Site-wide                                 |
| Website               | `https://www.theras.in`                                     | Metadata, schema, sitemap, legal pages    |
| Email                 | `therasagency@gmail.com`                                    | Header menu, footer, contact, legal pages |
| Phone / WhatsApp      | `+91 96961 54450` (`+919696154450`)                         | Contact page, footer, WhatsApp CTAs       |
| Location              | Mumbai, India                                               | Contact, about, footer, legal pages       |
| Founder               | Rishi Mishra                                                | About page, schema, footer                |
| Founded               | 2025                                                        | About page, schema (`foundingDate`)       |
| Founder LinkedIn      | `https://www.linkedin.com/in/rishi-mishra-b983b2373/`       | About page, social links                  |
| Instagram             | `https://www.instagram.com/theras.ai`                       | Social links                              |
| YouTube               | `https://www.youtube.com/@therasagency`                     | Social links                              |

These details are wired through `src/data/site.ts`. Do not change them without confirming the new value with the owner. The WhatsApp link and phone display are derived from the same number; update both if the number changes.

Instagram and YouTube were carried over from the previous site. **Confirm both accounts are official, active, and owned by The RAS** before launch.

---

## 2. Statements that need confirmation

These are written as commitments or positioning. They are not measured results, but they should still be true and approved.

| Statement                                                       | Location                                | Why confirm                                                        |
| --------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------ |
| Typical delivery: **2–4 weeks**                                 | `site.ts`, home, services, packages     | Only accurate for tightly scoped marketing builds.                 |
| Reply within **one business day**                               | Contact page and FAQs                   | An operational promise; make sure it can be met.                   |
| **Working with clients worldwide**                              | `site.ts`, contact FAQ                  | Confirm international client work and time-zone arrangements.      |
| **24/7 AI coverage**                                            | Home capability highlights              | True only for deployed AI agents, not every website.               |
| **100% custom code**                                            | Home capability highlights              | Confirm every engagement meets this bar.                           |
| **1:1 founder-led**                                             | Home capability highlights              | Accurate while Rishi personally leads every project.               |
| Budget bands in **USD** (`Under $1,000` … `$7,000+`)            | Contact form (`lib/validations/contact.ts`) | The studio is India-based; confirm USD, or switch to INR/“flexible”. |
| Packages **Starter / Growth / Custom** with listed scope         | `src/data/services.ts`                  | Confirm the tiers and inclusions are how The RAS actually sells.   |
| Service list, including **Maintenance & Support** and **SEO**    | `src/data/services.ts`                  | Confirm all six services are currently offered.                    |
| “We never sell or share your enquiry details.”                  | Contact page                            | Confirm this matches actual data handling.                         |
| “You own your code, content, and accounts.”                     | About values                            | Confirm this is the standard client agreement.                     |

No prices, guarantees, or outcome metrics are published anywhere.

---

## 3. Portfolio

### In-house flagship

| Item              | Detail                                                  |
| ----------------- | ------------------------------------------------------- |
| Name              | The RAS — Flagship Website                              |
| Slug              | `theras-flagship`                                       |
| Type              | In-house                                                |
| Status            | New build in development                                |
| Relationship      | This website — not client work                          |

The case study describes the rebuild itself. Update the status when the site goes live. It remains in-house work and must never be described as a client project.

### Concept projects (placeholder)

| Name                          | Slug                          | Category    | What it demonstrates                       |
| ----------------------------- | ----------------------------- | ----------- | ------------------------------------------ |
| Aurora — Commerce Concept     | `aurora-commerce`             | E-commerce  | AI product support and a calmer checkout   |
| ClinicFlow — Booking Concept  | `clinicflow`                  | AI Solutions| AI receptionist and appointment booking    |
| Northstar — SaaS Lead Engine  | `northstar-saas-lead-engine`  | Web Apps    | SaaS marketing site and lead qualification |

All three are **self-initiated concepts**, not paid client work. The UI labels them “Concept” and “Capability showcase”, and each case study says so in its opening paragraph.

The brand names Aurora, ClinicFlow, and Northstar are invented for demonstration. If any collides with a real company, rename it. Do not add client logos, outcome metrics, or testimonials to these pages.

### Replacing concepts with real case studies

Only when there is a real project and written permission:

1. Add the project to `src/data/portfolio.ts` with `type` changed from `Concept` to the appropriate client type.
2. Use the real scope, constraints, and deliverables. Do not invent timelines.
3. Report outcomes only with a measured baseline, period, and method — or omit outcomes entirely.
4. Get written approval for the client's name, logo, and any quoted words.
5. Remove the concept labels only for the real entry; keep concept pages labelled.
6. Update `SITE_UPDATED` and re-run the build.

---

## 4. Articles

All three articles are original drafts marked **Sample** in the UI and `sample: true` in `src/data/blog.ts`.

| Title                                                              | Category      | Slug                                               |
| ------------------------------------------------------------------ | ------------- | -------------------------------------------------- |
| How AI automation helps small businesses win back their week       | AI Automation | `how-ai-automation-helps-small-businesses`         |
| What makes a high-performing business website in 2026              | Web Strategy  | `what-makes-a-high-performing-business-website`    |
| Custom web applications vs ready-made software: an honest comparison | Engineering | `custom-web-applications-vs-ready-made-software`   |

The articles avoid fabricated statistics and do not cite unnamed studies. Before publishing an article as real editorial:

- Review every factual claim and add sources for any number or external assertion.
- Remove `sample: true` from that post and update the listing notice if no samples remain.
- Update the published date and `SITE_UPDATED`.
- Add an author only if the byline is accurate (currently presented as studio insight, not a named author).

---

## 5. Services, packages, and industries

### Services

Six service pages: Web Design & Development, AI Chatbots & Automation, E-commerce Solutions, SEO & Performance, Custom Web Applications, Maintenance & Support. Each page includes an overview, deliverables, process, FAQs, and related work.

Content describes capabilities and approach. It does not claim client volumes, rankings, or revenue outcomes. The SEO page explicitly says rankings cannot be guaranteed.

### Packages

Starter, Growth, and Custom are shown with scope outlines and ideal-fit descriptions. **No prices are published.** The comparison table is scope-based. If real prices or starting-at figures are added later, confirm currency and tax treatment first.

### Industries

Eight industries are presented as areas of fit: e-commerce, SaaS, healthcare, real estate, education, restaurants, legal, and finance. Copy describes common problems and proposed solutions. It does not claim named clients or prior projects in those industries. If experience claims are added, they need evidence.

---

## 6. FAQs, process, and commitments

- FAQs answer process, timelines, NDA, international work, and similar questions. They are **commitments**, not verified facts; review them as operations promises.
- The process page describes a nine-step engagement from consultation to support. Confirm it matches how The RAS actually works.
- The home page replaces testimonials with a “commitments” section and states that client references are available on request. Keep this honest version until real, permissioned testimonials exist.

### Adding a testimonial

Only with written consent covering the quote, name, role, company, and use on the website. Do not edit the meaning of a quote. If results are mentioned, they need the same baseline and method as a case study.

---

## 7. Legal pages (draft)

Both `/privacy-policy` and `/terms` display a visible “Draft for company and legal review” notice. They must be reviewed by a qualified adviser before launch. Do not remove the notice while `[CONFIRM]` items remain.

### Privacy policy markers

1. Registered legal entity name and registered business address.
2. Which legal bases apply to the business and its markets.
3. Final list of processors and whether data processing agreements are in place.
4. Retention period for enquiries and project records.
5. Provider locations and international transfer safeguards.
6. Rights available under India's DPDP Act and other applicable markets, plus a response timeline.

### Terms markers

1. Registered legal entity name, registered address, and whether separate product/subscription terms apply.
2. Standard client contract terms.
3. Any liability cap.
4. Governing law, jurisdiction, and dispute-resolution process.

Also confirm the factual statements in the legal pages: no analytics in the current build, theme preference stored locally, enquiry fields, and the named providers (currently Vercel for hosting; email/CRM tools are described generically because none are connected).

---

## 8. Deliberately excluded content

The previous site contained claims and devices that are not supported by evidence. They are not used anywhere in this rebuild and should not be reintroduced without proof:

- “50+ websites built” or any project-count claim.
- “2.5× lead lift” or similar performance metrics.
- “Only X founding-client spots left” or other false scarcity.
- Invented testimonials, client names, or client logos.
- Invented team members, years of experience, awards, or office addresses.
- Guaranteed rankings, traffic, leads, or revenue.
- Prices or delivery promises that have not been approved.

If any of these become true and verifiable, add them with a source, date, and owner approval — not as decorative copy.

---

## 9. Visual placeholders

- **Logo:** the cyan-to-violet “R” monogram and “The RAS” wordmark are a new design for this rebuild. Replace with the official mark if one exists.
- **Favicon:** `src/app/icon.svg` uses the same monogram.
- **Project visuals:** CSS/SVG compositions in `ProjectVisual.tsx`, not screenshots of real products. They are illustrative and labelled as concepts where relevant.
- **OG/Twitter image:** generated at build time from `src/lib/og.tsx`; no photography.
- **Photography:** none. There are no stock photos or founder portraits. Add real, licensed images only with permission.

---

## 10. Dates and maintenance

- `SITE_UPDATED = "2026-12-11"` in `src/lib/constants.ts` drives the sitemap and legal “last updated” dates.
- `COPYRIGHT_YEAR = 2026` in the same file drives the footer.
- Bump `SITE_UPDATED` whenever published content, legal copy, or project status changes.
- Re-check contact details, social links, and the booking fallback each time the site is updated.

---

## 11. Sign-off checklist

- [ ] Owner confirms every item in [section 2](#2-statements-that-need-confirmation).
- [ ] Owner confirms Instagram and YouTube ownership.
- [ ] Decision made: keep labelled concepts and sample articles, or replace them with real, permissioned work.
- [ ] Real logo supplied, or the current monogram approved.
- [ ] Legal review complete; all `[CONFIRM]` markers resolved; draft notice removed.
- [ ] Contact endpoint built and tested before enabling form delivery.
- [ ] Booking URL supplied, or WhatsApp fallback approved.
- [ ] `SITE_UPDATED` bumped and `npm run lint` / `npm run build` pass.
