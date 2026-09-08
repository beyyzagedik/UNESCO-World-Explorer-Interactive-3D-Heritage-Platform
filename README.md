# UNESCO World Explorer

An interactive 3D heritage platform. The landing page is a full-screen, rotatable
Earth with a flag pin on every featured country; clicking one flies the camera in
and hands over to that country's page, where each World Heritage Site expands
from a card into a full detail view with photography, a map and background notes.

**126 heritage sites across 20 countries**, including Türkiye's complete list of 21.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all country pages prerendered)
```

## Stack

| Concern   | Choice                                                   |
| --------- | -------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript  |
| Styling   | Tailwind CSS v4, tokens declared in `src/app/globals.css` |
| 3D        | three.js via `react-globe.gl` / `three-globe`             |
| Animation | Framer Motion                                            |
| Maps      | Leaflet + CARTO dark tiles (no API key required)          |

## How it is put together

```
src/
  app/
    page.tsx                  full-screen globe
    country/[slug]/page.tsx   prerendered country page (SSG + JSON-LD)
  components/
    globe/                    GlobeCanvas (three.js), HeritageGlobe (shell), directory
    country/                  hero, card grid, card
    site/                     expanding detail, gallery, Leaflet map, accordion
  data/
    countries.ts              country metadata
    sites/*.ts                heritage site records, grouped by region
    images.generated.json     resolved photography URLs (generated, see below)
```

### The globe

`GlobeCanvas` replaces the default globe surface with a `ShaderMaterial` that
blends a day and a night texture across the terminator, positioned from the real
subsolar point (`components/globe/sun.ts`) — so the lit half matches the actual
time of day. A separate lit cloud shell drifts above it, and `UnrealBloomPass`
lifts the city lights on the night side. Bloom and the 2× pixel ratio are dropped
on coarse-pointer or small screens.

Markers are HTML elements rather than 3D sprites, which keeps flags crisp and
makes them real `<button>`s. Markers rotating to the far side of the globe get
`tabIndex = -1` and `aria-hidden`, so they leave the tab order as they disappear.

The three.js bundle is behind a dynamic import, so country pages never load it.

### Photography

Images are **served from this project**, not hotlinked. That is deliberate:
hotlinking Wikimedia does not survive real use, because a country page requests
~20 images at once and `upload.wikimedia.org` answers `429`, leaving cards blank.

The pipeline is two steps, both resumable and both safe to re-run:

```bash
npm run fetch:images     # 1. resolve real URLs from the Wikipedia API
npm run download:images  # 2. download + re-encode into public/heritage/
npm run check:images     # verify every site has photography on disk
```

1. **`fetch:images`** looks up each site's Wikipedia article, takes the lead
   image plus filtered gallery candidates, and writes verified URLs to
   `src/data/images.generated.json`. Nothing is guessed — only URLs the API
   actually returned are written.
2. **`download:images`** fetches those URLs with a descriptive User-Agent (which
   Wikimedia requires), resizes them and stores webp copies under
   `public/heritage/<site-id>/`, recording the local paths in
   `src/data/images.local.json`.

`src/data/index.ts` prefers the local copy and falls back to the remote URL for
anything not yet downloaded. Already-downloaded files are skipped, so re-running
only fetches what is missing.

**`check:images`** is the guard: it walks the site records against the
filesystem and exits non-zero if any site is missing a hero image or lists a
file that is not on disk, and warns when a gallery has fewer than four photos.
Worth running before a deploy — it catches exactly the failure this pipeline
exists to prevent.

Current state: 126/126 heroes and 123/126 full galleries, about 68 MB in
`public/heritage/`. Sizes are set by the constants at the top of
`scripts/download-images.mjs`; lowering them and re-running re-encodes the
existing files locally without downloading anything again.

If an image still fails at runtime, `SiteImage` falls back to a gradient rather
than showing a broken frame.

### Accessibility

The 3D markers are the intended way in, but not the only one — "Browse all
countries" opens a searchable dialog reaching the same pages. Both the directory
and the expanded site view trap focus, close on `Escape`, and restore focus to
their trigger. `prefers-reduced-motion` skips the camera fly-to and navigates
directly. Every interactive control is a native button or link.

## Testing

The project has a two-tier test setup: **Vitest** for fast unit / component tests
and **Playwright** for end-to-end browser tests.

### Unit & component tests (Vitest)

```bash
npm test              # single run (CI)
npm run test:watch    # re-run on save
npm run test:coverage # with Istanbul coverage report
```

**12 test files — 105 tests** covering:

| File | What it covers |
| ---- | -------------- |
| `format.test.ts` | Number / text formatting utilities |
| `sun.test.ts` | Sub-solar point calculation (day/night shader input) |
| `countries.test.ts` | Country metadata: slugs, codes, coordinates, completeness |
| `data-index.test.ts` | `sitesByCountry`, `allSites`, `countryBySlug` data accessors |
| `data-index-extra.test.ts` | Image resolution, gallery helpers, edge cases |
| `site-seeds.test.ts` | Heritage site records: required fields, coordinate ranges, unique IDs |
| `types.test.ts` | TypeScript type guard and union type contracts |
| `UnescoMark.test.tsx` | `<UnescoMark>` SVG component rendering and accessibility |
| `SiteImage.test.tsx` | Image component: sources, alt text, gradient fallback |
| `GlobeFallback.test.tsx` | Globe loading placeholder structure and `aria-hidden` |
| `FactsAccordion.test.tsx` | Accordion expand/collapse, keyboard interaction, ARIA states |
| `not-found.test.tsx` | 404 page content and home link |

Stack: Vitest 4 + jsdom + React Testing Library + `@testing-library/jest-dom`
matchers.

### End-to-end tests (Playwright)

```bash
npm run test:e2e         # headless (Chromium by default)
npm run test:e2e:headed  # visible browser window
npm run test:e2e:ui      # interactive Playwright UI
```

**7 spec files — 54 tests** covering:

| Spec | What it covers |
| ---- | -------------- |
| `homepage.spec.ts` | Hero text, stat counters, globe container, country directory button |
| `country-directory.spec.ts` | Directory dialog open/close, search/filter, country links |
| `country-page.spec.ts` | Country hero, heritage card grid, card content, back navigation |
| `site-detail.spec.ts` | Card → detail expansion, gallery, map, facts accordion, close flow |
| `not-found.spec.ts` | 404 page for invalid routes |
| `accessibility.spec.ts` | Landmark roles, heading hierarchy, focus management, `aria` attributes |
| `navigation.spec.ts` | Cross-page navigation, browser back, breadcrumb links |

Tests run against a local dev server (`webServer` config in `playwright.config.ts`).
Chromium is the default browser; artifacts (screenshots, traces) are gitignored.

## Performance optimisations

| Optimisation | Impact |
| ------------ | ------ |
| **Three.js tree-shaking** — named imports in `GlobeCanvas.tsx` instead of `import * as THREE` | Smaller own-code chunk (note: `react-globe.gl` internally re-exports all of THREE, so the library chunk remains ~1.8 MB) |
| **Hover-based prefetch** — `router.prefetch()` on globe marker hover (`HeritageGlobe.tsx`) | Country page JS starts downloading 500 ms–2 s before the click |
| **Texture `<link rel="preload">`** — `earth-day.webp` preloaded in `<head>` (`layout.tsx`) | Browser fetches the 627 KB texture before JS even parses |
| **LazyMotion provider** — `MotionProvider.tsx` wraps the app with `LazyMotion` | Framer Motion features are code-split; only loaded features ship |
| **Explicit link prefetch** — `prefetch` prop on Country Directory links (`CountryDirectory.tsx`) | Next.js prefetches country page data at directory open |
| **Instant initial camera** — `pointOfView()` at 0 ms in `GlobeCanvas.handleReady` | Globe appears correctly framed on the very first painted frame (no "ring" glitch) |
| **Fallback fade-out** — `AnimatePresence` exit animation on `GlobeFallback` | Smooth 600 ms crossfade from placeholder to live globe |

## Notes and limits

- Heritage records are hand-authored for the 20 featured countries, not the full
  1,200+ UNESCO list. Adding a country means adding a file under `src/data/sites/`,
  registering it in `src/data/index.ts`, and re-running the image script.
- Photography originates from Wikimedia Commons and is stored in this repository
  under `public/heritage/`. Individual files keep their original licences; check
  the Commons page for a given image before reusing it outside this project.
- An independent educational project; not affiliated with or endorsed by UNESCO.
  The card glyph is a generic heritage mark, not the restricted UNESCO emblem.
