// Validates all 64 concept sites (plus engine-built category flagships) against the plan and engine rules.
// Usage: node scripts/validate-sites.mjs
import { build } from 'esbuild';
import { existsSync, readFileSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const bundle = path.join(root, 'scripts', '.validate.bundle.mjs');

await build({
  entryPoints: [path.join(root, 'scripts', 'validate-entry.ts')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: bundle,
  logLevel: 'silent',
});

let mod;
try {
  mod = await import(`${pathToFileURL(bundle).href}?t=${Date.now()}`);
} finally {
  try { unlinkSync(bundle); } catch { /* ignore */ }
}

const { ALL_SITES, FLAGSHIP_SITES = [], FONT_AXES, SHOWROOM_CATEGORIES } = mod;
const plan = JSON.parse(readFileSync(path.join(root, 'scripts', 'site-plan.json'), 'utf8'));

const errs = [];
const warns = [];
const E = (m) => errs.push(m);
const W = (m) => warns.push(m);

const ICONS = new Set('activity anchor award book briefcase calendar camera car check clock code coffee compass crown droplet eye feather flame gem gift globe grad heart home key layers leaf map music palette pen plane scissors shield smile sparkles star sun trending truck users utensils wrench zap'.split(' '));
const UPPER_HOUSES = new Set(['brut', 'cinema', 'tech', 'kinetic', 'deco']);
const CURSOR_HOUSES = new Set(['maison', 'noir', 'riviera', 'deco']);
const HERO_SPEC = {
  split: { imgs: [2, 2] },
  slider: { imgs: [3, 4] },
  type: { imgs: [3, 3] },
  collage: { imgs: [3, 3] },
  frame: { imgs: [1, 1] },
  arch: { imgs: [3, 3] },
  duo: { imgs: [2, 2] },
  poster: { imgs: [2, 2] },
  ticker: { imgs: [1, 1] },
  immersive: { imgs: [1, 1] },
};
const EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{2190}-\u{21FF}\u{FE0F}\u{200D}]/u;
const HEX_RE = /^#[0-9a-fA-F]{6}$/;

const lum = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255), ((n >> 8) & 255), (n & 255)]
    .map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    })
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
};
const count = (arr) => arr.reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {});
const uniq = (arr) => new Set(arr).size === arr.length;
const stringsOf = (v, out = []) => {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => stringsOf(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => stringsOf(x, out));
  return out;
};

// ── global counts ──────────────────────────────────────────────
if (ALL_SITES.length !== 64) E(`expected 64 sites, got ${ALL_SITES.length}`);
if (!uniq(ALL_SITES.map((s) => s.slug))) E('duplicate slugs across sites');
if (!uniq(ALL_SITES.map((s) => s.brand))) E('duplicate brands across sites');
if (!Array.isArray(FLAGSHIP_SITES) || FLAGSHIP_SITES.length < 1) E('expected at least 1 engine-built flagship');
if (!uniq([...ALL_SITES, ...FLAGSHIP_SITES].map((s) => s.slug))) E('duplicate slugs across concepts + flagships');
if (!uniq([...ALL_SITES, ...FLAGSHIP_SITES].map((s) => s.brand))) E('duplicate brands across concepts + flagships');
const catIds = SHOWROOM_CATEGORIES.map((c) => c.id);
if (catIds.length !== 16) E(`expected 16 categories, got ${catIds.length}`);
const siteCats = Object.keys(count(ALL_SITES.map((s) => s.category)));
for (const c of siteCats) if (!catIds.includes(c)) E(`unknown category "${c}"`);
for (const c of catIds) {
  const n = ALL_SITES.filter((s) => s.category === c).length;
  if (n !== 4) E(`category ${c}: expected 4 sites, got ${n}`);
}
for (const s of FLAGSHIP_SITES) {
  if (!catIds.includes(s.category)) E(`flagship ${s.slug}: unknown category "${s.category}"`);
}

