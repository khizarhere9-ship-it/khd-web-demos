# KH Digital — Concept Site Data Authoring Brief

Read this whole file before writing any code. You are authoring data files for a config-driven website engine.
The engine renders everything; your job is to write 4 rich `SiteConfig` objects per category in `src/sites/data/<category>.ts`.

## Files to read first (in this order)

1. `src/sites/types.ts` — the exact TypeScript shape of `SiteConfig`, `HeroConfig`, `SectionConfig`.
2. `src/sites/data/helpers.ts` — `P`, `img`, `wa`, `enquire`.
3. `src/sites/data/clothing.ts` — the **reference exemplar** (4 complete sites). Match this structure and depth.
4. `scripts/site-plan.json` — filter by your `category`. It is the single source of truth for:
   `slug`, `category`, `variant`, `brand`, `house`, `hero`, `cartStyle`, `cartLabel`, `display`, `body`, `defaultTheme`, `light`, `dark`, `hint`.
5. `src/sites/icons.ts` — valid `icon` keys for features.

## Hard rules (non-negotiable)

- One file per category: `src/sites/data/<category>.ts`, exporting `<CATEGORY>_SITES` (e.g. `JEWELLERY_SITES`, `REAL_ESTATE_SITES`). Type: `SiteConfig[]`. Import types with `import type { SiteConfig } from '../types';`.
- For each of your 4 sites, copy from the plan **exactly**: `slug`, `category`, `variant`, `brand`, `house`, `defaultTheme`, `display`, `body`, `cart.style = cartStyle`, `cart.label = cartLabel`, `hero.kind = hero`, and palettes:
  `light: P(plan.light[0], plan.light[1], plan.light[2] [, plan.light[3]])`, `dark: P(plan.dark[0], plan.dark[1], plan.dark[2] [, plan.dark[3]])`.
- Add `cursor: true, smooth: true` **only** when `house` is one of `maison`, `noir`, `riviera`, `deco` (these are the "royal slow cursor" sites). Never on other houses.
- Images: use ONLY the files listed in the category pool below, always through the helper: `const I = (n: string) => img('<category>', n);` then `I('hero')`. Never write `/assets/...` strings directly. Reuse images across sections freely, but each site should use 8+ distinct images where the pool allows (perfume pool has only 5).
- Hero image counts by `hero.kind` (required):
  - `split`: 2 images · `slider`: 3–4 images **and** `slides: [{tag,title,text}]` × 3 · `type`: 3 images · `collage`: 3 images · `frame`: 1 image · `arch`: 3 images `[main, left, right]` · `duo`: 2 images · `poster`: 2 images + `stats` with 4 entries · `ticker`: 1 image, `title` = 2–4 short tokens (it scrolls as a ticker), `stats` 3 · `immersive`: 1 image, `stats` 3.
  - Every hero: `eyebrow`, `title` (2–4 short lines), `lead` (1–2 sentences), `caption`, `ctas` (2 buttons: primary → `#s-N` or `wa(...)`; secondary → anchor), `stats` (3 entries, except poster 4).
  - `wa('Assalam o Alaikum <Brand>, ...')` produces a WhatsApp link. Primary CTAs may use it.
- Sections: **6–8 sections per site**, at least **5 different kinds** from the 12 kinds (`marquee, story, collection, showcase, features, stats, gallery, testimonials, process, faq, cta, contact`). Vary layout strings across the 4 sites so no two sites share the same section recipe.
  - Every site includes a `collection` (4–6 items: `{ id: '<prefix>-01', name, meta, price: <number PKR>, img, tag? }`). For non-retail businesses the items are services / packages / rooms / procedures / vehicles / courses / tours with realistic PKR prices, so the cart works. Cart ids must be unique (prefix = brand initials).
  - Include `contact` or `cta` near the end (often both not needed; vary between sites). `contact` uses `bullets: ['<address>, <city>', '<Days · hours>']` (first = address, second = hours); its `note` becomes the textarea placeholder.
  - **Internal anchors:** a section at 0-based array index `i` gets element id `s-${i+1}`. Any `href: '#s-N'` (in `ctas`, section `cta`, `navCta`) MUST point at an existing section index. Count carefully! WhatsApp links never break.
  - `nav`: put `nav: 'Label'` on **4–5 sections max** (short 1–2 word labels like `Collection`, `Atelier`, `Visit`, `FAQ`). The header shows the first 5. Do not put `nav` on the hero.
  - `title` / `lead` / etc. support inline markup in **titles and section titles only**: `*word*` → italic accent, `_word_` → outline stroke. Use it tastefully (1–2 per site per title, never unbalanced `*`/`_`). Hero `title` and `slides[].title` are rendered as rich text too.
