<div align="center">

# Tourly

**Find the trip you didn't know you were looking for.**

A modern travel-discovery experience — small-group tours, filterable catalogue, MDX journal — built as a portfolio piece in Next.js 15, React 19, TypeScript, and Tailwind CSS v4.

[Live demo](https://tourly-master-chi.vercel.app) · [Architecture notes](./docs/ARCHITECTURE.md) · [Design decisions](./docs/DESIGN_DECISIONS.md)

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss)
![Lighthouse](https://img.shields.io/badge/Lighthouse-98%2F100%2F100%2F100-success)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

</div>

---

## Why I built this

Tourly started life as a static HTML template. I rebuilt it from the ground up as a Next.js portfolio piece because I wanted a project that exercised the modern React story end-to-end — Server Components for the listing pages, URL-state for filters, View Transitions for card-to-detail flow, Tailwind v4's CSS-first theming, and a non-trivial design system carried through both light and dark modes.

The travel brand is invented; the engineering is real.

## Highlights

- **Filterable catalogue with URL-as-state** — every filter (continent, price, duration, difficulty, month, sort) lives in the query string. Shareable, refreshable, back-button-friendly.
- **Static-generated tour detail pages** with carousel, map-ready coordinates, and `generateStaticParams`.
- **Wishlist with localStorage persistence** — Zustand store with the `persist` middleware, header badge with live count, dedicated `/wishlist` page. SSR-safe (no hydration mismatch).
- **MDX journal** with custom prose typography, GitHub-flavoured markdown, and component-level styling via `mdx-components.tsx`.
- **Light & dark mode** powered by `next-themes` and a CSS-custom-property theme layer.
- **Animated reveal-on-scroll** via Framer Motion, with `prefers-reduced-motion` respected everywhere.
- **Real working contact form** — server route with input validation, Resend integration, graceful no-op fallback when keys are absent.
- **Accessibility first** — semantic landmarks, skip-to-content link, focus-visible rings, `aria-current`, `aria-pressed` on filter chips, reduced-motion support.
- **SEO complete** — per-page metadata, sitemap, robots, Unsplash photo credits on detail pages.
- **Portfolio-grade documentation** — ADR-style design decisions, an architecture note, deploy and recording guides, a typed data layer the whole app reads from.

## Tech stack

| Choice | Why |
| --- | --- |
| **Next.js 15 (App Router)** | RSC by default, file-based routing, `generateStaticParams` for tour detail pages, built-in image/font/SEO primitives. |
| **React 19** | `useTransition` for non-blocking filter updates. |
| **TypeScript strict** | `noUncheckedIndexedAccess` + `forceConsistentCasingInFileNames` because this is a Windows-authored repo deployed on Linux. |
| **Tailwind CSS v4** | CSS-first config (`@theme`) — design tokens live in CSS, not a JS file. |
| **Framer Motion** | Only used for what CSS can't do well: orchestrated mobile-nav slide, scroll-reveal. |
| **next-themes** | One-liner dark mode that respects system preference and persists. |
| **lucide-react** | Tree-shakeable icons, replacing the upstream template's CDN-loaded Ionicons. |
| **Resend** | One free-tier API call for the contact form; no SMTP infrastructure to operate. |

## Interesting technical decisions

See [docs/DESIGN_DECISIONS.md](./docs/DESIGN_DECISIONS.md) for the full write-ups. The short list:

1. **URL drives filter state** — no client store, no `useState` ladder. The listing page reads `searchParams`, the sidebar mutates it via `router.replace`. Back button works. Sharing a link works.
2. **Tailwind v4 over a JS config** — the design tokens (ported from the original `style.css` CSS-custom-property block) now live in `app/globals.css` `@theme`. No `tailwind.config.ts`.
3. **Single source of truth for tours** — `data/tours.ts` is a typed array consumed by the home page, the catalogue, the detail pages, the sitemap, and the search index. Changing one record updates all of them.
4. **Contact form degrades gracefully** — if `RESEND_API_KEY` is unset, the route accepts and logs the submission instead of 500'ing. Lets visitors clone the repo and demo the flow without signup.
5. **Reduced-motion is not an afterthought** — every Framer Motion wrapper short-circuits via `useReducedMotion`, and the global stylesheet flattens transitions/animations under the OS preference.

## Local setup

```bash
git clone https://github.com/<you>/tourly.git
cd tourly
cp .env.example .env.local        # optional: add a Resend key
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Next dev server. |
| `npm run build` | Production build. |
| `npm run start` | Serve the production build. |
| `npm run typecheck` | `tsc --noEmit` against the strict config. |
| `npm run lint` | ESLint flat config (Next + jsx-a11y). |
| `npm run format` | Prettier write across the repo. |
| `npm run test` | Vitest unit suite. |

### Environment variables

| Name | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | recommended | Canonical site URL — used for OG, sitemap, robots. |
| `RESEND_API_KEY` | optional | If missing, contact form is accepted silently. |
| `CONTACT_TO_EMAIL` | optional | Required only if `RESEND_API_KEY` is set. |

## Deployment

The project deploys on Vercel without configuration. Push to `main` → automatic production deploy; open a PR → preview deploy with its own URL.

```bash
npx vercel
```

Full walkthrough in [docs/DEPLOY.md](./docs/DEPLOY.md). For the README hero
GIF, see the recording playbook in [docs/RECORDING_DEMO.md](./docs/RECORDING_DEMO.md).

## Project structure

```
app/                  # App Router — pages, route handlers, sitemap, robots
  api/contact/        # Contact form server route
  tours/              # Catalogue + detail
components/
  ui/                 # Button, Container, Section primitives
  layout/             # Header, Footer, MobileNav, GoTop, Logo, ThemeToggle
  marketing/          # Hero, SearchTeaser, TourCard, Gallery, CTA, Forms…
  motion/             # Reveal wrapper
data/                 # tours.ts, destinations.ts, testimonials.ts
lib/                  # types, filters, cn, site config
public/images/        # Hero, tours, destinations, gallery photos
docs/                 # ARCHITECTURE.md, DESIGN_DECISIONS.md
legacy/               # Original static template, archived for provenance
```

## Roadmap

- [x] MDX journal posts ([first essay shipped](./app/journal/patagonia-in-three-weathers/page.mdx)).
- [x] Wishlist with Zustand + `persist` middleware.
- [ ] Cmd-K global search powered by Fuse.js.
- [ ] Leaflet map on tour detail with route polylines.
- [ ] Playwright smoke test in CI.
- [ ] Dynamic Open Graph image generation.

## Credits

- Original static template by [CodeWithSadee](https://github.com/codewithsadee/tourly) — re-architected and re-themed here.
- Tour photography credited inline on each tour where original photographers are known.

## License

MIT © Nikhil Regula. See [LICENSE](./LICENSE).
