# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `pnpm dev` — Next.js dev server (Turbopack) on http://localhost:3000
- `pnpm build` — production build (Turbopack); also the type-check, since there is no separate `tsc` script
- `pnpm lint` — Biome linter (`biome lint .`); Next 16 removed `next lint`, and ESLint is not used
- `pnpm check` — Biome lint + format + import-order check; `pnpm format` applies fixes (`biome check --write .`)

pnpm is the package manager (`pnpm-lock.yaml`); `package-lock.json` is stale. There is no test suite.

## Architecture

**Next.js 16 App Router** + React 19: a **public, static marketing site** for a clothing alteration business. There is no database, no login and no admin area.

### Routes (`app/`)

- `app/layout.tsx` — root layout: Bricolage Grotesque via `@fontsource-variable`, `globals.css`, `metadata`/`viewport`, Vercel `Analytics`.
- `app/page.tsx` — home page composing `Header`, `Hero` (with `TapeMeasure`), `Services`, `About`, `ContactForm`, `Footer`. Fully static.
- `app/privacy-policy/page.tsx` — static page.
- There are no API routes, Server Actions or environment variables. The contact section (`components/contact.tsx`) uses a `mailto:` link that opens the visitor's email app.

### Server vs client components

- Components are Server Components by default. Only interactive ones are marked `"use client"`: `header.tsx` (scroll state + mobile `Sheet`), `menu.tsx`, `animated-component.tsx`, and the Radix-based `components/ui/{sheet,label}.tsx`.

### Content: static JSON

- All site content lives in **`data/site.json`**: `business` (name, description, contact email/phone/location), `about` (title + sections), `services` (price list grouped by category; optional `priceLabel` overrides the formatted price, e.g. `"+50%"`).
- `lib/data.ts` imports it typed as `SiteData` (types in `lib/types/site.ts`) and exports `business`, `about`, `services`. When adding fields, update `lib/types/site.ts` too.

### UI

- **Tailwind CSS v3 + shadcn/ui** (new-york style, `components.json`): primitives in `components/ui/*` (owned source — edit freely; add more with the shadcn CLI). Brand tokens (`brand-yellow`, `brand-teal`, `success`, …) are CSS variables in `app/globals.css`, mapped in `tailwind.config.ts`; `cn()` comes from `@/lib/utils`.
- Icons: `lucide-react`. Entrance animations: `tailwindcss-animate` (see `components/animated-component.tsx`).
- Section ids (`services`, `about`, `contact`) are the scroll targets in `components/menu.tsx`.
- Path alias `@/*` maps to the repo root.

### Conventions

- Turbopack resolves dependencies strictly: import only packages listed in `package.json`, including any package whose CSS you import directly.
- Commit messages follow Conventional Commits with a file scope, e.g. `feat(services.tsx): ...`.
