# Manjira · Bird Sanctuary website

A multi-page, film-led website for **Manjeera Wildlife Sanctuary** (Sangareddy, Telangana). Real bird footage carries every page, inside one calm, consistent design system: warm cream pages, a single deep wetland-teal band colour, a light editorial serif (Newsreader) with a quiet sans (Geist), and rounded photographs and video. There are no illustrations, 3D scenes, textures or loud colour blocks.

## Pages

| Route | What's there |
|---|---|
| `/` | Hero reel of real footage that crossfades between clips (vertical clips on phones), the wetland intro, a chapter accordion with synced film, a counts band, a tabbed species carousel, a film that opens to full bleed, migration journeys, a visit panel |
| `/birds/` | Counts, searchable and filterable atlas (gallery and index), "Tell them apart" slider, eBird field log, all 174 species |
| `/birds/[slug]/` | 40 species pages: photo hero, facts, field marks, diet, site note, footage (primary and alternates), call player, month ring, breeding-range globe with distance, look-alike, prev/next |
| `/flyways/` | Draggable globe of the 7 winter journeys (auto tour), calendar of arrivals (click a month), film moment, seasonal visitors |
| `/sanctuary/` | Wetland facts, scroll-driven OpenStreetMap map story, mugger, food web, draining reservoir gauge, threats, Ramsar status |
| `/visit/` | Essentials, month-by-month species picker, field glass (binoculars over a real 2008 Manjira photograph: find five birds), dawn voices, field code |
| `/sources/` | Every source, fact, photograph, recording and video credit |

## Run

```powershell
npm install
npm run dev        # http://localhost:3100
npm run build      # static export to ./out
```

Deploy `out/` to any static host (Vercel recommended). Set `NEXT_PUBLIC_SITE_URL` for correct social-preview URLs.

## Media

- **Video:** 14 Pexels clips (Pexels License) and 1 Wikimedia Commons clip (Creative Commons), trimmed with ffmpeg to 5–10 s muted loops in `public/media/video/`. Wherever the source exists in 4K it is encoded from the 4K original.
  - **Encoding:** H.264 High, CRF 18, slow preset, `tune film`.
  - **Landscape tiers:** 3840, 2560, 1920 (1080p-only sources) and 1280.
  - **Vertical tiers:** 1440, 1080 and 720.
  - **Posters:** 2560 px.
  - **Tier choice:** the player picks the smallest tier at least as wide as the slot's width × device pixel ratio, so 4K and retina screens get the 3840 file and phones get a lighter one.
  - **Credits:** licences and filming places are in `src/content/videos.json` and on `/sources/`. None was filmed at Manjeera; the place is shown only when the source states it.
- **Photos and calls:** linked from their original open-licence sources and credited where shown. Every photo carries a full `srcset`: iNaturalist medium/large/original (up to 2048 px), and Wikimedia Commons 960/1280/1920/3840 px plus the original, so heroes load the original file.
- **Maps:** OpenStreetMap (ODbL) via Overpass; Natural Earth land via `world-atlas`.
- **Sound:** a soft wetland ambience synthesised live with the Web Audio API (off by default).

## Content pipeline

```powershell
npm run content                             # re-resolve photo/call URLs and OpenStreetMap geometry
node scripts/build-content.mjs --offline    # reuse cached data
```

## Stack

Next.js 16 (static export) · React 19 · GSAP 3.15 + ScrollTrigger + `@gsap/react` · Lenis 1.3 · d3-geo + topojson. Fonts: Newsreader, Geist, Noto Serif Telugu.

## Motion and accessibility

- Smooth Lenis scrolling and a one-time hero entrance.
- Gentle fade-and-blur reveals, and media that unmasks as it enters.
- Crossfading film in the hero and chapters, and one scroll-scrubbed full-bleed film per page.
- Every control has press feedback (`scale(0.97)`).
- `prefers-reduced-motion` disables reveals and autoplay; videos then show a play button.
- Videos lazy-load near the viewport and pause offscreen.
- The atlas filters, comparison slider, food web, globe list and field glass all work from the keyboard.
