import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Droplets,
  Gift,
  Mail,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { SiteFooter, SiteHeader, Marquee } from '../../shared/industry/IndustryKit';
import { createStoreCart, formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const usePerfumeCart = createStoreCart('cart:perfume');

/* -------------------------------------------------------------------------- */
/*  Fragrance library (sample data)                                           */
/* -------------------------------------------------------------------------- */

const FRAGRANCES = [
  { id: 'pf-01', slug: 'noir-oud-reserve', name: 'Noir Oud Reserve', cat: 'Unisex', fam: 'Woody', price: 18500, top: 'Saffron, Bergamot', heart: 'Damask Rose, Incense', base: 'Smoked Oud, Amber' },
  { id: 'pf-02', slug: 'velvet-iris', name: 'Velvet Iris', cat: 'Women', fam: 'Floral', price: 14200, top: 'Pink Pepper, Pear', heart: 'Orris Butter, Jasmine', base: 'White Musk, Cedar' },
  { id: 'pf-03', slug: 'cedar-ember', name: 'Cedar Ember', cat: 'Men', fam: 'Woody', price: 15800, top: 'Black Pepper, Cardamom', heart: 'Atlas Cedar, Vetiver', base: 'Leather, Labdanum' },
  { id: 'pf-04', slug: 'ivory-neroli', name: 'Ivory Neroli', cat: 'Unisex', fam: 'Citrus', price: 12900, top: 'Bitter Orange, Neroli', heart: 'Orange Blossom, Tea', base: 'Ambrette, Soft Musk' },
  { id: 'pf-05', slug: 'saffron-suede', name: 'Saffron Suede', cat: 'Men', fam: 'Amber', price: 17400, top: 'Saffron, Nutmeg', heart: 'Suede Accord, Sage', base: 'Benzoin, Sandalwood' },
  { id: 'pf-06', slug: 'amber-rose-absolue', name: 'Amber Rose Absolue', cat: 'Women', fam: 'Amber', price: 16800, top: 'Mandarin, Clove', heart: 'Turkish Rose, Patchouli', base: 'Vanilla Bean, Amber' },
  { id: 'pf-07', slug: 'bergamot-linen', name: 'Bergamot Linen', cat: 'Unisex', fam: 'Citrus', price: 11200, top: 'Calabrian Bergamot, Lemon', heart: 'Aldehydes, Lavender', base: 'Oakmoss, Musk' },
  { id: 'pf-08', slug: 'smoked-fig', name: 'Smoked Fig', cat: 'Unisex', fam: 'Woody', price: 14900, top: 'Fig Leaf, Green Tea', heart: 'Roasted Fig, Iris', base: 'Tonka, Guaiac Wood' },
  { id: 'pf-09', slug: 'midnight-jasmine', name: 'Midnight Jasmine', cat: 'Women', fam: 'Floral', price: 15400, top: 'Ylang-Ylang, Neroli', heart: 'Sambac Jasmine, Tuberose', base: 'Sandalwood, Cashmeran' },
  { id: 'pf-10', slug: 'vetiver-noir', name: 'Vetiver Noir', cat: 'Men', fam: 'Woody', price: 13800, top: 'Grapefruit, Juniper', heart: 'Haitian Vetiver, Cypress', base: 'Oakmoss, Incense' },
  { id: 'pf-11', slug: 'cardamom-gold', name: 'Cardamom Gold', cat: 'Unisex', fam: 'Amber', price: 16200, top: 'Green Cardamom, Ginger', heart: 'Cashmere Wood, Coffee', base: 'Labdanum, Vanilla' },
  { id: 'pf-12', slug: 'white-tea-mist', name: 'White Tea Mist', cat: 'Women', fam: 'Citrus', price: 11800, top: 'White Tea, Mandarin', heart: 'Peony, Magnolia', base: 'White Cedar, Musk' },
  { id: 'pf-13', slug: 'obsidian-musk', name: 'Obsidian Musk', cat: 'Men', fam: 'Amber', price: 14600, top: 'Elemi, Pepper', heart: 'Smoked Musk, Violet', base: 'Ambergris Note, Ebony' },
  { id: 'pf-14', slug: 'peony-silk', name: 'Peony Silk', cat: 'Women', fam: 'Floral', price: 12400, top: 'Lychee, Bergamot', heart: 'Pink Peony, Rose Water', base: 'Cedar, Soft Amber' },
  { id: 'pf-15', slug: 'sandalwood-vault', name: 'Sandalwood Vault', cat: 'Unisex', fam: 'Woody', price: 19200, top: 'Cinnamon Bark, Coriander', heart: 'Mysore-Style Accord', base: 'Amyris, Creamy Musk' },
  { id: 'pf-16', slug: 'citron-oud', name: 'Citron Oud', cat: 'Men', fam: 'Citrus', price: 17900, top: 'Citron, Petitgrain', heart: 'Geranium, Olibanum', base: 'Dry Oud, Vetiver' },
];

const GIFT_SETS = [
  { name: 'The Discovery Trio', price: 11500, detail: '3 x 15ml travel sprays — Woody, Amber, Floral.' },
  { name: 'Nocturne Duo Box', price: 29500, detail: 'Noir Oud Reserve 100ml + Amber Rose 50ml.' },
  { name: 'Gentlemen Reserve Set', price: 27000, detail: 'Cedar Ember 100ml + Vetiver Noir 50ml.' },
  { name: 'Signature Atelier Coffret', price: 38000, detail: 'Four 30ml extraits presented in matte obsidian box.' },
];

const FAMILIES = ['All', 'Woody', 'Floral', 'Amber', 'Citrus'] as const;
type Family = (typeof FAMILIES)[number];

const FAMILY_META: Record<Exclude<Family, 'All'>, { roman: string; lead: string; desc: string; notes: string }> = {
  Woody: {
    roman: 'I',
    lead: 'Oud, cedar, sandalwood',
    desc: 'Shadowed, resinous and grounded — timbers warmed by smoke and spice.',
    notes: 'Oud · Cedar · Vetiver · Sandalwood',
  },
  Floral: {
    roman: 'II',
    lead: 'Iris, jasmine, Turkish rose',
    desc: 'Soft petals held in balance, never sweet, always composed.',
    notes: 'Orris · Sambac · Peony · Rose',
  },
  Amber: {
    roman: 'III',
    lead: 'Labdanum, vanilla, benzoin',
    desc: 'A golden trail that lingers close to the skin as evening settles.',
    notes: 'Amber · Suede · Cardamom · Tonka',
  },
  Citrus: {
    roman: 'IV',
    lead: 'Bergamot, neroli, white tea',
    desc: 'Clear morning light — luminous, crisp and quietly modern.',
    notes: 'Neroli · Bergamot · Citron · Tea',
  },
};

const VOLUMES = ['30ml', '50ml', '100ml'] as const;
type Volume = (typeof VOLUMES)[number];

const volPrice = (base: number, vol: Volume) =>
  vol === '30ml' ? Math.round(base * 0.72) : vol === '100ml' ? Math.round(base * 1.45) : base;

const SAMPLE_SHIPPING = 350;
const COMPLIMENTARY_AT = 25000;

/* -------------------------------------------------------------------------- */
/*  CSS parfum bottle art (no branded imagery)                                */
/* -------------------------------------------------------------------------- */

const BOTTLE_TONES: Record<string, { glassA: string; glassB: string; liquidA: string; liquidB: string; capA: string; capB: string }> = {
  Woody: { glassA: '#3A2B22', glassB: '#150F0C', liquidA: '#8A5229', liquidB: '#3A1E10', capA: '#E7C994', capB: '#9C7A3C' },
  Floral: { glassA: '#E7CDD1', glassB: '#B98B95', liquidA: '#F3BCC5', liquidB: '#C46C7D', capA: '#EEDDBE', capB: '#A98C5B' },
  Amber: { glassA: '#5E2C1D', glassB: '#28110B', liquidA: '#DF9140', liquidB: '#8C3E14', capA: '#F2D9AA', capB: '#B08A47' },
  Citrus: { glassA: '#E5E2BC', glassB: '#B3B07A', liquidA: '#F1E37E', liquidB: '#C2AE3C', capA: '#F0E7D2', capB: '#A89B72' },
};

function FragranceBottle({ fam, name, className = '' }: { fam: string; name: string; className?: string }) {
  const t = BOTTLE_TONES[fam] ?? BOTTLE_TONES.Woody;
  return (
    <div className={`flex flex-col items-center ${className}`} aria-hidden="true">
      <span
        className="block h-[13%] w-[32%] rounded-[2px] shadow-[inset_0_2px_3px_rgba(255,255,255,0.35),0_4px_10px_rgba(0,0,0,0.3)]"
        style={{ background: `linear-gradient(135deg, ${t.capA}, ${t.capB})` }}
      />
      <span className="block h-[5%] w-[14%]" style={{ background: `linear-gradient(90deg, ${t.capB}, ${t.capA}, ${t.capB})` }} />
      <span
        className="relative block h-[82%] w-full overflow-hidden rounded-[6px] border border-white/25 shadow-[0_28px_50px_-24px_rgba(0,0,0,0.55)]"
        style={{ background: `linear-gradient(150deg, ${t.glassA}, ${t.glassB})` }}
      >
        <span
          className="absolute inset-x-[7%] bottom-[5%] top-[16%] rounded-[3px] opacity-90"
          style={{ background: `linear-gradient(180deg, ${t.liquidA}, ${t.liquidB})` }}
        />
        <span className="absolute inset-y-0 left-[9%] w-[7%] bg-white/25 blur-[1px]" />
        <span className="absolute right-[8%] top-[18%] h-[46%] w-[4%] rounded-full bg-white/20 blur-[1px]" />
        <span className="absolute inset-x-[15%] bottom-[16%] top-[35%] flex flex-col items-center justify-center border border-black/20 bg-[#F6EFE3]/95 px-1.5 py-1 text-center text-[#1B1512] shadow-[0_2px_6px_rgba(0,0,0,0.25)]">
          <span className="text-[6px] font-bold uppercase tracking-[0.3em] opacity-60">Velora</span>
          <span
            className="mt-0.5 line-clamp-2 text-[10px] italic leading-[1.05]"
            style={{ fontFamily: 'var(--ik-display)' }}
          >
            {name}
          </span>
          <span className="mt-1 text-[5px] font-semibold uppercase tracking-[0.22em] opacity-55">Extrait · Demo</span>
        </span>
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Chrome                                                                    */
/* -------------------------------------------------------------------------- */

const NAV = [
  { label: 'The Library', to: '/perfume/shop' },
  { label: 'Collections', to: '/perfume/collections' },
  { label: 'Gift Coffrets', to: '/perfume/gifts' },
];
const SECONDARY = [
  { label: 'About', to: '/perfume/about' },
  { label: 'Contact', to: '/perfume/contact' },
];

function PerfumeHeader() {
  const count = usePerfumeCart((s) => s.items.reduce((a, b) => a + b.quantity, 0));
  return (
    <SiteHeader
      brandName="Velora Parfums"
      categoryName="Perfume & Cosmetics"
      mark="perfume"
      homePath="/perfume"
      nav={NAV}
      secondaryNav={SECONDARY}
      announcement="Haute Parfumerie · Fictional Maison · 16 Composed Fragrances · 4 Gift Coffrets"
      cartPath="/perfume/cart"
      cartCount={count}
      cta={{ label: 'Explore Scents', to: '/perfume/shop' }}
      wordmarkClass="text-[21px] sm:text-[24px] tracking-[0.28em] font-medium"
    />
  );
}

function PerfumeFooter() {
  return (
    <SiteFooter
      brandName="Velora Parfums"
      categoryName="Perfume & Cosmetics"
      mark="perfume"
      tagline="A fictional haute parfumerie composed around shadowed woods, soft florals and golden ambers — presented as an interactive perfume boutique demonstration."
      nav={[
        { label: 'Home', to: '/perfume' },
        { label: 'The Scent Library (16)', to: '/perfume/shop' },
        { label: 'Olfactory Families', to: '/perfume/collections' },
        { label: 'Gift Coffrets', to: '/perfume/gifts' },
        { label: 'Fragrance Bag', to: '/perfume/cart' },
      ]}
      secondaryNav={[
        { label: 'About the House', to: '/perfume/about' },
        { label: 'Concierge & Contact', to: '/perfume/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Fictional perfume boutique demonstration inside KH Digital Showroom. All fragrances, notes, volumes and PKR prices are sample data. No branded fragrance imagery is used."
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Shared pieces                                                             */
/* -------------------------------------------------------------------------- */

function SectionTitle({
  eyebrow,
  title,
  link,
  linkLabel,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  link?: string;
  linkLabel?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-5 ${center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'}`}>
      <div>
        <p className={`ik-eyebrow ${center ? 'justify-center' : ''} ${light ? '!text-[var(--ik-accent-2)]' : ''}`}>{eyebrow}</p>
        <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.02] sm:text-5xl lg:text-[3.5rem]">{title}</h2>
      </div>
      {link && linkLabel && (
        <Link to={link} className={`ik-link shrink-0 ${light ? '!border-white/30 !text-[var(--ik-band-ink)]' : ''}`}>
          {linkLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function FragranceCard({ f, index }: { f: (typeof FRAGRANCES)[number]; index: number }) {
  return (
    <Link
      to={`/perfume/product/${f.slug}`}
      className="group flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors duration-300 hover:border-[var(--ik-accent)]"
    >
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[var(--ik-surface-2)] p-6">
        <span className="absolute left-4 top-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--ik-muted)]">
          No. {String(index + 1).padStart(2, '0')}
        </span>
        <span className="ik-tag absolute right-4 top-4">{f.fam}</span>
        <FragranceBottle
          fam={f.fam}
          name={f.name}
          className="h-[88%] w-[46%] min-w-[88px] max-w-[150px] transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">
            {f.cat} · Extrait (Demo)
          </p>
          <h3 className="ik-display mt-2 text-[1.6rem] leading-none">{f.name}</h3>
          <p className="mt-2 text-xs leading-relaxed ik-muted">{f.top}</p>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--ik-line)] pt-3.5">
          <span className="text-[13px] font-semibold tabular-nums">
            {formatPKR(f.price)} <span className="text-[10px] font-medium uppercase tracking-[0.14em] ik-muted">/ 50ml</span>
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ik-line)] transition-all group-hover:border-[var(--ik-accent)] group-hover:bg-[var(--ik-accent)] group-hover:text-[var(--ik-accent-ink)]">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function FamilyChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={`ik-chip ${active ? 'ik-chip-active' : ''}`}>
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function PerfumeHome() {
  const featured = [FRAGRANCES[0], FRAGRANCES[1], FRAGRANCES[5], FRAGRANCES[10]];

  return (
    <div>
      {/* ── Noir hero ── */}
      <section className="relative overflow-hidden bg-[var(--ik-band)] text-[var(--ik-band-ink)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, var(--ik-accent-2) 0, transparent 42%), radial-gradient(circle at 12% 88%, var(--ik-accent-2) 0, transparent 38%)',
          }}
          aria-hidden="true"
        />
        <div className="ik-wrap relative grid items-center gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-24">
          <div className="ik-rise lg:col-span-7">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Haute Parfumerie · Fictional Maison
            </p>
            <h1 className="ik-display mt-6 text-[3.4rem] leading-[0.9] sm:text-[5.2rem] lg:text-[6.4rem]">
              Notes written in
              <br />
              <span className="italic text-[var(--ik-accent-2)]">shadow</span> &amp; gold.
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed opacity-70">
              Sixteen fictional extraits composed across four olfactory families. Open any flacon to explore its
              Top, Heart and Base notes — then choose 30ml, 50ml or 100ml for the demo bag.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/perfume/shop" className="ik-btn ik-btn-lg">
                Explore 16 Scents
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/perfume/gifts" className="ik-btn ik-btn-lg ik-btn-outline !border-white/25 !text-[var(--ik-band-ink)]">
                <Gift className="h-4 w-4" aria-hidden="true" />
                Gift Coffrets
              </Link>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6">
              {[
                ['16', 'Composed extraits'],
                ['04', 'Olfactory families'],
                ['03', 'Volumes · 30/50/100'],
              ].map(([num, label]) => (
                <div key={label}>
                  <dt className="ik-display text-[34px] leading-none text-[var(--ik-accent-2)]">{num}</dt>
                  <dd className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] opacity-55">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Hero flacon stage */}
          <div className="ik-rise ik-rise-2 lg:col-span-5">
            <div className="relative mx-auto max-w-[380px]">
              <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[6px] border border-white/15 bg-[radial-gradient(circle_at_50%_30%,rgba(226,177,133,0.22),transparent_62%)] px-8 pb-8 pt-12">
                <div className="mx-auto flex h-[330px] w-full items-center justify-center sm:h-[380px]">
                  <FragranceBottle fam="Woody" name="Noir Oud Reserve" className="h-full w-[52%] min-w-[130px] max-w-[180px]" />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-4 text-[10px] font-bold uppercase tracking-[0.2em]">
                  <span className="text-[var(--ik-accent-2)]">No. 01 · Signature</span>
                  <span className="opacity-55">50ml · Demo</span>
                </div>
              </div>
              <div className="absolute -left-4 top-10 hidden -rotate-90 text-[9px] font-bold uppercase tracking-[0.34em] opacity-45 xl:block">
                Velora Parfums — Maison Demo
              </div>
              <span className="absolute -right-2 bottom-16 hidden rotate-90 text-[9px] font-bold uppercase tracking-[0.34em] opacity-45 xl:block">
                Saffron · Rose · Smoked Oud
              </span>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={['Smoked Oud', 'Damask Rose', 'Orris Butter', 'Calabrian Bergamot', 'Saffron', 'Haitian Vetiver', 'White Amber']} />

      {/* ── Signature library ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="The boutique selection"
            title={
              <>
                Four flacons, <span className="italic text-[var(--ik-accent-text)]">one signature.</span>
              </>
            }
            link="/perfume/shop"
            linkLabel="View all 16 scents"
          />
          <div className="mt-11 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {featured.map((f) => (
              <FragranceCard key={f.id} f={f} index={FRAGRANCES.indexOf(f)} />
            ))}
          </div>
        </div>
      </section>

      {/* ── The note pyramid ── */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface)] py-16 md:py-24">
        <div className="ik-wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden border border-[var(--ik-line)]">
                <img
                  src="/assets/industries/perfume/collection.jpg"
                  alt="Unbranded vintage glass fragrance bottles arranged on a vanity"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-4 hidden max-w-[210px] border border-[var(--ik-line)] bg-[var(--ik-bg)] p-5 sm:block">
                <p className="ik-display text-[2rem] leading-none text-[var(--ik-accent-text)]">24h+</p>
                <p className="mt-1.5 text-[11px] leading-relaxed ik-muted">
                  Sample wear time quoted on demo compositions only.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">How a flacon unfolds</p>
            <h2 className="ik-display mt-4 text-[2.6rem] leading-[0.98] sm:text-5xl lg:text-[3.6rem]">
              The note <span className="italic text-[var(--ik-accent-text)]">pyramid.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
              Every Velora composition is built in three movements. Open any flacon and use the interactive note
              explorer to move between them.
            </p>
            <div className="mt-9 divide-y divide-[var(--ik-line)] border-y border-[var(--ik-line)]">
              {[
                ['01', 'Top notes', 'The opening breath', 'Saffron, bergamot and pink pepper — bright, brief and immediate.'],
                ['02', 'Heart notes', 'The character', 'Rose, iris and jasmine — the middle of the composition, worn closest to the pulse.'],
                ['03', 'Base notes', 'The memory', 'Oud, amber and musk — warm, slow-drying and quietly persistent.'],
              ].map(([n, t, sub, d]) => (
                <div key={n} className="grid gap-2 py-5 sm:grid-cols-[64px_1fr] sm:gap-6">
                  <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="ik-display text-2xl leading-none">{t}</h3>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">{sub}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed ik-muted">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Olfactory families ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="Four worlds of scent"
            title={
              <>
                Find your <span className="italic text-[var(--ik-accent-text)]">family.</span>
              </>
            }
            link="/perfume/collections"
            linkLabel="Explore collections"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(FAMILY_META) as Array<Exclude<Family, 'All'>>).map((fam) => {
              const meta = FAMILY_META[fam];
              return (
                <Link
                  key={fam}
                  to={`/perfume/shop?fam=${fam}`}
                  className="group flex flex-col justify-between border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 transition-colors hover:border-[var(--ik-accent)]"
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] ik-muted">Family {meta.roman}</p>
                    <h3 className="ik-display mt-3 text-[2.4rem] leading-none group-hover:text-[var(--ik-accent-text)]">
                      {fam}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed ik-muted">{meta.desc}</p>
                  </div>
                  <div className="mt-7 flex items-center justify-between border-t border-[var(--ik-line)] pt-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em]">{meta.lead}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Gift coffrets ── */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Gifting · Demo coffrets</p>
            <h2 className="ik-display mt-4 text-[2.8rem] leading-[0.95] sm:text-5xl lg:text-[3.9rem]">
              Presented in <span className="italic text-[var(--ik-accent-2)]">obsidian</span> &amp; ribbon.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed opacity-70">
              Four sample coffrets pair our most-requested extraits with travel sprays. Every box, ribbon and
              price on this page is illustrative demonstration content.
            </p>
            <div className="mt-9 divide-y divide-white/12 border-y border-white/15">
              {GIFT_SETS.slice(0, 3).map((g) => (
                <div key={g.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                  <div>
                    <h3 className="ik-display text-2xl leading-none">{g.name}</h3>
                    <p className="mt-1 text-xs opacity-60">{g.detail}</p>
                  </div>
                  <span className="text-sm font-semibold text-[var(--ik-accent-2)] tabular-nums">{formatPKR(g.price)}</span>
                </div>
              ))}
            </div>
            <Link to="/perfume/gifts" className="ik-btn ik-btn-paper mt-8">
              View All 4 Coffrets
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-white/15">
              <img
                src="/assets/industries/perfume/amber.jpg"
                alt="Amber glass fragrance bottle in warm light"
                loading="lazy"
                className="aspect-[5/4] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--ik-accent-2)]">Coffret of the season</p>
                  <p className="ik-display mt-1 text-3xl leading-none text-white">Signature Atelier</p>
                </div>
                <span className="border border-white/35 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
                  4 × 30ml · Demo
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="ik-wrap py-16 md:py-24">
        <div className="grid items-center gap-8 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-8 sm:p-12 lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow">A scent is a signature</p>
            <h2 className="ik-display mt-4 text-[2.4rem] leading-[0.98] sm:text-5xl">
              Let&apos;s compose your <span className="italic text-[var(--ik-accent-text)]">boutique.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed ik-muted">
              Try the note explorer, volume pricing and demo bag — or ask us to tailor a perfume storefront like
              this for your own house.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Link to="/perfume/shop" className="ik-btn w-full">
              Enter the Library <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildDemoInquiryUrl('VELORA PARFUMS', 'Perfume & Cosmetics')}
              target="_blank"
              rel="noopener noreferrer"
              className="ik-btn ik-btn-outline w-full"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Request This Website
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Shop (Scent Library)                                                      */
/* -------------------------------------------------------------------------- */

function PerfumeShop() {
  const [params, setParams] = useSearchParams();
  const famParam = params.get('fam') as Family | null;
  const fam: Family = famParam && (FAMILIES as readonly string[]).includes(famParam) ? famParam : 'All';
  const [cat, setCat] = useState<'All' | 'Women' | 'Men' | 'Unisex'>('All');

  const list = useMemo(
    () => FRAGRANCES.filter((f) => (fam === 'All' || f.fam === fam) && (cat === 'All' || f.cat === cat)),
    [fam, cat]
  );

  const setFam = (next: Family) => {
    const n = new URLSearchParams(params);
    if (next === 'All') n.delete('fam');
    else n.set('fam', next);
    setParams(n, { replace: true });
  };

  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">The scent library · {FRAGRANCES.length} extraits · Demo catalog</p>
          <h1 className="ik-display mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl lg:text-[4.6rem]">
            Find your <span className="italic text-[var(--ik-accent-text)]">signature.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Filter by olfactory family and wearer. Every flacon opens to an interactive Top / Heart / Base note
            explorer and three sample volumes.
          </p>
        </div>
      </section>

      <section className="ik-wrap py-10 md:py-14">
        <div className="flex flex-col gap-5 border-b border-[var(--ik-line)] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="ik-label">Olfactory family</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by olfactory family">
              {FAMILIES.map((x) => (
                <FamilyChip key={x} active={fam === x} onClick={() => setFam(x)}>
                  {x}
                  <span className="opacity-55 tabular-nums">
                    {x === 'All' ? FRAGRANCES.length : FRAGRANCES.filter((f) => f.fam === x).length}
                  </span>
                </FamilyChip>
              ))}
            </div>
          </div>
          <div>
            <p className="ik-label lg:text-right">Wearer</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by wearer">
              {(['All', 'Women', 'Men', 'Unisex'] as const).map((c) => (
                <FamilyChip key={c} active={cat === c} onClick={() => setCat(c)}>
                  {c}
                </FamilyChip>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] ik-muted" role="status">
            Showing {list.length} of {FRAGRANCES.length} composed extraits
          </p>
          {(fam !== 'All' || cat !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setCat('All');
                setFam('All');
              }}
              className="text-[11px] font-bold uppercase tracking-[0.16em] underline underline-offset-4 hover:text-[var(--ik-accent-text)]"
            >
              Reset filters
            </button>
          )}
        </div>

        {list.length === 0 ? (
          <div className="mt-10 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-20 text-center">
            <p className="ik-display text-4xl">No extraits match that pairing.</p>
            <p className="mx-auto mt-3 max-w-md text-sm ik-muted">Try a different family or wearer, or reset the filters.</p>
            <button
              type="button"
              onClick={() => {
                setCat('All');
                setFam('All');
              }}
              className="ik-btn mt-6"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {list.map((f) => (
              <FragranceCard key={f.id} f={f} index={FRAGRANCES.indexOf(f)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Product detail                                                            */
/* -------------------------------------------------------------------------- */

function PerfumeDetail() {
  const { slug } = useParams();
  const f = FRAGRANCES.find((x) => x.slug === slug);
  const addItem = usePerfumeCart((s) => s.addItem);
  const [vol, setVol] = useState<Volume>('50ml');
  const [noteTab, setNoteTab] = useState<'top' | 'heart' | 'base'>('top');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!f) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Vapour trail lost</p>
        <h1 className="ik-display mt-4 text-5xl">Fragrance not found</h1>
        <Link to="/perfume/shop" className="ik-btn mt-7">Back to the Library</Link>
      </div>
    );
  }

  const price = volPrice(f.price, vol);
  const related = FRAGRANCES.filter((x) => x.fam === f.fam && x.id !== f.id).slice(0, 3);
  const notes: Array<{ key: 'top' | 'heart' | 'base'; label: string; value: string; time: string }> = [
    { key: 'top', label: 'Top', value: f.top, time: 'First 15 minutes' },
    { key: 'heart', label: 'Heart', value: f.heart, time: 'Hours 1 – 4' },
    { key: 'base', label: 'Base', value: f.base, time: '4 hours onward' },
  ];
  const activeNote = notes.find((n) => n.key === noteTab)!;

  const handleAdd = () => {
    addItem({ productId: f.id, slug: f.slug, name: f.name, image: '', price, variantLabel: vol }, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2600);
  };

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/perfume" className="hover:text-[var(--ik-ink)]">Maison</Link>
          <span>/</span>
          <Link to="/perfume/shop" className="hover:text-[var(--ik-ink)]">Library</Link>
          <span>/</span>
          <Link to={`/perfume/shop?fam=${f.fam}`} className="hover:text-[var(--ik-ink)]">{f.fam}</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{f.name}</span>
        </div>
      </div>

      <section className="ik-wrap grid gap-10 py-10 lg:grid-cols-12 lg:gap-14 lg:py-16">
        {/* Flacon stage */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-28">
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-10 sm:p-14">
              <span
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{ background: 'radial-gradient(circle at 50% 38%, rgba(255,250,240,0.9), transparent 62%)' }}
                aria-hidden="true"
              />
              <FragranceBottle
                fam={f.fam}
                name={f.name}
                className="relative h-[86%] w-[50%] min-w-[140px] max-w-[210px]"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[var(--ik-line)] bg-[var(--ik-surface)] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur">
                <span className="ik-accent-text">{f.fam} family · {f.cat}</span>
                <span className="ik-muted">{vol} · Extrait (Demo)</span>
              </div>
              <span className="absolute left-5 top-5 text-[10px] font-bold uppercase tracking-[0.22em] ik-muted">
                Flacon No. {String(FRAGRANCES.indexOf(f) + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]">
                <img src="/assets/industries/perfume/collection.jpg" alt="Unbranded vintage fragrance bottles" loading="lazy" className="aspect-[16/10] w-full object-cover" />
              </div>
              <div className="overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]">
                <img src="/assets/industries/perfume/amber.jpg" alt="Amber glass bottle in warm light" loading="lazy" className="aspect-[16/10] w-full object-cover" />
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed ik-muted">
              Styling imagery is generic and unbranded. The flacon illustration is composed for this fictional
              maison demonstration.
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-6">
          <p className="ik-eyebrow">{FAMILY_META[f.fam as Exclude<Family, 'All'>].lead} · Demo composition</p>
          <h1 className="ik-display mt-4 text-[3rem] leading-[0.92] sm:text-[3.8rem]">{f.name}</h1>
          <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] ik-muted">
            Extrait de parfum · {f.cat} · {f.fam}
          </p>
          <p className="mt-5 flex items-baseline gap-3 text-3xl font-semibold tabular-nums text-[var(--ik-accent-text)]">
            {formatPKR(price)}
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] ik-muted">{vol} · Demo price</span>
          </p>
          <p className="mt-5 text-[15px] leading-relaxed ik-muted">
            {FAMILY_META[f.fam as Exclude<Family, 'All'>].desc} This composition is a fictional demonstration —
            no real fragrance, brand house or ingredient sourcing is claimed.
          </p>

          {/* Note explorer */}
          <div className="mt-8 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <p className="ik-eyebrow">
                <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                Fragrance note explorer
              </p>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Interactive demo</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2" role="tablist" aria-label="Fragrance notes">
              {notes.map((n) => (
                <button
                  key={n.key}
                  type="button"
                  role="tab"
                  aria-selected={noteTab === n.key}
                  onClick={() => setNoteTab(n.key)}
                  className={`min-h-[44px] border text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${
                    noteTab === n.key
                      ? 'border-[var(--ik-accent)] bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                      : 'border-[var(--ik-line)] bg-transparent text-[var(--ik-ink)] hover:border-[var(--ik-accent)]'
                  }`}
                >
                  {n.label} Notes
                </button>
              ))}
            </div>
            <div className="mt-5 border-t border-[var(--ik-line)] pt-5" role="tabpanel">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] ik-accent-text">{activeNote.label} Notes</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] ik-muted">{activeNote.time}</p>
              </div>
              <p className="ik-display mt-3 text-[1.9rem] leading-[1.1] sm:text-[2.3rem]">{activeNote.value}</p>
            </div>
          </div>

          {/* Volume + qty + add */}
          <div className="mt-8">
            <p className="ik-label">Choose volume</p>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label="Choose bottle volume">
              {VOLUMES.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVol(v)}
                  aria-pressed={vol === v}
                  className={`flex min-h-[64px] flex-col items-center justify-center gap-0.5 border px-2 transition-colors ${
                    vol === v
                      ? 'border-[var(--ik-ink)] bg-[var(--ik-ink)] text-[var(--ik-bg)]'
                      : 'border-[var(--ik-line)] bg-[var(--ik-surface)] hover:border-[var(--ik-accent)]'
                  }`}
                >
                  <span className="text-sm font-bold tabular-nums">{v}</span>
                  <span className="text-[11px] font-semibold tabular-nums opacity-75">{formatPKR(volPrice(f.price, v))}</span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed ik-muted">
              Sample volume pricing: 30ml is 28% below the 50ml rate; 100ml is 45% above it. Demonstration math only.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex min-h-[50px] items-center border border-[var(--ik-line)] bg-[var(--ik-surface)]">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="flex h-[48px] w-11 items-center justify-center">
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="w-8 text-center text-sm font-bold tabular-nums" aria-live="polite">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity" className="flex h-[48px] w-11 items-center justify-center">
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <button type="button" onClick={handleAdd} className="ik-btn ik-btn-lg min-w-[220px] flex-1">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {added ? 'Added to Fragrance Bag' : 'Add to Demo Bag'}
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <Link to="/perfume/cart" className="ik-link">
              View fragrance bag <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <span className="ik-muted">Complimentary demo delivery over {formatPKR(COMPLIMENTARY_AT)}</span>
          </div>

          {/* Accordion details */}
          <div className="mt-9 divide-y divide-[var(--ik-line)] border-y border-[var(--ik-line)]">
            {[
              ['Composition & character', `${f.fam} extrait built around ${f.top.toLowerCase()} at the opening, ${f.heart.toLowerCase()} in the heart and ${f.base.toLowerCase()} in the base (fictional demo copy).`],
              ['Presentation', 'Arrives in a fictional matte ivory flacon box with ribbon and a sample blotter card. Demonstration only — not shipped.'],
              ['Demo delivery & returns', `Complimentary sample delivery over ${formatPKR(COMPLIMENTARY_AT)}; otherwise a ${formatPKR(SAMPLE_SHIPPING)} demo fee. No payment is collected on this site.`],
              ['Try before you commit', 'Gift coffrets include 15ml travel sprays — a gentle way to live with a scent before choosing a full flacon.'],
            ].map(([q, a]) => (
              <details key={q} className="ik-faq group py-4">
                <summary className="flex items-center justify-between gap-4 text-sm font-bold">
                  {q}
                  <Plus className="ik-faq-plus h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-[13px] leading-relaxed ik-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
          <div className="ik-wrap">
            <SectionTitle
              eyebrow={`More from the ${f.fam} family`}
              title={
                <>
                  Continue the <span className="italic text-[var(--ik-accent-text)]">trail.</span>
                </>
              }
              link={`/perfume/shop?fam=${f.fam}`}
              linkLabel={`All ${f.fam} scents`}
            />
            <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
              {related.map((r) => (
                <FragranceCard key={r.id} f={r} index={FRAGRANCES.indexOf(r)} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Gifts                                                                     */
/* -------------------------------------------------------------------------- */

function PerfumeGifts() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Gifting · 4 sample coffrets</p>
          <h1 className="ik-display mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl lg:text-[4.6rem]">
            Wrapped in <span className="italic text-[var(--ik-accent-text)]">obsidian</span> &amp; ribbon.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Four fictional coffrets curated from the Velora library — for birthdays, weddings and quiet
            thank-yous. All contents and prices are demonstration data.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-8 py-12 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {GIFT_SETS.map((g, i) => (
              <div key={g.name} className="flex flex-col justify-between border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--ik-accent-text)]">
                    Coffret No. 0{i + 1}
                  </span>
                  <h2 className="ik-display mt-3 text-[1.9rem] leading-none">{g.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed ik-muted">{g.detail}</p>
                </div>
                <div className="mt-7 flex items-center justify-between border-t border-[var(--ik-line)] pt-4">
                  <span className="text-sm font-semibold tabular-nums">{formatPKR(g.price)} <span className="text-[10px] uppercase tracking-[0.14em] ik-muted">Demo</span></span>
                  <a
                    href={buildDemoInquiryUrl(`VELORA PARFUMS (Coffret: ${g.name}, ${formatPKR(g.price)})`, 'Perfume & Cosmetics')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-text)]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    Inquire
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:sticky lg:top-28">
            <img src="/assets/industries/perfume/amber.jpg" alt="Amber glass bottle glowing in warm light" className="aspect-[4/3] w-full object-cover" />
            <div className="p-7">
              <p className="ik-eyebrow">The gifting service</p>
              <h2 className="ik-display mt-3 text-3xl leading-none">A quiet kind of ceremony.</h2>
              <ul className="mt-6 space-y-3.5 text-sm">
                {[
                  ['Hand-tied ribbon', 'Each demo coffret is described with a tonal silk ribbon and wax-seal card.'],
                  ['Gift note', 'Add a short handwritten-style message at checkout (demo field).'],
                  ['Travel sprays', 'Discovery sizes are 15ml — cabin friendly and easy to share.'],
                  ['Corporate gifting', 'Sample multi-box requests can be discussed on WhatsApp.'],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-3 border-b border-dashed border-[var(--ik-line)] pb-3.5 last:border-0 last:pb-0">
                    <Gift className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                    <div>
                      <p className="font-bold">{t}</p>
                      <p className="mt-0.5 text-[13px] leading-relaxed ik-muted">{d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Collections (families)                                                    */
/* -------------------------------------------------------------------------- */

function PerfumeCollections() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] py-14 text-center md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow justify-center">Olfactory families · Four worlds</p>
          <h1 className="ik-display mx-auto mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl lg:text-[4.8rem]">
            The <span className="italic text-[var(--ik-accent-text)]">collections.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Every Velora flacon belongs to one of four families. Choose a world to filter the scent library.
          </p>
        </div>
      </section>

      <section className="ik-wrap space-y-5 py-12 md:py-16">
        {(Object.keys(FAMILY_META) as Array<Exclude<Family, 'All'>>).map((fam, idx) => {
          const meta = FAMILY_META[fam];
          const members = FRAGRANCES.filter((f) => f.fam === fam);
          return (
            <div
              key={fam}
              className="grid overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:grid-cols-12"
            >
              <div className={`relative flex flex-col justify-between gap-6 p-7 sm:p-10 lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div>
                  <p className="ik-eyebrow">Family {meta.roman} · {members.length} extraits</p>
                  <h2 className="ik-display mt-4 text-[2.6rem] leading-none sm:text-5xl">{fam}</h2>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed ik-muted">{meta.desc}</p>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-text)]">{meta.notes}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {members.slice(0, 4).map((m) => (
                    <Link
                      key={m.id}
                      to={`/perfume/product/${m.slug}`}
                      className="border border-[var(--ik-line)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors hover:border-[var(--ik-accent)] hover:text-[var(--ik-accent-text)]"
                    >
                      {m.name}
                    </Link>
                  ))}
                </div>
                <Link to={`/perfume/shop?fam=${fam}`} className="ik-link w-fit">
                  Shop the {fam} family <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className={`flex items-center justify-center gap-6 bg-[var(--ik-surface-2)] p-8 lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                {members.slice(0, 2).map((m) => (
                  <FragranceBottle key={m.id} fam={m.fam} name={m.name} className="h-[220px] w-[34%] min-w-[86px] max-w-[120px]" />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section className="border-t border-[var(--ik-line)] bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap text-center">
          <p className="ik-eyebrow justify-center !text-[var(--ik-accent-2)]">Not sure where to begin?</p>
          <h2 className="ik-display mx-auto mt-4 max-w-2xl text-4xl leading-[0.98] sm:text-5xl">
            Start with the <span className="italic text-[var(--ik-accent-2)]">Discovery Trio.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed opacity-70">
            Three 15ml travel sprays — one Woody, one Amber and one Floral — a gentle introduction to the library.
          </p>
          <Link to="/perfume/gifts" className="ik-btn ik-btn-paper mt-7">
            View Gift Coffrets <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cart                                                                      */
/* -------------------------------------------------------------------------- */

function PerfumeCart() {
  const { items, updateQty, removeItem, subtotal, clear } = usePerfumeCart();
  const sub = subtotal();
  const shipping = sub === 0 || sub >= COMPLIMENTARY_AT ? 0 : SAMPLE_SHIPPING;
  const total = sub + shipping;

  return (
    <div className="ik-wrap py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="ik-eyebrow">Your fragrance bag · Demo</p>
          <h1 className="ik-display mt-3 text-5xl leading-[0.94] sm:text-6xl">
            The <span className="italic text-[var(--ik-accent-text)]">selection.</span>
          </h1>
        </div>
        <Link to="/perfume/shop" className="ik-link">
          Continue exploring <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-20 text-center">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ik-surface-2)]">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="ik-display mt-5 text-4xl">Your fragrance bag is empty.</p>
          <p className="mx-auto mt-3 max-w-sm text-sm ik-muted">
            Sixteen extraits are waiting in the library — begin with a family or the signature No. 01.
          </p>
          <Link to="/perfume/shop" className="ik-btn mt-7">
            Enter the Library <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {items.map((item) => {
              const frag = FRAGRANCES.find((f) => f.slug === item.slug);
              return (
                <div key={item.key} className="flex flex-wrap items-center gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 sm:flex-nowrap sm:p-5">
                  <div className="flex h-28 w-24 shrink-0 items-center justify-center border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-2">
                    {frag ? (
                      <FragranceBottle fam={frag.fam} name={frag.name} className="h-full w-[62%]" />
                    ) : (
                      <Droplets className="h-7 w-7 ik-muted" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link to={`/perfume/product/${item.slug}`} className="ik-display block text-[1.7rem] leading-tight hover:text-[var(--ik-accent-text)]">
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs ik-muted">Extrait · {item.variantLabel} · {frag?.fam ?? 'Demo'}</p>
                    <p className="mt-2 text-sm font-semibold tabular-nums">{formatPKR(item.price)}</p>
                  </div>
                  <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
                    <div className="flex items-center border border-[var(--ik-line)]">
                      <button type="button" onClick={() => updateQty(item.key, item.quantity - 1)} aria-label={`Decrease quantity of ${item.name}`} className="flex h-10 w-9 items-center justify-center">
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold tabular-nums">{item.quantity}</span>
                      <button type="button" onClick={() => updateQty(item.key, item.quantity + 1)} aria-label={`Increase quantity of ${item.name}`} className="flex h-10 w-9 items-center justify-center">
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="flex h-10 w-10 items-center justify-center border border-[var(--ik-line)] text-[var(--ik-accent-text)] transition-colors hover:border-[var(--ik-accent)]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
            <button
              type="button"
              onClick={clear}
              className="text-[11px] font-bold uppercase tracking-[0.16em] ik-muted underline underline-offset-4 hover:text-[var(--ik-ink)]"
            >
              Empty fragrance bag
            </button>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7 lg:sticky lg:top-28">
              <h2 className="ik-display text-3xl">Bag summary</h2>
              <dl className="mt-6 space-y-3 border-t border-[var(--ik-line)] pt-5 text-sm">
                <div className="flex justify-between"><dt className="ik-muted">Demo subtotal</dt><dd className="font-semibold tabular-nums">{formatPKR(sub)}</dd></div>
                <div className="flex justify-between"><dt className="ik-muted">Demo delivery</dt><dd className="font-semibold tabular-nums">{shipping === 0 ? 'Complimentary' : formatPKR(shipping)}</dd></div>
                <div className="flex justify-between border-t border-[var(--ik-line)] pt-4 text-lg font-bold"><dt>Demo total</dt><dd className="tabular-nums">{formatPKR(total)}</dd></div>
              </dl>
              <p className="mt-3 text-[11px] leading-relaxed ik-muted">
                {sub < COMPLIMENTARY_AT
                  ? `Add ${formatPKR(COMPLIMENTARY_AT - sub)} more for complimentary demo delivery.`
                  : 'Your demo selection qualifies for complimentary delivery.'}
              </p>
              <Link to="/perfume/checkout" className="ik-btn mt-6 w-full">
                Continue to Demo Checkout <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildDemoInquiryUrl(
                  `VELORA PARFUMS (bag: ${items.map((i) => `${i.quantity}x ${i.name} ${i.variantLabel}`).join(', ')}; demo total ${formatPKR(total)})`,
                  'Perfume & Cosmetics'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="ik-btn ik-btn-outline mt-3 w-full"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Ask the Concierge on WhatsApp
              </a>
              <p className="mt-4 text-center text-[11px] leading-relaxed ik-muted">
                Demo only — no online payment is collected. Your bag is saved in this browser.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Checkout (demo)                                                           */
/* -------------------------------------------------------------------------- */

function PerfumeCheckout() {
  const { items, subtotal } = usePerfumeCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Karachi');
  const [note, setNote] = useState('');
  const [payment, setPayment] = useState('Cash on Delivery (Demo)');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);

  const sub = subtotal();
  const shipping = sub === 0 || sub >= COMPLIMENTARY_AT ? 0 : SAMPLE_SHIPPING;
  const total = sub + shipping;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr('Please enter your full name.');
    if (!isValidPakistaniPhone(phone)) return setErr('Please enter a valid Pakistani mobile (03XXXXXXXXX).');
    if (items.length === 0) return setErr('Your fragrance bag is empty.');
    setErr('');
    setDone(true);
  };

  if (items.length === 0 && !done) {
    return (
      <div className="ik-wrap py-20 text-center">
        <p className="ik-eyebrow justify-center">Demo checkout</p>
        <h1 className="ik-display mt-4 text-5xl">Your bag is empty.</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">Choose a flacon from the library before visiting the demo checkout.</p>
        <Link to="/perfume/shop" className="ik-btn mt-7">Enter the Library</Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="ik-wrap py-16 md:py-20">
        <div className="mx-auto max-w-2xl border border-[var(--ik-line)] bg-[var(--ik-surface)] p-8 text-center sm:p-12">
          <CheckCircle2 className="mx-auto h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
          <p className="ik-eyebrow mt-5 justify-center">Demo order prepared</p>
          <h1 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">
            Thank you, {name.split(' ')[0]}. <span className="italic text-[var(--ik-accent-text)]">Nothing was sent.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed ik-muted">
            This is a frontend demonstration — no order was placed, no payment was taken and no data left this
            page. Here is the summary you assembled:
          </p>
          <dl className="mx-auto mt-7 max-w-md space-y-2.5 border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5 text-left text-sm">
            {[
              ['Guest', name],
              ['Mobile', phone],
              ['City', city],
              ['Payment (demo)', payment],
              ['Items', `${items.reduce((a, b) => a + b.quantity, 0)} flacon${items.reduce((a, b) => a + b.quantity, 0) === 1 ? '' : 's'}`],
              ['Demo total', formatPKR(total)],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{k}</dt>
                <dd className="text-right font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          {note.trim() && (
            <p className="mx-auto mt-4 max-w-md border border-dashed border-[var(--ik-line)] p-3 text-left text-xs ik-muted">
              <span className="font-bold uppercase tracking-[0.14em] text-[var(--ik-ink)]">Gift note (demo): </span>
              {note}
            </p>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={buildDemoInquiryUrl(
                `VELORA PARFUMS (demo order — ${items.map((i) => `${i.quantity}x ${i.name} ${i.variantLabel}`).join(', ')}; ${formatPKR(total)}; ${city})`,
                'Perfume & Cosmetics'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="ik-btn"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Continue on WhatsApp
            </a>
            <Link to="/perfume/shop" className="ik-btn ik-btn-outline">Back to the Library</Link>
          </div>
          <p className="mt-4 text-[11px] ik-muted">Your demo bag remains saved in this browser.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="ik-wrap py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="ik-eyebrow">Demo checkout · No payment collected</p>
          <h1 className="ik-display mt-3 text-[2.8rem] leading-[0.94] sm:text-5xl">
            The final <span className="italic text-[var(--ik-accent-text)]">ribbon.</span>
          </h1>
        </div>
        <Link to="/perfume/cart" className="ik-link">
          <ChevronDown className="h-3.5 w-3.5 rotate-90" aria-hidden="true" />
          Back to bag
        </Link>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-12">
        <form onSubmit={submit} noValidate className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8 lg:col-span-7">
          <p className="ik-eyebrow">Delivery details (demo)</p>
          <h2 className="ik-display mt-3 text-3xl leading-none">Where should the flacons go?</h2>
          {err && (
            <p role="alert" className="mt-5 border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">
              {err}
            </p>
          )}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="pf-name" className="ik-label">Full name *</label>
              <input id="pf-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ayesha Khan" className="ik-input" />
            </div>
            <div>
              <label htmlFor="pf-phone" className="ik-label">Pakistani mobile *</label>
              <input id="pf-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
            </div>
            <div>
              <label htmlFor="pf-city" className="ik-label">City</label>
              <select id="pf-city" value={city} onChange={(e) => setCity(e.target.value)} className="ik-input">
                {['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta'].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pf-payment" className="ik-label">Payment method (demo)</label>
              <select id="pf-payment" value={payment} onChange={(e) => setPayment(e.target.value)} className="ik-input">
                {['Cash on Delivery (Demo)', 'Card on Delivery (Demo)', 'Bank Transfer (Demo)'].map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-5">
            <label htmlFor="pf-note" className="ik-label">Gift note (optional)</label>
            <textarea
              id="pf-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="A short message to include on the demo card"
              className="ik-input resize-y"
            />
          </div>
          <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
            Place Demo Order <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
            Demonstration only — no order is transmitted, stored or charged. Do not enter real payment details.
          </p>
        </form>

        <aside className="lg:col-span-5">
          <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7 lg:sticky lg:top-28">
            <p className="ik-eyebrow">Your bag</p>
            <ul className="mt-5 space-y-4 border-t border-[var(--ik-line)] pt-5">
              {items.map((i) => (
                <li key={i.key} className="flex items-start justify-between gap-4 text-sm">
                  <span>
                    <span className="block font-bold">{i.name}</span>
                    <span className="text-xs ik-muted">{i.variantLabel} × {i.quantity}</span>
                  </span>
                  <span className="font-semibold tabular-nums">{formatPKR(i.price * i.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-3 border-t border-[var(--ik-line)] pt-5 text-sm">
              <div className="flex justify-between"><dt className="ik-muted">Subtotal</dt><dd className="tabular-nums">{formatPKR(sub)}</dd></div>
              <div className="flex justify-between"><dt className="ik-muted">Delivery (demo)</dt><dd className="tabular-nums">{shipping === 0 ? 'Complimentary' : formatPKR(shipping)}</dd></div>
              <div className="flex justify-between border-t border-[var(--ik-line)] pt-3 text-lg font-bold"><dt>Demo total</dt><dd className="tabular-nums">{formatPKR(total)}</dd></div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function PerfumeAbout() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)]">The maison · Fictional perfumery</p>
            <h1 className="ik-display mt-5 text-[3.2rem] leading-[0.9] sm:text-6xl lg:text-[5rem]">
              Composed slowly, <span className="italic text-[var(--ik-accent-2)]">worn softly.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed opacity-70">
              Velora Parfums is a fictional haute parfumerie created for KH Digital Showroom. Its story is one of
              patient composition: fewer materials, more space between them.
            </p>
          </div>
        </div>
      </section>

      <section className="ik-wrap grid gap-10 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-6">
          <div className="overflow-hidden border border-[var(--ik-line)]">
            <img src="/assets/industries/perfume/collection.jpg" alt="Collection of unbranded vintage fragrance bottles on a vanity table" className="aspect-[4/5] w-full object-cover" />
          </div>
          <p className="mt-3 text-[11px] leading-relaxed ik-muted">
            Styling image: generic unbranded bottles. No real fragrance house or trademark is represented.
          </p>
        </div>
        <div className="flex flex-col justify-center md:col-span-6">
          <p className="ik-eyebrow">Our way of composing</p>
          <h2 className="ik-display mt-4 text-4xl leading-[0.98] sm:text-5xl">Four quiet convictions.</h2>
          <ul className="mt-8 divide-y divide-[var(--ik-line)] border-y border-[var(--ik-line)]">
            {[
              ['01', 'Restraint over volume', 'A composition should feel complete before any single extra note is added.'],
              ['02', 'Materials with memory', 'Oud, iris, rose and amber are chosen for character, not for noise.'],
              ['03', 'Three movements', 'Top, heart and base are composed to unfold across an evening, never all at once.'],
              ['04', 'Honest demonstration', 'Every flacon, note and price here is fictional sample content — clearly labelled.'],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-5 py-5">
                <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</span>
                <div>
                  <h3 className="font-bold">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed ik-muted">{d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/perfume/shop" className="ik-btn">Explore the Library <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/perfume/contact" className="ik-btn ik-btn-outline">Contact the Maison</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="ik-eyebrow justify-center">From blotter to flacon</p>
            <h2 className="ik-display mt-4 text-4xl leading-[0.98] sm:text-5xl">
              Four movements of <span className="italic text-[var(--ik-accent-text)]">craft.</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Brief', 'A mood, a memory or an occasion is translated into a short list of preferred materials.'],
              ['02', 'Blend', 'Top, heart and base accords are trialled in small batches until balanced.'],
              ['03', 'Rest', 'The composition is left to settle so the base notes can soften the opening.'],
              ['04', 'Macerate', 'A fictional slow-aging period lets the extrait round into its final character.'],
            ].map(([n, t, d]) => (
              <div key={n} className="border-t border-[var(--ik-line)] pt-5">
                <p className="ik-display text-4xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</p>
                <h3 className="ik-display mt-3 text-2xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed ik-muted">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-9 text-center text-[11px] uppercase tracking-[0.18em] ik-muted">
            Fictional process description · Demonstration copy only
          </p>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function PerfumeContact() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap text-center">
          <p className="ik-eyebrow justify-center">Concierge · Demo desk</p>
          <h1 className="ik-display mx-auto mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl">
            Speak with the <span className="italic text-[var(--ik-accent-text)]">concierge.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Questions about a note, a volume, a gift coffret — or building a perfume boutique website of your own?
            The concierge is one message away.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-8 py-12 md:grid-cols-12 md:py-16">
        <div className="space-y-4 md:col-span-5">
          <a href={BUSINESS_CONTACT.phoneHref} className="group flex items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ik-surface-2)]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-semibold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>
          <a href={BUSINESS_CONTACT.emailHref} className="group flex items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-semibold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>
          <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 text-sm ik-muted">
            <p className="font-bold text-[var(--ik-ink)]">Boutique hours (demo)</p>
            <p className="mt-2">Monday – Saturday · 11:00 AM – 8:00 PM PKT</p>
            <p className="mt-1">Private consultations by appointment</p>
            <p className="mt-3 text-xs">Karachi · Lahore · Islamabad (fictional locations)</p>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="flex h-full flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]">
            <img src="/assets/industries/perfume/amber.jpg" alt="Amber bottle glowing in warm light" loading="lazy" className="max-h-64 w-full object-cover" />
            <div className="p-7 sm:p-9">
              <p className="ik-eyebrow">Begin a conversation</p>
              <h2 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">Every flacon starts with a question.</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Ask about a note, gift coffrets, building a perfume website like this for your own maison, or
                anything else. We usually reply within one working day.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={buildDemoInquiryUrl('VELORA PARFUMS', 'Perfume & Cosmetics')} target="_blank" rel="noopener noreferrer" className="ik-btn">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Open WhatsApp
                </a>
                <Link to="/perfume/shop" className="ik-btn ik-btn-outline">Back to the Library</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Route                                                                     */
/* -------------------------------------------------------------------------- */

export default function PerfumeIndustryRoute() {
  return (
    <IndustryShell brandId="perfume" brandName="VELORA PARFUMS" categoryName="Perfume & Cosmetics">
      <PerfumeHeader />
      <main>
        <Routes>
          <Route index element={<PerfumeHome />} />
          <Route path="shop" element={<PerfumeShop />} />
          <Route path="product/:slug" element={<PerfumeDetail />} />
          <Route path="gifts" element={<PerfumeGifts />} />
          <Route path="collections" element={<PerfumeCollections />} />
          <Route path="cart" element={<PerfumeCart />} />
          <Route path="checkout" element={<PerfumeCheckout />} />
          <Route path="about" element={<PerfumeAbout />} />
          <Route path="contact" element={<PerfumeContact />} />
        </Routes>
      </main>
      <PerfumeFooter />
    </IndustryShell>
  );
}