const houseC = count(ALL_SITES.map((s) => s.house));
let sixHouses = 0;
for (const [h, n] of Object.entries(houseC)) {
  if (n !== 5 && n !== 6) E(`house ${h} used ${n}× (expected 5 or 6)`);
  if (n === 6) sixHouses++;
}
if (sixHouses !== 4) E(`expected exactly 4 houses at 6 uses, got ${sixHouses} (${JSON.stringify(houseC)})`);
const cartC = count(ALL_SITES.map((s) => s.cart?.style));
let elevenCarts = 0;
for (const [h, n] of Object.entries(cartC)) {
  if (n !== 10 && n !== 11) E(`cart style ${h} used ${n}× (expected 10 or 11)`);
  if (n === 11) elevenCarts++;
}
if (elevenCarts !== 4) E(`expected exactly 4 cart styles at 11 uses, got ${elevenCarts} (${JSON.stringify(cartC)})`);
const dispC = count(ALL_SITES.map((s) => s.display));
for (const [f, n] of Object.entries(dispC)) if (n > 1) E(`display font "${f}" used ${n}×`);
for (const s of FLAGSHIP_SITES) {
  if (dispC[s.display]) E(`flagship ${s.slug}: display font "${s.display}" overlaps a concept site`);
}
const heroC = count(ALL_SITES.map((s) => s.hero?.kind));
console.log('hero mix:', JSON.stringify(heroC));
console.log('theme mix:', JSON.stringify(count(ALL_SITES.map((s) => s.defaultTheme))));
console.log('house mix:', JSON.stringify(houseC));
console.log('cart mix:', JSON.stringify(cartC));

// ── plan cross-check ───────────────────────────────────────────
const planSlugs = new Set(plan.map((p) => p.slug));
for (const p of plan) {
  const s = ALL_SITES.find((x) => x.slug === p.slug);
  if (!s) {
    E(`missing site from plan: ${p.slug}`);
    continue;
  }
  const cmp = [
    ['category', s.category, p.category],
    ['variant', s.variant, p.variant],
    ['brand', s.brand, p.brand],
    ['house', s.house, p.house],
    ['hero.kind', s.hero?.kind, p.hero],
    ['cart.style', s.cart?.style, p.cartStyle],
    ['cart.label', s.cart?.label, p.cartLabel],
    ['display', s.display, p.display],
    ['body', s.body, p.body],
    ['defaultTheme', s.defaultTheme, p.defaultTheme],
    ['light.bg', s.light?.bg, p.light[0]],
    ['light.ink', s.light?.ink, p.light[1]],
    ['light.accent', s.light?.accent, p.light[2]],
    ['dark.bg', s.dark?.bg, p.dark[0]],
    ['dark.ink', s.dark?.ink, p.dark[1]],
    ['dark.accent', s.dark?.accent, p.dark[2]],
  ];
  for (const [k, a, b] of cmp) if (a !== b) E(`${p.slug}: ${k} = ${JSON.stringify(a)}, plan says ${JSON.stringify(b)}`);
}
for (const s of ALL_SITES) if (!planSlugs.has(s.slug)) E(`site not in plan: ${s.slug}`);

// ── per-site checks ────────────────────────────────────────────
const seenTaglines = new Map();
const seenLeads = new Map();
const seenHeroTitle = new Map();
const itemIds = new Map();
let totalSections = 0;
let totalItems = 0;
const kindUsage = {};
const layoutUsage = {};