- **No emojis anywhere.** Icons come from the `icon` key list. Avoid characters like `★`, `→`, `✓`, `✳`; use plain punctuation, `·`, `—`, `–`, `’`, `“ ”`.
- Copy quality: premium, confident, specific, locally grounded (Karachi/Lahore/Islamabad, PKR, local culture) and **unique for every site** — no lorem ipsum, no repeated taglines between sites. Each site: `tagline` (one line, ≤ 110 chars), `about` (1–2 sentences for the selection card), `services` (4–5 short items), `navCta` ({label, href}), `footer.blurb` (one sentence), `footer.note` (e.g. `'Fictional concept ... — demo content, prices in PKR.'`).
- `cart.note`: one sentence reminding it is a demo checkout that opens WhatsApp. Keep label exactly as plan.
- Strings: use single-quoted TS strings; write apostrophes inside copy as `’` (typographic) so nothing breaks. No backticks needed. Rich-text `*`/`_` markers only where intended.
- File size: write in **two batches** (sites 1–2, then use `edit` to append sites 3–4 before the closing `];`) so no single tool call exceeds ~9k characters.
- Do not modify any file other than your assigned category file(s).

## Section config cheat-sheet (fields the engine actually reads)

- `marquee`: `{ kind:'marquee', words: ['Word 1','Word 2',... 4–6 short items], layout: 'fast' | 'slow' | 'tilt' | undefined }` (no title).
- `story`: `{ kind:'story', eyebrow, title, lead, img, layout: 'left'|'right'|'overlap'|'wide', bullets?: [3 strings], cta?: {label,href}, note?: 'Big figure | small caption' }`.
- `collection`: `{ kind:'collection', eyebrow, title, lead?, layout: 'grid'|'rail'|'list'|'mosaic'|'feature', items: [4–6], note?, cta? }`.
- `showcase`: `{ kind:'showcase', eyebrow, title, lead?, layout: 'rows'|'flip'|'stack', rows: [{title, text, img, tag?}] × 2–3, cta?, note? }`.
- `features`: `{ kind:'features', eyebrow, title, layout: 'cards'|'pillars'|'bento'|'list', features: [{icon, title, text}] × 3–4 }` (icons: activity, anchor, award, book, briefcase, calendar, camera, car, check, clock, code, coffee, compass, crown, droplet, eye, feather, flame, gem, gift, globe, grad, heart, home, key, layers, leaf, map, music, palette, pen, plane, scissors, shield, smile, sparkles, star, sun, trending, truck, users, utensils, wrench, zap).
- `stats`: `{ kind:'stats', eyebrow?, title?, stats: [{v,l}] × 3–4, layout?: 'plain' }` (omit layout = dark band).
- `gallery`: `{ kind:'gallery', eyebrow, title, layout: 'masonry'|'grid2'|'strip'|'polaroid', imgs: [4–6 images], note? }`.
- `testimonials`: `{ kind:'testimonials', eyebrow, title, layout: 'cards'|'single'|'editorial', quotes: [{quote, name, role}] }` (cards × 3, editorial × 4, single × 1).
- `process`: `{ kind:'process', eyebrow, title, lead?, layout: 'flow'|'timeline'|'cards', steps: [{title, text}] × 3–4, note?, cta? }`.
- `faq`: `{ kind:'faq', eyebrow, title, lead?, layout: 'list'|'split'|'cards', faqs: [{q, a}] × 4–5 }`.
- `cta`: `{ kind:'cta', eyebrow, title, lead, cta: {label, href: wa(...)}, note?, align?: 'center', layout?: 'full' }`.
- `contact`: `{ kind:'contact', eyebrow, title, lead, bullets: ['<address>', '<hours>'], note? }`.

