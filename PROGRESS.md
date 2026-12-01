# PROGRESS

Last updated: 2026-12-01

## Done

### Step 1: Setup ✅
- Next.js 16.4.6 (App Router, Turbopack) + React 19.3 + TypeScript (strict) + Tailwind CSS v4 + ESLint 9, `src/` directory
- Approved deps installed: `framer-motion`, `@xyflow/react`, `@playwright/test` (dev; browsers not downloaded yet, that happens in step 7)
- `src/config/site.ts`: all brand/contact/legal values, unknown ones left as `TODO`; `isTodo()` helper
- `.env.example`: contact form endpoint, analytics IDs, future API base URL
- Brand tokens in `src/app/globals.css` (`@theme`): `brand-*` (blue), `accent-*` (teal), `whatsapp`, `ink`, `muted`, `surface`, `line`; fonts Inter (`font-sans`) + Plus Jakarta Sans (`font-display`) via `next/font` (self-hosted)
- Folder structure: `components/{ui,sections,demos}`, `content`, `lib/api`, `public/images` (+ `CREDITS.md`)
- Placeholder home page; default Next.js assets removed
- `.nvmrc` (22.18.0), `engines.node >= 20.9`, `npm run typecheck`

### Step 2: Layout ✅
- Header (`components/layout/Header.tsx` + client `HeaderNav.tsx`): sticky, active-link highlighting (`aria-current`), mobile menu (closes on navigation / Escape), WhatsApp + Book-a-call buttons
- Footer: description, CTAs, nav groups, contact (email/phone/address from config), "© year Brand. Operated by Technofy Industries", optional GSTIN, legal links, "Cookie settings"
  - Missing config values render as a visible yellow `TODO: …` badge (must be filled before launch / Meta verification)
- CTAs (`components/ui/CtaButtons.tsx`): `BookCallButton`, `WhatsAppButton`, `PrimaryCtas`; floating WhatsApp button on every page
  - Until `bookingUrl` / `whatsappNumber` are set, both fall back to `/contact`
- Cookie consent (`lib/consent.ts`, `CookieConsent.tsx`): equal Accept/Reject, stored in localStorage, re-openable from footer; banner only shows if a GA4 or Clarity ID is configured (no optional cookies otherwise)
- Analytics (`Analytics.tsx`): GA4 + Clarity via `next/script`, loaded only after consent; IDs validated from env (`config/env.ts`)
- SEO (`lib/seo.ts`): `pageMetadata({ title, description, path })` → title, description, canonical, Open Graph, Twitter; `metadataBase` from `site.domain` (localhost fallback while TODO)
- JSON-LD (`lib/jsonld.ts`, `components/seo/JsonLd.tsx`): site-wide `Organization` + `ProfessionalService` graph; TODO values are omitted, never published
- Skip-to-content link, `<main id="main">`, focus-visible outline, WhatsApp button uses dark text for AA contrast
- Nav config in `config/navigation.ts`

### Step 3: Home page ✅
- All 10 sections (`src/app/page.tsx`): Hero, Problems, Two service lines, "See an automation run", Industries, How we work, Why us, FAQ, Final CTA, Footer (layout)
- Hero: animated sample-workflow illustration (`HeroWorkflow.tsx`), CSS-only (no JS, no LCP cost), static under `prefers-reduced-motion`, labelled "Sample workflow"
- Content in typed files: `content/home.ts`, `content/services.ts`, `content/process.ts`, `content/industries/<slug>.ts` (one per industry, list in `content/industries/index.ts`), types in `content/types.ts`
- Section components: `Hero`, `HeroWorkflow`, `IconCardGrid`, `ServiceLines`, `DemoShowcase` (static for now, labelled "Demo"), `IndustriesGrid` (+ "Don't see your industry?" card), `ProcessSteps`, `FaqList` (native `<details>` + FAQPage JSON-LD), `CtaBand`
- UI: `Section` / `SectionHeading` / `DemoBadge`, icon registry (`NamedIcon`, content refers to icons by name), `inverse` button variant
- Checked with Playwright screenshots at 390px and 1440px: no horizontal overflow, no JS errors (only 404 prefetches for pages built in step 5)
- Fixed: header CTAs leaking onto mobile (caused 53px horizontal scroll)

### Step 4: Demo engine + 4 starter demos ✅
- Data model (`content/types.ts`): `Demo` = grid of nodes (apps) + edges (data flow) + scripted steps (title, caption, active nodes/edges, optional sample payload)
- 4 demos in `content/demos/`: `whatsapp-ordering`, `low-stock-reorder`, `appointment-reminders`, `lead-to-crm` (all labelled "Demo · sample data"); `validateDemo()` fails the build if a demo references unknown nodes/edges or overlaps nodes
- Engine (`components/demos/`):
  - `DemoDiagram`: custom SVG edges (with direction arrows) + HTML node tiles; idle / active / done states; no animation library
  - `DemoStatic`: diagram + full numbered step list; server-rendered, also the reduced-motion view
  - `DemoPlayer`: Play / Pause / Resume / Replay, previous / next, clickable step bar, `aria-live` captions, moving data packets (framer-motion `LazyMotion` + `m`)
  - `Demo`: what pages use. Renders static first; when within 600px of the viewport it dynamically imports the player chunk and swaps it in (no loading flash); never loads the player for `prefers-reduced-motion`
- Home "See an automation run" now uses the live WhatsApp-ordering demo
- Verified with Playwright: plays through to Replay, step navigation on all 4 demos, no overflow at 360px / 1280px, reduced motion shows static view, no JS errors