const REVIEW_SITES = [...ALL_SITES, ...FLAGSHIP_SITES];
for (const s of REVIEW_SITES) {
  const tag = s.slug || '(no slug)';
  const isFlagship = s.variant === 5;
  if (!/^[a-z0-9-]+$/.test(s.slug)) E(`${tag}: slug not url-safe`);
  if (isFlagship ? !FLAGSHIP_SITES.includes(s) : ![1, 2, 3, 4].includes(s.variant)) E(`${tag}: bad variant ${s.variant}`);
  if (FLAGSHIP_SITES.includes(s) && !isFlagship) E(`${tag}: flagship must use variant 5`);
  if (!(s.body in FONT_AXES)) E(`${tag}: body font "${s.body}" not in FONT_AXES`);
  if (!(s.display in FONT_AXES)) E(`${tag}: display font "${s.display}" not in FONT_AXES`);
  if (s.body === s.display) E(`${tag}: body and display font are identical`);
  if (!['light', 'dark'].includes(s.defaultTheme)) E(`${tag}: bad defaultTheme`);

  // cursor / smooth policy
  if (s.cursor && !CURSOR_HOUSES.has(s.house)) E(`${tag}: cursor enabled on house ${s.house}`);
  if (s.smooth && !CURSOR_HOUSES.has(s.house)) E(`${tag}: smooth scroll enabled on house ${s.house}`);
  if (CURSOR_HOUSES.has(s.house) && (!s.cursor || !s.smooth)) W(`${tag}: house ${s.house} missing cursor/smooth`);
  if (Boolean(s.cursor) !== Boolean(s.smooth)) W(`${tag}: cursor/smooth flags differ`);

  // palettes
  for (const mode of ['light', 'dark']) {
    const p = s[mode];
    for (const k of ['bg', 'ink', 'accent']) {
      if (!HEX_RE.test(p?.[k] ?? '')) E(`${tag}: ${mode}.${k} invalid hex "${p?.[k]}"`);
    }
    const d = Math.abs(lum(p.bg) - lum(p.ink));
    if (d < 0.45) E(`${tag}: ${mode} bg/ink contrast too low (${d.toFixed(2)})`);
    const da = Math.abs(lum(p.accent) - lum(p.bg));
    if (da < 0.12) W(`${tag}: ${mode} accent barely differs from bg (${da.toFixed(2)})`);
    if (da < 0.05) E(`${tag}: ${mode} accent invisible on bg`);
    const dbtn = Math.abs(lum(p.accent) - lum(p.accentInk ?? '#ffffff'));
    if (dbtn < 0.25) W(`${tag}: ${mode} accent button text contrast low (${dbtn.toFixed(2)})`);
  }
  if (s.light.bg === s.dark.bg) E(`${tag}: light and dark backgrounds identical`);

  // copy basics
  if (!s.tagline || s.tagline.length < 15) E(`${tag}: tagline missing/too short`);
  if (s.tagline && s.tagline.length > 118) W(`${tag}: tagline long (${s.tagline.length})`);
  if (!s.about || s.about.length < 40) E(`${tag}: about missing/too short`);
  if (!Array.isArray(s.services) || s.services.length < 3) E(`${tag}: services should list 4+ items`);
  if (!s.footer?.blurb || !s.footer?.note) E(`${tag}: footer blurb/note missing`);
  if (s.cart?.note && !/demo/i.test(s.cart.note)) W(`${tag}: cart.note should say it is a demo`);
  if (!s.hero) { E(`${tag}: missing hero`); continue; }

  // hero
  const h = s.hero;
  const spec = HERO_SPEC[h.kind];
  if (!spec) E(`${tag}: unknown hero kind ${h.kind}`);
  else {
    const n = h.images?.length ?? 0;
    if (n < spec.imgs[0] || n > spec.imgs[1]) E(`${tag}: hero ${h.kind} needs ${spec.imgs.join('–')} images, got ${n}`);
  }
  if (!h.eyebrow) E(`${tag}: hero.eyebrow missing`);
  if (!Array.isArray(h.title) || h.title.length < 2 || h.title.length > 4) E(`${tag}: hero.title should be 2–4 lines`);
  if (h.kind === 'ticker' && h.title.some((t) => t.length > 26)) W(`${tag}: ticker hero tokens long`);
  if (!h.lead || h.lead.length < 40) E(`${tag}: hero.lead too short`);
  if (!h.caption) W(`${tag}: hero.caption missing`);
  if (!Array.isArray(h.ctas) || h.ctas.length < 2) E(`${tag}: hero needs 2 CTAs`);
  const wantStats = h.kind === 'poster' ? 4 : 3;
  if (!Array.isArray(h.stats) || h.stats.length < wantStats) E(`${tag}: hero ${h.kind} needs ${wantStats} stats`);
  if (h.kind === 'slider') {
    if (!Array.isArray(h.slides) || h.slides.length < 3) E(`${tag}: slider hero needs 3 slides`);
    (h.slides ?? []).forEach((sl, i) => {
      if (!sl.tag || !sl.title || !sl.text) E(`${tag}: slide ${i + 1} incomplete`);
    });
  }
  for (const line of h.title) {
    if ((line.match(/\*/g)?.length ?? 0) % 2 !== 0) E(`${tag}: unbalanced * in hero title "${line}"`);
    if ((line.match(/_/g)?.length ?? 0) % 2 !== 0) E(`${tag}: unbalanced _ in hero title "${line}"`);
  }
  const titleKey = h.title.join(' ').toLowerCase();
  if (seenHeroTitle.has(titleKey)) E(`${tag}: hero title same as ${seenHeroTitle.get(titleKey)}`);
  seenHeroTitle.set(titleKey, tag);
  const leadKey = h.lead.toLowerCase();
  if (seenLeads.has(leadKey)) E(`${tag}: hero lead duplicated with ${seenLeads.get(leadKey)}`);
  seenLeads.set(leadKey, tag);

  // taglines unique
  const tKey = (s.tagline ?? '').toLowerCase();
  if (seenTaglines.has(tKey)) E(`${tag}: tagline duplicated with ${seenTaglines.get(tKey)}`);
  seenTaglines.set(tKey, tag);

  // sections
  const secs = s.sections ?? [];
  totalSections += secs.length;
  if (secs.length < 6 || secs.length > 9) E(`${tag}: ${secs.length} sections (expected 6–8)`);
  const kinds = secs.map((x) => x.kind);
  const uk = new Set(kinds).size;
  if (uk < 5) E(`${tag}: only ${uk} distinct section kinds`);
  kinds.forEach((k) => (kindUsage[k] = (kindUsage[k] || 0) + 1));
  const navCount = secs.filter((x) => x.nav).length;
  if (navCount < 4 || navCount > 5) E(`${tag}: ${navCount} nav labels (expected 4–5)`);
  if (!kinds.includes('collection')) E(`${tag}: missing collection section`);
  if (!kinds.includes('cta') && !kinds.includes('contact')) E(`${tag}: needs a cta or contact section`);
  const nSec = secs.length;
  const checkHref = (href, where) => {
    if (!href || typeof href !== 'string') return E(`${tag}: empty href in ${where}`);
    if (href.startsWith('#s-')) {
      const n = parseInt(href.slice(3), 10);
      if (!(n >= 1 && n <= nSec)) E(`${tag}: anchor ${href} in ${where} out of range (1..${nSec})`);
    } else if (!/^https:\/\/wa\.me\//.test(href) && !href.startsWith('#') && !href.startsWith('/')) {
      E(`${tag}: suspicious href "${href}" in ${where}`);
    }
  };
  (h.ctas ?? []).forEach((c, i) => checkHref(c.href, `hero.ctas[${i}]`));
  if (s.navCta) checkHref(s.navCta.href, 'navCta');
  if (!s.navCta) W(`${tag}: no navCta`);

  secs.forEach((sec, i) => {
    const where = `s-${i + 1}:${sec.kind}`;
    if (sec.title) {
      if ((sec.title.match(/\*/g)?.length ?? 0) % 2 !== 0) E(`${tag}: unbalanced * in ${where} title`);
      if ((sec.title.match(/_/g)?.length ?? 0) % 2 !== 0) E(`${tag}: unbalanced _ in ${where} title`);
    }
    if (sec.cta) checkHref(sec.cta.href, `${where}.cta`);
    if (sec.layout) layoutUsage[`${sec.kind}:${sec.layout}`] = (layoutUsage[`${sec.kind}:${sec.layout}`] || 0) + 1;
    const need = (cond, msg) => { if (!cond) E(`${tag}: ${where} ${msg}`); };
    switch (sec.kind) {
      case 'marquee':
        need(Array.isArray(sec.words) && sec.words.length >= 4, 'needs 4+ words');
        break;
      case 'story':
        need(sec.title && sec.lead && sec.img, 'needs title, lead, img');
        need(['left', 'right', 'overlap', 'wide'].includes(sec.layout), `bad layout "${sec.layout}"`);
        break;
      case 'collection':
        need(Array.isArray(sec.items) && sec.items.length >= 4 && sec.items.length <= 6, 'needs 4–6 items');
        need(['grid', 'rail', 'list', 'mosaic', 'feature'].includes(sec.layout), `bad layout "${sec.layout}"`);
        (sec.items ?? []).forEach((it) => {
          totalItems++;
          if (!it.id || !it.name || !it.img) E(`${tag}: ${where} item missing id/name/img`);
          if (typeof it.price !== 'number' || it.price <= 0) E(`${tag}: ${where} item ${it.id} bad price ${it.price}`);
          if (it.id && itemIds.has(it.id)) E(`${tag}: duplicate item id ${it.id} (also ${itemIds.get(it.id)})`);
          if (it.id) itemIds.set(it.id, tag);
        });
        break;
      case 'showcase':
        need(Array.isArray(sec.rows) && sec.rows.length >= 2, 'needs 2+ rows');
        need(['rows', 'flip', 'stack'].includes(sec.layout), `bad layout "${sec.layout}"`);
        (sec.rows ?? []).forEach((r) => need(r.title && r.text && r.img, 'row missing title/text/img'));
        break;
      case 'features':
        need(Array.isArray(sec.features) && sec.features.length >= 3, 'needs 3+ features');
        need(['cards', 'pillars', 'bento', 'list'].includes(sec.layout), `bad layout "${sec.layout}"`);
        (sec.features ?? []).forEach((f) => {
          if (!f.title || !f.text) E(`${tag}: ${where} feature missing text`);
          if (f.icon && !ICONS.has(f.icon)) E(`${tag}: ${where} unknown icon "${f.icon}"`);
        });
        break;
      case 'stats':
        need(Array.isArray(sec.stats) && sec.stats.length >= 3, 'needs 3+ stats');
        break;
      case 'gallery':
        need(Array.isArray(sec.imgs) && sec.imgs.length >= 3, 'needs 3+ images');
        need(['masonry', 'grid2', 'strip', 'polaroid'].includes(sec.layout), `bad layout "${sec.layout}"`);
        break;
      case 'testimonials':
        need(Array.isArray(sec.quotes) && sec.quotes.length >= 1, 'needs quotes');
        need(['cards', 'single', 'editorial'].includes(sec.layout), `bad layout "${sec.layout}"`);
        (sec.quotes ?? []).forEach((q) => need(q.quote && q.name && q.role, 'quote missing fields'));
        break;
      case 'process':
        need(Array.isArray(sec.steps) && sec.steps.length >= 3, 'needs 3+ steps');
        need(['flow', 'timeline', 'cards'].includes(sec.layout), `bad layout "${sec.layout}"`);
        (sec.steps ?? []).forEach((st) => need(st.title && st.text, 'step missing fields'));
        break;
      case 'faq':
        need(Array.isArray(sec.faqs) && sec.faqs.length >= 3, 'needs 3+ faqs');
        need(['list', 'split', 'cards'].includes(sec.layout), `bad layout "${sec.layout}"`);
        (sec.faqs ?? []).forEach((f) => need(f.q && f.a, 'faq missing fields'));
        break;
      case 'cta':
        need(sec.title && sec.lead && sec.cta, 'needs title, lead, cta');
        need(['full', undefined].includes(sec.layout), `bad layout "${sec.layout}"`);
        break;
      case 'contact':
        need(sec.title && sec.lead && Array.isArray(sec.bullets) && sec.bullets.length >= 2, 'needs title, lead, 2 bullets');
        break;
      default:
        E(`${tag}: unknown section kind "${sec.kind}"`);
    }
  });

  // images exist
  const urls = new Set();
  const collect = (u) => { if (typeof u === 'string' && u.startsWith('/')) urls.add(u); };
  h.images?.forEach(collect);
  secs.forEach((sec) => {
    collect(sec.img);
    sec.imgs?.forEach(collect);
    sec.items?.forEach((it) => collect(it.img));
    sec.rows?.forEach((r) => collect(r.img));
  });
  for (const u of urls) {
    if (!existsSync(path.join(root, 'public', u))) E(`${tag}: missing image public${u}`);
  }
  const distinctImgs = new Set([...(h.images ?? []), ...secs.flatMap((x) => [...(x.imgs ?? []), ...(x.items ?? []).map((i) => i.img), ...(x.rows ?? []).map((r) => r.img)])].filter(Boolean));
  if (distinctImgs.size < 4) W(`${tag}: only ${distinctImgs.size} distinct images used`);

  // emoji / banned glyphs
  const allStrings = stringsOf(s);
  for (const str of allStrings) {
    if (EMOJI_RE.test(str)) E(`${tag}: emoji/arrow glyph found in "${str.slice(0, 70)}"`);
  }
  // rich-text markers outside title fields (warn)
  const plainFields = [s.tagline, s.about, s.hero.eyebrow, s.hero.lead, s.hero.caption, s.cart.note, s.footer.blurb, s.footer.note]
    .concat(secs.flatMap((x) => [x.eyebrow, x.lead, x.note].filter(Boolean)));
  for (const f of plainFields) if (/[*_]/.test(f)) W(`${tag}: markup char in plain field "${f.slice(0, 50)}"`);
}

console.log('sections total:', totalSections, 'avg:', (totalSections / ALL_SITES.length).toFixed(1));
console.log('collection items total:', totalItems);
console.log('section kinds:', JSON.stringify(kindUsage));

if (warns.length) {
  console.log(`\nWARNINGS (${warns.length}):`);
  for (const w of warns.slice(0, 60)) console.log('  ~', w);
  if (warns.length > 60) console.log(`  …and ${warns.length - 60} more`);
}
if (errs.length) {
  console.error(`\nERRORS (${errs.length}):`);
  for (const e of errs) console.error('  x', e);
  process.exit(1);
}
console.log(`\nALL CHECKS PASSED — ${ALL_SITES.length} concept sites across ${catIds.length} categories (+${FLAGSHIP_SITES.length} engine-built flagship: ${FLAGSHIP_SITES.map((s) => s.slug).join(', ')}).`);