## Image pools per category (use only these names; all `.jpg`)

- **restaurant** → `img('restaurant', 'X')` maps to `/assets/food/X.jpg`: `combo-feast, creamy-pasta, fried-chicken, hero-burger, lava-dessert, loaded-fries, pizza-inferno`. Prefix `g:` maps to `/assets/gallery/NAME.jpg`: `g:combo-spread, g:crispy-stack, g:hero-flame`.
- **jewellery**: `blue-earrings, bracelet, chain, diamond-bracelet, emerald, gold-ring, hand, heart, hero, layered, model, pearls, pendant, pink-ring, ring, rose-bracelet, tennis`.
- **salon**: `barber, brick, facial, fade, glam, hero, makeup, massage, mirrors, nails, studio, styling`.
- **perfume** (ONLY 5 — reuse them, no gallery > 5): `amber, collection, gift, hero, oud`.
- **gym**: `bands, barbell, class, core, deadlift, dumbbells, floor, focus, gear, hero, press, row, sled, supplements, turf, weights`.
- **real-estate**: `cabin, courtyard, facade, farmhouse, hero, house, interior, living, lounge, modern-pool, modern, pool, villa, white-villa`.
- **architecture**: `bedroom-warm, bedroom, curves, facade, gallery, hero, house, living, lounge, pavilion, salon, skyline, studio, towers, white-living`.
- **clinic**: `care, consult, dental, doctor-phone, doctor, hands, hero, masked, reception, stetho-bw, stethoscope, team, ward`.
- **education**: `apple, books, campus, classroom, collab, grad, hall, hero, library, reading, sign, study`.
- **hotel**: `deck, dining, hero, hotel-pool, lagoon, overwater, palms-pool, palms, pool-night, resort, room, suite, sunset, terrace, villa`.
- **travel**: `balloons, boat, clouds, flatlay, hero, hiker, hut, istanbul, lake, mist, road, santorini, taj, thailand, tokyo`.
- **automobile**: `blue-sedan, coupe, dark-roadster, front, grey-coupe, hero, mini, red-super, road, sedan, sport-blue, suv, white-sportback, white-super, yellow-coupe, yellow-super`.
- **events**: `balloons, ballroom, chairs, confetti, decor, gala, hands, hero, long-table, rings-roses, rings, summit, table, tent, vow`.
- **agency**: `code, collab, dashboard, desk, glass, hero, laptop-bw, laptop, office, pair, sticky, talk, team, workshop`.

## Class-name hints (what each house will do visually — important for font/copy fit)

- `maison` (couture editorial, serif, lots of whitespace), `noir` (dark cinematic, grayscale images, thin accent lines), `brut` (neo-brutalist blocks, uppercase display, hard shadows), `lumen` (rounded glass cards, soft aurora gradients), `swiss` (strict grid, rules, numbered precision), `cinema` (widescreen, blurred reveals, uppercase display), `zine` (stickers, tilted cards, thick ink outlines), `tech` (HUD grid, mono labels, glow, uppercase display), `riviera` (arches on hero/story images, pill buttons, warm), `kinetic` (slanted, stadium scale, italic/uppercase display), `deco` (symmetry, gilded double frames, uppercase display, wide tracking), `botanic` (organic blob/arch crops, calm, pill tags).
- Houses `brut, cinema, tech, kinetic, deco` uppercase the display font automatically, so write titles that look good in caps. `deco` centers its eyebrows.

## Verification

After writing, run from the repo root:
`npx.cmd tsc --noEmit 2>&1 | Select-String "src/sites/data/<yourfile>"`
Fix every error in your files (other missing files may report errors — ignore those). Then confirm with `git`-less reasoning: 4 sites, exact plan fields, anchor ids valid, no emojis, every image name exists in the pool above.
