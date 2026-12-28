import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Car,
  Check,
  CheckCircle2,
  Fuel,
  Gauge,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Scale,
  Send,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { DemoNotice, Marquee, SiteFooter, SiteHeader, SubPageHeader } from '../../shared/industry/IndustryKit';
import { formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const IMG = '/assets/industries/automobile';

const FUEL_TYPES = ['All', 'Hybrid', 'Electric', 'Petrol', 'Diesel'] as const;
type FuelFilter = (typeof FUEL_TYPES)[number];

interface Vehicle {
  id: string;
  slug: string;
  name: string;
  make: string;
  year: number;
  fuel: Exclude<FuelFilter, 'All'>;
  trans: string;
  price: number;
  body: string;
  seats: number;
  drive: string;
  zeroToHundred: string;
  power: number;
  engine: string;
  tagline: string;
  img: string;
}

const VEHICLES: Vehicle[] = [
  { id: 'vm-01', slug: 'apex-gt-sedan', name: 'Apex GT Sedan', make: 'Apex', year: 2026, fuel: 'Hybrid', trans: 'Auto', price: 11800000, body: 'Sedan', seats: 5, drive: 'RWD', zeroToHundred: '6.4s', power: 268, engine: '2.0L Turbo Hybrid', tagline: 'The everyday grand tourer.', img: 'blue-sedan' },
  { id: 'vm-02', slug: 'meridian-lx-suv', name: 'Meridian LX SUV', make: 'Meridian', year: 2026, fuel: 'Hybrid', trans: 'Auto', price: 19500000, body: 'SUV', seats: 7, drive: 'AWD', zeroToHundred: '7.8s', power: 295, engine: '3.0L V6 Hybrid', tagline: 'Seven seats, zero compromise.', img: 'front' },
  { id: 'vm-03', slug: 'strada-coupe-r', name: 'Strada Coupé R', make: 'Strada', year: 2025, fuel: 'Petrol', trans: 'Auto', price: 24200000, body: 'Coupé', seats: 4, drive: 'RWD', zeroToHundred: '4.1s', power: 405, engine: '3.0L Twin-Turbo', tagline: 'A grand tourer with a sharp edge.', img: 'coupe' },
  { id: 'vm-04', slug: 'kestrel-ev-x', name: 'Kestrel EV-X', make: 'Kestrel', year: 2026, fuel: 'Electric', trans: 'Auto', price: 16400000, body: 'Crossover', seats: 5, drive: 'AWD', zeroToHundred: '4.8s', power: 384, engine: 'Dual-Motor · 82 kWh', tagline: 'Silent, instant, effortless.', img: 'white-sportback' },
  { id: 'vm-05', slug: 'vortex-urban-hatch', name: 'Vortex Urban Hatch', make: 'Vortex', year: 2025, fuel: 'Petrol', trans: 'Manual', price: 5400000, body: 'Hatchback', seats: 5, drive: 'FWD', zeroToHundred: '9.6s', power: 148, engine: '1.2L Turbo', tagline: 'Small footprint, big city energy.', img: 'mini' },
  { id: 'vm-06', slug: 'atlas-4x4-overland', name: 'Atlas 4x4 Overland', make: 'Atlas', year: 2026, fuel: 'Diesel', trans: 'Auto', price: 22900000, body: 'Off-roader', seats: 5, drive: '4WD', zeroToHundred: '8.4s', power: 286, engine: '2.8L Turbo Diesel', tagline: 'Built for the road that ends.', img: 'road' },
  { id: 'vm-07', slug: 'apex-touring-s', name: 'Apex Touring S', make: 'Apex', year: 2025, fuel: 'Hybrid', trans: 'Auto', price: 13200000, body: 'Sedan', seats: 5, drive: 'AWD', zeroToHundred: '5.9s', power: 296, engine: '2.5L Hybrid', tagline: 'Long distances, lighter footprint.', img: 'sedan' },
  { id: 'vm-08', slug: 'meridian-city-crossover', name: 'Meridian City Crossover', make: 'Meridian', year: 2025, fuel: 'Petrol', trans: 'Auto', price: 9600000, body: 'Crossover', seats: 5, drive: 'FWD', zeroToHundred: '8.9s', power: 180, engine: '1.5L Turbo', tagline: 'Urban flexibility, elevated view.', img: 'sport-blue' },
  { id: 'vm-09', slug: 'kestrel-ev-compact', name: 'Kestrel EV Compact', make: 'Kestrel', year: 2026, fuel: 'Electric', trans: 'Auto', price: 11200000, body: 'Hatchback', seats: 5, drive: 'FWD', zeroToHundred: '7.2s', power: 214, engine: 'Single-Motor · 66 kWh', tagline: 'The city electric, simplified.', img: 'mini' },
  { id: 'vm-10', slug: 'strada-executive', name: 'Strada Executive', make: 'Strada', year: 2026, fuel: 'Hybrid', trans: 'Auto', price: 17800000, body: 'Sedan', seats: 5, drive: 'AWD', zeroToHundred: '5.2s', power: 335, engine: '3.0L Inline-6 Hybrid', tagline: 'Quiet power for the back seat.', img: 'grey-coupe' },
  { id: 'vm-11', slug: 'atlas-crew-cab', name: 'Atlas Crew Cab 4x4', make: 'Atlas', year: 2025, fuel: 'Diesel', trans: 'Manual', price: 14600000, body: 'Pickup', seats: 5, drive: '4WD', zeroToHundred: '8.9s', power: 276, engine: '2.8L Turbo Diesel', tagline: 'Workhorse manners, weekend plans.', img: 'front' },
  { id: 'vm-12', slug: 'vortex-sedan-eco', name: 'Vortex Sedan Eco', make: 'Vortex', year: 2024, fuel: 'Hybrid', trans: 'Auto', price: 6900000, body: 'Sedan', seats: 5, drive: 'FWD', zeroToHundred: '9.1s', power: 168, engine: '1.6L Hybrid', tagline: 'Every kilometre, accounted for.', img: 'blue-sedan' },
  { id: 'vm-13', slug: 'apex-sport-wagon', name: 'Apex Sport Wagon', make: 'Apex', year: 2026, fuel: 'Petrol', trans: 'Auto', price: 14900000, body: 'Wagon', seats: 5, drive: 'AWD', zeroToHundred: '5.4s', power: 315, engine: '2.5L Turbo Hybrid', tagline: 'Estate practicality, sport pace.', img: 'white-sportback' },
  { id: 'vm-14', slug: 'meridian-grand-7', name: 'Meridian Grand 7-Seat', make: 'Meridian', year: 2026, fuel: 'Diesel', trans: 'Auto', price: 26500000, body: 'SUV', seats: 7, drive: 'AWD', zeroToHundred: '6.7s', power: 362, engine: '3.5L V6 Hybrid', tagline: 'First-class space for the whole family.', img: 'white-super' },
  { id: 'vm-15', slug: 'strada-roadster', name: 'Strada Roadster', make: 'Strada', year: 2025, fuel: 'Petrol', trans: 'Auto', price: 28900000, body: 'Roadster', seats: 2, drive: 'RWD', zeroToHundred: '3.6s', power: 436, engine: '3.8L Flat-Six', tagline: 'Open air, pure intent.', img: 'red-super' },
  { id: 'vm-16', slug: 'kestrel-ev-tour', name: 'Kestrel EV Long-Range', make: 'Kestrel', year: 2026, fuel: 'Electric', trans: 'Auto', price: 21400000, body: 'Crossover', seats: 5, drive: 'AWD', zeroToHundred: '4.6s', power: 402, engine: 'Dual-Motor · 100 kWh', tagline: 'Distance without drama.', img: 'yellow-super' },
  { id: 'vm-17', slug: 'atlas-trail-pro', name: 'Atlas Trail Pro', make: 'Atlas', year: 2025, fuel: 'Diesel', trans: 'Auto', price: 18700000, body: 'Off-roader', seats: 5, drive: '4WD', zeroToHundred: '7.6s', power: 306, engine: '3.0L Turbo Diesel', tagline: 'Trail-ready from the factory.', img: 'hero' },
  { id: 'vm-18', slug: 'vortex-rs-turbo', name: 'Vortex RS Turbo', make: 'Vortex', year: 2026, fuel: 'Petrol', trans: 'Manual', price: 8200000, body: 'Hatchback', seats: 5, drive: 'FWD', zeroToHundred: '6.3s', power: 228, engine: '1.6L Turbo', tagline: 'Hot-hatch heart, daily manners.', img: 'yellow-coupe' },
];

const MAKES = ['Apex', 'Meridian', 'Strada', 'Kestrel', 'Vortex', 'Atlas'];

const MARQUES = [
  { name: 'Apex', note: 'Hybrid grand tourers & sporting estates.', img: 'sedan', years: 'Est. demo 1984' },
  { name: 'Meridian', note: 'Seven-seat family flagships and crossovers.', img: 'front', years: 'Est. demo 1971' },
  { name: 'Strada', note: 'Coupés, roadsters and twin-turbo sixes.', img: 'coupe', years: 'Est. demo 1962' },
  { name: 'Kestrel', note: 'All-electric crossovers with long range.', img: 'white-sportback', years: 'Est. demo 2019' },
  { name: 'Vortex', note: 'Light, eager hatchbacks for the city.', img: 'mini', years: 'Est. demo 1998' },
  { name: 'Atlas', note: 'Turbo-diesel 4x4s and crew cabs.', img: 'road', years: 'Est. demo 1977' },
];

const FUEL_CARDS: { fuel: Exclude<FuelFilter, 'All'>; icon: React.ReactNode; blurb: string }[] = [
  { fuel: 'Electric', icon: <Zap className="h-5 w-5" aria-hidden="true" />, blurb: 'Instant torque, silent miles, home-charge friendly.' },
  { fuel: 'Hybrid', icon: <Sparkles className="h-5 w-5" aria-hidden="true" />, blurb: 'Petrol confidence with electric efficiency in town.' },
  { fuel: 'Petrol', icon: <Gauge className="h-5 w-5" aria-hidden="true" />, blurb: 'Rev-happy response and lightweight balance.' },
  { fuel: 'Diesel', icon: <Fuel className="h-5 w-5" aria-hidden="true" />, blurb: 'Low-down pulling power for long routes and trails.' },
];

const SERVICES = [
  { icon: <Car className="h-5 w-5" aria-hidden="true" />, name: 'New Vehicle Sales', desc: 'Browse 18 fictional showroom models with priced trim levels and clear sample specifications.', tag: 'Demo showroom' },
  { icon: <CalendarDays className="h-5 w-5" aria-hidden="true" />, name: 'Test Drives', desc: 'Prepare a demo test-drive enquiry for any model — no slot is actually reserved.', tag: 'By enquiry' },
  { icon: <Scale className="h-5 w-5" aria-hidden="true" />, name: 'Trade-In Valuation', desc: 'A structured sample walkaround checklist for your current car, handled on WhatsApp.', tag: 'Sample only' },
  { icon: <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />, name: 'Finance Guidance', desc: 'Illustrative instalment math with down payment and tenure options — not a finance offer.', tag: '0% demo math' },
  { icon: <Wrench className="h-5 w-5" aria-hidden="true" />, name: 'Scheduled Inspection', desc: 'A fictional service menu covering oil, brakes, tyres and seasonal checks.', tag: 'Sample menu' },
  { icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />, name: 'Delivery & Handover', desc: 'A demonstration handover checklist with documentation and ownership folder mock-ups.', tag: 'Demo process' },
];

const OWNERSHIP_STEPS = [
  { no: '01', title: 'Shortlist & compare', text: 'Filter by fuel type or marque, then place two vehicles side by side to compare sample specs.' },
  { no: '02', title: 'Estimate a monthly figure', text: 'Use the illustrative estimator on any vehicle page — visible 0% math, no hidden fees.' },
  { no: '03', title: 'Request a test drive', text: 'Send a prepared demo message on WhatsApp with the model and your preferred contact number.' },
];

const NAV = [
  { label: 'Inventory', to: '/automobile/inventory' },
  { label: 'Marques', to: '/automobile/brands' },
  { label: 'Services', to: '/automobile/services' },
  { label: 'About', to: '/automobile/about' },
  { label: 'Contact', to: '/automobile/contact' },
];

function AutomobileHeader() {
  return (
    <SiteHeader
      brandName="Vantage Motors"
      categoryName="Automobile & Car Dealership"
      mark="automobile"
      homePath="/automobile"
      nav={NAV}
      announcement="Demo Dealership · 18 Fictional Vehicles · Illustrative 0% Instalment Math · No Live Stock Or Finance Offers"
      cta={{ label: 'Test Drive', to: '/automobile/contact' }}
      wordmarkClass="text-[20px] sm:text-[22px] tracking-[0.08em]"
    />
  );
}

function AutomobileFooter() {
  return (
    <SiteFooter
      brandName="Vantage Motors"
      categoryName="Automobile & Car Dealership"
      mark="automobile"
      tagline="A fictional performance dealership built like a spec sheet — sharp geometry, signal red accents and numbers that always tell you they are samples."
      nav={[
        { label: 'Home', to: '/automobile' },
        { label: 'Inventory (18)', to: '/automobile/inventory' },
        { label: 'Marques (6)', to: '/automobile/brands' },
        { label: 'Services', to: '/automobile/services' },
      ]}
      secondaryNav={[
        { label: 'About', to: '/automobile/about' },
        { label: 'Book Test Drive', to: '/automobile/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Vantage Motors is a fictional dealership experience inside KH Digital Showroom. Vehicles, trims, specifications, prices and instalment estimates are sample content. No real stock, finance offer, sale or test drive is represented."
    />
  );
}

function SpecPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-l-2 border-[var(--ik-accent)] pl-3">
      <span className="text-[9px] font-bold uppercase tracking-[0.18em] ik-muted">{label}</span>
      <span className="text-sm font-semibold tabular-nums">{value}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function AutomobileHome() {
  const featured = [VEHICLES[2], VEHICLES[3], VEHICLES[14], VEHICLES[5], VEHICLES[9], VEHICLES[17]];

  return (
    <div>
      {/* Dark spec-sheet hero */}
      <section className="relative overflow-hidden bg-[var(--ik-band)] text-[var(--ik-band-ink)]">
        <div className="ik-grid-lines pointer-events-none absolute inset-0 opacity-[0.14]" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-[var(--ik-accent)] opacity-20 blur-[110px]" aria-hidden="true" />
        <div className="ik-wrap relative grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="ik-rise lg:col-span-6">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--ik-accent)]">
              <span className="inline-flex h-6 w-6 items-center justify-center bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]">V</span>
              Precision Dealership · Demo Experience
            </p>
            <h1 className="ik-display mt-5 text-[3.4rem] leading-[0.9] sm:text-[4.6rem] lg:text-[5.6rem]">
              Engineered
              <br />
              clarity.
              <br />
              <span className="text-[var(--ik-accent)]">Honest specs.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/65 sm:text-base">
              Eighteen fictional vehicles, side-by-side comparison and a transparent instalment estimator. No live
              stock, no pressure — just clean numbers you can read at a glance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/automobile/inventory" className="ik-btn ik-btn-lg">
                Browse 18 Vehicles <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/automobile/contact" className="ik-btn ik-btn-lg !border-white/25 !text-white">
                Book a Test Drive
              </Link>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-4">
              {[
                ['18', 'Demo vehicles'],
                ['06', 'Fictional marques'],
                ['04', 'Fuel types'],
                ['0%', 'Demo math'],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="ik-display text-[2.3rem] leading-none text-[var(--ik-accent)] tabular-nums">{n}</p>
                  <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white/50">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="ik-rise ik-rise-2 lg:col-span-6">
            <div className="relative">
              <div className="relative overflow-hidden rounded-[var(--ik-radius)] border border-white/15">
                <img
                  src={`${IMG}/hero.jpg`}
                  alt="Vantage Motors illustrative performance car on an open road"
                  className="aspect-[16/11] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute left-5 top-5 flex items-center gap-2">
                  <span className="bg-[var(--ik-accent)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-ink)]">
                    Featured demo
                  </span>
                  <span className="bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
                    VX—26
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Illustrative showroom visual</p>
                    <p className="ik-display mt-1 text-2xl uppercase leading-none text-white sm:text-3xl">Built to be compared</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                    <span className="h-2 w-2 rounded-full bg-[var(--ik-accent)]" aria-hidden="true" /> Demo only
                  </span>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ['From', 'PKR 5.4M'],
                  ['Body styles', '8 types'],
                  ['Compare', 'Up to 2'],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-[var(--ik-radius)] border border-white/12 bg-white/[0.04] px-4 py-3">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">{k}</p>
                    <p className="mt-1 text-sm font-semibold tabular-nums">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[var(--ik-band)] text-[var(--ik-band-ink)]">
        <Marquee items={['18 Demo Vehicles', 'Side-by-Side Compare', '0% Instalment Math', 'Hybrid · Electric · Petrol · Diesel', 'Six Fictional Marques']} />
      </div>

      {/* Fuel type gateway */}
      <section className="ik-section">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">Find your drivetrain</p>
              <h2 className="ik-display mt-3 max-w-2xl text-[2.5rem] leading-[0.96] sm:text-5xl">
                Four ways to <span className="text-[var(--ik-accent-text)]">make progress.</span>
              </h2>
            </div>
            <Link to="/automobile/inventory" className="ik-btn ik-btn-outline shrink-0">
              Full Inventory <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FUEL_CARDS.map((f) => {
              const count = VEHICLES.filter((v) => v.fuel === f.fuel).length;
              return (
                <Link
                  key={f.fuel}
                  to={`/automobile/inventory?fuel=${f.fuel}`}
                  className="group flex flex-col rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 transition-colors hover:border-[var(--ik-accent)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                      {f.icon}
                    </span>
                    <span className="ik-display text-3xl leading-none text-[var(--ik-line)] tabular-nums transition-colors group-hover:text-[var(--ik-accent)]">
                      {String(count).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="ik-display mt-6 text-[1.7rem] uppercase leading-none">{f.fuel}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{f.blurb}</p>
                  <span className="mt-5 inline-flex items-center gap-2 border-t border-[var(--ik-line)] pt-4 text-[10px] font-bold uppercase tracking-[0.18em]">
                    View {f.fuel} models
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured vehicles — dark technical grid */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow !text-[var(--ik-accent)]">Showroom floor · Six of eighteen</p>
              <h2 className="ik-display mt-3 max-w-2xl text-[2.6rem] leading-[0.95] sm:text-5xl">
                The shortlist, <span className="text-[var(--ik-accent)]">curated.</span>
              </h2>
            </div>
            <Link to="/automobile/inventory" className="ik-btn ik-btn-paper shrink-0">
              All 18 Vehicles <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((v) => (
              <Link
                key={v.id}
                to={`/automobile/vehicle/${v.slug}`}
                className="group flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-white/12 bg-white/[0.04] transition-colors hover:border-[var(--ik-accent)]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={`${IMG}/${v.img}.jpg`}
                    alt={`${v.name} — illustrative vehicle photography`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 bg-[var(--ik-accent)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-ink)]">
                    {v.fuel}
                  </span>
                  <span className="absolute right-4 top-4 bg-black/55 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
                    {v.year}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">{v.make} · {v.body}</span>
                    <ArrowUpRight className="h-4 w-4 text-white/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ik-accent)]" aria-hidden="true" />
                  </div>
                  <h3 className="ik-display mt-2 text-[1.8rem] uppercase leading-none">{v.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-white/55">{v.tagline}</p>
                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-white/12 pt-4">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">Demo price</p>
                      <p className="mt-0.5 text-base font-bold tabular-nums">{formatPKR(v.price)}</p>
                    </div>
                    <span className="text-[11px] font-semibold tabular-nums text-white/60">{v.power} hp</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Estimator teaser + ownership steps */}
      <section className="ik-section">
        <div className="ik-wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img src={`${IMG}/road.jpg`} alt="Illustrative sedan driving on an open road at dusk" loading="lazy" className="aspect-[16/11] w-full object-cover" />
              </div>
              <div className="absolute -bottom-5 right-4 w-[64%] max-w-[290px] rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 shadow-[0_22px_50px_-30px_rgba(0,0,0,0.45)] sm:right-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">Instalment preview</p>
                <p className="ik-display mt-2 text-[2rem] leading-none tabular-nums">{formatPKR(13900)}<span className="text-sm font-normal ik-muted"> /mo</span></p>
                <p className="mt-2 text-[11px] leading-relaxed ik-muted">Sample only: 30% down · 60 months · 0% math</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--ik-surface-2)]">
                  <div className="h-full w-[70%] rounded-full bg-[var(--ik-accent)]" />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="ik-eyebrow">How it works · Demo buying path</p>
            <h2 className="ik-display mt-3 text-[2.5rem] leading-[0.96] sm:text-5xl">
              Three clear steps <span className="text-[var(--ik-accent-text)]">to a decision.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed ik-muted">
              No haggling theatre and no hidden numbers. This demo is built so the research part of buying a car feels
              calm, legible and quick.
            </p>
            <ol className="mt-8 space-y-5">
              {OWNERSHIP_STEPS.map((s) => (
                <li key={s.no} className="flex gap-5 border-b border-[var(--ik-line)] pb-5 last:border-0 last:pb-0">
                  <span className="ik-display text-3xl leading-none text-[var(--ik-accent-text)] tabular-nums">{s.no}</span>
                  <div>
                    <h3 className="text-base font-bold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed ik-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/automobile/inventory" className="ik-btn">Open Inventory <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/automobile/services" className="ik-btn ik-btn-outline">Dealership Services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Marques strip */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">The fictional marques</p>
              <h2 className="ik-display mt-3 text-[2.3rem] leading-none sm:text-4xl">Six badges. One standard.</h2>
            </div>
            <Link to="/automobile/brands" className="ik-link shrink-0">Explore all marques <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-line)] sm:grid-cols-3 lg:grid-cols-6">
            {MAQUES_SAFE.map((m) => (
              <Link key={m.name} to={`/automobile/inventory?make=${m.name}`} className="group flex flex-col justify-between bg-[var(--ik-surface)] p-5 transition-colors hover:bg-[var(--ik-surface-2)]">
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] ik-muted">{m.years}</span>
                <span className="ik-display mt-8 text-2xl uppercase leading-none tracking-[0.06em] group-hover:text-[var(--ik-accent-text)]">{m.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Red CTA band */}
      <section className="bg-[var(--ik-accent)] py-14 text-[var(--ik-accent-ink)] md:py-16">
        <div className="ik-wrap flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] opacity-75">Demo test-drive desk</p>
            <h2 className="ik-display mt-2 max-w-2xl text-[2.5rem] leading-[0.95] sm:text-5xl">
              Pick a car. We&rsquo;ll prepare the demo message.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/automobile/contact" className="ik-btn ik-btn-lg ik-btn-paper">Book a Test Drive <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/automobile/inventory" className="ik-btn ik-btn-lg !border-current !text-current">Compare Models</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* Using a stable reference so the quick marques strip stays readable in markup. */
const MAQUES_SAFE = MARQUES;

/* -------------------------------------------------------------------------- */
/*  Inventory                                                                 */
/* -------------------------------------------------------------------------- */

function AutomobileInventory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [compare, setCompare] = useState<string[]>([]);
  const [limitNote, setLimitNote] = useState('');

  const fuelParam = searchParams.get('fuel');
  const makeParam = searchParams.get('make');
  const fuel: FuelFilter = (FUEL_TYPES as readonly string[]).includes(fuelParam ?? '') ? (fuelParam as FuelFilter) : 'All';
  const make = MAKES.includes(makeParam ?? '') ? (makeParam as string) : 'All';

  const updateFilter = (key: 'fuel' | 'make', value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'All') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
    setLimitNote('');
  };

  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
    setLimitNote('');
  };

  const filtered = useMemo(
    () => VEHICLES.filter((v) => (fuel === 'All' || v.fuel === fuel) && (make === 'All' || v.make === make)),
    [fuel, make],
  );

  const compared = VEHICLES.filter((v) => compare.includes(v.id));

  const toggleCompare = (id: string) => {
    if (compare.includes(id)) {
      setCompare((prev) => prev.filter((x) => x !== id));
      setLimitNote('');
      return;
    }
    if (compare.length >= 2) {
      setLimitNote('You can compare two vehicles at a time. Remove one from the tray to add another.');
      return;
    }
    setCompare((prev) => [...prev, id]);
    setLimitNote('');
  };

  const compareRows: [string, (v: Vehicle) => string][] = [
    ['Demo price', (v) => formatPKR(v.price)],
    ['Year', (v) => String(v.year)],
    ['Body style', (v) => v.body],
    ['Fuel', (v) => v.fuel],
    ['Transmission', (v) => v.trans],
    ['Seats', (v) => String(v.seats)],
    ['Drive', (v) => v.drive],
    ['0 – 100 km/h (sample)', (v) => v.zeroToHundred],
    ['Power (sample)', (v) => `${v.power} hp`],
    ['Engine / battery', (v) => v.engine],
  ];

  return (
    <div>
      <SubPageHeader
        eyebrow="Inventory · 18 fictional vehicles"
        title="Compare the numbers that matter."
        lead="Filter by fuel or marque, then select up to two vehicles for a side-by-side demonstration spec table. Every model, price and specification here is sample content."
      />

      <section className="ik-wrap py-10 md:py-14">
        {/* Filter bar */}
        <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="ik-eyebrow">Filter by fuel</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {FUEL_TYPES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => updateFilter('fuel', f)}
                    aria-pressed={fuel === f}
                    className={`ik-chip ${fuel === f ? 'ik-chip-active' : ''}`}
                  >
                    {f}
                    {f !== 'All' && (
                      <span className="ml-1 text-[10px] tabular-nums opacity-60">
                        {VEHICLES.filter((v) => v.fuel === f).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-end gap-3">
              <div>
                <label htmlFor="inv-make" className="ik-label">Marque</label>
                <select id="inv-make" value={make} onChange={(e) => updateFilter('make', e.target.value)} className="ik-input !min-h-[42px] !w-auto min-w-[160px]">
                  <option value="All">All marques</option>
                  {MAKES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <button type="button" onClick={resetFilters} className="ik-btn ik-btn-outline ik-btn-sm !min-h-[42px]">
                Reset filters
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold tabular-nums" role="status">
            Showing {filtered.length} of {VEHICLES.length} vehicles
            {fuel !== 'All' && <span className="ik-muted"> · {fuel}</span>}
            {make !== 'All' && <span className="ik-muted"> · {make}</span>}
          </p>
          <p className="text-[11px] uppercase tracking-[0.14em] ik-muted">Compare tray: {compare.length}/2 selected</p>
        </div>

        {limitNote && (
          <p role="status" className="mt-4 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-3 text-xs font-semibold">
            {limitNote}
          </p>
        )}

        {/* Compare tray — full table appears once two cars are selected */}
        {compared.length > 0 && (
          <div className="mt-6 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] px-5 py-4">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <Scale className="h-4 w-4 text-[var(--ik-accent-text)]" aria-hidden="true" />
                Compare tray · {compared.length}/2
              </p>
              <button type="button" onClick={() => { setCompare([]); setLimitNote(''); }} className="ik-link !border-0 !pb-0">Clear all</button>
            </div>

            <div className="grid gap-px bg-[var(--ik-line)] sm:grid-cols-2">
              {compared.map((v) => (
                <div key={v.id} className="flex items-center gap-4 bg-[var(--ik-surface)] p-4 sm:p-5">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-[max(2px,calc(var(--ik-radius)-2px))] border border-[var(--ik-line)]">
                    <img src={`${IMG}/${v.img}.jpg`} alt={`${v.name} — illustrative vehicle photography`} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{v.make} · {v.year}</p>
                    <p className="ik-display mt-0.5 truncate text-lg uppercase leading-none">{v.name}</p>
                    <p className="mt-1 text-xs font-semibold tabular-nums">{formatPKR(v.price)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCompare(v.id)}
                    aria-label={`Remove ${v.name} from compare`}
                    className="ik-icon-btn !h-9 !w-9 shrink-0"
                  >
                    ×
                  </button>
                </div>
              ))}
              {compared.length === 1 && (
                <div className="flex items-center justify-center gap-2 bg-[var(--ik-surface)] p-5 text-center text-xs ik-muted">
                  <Scale className="h-4 w-4" aria-hidden="true" />
                  Select one more vehicle below to build the side-by-side table.
                </div>
              )}
            </div>

            {compared.length === 2 && (
              <div className="border-t border-[var(--ik-line)] p-4 sm:p-5">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead>
                      <tr>
                        <th scope="col" className="w-[28%] pb-3 text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Specification (demo)</th>
                        {compared.map((v) => (
                          <th key={v.id} scope="col" className="pb-3 pl-4">
                            <span className="ik-display block text-lg uppercase leading-none">{v.name}</span>
                            <Link to={`/automobile/vehicle/${v.slug}`} className="ik-link mt-2 !text-[10px]">Full spec sheet</Link>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {compareRows.map(([label, getVal], rowIdx) => {
                        const vals = compared.map(getVal);
                        return (
                          <tr key={label} className={rowIdx % 2 === 0 ? 'bg-[var(--ik-surface-2)]' : ''}>
                            <th scope="row" className="px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] ik-muted">{label}</th>
                            {vals.map((val, i) => (
                              <td key={`${label}-${i}`} className={`px-4 py-2.5 font-semibold tabular-nums ${i > 0 && vals[0] !== vals[1] ? 'text-[var(--ik-accent-text)]' : ''}`}>
                                {val}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed ik-muted">
                  Highlighted cells show where the two fictional vehicles differ. All figures are illustrative demo
                  data and do not describe real vehicles.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Vehicle grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-16 text-center">
            <SlidersHorizontal className="mx-auto h-8 w-8 text-[var(--ik-accent-text)]" aria-hidden="true" />
            <h2 className="ik-display mt-4 text-3xl uppercase">No demo vehicles match those filters</h2>
            <p className="mx-auto mt-2 max-w-md text-sm ik-muted">Try a different fuel type or marque combination.</p>
            <button type="button" onClick={resetFilters} className="ik-btn mt-6">Reset all filters</button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((v) => {
              const selected = compare.includes(v.id);
              return (
                <article
                  key={v.id}
                  className={`group flex flex-col overflow-hidden rounded-[var(--ik-radius)] border bg-[var(--ik-surface)] transition-colors ${
                    selected ? 'border-[var(--ik-accent)]' : 'border-[var(--ik-line)] hover:border-[var(--ik-accent)]'
                  }`}
                >
                  <Link to={`/automobile/vehicle/${v.slug}`} className="ik-zoom relative block overflow-hidden">
                    <img
                      src={`${IMG}/${v.img}.jpg`}
                      alt={`${v.name} — illustrative vehicle photography`}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 bg-[var(--ik-band)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-band-ink)]">
                      {v.fuel}
                    </span>
                    <span className="absolute right-4 top-4 bg-[var(--ik-accent)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-ink)] tabular-nums">
                      {v.year}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">{v.make} · {v.body}</p>
                    <Link to={`/automobile/vehicle/${v.slug}`}>
                      <h2 className="ik-display mt-1.5 text-[1.65rem] uppercase leading-none transition-colors group-hover:text-[var(--ik-accent-text)]">
                        {v.name}
                      </h2>
                    </Link>
                    <p className="mt-2 text-sm leading-relaxed ik-muted">{v.tagline}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="ik-tag">{v.trans}</span>
                      <span className="ik-tag">{v.drive}</span>
                      <span className="ik-tag">{v.power} hp</span>
                    </div>

                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Demo price</p>
                        <p className="mt-0.5 text-base font-bold tabular-nums">{formatPKR(v.price)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleCompare(v.id)}
                        aria-pressed={selected}
                        className={`ik-chip !min-h-[36px] ${selected ? 'ik-chip-active' : ''}`}
                      >
                        {selected ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Scale className="h-3.5 w-3.5" aria-hidden="true" />}
                        {selected ? 'Selected' : 'Compare'}
                      </button>
                    </div>
                    <Link to={`/automobile/vehicle/${v.slug}`} className="ik-btn ik-btn-outline ik-btn-sm mt-4 w-full">
                      View Spec Sheet <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <DemoNotice className="mt-8">
          All 18 vehicles, marques, specifications, prices and comparisons are fictional sample data created for KH
          Digital Showroom. Imagery is illustrative stock photography and does not depict these fictional models.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Vehicle detail + illustrative instalment estimator                        */
/* -------------------------------------------------------------------------- */

function VehicleDetail() {
  const { slug } = useParams();
  const v = VEHICLES.find((x) => x.slug === slug);
  const [downPct, setDownPct] = useState(30);
  const [months, setMonths] = useState(48);

  if (!v) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Inventory</p>
        <h1 className="ik-display mt-3 text-5xl uppercase">Vehicle not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">That demo model is not part of this fictional inventory.</p>
        <Link to="/automobile/inventory" className="ik-btn mt-7">Back to Inventory</Link>
      </div>
    );
  }

  const idx = VEHICLES.indexOf(v);
  const next = VEHICLES[(idx + 1) % VEHICLES.length];
  const prev = VEHICLES[(idx - 1 + VEHICLES.length) % VEHICLES.length];
  const principal = v.price * (1 - downPct / 100);
  const downAmount = v.price - principal;
  const monthlyEstimate = Math.round(principal / months);
  const similar = VEHICLES.filter((x) => x.id !== v.id && (x.fuel === v.fuel || x.make === v.make)).slice(0, 3);
  const whatsapp = buildDemoInquiryUrl(`VANTAGE MOTORS (Test Drive: ${v.name} · ${formatPKR(v.price)} · Demo)`, 'Automobile & Car Dealership');

  const specSheet: [string, string][] = [
    ['Body style', v.body],
    ['Seats', String(v.seats)],
    ['Drivetrain', v.drive],
    ['Transmission', v.trans],
    ['Fuel', v.fuel],
    ['Engine / battery', v.engine],
    ['Power (sample)', `${v.power} hp`],
    ['0 – 100 km/h (sample)', v.zeroToHundred],
    ['Model year', String(v.year)],
    ['Marque', v.make],
  ];

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-bold uppercase tracking-[0.14em] ik-muted">
          <Link to="/automobile" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/automobile/inventory" className="hover:text-[var(--ik-ink)]">Inventory</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{v.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-10 md:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">{v.make} · {v.year} · Demo Vehicle {String(idx + 1).padStart(2, '0')} / 18</p>
            <h1 className="ik-display mt-4 text-[3.2rem] uppercase leading-[0.9] tracking-[-0.03em] sm:text-[4.4rem]">{v.name}</h1>
            <p className="mt-4 text-lg leading-relaxed ik-muted">{v.tagline}</p>

            <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Demo price</p>
                <p className="ik-display text-[2.4rem] leading-none tabular-nums text-[var(--ik-accent-text)]">{formatPKR(v.price)}</p>
              </div>
              <div className="flex flex-wrap gap-2 pb-1">
                <span className="ik-tag ik-tag-accent">{v.fuel}</span>
                <span className="ik-tag">{v.body}</span>
                <span className="ik-tag">{v.trans}</span>
              </div>
            </div>

            <div className="relative mt-7 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img
                src={`${IMG}/${v.img}.jpg`}
                alt={`${v.name} — illustrative vehicle photography for a fictional model`}
                className="aspect-[16/10] w-full object-cover"
              />
              <span className="absolute left-4 top-4 bg-[var(--ik-band)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-band-ink)] backdrop-blur">
                Illustrative stock photo
              </span>
              <span className="absolute bottom-4 right-4 bg-[var(--ik-accent)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-ink)]">
                Demo model
              </span>
            </div>

            {/* Quick spec strip */}
            <dl className="mt-6 grid grid-cols-2 gap-5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:grid-cols-4 sm:p-6">
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.18em] ik-muted">Power</dt>
                <dd className="mt-1 text-lg font-bold tabular-nums">{v.power} hp</dd>
              </div>
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.18em] ik-muted">0 – 100 km/h</dt>
                <dd className="mt-1 text-lg font-bold tabular-nums">{v.zeroToHundred}</dd>
              </div>
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.18em] ik-muted">Drivetrain</dt>
                <dd className="mt-1 text-lg font-bold">{v.drive}</dd>
              </div>
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.18em] ik-muted">Seats</dt>
                <dd className="mt-1 text-lg font-bold tabular-nums">{v.seats}</dd>
              </div>
            </dl>

            {/* Full spec sheet */}
            <div className="mt-10">
              <p className="ik-eyebrow">Technical sheet</p>
              <h2 className="ik-display mt-2 text-3xl uppercase leading-none sm:text-4xl">Every sample number, on one page.</h2>
              <dl className="mt-5 grid gap-px overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-line)] sm:grid-cols-2">
                {specSheet.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 bg-[var(--ik-surface)] px-4 py-3.5">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{label}</dt>
                    <dd className="text-right text-sm font-semibold tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2.5 text-[11px] leading-relaxed ik-muted">
                Specifications are fictional demonstration figures for a non-existent vehicle. They are not measurements
                of any real car.
              </p>
            </div>
          </div>

          {/* Sticky estimator rail */}
          <aside className="lg:col-span-5">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="ik-eyebrow">Instalment estimator</p>
                  <span className="ik-tag ik-tag-accent">Demo math</span>
                </div>
                <h2 className="ik-display mt-3 text-[1.9rem] uppercase leading-none">Illustrative monthly figure</h2>
                <p className="mt-2 text-sm leading-relaxed ik-muted">
                  A simple 0% demonstration: the financed balance is divided evenly across your chosen tenure. Not a
                  finance offer.
                </p>

                <div className="mt-6">
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor="down-range" className="text-[11px] font-bold uppercase tracking-[0.14em]">Down payment</label>
                    <span className="ik-display text-2xl leading-none tabular-nums text-[var(--ik-accent-text)]">{downPct}%</span>
                  </div>
                  <input
                    id="down-range"
                    type="range"
                    min={10}
                    max={60}
                    step={5}
                    value={downPct}
                    onChange={(e) => setDownPct(Number(e.target.value))}
                    className="mt-3 w-full accent-[var(--ik-accent)]"
                    aria-valuetext={`${downPct} percent down payment`}
                  />
                  <div className="mt-1 flex justify-between text-[10px] tabular-nums ik-muted">
                    <span>10%</span><span>35%</span><span>60%</span>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em]" id="tenure-label">Tenure</p>
                  <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-labelledby="tenure-label">
                    {[24, 36, 48, 60].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonths(m)}
                        aria-pressed={months === m}
                        className={`ik-chip justify-center ${months === m ? 'ik-chip-active' : ''}`}
                      >
                        {m} mo
                      </button>
                    ))}
                  </div>
                </div>

                <dl className="mt-6 space-y-3 rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)] p-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="ik-muted">Vehicle price (demo)</dt>
                    <dd className="font-semibold tabular-nums">{formatPKR(v.price)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="ik-muted">Down payment ({downPct}%)</dt>
                    <dd className="font-semibold tabular-nums">{formatPKR(Math.round(downAmount))}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="ik-muted">Financed balance</dt>
                    <dd className="font-semibold tabular-nums">{formatPKR(Math.round(principal))}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-3">
                    <dt className="font-bold">Monthly estimate</dt>
                    <dd className="ik-display text-[1.7rem] leading-none tabular-nums text-[var(--ik-accent-text)]">
                      {formatPKR(monthlyEstimate)}
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 text-[11px] leading-relaxed ik-muted">
                  Illustrative arithmetic only: ({formatPKR(v.price)} × {100 - downPct}%) ÷ {months} months. Excludes
                  mark-up, fees, insurance and taxes — none of which are quoted in this demo.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn ik-btn-lg w-full">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" /> Request Test Drive (Demo)
                  </a>
                  <Link to="/automobile/inventory" className="ik-btn ik-btn-outline w-full">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Compare with others
                  </Link>
                </div>
              </div>

              <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Direct desk</p>
                <a href={BUSINESS_CONTACT.phoneHref} className="mt-1.5 block text-lg font-bold tabular-nums hover:text-[var(--ik-accent-text)]">
                  {BUSINESS_CONTACT.phoneDisplay}
                </a>
                <p className="mt-1 text-xs ik-muted">KH Digital Showroom · demo conversation only</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Similar demo vehicles */}
        {similar.length > 0 && (
          <div className="mt-14 border-t border-[var(--ik-line)] pt-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="ik-eyebrow">Keep comparing</p>
                <h2 className="ik-display mt-2 text-3xl uppercase leading-none">Similar demo models</h2>
              </div>
              <Link to="/automobile/inventory" className="ik-link shrink-0">All 18 vehicles <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {similar.map((s) => (
                <Link
                  key={s.id}
                  to={`/automobile/vehicle/${s.slug}`}
                  className="group overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                >
                  <div className="overflow-hidden">
                    <img src={`${IMG}/${s.img}.jpg`} alt={`${s.name} — illustrative vehicle photography`} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{s.make} · {s.fuel}</p>
                    <h3 className="ik-display mt-1 text-xl uppercase leading-none group-hover:text-[var(--ik-accent-text)]">{s.name}</h3>
                    <p className="mt-2 text-sm font-semibold tabular-nums">{formatPKR(s.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Prev / next */}
        <div className="mt-10 grid gap-4 border-t border-[var(--ik-line)] pt-8 sm:grid-cols-2">
          <Link to={`/automobile/vehicle/${prev.slug}`} className="group rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)]">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous vehicle
            </p>
            <p className="ik-display mt-1.5 text-2xl uppercase leading-none group-hover:text-[var(--ik-accent-text)]">{prev.name}</p>
          </Link>
          <Link to={`/automobile/vehicle/${next.slug}`} className="group rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 text-left transition-colors hover:border-[var(--ik-accent)] sm:text-right">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted sm:justify-end">
              Next vehicle <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </p>
            <p className="ik-display mt-1.5 text-2xl uppercase leading-none group-hover:text-[var(--ik-accent-text)]">{next.name}</p>
          </Link>
        </div>

        <DemoNotice className="mt-8">
          {v.name} is a fictional demonstration vehicle. Price, specifications, performance figures and the instalment
          estimate are illustrative sample data only — not a real quote, finance offer, availability or test-drive booking.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Marques                                                                   */
/* -------------------------------------------------------------------------- */

function AutomobileBrands() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Marques · Six fictional badges"
        title="Six badges, each with a clear point of view."
        lead="Apex, Meridian, Strada, Kestrel, Vortex and Atlas are invented marques created for this demonstration. Each one has a distinct character and a small family of fictional models."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MARQUES.map((m, i) => {
            const models = VEHICLES.filter((v) => v.make === m.name);
            return (
              <article key={m.name} className="group flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]">
                <div className="relative overflow-hidden">
                  <img src={`${IMG}/${m.img}.jpg`} alt={`${m.name} — illustrative vehicle photography`} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute left-4 top-4 bg-[var(--ik-band)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-band-ink)]">
                    Marque {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="ik-display text-[2.1rem] uppercase leading-none">{m.name}</h2>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{m.years}</span>
                  </div>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{m.note}</p>
                  <div className="mt-5 border-t border-[var(--ik-line)] pt-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Fictional models in stock</p>
                    <ul className="mt-2.5 space-y-1.5">
                      {models.map((v) => (
                        <li key={v.id}>
                          <Link to={`/automobile/vehicle/${v.slug}`} className="flex items-center justify-between gap-3 text-sm font-semibold hover:text-[var(--ik-accent-text)]">
                            <span>{v.name}</span>
                            <span className="text-xs tabular-nums ik-muted">{formatPKR(v.price)}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link to={`/automobile/inventory?make=${m.name}`} className="ik-btn ik-btn-outline ik-btn-sm mt-5 w-full">
                    Filter inventory by {m.name} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <DemoNotice className="mt-8">
          All six marques, model names, histories and prices are fictional sample content. Any resemblance to real
          automotive brands is coincidental.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

function AutomobileServices() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Dealership services · Demo menu"
        title="A calmer way through the paperwork."
        lead="Six fictional services that frame how a modern dealership website could guide a buyer — from showroom browsing and test drives to illustrative finance, inspections and handover. Nothing is actually sold or booked."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article key={s.name} className="flex flex-col rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                  {s.icon}
                </span>
                <span className="ik-display text-3xl leading-none text-[var(--ik-line)] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h2 className="ik-display mt-6 text-[1.7rem] uppercase leading-none">{s.name}</h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{s.desc}</p>
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                <span className="ik-tag">{s.tag}</span>
                <Link to="/automobile/contact" className="ik-link !border-0 !pb-0">Enquire <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-8 rounded-[var(--ik-radius)] bg-[var(--ik-band)] p-7 text-[var(--ik-band-ink)] sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow !text-[var(--ik-accent)]">The Vantage standard</p>
            <h2 className="ik-display mt-2 text-[2.3rem] uppercase leading-[0.95] sm:text-[2.9rem]">
              Clear numbers. Zero theatre.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">
              Every service on this page is a demonstration concept. If you would like a real website built for your
              business, the KH Digital Showroom desk can help.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link to="/automobile/inventory" className="ik-btn ik-btn-paper">Browse Inventory <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/automobile/contact" className="ik-btn !border-white/25 !text-white">Contact Desk</Link>
          </div>
        </div>

        <DemoNotice className="mt-6">
          All services, turnarounds and finance references are fictional sample content and do not represent real
          dealership offers, inspections or financial products.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function AutomobileAbout() {
  return (
    <div>
      <SubPageHeader
        eyebrow="About Vantage Motors · Fictional dealership"
        title="A showroom built like a spec sheet."
        lead="Vantage Motors is a fictional car dealership concept imagined for KH Digital Showroom — an exploration of how buying research can feel precise, transparent and quick."
      />

      <section className="ik-wrap grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={`${IMG}/white-super.jpg`} alt="Illustrative performance car for the fictional Vantage Motors showroom" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="col-span-4 flex flex-col gap-4 pt-10">
              <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img src={`${IMG}/sport-blue.jpg`} alt="Illustrative blue vehicle photography" loading="lazy" className="aspect-[3/4] w-full object-cover" />
              </div>
              <div className="rounded-[var(--ik-radius)] bg-[var(--ik-accent)] p-4 text-[var(--ik-accent-ink)]">
                <p className="ik-display text-4xl leading-none tabular-nums">18</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] opacity-85">Fictional models</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="ik-eyebrow">Our fictional story</p>
          <h2 className="ik-display mt-3 text-[2.6rem] uppercase leading-[0.93] sm:text-5xl">
            The numbers come first. <span className="text-[var(--ik-accent-text)]">Then the feeling.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed ik-muted">
            Most car sites lead with atmosphere. This concept leads with legibility: what the vehicle is, what it costs
            in demo figures, how it compares and what an illustrative monthly figure looks like — all upfront.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed ik-muted">
            The design language follows suit: technical grid lines, a sharp red accent, uppercase display type and honest
            labels on every sample number.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-[var(--ik-line)] pt-6 sm:grid-cols-4">
            {[
              ['18', 'Demo vehicles'],
              ['06', 'Fictional marques'],
              ['02', 'Max compare'],
              ['0%', 'Demo math'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="ik-display text-[2.2rem] leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</dt>
                <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{l}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/automobile/inventory" className="ik-btn">Open Inventory <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/automobile/contact" className="ik-btn ik-btn-outline">Contact the Desk</Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">What we stand for (in this demo)</p>
            <h2 className="ik-display mt-3 text-[2.3rem] uppercase leading-[0.95] sm:text-4xl">Three rules of the showroom.</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              ['01', 'Label every number', 'Prices, power outputs and instalment figures are always marked as illustrative samples.'],
              ['02', 'Make comparison effortless', 'Every card carries the same spec fields so two vehicles can be read side by side without hunting.'],
              ['03', 'Show the math', 'The instalment estimator exposes its formula and assumptions instead of hiding behind a quote button.'],
            ].map(([no, title, text]) => (
              <article key={no} className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7">
                <span className="ik-display text-4xl leading-none text-[var(--ik-accent-text)] tabular-nums">{no}</span>
                <h3 className="ik-display mt-4 text-2xl uppercase leading-none">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed ik-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:grid-cols-12">
          <div className="relative min-h-[240px] lg:col-span-5">
            <img src={`${IMG}/grey-coupe.jpg`} alt="Illustrative grey performance car" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="p-7 sm:p-10 lg:col-span-7">
            <p className="ik-eyebrow">Imagery &amp; data note</p>
            <h2 className="ik-display mt-2 text-3xl uppercase leading-none sm:text-4xl">Everything here is a demonstration.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed ik-muted">
              The vehicles, marques, specifications, prices and finance examples are invented for KH Digital Showroom.
              Photographs are illustrative stock imagery of cars and roads — they do not depict the fictional models
              described. No real dealership, stock availability, finance offer or test drive is represented.
            </p>
            <Link to="/automobile/services" className="ik-btn ik-btn-outline mt-6">See Demo Services</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function AutomobileContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Book a demo test drive');
  const [vehicle, setVehicle] = useState('Not sure yet — help me choose');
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

  const reset = () => {
    setSent(false);
    setName('');
    setPhone('');
    setInterest('Book a demo test drive');
    setVehicle('Not sure yet — help me choose');
    setMessage('');
    setErr('');
  };

  const whatsapp = buildDemoInquiryUrl(
    `VANTAGE MOTORS (${interest}${vehicle !== 'Not sure yet — help me choose' ? ` · ${vehicle}` : ''}${message.trim() ? `: ${message.slice(0, 90)}` : ''})`,
    'Automobile & Car Dealership',
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Contact · Demo showroom desk"
        title="Book a test drive or ask a question."
        lead="Choose an interest, optionally pick a fictional model and add your number. This is a demonstration form — nothing is sent, stored or reserved; the final step prepares a demo message for WhatsApp."
      />

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="space-y-4 lg:col-span-5">
          <a href={BUSINESS_CONTACT.phoneHref} className="flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-bold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>

          <a href={BUSINESS_CONTACT.emailHref} className="flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>

          <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Showroom hours (demo)</p>
            <p className="mt-2 text-sm font-bold">Monday – Saturday · 10:00 AM – 8:00 PM PKT</p>
            <p className="mt-1 flex items-center gap-2 text-xs ik-muted"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />Fictional showroom · Karachi (no real address)</p>
            <div className="mt-5 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={`${IMG}/front.jpg`} alt="Illustrative performance car front view" loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col justify-center rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10">
              <CheckCircle2 className="h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5">Demo request prepared</p>
              <h2 className="ik-display mt-3 text-[2.5rem] uppercase leading-none sm:text-4xl">Thank you, {name.trim().split(' ')[0]}.</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Nothing was sent or stored. Your sample request about <strong className="text-[var(--ik-ink)]">{interest}</strong>
                {vehicle !== 'Not sure yet — help me choose' && <> for the <strong className="text-[var(--ik-ink)]">{vehicle}</strong></>} is
                ready if you would like to continue on WhatsApp about building a real website.
              </p>
              {message.trim() && (
                <p className="mt-4 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] p-4 text-sm ik-muted">“{message}”</p>
              )}
              <dl className="mt-6 grid gap-3 rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)] p-4 text-sm sm:grid-cols-2">
                <div><dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Request</dt><dd className="mt-0.5 font-semibold">{interest}</dd></div>
                <div><dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Vehicle</dt><dd className="mt-0.5 font-semibold">{vehicle}</dd></div>
                <div><dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Contact</dt><dd className="mt-0.5 font-semibold tabular-nums">{phone}</dd></div>
                <div><dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Status</dt><dd className="mt-0.5 font-semibold">Demo only · not booked</dd></div>
              </dl>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button type="button" onClick={reset} className="ik-btn ik-btn-outline">Write Another</button>
              </div>
              <p className="mt-5 text-[11px] leading-relaxed ik-muted">Demo only — no test drive, quote or reservation is created.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
              <p className="ik-eyebrow">Test-drive enquiry (demo)</p>
              <h2 className="ik-display mt-3 text-[2.1rem] uppercase leading-none sm:text-4xl">Tell us what you want to drive.</h2>
              {err && <p role="alert" className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">{err}</p>}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="au-name" className="ik-label">Your name *</label>
                  <input id="au-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Hamza Ali" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="au-phone" className="ik-label">Pakistani mobile *</label>
                  <input id="au-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="au-interest" className="ik-label">I would like to</label>
                  <select id="au-interest" value={interest} onChange={(e) => setInterest(e.target.value)} className="ik-input">
                    {['Book a demo test drive', 'Ask about a model', 'Discuss illustrative finance', 'Trade-in valuation (sample)', 'Book a demo inspection', 'Build a website like this'].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="au-vehicle" className="ik-label">Vehicle of interest</label>
                  <select id="au-vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)} className="ik-input">
                    <option>Not sure yet — help me choose</option>
                    {VEHICLES.map((v) => (
                      <option key={v.id}>{v.name}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="au-msg" className="ik-label">Message (optional)</label>
                  <textarea id="au-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Preferred day, current car, questions about the figures..." className="ik-input resize-y" />
                </div>
              </div>

              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                <Send className="h-4 w-4" aria-hidden="true" /> Prepare Demo Request
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demonstration only — nothing is transmitted, stored, reserved or quoted.
              </p>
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

export default function AutomobileIndustryRoute() {
  return (
    <IndustryShell brandId="automobile" brandName="VANTAGE MOTORS" categoryName="Automobile & Car Dealership">
      <AutomobileHeader />
      <main>
        <Routes>
          <Route index element={<AutomobileHome />} />
          <Route path="inventory" element={<AutomobileInventory />} />
          <Route path="vehicle/:slug" element={<VehicleDetail />} />
          <Route path="brands" element={<AutomobileBrands />} />
          <Route path="services" element={<AutomobileServices />} />
          <Route path="about" element={<AutomobileAbout />} />
          <Route path="contact" element={<AutomobileContact />} />
          <Route
            path="*"
            element={
              <div className="ik-wrap py-24 text-center">
                <p className="ik-eyebrow justify-center">404</p>
                <h1 className="ik-display mt-3 text-5xl uppercase">Page not found</h1>
                <Link to="/automobile" className="ik-btn mt-7">Back to Vantage Motors</Link>
              </div>
            }
          />
        </Routes>
      </main>
      <AutomobileFooter />
    </IndustryShell>
  );
}
