import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Heart,
  Mail,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  ZoomIn,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { SiteFooter, SiteHeader, Marquee } from '../../shared/industry/IndustryKit';
import { createStoreCart, formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const useJewelleryCart = createStoreCart('cart:jewellery');

/* -------------------------------------------------------------------------- */
/*  Catalogue (exports preserved)                                             */
/* -------------------------------------------------------------------------- */

export const JEWELLERY_COLLECTIONS = [
  { slug: 'solitaire-rings', name: 'Solitaire & Bands', cat: 'Rings', desc: 'Clean sculpted gold bands and delicate pavé settings (demo).' },
  { slug: 'neck-heritage', name: 'Neck & Collar', cat: 'Necklaces', desc: 'Fine chains, pendants, and contemporary evening chokers.' },
  { slug: 'ear-atelier', name: 'Ear Sculptures', cat: 'Earrings', desc: 'Balanced drop earrings and architectural gold hoops.' },
  { slug: 'wrist-craft', name: 'Cuffs & Bracelets', cat: 'Bracelets', desc: 'Hinged cuffs and fluid link bracelets crafted for daily elegance.' },
];

export const JEWELLERY_ITEMS = [
  { id: 'jw-01', slug: 'celeste-solitaire-ring', name: 'Celeste Solitaire Ring', cat: 'Rings', col: 'solitaire-rings', mat: '18k Yellow Gold (Demo)', price: 145000, desc: 'Tapered cathedral band framing a precision-cut demo center stone.' },
  { id: 'jw-02', slug: 'lumiere-eternity-band', name: 'Lumière Eternity Band', cat: 'Rings', col: 'solitaire-rings', mat: '18k Rose Gold (Demo)', price: 98000, desc: 'Continuous channel-set accent band designed for clean stacking.' },
  { id: 'jw-03', slug: 'marquise-signet-ring', name: 'Marquise Signet Ring', cat: 'Rings', col: 'solitaire-rings', mat: '18k Yellow Gold (Demo)', price: 82000, desc: 'Low-profile oval face brushed to a soft satin finish.' },
  { id: 'jw-04', slug: 'aurelia-split-ring', name: 'Aurelia Split Band Ring', cat: 'Rings', col: 'solitaire-rings', mat: 'White Gold Tone (Demo)', price: 112000, desc: 'Asymmetric double shank balancing openness with poise.' },
  { id: 'jw-05', slug: 'vermeil-dome-ring', name: 'Satin Dome Ring', cat: 'Rings', col: 'solitaire-rings', mat: '18k Yellow Gold (Demo)', price: 64000, desc: 'Comfort-fit sculpted dome polished inside and brushed outside.' },
  { id: 'jw-06', slug: 'nocturne-tennis-necklace', name: 'Nocturne Line Necklace', cat: 'Necklaces', col: 'neck-heritage', mat: 'White Gold Tone (Demo)', price: 245000, desc: 'Articulated collar necklace crafted to drape seamlessly.' },
  { id: 'jw-07', slug: 'solis-locket-pendant', name: 'Solis Medallion Pendant', cat: 'Necklaces', col: 'neck-heritage', mat: '18k Yellow Gold (Demo)', price: 78000, desc: 'Engravable coin pendant suspended on a 20-inch cable chain.' },
  { id: 'jw-08', slug: 'satin-bar-choker', name: 'Satin Bar Choker', cat: 'Necklaces', col: 'neck-heritage', mat: '18k Rose Gold (Demo)', price: 91000, desc: 'Minimal horizontal bar resting squarely along the collarbone.' },
  { id: 'jw-09', slug: 'crescent-drop-pendant', name: 'Crescent Drop Pendant', cat: 'Necklaces', col: 'neck-heritage', mat: '18k Yellow Gold (Demo)', price: 68500, desc: 'Delicate arc pendant paired with adjustable clasp rings.' },
  { id: 'jw-10', slug: 'imperial-pearl-chain', name: 'Freshwater Pearl Drop Chain', cat: 'Necklaces', col: 'neck-heritage', mat: '18k Yellow Gold (Demo)', price: 105000, desc: 'Single luminous drop balanced on fine box-link chain.' },
  { id: 'jw-11', slug: 'oval-sculpt-hoops', name: 'Oval Sculpt Hoops', cat: 'Earrings', col: 'ear-atelier', mat: '18k Yellow Gold (Demo)', price: 54000, desc: 'Lightweight hollow-form hoops with seamless click hinge.' },
  { id: 'jw-12', slug: 'atelier-pearl-drops', name: 'Atelier Pearl Drop Earrings', cat: 'Earrings', col: 'ear-atelier', mat: 'White Gold Tone (Demo)', price: 62000, desc: 'Suspended drops designed for bridal and evening styling.' },
  { id: 'jw-13', slug: 'linear-bar-studs', name: 'Linear Bar Studs', cat: 'Earrings', col: 'ear-atelier', mat: '18k Rose Gold (Demo)', price: 42000, desc: 'Architectural minimalist studs with secure push backs.' },
  { id: 'jw-14', slug: 'halo-cluster-studs', name: 'Halo Cluster Studs', cat: 'Earrings', col: 'ear-atelier', mat: 'White Gold Tone (Demo)', price: 89000, desc: 'Balanced classic cluster setting for everyday refinement.' },
  { id: 'jw-15', slug: 'twilight-chandelier-drops', name: 'Twilight Tiered Drops', cat: 'Earrings', col: 'ear-atelier', mat: '18k Yellow Gold (Demo)', price: 118000, desc: 'Three-tier articulated silhouette catching warm ambient light.' },
  { id: 'jw-16', slug: 'hinged-ribbon-cuff', name: 'Hinged Ribbon Cuff', cat: 'Bracelets', col: 'wrist-craft', mat: '18k Yellow Gold (Demo)', price: 129000, desc: 'Knife-edge hinged cuff engineered for crisp geometric symmetry.' },
  { id: 'jw-17', slug: 'fine-tennis-bracelet', name: 'Fine Line Bracelet', cat: 'Bracelets', col: 'wrist-craft', mat: 'White Gold Tone (Demo)', price: 168000, desc: 'Flexible articulated wrist line with concealed box clasp.' },
  { id: 'jw-18', slug: 'woven-link-bracelet', name: 'Woven Chain Bracelet', cat: 'Bracelets', col: 'wrist-craft', mat: '18k Yellow Gold (Demo)', price: 74000, desc: 'Hand-assembled flat curb links softened for smooth drape.' },
  { id: 'jw-19', slug: 'open-pearl-bangle', name: 'Open Pearl End Bangle', cat: 'Bracelets', col: 'wrist-craft', mat: '18k Rose Gold (Demo)', price: 86000, desc: 'Slender open bangle capped with balanced luminous spheres.' },
  { id: 'jw-20', slug: 'signet-toggle-bracelet', name: 'Signet Toggle Bracelet', cat: 'Bracelets', col: 'wrist-craft', mat: '18k Yellow Gold (Demo)', price: 79000, desc: 'Tactile front toggle closure paired with oval link chain.' },
];

/* -------------------------------------------------------------------------- */
/*  Local imagery map                                                         */
/* -------------------------------------------------------------------------- */

const IMG = '/assets/industries/jewellery';

const ITEM_IMG: Record<string, string> = {
  'jw-01': `${IMG}/ring.jpg`,
  'jw-02': `${IMG}/gold-ring.jpg`,
  'jw-03': `${IMG}/pink-ring.jpg`,
  'jw-04': `${IMG}/hand.jpg`,
  'jw-05': `${IMG}/ring.jpg`,
  'jw-06': `${IMG}/chain.jpg`,
  'jw-07': `${IMG}/pendant.jpg`,
  'jw-08': `${IMG}/layered.jpg`,
  'jw-09': `${IMG}/pendant.jpg`,
  'jw-10': `${IMG}/pearls.jpg`,
  'jw-11': `${IMG}/blue-earrings.jpg`,
  'jw-12': `${IMG}/model.jpg`,
  'jw-13': `${IMG}/heart.jpg`,
  'jw-14': `${IMG}/pearls.jpg`,
  'jw-15': `${IMG}/emerald.jpg`,
  'jw-16': `${IMG}/bracelet.jpg`,
  'jw-17': `${IMG}/tennis.jpg`,
  'jw-18': `${IMG}/rose-bracelet.jpg`,
  'jw-19': `${IMG}/pearls.jpg`,
  'jw-20': `${IMG}/diamond-bracelet.jpg`,
};

const COLLECTION_IMG: Record<string, string> = {
  'solitaire-rings': `${IMG}/ring.jpg`,
  'neck-heritage': `${IMG}/hero.jpg`,
  'ear-atelier': `${IMG}/blue-earrings.jpg`,
  'wrist-craft': `${IMG}/tennis.jpg`,
};

const CATEGORIES = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'];
const ROMAN = ['I', 'II', 'III', 'IV'];
const DEMO_SHIPPING = 2500;
const FREE_SHIPPING_AT = 150000;

const itemImg = (item: { id: string }) => ITEM_IMG[item.id] ?? `${IMG}/ring.jpg`;

/* -------------------------------------------------------------------------- */
/*  Chrome                                                                    */
/* -------------------------------------------------------------------------- */

function JewelleryHeader() {
  const count = useJewelleryCart((s) => s.items.reduce((a, b) => a + b.quantity, 0));
  return (
    <SiteHeader
      brandName="Aurelle"
      categoryName="Fine Jewels"
      mark="jewellery"
      homePath="/jewellery"
      nav={[
        { label: 'Collections', to: '/jewellery/collections' },
        { label: 'Shop', to: '/jewellery/shop' },
        { label: 'Bespoke', to: '/jewellery/custom' },
      ]}
      secondaryNav={[
        { label: 'Maison', to: '/jewellery/about' },
        { label: 'Contact', to: '/jewellery/contact' },
      ]}
      center
      announcement="Fine Jewellery Showcase · Fictional Pieces · Complimentary Demo Delivery Over PKR 150,000"
      cartPath="/jewellery/cart"
      cartCount={count}
      cta={{ label: 'Shop All', to: '/jewellery/shop' }}
      wordmarkClass="text-[21px] sm:text-[24px] tracking-[0.34em]"
    />
  );
}

function JewelleryFooter() {
  return (
    <SiteFooter
      brandName="Aurelle"
      categoryName="Fine Jewels"
      mark="jewellery"
      tagline="Quiet-luxury fine jewellery composed in deep emerald, champagne gold and ivory — an independent fictional maison presented as a living frontend demo."
      nav={[
        { label: 'Home', to: '/jewellery' },
        { label: 'The Collections', to: '/jewellery/collections' },
        { label: 'All 20 Pieces', to: '/jewellery/shop' },
        { label: 'Bespoke Commissions', to: '/jewellery/custom' },
        { label: 'The Maison', to: '/jewellery/about' },
        { label: 'Private Concierge', to: '/jewellery/contact' },
      ]}
      secondaryNav={[
        { label: 'Shopping Selection', to: '/jewellery/cart' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Fictional jewellery maison demonstration inside KH Digital Showroom. Every piece, material, price and policy is sample data. No gemstone certification or authenticity claims are made."
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Atoms                                                                     */
/* -------------------------------------------------------------------------- */

function ProductCard({ item, priority = false }: { item: (typeof JEWELLERY_ITEMS)[number]; priority?: boolean }) {
  return (
    <Link
      to={`/jewellery/product/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors duration-300 hover:border-[var(--ik-accent)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--ik-surface-2)]">
        <img
          src={itemImg(item)}
          alt={`${item.name} — ${item.mat}`}
          loading={priority ? 'eager' : 'lazy'}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#08140F]/70 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#F4ECDD] backdrop-blur">
          {item.cat}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
        <div>
          <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">{item.mat}</p>
          <h3 className="ik-display mt-1.5 text-[1.45rem] leading-[1.05]">{item.name}</h3>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-3.5">
          <span className="text-[13px] font-semibold tabular-nums">{formatPKR(item.price)}</span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ik-line)] transition-all group-hover:border-[var(--ik-accent)] group-hover:bg-[var(--ik-accent)] group-hover:text-[var(--ik-accent-ink)]">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function SectionTitle({
  eyebrow,
  title,
  link,
  linkLabel,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  link?: string;
  linkLabel?: string;
  center?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-4 ${center ? 'items-center text-center' : 'justify-between sm:flex-row sm:items-end'}`}>
      <div className={center ? 'mx-auto' : ''}>
        <p className={`ik-eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</p>
        <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.02] sm:text-5xl lg:text-[3.4rem]">{title}</h2>
      </div>
      {link && linkLabel && (
        <Link to={link} className="ik-link shrink-0">
          {linkLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function GoldRule() {
  return (
    <div className="flex items-center justify-center gap-3 py-10" aria-hidden="true">
      <span className="h-px w-16 bg-[var(--ik-line)]" />
      <span className="inline-block h-1.5 w-1.5 rotate-45 border border-[var(--ik-accent)]" />
      <span className="h-px w-16 bg-[var(--ik-line)]" />
    </div>
  );
}

function PriceRow({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ik-muted)]">{children}</p>;
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function JewelleryHome() {
  const featured = ['jw-01', 'jw-06', 'jw-11', 'jw-16']
    .map((id) => JEWELLERY_ITEMS.find((i) => i.id === id)!)
    .filter(Boolean);

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        <div className="ik-wrap pb-10 pt-14 text-center sm:pt-20 lg:pb-14">
          <p className="ik-eyebrow ik-rise justify-center">Quiet Luxury · Fictional Maison · Est. Demo</p>
          <h1 className="ik-display ik-rise ik-rise-1 mx-auto mt-6 max-w-5xl text-[3.4rem] leading-[0.95] sm:text-[5.2rem] lg:text-[6.4rem]">
            Sculpted gold &<br />
            <span className="italic text-[var(--ik-accent-text)]">timeless</span> restraint.
          </h1>
          <p className="ik-rise ik-rise-2 mx-auto mt-6 max-w-xl text-[15px] leading-relaxed ik-muted">
            Twenty fictional pieces across four fine collections — composed in deep emerald, champagne gold and
            quiet ivory. Open any creation to inspect it with the interactive zoom lens.
          </p>
          <div className="ik-rise ik-rise-2 mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/jewellery/shop" className="ik-btn ik-btn-lg">
              Explore 20 Pieces
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/jewellery/custom" className="ik-btn ik-btn-lg ik-btn-outline">
              Bespoke Inquiry
            </Link>
          </div>
        </div>

        <div className="ik-wrap relative pb-6">
          <div className="relative overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
            <img
              src={`${IMG}/hero.jpg`}
              alt="Aurelle Fine Jewels editorial portrait wearing layered fine jewellery"
              className="aspect-[16/11] w-full object-cover sm:aspect-[21/9]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            <div className="absolute inset-x-4 bottom-4 flex flex-col justify-between gap-3 text-[#F4ECDD] sm:inset-x-8 sm:bottom-7 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#E2C48B]">Campaign 01 · Demo Editorial</p>
                <p className="ik-display mt-1.5 text-3xl leading-none sm:text-4xl">The Emerald Hour</p>
              </div>
              <Link
                to="/jewellery/collections"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-white/40 bg-black/30 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur transition-colors hover:bg-black/55"
              >
                View Collections <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={['18k Gold Tone', 'Solitaires', 'Pearls', 'Emeralds', 'Hinged Cuffs', 'Bespoke Commissions']} />

      {/* ── Collections ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <SectionTitle
            center
            eyebrow="Four chapters of light"
            title={
              <>
                The <span className="italic text-[var(--ik-accent-text)]">collections.</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JEWELLERY_COLLECTIONS.map((col, idx) => (
              <Link
                key={col.slug}
                to={`/jewellery/shop?cat=${col.cat}`}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-band)] p-6 text-[var(--ik-band-ink)]"
              >
                <img
                  src={COLLECTION_IMG[col.slug]}
                  alt={`${col.name} collection`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.06] group-hover:opacity-95"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
                <div className="relative">
                  <p className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.24em] text-[#E2C48B]">
                    <span>Chapter {ROMAN[idx]}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </p>
                  <h3 className="ik-display mt-2 text-[2rem] leading-none text-[#F7F0E2]">{col.name}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/70">{col.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured pieces ── */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="Signature creations"
            title={
              <>
                Pieces of the <span className="italic text-[var(--ik-accent-text)]">season.</span>
              </>
            }
            link="/jewellery/shop"
            linkLabel="Browse all 20"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {featured.map((item, i) => (
              <ProductCard key={item.id} item={item} priority={i < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* ── The Maison ── */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-[var(--ik-radius)] border border-white/15">
                <img
                  src={`${IMG}/hand.jpg`}
                  alt="Close-up of a hand wearing Aurelle fine gold jewellery"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover sm:aspect-[5/5]"
                />
              </div>
              <div className="absolute -bottom-5 -right-2 hidden rounded-[var(--ik-radius)] border border-[#D8B77A]/40 bg-[#08140F] px-6 py-5 sm:block">
                <p className="ik-display text-4xl leading-none text-[#E2C48B]">20</p>
                <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.22em] text-white/55">Demo creations</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Inside the maison</p>
            <h2 className="ik-display mt-4 text-4xl leading-[0.98] sm:text-5xl lg:text-[3.9rem]">
              Metal shaped with <span className="italic text-[#E2C48B]">patience,</span> not noise.
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed opacity-70">
              Aurelle Fine Jewels is a fictional quiet-luxury maison composed around restraint: balanced
              silhouettes, warm gold tones and stones that catch the light quietly. Every piece, material and
              price on this site is illustrative sample content.
            </p>
            <dl className="mt-9 grid gap-6 border-t border-white/15 pt-7 sm:grid-cols-3">
              {[
                ['01', 'Drawn first', 'Every silhouette begins as a pencil sketch, never a template.'],
                ['02', 'Set by hand', 'Stones are placed for balance and daily wearability (demo copy).'],
                ['03', 'Finished soft', 'Edges are polished for comfort against skin all day.'],
              ].map(([n, t, d]) => (
                <div key={n}>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E2C48B]">{n}</dt>
                  <dd className="ik-display mt-2 text-xl leading-none">{t}</dd>
                  <dd className="mt-2 text-xs leading-relaxed opacity-60">{d}</dd>
                </div>
              ))}
            </dl>
            <Link to="/jewellery/about" className="ik-btn ik-btn-paper mt-9">
              Read the Maison Story
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Bespoke ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <div className="grid items-center gap-8 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-8">
              <p className="ik-eyebrow">Bespoke commissions · Demo</p>
              <h2 className="ik-display mt-4 text-3xl leading-[0.98] sm:text-5xl">
                A piece only <span className="italic text-[var(--ik-accent-text)]">you</span> could imagine.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed ik-muted">
                Share an occasion, a silhouette, a metal tone and a budget — the atelier will sketch a fictional
                commission proposal for you.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <Link to="/jewellery/custom" className="ik-btn w-full">
                Begin a Bespoke Inquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/jewellery/collections" className="ik-btn ik-btn-outline w-full">Browse Collections</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Shop                                                                      */
/* -------------------------------------------------------------------------- */

function JewelleryShop() {
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') ?? 'All';
  const list = useMemo(
    () => JEWELLERY_ITEMS.filter((i) => cat === 'All' || i.cat === cat),
    [cat]
  );

  const setCat = (c: string) => {
    if (c === 'All') setParams({}, { replace: true });
    else setParams({ cat: c }, { replace: true });
  };

  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap text-center">
          <p className="ik-eyebrow justify-center">The fine collection · {JEWELLERY_ITEMS.length} demo pieces</p>
          <h1 className="ik-display mt-4 text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
            Shop <span className="italic text-[var(--ik-accent-text)]">Aurelle.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Filter by form — rings, necklaces, ear sculptures and wrist pieces. Each creation opens into a closer
            inspection with zoom, wishlist and demo cart.
          </p>
        </div>
      </section>

      <section className="ik-wrap py-10 md:py-14">
        <div className="flex flex-col items-center gap-5">
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter jewellery by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`ik-chip ${cat === c ? 'ik-chip-active' : ''}`}
              >
                {c}
                <span className="opacity-55 tabular-nums">
                  {c === 'All' ? JEWELLERY_ITEMS.length : JEWELLERY_ITEMS.filter((i) => i.cat === c).length}
                </span>
              </button>
            ))}
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] ik-muted" role="status">
            Showing {list.length} of {JEWELLERY_ITEMS.length} fictional creations
          </p>
        </div>

        {list.length === 0 ? (
          <div className="mt-10 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-20 text-center">
            <p className="ik-display text-4xl">No pieces in this chapter yet.</p>
            <button type="button" onClick={() => setCat('All')} className="ik-btn mt-6">View all pieces</button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {list.map((item, i) => (
              <ProductCard key={item.id} item={item} priority={i < 4} />
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
          <div>
            <p className="ik-eyebrow">Not sure of your size?</p>
            <h2 className="ik-display mt-2 text-3xl leading-none">Ask the private concierge.</h2>
          </div>
          <Link to="/jewellery/contact" className="ik-btn">
            Contact Concierge <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Product detail                                                            */
/* -------------------------------------------------------------------------- */

function JewelleryDetail() {
  const { slug } = useParams();
  const item = JEWELLERY_ITEMS.find((i) => i.slug === slug);
  const addItem = useJewelleryCart((s) => s.addItem);

  const [zoom, setZoom] = useState(false);
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  if (!item) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Not in the vault</p>
        <h1 className="ik-display mt-3 text-5xl">Piece not found</h1>
        <Link to="/jewellery/shop" className="ik-btn mt-7">Back to the collection</Link>
      </div>
    );
  }

  const collection = JEWELLERY_COLLECTIONS.find((c) => c.slug === item.col);
  const related = JEWELLERY_ITEMS.filter((i) => i.col === item.col && i.id !== item.id).slice(0, 3);

  const handleAdd = () => {
    addItem(
      {
        productId: item.id,
        slug: item.slug,
        name: item.name,
        image: itemImg(item),
        price: item.price,
        variantLabel: item.mat,
      },
      qty
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2600);
  };

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/jewellery" className="hover:text-[var(--ik-ink)]">Maison</Link>
          <span>/</span>
          <Link to="/jewellery/shop" className="hover:text-[var(--ik-ink)]">Shop</Link>
          <span>/</span>
          <Link to={`/jewellery/shop?cat=${item.cat}`} className="hover:text-[var(--ik-ink)]">{item.cat}</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{item.name}</span>
        </div>
      </div>

      <section className="ik-wrap grid gap-10 py-10 lg:grid-cols-12 lg:gap-14 lg:py-16">
        {/* Zoomable image */}
        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={() => setZoom((z) => !z)}
            aria-pressed={zoom}
            aria-label={zoom ? `Reset zoom on ${item.name}` : `Zoom in on ${item.name}`}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[#08140F] text-left"
          >
            <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[5/5]">
              <img
                src={itemImg(item)}
                alt={`${item.name} — ${item.mat}`}
                className={`h-full w-full object-cover transition-transform duration-500 ease-out ${zoom ? 'scale-[1.7]' : 'scale-100'}`}
              />
            </div>
            <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-[#08140F]/75 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#E2C48B] backdrop-blur">
              <span>{item.cat} · Aurelle</span>
              <span className="inline-flex items-center gap-1.5"><ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />{zoom ? 'Zoomed' : 'Zoom Lens'}</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#08140F]/80 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4ECDD] backdrop-blur">
              <span>{zoom ? 'Click to reset zoom' : 'Click to inspect the detail'}</span>
              <span className="opacity-60">Demo image</span>
            </div>
          </button>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[itemImg(item), `${IMG}/model.jpg`, `${IMG}/bracelet.jpg`].map((src, i) => (
              <div key={i} className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
                <img src={src} alt={`${item.name} editorial styling view ${i + 1}`} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="ik-eyebrow">{collection?.name} · Demo piece</p>
            <h1 className="ik-display mt-4 text-[2.9rem] leading-[0.95] sm:text-5xl">{item.name}</h1>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ik-muted)]">{item.mat}</p>
            <p className="mt-5 text-2xl font-semibold tabular-nums text-[var(--ik-accent-text)]">
              {formatPKR(item.price)}
              <span className="ml-2 text-[11px] font-bold uppercase tracking-[0.16em] ik-muted">Demo price</span>
            </p>
            <p className="mt-5 text-[15px] leading-relaxed ik-muted">{item.desc}</p>
            <p className="mt-3 text-xs leading-relaxed ik-muted">
              Note: Fictional showcase creation. No gemstone certification, carat weight or authenticity claims
              are made on this demonstration page.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex min-h-[50px] items-center rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="flex h-[48px] w-11 items-center justify-center">
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="w-8 text-center text-sm font-bold tabular-nums" aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity" className="flex h-[48px] w-11 items-center justify-center">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <button type="button" onClick={handleAdd} className="ik-btn ik-btn-lg min-w-[210px] flex-1">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {added ? 'Added to Selection' : 'Add to Demo Cart'}
              </button>
              <button
                type="button"
                onClick={() => setWished((w) => !w)}
                aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={wished}
                className={`inline-flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[max(2px,calc(var(--ik-radius)-2px))] border transition-colors ${
                  wished
                    ? 'border-[var(--ik-accent)] bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                    : 'border-[var(--ik-line)] text-[var(--ik-ink)] hover:border-[var(--ik-accent)]'
                }`}
              >
                <Heart className={`h-[18px] w-[18px] ${wished ? 'fill-current' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <Link to="/jewellery/cart" className="ik-link">
                View shopping selection
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <span className="ik-muted">{wished ? 'Saved to demo wishlist' : 'Wishlist saved for this visit'}</span>
            </div>

            <div className="mt-8 divide-y divide-[var(--ik-line)] border-y border-[var(--ik-line)]">
              {[
                ['Composition & finish', `${item.mat}. Hand-polished edges and a satin interior finish (demo copy).`],
                ['Presentation', 'Arrives in a fictional emerald keepsake box with a sample care card. Demo only — not shipped.'],
                ['Demo delivery', `Complimentary sample delivery over ${formatPKR(FREE_SHIPPING_AT)}; otherwise ${formatPKR(DEMO_SHIPPING)} demo fee.`],
                ['Bespoke variation', 'This silhouette can be adapted in metal tone or proportion through the bespoke inquiry.'],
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

            <Link to="/jewellery/custom" className="ik-btn ik-btn-outline mt-7 w-full">
              Request Bespoke Consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
          <div className="ik-wrap">
            <SectionTitle
              eyebrow={`More from ${collection?.name}`}
              title={
                <>
                  Complete the <span className="italic text-[var(--ik-accent-text)]">story.</span>
                </>
              }
              link={`/jewellery/shop?cat=${item.cat}`}
              linkLabel="View chapter"
            />
            <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
              {related.map((r) => (
                <ProductCard key={r.id} item={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Collections                                                               */
/* -------------------------------------------------------------------------- */

function JewelleryCollections() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] py-14 md:py-20">
        <div className="ik-wrap text-center">
          <p className="ik-eyebrow justify-center">Four seasonal worlds</p>
          <h1 className="ik-display mx-auto mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">
            The <span className="italic text-[var(--ik-accent-text)]">collections.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Each chapter begins with a feeling — a stone, a light, an hour of the evening — then works backward to
            the metal. Choose a world to filter the shop.
          </p>
          <GoldRule />
        </div>
      </section>

      <section className="ik-wrap py-6 md:py-10">
        <div className="space-y-6">
          {JEWELLERY_COLLECTIONS.map((col, idx) => {
            const count = JEWELLERY_ITEMS.filter((i) => i.col === col.slug).length;
            return (
              <Link
                key={col.slug}
                to={`/jewellery/shop?cat=${col.cat}`}
                className="group grid overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)] md:grid-cols-12"
              >
                <div className={`relative overflow-hidden md:col-span-5 ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                  <img
                    src={COLLECTION_IMG[col.slug]}
                    alt={`${col.name} collection`}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] md:aspect-auto md:min-h-[320px]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E2C48B] backdrop-blur">
                    Chapter {ROMAN[idx]}
                  </span>
                </div>
                <div className="flex flex-col justify-between gap-6 p-7 md:col-span-7 md:p-10">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">
                      {count} sample creations · {col.cat}
                    </p>
                    <h2 className="ik-display mt-2 text-[2.5rem] leading-none sm:text-5xl">{col.name}</h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed ik-muted">{col.desc}</p>
                  </div>
                  <span className="ik-link w-fit">
                    Shop {col.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="ik-wrap pb-16 pt-10 md:pb-24">
        <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-7 text-center sm:p-10">
          <p className="ik-eyebrow justify-center">The bespoke route</p>
          <h2 className="ik-display mx-auto mt-3 max-w-2xl text-3xl leading-[0.98] sm:text-5xl">
            Nothing here quite right? Let&apos;s draw <span className="italic text-[var(--ik-accent-text)]">yours.</span>
          </h2>
          <Link to="/jewellery/custom" className="ik-btn mt-6">
            Start a Bespoke Inquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cart                                                                      */
/* -------------------------------------------------------------------------- */

function JewelleryCart() {
  const { items, updateQty, removeItem, subtotal, clear } = useJewelleryCart();
  const sub = subtotal();
  const shipping = sub === 0 || sub >= FREE_SHIPPING_AT ? 0 : DEMO_SHIPPING;
  const total = sub + shipping;

  const inquiry = buildDemoInquiryUrl(
    `AURELLE FINE JEWELS (selection: ${items.map((i) => `${i.quantity}x ${i.name}`).join(', ') || 'none'}; demo total ${formatPKR(total)})`,
    'Jewellery'
  );

  return (
    <div className="ik-wrap py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="ik-eyebrow">Your private selection</p>
          <h1 className="ik-display mt-3 text-5xl leading-[0.94] sm:text-6xl">
            Shopping <span className="italic text-[var(--ik-accent-text)]">selection.</span>
          </h1>
        </div>
        <Link to="/jewellery/shop" className="ik-link">
          Continue browsing <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-20 text-center">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ik-surface-2)]">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="ik-display mt-5 text-4xl">Your selection is empty.</p>
          <p className="mx-auto mt-3 max-w-sm text-sm ik-muted">Emerald, gold and pearl pieces are waiting in the demo collection.</p>
          <Link to="/jewellery/shop" className="ik-btn mt-6">Explore the Collection <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {items.map((item) => (
              <div key={item.key} className="flex flex-wrap items-center gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 sm:flex-nowrap sm:p-5">
                <div className="h-28 w-24 shrink-0 overflow-hidden rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)]">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-[10px] uppercase tracking-widest ik-muted">Aurelle</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <Link to={`/jewellery/product/${item.slug}`} className="ik-display block text-[1.7rem] leading-tight hover:text-[var(--ik-accent-text)]">
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs ik-muted">{item.variantLabel}</p>
                  <p className="mt-2 text-sm font-semibold tabular-nums">{formatPKR(item.price)}</p>
                </div>
                <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
                  <div className="flex items-center rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                    <button type="button" onClick={() => updateQty(item.key, item.quantity - 1)} aria-label={`Decrease quantity of ${item.name}`} className="flex h-10 w-9 items-center justify-center">
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-7 text-center text-xs font-bold tabular-nums">{item.quantity}</span>
                    <button type="button" onClick={() => updateQty(item.key, item.quantity + 1)} aria-label={`Increase quantity of ${item.name}`} className="flex h-10 w-9 items-center justify-center">
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <button type="button" onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`} className="flex h-10 w-10 items-center justify-center rounded-[var(--ik-radius)] border border-[var(--ik-line)] text-[var(--ik-accent-text)] transition-colors hover:border-[var(--ik-accent)]">
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
            <button type="button" onClick={clear} className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ik-muted)] underline underline-offset-4 hover:text-[var(--ik-ink)]">
              Empty selection
            </button>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7">
              <h2 className="ik-display text-3xl">Selection summary</h2>
              <dl className="mt-6 space-y-3 border-t border-[var(--ik-line)] pt-5 text-sm">
                <div className="flex justify-between"><dt className="ik-muted">Demo subtotal</dt><dd className="font-semibold tabular-nums">{formatPKR(sub)}</dd></div>
                <div className="flex justify-between"><dt className="ik-muted">Demo delivery</dt><dd className="font-semibold tabular-nums">{shipping === 0 ? 'Complimentary' : formatPKR(shipping)}</dd></div>
                <div className="flex justify-between border-t border-[var(--ik-line)] pt-4 text-lg font-bold"><dt>Demo total</dt><dd className="tabular-nums">{formatPKR(total)}</dd></div>
              </dl>
              <p className="mt-3 text-[11px] leading-relaxed ik-muted">
                {sub < FREE_SHIPPING_AT
                  ? `Add ${formatPKR(FREE_SHIPPING_AT - sub)} more for complimentary demo delivery.`
                  : 'Your demo selection qualifies for complimentary delivery.'}
              </p>
              <a href={inquiry} target="_blank" rel="noopener noreferrer" className="ik-btn mt-6 w-full">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Inquire via WhatsApp Concierge
              </a>
              <Link to="/jewellery/shop" className="ik-btn ik-btn-outline mt-3 w-full">Keep Browsing</Link>
              <p className="mt-4 text-center text-[11px] leading-relaxed ik-muted">
                Demo only — no online payment is collected. The concierge button opens a pre-filled WhatsApp
                message for a real-world discussion.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Bespoke inquiry                                                           */
/* -------------------------------------------------------------------------- */

const BESPOKE_STEPS = [
  { n: '01', title: 'Consultation', text: 'A private conversation about occasion, silhouette, metal tone and budget.' },
  { n: '02', title: 'Sketch', text: 'Hand-drawn concept studies and a rough stone or pearl arrangement.' },
  { n: '03', title: 'Hand-finish', text: 'Wax model, setting and polishing — every stage shared with you (demo copy).' },
  { n: '04', title: 'Presentation', text: 'The finished commission is presented in the Aurelle emerald keepsake box.' },
];

function JewelleryCustom() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState('Ring');
  const [budget, setBudget] = useState('PKR 100,000 - 250,000');
  const [notes, setNotes] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !isValidPakistaniPhone(phone)) {
      setErr('Please provide your name and a valid Pakistani mobile (03XXXXXXXXX).');
      return;
    }
    setErr('');
    setSent(true);
  };

  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap text-center">
          <p className="ik-eyebrow justify-center">Bespoke commissions · Demo inquiry</p>
          <h1 className="ik-display mx-auto mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">
            Composed for <span className="italic text-[var(--ik-accent-text)]">one.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Share a few details and the atelier will prepare a fictional bespoke proposal. Nothing is submitted
            to a backend.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-8 py-12 lg:grid-cols-12 md:py-16">
        <div className="lg:col-span-7">
          {sent ? (
            <div className="rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-8 text-center sm:p-12">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5 justify-center">Demo inquiry prepared</p>
              <h2 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">
                Thank you, {name.split(' ')[0]}. <span className="italic">Nothing was sent.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed ik-muted">
                This is a demonstration only. Your fictional request for a <strong className="text-[var(--ik-ink)]">{type}</strong> within{' '}
                <strong className="text-[var(--ik-ink)]">{budget}</strong> was not stored or transmitted.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href={buildDemoInquiryUrl(`AURELLE FINE JEWELS (Bespoke ${type}, ${budget}${notes ? ` — ${notes.slice(0, 80)}` : ''})`, 'Jewellery')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ik-btn"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Continue on WhatsApp
                </a>
                <button type="button" onClick={() => { setSent(false); setName(''); setPhone(''); setNotes(''); }} className="ik-btn ik-btn-outline">
                  Start Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
              <p className="ik-eyebrow">Brief the atelier</p>
              <h2 className="ik-display mt-3 text-4xl leading-none">Tell us what you imagine.</h2>
              {err && (
                <p role="alert" className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">
                  {err}
                </p>
              )}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="jw-name" className="ik-label">Full name *</label>
                  <input id="jw-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mahnoor Ali" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="jw-phone" className="ik-label">Pakistani mobile *</label>
                  <input id="jw-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="jw-type" className="ik-label">Commission type</label>
                  <select id="jw-type" value={type} onChange={(e) => setType(e.target.value)} className="ik-input">
                    {['Ring', 'Necklace', 'Earrings', 'Bracelet', 'Bridal Set'].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="jw-budget" className="ik-label">Indicative budget</label>
                  <select id="jw-budget" value={budget} onChange={(e) => setBudget(e.target.value)} className="ik-input">
                    {['PKR 50,000 - 100,000', 'PKR 100,000 - 250,000', 'PKR 250,000 - 500,000', 'PKR 500,000+'].map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="jw-notes" className="ik-label">Your vision</label>
                <textarea
                  id="jw-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe your preferred silhouette, metal tone, stone, or occasion (optional)"
                  className="ik-input resize-y"
                />
              </div>
              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                Prepare Demo Inquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demo only — no request is stored, submitted or shared.
              </p>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5">
          <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
            <img src={`${IMG}/emerald.jpg`} alt="Emerald and gold jewellery detail" className="aspect-[4/3] w-full object-cover" />
            <div className="p-6 sm:p-7">
              <p className="ik-eyebrow">The bespoke journey</p>
              <ol className="mt-5 space-y-5">
                {BESPOKE_STEPS.map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{s.n}</span>
                    <div>
                      <h3 className="text-sm font-bold">{s.title}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed ik-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-[var(--ik-line)] pt-4 text-[11px] leading-relaxed ik-muted">
                All bespoke timelines, materials and prices are fictional demonstration content.
              </p>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function JewelleryAbout() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] py-14 md:py-20">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow">The maison · Fictional craft story</p>
            <h1 className="ik-display mt-4 text-[3.4rem] leading-[0.9] sm:text-6xl lg:text-[5rem]">
              Made slowly. <span className="italic text-[var(--ik-accent-text)]">Worn for years.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed ik-muted">
              Aurelle Fine Jewels is a fictional quiet-luxury maison built for KH Digital Showroom. Its story is
              one of patience: a single sketch, a careful setting, a soft polish.
            </p>
          </div>
        </div>
      </section>

      <section className="ik-wrap grid gap-8 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-6">
          <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
            <img src={`${IMG}/model.jpg`} alt="Model wearing Aurelle fine jewellery pieces" className="aspect-[4/5] w-full object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-center gap-8 md:col-span-6">
          <div>
            <p className="ik-eyebrow">Our way of working</p>
            <h2 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">Four quiet convictions.</h2>
          </div>
          <ul className="space-y-5">
            {[
              ['01', 'Restraint over noise', 'A piece should feel complete before a single extra stone is considered.'],
              ['02', 'Comfort as luxury', 'Every edge is softened and every weight balanced for real, daily wear.'],
              ['03', 'Light, not glare', 'Warm gold tones and satin finishes let stones speak in a whisper.'],
              ['04', 'Honest demonstration', 'This is a fictional showcase — no certifications or real inventory claims are made.'],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-4 border-b border-[var(--ik-line)] pb-5 last:border-0">
                <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</span>
                <div>
                  <h3 className="text-sm font-bold">{t}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed ik-muted">{d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link to="/jewellery/shop" className="ik-btn">Explore the Collection <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/jewellery/custom" className="ik-btn ik-btn-outline">Bespoke Inquiry</Link>
          </div>
        </div>
      </section>

      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)] justify-center">Inside the atelier</p>
            <h2 className="ik-display mt-4 text-4xl leading-[0.98] sm:text-5xl">
              From a pencil line to a <span className="italic text-[#E2C48B]">promise.</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {[
              ['01', 'Draw', 'Silhouettes are sketched by hand, balanced for proportion and drape.'],
              ['02', 'Cast', 'Demo metal is shaped and refined across several finishing passes.'],
              ['03', 'Set', 'Each accent stone or pearl is positioned for harmony and security.'],
              ['04', 'Polish', 'Final polish, inspection and presentation in the emerald box.'],
            ].map(([n, t, d]) => (
              <div key={n} className="border-t border-white/15 pt-5">
                <p className="ik-display text-4xl leading-none text-[#E2C48B] tabular-nums">{n}</p>
                <h3 className="ik-display mt-3 text-2xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-65">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/jewellery/contact" className="ik-btn ik-btn-paper">
              Speak With the Concierge <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function JewelleryContact() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap text-center">
          <p className="ik-eyebrow justify-center">Private client care · Demo desk</p>
          <h1 className="ik-display mx-auto mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl">
            The private <span className="italic text-[var(--ik-accent-text)]">concierge.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            For sizing guidance, a fictional commission, or to ask about building a jewellery maison website of
            your own — the concierge is one message away.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-8 py-12 md:grid-cols-12 md:py-16">
        <div className="space-y-4 md:col-span-5">
          <a href={BUSINESS_CONTACT.phoneHref} className="group flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ik-surface-2)]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-semibold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>
          <a href={BUSINESS_CONTACT.emailHref} className="group flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-semibold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>
          <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 text-sm ik-muted">
            <p className="font-bold text-[var(--ik-ink)]">Concierge hours (demo)</p>
            <p className="mt-2">Monday – Saturday · 11:00 AM – 8:00 PM PKT</p>
            <p className="mt-1">Private appointments · Karachi · Lahore · Islamabad</p>
            <p className="mt-3 text-xs">Fictional locations and hours for demonstration purposes.</p>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="flex h-full flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
            <img src={`${IMG}/layered.jpg`} alt="Layered Aurelle necklaces detail" loading="lazy" className="max-h-72 w-full object-cover" />
            <div className="p-7 sm:p-9">
              <p className="ik-eyebrow">Begin a conversation</p>
              <h2 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">Every piece starts with a question.</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Ask about sizing, styling, a fictional bespoke commission, or a jewellery website like this for
                your own brand. We usually reply within one working day.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={buildDemoInquiryUrl('AURELLE FINE JEWELS', 'Jewellery')} target="_blank" rel="noopener noreferrer" className="ik-btn">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Open WhatsApp
                </a>
                <Link to="/jewellery/custom" className="ik-btn ik-btn-outline">Bespoke Inquiry</Link>
                <Link to="/jewellery/shop" className="ik-btn ik-btn-outline">Back to Shop</Link>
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

export default function JewelleryIndustryRoute() {
  return (
    <IndustryShell brandId="jewellery" brandName="AURELLE FINE JEWELS" categoryName="Jewellery">
      <JewelleryHeader />
      <main>
        <Routes>
          <Route index element={<JewelleryHome />} />
          <Route path="shop" element={<JewelleryShop />} />
          <Route path="product/:slug" element={<JewelleryDetail />} />
          <Route path="collections" element={<JewelleryCollections />} />
          <Route path="cart" element={<JewelleryCart />} />
          <Route path="custom" element={<JewelleryCustom />} />
          <Route path="about" element={<JewelleryAbout />} />
          <Route path="contact" element={<JewelleryContact />} />
        </Routes>
      </main>
      <JewelleryFooter />
    </IndustryShell>
  );
}
