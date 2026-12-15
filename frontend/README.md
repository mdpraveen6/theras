# The RAS — Website Frontend

The marketing website for **The RAS** ([theras.in](https://www.theras.in)), an AI-powered web studio based in Mumbai, India. The site is a complete, responsive frontend: home, services, portfolio, about, process, industries, insights, contact, and legal pages.

> **Current phase: frontend only.** The `backend/` directory is intentionally untouched. The contact form validates fully and demonstrates the whole flow, but delivery stays disabled until a real endpoint exists. Nothing in this app stores or emails enquiry data today.

## Tech stack

- **Next.js 16.5.1** — App Router, Turbopack, Cache Components, Partial Prefetching
- **React 19.3** + **TypeScript 5**
- **Tailwind CSS 4.3** — CSS-first design tokens in `src/app/globals.css`
- **Framer Motion 15** — reveal and menu animations, with reduced-motion support
- **Lucide React 1.90** — interface icons (brand icons are inline SVGs in `BrandIcons.tsx`)
- **Zod 4** — contact form validation

There is no CSS framework plugin, no component library, and no stock-image dependency. Project visuals are built from HTML/CSS.

## Requirements

- **Node.js 20.9.0 or newer** (required by Next.js 16)
- npm 10+ recommended

## Quick start

```bash
npm install
```

Create a local env file from the example:

```powershell
# PowerShell (Windows)
Copy-Item .env.example .env.local
```

```bash
# macOS / Linux
cp .env.example .env.local
```

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app reloads as you edit files.

## Scripts

| Script          | What it does                                          |
| --------------- | ----------------------------------------------------- |
| `npm run dev`   | Start the development server with Turbopack           |
| `npm run build` | Create an optimized production build and type-check   |
| `npm run start` | Serve the production build                            |
| `npm run lint`  | Run ESLint across the project                         |

There is no automated test suite yet. Use the [pre-launch checklist](#pre-launch-checklist) for manual QA.

## Routes

| Route                       | Page                                                    |
| --------------------------- | ------------------------------------------------------- |
| `/`                         | Home                                                    |
| `/services`                 | Services overview and packages                          |
| `/services/[slug]`          | Six service detail pages                                |
| `/portfolio`                | Portfolio and concept builds                            |
| `/portfolio/[slug]`         | Project / concept case studies                          |
| `/about`                    | About The RAS and the founder                           |
| `/process`                  | Nine-step engagement process                            |
| `/industries`               | Industry fit pages in one overview                      |
| `/blog`                     | Insights listing with category filter                   |
| `/blog/[slug]`              | Three sample articles                                   |
| `/contact`                  | Enquiry form, direct contact details, booking fallback  |
| `/privacy-policy`           | Privacy policy draft                                    |
| `/terms`                    | Terms & conditions draft                                |
| any unknown route           | Branded 404                                             |

Generated endpoints: `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/twitter-image`, `/icon.svg`.

Service slugs: `web-design-development`, `ai-chatbots-automation`, `ecommerce-solutions`, `seo-performance`, `custom-web-applications`, `maintenance-support`.

## Project structure

```text
src/
├─ app/                  # App Router pages, metadata endpoints, global CSS
│  ├─ services/[slug]/   # Dynamic service pages
│  ├─ portfolio/[slug]/  # Dynamic project pages
│  ├─ blog/[slug]/       # Dynamic article pages
│  └─ ...                # Static pages, 404, sitemap, robots, OG images
├─ components/
│  ├─ home/              # Hero, hero visual, system flow, trust bar
│  ├─ layout/            # Header, mobile menu/CTA, footer, WhatsApp button
│  ├─ contact/           # Contact form
│  ├─ blog/              # Blog cards, covers, explorer, share buttons
│  ├─ portfolio/         # Portfolio filter explorer
│  ├─ legal/             # Shared legal page layout
│  └─ ui/                # Design-system primitives and shared sections
├─ data/                 # All editable site content (typed)
├─ lib/                  # SEO, schema, OG renderer, utils, validation
└─ types/                # Shared TypeScript types
```

## Where to edit content

| Content                                          | File                        |
| ------------------------------------------------ | --------------------------- |
| Brand, contact details, socials, nav, feature flags | `src/data/site.ts`       |
| Services, FAQs, packages, comparison table       | `src/data/services.ts`      |
| Portfolio projects and concepts                  | `src/data/portfolio.ts`     |
| Industries                                       | `src/data/industries.ts`    |
| Process steps                                    | `src/data/process.ts`       |
| Articles                                         | `src/data/blog.ts`          |
| About values, principles, tech groups            | `src/data/about.ts`         |
| Site-wide FAQs                                   | `src/data/faqs.ts`          |
| Design tokens, typography, animations            | `src/app/globals.css`       |
| Page metadata helper                             | `src/lib/seo.ts`            |
| JSON-LD builders                                 | `src/lib/schema.ts`         |
| "Last updated" date and copyright year           | `src/lib/constants.ts`      |

After changing published content, bump `SITE_UPDATED` in `src/lib/constants.ts`. The sitemap and legal pages read that value.

## Environment variables

All variables are public and optional for local development. Copy `.env.example` to `.env.local` to override them. Never put secrets in `NEXT_PUBLIC_*` variables.

| Variable                           | Default                  | Purpose                                                                 |
| ---------------------------------- | ------------------------ | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`             | `https://www.theras.in`  | Canonical URL for metadata, canonical tags, JSON-LD, sitemap, robots.   |
| `NEXT_PUBLIC_BOOKING_URL`          | empty                    | Calendar link. While empty, every "Book a call" CTA opens WhatsApp.     |
| `NEXT_PUBLIC_CONTACT_FORM_ENABLED` | `false`                  | When `true`, the form posts to `/api/contact`. Keep `false` until built.|

## Contact form behaviour

- **Validation:** Zod schema in `src/lib/validations/contact.ts`. Inline, accessible error messages; focus moves to the first invalid field. Includes a honeypot field for bots.
- **Prefill:** `/contact?service=ai-chatbots-automation` (slug or exact service name) selects the service. `/contact?package=Growth` pre-fills the message. Values are resolved on the server from `searchParams` and passed into the client form.
- **Preview mode (`formDeliveryEnabled: false`):** submission is simulated for ~900 ms, then a success panel explicitly says the flow is working but the backend is not connected yet. No data leaves the browser.
- **Live mode (`formDeliveryEnabled: true`):** the form sends JSON to `POST /api/contact`. That endpoint does not exist yet — build it in the backend phase before flipping the flag.
- **Fallback:** the success panel and every booking CTA offer WhatsApp and email, so an enquiry can always reach a real person.

## Content honesty and placeholders

The site deliberately avoids fabricated clients, testimonials, statistics, team members, prices, and results.

- Portfolio contains **one in-house flagship** and **three self-initiated concepts**, each visibly labelled.
- All three articles are marked **Sample**.
- No prices are shown for packages; scope only.
- Testimonials are replaced by commitments plus a note that references are available on request.
- Legal pages are **drafts** with a visible review notice and inline `[CONFIRM]` markers.

Read [CONTENT-INVENTORY.md](./CONTENT-INVENTORY.md) before changing any of this. Do not present concept work as client work.

## Legal pages

`/privacy-policy` and `/terms` are written to match the current build (no analytics, local theme storage, enquiry fields, WhatsApp/email). They are not legal advice. A qualified adviser must review them, and every `[CONFIRM]` item must be resolved, before launch. Keep the draft notice visible until that review is complete.

## SEO

- Per-page `buildMetadata` supplies title, description, canonical URL, Open Graph, and Twitter metadata.
- JSON-LD covers Organization, WebSite, BreadcrumbList, FAQPage, Service, Article, and ProfessionalService.
- `sitemap.ts` enumerates every static, service, project, and article route.
- `robots.ts` allows crawling and points to the sitemap.
- `opengraph-image.tsx` and `twitter-image.tsx` generate a branded 1200×630 image at build time.
- Set `NEXT_PUBLIC_SITE_URL` to the live domain before deploying; canonicals and schema depend on it.

## Accessibility and UX

- Skip-to-content link, semantic landmarks, labelled navigation, and visible focus states.
- Light theme by default with a persisted dark mode. An inline script applies the saved theme before paint to avoid a flash; with no saved preference the site renders light.
- Framer Motion animations respect `prefers-reduced-motion`; CSS animations are disabled under the same query.
- Form errors use `aria-invalid`, `aria-describedby`, and `role="alert"`; success uses a polite live region.
- Mobile menu opens as a full-screen modal dialog, focuses the close button, and closes on Escape or navigation.
- Sticky mobile CTA bar includes footer clearance so no link is covered.

## Performance

- Every route is statically prerendered or partially prerendered; dynamic detail routes are generated from local data.
- Fonts are loaded through `next/font` with display swap.
- No remote images, analytics scripts, or third-party embeds in the current build.
- Project and article art is CSS/SVG, so there is no image payload to optimize.

## Deployment

**Vercel (recommended):** import the repository, set the project root to `frontend`, add the environment variables above, and deploy. The default build command `npm run build` is correct.

**Any Node host:** requires Node.js 20.9+. Run:

```bash
npm install
npm run build
npm run start
```

Serve the app behind HTTPS. No server-side secrets are needed in this phase. After deploy, verify `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, and a deep link such as `/services/ai-chatbots-automation`.

## Backend roadmap (next phase — not started)

1. Build `POST /api/contact` with server-side Zod validation, rate limiting, and honeypot checks.
2. Add transactional email (e.g. Resend, Postmark, SES) with reply-to set to the enquirer.
3. Optionally persist enquiries (MongoDB or similar) if an admin view is needed.
4. Add bot protection (Turnstile or reCAPTCHA) if spam appears.
5. Set `NEXT_PUBLIC_CONTACT_FORM_ENABLED=true` only after delivery is verified end to end.
6. Add a real booking link to `NEXT_PUBLIC_BOOKING_URL` when a calendar is live.
7. Add privacy-respecting analytics, with consent where required, and update the privacy policy.
8. Consider a CMS/admin only if content volume justifies it.

Do not begin backend work until the frontend is signed off.

## Pre-launch checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the production domain.
- [ ] Confirm or replace the three concept projects and three sample articles.
- [ ] Confirm every business claim in `src/data/site.ts` (delivery window, worldwide availability) and the currency of budget bands in the contact form.
- [ ] Complete legal review; resolve every `[CONFIRM]`; remove the draft notice.
- [ ] Build and connect the contact endpoint; test delivery; then enable the form flag.
- [ ] Set a booking URL or keep the WhatsApp fallback intentionally.
- [ ] Verify email, WhatsApp, LinkedIn, Instagram, and YouTube links.
- [ ] Run `npm run lint` and `npm run build`.
- [ ] Manually test mobile, desktop, light, dark, keyboard-only, and reduced motion.
- [ ] Submit the sitemap in Google Search Console after launch.
