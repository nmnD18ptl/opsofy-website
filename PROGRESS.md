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

## Next
- Step 2: Layout: header, footer ("Operated by Technofy Industries" + contact from config), WhatsApp + Book-a-call CTAs, cookie consent banner, SEO metadata + JSON-LD helpers

## Upcoming
3. Home page (10 sections)
4. Demo engine + 4 starter demos
5. Content pages (services, industries, demos, how-we-work, about, contact, 404)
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
- [ ] Brand colours/fonts are placeholders chosen for a trustworthy B2B look; confirm or replace

## Notes
- `AGENTS.md` is generated and re-added by `next dev` (Next.js agent rules); it is committed on purpose.
- `next.config.ts` from the template enables `cacheComponents` and `partialPrefetching` (Next 16 defaults); kept as-is.
