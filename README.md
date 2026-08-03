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

## Notes and limits

- Heritage records are hand-authored for the 20 featured countries, not the full
  1,200+ UNESCO list. Adding a country means adding a file under `src/data/sites/`,
  registering it in `src/data/index.ts`, and re-running the image script.
- Photography originates from Wikimedia Commons and is stored in this repository
  under `public/heritage/`. Individual files keep their original licences; check
  the Commons page for a given image before reusing it outside this project.
- An independent educational project; not affiliated with or endorsed by UNESCO.
  The card glyph is a generic heritage mark, not the restricted UNESCO emblem.
