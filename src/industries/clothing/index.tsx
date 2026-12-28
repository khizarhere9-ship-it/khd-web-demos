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
  Search,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { SiteFooter, SiteHeader, Marquee } from '../../shared/industry/IndustryKit';
import { formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  buildWhatsAppUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';
import {
  CLOTHING_COLLECTIONS,
  CLOTHING_PRODUCTS,
  ClothingCollection,
  ClothingProduct,
  LOOKBOOK_HOTSPOTS,
} from './data';
import { useClothingCart } from './cart';

/* ---------- Local editorial photography mapping (demo catalogue) ---------- */
const PRODUCT_IMAGES: Record<string, string> = {
  'cl-01': '/assets/industries/clothing/editorial-blue.jpg',
  'cl-02': '/assets/industries/clothing/editorial-ivory.jpg',
  'cl-03': '/assets/industries/clothing/p-trouser.jpg',
  'cl-04': '/assets/industries/clothing/editorial-red.jpg',
  'cl-05': '/assets/industries/clothing/editorial-ivory.jpg',
  'cl-06': '/assets/industries/clothing/p-coat.jpg',
  'cl-07': '/assets/industries/clothing/p-trouser.jpg',
  'cl-08': '/assets/industries/clothing/p-knit.jpg',
  'cl-09': '/assets/industries/clothing/p-coat.jpg',
  'cl-10': '/assets/industries/clothing/p-rail.jpg',
  'cl-11': '/assets/industries/clothing/p-knit.jpg',
  'cl-12': '/assets/industries/clothing/p-trouser.jpg',
  'cl-13': '/assets/industries/clothing/p-coat.jpg',
  'cl-14': '/assets/industries/clothing/editorial-ivory.jpg',
  'cl-15': '/assets/industries/clothing/editorial-blue.jpg',
  'cl-16': '/assets/industries/clothing/p-rail.jpg',
  'cl-17': '/assets/industries/clothing/p-yellow.jpg',
  'cl-18': '/assets/industries/clothing/p-knit.jpg',
  'cl-19': '/assets/industries/clothing/editorial-ivory.jpg',
  'cl-20': '/assets/industries/clothing/editorial-rose.jpg',
  'cl-21': '/assets/industries/clothing/editorial-blue.jpg',
  'cl-22': '/assets/industries/clothing/p-knit.jpg',
  'cl-23': '/assets/industries/clothing/editorial-red.jpg',
  'cl-24': '/assets/industries/clothing/p-floral.jpg',
};

const COLLECTION_IMAGES: Record<string, string> = {
  'autumn-tailoring': '/assets/industries/clothing/p-coat.jpg',
  'coastal-linen': '/assets/industries/clothing/editorial-ivory.jpg',
  'junior-atelier': '/assets/industries/clothing/editorial-rose.jpg',
  'nocturne-edit': '/assets/industries/clothing/editorial-red.jpg',
};

const productImage = (item: ClothingProduct) =>
  PRODUCT_IMAGES[item.id] ?? '/assets/industries/clothing/editorial-blue.jpg';

const NAV = [
  { label: 'Shop', to: '/clothing/shop' },
  { label: 'Collections', to: '/clothing/collections' },
  { label: 'About', to: '/clothing/about' },
];
const SECONDARY = [{ label: 'Contact', to: '/clothing/contact' }];

function ClothingHeader() {
  const count = useClothingCart((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  return (
    <SiteHeader
      brandName="Atelier Noir"
      categoryName="Clothing & Fashion"
      mark="clothing"
      homePath="/clothing"
      nav={NAV}
      secondaryNav={SECONDARY}
      center
      announcement="Demo Storefront — Fictional Pricing in PKR · Free Demo Shipping Over PKR 25,000"
      cartPath="/clothing/cart"
      cartCount={count}
      cta={{ label: 'Shop New In', to: '/clothing/shop?sort=newest' }}
      wordmarkClass="text-[19px] sm:text-[21px]"
    />
  );
}

function ClothingFooter() {
  return (
    <SiteFooter
      brandName="Atelier Noir"
      categoryName="Clothing & Fashion"
      mark="clothing"
      tagline="Quiet architectural tailoring for Pakistani climates and international wardrobes — an independent fashion house concept composed as a living storefront demo."
      nav={[
        { label: 'Home', to: '/clothing' },
        { label: 'Shop All (24 Pieces)', to: '/clothing/shop' },
        { label: 'Collections', to: '/clothing/collections' },
        { label: 'About', to: '/clothing/about' },
        { label: 'Shopping Bag', to: '/clothing/cart' },
        { label: 'Checkout (Demo)', to: '/clothing/checkout' },
      ]}
      secondaryNav={[
        { label: 'Contact', to: '/clothing/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Fictional luxury apparel demonstration built inside KH Digital Showroom. All garments, collections, prices and availability are sample data."
    />
  );
}

/* ---------- Product card & layout atoms ---------- */
function ProductCard({ item, priority = false }: { item: ClothingProduct; priority?: boolean }) {
  return (
    <Link
      to={`/clothing/product/${item.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors duration-300 hover:border-[var(--ik-accent)]"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--ik-surface-2)]">
        <img
          src={productImage(item)}
          alt={`${item.name} — ${item.alt}`}
          loading={priority ? 'eager' : 'lazy'}
          className="ik-img-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {item.isNew && <span className="ik-tag ik-tag-accent">New In</span>}
          {item.bestSeller && item.isNew === false && <span className="ik-tag">Best Seller</span>}
          {item.bestSeller && item.isNew === undefined && <span className="ik-tag">Best Seller</span>}
        </div>
        <span className="absolute bottom-3 left-3 rounded-full bg-[#171411]/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FBF8F2] backdrop-blur">
          {item.category}
        </span>
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-text)]">
            {item.fabric.split(',')[0].split('-')[0]}
          </p>
          <h3 className="ik-display mt-1.5 text-[21px] leading-[1.08]">{item.name}</h3>
          <p className="mt-2 text-[13px] font-bold text-[var(--ik-ink)] tabular-nums">{formatPKR(item.price)}</p>
        </div>
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--ik-line)] text-[var(--ik-ink)] transition-all duration-200 group-hover:border-[var(--ik-accent)] group-hover:bg-[var(--ik-accent)] group-hover:text-[var(--ik-accent-ink)]">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function SectionTitle({
  eyebrow,
  title,
  link,
  linkLabel,
}: {
  eyebrow: string;
  title: React.ReactNode;
  link?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="ik-eyebrow">{eyebrow}</p>
        <h2 className="ik-display mt-3 text-4xl sm:text-5xl lg:text-[3.5rem]">{title}</h2>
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

/* ---------- Home ---------- */
function ClothingHome() {
  const [activeSpot, setActiveSpot] = useState(LOOKBOOK_HOTSPOTS[0].slug);
  const spotItem = CLOTHING_PRODUCTS.find((p) => p.slug === activeSpot) ?? CLOTHING_PRODUCTS[0];
  const arrivals = CLOTHING_PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  const bestSellers = CLOTHING_PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <div>
      {/* ── Editorial Hero ── */}
      <section className="relative overflow-hidden border-b border-[var(--ik-line)]">
        <div className="ik-wrap grid items-center gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="ik-rise lg:col-span-6">
            <p className="ik-eyebrow">Autumn / Coastal Capsule · AW Demo</p>
            <h1 className="ik-display mt-5 text-[3.6rem] leading-[0.88] sm:text-[5.2rem] lg:text-[5.9rem]">
              Quiet form.
              <br />
              <span className="italic text-[var(--ik-accent-text)]">Structured</span> drape.
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed ik-muted">
              Tailored silhouettes crafted in breathable linen, brushed wool and matte silk — cut for Karachi
              evenings and unhurried travel. Every piece, price and fabric in this atelier is a fictional demo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/clothing/shop" className="ik-btn ik-btn-lg">
                Shop 24 Pieces
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/clothing/collections" className="ik-btn ik-btn-lg ik-btn-outline">
                View Collections
              </Link>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-[var(--ik-line)] pt-6">
              {[
                ['24', 'Demo pieces'],
                ['04', 'Seasonal edits'],
                ['PKR', 'Sample pricing'],
              ].map(([num, label]) => (
                <div key={label}>
                  <dt className="ik-display text-[30px] leading-none text-[var(--ik-ink)]">{num}</dt>
                  <dd className="mt-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] ik-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="ik-rise ik-rise-2 relative lg:col-span-6">
            <div className="relative ml-auto w-[86%] max-w-[480px]">
              <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] shadow-[0_36px_80px_-46px_rgba(35,26,22,0.55)]">
                <img
                  src="/assets/industries/clothing/editorial-saree.jpg"
                  alt="Atelier Noir editorial campaign — model in a richly draped traditional ensemble"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-6 w-[46%] overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-1.5 shadow-[0_26px_50px_-30px_rgba(35,26,22,0.5)] sm:-left-14">
                <img
                  src="/assets/industries/clothing/editorial-ivory.jpg"
                  alt="Atelier Noir ivory embroidered ensemble detail"
                  className="aspect-[3/4] w-full rounded-[1px] object-cover"
                />
              </div>
              <div className="absolute -right-3 top-8 hidden -rotate-90 text-[10px] font-bold uppercase tracking-[0.32em] ik-muted sm:block">
                Atelier Noir — Collection 01
              </div>
              <div className="absolute -top-4 right-4 rounded-full border border-[var(--ik-line)] bg-[var(--ik-surface)] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-ink)] shadow-sm sm:right-8">
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--ik-accent)]" />
                AW / Demo Lookbook
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee
        items={['Atelier Noir', 'Autumn Tailoring', 'Coastal Linen', 'Nocturne Edit', 'Junior Atelier']}
        className="text-[var(--ik-ink)]"
      />

      {/* ── Shoppable Lookbook (signature interaction) ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="The shoppable lookbook"
            title={
              <>
                Tap a <span className="italic text-[var(--ik-accent-text)]">hotspot.</span> Inspect the piece.
              </>
            }
            link="/clothing/shop"
            linkLabel="Shop all pieces"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="relative overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
                <img
                  src="/assets/industries/clothing/editorial-saree.jpg"
                  alt="Atelier Noir editorial lookbook — select a numbered hotspot to inspect a garment"
                  className="aspect-[16/11] w-full object-cover sm:aspect-[16/9]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
                {LOOKBOOK_HOTSPOTS.map((hs, idx) => {
                  const active = activeSpot === hs.slug;
                  return (
                    <button
                      key={hs.id}
                      type="button"
                      onClick={() => setActiveSpot(hs.slug)}
                      aria-label={`Inspect ${hs.label}`}
                      aria-pressed={active}
                      style={{ left: hs.x, top: hs.y }}
                      className={`absolute z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border px-2 py-2 text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur transition-all duration-200 sm:px-3 ${
                        active
                          ? 'scale-105 border-[#FFF8F2] bg-[#FFF8F2] text-[#231A16]'
                          : 'border-white/60 bg-black/35 text-white hover:bg-black/55'
                      }`}
                    >
                      <span
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] tabular-nums ${
                          active ? 'bg-[#9B4A3B] text-[#FFF8F2]' : 'bg-white/20 text-white'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="hidden sm:inline">{hs.label.split('· ')[1]}</span>
                    </button>
                  );
                })}
                <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2.5 rounded-full bg-black/45 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
                  <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#FFF8F2]" />
                  Lookbook 01 · Select a hotspot
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {LOOKBOOK_HOTSPOTS.map((hs) => (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => setActiveSpot(hs.slug)}
                    className={`ik-chip ${activeSpot === hs.slug ? 'ik-chip-active' : ''}`}
                  >
                    {hs.label}
                  </button>
                ))}
              </div>
            </div>

            <aside className="flex flex-col justify-between gap-6 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-bg-2,var(--ik-surface-2))] p-6 sm:p-8 lg:col-span-4">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">
                  Featured piece · {String(LOOKBOOK_HOTSPOTS.findIndex((h) => h.slug === spotItem.slug) + 1).padStart(2, '0')}
                </p>
                <h3 className="ik-display mt-3 text-[34px] leading-[1.02]">{spotItem.name}</h3>
                <p className="mt-3 text-sm leading-relaxed ik-muted">{spotItem.description}</p>
                <dl className="mt-6 space-y-3 border-t border-[var(--ik-line)] pt-5 text-[13px]">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[10.5px] font-bold uppercase tracking-[0.16em] ik-muted">Composition</dt>
                    <dd className="text-right font-semibold">{spotItem.fabric}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[10.5px] font-bold uppercase tracking-[0.16em] ik-muted">Sizes</dt>
                    <dd className="font-semibold">{spotItem.sizes.join(' · ')}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[10.5px] font-bold uppercase tracking-[0.16em] ik-muted">Demo price</dt>
                    <dd className="text-lg font-extrabold tabular-nums">{formatPKR(spotItem.price)}</dd>
                  </div>
                </dl>
              </div>
              <Link to={`/clothing/product/${spotItem.slug}`} className="ik-btn w-full">
                Inspect Piece
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* ── New Arrivals ── */}
      <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface)] py-16 md:py-24">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="Fresh off the rail"
            title={
              <>
                New <span className="italic text-[var(--ik-accent-text)]">arrivals</span>
              </>
            }
            link="/clothing/shop?sort=newest"
            linkLabel="Shop new in"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {arrivals.map((item, i) => (
              <ProductCard key={item.id} item={item} priority={i < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Collections ── */}
      <section className="ik-section border-t border-[var(--ik-line)]">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="Four seasonal worlds"
            title={
              <>
                The <span className="italic text-[var(--ik-accent-text)]">collections</span>
              </>
            }
            link="/clothing/collections"
            linkLabel="Explore collections"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLOTHING_COLLECTIONS.map((col, idx) => (
              <Link
                key={col.id}
                to={`/clothing/shop?collection=${col.slug}`}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[#1D1B1A] p-6 text-[#FBF4EB]"
              >
                <img
                  src={COLLECTION_IMAGES[col.slug]}
                  alt={`${col.name} collection from Atelier Noir`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
                <div className="relative">
                  <p className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                    <span>0{idx + 1} · {col.season}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </p>
                  <h3 className="ik-display mt-2 text-[30px] leading-none">{col.name}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/75">{col.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Atelier story strip ── */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-band)] text-[var(--ik-band-ink)]">
        <div className="ik-wrap grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-[var(--ik-radius)] border border-white/15">
              <img
                src="/assets/industries/clothing/editorial-rose.jpg"
                alt="Atelier Noir studio tailoring detail"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 hidden rounded-[var(--ik-radius)] border border-white/15 bg-[#231A16] p-5 sm:block">
              <p className="ik-display text-4xl leading-none text-[#E3B39F]">14</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">Day demo exchange</p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-10">
            <p className="ik-eyebrow">Inside the atelier</p>
            <h2 className="ik-display mt-4 text-4xl leading-[0.98] sm:text-5xl lg:text-[3.8rem]">
              Cloth chosen for how it <span className="italic text-[#E3B39F]">lives,</span> not just how it photographs.
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/70">
              Atelier Noir is a fictional fashion house composed around restraint: a tight palette of ink, ivory,
              clay and espresso, silhouettes cut with room to move, and collections that move from coastal linen
              mornings to structured evening tailoring.
            </p>
            <ul className="mt-8 grid gap-3 text-sm text-white/80 sm:grid-cols-2">
              {[
                'Fictional demo catalogue of 24 pieces',
                'Size & colour variants on every product',
                'Persistent demo shopping bag & checkout',
                'Free demo shipping over PKR 25,000',
              ].map((line) => (
                <li key={line} className="flex items-center gap-2.5">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E3B39F]" />
                  {line}
                </li>
              ))}
            </ul>
            <Link to="/clothing/about" className="ik-btn ik-btn-paper mt-9">
              Read our philosophy
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Best Sellers ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="Most requested in the demo"
            title={
              <>
                Best <span className="italic text-[var(--ik-accent-text)]">sellers</span>
              </>
            }
            link="/clothing/shop"
            linkLabel="Browse the full shop"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {bestSellers.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="ik-wrap mt-16 md:mt-24">
          <div className="grid items-center gap-8 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-8">
              <p className="ik-eyebrow">Your label, next</p>
              <h2 className="ik-display mt-4 text-3xl leading-[0.98] sm:text-5xl">
                Imagine this storefront dressed in <span className="italic text-[var(--ik-accent-text)]">your</span> collection.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed ik-muted">
                We rebuild the same level of craft around your own products, sizing, shipping rules and brand voice.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <a
                href={buildDemoInquiryUrl('ATELIER NOIR', 'Clothing & Fashion')}
                target="_blank"
                rel="noopener noreferrer"
                className="ik-btn w-full"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Discuss a fashion store
              </a>
              <Link to="/clothing/shop" className="ik-btn ik-btn-outline w-full">
                Continue browsing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- Shop ---------- */
function ClothingShop() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const cat = params.get('category') ?? 'All';
  const col = params.get('collection') ?? 'All';
  const sort = params.get('sort') ?? 'featured';

  const setParam = (key: string, val: string) => {
    const next = new URLSearchParams(params);
    if (!val || val === 'All') next.delete(key);
    else next.set(key, val);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = CLOTHING_PRODUCTS.filter((p) => {
      if (cat !== 'All' && p.category !== cat) return false;
      if (col !== 'All' && p.collectionSlug !== col) return false;
      if (!needle) return true;
      return (
        p.name.toLowerCase().includes(needle) ||
        p.fabric.toLowerCase().includes(needle) ||
        p.description.toLowerCase().includes(needle)
      );
    });
    return [...filtered].sort((a, b) => {
      if (sort === 'price_asc') return a.price - b.price;
      if (sort === 'price_desc') return b.price - a.price;
      if (sort === 'newest') return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
      return Number(Boolean(b.bestSeller)) - Number(Boolean(a.bestSeller));
    });
  }, [q, cat, col, sort]);

  const activeCol = CLOTHING_COLLECTIONS.find((c) => c.slug === col);

  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-12 md:py-16">
        <div className="ik-wrap">
          <p className="ik-eyebrow">The collection · {CLOTHING_PRODUCTS.length} demo pieces</p>
          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h1 className="ik-display text-5xl leading-[0.92] sm:text-6xl">
              Shop <span className="italic text-[var(--ik-accent-text)]">Atelier Noir</span>
            </h1>
            <p className="max-w-sm text-sm leading-relaxed ik-muted">
              {activeCol ? activeCol.description : 'Filter by category, search by cloth, or sort by price. Every garment is a fictional demonstration piece.'}
            </p>
          </div>
        </div>
      </section>

      <section className="ik-wrap py-10 md:py-14">
        <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 sm:p-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="relative w-full xl:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ik-muted" aria-hidden="true" />
              <label htmlFor="clothing-search" className="sr-only">Search garments</label>
              <input
                id="clothing-search"
                type="search"
                value={q}
                onChange={(e) => setParam('q', e.target.value)}
                placeholder="Search coat, linen, silk…"
                className="ik-input pl-10"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {['All', 'Women', 'Men', 'Kids', 'Seasonal'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setParam('category', c)}
                  aria-pressed={cat === c}
                  className={`ik-chip ${cat === c ? 'ik-chip-active' : ''}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="clothing-collection" className="text-[10.5px] font-bold uppercase tracking-[0.16em] ik-muted">
                Collection
              </label>
              <select
                id="clothing-collection"
                value={col}
                onChange={(e) => setParam('collection', e.target.value)}
                className="ik-input min-h-[38px] w-auto py-1.5 text-xs font-semibold"
              >
                <option value="All">All collections</option>
                {CLOTHING_COLLECTIONS.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
              <label htmlFor="clothing-sort" className="text-[10.5px] font-bold uppercase tracking-[0.16em] ik-muted">
                Sort
              </label>
              <select
                id="clothing-sort"
                value={sort}
                onChange={(e) => setParam('sort', e.target.value)}
                className="ik-input min-h-[38px] w-auto py-1.5 text-xs font-semibold"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm ik-muted tabular-nums" role="status">
            Showing <strong className="font-extrabold text-[var(--ik-ink)]">{list.length}</strong> of {CLOTHING_PRODUCTS.length} demo garments
            {activeCol && <span> in <strong className="text-[var(--ik-ink)]">{activeCol.name}</strong></span>}
          </p>
          {(q || cat !== 'All' || col !== 'All' || sort !== 'featured') && (
            <button
              type="button"
              onClick={() => setParams({}, { replace: true })}
              className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-text)] underline underline-offset-4"
            >
              Clear all filters
            </button>
          )}
        </div>

        {list.length === 0 ? (
          <div className="mt-8 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-20 text-center">
            <p className="ik-display text-4xl">No matching garments.</p>
            <p className="mx-auto mt-3 max-w-sm text-sm ik-muted">
              Try a different cloth or reset the filters to see all 24 demo pieces.
            </p>
            <button type="button" onClick={() => setParams({}, { replace: true })} className="ik-btn mt-6">
              Reset the shop
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {list.map((item, i) => (
              <ProductCard key={item.id} item={item} priority={i < 4} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* ---------- Product Detail ---------- */
function ClothingProductDetail() {
  const { slug } = useParams();
  const product = CLOTHING_PRODUCTS.find((p) => p.slug === slug);
  const addItem = useClothingCart((s) => s.addItem);

  const [size, setSize] = useState(product?.sizes[0] ?? '');
  const [color, setColor] = useState(product?.colors[0] ?? '');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Piece unavailable</p>
        <h1 className="ik-display mt-3 text-4xl">Product not found</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm ik-muted">This garment may have moved out of the demo catalogue.</p>
        <Link to="/clothing/shop" className="ik-btn mt-6">Back to shop</Link>
      </div>
    );
  }

  const handleAdd = () => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: productImage(product),
        price: product.price,
        variantLabel: `${size || product.sizes[0]} / ${color || product.colors[0]}`,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const collection = CLOTHING_COLLECTIONS.find((c) => c.slug === product.collectionSlug);
  const related = CLOTHING_PRODUCTS.filter((p) => p.collectionSlug === product.collectionSlug && p.id !== product.id).slice(0, 4);

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/clothing" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/clothing/shop" className="hover:text-[var(--ik-ink)]">Shop</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{product.name}</span>
        </div>
      </div>

      <section className="ik-wrap grid gap-10 py-10 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
            <img
              src={productImage(product)}
              alt={`${product.name} — ${product.alt}`}
              className="aspect-[4/5] w-full object-cover"
            />
            {product.isNew && <span className="ik-tag ik-tag-accent absolute left-4 top-4">New In</span>}
            <span className="absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
              {collection?.name} · Demo Piece
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[productImage(product), '/assets/industries/clothing/editorial-rose.jpg', '/assets/industries/clothing/p-accessories.jpg'].map((src, i) => (
              <div key={i} className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
                <img src={src} alt={`${product.name} editorial view ${i + 1}`} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="ik-eyebrow">{product.category} · {product.fabric}</p>
            <h1 className="ik-display mt-4 text-[2.8rem] leading-[0.95] sm:text-5xl">{product.name}</h1>
            <p className="mt-5 text-2xl font-extrabold tabular-nums">{formatPKR(product.price)}</p>
            <p className="mt-1 text-xs ik-muted">Demo price in PKR · incl. sample taxes</p>
            <p className="mt-5 text-[15px] leading-relaxed ik-muted">{product.description}</p>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <span className="ik-label mb-0">Select size</span>
                <span className="text-[11px] ik-muted">True to size (demo guide)</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    aria-pressed={(size || product.sizes[0]) === s}
                    className={`min-h-[42px] min-w-[52px] rounded-[var(--ik-radius)] border px-4 text-xs font-bold uppercase tracking-wider transition-colors ${
                      (size || product.sizes[0]) === s
                        ? 'border-[var(--ik-ink)] bg-[var(--ik-ink)] text-[var(--ik-bg)]'
                        : 'border-[var(--ik-line)] bg-[var(--ik-surface)] hover:border-[var(--ik-accent)]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <span className="ik-label">Colour</span>
              <div className="mt-1 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    aria-pressed={(color || product.colors[0]) === c}
                    className={`min-h-[42px] rounded-full border px-4 text-xs font-bold uppercase tracking-wider transition-colors ${
                      (color || product.colors[0]) === c
                        ? 'border-[var(--ik-accent)] bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                        : 'border-[var(--ik-line)] bg-[var(--ik-surface)] hover:border-[var(--ik-accent)]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex min-h-[50px] items-center rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="flex h-[48px] w-11 items-center justify-center">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-bold tabular-nums">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity" className="flex h-[48px] w-11 items-center justify-center">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button type="button" onClick={handleAdd} className="ik-btn ik-btn-lg min-w-[220px] flex-1">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {added ? 'Added to Bag' : 'Add to Shopping Bag'}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <Link to="/clothing/cart" className="ik-link">
                Go to shopping bag
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <span className="flex items-center gap-1.5 ik-muted"><Heart className="h-3.5 w-3.5" aria-hidden="true" /> Wishlist saved locally in demo</span>
            </div>

            <div className="mt-8 divide-y divide-[var(--ik-line)] border-y border-[var(--ik-line)]">
              {[
                ['Composition & care', `${product.fabric}. Dry clean or gentle cold hand wash. Warm iron on reverse. (Demo care guidance.)`],
                ['Fit & sizing', `Model wears size ${product.sizes[Math.min(1, product.sizes.length - 1)]}. Relaxed tailoring — take your usual size for the intended drape.`],
                ['Demo shipping', 'Free demo shipping on orders over PKR 25,000; flat PKR 450 otherwise. 14-day demo exchange policy.'],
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
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface)] py-16 md:py-20">
          <div className="ik-wrap">
            <SectionTitle
              eyebrow={`More from ${collection?.name}`}
              title={
                <>
                  Complete the <span className="italic text-[var(--ik-accent-text)]">look</span>
                </>
              }
            />
            <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

/* ---------- Cart ---------- */
function ClothingCart() {
  const { items, updateQty, removeItem, subtotal } = useClothingCart();
  const sub = subtotal();
  const shipping = sub === 0 || sub >= 25000 ? 0 : 450;
  const freeRemaining = Math.max(0, 25000 - sub);
  const progress = Math.min(100, Math.round((sub / 25000) * 100));

  return (
    <div className="ik-wrap py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="ik-eyebrow">Your selection</p>
          <h1 className="ik-display mt-3 text-5xl sm:text-6xl">Shopping <span className="italic text-[var(--ik-accent-text)]">bag</span></h1>
        </div>
        <Link to="/clothing/shop" className="ik-link">Continue shopping <ArrowRight className="h-3.5 w-3.5" /></Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-20 text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ik-surface-2)]">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="ik-display mt-4 text-4xl">Your Atelier Noir bag is empty.</p>
          <p className="mx-auto mt-3 max-w-sm text-sm ik-muted">Linen, wool and silk are waiting in the demo collection.</p>
          <Link to="/clothing/shop" className="ik-btn mt-6">Explore the shop <ArrowRight className="h-4 w-4" /></Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {items.map((item) => {
              const product = CLOTHING_PRODUCTS.find((p) => p.slug === item.slug);
              return (
                <div key={item.key} className="flex flex-wrap items-center gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 sm:flex-nowrap sm:p-5">
                  <div className="h-28 w-24 shrink-0 overflow-hidden rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)]">
                    <img
                      src={item.image || (product ? productImage(product) : '/assets/industries/clothing/editorial-blue.jpg')}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">{product?.category ?? 'Demo Piece'}</p>
                    <h2 className="ik-display mt-1 text-[23px] leading-tight">{item.name}</h2>
                    <p className="mt-1 text-xs ik-muted">Variant: {item.variantLabel}</p>
                    <p className="mt-2 text-sm font-bold tabular-nums">{formatPKR(item.price)}</p>
                  </div>
                  <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
                    <div className="flex items-center rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                      <button type="button" onClick={() => updateQty(item.key, item.quantity - 1)} aria-label={`Decrease quantity of ${item.name}`} className="flex h-10 w-9 items-center justify-center">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold tabular-nums">{item.quantity}</span>
                      <button type="button" onClick={() => updateQty(item.key, item.quantity + 1)} aria-label={`Increase quantity of ${item.name}`} className="flex h-10 w-9 items-center justify-center">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="flex h-10 w-10 items-center justify-center rounded-[var(--ik-radius)] border border-[var(--ik-line)] text-[var(--ik-accent-text)] transition-colors hover:border-[var(--ik-accent)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7">
              <h2 className="ik-display text-3xl">Order summary</h2>
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>{freeRemaining === 0 ? 'You unlocked free demo shipping' : `PKR ${formatPKR(freeRemaining)} away from free demo shipping`}</span>
                  <span className="tabular-nums">{progress}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--ik-surface-2)]">
                  <div className="h-full rounded-full bg-[var(--ik-accent)] transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>
              <dl className="mt-6 space-y-3 border-t border-[var(--ik-line)] pt-5 text-sm">
                <div className="flex justify-between"><dt className="ik-muted">Subtotal</dt><dd className="font-semibold tabular-nums">{formatPKR(sub)}</dd></div>
                <div className="flex justify-between"><dt className="ik-muted">Demo shipping</dt><dd className="font-semibold tabular-nums">{shipping === 0 ? 'Free' : formatPKR(shipping)}</dd></div>
                <div className="flex justify-between border-t border-[var(--ik-line)] pt-4 text-lg font-extrabold"><dt>Total</dt><dd className="tabular-nums">{formatPKR(sub + shipping)}</dd></div>
              </dl>
              <Link to="/clothing/checkout" className="ik-btn mt-6 w-full">
                Proceed to Demo Checkout
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demo only — no real payment details are collected or processed.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

/* ---------- Checkout ---------- */
function ClothingCheckout() {
  const { items, subtotal, clear } = useClothingCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);

  const sub = subtotal();
  const shipping = sub === 0 || sub >= 25000 ? 0 : 450;
  const total = sub + shipping;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !isValidPakistaniPhone(phone) || address.trim().length < 8) {
      setErr('Please provide your name, a valid Pakistani mobile (03XXXXXXXXX), and a complete delivery address.');
      return;
    }
    setErr('');
    setDone(true);
    clear();
  };

  if (done) {
    return (
      <div className="ik-wrap py-20">
        <div className="mx-auto max-w-xl rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-8 text-center sm:p-12">
          <CheckCircle2 className="mx-auto h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
          <p className="ik-eyebrow mt-5 justify-center">Order prepared</p>
          <h1 className="ik-display mt-3 text-4xl sm:text-5xl">Demo checkout <span className="italic">confirmed.</span></h1>
          <p className="mt-4 text-sm leading-relaxed ik-muted">
            Thank you{name ? `, ${name.split(' ')[0]}` : ''}. This is a demonstration only — nothing was sent, charged or stored.
            Your demo order total was <strong className="text-[var(--ik-ink)] tabular-nums">{formatPKR(total)}</strong>.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppUrl(`Assalam o Alaikum, I tried the Atelier Noir demo checkout (${name}, total ${formatPKR(total)}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="ik-btn"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Discuss on WhatsApp
            </a>
            <Link to="/clothing/shop" className="ik-btn ik-btn-outline">Back to shop</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ik-wrap py-12 md:py-16">
      <div className="grid gap-8 lg:grid-cols-12">
        <form onSubmit={submit} noValidate className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8 lg:col-span-7">
          <p className="ik-eyebrow">Demo checkout</p>
          <h1 className="ik-display mt-3 text-4xl sm:text-5xl">Delivery <span className="italic text-[var(--ik-accent-text)]">details</span></h1>
          <p className="mt-3 text-sm ik-muted">Demo only — no real payment details are collected.</p>
          {err && (
            <p role="alert" className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">
              {err}
            </p>
          )}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="co-name" className="ik-label">Full name *</label>
              <input id="co-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ayesha Khan" className="ik-input" />
            </div>
            <div>
              <label htmlFor="co-phone" className="ik-label">Pakistani mobile *</label>
              <input id="co-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
            </div>
          </div>
          <div className="mt-5">
            <label htmlFor="co-address" className="ik-label">Delivery address *</label>
            <textarea id="co-address" rows={3} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House, street, area — Karachi / Lahore / Islamabad" className="ik-input resize-y" />
          </div>
          <div className="mt-6 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-4 text-xs leading-relaxed ik-muted">
            <strong className="text-[var(--ik-ink)]">Payment method:</strong> Demo cash-on-delivery simulation. No card, wallet or bank details are requested anywhere in this experience.
          </div>
          <button type="submit" className="ik-btn ik-btn-lg mt-6 w-full">
            Complete Demo Checkout
          </button>
        </form>

        <aside className="lg:col-span-5">
          <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6 sm:p-7 lg:sticky lg:top-28">
            <h2 className="ik-display text-3xl">Your bag</h2>
            {items.length === 0 ? (
              <p className="mt-4 text-sm ik-muted">Your bag is empty. <Link to="/clothing/shop" className="underline underline-offset-4">Add a demo piece</Link> first.</p>
            ) : (
              <ul className="mt-5 space-y-4">
                {items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-4 border-b border-[var(--ik-line)] pb-4 text-sm">
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="mt-0.5 text-xs ik-muted">{item.variantLabel} · Qty {item.quantity}</p>
                    </div>
                    <span className="shrink-0 font-semibold tabular-nums">{formatPKR(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
            )}
            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="ik-muted">Subtotal</dt><dd className="tabular-nums">{formatPKR(sub)}</dd></div>
              <div className="flex justify-between"><dt className="ik-muted">Demo shipping</dt><dd className="tabular-nums">{shipping === 0 ? 'Free' : formatPKR(shipping)}</dd></div>
              <div className="flex justify-between border-t border-[var(--ik-line)] pt-3 text-lg font-extrabold"><dt>Total</dt><dd className="tabular-nums">{formatPKR(total)}</dd></div>
            </dl>
            <p className="mt-4 text-[11px] leading-relaxed ik-muted">
              {items.length} line{items.length === 1 ? '' : 's'} in bag. Totals are illustrative sample values only.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ---------- Collections / About / Contact ---------- */
function ClothingCollections() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Four seasonal worlds</p>
          <h1 className="ik-display mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">
            The <span className="italic text-[var(--ik-accent-text)]">collections.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Each edit begins with a cloth and a climate — autumn wool, coastal linen, soft junior cotton, and
            nocturnal eveningwear. Choose a world to filter the shop.
          </p>
        </div>
      </section>
      <section className="ik-wrap py-12 md:py-16">
        <div className="space-y-6">
          {CLOTHING_COLLECTIONS.map((col, idx) => {
            const count = CLOTHING_PRODUCTS.filter((p) => p.collectionSlug === col.slug).length;
            return (
              <Link
                key={col.id}
                to={`/clothing/shop?collection=${col.slug}`}
                className="group grid overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)] md:grid-cols-12"
              >
                <div className={`relative overflow-hidden md:col-span-5 ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                  <img
                    src={COLLECTION_IMAGES[col.slug]}
                    alt={`${col.name} collection`}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] md:aspect-auto md:min-h-[320px]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
                    0{idx + 1} · {col.season}
                  </span>
                </div>
                <div className="flex flex-col justify-between gap-6 p-7 md:col-span-7 md:p-10">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-text)]">{count} demo pieces</p>
                    <h2 className="ik-display mt-2 text-[2.4rem] leading-none sm:text-5xl">{col.name}</h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed ik-muted">{col.description}</p>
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
    </div>
  );
}

function ClothingAbout() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] py-14 md:py-20">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow">The house · Fictional atelier</p>
            <h1 className="ik-display mt-4 text-[3.4rem] leading-[0.9] sm:text-6xl lg:text-[5rem]">
              Clothing with <span className="italic text-[var(--ik-accent-text)]">room to breathe.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed ik-muted">
              Atelier Noir is a fictional Pakistani fashion house designed for this showroom. Its philosophy is
              simple: fewer, better pieces — cut generously, finished quietly, and made to move between seasons.
            </p>
          </div>
        </div>
      </section>

      <section className="ik-wrap grid gap-8 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
            <img src="/assets/industries/clothing/p-coat.jpg" alt="Atelier Noir tailoring studio rail" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8 md:col-span-5">
          <div>
            <h2 className="ik-display text-4xl leading-none sm:text-5xl">Four rules of the house.</h2>
            <ul className="mt-7 space-y-5">
              {[
                ['01', 'Cloth first', 'Wool, linen, silk and organic cotton are chosen before silhouette — never the other way around.'],
                ['02', 'Quiet detail', 'Horn buttons, French seams and covered plackets reward a closer look, not a louder one.'],
                ['03', 'Local climate', 'Structured tailoring for cool Karachi evenings; washed linen and breathable sets for the daytime heat.'],
                ['04', 'Demo honesty', 'Every product, price, fabric and policy on this site is illustrative sample content.'],
              ].map(([n, t, d]) => (
                <li key={n} className="flex gap-4">
                  <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</span>
                  <div>
                    <h3 className="text-sm font-extrabold">{t}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed ik-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <Link to="/clothing/shop" className="ik-btn w-fit">Explore the collection <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow">Wear the idea</p>
            <h2 className="ik-display mt-4 text-4xl leading-[0.96] sm:text-5xl">
              See something here that feels like <span className="italic text-[#E3B39F]">your</span> label?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65">
              We can build a premium editorial storefront around your real fabrics, sizing chart and shipping rules.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Link to="/clothing/contact" className="ik-btn">Contact the atelier</Link>
            <Link to="/clothing/shop" className="ik-btn ik-btn-ghost-band">Browse demo pieces</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function ClothingContact() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Client care · Demo desk</p>
          <h1 className="ik-display mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl">
            Talk to the <span className="italic text-[var(--ik-accent-text)]">atelier.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Questions about sizing, a demo order, or building a storefront like this for your own label? Reach out
            through whichever channel suits you.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-6 py-12 md:grid-cols-12 md:py-16">
        <div className="space-y-4 md:col-span-5">
          <a href={BUSINESS_CONTACT.phoneHref} className="group flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ik-surface-2)]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.18em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-extrabold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a href={BUSINESS_CONTACT.emailHref} className="group flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.18em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" />
          </a>
          <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 text-sm ik-muted sm:p-6">
            <p className="font-bold text-[var(--ik-ink)]">Atelier hours (demo)</p>
            <p className="mt-2">Monday – Saturday · 11:00 AM – 8:00 PM PKT</p>
            <p className="mt-1">Karachi · Lahore · Islamabad (by appointment)</p>
          </div>
        </div>
        <div className="md:col-span-7">
          <div className="flex h-full flex-col justify-between gap-8 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-7 sm:p-9">
            <div>
              <p className="ik-eyebrow">Prefer to talk it through?</p>
              <h2 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">Start with a simple message.</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Tell us whether you need help with a demo order or want a storefront of your own. We usually reply
                within one working day.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm ik-muted">
                {['Sizing & fabric guidance', 'Demo order questions', 'Wholesale & custom storefronts'].map((x) => (
                  <li key={x} className="flex items-center gap-2.5"><span className="h-1.5 w-1.5 rounded-full bg-[var(--ik-accent)]" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={buildDemoInquiryUrl('ATELIER NOIR', 'Clothing & Fashion')} target="_blank" rel="noopener noreferrer" className="ik-btn">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Open WhatsApp
              </a>
              <Link to="/clothing/shop" className="ik-btn ik-btn-outline">Back to shop</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- Route ---------- */
export default function ClothingIndustryRoute() {
  return (
    <IndustryShell brandId="clothing" brandName="ATELIER NOIR" categoryName="Clothing & Fashion">
      <ClothingHeader />
      <main>
        <Routes>
          <Route index element={<ClothingHome />} />
          <Route path="shop" element={<ClothingShop />} />
          <Route path="product/:slug" element={<ClothingProductDetail />} />
          <Route path="collections" element={<ClothingCollections />} />
          <Route path="about" element={<ClothingAbout />} />
          <Route path="cart" element={<ClothingCart />} />
          <Route path="checkout" element={<ClothingCheckout />} />
          <Route path="contact" element={<ClothingContact />} />
        </Routes>
      </main>
      <ClothingFooter />
    </IndustryShell>
  );
}
