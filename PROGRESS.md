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

## Next
- Step 5: Content pages (services, industries, demos gallery + `/demos/[slug]`, how-we-work, about, contact, 404)

## Upcoming
6. Legal pages (templates, `TODO: legal review`)
7. Quality: sitemap, robots, OG images, image/link check script, Playwright smoke tests, Lighthouse

## Open TODOs: real content needed (do not invent)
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
- [ ] Review all home-page copy in `content/home.ts` (written from CLAUDE.md, no invented facts; "~3 years" POS experience is from CLAUDE.md §1)
- [ ] Review demo sample data in `content/demos/*.ts` (menu items, ₹ amounts, product names are illustrative only)
- [ ] v1.1: real demo videos/screenshots once available
- [ ] Pricing/starting prices for FAQ once packages are final
- [ ] Brand colours/fonts are placeholders chosen for a trustworthy B2B look; confirm or replace

## Notes
- Header/footer link to pages that don't exist yet (services, industries, legal, ...); they 404 until steps 5-6.
- Cookie banner + analytics logic is build/lint verified but not yet browser-tested with real IDs (covered by Playwright in step 7).
- Playwright Chromium is installed locally (`npx playwright install chromium`), used for screenshots now and smoke tests in step 7.
- Demo diagrams use custom SVG instead of React Flow (`@xyflow/react`): lighter bundle for scripted, non-editable demos. `@xyflow/react` is installed but unused.
- The player is code-split with a plain dynamic `import()` + state rather than `next/dynamic`, so the static view can stay on screen until the player is ready (next/dynamic's loading fallback can't receive props).
- `AGENTS.md` is generated and re-added by `next dev` (Next.js agent rules); it is committed on purpose.
- `next.config.ts` from the template enables `cacheComponents` and `partialPrefetching` (Next 16 defaults); kept as-is.
