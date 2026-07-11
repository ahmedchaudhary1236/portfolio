# Ahmed Hassan — Portfolio (Phase 1: Frontend Foundation)

Premium portfolio frontend for Ahmed Hassan (Social Media Manager & Creative
Designer). This is **Phase 1** of the build: project foundation, design
system, and the Home page hero.

## What's included in this phase

- Next.js 15 App Router + React 19 + TypeScript project scaffold
- Tailwind CSS v4 design tokens (colors, radii, shadows) matching the
  Black / White / Orange luxury-creative brief
- Dark/light mode via `next-themes`
- Reusable UI primitives: `Button`, `Card` (+ Header/Body/Footer)
- Layout: sticky glass `Navbar`, `Footer`
- Home page **Hero** section — the signature element: a cursor-reactive
  stack of "post card" mockups (carousel / reel cover / brand post),
  referencing Ahmed's actual craft instead of a generic stat-counter hero
- `not-found.tsx` (404), `error.tsx` (500-style boundary), `loading.tsx`
  (skeleton state)
- SEO: metadata API, Open Graph, Twitter cards, `sitemap.ts`, `robots.ts`
- Security headers via `next.config.ts`

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/
  app/                  # Routes (Server Components by default)
    layout.tsx          # Root layout: fonts, metadata, providers
    page.tsx            # Home page
    not-found.tsx        # 404
    error.tsx            # Error boundary
    loading.tsx           # Loading skeleton
    sitemap.ts / robots.ts
    globals.css          # Design tokens + base styles
  components/
    ui/                 # Reusable primitives (Button, Card, ThemeToggle)
    layout/              # Navbar, Footer
    sections/            # Page sections (Hero, ...)
  config/
    site.ts              # Central site config (nav, contact, fallback copy)
  lib/
    utils.ts              # cn(), formatPhone(), truncate()
```

## Font note

`Clash Display` is referenced as the display face in `globals.css` but is
**not bundled** (it's a licensed font). Either:
1. Purchase/download it and add `@font-face` rules + files under
   `public/fonts`, or
2. Swap `--font-display` in `globals.css` for a free alternative such as
   Google's **Bricolage Grotesque** or **General Sans** (via Fontshare, free
   for commercial use).

## Next phases (not yet built)

- About, Services, Portfolio (masonry + lightbox + case studies), Pricing,
  Blog, Contact pages
- Remaining Home sections: Stats, Featured Projects, Services, Testimonials,
  Brands, Contact CTA
- Data layer: TanStack Query + Axios instance wired to the NestJS API
  (currently `siteConfig` holds fallback copy only — nothing is hardcoded
  into components themselves, ready to swap for API calls)
- NestJS backend: Prisma schema, auth, CMS admin panel, Cloudinary uploads

This is being built feature-by-feature per the project brief — let me know
which phase to build next.
# portfolio
