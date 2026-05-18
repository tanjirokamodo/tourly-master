# Design Decisions

Short ADR-style notes on the non-obvious choices.

---

## 1. URL is the source of truth for filter state

**Context.** The catalogue page has six filters (search, continent, price, duration, difficulty, month) plus sort. Naively, each is `useState` in a client component, and the listing re-renders below.

**Decision.** Filters serialise to query-string params. The page is a Server Component that reads `searchParams`; the filter sidebar is a client component that calls `router.replace(...)`.

**Why.**

- Shareable URLs. A friend can send you "https://tourly/tours?continent=Asia&maxPrice=2000" and you see exactly what they saw.
- Back-button correctness without manual history wiring.
- The listing renders on the server — no flash of unfiltered content, no client hydration cost for the cards.
- One less state container in the bundle.

**Tradeoff.** Filter changes round-trip to the server. Mitigated by `useTransition` so the UI never blocks and stale results stay visible while the new render arrives. With the dataset under 100 tours it's instant.

---

## 2. Tailwind v4 CSS-first config — no `tailwind.config.ts`

**Context.** Tailwind v3 lived in a JavaScript config file that owned theme tokens. v4 supports defining the theme in CSS via `@theme { … }`.

**Decision.** Tokens live in `app/globals.css`. There is no `tailwind.config.ts`.

**Why.**

- Closer to the platform — tokens are CSS variables, usable from any stylesheet, devtools-editable.
- The upstream static site already used CSS custom properties; the port was a near-1:1 rename, not a paradigm shift.
- No JS-config import cycles, no `module.exports` in a TypeScript project.

**Tradeoff.** Smaller ecosystem of Tailwind plugins works with the v4 beta; we lose nothing because we use only `prettier-plugin-tailwindcss`.

---

## 3. Single typed data module instead of a CMS

**Context.** Most travel sites ship a CMS. Tourly has eight curated tours.

**Decision.** `data/tours.ts` exports a typed `Tour[]`. Every page reads from it.

**Why.**

- Type safety end-to-end. A tour without a `coordinates` field fails the build.
- Edits go through PR review — the same workflow as code.
- No external service to provision, secret to rotate, or webhook to wire.
- The catalogue grows linearly with the team's curation rate, not the team's content-ops capacity. Eight tours is the right number.

**Tradeoff.** A non-engineer can't add a tour. For Tourly's actual editorial cadence (one tour every two months) this is fine.

---

## 4. Contact form falls back to silent-success when unkeyed

**Context.** The contact route requires `RESEND_API_KEY`. Cloning the repo and running it locally without that key would 500 on submission — bad demo.

**Decision.** When the key is absent, the route logs the submission to `console.info` and returns `{ ok: true }`.

**Why.**

- Cloners can run the demo end-to-end without signing up for Resend.
- Production fails loudly if the key is misconfigured (env var checked at request time, not boot — that's a separate operational decision).

**Tradeoff.** A silent local fallback can mask production misconfiguration. Mitigated by a runtime log line and a deploy-time smoke test in CI (planned).

---

## 5. Framer Motion used surgically, not pervasively

**Context.** Animation libraries are easy to over-apply.

**Decision.** Framer Motion appears in three places: the mobile-nav slide-in, the `Reveal` scroll-in wrapper for cards, and `useReducedMotion` calls. Everything else uses CSS transitions.

**Why.**

- CSS handles 90% of interactive transitions natively and ships ~0 bytes.
- Reserving Motion for orchestrated multi-element transitions keeps the dependency justified.
- One animation primitive (`Reveal`) means a consistent pattern across the site, not one-off `<motion.div>` everywhere.

---

## 6. Legacy static site archived in `legacy/`, not deleted

**Context.** This repo started life as a fork of CodeWithSadee's `tourly` template.

**Decision.** The original `index.html`, `assets/`, and supporting files live under `legacy/` rather than being removed.

**Why.**

- The migration story is part of the portfolio narrative — "I rebuilt this static template into a Next.js production app" is more credible when the before is on hand.
- `git log --follow legacy/index.html` lets a reviewer trace the lineage.
- Costs nothing — ESLint, TypeScript, and Prettier all ignore `legacy/`.

**Tradeoff.** Adds ~2MB of images to the repo. Acceptable.
