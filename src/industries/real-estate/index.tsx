import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Building2,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  Maximize2,
  MessageSquare,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { SiteFooter, SiteHeader, Marquee, SubPageHeader } from '../../shared/industry/IndustryKit';
import { formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const IMG = '/assets/industries/real-estate';
const PROPERTY_IMAGES = [
  'hero',
  'house',
  'modern-pool',
  'interior',
  'pool',
  'courtyard',
  'modern',
  'lounge',
  'facade',
  'villa',
  'farmhouse',
  'living',
  'white-villa',
  'cabin',
  'pool',
  'villa',
  'house',
  'modern-pool',
];

const BASE_PROPERTIES = [
  { id: 're-01', slug: 'clifton-corner-villa', name: 'Clifton Block 4 Corner Villa', mode: 'Buy', city: 'Karachi', area: '500 sq. yd', beds: 5, price: 185000000 },
  { id: 're-02', slug: 'dha-6-modern-house', name: 'DHA Phase 6 Contemporary House', mode: 'Buy', city: 'Lahore', area: '1 Kanal', beds: 5, price: 98000000 },
  { id: 're-03', slug: 'f7-diplomatic-residence', name: 'F-7/2 Garden Residence', mode: 'Buy', city: 'Islamabad', area: '1 Kanal', beds: 4, price: 142000000 },
  { id: 're-04', slug: 'sea-view-penthouse', name: 'Seafront Duplex Penthouse', mode: 'Rent', city: 'Karachi', area: '4,200 sq. ft', beds: 4, price: 650000 },
  { id: 're-05', slug: 'bahria-10-marla-home', name: 'Park-Facing 10 Marla Home', mode: 'Buy', city: 'Lahore', area: '10 Marla', beds: 4, price: 42500000 },
  { id: 're-06', slug: 'f11-executive-apartment', name: 'F-11 Executive Suite', mode: 'Rent', city: 'Islamabad', area: '2,400 sq. ft', beds: 3, price: 290000 },
  { id: 're-07', slug: 'pechs-boutique-office', name: 'PECHS Floor Office', mode: 'Rent', city: 'Karachi', area: '3,600 sq. ft', beds: 0, price: 520000 },
  { id: 're-08', slug: 'gulberg-courtyard-loft', name: 'Gulberg III Courtyard Loft', mode: 'Rent', city: 'Lahore', area: '2,100 sq. ft', beds: 2, price: 245000 },
  { id: 're-09', slug: 'e7-hillview-estate', name: 'E-7 Hillview Estate', mode: 'Buy', city: 'Islamabad', area: '2 Kanal', beds: 6, price: 310000000 },
  { id: 're-10', slug: 'dha-8-seaside-plot', name: 'DHA Phase 8 Residential Plot', mode: 'Buy', city: 'Karachi', area: '500 sq. yd', beds: 0, price: 82000000 },
  { id: 're-11', slug: 'model-town-heritage', name: 'Model Town Brick Bungalow', mode: 'Buy', city: 'Lahore', area: '1 Kanal', beds: 5, price: 118000000 },
  { id: 're-12', slug: 'f6-ambassador-flat', name: 'F-6 Terraced Apartment', mode: 'Rent', city: 'Islamabad', area: '2,800 sq. ft', beds: 3, price: 340000 },
  { id: 're-13', slug: 'bath-island-duplex', name: 'Bath Island Duplex', mode: 'Buy', city: 'Karachi', area: '300 sq. yd', beds: 4, price: 96000000 },
  { id: 're-14', slug: 'dha-5-corner-10marla', name: 'DHA Phase 5 Corner House', mode: 'Buy', city: 'Lahore', area: '10 Marla', beds: 4, price: 54000000 },
  { id: 're-15', slug: 'g11-family-portion', name: 'G-11 Upper Family Portion', mode: 'Rent', city: 'Islamabad', area: '14 Marla', beds: 3, price: 165000 },
  { id: 're-16', slug: 'kda-scheme-1-villa', name: 'KDA Scheme 1 Villa', mode: 'Buy', city: 'Karachi', area: '600 sq. yd', beds: 5, price: 165000000 },
  { id: 're-17', slug: 'cantt-boulevard-house', name: 'Cantt Boulevard House', mode: 'Buy', city: 'Lahore', area: '1 Kanal', beds: 5, price: 109000000 },
  { id: 're-18', slug: 'blue-area-retail', name: 'Blue Area Corner Showroom', mode: 'Rent', city: 'Islamabad', area: '2,900 sq. ft', beds: 0, price: 780000 },
];

const PROPERTIES = BASE_PROPERTIES.map((p, i) => ({
  ...p,
  img: `${IMG}/${PROPERTY_IMAGES[i % PROPERTY_IMAGES.length]}.jpg`,
  ref: `NS-${String(i + 1).padStart(3, '0')}`,
  parking: p.beds === 0 ? 2 : p.beds + 2,
}));

const AGENTS = [
  { slug: 'tariq-mehboob', name: 'Tariq Mehboob', role: 'Senior Advisor — Karachi', city: 'Karachi', focus: 'Sea-facing apartments, Clifton & DHA residences', initials: 'TM' },
  { slug: 'nadia-hussain', name: 'Nadia Hussain', role: 'Luxury Residential — Lahore', city: 'Lahore', focus: 'Kanal-facing homes and heritage bungalows', initials: 'NH' },
  { slug: 'farhan-qureshi', name: 'Farhan Qureshi', role: 'Commercial Desk — Islamabad', city: 'Islamabad', focus: 'Offices, retail floors and diplomatic-zone rentals', initials: 'FQ' },
  { slug: 'rabia-saeed', name: 'Rabia Saeed', role: 'Client Advisory — All Cities', city: 'All Cities', focus: 'First-time buyers, rentals and portfolio planning', initials: 'RS' },
];

const MODES = ['All', 'Buy', 'Rent'] as const;
const CITIES = ['All', 'Karachi', 'Lahore', 'Islamabad'] as const;

const priceLabel = (p: (typeof PROPERTIES)[number]) =>
  `${formatPKR(p.price)}${p.mode === 'Rent' ? ' / month' : ''}`;

function agentFor(p: (typeof PROPERTIES)[number]) {
  return AGENTS.find((a) => a.city === p.city) ?? AGENTS[0];
}

function PropertyMeta({ p, light = false }: { p: (typeof PROPERTIES)[number]; light?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${light ? 'text-white/75' : 'ik-muted'}`}>
      <span className="inline-flex items-center gap-1.5"><Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />{p.area}</span>
      <span className="inline-flex items-center gap-1.5"><BedDouble className="h-3.5 w-3.5" aria-hidden="true" />{p.beds === 0 ? 'Commercial' : `${p.beds} Bed`}</span>
      <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{p.city}</span>
    </div>
  );
}

function PropertyCard({ p, compareSlot }: { p: (typeof PROPERTIES)[number]; compareSlot?: React.ReactNode }) {
  const [saved, setSaved] = useState(false);
  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors duration-300 hover:border-[var(--ik-accent)]">
      <div className="relative overflow-hidden">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="ik-tag ik-tag-accent">{p.mode}</span>
          <span className="ik-tag">{p.city}</span>
        </div>
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${p.name} from shortlist` : `Shortlist ${p.name}`}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-black/30 text-white backdrop-blur transition-colors hover:bg-[var(--ik-accent)] hover:text-[var(--ik-accent-ink)]"
        >
          {saved ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">{p.mode === 'Buy' ? 'For Sale' : 'For Rent'} · {p.ref}</p>
        <h3 className="ik-display mt-2 text-[1.55rem] leading-[1.1]">
          <Link to={`/real-estate/property/${p.slug}`} className="hover:text-[var(--ik-accent-text)]">{p.name}</Link>
        </h3>
        <div className="mt-3"><PropertyMeta p={p} /></div>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-[var(--ik-line)] pt-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Demo {p.mode === 'Rent' ? 'rent' : 'asking price'}</p>
            <p className="mt-1 text-lg font-bold tabular-nums">{priceLabel(p)}</p>
          </div>
          {compareSlot ?? (
            <Link to={`/real-estate/property/${p.slug}`} className="ik-link shrink-0">
              Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Chrome                                                                    */
/* -------------------------------------------------------------------------- */

const NAV = [
  { label: 'Properties', to: '/real-estate/properties' },
  { label: 'Agents', to: '/real-estate/agents' },
  { label: 'Sell', to: '/real-estate/sell' },
  { label: 'About', to: '/real-estate/about' },
  { label: 'Contact', to: '/real-estate/contact' },
];

function RealEstateHeader() {
  return (
    <SiteHeader
      brandName="Northstone Properties"
      categoryName="Real Estate"
      mark="real-estate"
      homePath="/real-estate"
      nav={NAV}
      announcement="Karachi · Lahore · Islamabad · 18 Sample Listings · Fictional Property Advisory"
      cta={{ label: 'Browse 18', to: '/real-estate/properties' }}
      wordmarkClass="text-[19px] sm:text-[22px] tracking-[0.04em]"
    />
  );
}

function RealEstateFooter() {
  return (
    <SiteFooter
      brandName="Northstone Properties"
      categoryName="Real Estate"
      mark="real-estate"
      tagline="A fictional property advisory shaped around architectural homes, honest area details and calm, well-documented decisions across Karachi, Lahore and Islamabad."
      nav={[
        { label: 'Home', to: '/real-estate' },
        { label: 'All Properties (18)', to: '/real-estate/properties' },
        { label: 'Advisory Team', to: '/real-estate/agents' },
        { label: 'Sell With Northstone', to: '/real-estate/sell' },
      ]}
      secondaryNav={[
        { label: 'About Us', to: '/real-estate/about' },
        { label: 'Contact', to: '/real-estate/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Fictional real estate demonstration in KH Digital Showroom. Listings, areas, PKR prices and agents are sample data only. No title, availability or investment claim is made."
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function RealEstateHome() {
  const cityCounts = CITIES.filter((c) => c !== 'All').map((c) => ({
    city: c,
    count: PROPERTIES.filter((p) => p.city === c).length,
    rent: PROPERTIES.filter((p) => p.city === c && p.mode === 'Rent').length,
    img: `${IMG}/${c === 'Karachi' ? 'hero' : c === 'Lahore' ? 'facade' : 'villa'}.jpg`,
    blurb:
      c === 'Karachi'
        ? 'Sea breeze, established boulevards and generous corner plots.'
        : c === 'Lahore'
          ? 'Kanal-facing homes, garden avenues and brick bungalows.'
          : 'Planned sectors, tree-lined streets and diplomatic calm.',
  }));

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="ik-wrap grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="ik-rise lg:col-span-6">
            <p className="ik-eyebrow"><ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />Fictional Property Advisory · Est. Demo</p>
            <h1 className="ik-display mt-5 text-[3rem] leading-[1.02] sm:text-[4.1rem] lg:text-[4.9rem]">
              Addresses of <span className="text-[var(--ik-accent-text)]">quiet consequence.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed ik-muted">
              Eighteen sample homes, plots and commercial floors across three cities — presented with clear areas,
              beds and PKR expectations. Built as a fictional brokerage demonstration.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/real-estate/properties" className="ik-btn ik-btn-lg">
                Browse All 18 Listings <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/real-estate/sell" className="ik-btn ik-btn-lg ik-btn-outline">List a Property</Link>
            </div>

            <div className="mt-9 grid max-w-xl grid-cols-3 divide-x divide-[var(--ik-line)] border-y border-[var(--ik-line)] py-5">
              {[
                ['18', 'Sample listings'],
                ['03', 'Cities covered'],
                ['04', 'Demo advisors'],
              ].map(([n, l]) => (
                <div key={l} className="px-4 first:pl-0">
                  <p className="ik-display text-[2rem] leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</p>
                  <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="ik-rise ik-rise-2 relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
              <img
                src={`${IMG}/hero.jpg`}
                alt="Northstone Properties sample residential villa with a pool"
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/12]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                <div className="max-w-md rounded-[var(--ik-radius)] border border-white/25 bg-[var(--ik-surface)] p-4 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)] backdrop-blur sm:p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">Signature Listing · Demo</p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <div>
                      <p className="ik-display text-xl leading-tight sm:text-2xl">Clifton Block 4 Corner Villa</p>
                      <p className="mt-1 text-xs ik-muted">500 sq. yd · 5 beds · Karachi</p>
                    </div>
                    <Link to="/real-estate/property/clifton-corner-villa" aria-label="View Clifton Block 4 Corner Villa" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -right-3 -top-3 hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-bg)] px-4 py-3 shadow-sm sm:block">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Quick view</p>
              <div className="mt-2 flex gap-2">
                <Link to="/real-estate/properties?mode=Buy" className="ik-chip">Buy</Link>
                <Link to="/real-estate/properties?mode=Rent" className="ik-chip">Rent</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={['Karachi', 'Lahore', 'Islamabad', 'Homes', 'Plots', 'Rentals', 'Commercial Floors']} />

      {/* City portals */}
      <section className="ik-section">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">Three cities, one standard</p>
              <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.05] sm:text-5xl">Begin with a city.</h2>
            </div>
            <Link to="/real-estate/properties" className="ik-link shrink-0">
              See all 18 listings <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {cityCounts.map((c) => (
              <Link
                key={c.city}
                to={`/real-estate/properties?city=${c.city}`}
                className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]"
              >
                <img src={c.img} alt={`${c.city} sample property`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07130d]/90 via-[#07130d]/30 to-transparent" />
                <div className="relative p-6 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">{c.count} listings · {c.rent} for rent</p>
                  <h3 className="ik-display mt-2 text-4xl leading-none">{c.city}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/75">{c.blurb}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                    Explore {c.city} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured listings */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">Current selection · Demo records</p>
              <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.05] sm:text-5xl">Six addresses to start with.</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/real-estate/properties?mode=Buy" className="ik-chip">Buy</Link>
              <Link to="/real-estate/properties?mode=Rent" className="ik-chip">Rent</Link>
            </div>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROPERTIES.slice(0, 6).map((p) => (
              <PropertyCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial standard */}
      <section className="ik-section">
        <div className="ik-wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img src={`${IMG}/living.jpg`} alt="Warm contemporary living room in a sample Northstone home" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              </div>
              <div className="col-span-4 flex flex-col gap-4 pt-10">
                <img src={`${IMG}/courtyard.jpg`} alt="Sample courtyard residence" loading="lazy" className="aspect-[3/4] w-full rounded-[var(--ik-radius)] border border-[var(--ik-line)] object-cover" />
                <div className="rounded-[var(--ik-radius)] bg-[var(--ik-band)] p-4 text-[var(--ik-band-ink)]">
                  <p className="ik-display text-3xl leading-none text-[var(--ik-accent-2)]">18</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] opacity-65">Listings documented</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="ik-eyebrow">The Northstone standard</p>
            <h2 className="ik-display mt-4 text-[2.6rem] leading-[1.04] sm:text-5xl">
              Fewer surprises. <span className="text-[var(--ik-accent-text)]">Clearer decisions.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
              A fictional advisory built around the details buyers actually compare: honest area units, realistic
              amenity descriptions and side-by-side context before a visit.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                ['01', 'Readable records', 'Marla, Kanal, square yards and square feet are kept as written so nothing gets lost in conversion.'],
                ['02', 'Side-by-side compare', 'Select up to three listings and hold them next to each other while browsing.'],
                ['03', 'Local advisory', 'City-focused demo advisors for Karachi, Lahore and Islamabad.'],
              ].map(([n, t, d]) => (
                <li key={n} className="flex gap-5 border-b border-[var(--ik-line)] pb-4 last:border-0 last:pb-0">
                  <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</span>
                  <div>
                    <h3 className="font-bold">{t}</h3>
                    <p className="mt-1 text-sm leading-relaxed ik-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/real-estate/properties" className="ik-btn">Browse Properties <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/real-estate/agents" className="ik-btn ik-btn-outline">Meet the Advisors</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Advisory band */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Selling or renting out?</p>
            <h2 className="ik-display mt-4 text-[2.7rem] leading-[1.02] sm:text-5xl lg:text-[3.6rem]">
              Present your property with <span className="text-[var(--ik-accent-2)]">composure.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">
              Share the essentials in a short demo seller form. Nothing is submitted or stored — it simply prepares
              a summary you can continue on WhatsApp.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Link to="/real-estate/sell" className="ik-btn ik-btn-lg ik-btn-paper">
              Start Seller Form <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildDemoInquiryUrl('NORTHSTONE PROPERTIES', 'Real Estate')}
              target="_blank"
              rel="noopener noreferrer"
              className="ik-btn ik-btn-lg ik-btn-outline !border-white/25 !text-[var(--ik-band-ink)]"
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
/*  Listings + Compare                                                        */
/* -------------------------------------------------------------------------- */

function RealEstateProperties() {
  const [params, setParams] = useSearchParams();
  const modeParam = params.get('mode') ?? 'All';
  const cityParam = params.get('city') ?? 'All';
  const mode = (MODES as readonly string[]).includes(modeParam) ? modeParam : 'All';
  const city = (CITIES as readonly string[]).includes(cityParam) ? cityParam : 'All';
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [notice, setNotice] = useState('');

  const setMode = (m: string) => {
    const n = new URLSearchParams(params);
    if (m === 'All') n.delete('mode');
    else n.set('mode', m);
    setParams(n, { replace: true });
  };
  const setCity = (c: string) => {
    const n = new URLSearchParams(params);
    if (c === 'All') n.delete('city');
    else n.set('city', c);
    setParams(n, { replace: true });
  };

  const filtered = useMemo(
    () => PROPERTIES.filter((p) => (mode === 'All' || p.mode === mode) && (city === 'All' || p.city === city)),
    [mode, city]
  );
  const compared = PROPERTIES.filter((p) => compareIds.includes(p.id));

  const toggleCompare = (p: (typeof PROPERTIES)[number]) => {
    setNotice('');
    setCompareIds((prev) => {
      if (prev.includes(p.id)) return prev.filter((x) => x !== p.id);
      if (prev.length >= 3) {
        setNotice('You can compare up to 3 properties at a time. Remove one to add another.');
        return prev;
      }
      return [...prev, p.id];
    });
  };

  return (
    <div>
      <SubPageHeader
        eyebrow={`Listings · ${filtered.length} of ${PROPERTIES.length} sample records`}
        title="Find the right address."
        lead="Filter by sale or rent and by city. Select up to three sample listings to compare area, bedrooms, city and demo price side by side."
      />

      <section className="ik-wrap py-10 md:py-14">
        <div className="flex flex-col gap-5 border-b border-[var(--ik-line)] pb-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="ik-label">Intent</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by sale or rent">
                {MODES.map((m) => (
                  <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m} className={`ik-chip ${mode === m ? 'ik-chip-active' : ''}`}>
                    {m === 'All' ? 'All Listings' : m === 'Buy' ? 'For Sale' : 'For Rent'}
                    <span className="opacity-60 tabular-nums">{m === 'All' ? PROPERTIES.length : PROPERTIES.filter((p) => p.mode === m).length}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="ik-label lg:text-right">City</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by city">
                {CITIES.map((c) => (
                  <button key={c} type="button" onClick={() => setCity(c)} aria-pressed={city === c} className={`ik-chip ${city === c ? 'ik-chip-active' : ''}`}>
                    {c}
                    <span className="opacity-60 tabular-nums">{c === 'All' ? PROPERTIES.length : PROPERTIES.filter((p) => p.city === c).length}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] ik-muted" role="status">
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              Showing {filtered.length} of {PROPERTIES.length} sample listings
            </p>
            {(mode !== 'All' || city !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  const n = new URLSearchParams(params);
                  n.delete('mode');
                  n.delete('city');
                  setParams(n, { replace: true });
                }}
                className="text-[11px] font-bold uppercase tracking-[0.16em] underline underline-offset-4 hover:text-[var(--ik-accent-text)]"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Compare panel */}
        {compared.length > 0 && (
          <section aria-label="Selected properties to compare" className="mt-8 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="ik-eyebrow">Compare tray · {compared.length} of 3 selected</p>
                <h2 className="ik-display mt-1 text-2xl">Side by side</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCompareIds([]);
                  setNotice('');
                }}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] underline underline-offset-4 hover:text-[var(--ik-accent-text)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear compare
              </button>
            </div>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <caption className="sr-only">Comparison of selected demo properties</caption>
                <thead>
                  <tr className="border-b border-[var(--ik-line)]">
                    <th scope="col" className="w-28 py-3 pr-4 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Attribute</th>
                    {compared.map((c) => (
                      <th key={c.id} scope="col" className="py-3 pr-4 align-bottom">
                        <span className="ik-tag ik-tag-accent">{c.mode}</span>
                        <span className="ik-display mt-2 block text-lg leading-tight">{c.name}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ik-line)]">
                  <tr>
                    <th scope="row" className="py-3 pr-4 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">City</th>
                    {compared.map((c) => <td key={c.id} className="py-3 pr-4">{c.city}</td>)}
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">Area</th>
                    {compared.map((c) => <td key={c.id} className="py-3 pr-4">{c.area}</td>)}
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">Bedrooms</th>
                    {compared.map((c) => <td key={c.id} className="py-3 pr-4">{c.beds === 0 ? 'Commercial' : c.beds}</td>)}
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">Demo price</th>
                    {compared.map((c) => <td key={c.id} className="py-3 pr-4 font-bold tabular-nums text-[var(--ik-accent-text)]">{priceLabel(c)}</td>)}
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 pr-4 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">View</th>
                    {compared.map((c) => (
                      <td key={c.id} className="py-3 pr-4">
                        <Link to={`/real-estate/property/${c.slug}`} className="ik-link">Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}
        {notice && (
          <p role="status" className="mt-4 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] px-4 py-3 text-xs font-semibold">
            {notice}
          </p>
        )}

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-20 text-center">
            <Building2 className="mx-auto h-8 w-8 ik-muted" aria-hidden="true" />
            <p className="ik-display mt-4 text-3xl">No listings match that combination.</p>
            <p className="mx-auto mt-3 max-w-sm text-sm ik-muted">Try another city or intent, or reset the filters to view all 18 listings.</p>
            <button
              type="button"
              onClick={() => {
                const n = new URLSearchParams(params);
                n.delete('mode');
                n.delete('city');
                setParams(n, { replace: true });
              }}
              className="ik-btn mt-6"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => {
              const active = compareIds.includes(p.id);
              return (
                <PropertyCard
                  key={p.id}
                  p={p}
                  compareSlot={
                    <button
                      type="button"
                      onClick={() => toggleCompare(p)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--ik-radius)] border px-3 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors ${
                        active
                          ? 'border-[var(--ik-accent)] bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                          : 'border-[var(--ik-line)] hover:border-[var(--ik-accent)]'
                      }`}
                    >
                      {active ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" aria-hidden="true" />}
                      {active ? 'Comparing' : 'Compare'}
                    </button>
                  }
                />
              );
            })}
          </div>
        )}
        <p className="mt-8 border-t border-[var(--ik-line)] pt-5 text-[11px] leading-relaxed ik-muted">
          Demonstration listings only. Prices, areas, bedrooms and availability are fictional sample data and do not
          represent real property offers.
        </p>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Property detail                                                           */
/* -------------------------------------------------------------------------- */

function PropertyDetail() {
  const { slug } = useParams();
  const p = PROPERTIES.find((x) => x.slug === slug);

  if (!p) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Listing unavailable</p>
        <h1 className="ik-display mt-4 text-5xl">Property not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">This sample listing may have moved. Browse the full index instead.</p>
        <Link to="/real-estate/properties" className="ik-btn mt-7">Back to Listings</Link>
      </div>
    );
  }

  const idx = PROPERTIES.indexOf(p);
  const agent = agentFor(p);
  const gallery = [PROPERTY_IMAGES[(idx + 3) % PROPERTY_IMAGES.length], PROPERTY_IMAGES[(idx + 7) % PROPERTY_IMAGES.length], PROPERTY_IMAGES[(idx + 10) % PROPERTY_IMAGES.length]];
  const related = PROPERTIES.filter((x) => x.id !== p.id && (x.city === p.city || x.mode === p.mode)).slice(0, 3);

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/real-estate" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/real-estate/properties" className="hover:text-[var(--ik-ink)]">Properties</Link>
          <span>/</span>
          <Link to={`/real-estate/properties?city=${p.city}`} className="hover:text-[var(--ik-ink)]">{p.city}</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{p.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ik-tag ik-tag-accent">{p.mode === 'Buy' ? 'For Sale' : 'For Rent'}</span>
              <span className="ik-tag">{p.city}</span>
              <span className="ik-tag">Ref {p.ref}</span>
            </div>
            <h1 className="ik-display mt-4 text-[2.8rem] leading-[1.03] sm:text-5xl">{p.name}</h1>
            <p className="mt-4 flex items-center gap-2 text-sm ik-muted"><MapPin className="h-4 w-4 text-[var(--ik-accent-text)]" aria-hidden="true" />{p.city}, Pakistan · Fictional address</p>

            <div className="mt-7 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={p.img} alt={`${p.name} — sample listing image`} className="aspect-[16/10] w-full object-cover" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {gallery.map((g, i) => (
                <div key={`${g}-${i}`} className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                  <img src={`${IMG}/${g}.jpg`} alt={`${p.name} sample interior view ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-y border-[var(--ik-line)] py-6 sm:grid-cols-4">
              {[
                ['Area', p.area],
                ['Bedrooms', p.beds === 0 ? 'Commercial' : String(p.beds)],
                ['Parking', `${p.parking} cars`],
                ['City', p.city],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">{label}</p>
                  <p className="ik-display mt-1.5 text-xl leading-none">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <p className="ik-eyebrow">Property overview</p>
              <h2 className="ik-display mt-3 text-3xl">A considered {p.beds === 0 ? 'commercial address' : 'family address'} in {p.city}.</h2>
              <p className="mt-4 text-[15px] leading-relaxed ik-muted">
                This fictional listing presents a {p.area} {p.beds === 0 ? 'commercial floor' : `${p.beds}-bedroom residence`} in {p.city}.
                Its layout is described for demonstration only, with generous daylit reception spaces, practical storage and
                a calm material palette. Verify every detail independently before any real transaction.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  'Clear area unit as entered',
                  `${p.mode === 'Rent' ? 'Sample monthly rent' : 'Sample asking price'} in PKR`,
                  p.beds === 0 ? 'Commercial-use demo category' : 'Family-oriented demo layout',
                  'Side-by-side compare available',
                ].map((f) => (
                  <p key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                    {f}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">{p.mode === 'Rent' ? 'Demo monthly rent' : 'Demo asking price'}</p>
                <p className="ik-display mt-2 text-[2.1rem] leading-none text-[var(--ik-accent-text)] tabular-nums">{formatPKR(p.price)}</p>
                {p.mode === 'Rent' && <p className="mt-1 text-xs ik-muted">per month (sample)</p>}

                <dl className="mt-6 space-y-3 border-t border-[var(--ik-line)] pt-5 text-sm">
                  <div className="flex justify-between gap-4"><dt className="ik-muted">Reference</dt><dd className="font-semibold">{p.ref}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="ik-muted">Listing type</dt><dd className="font-semibold">{p.mode === 'Buy' ? 'For Sale' : 'For Rent'}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="ik-muted">City</dt><dd className="font-semibold">{p.city}</dd></div>
                </dl>

                <a
                  href={buildDemoInquiryUrl(`NORTHSTONE PROPERTIES (${p.name} — ${p.ref})`, 'Real Estate')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ik-btn mt-6 w-full"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Inquire About This Listing
                </a>
                <Link to="/real-estate/sell" className="ik-btn ik-btn-outline mt-3 w-full">Have a Similar Property?</Link>
                <p className="mt-4 text-[11px] leading-relaxed ik-muted">
                  Demo listing only — no title, availability or rental terms are verified or offered.
                </p>
              </div>

              <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6">
                <p className="ik-eyebrow">Your demo advisor</p>
                <div className="mt-4 flex items-center gap-4">
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--ik-accent)] text-base font-bold tracking-[0.08em] text-[var(--ik-accent-ink)]">
                    {agent.initials}
                  </span>
                  <div>
                    <h3 className="ik-display text-xl leading-none">{agent.name}</h3>
                    <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] ik-muted">{agent.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed ik-muted">{agent.focus}.</p>
                <Link to={`/real-estate/agents/${agent.slug}`} className="ik-link mt-5">
                  View advisor profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
          <div className="ik-wrap">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="ik-eyebrow">Similar demo records</p>
                <h2 className="ik-display mt-3 text-3xl sm:text-4xl">You may also consider.</h2>
              </div>
              <Link to={`/real-estate/properties?city=${p.city}`} className="ik-link shrink-0">
                More in {p.city} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <PropertyCard key={r.id} p={r} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Agents                                                                    */
/* -------------------------------------------------------------------------- */

function RealEstateAgents() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Advisory team · 4 fictional profiles"
        title="Local guidance, calmly given."
        lead="Four sample advisors aligned to Karachi, Lahore, Islamabad and all-city client advisory. Names and specialisations are demonstration content."
      />
      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {AGENTS.map((a) => {
            const count = a.city === 'All Cities' ? PROPERTIES.length : PROPERTIES.filter((p) => p.city === a.city).length;
            return (
              <Link
                key={a.slug}
                to={`/real-estate/agents/${a.slug}`}
                className="group flex flex-col justify-between rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-7 transition-colors hover:border-[var(--ik-accent)] sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-lg font-bold tracking-[0.08em] text-[var(--ik-accent-text)]">
                      {a.initials}
                    </span>
                    <span className="ik-tag">{a.city}</span>
                  </div>
                  <h2 className="ik-display mt-6 text-[2rem] leading-none">{a.name}</h2>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">{a.role}</p>
                  <p className="mt-4 text-sm leading-relaxed ik-muted">{a.focus}.</p>
                </div>
                <div className="mt-7 flex items-center justify-between border-t border-[var(--ik-line)] pt-4 text-[11px] font-bold uppercase tracking-[0.14em]">
                  <span className="ik-muted">{count} sample listings in view</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function AgentDetail() {
  const { slug } = useParams();
  const a = AGENTS.find((x) => x.slug === slug);

  if (!a) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Advisory profile</p>
        <h1 className="ik-display mt-3 text-5xl">Advisor not found</h1>
        <Link to="/real-estate/agents" className="ik-btn mt-7">Back to Advisors</Link>
      </div>
    );
  }

  const listings = a.city === 'All Cities' ? PROPERTIES.slice(0, 3) : PROPERTIES.filter((p) => p.city === a.city).slice(0, 3);

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/real-estate" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/real-estate/agents" className="hover:text-[var(--ik-ink)]">Agents</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{a.name}</span>
        </div>
      </div>

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-5">
          <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-band)] p-7 text-[var(--ik-band-ink)] sm:p-9">
            <div className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full border border-white/10" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-20 -left-12 h-64 w-64 rounded-full border border-white/10" aria-hidden="true" />
            <p className="ik-eyebrow relative !text-[var(--ik-accent-2)]">Northstone Advisory · Demo Profile</p>
            <div className="relative">
              <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-[var(--ik-accent)] text-2xl font-bold tracking-[0.08em] text-[var(--ik-accent-ink)]">
                {a.initials}
              </span>
              <h1 className="ik-display mt-6 text-[3rem] leading-[1.02]">{a.name}</h1>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-2)]">{a.role}</p>
            </div>
            <p className="relative mt-8 border-t border-white/15 pt-4 text-xs leading-relaxed text-white/65">
              Fictional advisory profile — no real licence, track record or client outcome is claimed.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="ik-eyebrow">Advisory focus</p>
          <h2 className="ik-display mt-3 text-3xl sm:text-4xl">A steady hand for {a.city === 'All Cities' ? 'every city' : a.city}.</h2>
          <p className="mt-4 text-[15px] leading-relaxed ik-muted">
            {a.name.split(' ')[0]} works with {a.city === 'All Cities' ? 'buyers and sellers across all three cities' : `${a.city} buyers, sellers and tenants`}, keeping
            the focus on {a.focus.toLowerCase()}. Every recommendation in this demonstration is sample copy.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-[var(--ik-line)] py-6">
            {[
              [String(listings.length), 'Featured listings'],
              [a.city === 'All Cities' ? '18' : String(PROPERTIES.filter((p) => p.city === a.city).length), 'City records'],
              ['04', 'Demo team'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="ik-display text-3xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</dt>
                <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{l}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-8 space-y-3">
            {['Accompanied demo viewings', 'Area and price comparison support', 'Seller listing preparation'].map((s) => (
              <li key={s} className="flex items-start gap-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={buildDemoInquiryUrl(`NORTHSTONE PROPERTIES (Advisor: ${a.name})`, 'Real Estate')}
              target="_blank"
              rel="noopener noreferrer"
              className="ik-btn"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" /> Contact {a.name.split(' ')[0]} on WhatsApp
            </a>
            <Link to="/real-estate/properties" className="ik-btn ik-btn-outline">Browse Listings</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">Sample listings in view</p>
              <h2 className="ik-display mt-3 text-3xl">A few current records.</h2>
            </div>
            <Link to={`/real-estate/properties${a.city === 'All Cities' ? '' : `?city=${a.city}`}`} className="ik-link">See all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((p) => <PropertyCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sell                                                                      */
/* -------------------------------------------------------------------------- */

function RealEstateSell() {
  const [owner, setOwner] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Karachi');
  const [type, setType] = useState('House');
  const [intent, setIntent] = useState('Sell');
  const [area, setArea] = useState('');
  const [expected, setExpected] = useState('');
  const [notes, setNotes] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (owner.trim().length < 2) return setErr('Please enter your name.');
    if (!isValidPakistaniPhone(phone)) return setErr('Enter a valid Pakistani mobile (03XXXXXXXXX).');
    if (area.trim().length < 2) return setErr('Please add an area or plot size (e.g. 1 Kanal, 300 sq. yd).');
    setErr('');
    setDone(true);
  };

  return (
    <div>
      <SubPageHeader
        eyebrow="Seller & landlord desk · Demo"
        title="List a property with Northstone."
        lead="A short demonstration form that prepares a sample summary. Nothing is transmitted, stored or published."
      />
      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-5">
          <p className="ik-eyebrow">How the demo works</p>
          <h2 className="ik-display mt-3 text-3xl sm:text-4xl">Three calm steps.</h2>
          <ol className="mt-7 space-y-5">
            {[
              ['01', 'Share the essentials', 'Name, mobile, city, property type, area and expected price.'],
              ['02', 'Review the demo summary', 'Everything stays on this page — no data is sent anywhere.'],
              ['03', 'Continue on WhatsApp', 'Only if you choose to, open a pre-filled message to discuss a real website.'],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-5 border-b border-[var(--ik-line)] pb-5 last:border-0">
                <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</span>
                <div>
                  <h3 className="font-bold">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed ik-muted">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
            <img src={`${IMG}/facade.jpg`} alt="Sample contemporary property facade" loading="lazy" className="aspect-[16/10] w-full object-cover" />
          </div>
        </div>

        <div className="lg:col-span-7">
          {done ? (
            <div className="rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10">
              <CheckCircle2 className="h-10 w-10 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5">Seller summary prepared</p>
              <h2 className="ik-display mt-3 text-4xl leading-none">Thank you, {owner.split(' ')[0]}.</h2>
              <p className="mt-4 text-sm leading-relaxed ik-muted">
                Nothing was sent or stored. This is the fictional listing summary you assembled:
              </p>
              <dl className="mt-6 space-y-3 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5 text-sm">
                {[
                  ['Owner', owner],
                  ['Mobile', phone],
                  ['Intent', intent],
                  ['Property', `${type} in ${city}`],
                  ['Area', area],
                  ['Expected (demo)', expected.trim() ? expected : 'Not specified'],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-[var(--ik-line)] pb-2.5 last:border-0 last:pb-0">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{k}</dt>
                    <dd className="text-right font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              {notes.trim() && <p className="mt-4 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] p-3 text-xs leading-relaxed ik-muted"><span className="font-bold uppercase tracking-[0.12em] text-[var(--ik-ink)]">Notes: </span>{notes}</p>}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildDemoInquiryUrl(`NORTHSTONE PROPERTIES (Seller: ${owner}, ${type} in ${city}, ${area}, ${intent}${expected ? `, expected ${expected}` : ''})`, 'Real Estate')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ik-btn"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button type="button" onClick={() => setDone(false)} className="ik-btn ik-btn-outline">Edit Summary</button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
              <p className="ik-eyebrow">Sample seller form</p>
              <h2 className="ik-display mt-3 text-3xl">Tell us about the property.</h2>
              {err && <p role="alert" className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">{err}</p>}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="sell-owner" className="ik-label">Your name *</label>
                  <input id="sell-owner" type="text" value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="e.g. Ayesha Khan" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="sell-phone" className="ik-label">Pakistani mobile *</label>
                  <input id="sell-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="sell-city" className="ik-label">City</label>
                  <select id="sell-city" value={city} onChange={(e) => setCity(e.target.value)} className="ik-input">
                    {['Karachi', 'Lahore', 'Islamabad'].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="sell-intent" className="ik-label">Intent</label>
                  <select id="sell-intent" value={intent} onChange={(e) => setIntent(e.target.value)} className="ik-input">
                    {['Sell', 'Rent Out'].map((x) => <option key={x}>{x}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="sell-type" className="ik-label">Property type</label>
                  <select id="sell-type" value={type} onChange={(e) => setType(e.target.value)} className="ik-input">
                    {['House', 'Villa', 'Apartment', 'Plot', 'Commercial Floor'].map((x) => <option key={x}>{x}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="sell-area" className="ik-label">Area / size *</label>
                  <input id="sell-area" type="text" value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. 1 Kanal or 2,000 sq. ft" className="ik-input" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="sell-price" className="ik-label">Expected price (optional, demo only)</label>
                  <input id="sell-price" type="text" value={expected} onChange={(e) => setExpected(e.target.value)} placeholder="e.g. PKR 95,00,000" className="ik-input" />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="sell-notes" className="ik-label">Anything else? (optional)</label>
                <textarea id="sell-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Condition, location highlights or preferred timeline" className="ik-input resize-y" />
              </div>
              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                Prepare Demo Summary <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">Demonstration only — no listing is published and no data leaves this page.</p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function RealEstateAbout() {
  return (
    <div>
      <SubPageHeader
        eyebrow="About Northstone · Fictional brokerage"
        title="Property advice with a quieter tone."
        lead="Northstone Properties is a fictional real estate concept created for KH Digital Showroom. Its listings and advisors exist only to demonstrate a clearer property experience."
      />
      <section className="ik-wrap grid gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-6">
          <div className="grid grid-cols-2 gap-4">
            <img src={`${IMG}/farmhouse.jpg`} alt="Sample farmhouse-style residence" loading="lazy" className="aspect-[3/4] w-full rounded-[var(--ik-radius)] border border-[var(--ik-line)] object-cover" />
            <img src={`${IMG}/cabin.jpg`} alt="Sample brick home exterior" loading="lazy" className="mt-8 aspect-[3/4] w-full rounded-[var(--ik-radius)] border border-[var(--ik-line)] object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-center md:col-span-6">
          <p className="ik-eyebrow">What we practise</p>
          <h2 className="ik-display mt-3 text-3xl leading-tight sm:text-4xl">Four habits behind every sample listing.</h2>
          <ul className="mt-8 space-y-5">
            {[
              ['01', 'Plain numbers', 'Areas stay in the unit the owner used. Prices are labelled as demo figures.'],
              ['02', 'Context first', 'Town, area and property type are shown before decoration or sales language.'],
              ['03', 'Compare, then visit', 'A comparison tray helps narrow three addresses before arranging a real viewing.'],
              ['04', 'Honest demonstration', 'This is a portfolio concept — no title, availability or investment advice is claimed.'],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-5 border-b border-[var(--ik-line)] pb-5 last:border-0 last:pb-0">
                <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</span>
                <div>
                  <h3 className="font-bold">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed ik-muted">{d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/real-estate/properties" className="ik-btn">Explore Listings <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/real-estate/contact" className="ik-btn ik-btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap grid gap-8 text-center sm:grid-cols-3">
          {[
            ['18', 'Sample listings documented'],
            ['03', 'Cities represented'],
            ['03', 'Max listings compared'],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="ik-display text-5xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] ik-muted">{l}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function RealEstateContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Buying a home');
  const [message, setMessage] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr('Please enter your name.');
    if (!isValidPakistaniPhone(phone)) return setErr('Enter a valid Pakistani mobile (03XXXXXXXXX).');
    setErr('');
    setSent(true);
  };

  return (
    <div>
      <SubPageHeader
        eyebrow="Contact · Demo desk"
        title="Start a property conversation."
        lead="Questions about a sample listing, selling a property or building a real estate website like this? Reach the desk or prepare a demo message below."
      />
      <section className="ik-wrap grid gap-8 py-12 md:grid-cols-12 md:py-16">
        <div className="space-y-4 md:col-span-5">
          <a href={BUSINESS_CONTACT.phoneHref} className="flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ik-surface-2)]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-bold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>
          <a href={BUSINESS_CONTACT.emailHref} className="flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>
          <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 text-sm ik-muted">
            <p className="font-bold text-[var(--ik-ink)]">Advisory hours (demo)</p>
            <p className="mt-2">Monday – Saturday · 10:00 AM – 7:00 PM PKT</p>
            <p className="mt-1">Karachi · Lahore · Islamabad (fictional offices)</p>
            <p className="mt-3 text-xs">No walk-in address is claimed — this is a portfolio demonstration.</p>
          </div>
        </div>

        <div className="md:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-8 text-center sm:p-12">
              <CheckCircle2 className="h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5 justify-center">Demo message prepared</p>
              <h2 className="ik-display mt-3 text-4xl">Thanks, {name.split(' ')[0]}.</h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed ik-muted">
                Nothing was sent or stored. Your sample {topic.toLowerCase()} message is ready if you would like to
                continue on WhatsApp about a real website or property portal.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href={buildDemoInquiryUrl(`NORTHSTONE PROPERTIES (${topic}: ${message.slice(0, 100)})`, 'Real Estate')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ik-btn"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="ik-btn ik-btn-outline"
                >
                  Write Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
              <p className="ik-eyebrow">Send a demo message</p>
              <h2 className="ik-display mt-3 text-3xl">How can we help?</h2>
              {err && <p role="alert" className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">{err}</p>}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="re-name" className="ik-label">Your name *</label>
                  <input id="re-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Hamza Ali" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="re-phone" className="ik-label">Pakistani mobile *</label>
                  <input id="re-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="re-topic" className="ik-label">Topic</label>
                <select id="re-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="ik-input">
                  {['Buying a home', 'Renting a property', 'Selling a property', 'Commercial advisory', 'Build a Website Like This'].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="mt-5">
                <label htmlFor="re-msg" className="ik-label">Message</label>
                <textarea id="re-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us what you need (optional in this demo)" className="ik-input resize-y" />
              </div>
              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">Prepare Demo Message <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">Demo only — no message is stored, submitted or shared.</p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Route                                                                     */
/* -------------------------------------------------------------------------- */

export default function RealEstateIndustryRoute() {
  return (
    <IndustryShell brandId="real-estate" brandName="NORTHSTONE PROPERTIES" categoryName="Real Estate">
      <RealEstateHeader />
      <main>
        <Routes>
          <Route index element={<RealEstateHome />} />
          <Route path="properties" element={<RealEstateProperties />} />
          <Route path="property/:slug" element={<PropertyDetail />} />
          <Route path="agents" element={<RealEstateAgents />} />
          <Route path="agents/:slug" element={<AgentDetail />} />
          <Route path="sell" element={<RealEstateSell />} />
          <Route path="about" element={<RealEstateAbout />} />
          <Route path="contact" element={<RealEstateContact />} />
        </Routes>
      </main>
      <RealEstateFooter />
    </IndustryShell>
  );
}