### Step 5: Content pages ✅
- `/services`, `/services/automation`, `/services/digital-solutions` (shared `ServiceDetail`: offerings, before → after, what we connect / every project includes, related demos, FAQ + FAQPage JSON-LD)
- `/industries` + `/industries/[slug]` (5 pages via `generateStaticParams`, all content from `content/industries/<slug>.ts`: challenges, what we automate, what we build, scope note, related demo)
- `/demos` gallery (cards with static mini diagrams) + `/demos/[slug]` (live player, related industries, more demos)
- `/how-we-work` (5 detailed steps with "You get", principles, process FAQ)
- `/about` (facts from CLAUDE.md only; team section hidden until real team data is added)
- `/contact`: form (name, email, company, phone, interest, message, consent, honeypot) → `lib/api/contact.ts` → `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` (Formspree or Web3Forms); shows a clear message if not configured; direct CTAs + contact details from config
- `not-found.tsx` (noindex, links to main pages); unknown industry/demo slugs return 404 (`notFound()`; `dynamicParams` isn't available with Cache Components)
- `lib/api/client.ts` (`postJson` with timeout): single place for network calls, ready for the v2 Spring Boot API
- Shared: `PageHeader`, `Breadcrumbs` (+ BreadcrumbList JSON-LD), `TitledList` / `CheckList`, `DemoCards`
- Footer gets an Industries column generated from content
- Verified with Playwright: all 18 pages 200, unknown slugs 404, one H1 + unique title per page, no overflow at 360px / 1440px, no JS errors; form shows "not connected" message without an endpoint

### Step 6: Legal pages ✅ (templates, NOT yet legally reviewed)
- `/privacy-policy`, `/terms`, `/data-deletion`; content in `content/legal/*.ts`, each file starts with a `TODO: legal review` comment
- Privacy Policy covers: who we are (Data Fiduciary / controller), data collected (form, WhatsApp, booking, technical, analytics with consent), purposes + legal basis, WhatsApp / Meta use and opt-out, cookies & consent, service providers, international transfers, retention, security, DPDP + GDPR rights, Grievance Officer, children, changes, contact
- Terms cover: website use, demos are illustrations, no contract until a written proposal is accepted (proposal prevails), code ownership after full payment (marked for lawyer), third-party services, IP, liability, indemnity, governing law India
- Data Deletion Instructions (for Meta App Review): request by email / WhatsApp / contact form, verification, timeline, what is deleted vs. legally retained, WhatsApp/Meta specifics
- Contact values come from `site.ts`; missing ones and business decisions render as highlighted `[TODO: …]` markers
- Each page shows "Draft, pending legal review" until `reviewed: true` is set in its content file
- `LegalPage` layout: sticky table of contents, anchor sections, inline `[label](href)` links
- Verified with Playwright: all pages 200, no 4xx resources left anywhere, no overflow at 360px

## Next
- Step 7: Quality: sitemap.xml, robots.txt, OG images, image/link check script, Playwright smoke tests, Lighthouse

## Upcoming
7. Quality: sitemap, robots, OG images, image/link check script, Playwright smoke tests, Lighthouse

## Open TODOs: real content needed (do not invent)
- [ ] **Legal review by a lawyer** of privacy policy, terms and data deletion, then set `reviewed: true` and `lastUpdated` in each `content/legal/*.ts`
- [ ] Legal decisions: retention periods, response time for rights/deletion requests (suggested 30 days), Grievance Officer name, court jurisdiction city, liability wording, code-ownership wording
- [ ] Service providers to name in the privacy policy: hosting, form service, booking tool, email provider
- [ ] Final brand name (trademark check), then update `site.brandName`
- [ ] Tagline
- [ ] Domain
- [ ] Email
- [ ] Phone (must match GST certificate)
- [ ] WhatsApp number (international format, digits only)
- [ ] Registered address (must match GST certificate exactly)
- [ ] GSTIN (optional display)
- [ ] Booking link (Cal.com / Calendly)
- [ ] Social links: LinkedIn, Instagram, Facebook
- [ ] Contact form service choice (Formspree or Web3Forms) + endpoint
- [ ] Analytics IDs (GA4 / Clarity), if wanted
- [ ] Logo: `components/ui/Logo.tsx` is a placeholder mark + brand name; add a logo file and JSON-LD `logo` later
- [ ] Team: add real founders to `content/about.ts` (`team`), then the About page shows the team section
- [ ] Contact page: response-time promise (`content/contact.ts`), once agreed
- [ ] Review industry and service page copy (`content/industries/*.ts`, `content/services.ts`)
- [ ] Review all home-page copy in `content/home.ts` (written from CLAUDE.md, no invented facts; "~3 years" POS experience is from CLAUDE.md §1)
- [ ] Review demo sample data in `content/demos/*.ts` (menu items, ₹ amounts, product names are illustrative only)
- [ ] v1.1: real demo videos/screenshots once available
- [ ] Pricing/starting prices for FAQ once packages are final
- [ ] Brand colours/fonts are placeholders chosen for a trustworthy B2B look; confirm or replace

## Notes
- Cookie banner + analytics logic is build/lint verified but not yet browser-tested with real IDs (covered by Playwright in step 7).
- Playwright Chromium is installed locally (`npx playwright install chromium`), used for screenshots now and smoke tests in step 7.
- Demo diagrams use custom SVG instead of React Flow (`@xyflow/react`): lighter bundle for scripted, non-editable demos. `@xyflow/react` is installed but unused.
- The player is code-split with a plain dynamic `import()` + state rather than `next/dynamic`, so the static view can stay on screen until the player is ready (next/dynamic's loading fallback can't receive props).
- `AGENTS.md` is generated and re-added by `next dev` (Next.js agent rules); it is committed on purpose.
- `next.config.ts` from the template enables `cacheComponents` and `partialPrefetching` (Next 16 defaults); kept as-is.
