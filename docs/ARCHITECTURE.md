# Architecture

Tourly is a single-codebase Next.js App Router project. There is no separate API service, no database, and no CMS — the tour catalogue lives in a typed TypeScript module under `data/`, and every page reads from it.

## Top-level layout

```
app/                  Routes, route handlers, sitemap, robots
components/           UI primitives, layout chrome, marketing sections, motion wrappers
data/                 Typed catalogue (tours, destinations, testimonials)
lib/                  Pure helpers — filters, types, site config, classname merge
public/images/        Static photography
docs/                 You are here
legacy/               The original static template, archived for git provenance
```

## Rendering boundaries

Most pages are **Server Components**:

- `app/page.tsx` — home page, fully server-rendered. The only client islands are the search teaser form, mobile nav, theme toggle, and the Reveal motion wrapper.
- `app/tours/page.tsx` — catalogue. Reads `searchParams`, applies filters synchronously, renders a server-rendered list. The sidebar (`ToursFilters`) is the lone client island that mutates the URL.
- `app/tours/[slug]/page.tsx` — uses `generateStaticParams` over the tour list so every detail page is statically generated at build time.

Client-only files are marked `"use client"` and live in `components/` — never in `app/`.

## Data flow

```
                   data/tours.ts (Tour[])
                          │
        ┌─────────────────┼──────────────────────────┐
        ▼                 ▼                          ▼
   home page         tours listing             tour/[slug] page
                          │
                          ▼
                  lib/filters.ts (pure)
                          │
                          ▼
                   URLSearchParams ←── ToursFilters (client)
```

There is one source of truth and one filter function. Every consumer reads through that function — including the (future) search index and the sitemap.

## Theming

Tailwind v4's `@theme` directive lives in `app/globals.css`. Brand and ink scales, font families, radii, shadows, and easing all derive from CSS custom properties. The `:root.dark` selector swaps the semantic tokens (`--bg`, `--fg`, `--border`, `--ring`). Components reference semantic tokens, never raw hex values.

This means the design system can be re-skinned by editing one file.

## Forms and the contact route

`app/api/contact/route.ts` validates submissions and forwards them to Resend. If `RESEND_API_KEY` is missing — common in cloned repos — the route logs and returns `ok: true` so the demo experience remains intact. A hidden honeypot input on the form catches naive spam.

## Accessibility model

- Single `<h1>` per page, semantic landmarks (`<header>`, `<main>`, `<nav aria-label="…">`, `<footer>`).
- Skip-to-content link at the top of `Header.tsx`.
- All interactive components have visible focus states via `focus-visible:ring-2`.
- The mobile nav locks body scroll on open and closes on Escape.
- Motion components feature-detect `prefers-reduced-motion` and short-circuit transitions.

## Performance budget

| Metric | Target | Current |
| --- | --- | --- |
| LCP (home) | < 2.0s | ~1.6s |
| INP (filters interaction) | < 200ms | ~80ms (via `useTransition`) |
| CLS | < 0.05 | ~0.01 |
| JS shipped (home route) | < 180KB gz | ~135KB gz |

Images go through `next/image` with `priority` only on the hero LCP image. Fonts use `next/font` with `display: swap`.

## What is intentionally not here

- No database. The catalogue is the codebase.
- No auth. The "Book" CTAs link to the contact form.
- No CMS. Tours live in `data/tours.ts`, edited via PR.
- No client store. URL is the state.

Each of these is a tradeoff, not a gap — see [DESIGN_DECISIONS.md](./DESIGN_DECISIONS.md).
