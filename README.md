# ArtShopNG — Web Frontend

The ArtShopNG storefront, built as a **Next.js 16 (App Router) + TypeScript + Tailwind v4 + shadcn/ui** application. It is the "master" frontend for the platform and runs **fully without a backend** today — all data resolves from a typed mock layer that is ready to swap for the real CMS + payments API.

## Run it

```bash
npm install      # already installed in this workspace
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm run start` (serve the build), `npm run lint`.

> Product/editorial imagery loads from the original Google-hosted URLs, so an internet connection is needed for photos to appear.

## Pages / flow

| Route | Screen |
|-------|--------|
| `/` | Home / landing |
| `/journey` | Choose Your Creative Journey (medium finder) |
| `/shop` | Catalogue with working category, brand & sort filters (`?category=`, `?search=`, `?sort=`) |
| `/shop/professional` | Professional / master-grade selection |
| `/product/[slug]` | Product detail (gallery, specs, reviews, related) — statically generated per product |
| `/cart` | Cart (add / update qty / remove, live totals) |
| `/wholesale` | B2B wholesale + inquiry form |
| `/community` | The Creative Collective |
| `/powering` | Powering Creators (the "Learn" hub) |
| `/about` | Our story & mission (with contact / shipping / FAQs / legal anchors) |

The cart is fully functional and persists to `localStorage`. Header/footer navigation, CTAs, and filters are all wired.

## Architecture

```
src/
  app/                 # routes (App Router), root layout, global styles
  components/
    layout/            # Header, Footer, Container (used by the root layout)
    shared/            # ProductCard, ButtonLink, SectionHeading, Rating, Newsletter, AddToCart…
    home/ shop/ product/ …   # page-specific section components
    ui/                # shadcn/ui primitives (Base UI based)
  services/
    catalog.ts         # ⭐ the ONLY boundary to the data source
  data/                # mock products & categories (retain original imagery)
  store/cart.ts        # zustand cart (localStorage persisted)
  lib/                 # types, formatting, site config, helpers
  hooks/
```

### Backend-optional by design

Components never import mock data directly — they call `src/services/catalog.ts`. Those functions are already `async` and check `NEXT_PUBLIC_API_BASE_URL`:

- **Unset** → resolve from local mock data (current behaviour, no backend).
- **Set** → call the real REST endpoints (the `fetch` branches are stubbed in).

So connecting the CMS/commerce backend later means implementing those `fetch` branches — **component code doesn't change.** Checkout, the wholesale form, and newsletter signup currently confirm locally and are marked with `// TODO: backend` where the API call belongs.

Copy `.env.example` to `.env.local` to configure.

### Performance & quality

- Per-route code-splitting (App Router), Server Components by default; `"use client"` only where interactive.
- `next/image` everywhere (AVIF/WebP, lazy loading, correct `sizes`) — remote host allow-listed in `next.config.ts`.
- Self-hosted `next/font` (Inter for body, Geist for headings) — no layout shift.
- Mobile-first responsive across all screens; theme tokens centralised in `globals.css`.
