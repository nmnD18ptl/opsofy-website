# CLAUDE.md — Project context for the company website

Read this file fully before doing anything. It is the source of truth for this project.
If anything here conflicts with a later instruction from the user, ask before acting.

---

## 1. Who we are

- **Brand (working name):** `Opsofy` (final name pending trademark check; keep it in ONE config file so it can be swapped in a minute — see §7)
- **Legal entity:** Technofy Industries (India), registered under Shop Act + GST. The brand is "operated by Technofy Industries".
  - Technofy Industries' other business is manufacturing special purpose machines (SPMs). That business has its own separate website. **Do not mix SPM manufacturing content into this site.**
- **Team:** 4 founders (1 lead + 3 partners). Lead has ~3 years building restaurant POS / business software (Java Spring Boot microservices, Angular, Flutter, Azure, WhatsApp Business API, delivery-platform integrations, CRM) and a mechanical engineering background.
- **Stage:** brand new. **No clients yet, no testimonials, no case studies yet.**
- **Market:** India + international (US, UK, EU, Middle East, Australia). Write for an international business audience in clear, simple English.

## 2. What we sell

Two service lines:

1. **Process automation**
   - Automating repeated manual work inside software the client already uses (no need to switch systems)
   - Custom workflows built around how the client works
   - Integrations between apps (CRM, accounting, inventory, e-commerce, WhatsApp, email, sheets)
   - AI automations and agents (document handling, replies, data entry, reporting)
2. **End-to-end digital infrastructure**
   - Business websites
   - Websites and mobile apps for ordering, booking and reservations
   - Day-to-day operations software: billing, inventory management, CRM

Positioning line (draft): *"We automate the repetitive work in your business and build the software you're missing — so your team spends time on customers, not copy-paste."*

## 3. Who we serve (industries)

We are testing several industries and will later focus on the ones that work. Each gets its own page:

