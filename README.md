# Company website (working brand: Opsofy)

Marketing site for our process-automation and digital-infrastructure services, operated by Technofy Industries.
**Read [CLAUDE.md](CLAUDE.md) first.** It is the source of truth. Progress is tracked in [PROGRESS.md](PROGRESS.md).

## Requirements

- Node.js ≥ 20.9 (project uses 22.18.0, see `.nvmrc`)

## Commands

```bash
npm install        # install dependencies
npm run dev        # local dev server at http://localhost:3000
npm run build      # production build (static generation)
npm run lint       # ESLint
npm run typecheck  # TypeScript, no emit
```

## Configuration

- Brand, contact and legal values: `src/config/site.ts` (the only place they may appear).
- Environment variables: copy `.env.example` to `.env.local`.
- Design tokens (colours, fonts): `@theme` block in `src/app/globals.css`.

## Structure

```
src/
  app/                  routes (App Router)
  components/ui/        small reusable primitives (Button, Container, ...)
  components/sections/  page sections (Hero, FAQ, ...)
  components/demos/     interactive automation illustrations
  config/site.ts        brand + legal config
  content/              typed content files (industries, services, FAQ, ...)
  lib/api/              API layer (form endpoint now, Spring Boot backend later)
public/images/          local images only; sources recorded in CREDITS.md
```