- Manufacturing (SMEs, job shops, machine builders)
- Hardware & building-material retail
- Service businesses (agencies, clinics' front office, repair, field services, consultancies)
- Hospitality (restaurants, cafes, cloud kitchens, hotels)
- Healthcare / medical (clinics, diagnostic centres, pharmacies — admin and patient-communication workflows only)

Industry pages must be data-driven (one content file per industry) so we can add/remove industries without touching components.

## 4. Business goals of the website (in priority order)

1. Get qualified leads: **WhatsApp chat** and **"Book a free 30-min call"** are the primary CTAs on every page.
2. Look credible to international clients.
3. Pass **Meta Business verification and Meta App Review** (we will build on the Meta / WhatsApp Business API). This requires:
   - Privacy Policy page
   - Terms of Service page
   - Data Deletion Instructions page
   - Footer on every page: "Operated by Technofy Industries" + the exact registered address, phone and email (must match the GST certificate — values come from config, never invent them)
4. Show *how* automation works through interactive, animated illustrations (this is our signature feature).

## 5. Honesty rules (strict)

- **Never invent** clients, client logos, testimonials, reviews, ratings, case-study results, team members, years in business, certifications, awards, office locations or statistics.
- Demo projects must be clearly labelled **"Demo"** or **"Sample build"**.
- No claims of HIPAA / GDPR / ISO / SOC 2 *compliance or certification*. We may say we "follow privacy-by-design practices" and "can work within your compliance requirements".
- No stock photos of fake "team members". Team section uses real info from config, or initials/avatars.
- Where real content is missing, leave a clearly marked `TODO:` in the content file, not made-up text.

## 6. Tech stack (decided)

- **Next.js (latest stable, App Router) + React + TypeScript (strict)**
- **Tailwind CSS** for styling
- **Framer Motion** for animations; **React Flow (@xyflow/react)** or custom SVG for workflow illustrations
- **Static generation (SSG) for all marketing pages.** Client-side JS only where interaction is needed (islands of interactivity).
- **next/image** for every raster image; SVG for icons/illustrations; fonts via `next/font` (self-hosted, no layout shift)
- Content in typed TS/MDX files under `/content` (no CMS for v1)
- Contact form: posts to a configurable endpoint (v1: form service like Formspree/Web3Forms via env var; v2: our own Spring Boot API)
- Hosting: Vercel (or Netlify). Environment variables documented in `.env.example`.
- Testing: Playwright smoke tests + Lighthouse checks
- Later (v2+): Spring Boot backend on Azure for live demos, lead capture, chat — keep API calls behind a `lib/api` layer so the backend can be plugged in.

## 7. Single source of config

All brand and legal values live in `src/config/site.ts`:

```ts
export const site = {
  brandName: "Opsofy",            // swap here only
  tagline: "TODO",
  legalEntity: "Technofy Industries",
  domain: "https://TODO",
  email: "TODO",
  phone: "TODO",                  // must match GST certificate
  whatsappNumber: "TODO",         // international format, digits only
  address: "TODO",                // must match GST certificate exactly
  gstin: "TODO",                  // optional display in footer/legal pages
  bookingUrl: "TODO",             // Cal.com / Calendly link
  social: { linkedin: "TODO", instagram: "TODO", facebook: "TODO" },
};
```

No brand name, phone, email or address may be hard-coded anywhere else.

## 8. Sitemap (v1)

- `/` Home
- `/services` overview, `/services/automation`, `/services/digital-solutions`
- `/industries` overview + `/industries/[slug]` (manufacturing, hardware-retail, services, hospitality, healthcare)
- `/demos` interactive demo gallery (+ `/demos/[slug]`)
- `/how-we-work` process: Discover → Design → Build → Launch → Support
- `/about`
- `/contact` form + WhatsApp + email + booking link
- `/privacy-policy`, `/terms`, `/data-deletion`
- `404` page
- `sitemap.xml`, `robots.txt`

### Home page sections
1. Hero: headline, sub-headline, 2 CTAs (Book a call, WhatsApp), animated workflow illustration
2. Problems we solve (manual data entry, missed orders, scattered tools, no reports)
3. Two service lines
4. Interactive "See an automation run" demo (e.g. WhatsApp order → invoice created → inventory updated → owner alerted)
5. Industries we serve (cards linking to industry pages)
6. How we work (5 steps)
7. Why us (honest: engineering background, real POS/integration experience, fixed-scope pricing, you own the code)
8. FAQ
9. Final CTA
10. Footer with "Operated by Technofy Industries", legal links, contact

## 9. Interactive illustrations (signature feature)

- Each demo is a self-contained component: nodes (apps) + edges (data flow) animating step by step, with a Play / Replay button and a short caption per step.
- Must work without a backend (scripted, deterministic data). Later they can call real APIs.
- Respect `prefers-reduced-motion` (show static diagram instead).
- Lazy-load demo components below the fold (`next/dynamic`) so they never slow the first paint.
- Starter demos: (1) WhatsApp ordering flow, (2) low-stock alert + auto purchase order, (3) appointment booking + reminders, (4) lead from website → CRM → follow-up email.

## 10. Images and media — must never break

- All images stored locally in `/public/images/...` (no hot-linking external URLs).
- Use `next/image` with explicit `width`/`height` (or `fill` + sized parent) to avoid layout shift; `priority` only for the hero image.
- Prefer SVG illustrations; raster images exported as WebP/AVIF, max ~200 KB each.
- Every image has meaningful `alt` text (decorative = empty alt).
- Only use images we own or that are free for commercial use (e.g. Unsplash license); record source in `/public/images/CREDITS.md`.
- Open Graph image per page (1200×630).
- Add an automated check (script or test) that every image referenced in code exists and every page returns 200.

## 11. Quality bar

- Lighthouse (mobile): Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100
- Core Web Vitals targets: LCP < 2.0 s, CLS < 0.05, INP < 200 ms
- Fully responsive: 360px phones → 1440px+ desktops
- WCAG 2.1 AA: keyboard navigation, focus states, colour contrast, semantic HTML
- SEO: per-page title/description, canonical URLs, Open Graph/Twitter tags, JSON-LD `Organization` + `ProfessionalService`, sitemap, robots
- Analytics: Google Analytics 4 / Microsoft Clarity via env vars, loaded after consent (cookie banner, needed for EU/UK visitors)
- No console errors, no broken links, no TypeScript `any` without reason

## 12. Legal pages

- Draft Privacy Policy, Terms of Service and Data Deletion Instructions as **templates** covering: India's DPDP Act 2023 and GDPR basics, Meta/WhatsApp data use, contact data from forms, cookies/analytics, data retention, how to request deletion (email + steps), governing law India.
- Put a visible `TODO: legal review` comment at the top of each file. These must be reviewed by a lawyer before launch.

## 13. Design direction

- Clean, modern, trustworthy B2B look; light theme first, dark mode optional.
- Brand colours and fonts defined as Tailwind theme tokens (easy to change).
- Generous whitespace, strong headings, simple icons, motion used to explain, not decorate.

## 14. Working rules for Claude Code

- Plan first, then build in small steps; after each step run `npm run build` and `npm run lint` and fix all errors.
- Commit after each working step with a clear message.
- Keep components small and reusable (`/components/ui`, `/components/sections`, `/components/demos`).
- Ask before adding any paid service or new heavy dependency.
- Keep a `PROGRESS.md` file updated: what is done, what is next, open TODOs (especially missing real content).
- When content is missing, use `TODO:` placeholders — never fabricate (see §5).

## 15. Roadmap after v1

- v1.1: real demo videos/screenshots, first case study (only once real)
- v2: Spring Boot backend on Azure — live demos, lead capture API, WhatsApp chat widget
- v2: blog for SEO, pricing/packages page once prices are final
