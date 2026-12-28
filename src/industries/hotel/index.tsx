import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Flame,
  Flower2,
  Leaf,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Sunrise,
  Users,
  UtensilsCrossed,
  Waves,
  Wifi,
  X,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { DemoNotice, Marquee, SiteFooter, SiteHeader, SubPageHeader } from '../../shared/industry/IndustryKit';
import { formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const IMG = '/assets/industries/hotel';

interface Room {
  slug: string;
  name: string;
  cap: string;
  capNum: number;
  rate: number;
  desc: string;
  img: string;
  size: string;
  bed: string;
  view: string;
  lead: string;
  amenities: string[];
  gallery: string[];
}

const ROOMS: Room[] = [
  {
    slug: 'courtyard-king',
    name: 'Courtyard King Room',
    cap: '2 Guests',
    capNum: 2,
    rate: 28000,
    desc: 'Quiet garden-facing suite crafted with linen drapes and stone bath.',
    img: 'room',
    size: '48 sqm',
    bed: 'King bed',
    view: 'Courtyard garden',
    lead: 'A calm, ground-floor room wrapped around a planted courtyard — made for slow breakfasts and long baths.',
    amenities: ['King bed with linen drapes', 'Stone soaking bath', 'Private courtyard outlook', 'Filtered still & sparkling water', 'Complimentary morning bakery basket (demo)', 'High-speed Wi-Fi'],
    gallery: ['room', 'terrace', 'palms'],
  },
  {
    slug: 'canopy-twin',
    name: 'Canopy Twin Suite',
    cap: '2 Guests',
    capNum: 2,
    rate: 31000,
    desc: 'Two tailored queen beds overlooking shaded olive courts.',
    img: 'suite',
    size: '46 sqm',
    bed: '2 Queen beds',
    view: 'Olive courts',
    lead: 'Shaded by mature trees, this twin suite suits friends or siblings travelling together with space to unwind.',
    amenities: ['Two queen beds', 'Walk-in rain shower', 'Shaded sit-out bench', 'Reading chairs by the window', 'Morning tea tray (demo)', 'High-speed Wi-Fi'],
    gallery: ['suite', 'palms', 'room'],
  },
  {
    slug: 'veranda-junior',
    name: 'Veranda Junior Suite',
    cap: '3 Guests',
    capNum: 3,
    rate: 42000,
    desc: 'Extended terrace lounge opening directly onto green lawns.',
    img: 'terrace',
    size: '62 sqm',
    bed: 'King + daybed',
    view: 'Lawns & gardens',
    lead: 'A generous sitting room steps out onto a private lawn-side veranda — ideal for a slower, longer stay.',
    amenities: ['Separate sitting room', 'Private lawn-side veranda', 'King bed + daybed for one', 'Garden shower', 'Sunset tea service (demo)', 'High-speed Wi-Fi'],
    gallery: ['terrace', 'hero', 'dining'],
  },
  {
    slug: 'pavilion-pool',
    name: 'Pavilion Pool Villa',
    cap: '4 Guests',
    capNum: 4,
    rate: 78000,
    desc: 'Private plunge courtyard with shaded dining veranda.',
    img: 'villa',
    size: '118 sqm',
    bed: 'King + 2 twin daybeds',
    view: 'Private plunge pool',
    lead: 'A standalone villa with its own plunge courtyard, outdoor dining veranda and butler-style demo service.',
    amenities: ['Private plunge courtyard', 'Shaded dining veranda', 'Two-bedroom-style layout', 'Outdoor garden shower', 'Daily fruit & iced tea (demo)', 'High-speed Wi-Fi'],
    gallery: ['villa', 'hotel-pool', 'lagoon'],
  },
  {
    slug: 'heritage-loft',
    name: 'Heritage Loft Suite',
    cap: '3 Guests',
    capNum: 3,
    rate: 48000,
    desc: 'High timber ceilings with reading alcove and soaking tub.',
    img: 'resort',
    size: '74 sqm',
    bed: 'King + reading nook',
    view: 'Garden canopy',
    lead: 'Under high timber ceilings, the Heritage Loft pairs an old-world reading alcove with a freestanding soaking tub.',
    amenities: ['High timber ceilings', 'Reading alcove', 'Freestanding soaking tub', 'Nespresso-style coffee corner (demo)', 'Wrap-around shutters', 'High-speed Wi-Fi'],
    gallery: ['resort', 'dining', 'pool-night'],
  },
  {
    slug: 'aurelia-residence',
    name: 'The Aurelia Residence',
    cap: '6 Guests',
    capNum: 6,
    rate: 125000,
    desc: 'Flagship two-bedroom sanctuary for extended family stays.',
    img: 'overwater',
    size: '190 sqm',
    bed: '2 Kings + lounge',
    view: 'Lagoon & sunset',
    lead: 'The resort’s flagship residence: two bedrooms, a private lounge, dining for six and a sunset terrace over the water.',
    amenities: ['Two king bedrooms', 'Private lounge & dining for six', 'Sunset terrace', 'Two stone bathrooms', 'Dedicated host on call (demo)', 'High-speed Wi-Fi'],
    gallery: ['overwater', 'sunset', 'lagoon'],
  },
];

const OCCUPANCY_FILTERS = ['All', '2 Guests', '3–4 Guests', '5+ Guests'] as const;
type OccupancyFilter = (typeof OCCUPANCY_FILTERS)[number];

interface Experience {
  name: string;
  time: string;
  duration: string;
  desc: string;
  img: string;
  icon: 'leaf' | 'sunrise' | 'dining' | 'flower' | 'flame';
}

const EXPERIENCES: Experience[] = [
  {
    name: 'Courtyard Tea Ritual',
    time: 'Daily · 4:30 PM',
    duration: '90 minutes (sample)',
    desc: 'A slow pour-over tea service in the shaded courtyard, with cardamom shortbread and no soundtrack but the fountain.',
    img: 'terrace',
    icon: 'leaf',
  },
  {
    name: 'Sunrise Garden Walk',
    time: 'Daily · 6:15 AM',
    duration: '45 minutes (sample)',
    desc: 'A gentle guided loop through the palm gardens and olive courts before the day warms, ending with fresh juice on the deck.',
    img: 'palms',
    icon: 'sunrise',
  },
  {
    name: 'Chef’s Table Tasting (Demo)',
    time: 'Tue – Sun · 7:30 PM',
    duration: '2.5 hours (sample)',
    desc: 'A fictional seven-course menu served at the kitchen counter, built around coastal and garden ingredients.',
    img: 'dining',
    icon: 'dining',
  },
  {
    name: 'Botanical Spa Afternoon',
    time: 'Daily · 10:00 AM – 6:00 PM',
    duration: '2 hours (sample)',
    desc: 'A quiet suite of sample treatments with garden botanicals — steam, cold plunge and a long, unhurried rest.',
    img: 'deck',
    icon: 'flower',
  },
  {
    name: 'Private Bonfire Evening',
    time: 'Nightly · 8:00 PM',
    duration: '2 hours (sample)',
    desc: 'A lantern-lit fire on the lagoon deck, with blankets, spiced cocoa and the kind of conversation that outlasts the embers.',
    img: 'pool-night',
    icon: 'flame',
  },
];

const DINING = [
  {
    name: 'The Courtyard Table',
    kind: 'All-day dining',
    hours: 'Breakfast · Lunch · Dinner',
    img: 'dining',
    desc: 'The resort’s main table, opening onto the garden courtyard. Mornings lean on bakery baskets and fruit; evenings turn warm and candlelit.',
    menu: ['Courtyard breakfast spread', 'Charred pumpkin & labneh', 'Slow-baked lamb shoulder', 'Cardamom rice pudding'],
  },
  {
    name: 'Veranda Grill',
    kind: 'Poolside grill',
    hours: 'Lunch & sunset dinners',
    img: 'deck',
    desc: 'Open-fire cooking on the timber deck, with dishes designed to be shared as the pool turns gold at dusk.',
    menu: ['Citrus-marinated catch of the day', 'Charred flatbreads & herb yoghurt', 'Saffron grilled vegetables', 'Burnt honey & fig skewers'],
  },
  {
    name: 'The Tea Pavilion',
    kind: 'Afternoon tea & bakery',
    hours: 'Daily · 4:00 PM – 7:00 PM',
    img: 'terrace',
    desc: 'A hush around four o’clock: a pavilion perfumed with cardamom, rose and warm bread, overlooking the lawns.',
    menu: ['Kashmiri pink chai', 'Cardamom shortbread', 'Rose & pistachio cake', 'Warm cheese & herb rolls'],
  },
];

const GALLERY = [
  { img: 'hero', caption: 'Resort arrival and pool courtyard — illustrative view' },
  { img: 'resort', caption: 'Main resort pavilion at golden hour' },
  { img: 'hotel-pool', caption: 'Swimming pool and sun deck' },
  { img: 'pool-night', caption: 'Pool terrace after dark' },
  { img: 'sunset', caption: 'Golden hour over the water' },
  { img: 'lagoon', caption: 'Lagoon-side calm' },
  { img: 'overwater', caption: 'Overwater villas seen from the shore' },
  { img: 'palms', caption: 'Palm gardens and morning light' },
  { img: 'palms-pool', caption: 'Pool framed by palms' },
  { img: 'deck', caption: 'Timber deck and loungers' },
  { img: 'terrace', caption: 'Garden terrace seating' },
  { img: 'dining', caption: 'The dining room, set for evening' },
];

const AMENITIES = [
  { icon: <Waves className="h-5 w-5" aria-hidden="true" />, title: 'Pool & sun deck', text: 'A generous courtyard pool, shaded cabanas and a timber deck for long afternoons.' },
  { icon: <Flower2 className="h-5 w-5" aria-hidden="true" />, title: 'Botanical spa', text: 'Sample treatments built around garden botanicals, steam and quiet rest.' },
  { icon: <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />, title: 'Three dining venues', text: 'An all-day courtyard table, an open-fire grill and an afternoon tea pavilion.' },
  { icon: <Leaf className="h-5 w-5" aria-hidden="true" />, title: 'Gardens & lagoon', text: 'Palm gardens, olive courts and a lagoon deck that glows at dusk.' },
  { icon: <Coffee className="h-5 w-5" aria-hidden="true" />, title: 'Slow mornings', text: 'Breakfast served until late and coffee brought to your veranda on request.' },
  { icon: <Wifi className="h-5 w-5" aria-hidden="true" />, title: 'Considered essentials', text: 'Fast Wi-Fi where you want it, quiet corners where you don’t.' },
];

const PROMISES = [
  { no: '01', title: 'Slow by design', text: 'Nothing at The Aurelia is rushed — not breakfast, not check-out, not the walk from your suite to the pool.' },
  { no: '02', title: 'Rooted in place', text: 'The palette, menus and rituals borrow from courtyard houses and lagoon light rather than anywhere else.' },
  { no: '03', title: 'Quiet comfort', text: 'Linen, timber, stone and shade. Luxury here means fewer things, each chosen with care.' },
  { no: '04', title: 'Care without theatre', text: 'Attentive, unhurried service that anticipates what you need and then steps back.' },
];

const NAV = [
  { label: 'Rooms', to: '/hotel/rooms' },
  { label: 'Dining', to: '/hotel/dining' },
  { label: 'Experiences', to: '/hotel/experiences' },
  { label: 'Gallery', to: '/hotel/gallery' },
  { label: 'About', to: '/hotel/about' },
  { label: 'Contact', to: '/hotel/contact' },
];

function HotelHeader() {
  return (
    <SiteHeader
      brandName="The Aurelia"
      categoryName="Hotel & Resort"
      mark="hotel"
      homePath="/hotel"
      nav={NAV}
      announcement="Fictional Resort Demo · 6 Sample Suites · Demo Rates In PKR · No Real Availability Or Booking"
      cta={{ label: 'Reserve (Demo)', to: '/hotel/reservations' }}
      wordmarkClass="text-[19px] xl:text-[22px] tracking-[0.1em]"
    />
  );
}

function HotelFooter() {
  return (
    <SiteFooter
      brandName="The Aurelia Resort"
      categoryName="Hotel & Resort"
      mark="hotel"
      tagline="A fictional courtyard-and-lagoon resort concept inside KH Digital Showroom — palm green, terracotta warmth, cream linen and unhurried hospitality."
      nav={[
        { label: 'Home', to: '/hotel' },
        { label: 'Rooms & Suites (6)', to: '/hotel/rooms' },
        { label: 'Dining (3)', to: '/hotel/dining' },
        { label: 'Experiences (5)', to: '/hotel/experiences' },
        { label: 'Gallery', to: '/hotel/gallery' },
      ]}
      secondaryNav={[
        { label: 'Reservations (Demo)', to: '/hotel/reservations' },
        { label: 'About', to: '/hotel/about' },
        { label: 'Contact', to: '/hotel/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="The Aurelia Resort is a fictional hospitality showcase inside KH Digital Showroom. Suites, rates, dining, experiences, availability and booking previews are sample content — no real stay, reservation or charge is represented."
    />
  );
}

function ExpIcon({ icon, className = 'h-5 w-5' }: { icon: Experience['icon']; className?: string }) {
  switch (icon) {
    case 'sunrise':
      return <Sunrise className={className} aria-hidden="true" />;
    case 'dining':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'flower':
      return <Flower2 className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    default:
      return <Leaf className={className} aria-hidden="true" />;
  }
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function HotelHome() {
  const previewRooms = ROOMS.slice(0, 3);
  const mosaic = [GALLERY[0], GALLERY[4], GALLERY[8], GALLERY[3], GALLERY[11]];

  return (
    <div>
      {/* Full-bleed hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={`${IMG}/hero.jpg`}
          alt="The Aurelia Resort — illustrative resort pool courtyard"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/15" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" aria-hidden="true" />

        <div className="ik-wrap relative py-20 sm:py-28 lg:py-36">
          <div className="ik-rise max-w-3xl text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/80">
              Sanctuary hospitality · Fictional resort demo
            </p>
            <h1 className="ik-display mt-5 text-[3.4rem] leading-[0.92] tracking-[-0.01em] sm:text-[4.9rem] lg:text-[6.1rem]">
              Quiet courtyards &amp; <span className="italic text-[#F3C9AE]">slow mornings.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">
              Six suites, three dining venues and five unhurried experiences — a fictional resort imagined for KH Digital
              Showroom, wrapped in palm green, terracotta warmth and cream linen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/hotel/reservations" className="ik-btn ik-btn-lg">
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> Select Demo Dates
              </Link>
              <Link to="/hotel/rooms" className="ik-btn ik-btn-lg !border-white/40 !text-white hover:!bg-white/10">
                Explore Suites <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping at-a-glance strip */}
      <div className="ik-wrap relative z-10 -mt-9 sm:-mt-10">
        <dl className="grid grid-cols-2 gap-px overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-line)] shadow-[0_28px_60px_-40px_rgba(0,0,0,0.55)] lg:grid-cols-4" style={{ borderRadius: 'var(--ik-radius)' }}>
          {[
            ['06', 'Suites & villas'],
            ['03', 'Dining venues'],
            ['05', 'Curated experiences'],
            ['01', 'Fictional lagoon courtyard'],
          ].map(([n, l]) => (
            <div key={l} className="flex items-baseline gap-3 bg-[var(--ik-surface)] px-5 py-5 sm:px-6">
              <dt className="ik-display text-[2.4rem] leading-none tabular-nums text-[var(--ik-accent-text)]">{n}</dt>
              <dd className="text-[10px] font-bold uppercase leading-snug tracking-[0.16em] ik-muted">{l}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-12">
        <Marquee items={['Courtyard Suites', 'Lagoon Views', 'Slow Breakfasts', 'Tea Pavilion', 'Private Plunge Pools', 'Garden Walks']} />
      </div>

      {/* The Aurelia idea */}
      <section className="ik-wrap grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-16 md:py-24">
        <div className="lg:col-span-6">
          <p className="ik-eyebrow">The Aurelia idea</p>
          <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.015em] sm:text-[3.1rem]">
            A resort that moves at the pace of the <span className="italic text-[var(--ik-accent-text)]">courtyard.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed ik-muted">
            The Aurelia is built around a simple question: what would hospitality feel like if nothing were rushed? Days
            begin with tea on the veranda, pools are shaded by mature palms and dinner drifts from the grill to the
            courtyard without anyone checking the time.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed ik-muted">
            This concept pairs Cormorant Garamond’s calligraphic calm with Jost’s clean geometry, a palm-green and
            terracotta palette, and generous cream space — so every suite, menu and ritual reads like a page from a
            quietly confident travel journal.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {['Breakfast served late', 'Private plunge courtyards', 'Tea at four, every day', 'No lobby queue — ever'].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm font-medium">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/hotel/about" className="ik-btn">
              Read Our Story <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/hotel/gallery" className="ik-btn ik-btn-outline">Browse Gallery</Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-[540px]">
            <div className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/sunset.jpg`}
                alt="Illustrative golden-hour view over the water"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-7 -right-2 w-[46%] max-w-[210px] overflow-hidden border-4 border-[var(--ik-bg)] bg-[var(--ik-surface)] shadow-[0_22px_45px_-28px_rgba(0,0,0,0.55)] sm:right-4">
              <img
                src={`${IMG}/palms-pool.jpg`}
                alt="Illustrative pool framed by palms"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute left-5 top-5 bg-[#15352A]/85 px-4 py-2.5 text-[var(--ik-band-ink)] backdrop-blur" style={{ borderRadius: 'calc(var(--ik-radius) - 2px)' }}>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] opacity-70">Illustrative mood</p>
              <p className="ik-display mt-0.5 text-lg leading-none">Golden hour, every evening</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms preview */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="ik-eyebrow">Rooms &amp; suites · Six demo stays</p>
              <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.015em] sm:text-[3.1rem]">
                Each suite, its own <span className="italic text-[var(--ik-accent-text)]">kind of quiet.</span>
              </h2>
            </div>
            <Link to="/hotel/rooms" className="ik-btn ik-btn-outline shrink-0">
              All Six Suites <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {previewRooms.map((r) => (
              <Link
                key={r.slug}
                to={`/hotel/rooms/${r.slug}`}
                className="group flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <div className="ik-zoom relative overflow-hidden">
                  <img
                    src={`${IMG}/${r.img}.jpg`}
                    alt={`${r.name} — illustrative resort suite photography`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                    {r.cap}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{r.size} · {r.bed}</p>
                  <h3 className="ik-display mt-1.5 text-[1.8rem] leading-none tracking-[-0.01em] group-hover:text-[var(--ik-accent-text)]">
                    {r.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed ik-muted">{r.desc}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                    <p className="text-sm font-bold tabular-nums">
                      {formatPKR(r.rate)} <span className="text-[11px] font-medium ik-muted">/ night (demo)</span>
                    </p>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ik-accent-text)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dining preview */}
      <section className="ik-wrap py-16 md:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">Dining · Three venues, one long table</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.015em] sm:text-[3.1rem]">
              Meals that stretch into <span className="italic text-[var(--ik-accent-text)]">evenings.</span>
            </h2>
          </div>
          <Link to="/hotel/dining" className="ik-link shrink-0">
            Explore dining <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {DINING.map((d) => (
            <article
              key={d.name}
              className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <div className="overflow-hidden">
                <img
                  src={`${IMG}/${d.img}.jpg`}
                  alt={`${d.name} — illustrative resort dining photography`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-text)]">{d.kind}</p>
                <h3 className="ik-display mt-1.5 text-[1.85rem] leading-none tracking-[-0.01em]">{d.name}</h3>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] ik-muted">{d.hours}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed ik-muted">{d.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {d.menu.slice(0, 2).map((m) => (
                    <span key={m} className="ik-tag">{m}</span>
                  ))}
                  <span className="ik-tag">+{d.menu.length - 2} more</span>
                </div>
                <Link to="/hotel/dining" className="ik-btn ik-btn-outline ik-btn-sm mt-5 w-full">
                  View Sample Menu <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experiences preview — dark green band */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="ik-eyebrow !text-[#E9B08C]">Experiences · Five slow rituals</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.96] tracking-[-0.015em] sm:text-[3.2rem]">
              The days fill themselves, <span className="italic text-[#F0B494]">gently.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/65">
              Nothing here is compulsory. Five sample experiences — from a four-thirty tea ritual to a lantern-lit
              bonfire — are simply there when you feel like joining in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/hotel/experiences" className="ik-btn ik-btn-paper">
                All Experiences <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/hotel/reservations" className="ik-btn !border-white/25 !text-white">
                Plan a Stay
              </Link>
            </div>

            <div className="mt-10 overflow-hidden border border-white/12" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/lagoon.jpg`}
                alt="Illustrative calm lagoon view"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <ul className="lg:col-span-7">
            {EXPERIENCES.map((e, i) => (
              <li key={e.name} className="border-b border-white/12 py-5 first:pt-0 last:border-0 last:pb-0">
                <Link to="/hotel/experiences" className="group flex items-start gap-4 sm:gap-5">
                  <span className="ik-display mt-0.5 w-8 shrink-0 text-2xl leading-none text-[#E9B08C] tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#F0B494]">
                    <ExpIcon icon={e.icon} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="ik-display text-[1.65rem] leading-none text-white transition-colors group-hover:text-[#F0B494]">
                        {e.name}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">{e.duration}</span>
                    </span>
                    <span className="mt-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">{e.time}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-white/65">{e.desc}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery mosaic */}
      <section className="ik-wrap py-16 md:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">Gallery · Resort in frames</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.015em] sm:text-[3.1rem]">
              Postcards from <span className="italic text-[var(--ik-accent-text)]">an imagined stay.</span>
            </h2>
          </div>
          <Link to="/hotel/gallery" className="ik-btn ik-btn-outline shrink-0">
            Open Full Gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {mosaic.map((g, i) => (
            <Link
              key={`${g.img}-${i}`}
              to="/hotel/gallery"
              className={`group relative block overflow-hidden border border-[var(--ik-line)] ${
                i === 0 ? 'col-span-2 row-span-2 min-h-[240px]' : 'aspect-[4/3]'
              }`}
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <img
                src={`${IMG}/${g.img}.jpg`}
                alt={g.caption}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 p-4 text-xs font-semibold leading-snug text-white">
                {g.caption}
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-4 text-[11px] leading-relaxed ik-muted">
          All gallery imagery is illustrative stock photography and does not depict a real resort. The full gallery
          includes a demo lightbox preview.
        </p>
      </section>

      {/* Terracotta CTA */}
      <section className="bg-[var(--ik-accent)] py-14 text-[var(--ik-accent-ink)] md:py-16">
        <div className="ik-wrap flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] opacity-75">Reservations · Demo preview</p>
            <h2 className="ik-display mt-2 max-w-2xl text-[2.5rem] leading-[0.96] sm:text-[3rem]">
              Your fictional escape is two clicks away.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed opacity-80">
              Choose dates, a suite and guests to preview an illustrative stay with nights and total calculated live. No
              real availability, payment or booking.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/hotel/reservations" className="ik-btn ik-btn-lg ik-btn-paper">
              Preview a Reservation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/hotel/contact" className="ik-btn ik-btn-lg !border-current !text-current">
              Contact the Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Rooms                                                                     */
/* -------------------------------------------------------------------------- */

function matchesOccupancy(room: Room, filter: OccupancyFilter) {
  if (filter === 'All') return true;
  if (filter === '2 Guests') return room.capNum === 2;
  if (filter === '3–4 Guests') return room.capNum === 3 || room.capNum === 4;
  return room.capNum >= 5;
}

function HotelRooms() {
  const [occupancy, setOccupancy] = useState<OccupancyFilter>('All');
  const filtered = useMemo(() => ROOMS.filter((r) => matchesOccupancy(r, occupancy)), [occupancy]);

  return (
    <div>
      <SubPageHeader
        eyebrow="Rooms &amp; suites · Six fictional stays"
        title="Suites shaped around stillness."
        lead="From a courtyard-facing king room to the flagship two-bedroom Aurelia Residence, each of these six fictional suites is imagined as its own quiet world. Filter by occupancy to find the right fit."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="flex flex-col gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6" style={{ borderRadius: 'var(--ik-radius)' }}>
          <div>
            <p className="ik-label">Filter by occupancy</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {OCCUPANCY_FILTERS.map((f) => {
                const count = ROOMS.filter((r) => matchesOccupancy(r, f)).length;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setOccupancy(f)}
                    aria-pressed={occupancy === f}
                    className={`ik-chip ${occupancy === f ? 'ik-chip-active' : ''}`}
                  >
                    {f}
                    <span className="ml-1 text-[10px] tabular-nums opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <p className="text-sm font-semibold tabular-nums" role="status">
              Showing {filtered.length} of {ROOMS.length} suites
            </p>
            {occupancy !== 'All' && (
              <button type="button" onClick={() => setOccupancy('All')} className="ik-btn ik-btn-outline ik-btn-sm">
                Clear filter
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <article
              key={r.slug}
              className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <Link to={`/hotel/rooms/${r.slug}`} className="ik-zoom relative block overflow-hidden">
                <img
                  src={`${IMG}/${r.img}.jpg`}
                  alt={`${r.name} — illustrative resort suite photography`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                  {r.cap}
                </span>
                <span className="absolute right-4 top-4 bg-[var(--ik-band)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--ik-band-ink)] tabular-nums">
                  {r.size}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <Link to={`/hotel/rooms/${r.slug}`}>
                  <h2 className="ik-display text-[1.85rem] leading-none tracking-[-0.01em] hover:text-[var(--ik-accent-text)]">
                    {r.name}
                  </h2>
                </Link>
                <p className="mt-2.5 text-sm leading-relaxed ik-muted">{r.desc}</p>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[var(--ik-line)] pt-4 text-xs">
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Bed</dt>
                    <dd className="mt-0.5 font-bold">{r.bed}</dd>
                  </div>
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Outlook</dt>
                    <dd className="mt-0.5 font-bold">{r.view}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Demo rate</p>
                    <p className="mt-0.5 text-base font-bold tabular-nums">
                      {formatPKR(r.rate)} <span className="text-[11px] font-medium ik-muted">/ night</span>
                    </p>
                  </div>
                  <Link to={`/hotel/rooms/${r.slug}`} className="ik-btn ik-btn-outline ik-btn-sm">
                    View Suite <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-16 text-center" style={{ borderRadius: 'var(--ik-radius)' }}>
            <h2 className="ik-display text-3xl">No demo suites match that occupancy</h2>
            <p className="mx-auto mt-2 max-w-md text-sm ik-muted">Try another guest count to see the fictional suites.</p>
            <button type="button" onClick={() => setOccupancy('All')} className="ik-btn mt-6">Show All Suites</button>
          </div>
        )}

        <DemoNotice className="mt-6">
          All six suites, sizes, occupancy limits, amenities and nightly rates are fictional sample content created for
          KH Digital Showroom. Imagery is illustrative stock photography and no room is actually available to book.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Room detail                                                               */
/* -------------------------------------------------------------------------- */

function HotelRoomDetail() {
  const { slug } = useParams();
  const room = ROOMS.find((r) => r.slug === slug);

  if (!room) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Rooms &amp; Suites</p>
        <h1 className="ik-display mt-3 text-5xl">Suite not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">
          That fictional suite is not part of The Aurelia Resort demo.
        </p>
        <Link to="/hotel/rooms" className="ik-btn mt-7">All Suites</Link>
      </div>
    );
  }

  const idx = ROOMS.indexOf(room);
  const prev = ROOMS[(idx - 1 + ROOMS.length) % ROOMS.length];
  const next = ROOMS[(idx + 1) % ROOMS.length];
  const similar = ROOMS.filter((r) => r.slug !== room.slug)
    .sort((a, b) => Math.abs(a.capNum - room.capNum) - Math.abs(b.capNum - room.capNum))
    .slice(0, 3);
  const reserveLink = `/hotel/reservations?room=${room.slug}`;

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/hotel" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/hotel/rooms" className="hover:text-[var(--ik-ink)]">Rooms &amp; Suites</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{room.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-10 md:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">
              Suite {String(idx + 1).padStart(2, '0')} of {String(ROOMS.length).padStart(2, '0')} · {room.cap} · {room.size}
            </p>
            <h1 className="ik-display mt-4 text-[3rem] leading-[0.94] tracking-[-0.015em] sm:text-5xl lg:text-[3.9rem]">
              {room.name}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed ik-muted">{room.lead}</p>

            <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-3 border-t border-[var(--ik-line)] pt-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Demo rate</p>
                <p className="ik-display text-[2.3rem] leading-none tabular-nums text-[var(--ik-accent-text)]">
                  {formatPKR(room.rate)}
                  <span className="ml-1.5 text-sm font-medium tracking-normal ik-muted" style={{ fontFamily: 'var(--ik-body)' }}>/ night</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pb-1">
                <span className="ik-tag ik-tag-accent">{room.cap}</span>
                <span className="ik-tag">{room.size}</span>
                <span className="ik-tag">{room.view}</span>
              </div>
            </div>

            <div className="relative mt-7 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/${room.img}.jpg`}
                alt={`${room.name} — illustrative resort suite photography`}
                className="aspect-[16/10] w-full object-cover"
              />
              <span className="absolute left-4 top-4 bg-[var(--ik-band)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-band-ink)] backdrop-blur">
                Illustrative photography
              </span>
              <span className="absolute bottom-4 right-4 bg-[var(--ik-accent)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-ink)]">
                Fictional suite
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {room.gallery.map((g, i) => (
                <div key={`${g}-${i}`} className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                  <img
                    src={`${IMG}/${g}.jpg`}
                    alt={`Illustrative resort detail for ${room.name} (${i + 1})`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed ik-muted">
              Stock photographs are illustrative mood imagery and do not depict the fictional suite described.
            </p>

            <dl className="mt-9 grid gap-px overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-line)] sm:grid-cols-3" style={{ borderRadius: 'var(--ik-radius)' }}>
              {[
                ['Bed', room.bed],
                ['Sleeps', `${room.capNum} guests (demo)`],
                ['Outlook', room.view],
              ].map(([k, v]) => (
                <div key={k} className="bg-[var(--ik-surface)] px-4 py-4">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">{k}</dt>
                  <dd className="mt-1 text-sm font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Sticky booking rail */}
          <aside className="lg:col-span-5">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7" style={{ borderRadius: 'var(--ik-radius)' }}>
                <div className="flex items-center justify-between gap-3">
                  <p className="ik-eyebrow">Stay preview</p>
                  <span className="ik-tag ik-tag-accent">Demo only</span>
                </div>
                <h2 className="ik-display mt-3 text-[2rem] leading-none">Check sample dates &amp; total</h2>
                <p className="mt-2.5 text-sm leading-relaxed ik-muted">
                  Pick check-in and check-out dates on the reservations page to preview nights, guests and an
                  illustrative total for {room.name}.
                </p>
                <dl className="mt-5 space-y-2.5 border-t border-[var(--ik-line)] pt-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="ik-muted">Nightly rate (demo)</dt>
                    <dd className="font-bold tabular-nums">{formatPKR(room.rate)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="ik-muted">Sample stay</dt>
                    <dd className="font-semibold tabular-nums">3 nights ≈ {formatPKR(room.rate * 3)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-2.5">
                    <dt className="font-bold">Total preview</dt>
                    <dd className="text-base font-bold tabular-nums text-[var(--ik-accent-text)]">{formatPKR(room.rate * 3)}</dd>
                  </div>
                </dl>
                <div className="mt-6 flex flex-col gap-3">
                  <Link to={reserveLink} className="ik-btn ik-btn-lg w-full">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" /> Check Demo Dates
                  </Link>
                  <Link to="/hotel/contact" className="ik-btn ik-btn-outline w-full">
                    Enquire About This Suite
                  </Link>
                </div>
                <p className="mt-4 text-[11px] leading-relaxed ik-muted">
                  Illustrative arithmetic only: 3 × {formatPKR(room.rate)}. No taxes, extra-guest fees or real
                  availability are quoted in this demo.
                </p>
              </div>

              <div className="border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5" style={{ borderRadius: 'var(--ik-radius)' }}>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Direct desk</p>
                <a href={BUSINESS_CONTACT.phoneHref} className="mt-1.5 block text-lg font-bold tabular-nums hover:text-[var(--ik-accent-text)]">
                  {BUSINESS_CONTACT.phoneDisplay}
                </a>
                <p className="mt-1 text-xs ik-muted">KH Digital Showroom · demo conversation only</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Amenities + stay notes */}
        <div className="mt-14 grid gap-10 border-t border-[var(--ik-line)] pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">Included in this fictional suite</p>
            <h2 className="ik-display mt-2 text-[2.2rem] leading-none sm:text-[2.5rem]">Considered, uncluttered comforts.</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {room.amenities.map((a) => (
                <li key={a} className="flex items-start gap-3 border border-[var(--ik-line)] bg-[var(--ik-surface)] px-4 py-3.5 text-sm font-medium" style={{ borderRadius: 'var(--ik-radius)' }}>
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] leading-relaxed ik-muted">
              Sample amenities for demonstration — no real room inventory, service or inclusion is represented.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7" style={{ borderRadius: 'var(--ik-radius)' }}>
              <p className="ik-eyebrow">Stay notes (demo)</p>
              <h2 className="ik-display mt-2 text-[1.9rem] leading-none">A few gentle details.</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                  <span><strong className="font-bold">Check-in from 2:00 PM</strong><br /><span className="ik-muted">Sample arrival window; early check-in on request in this fictional resort.</span></span>
                </li>
                <li className="flex gap-3.5">
                  <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                  <span><strong className="font-bold">Check-out by 12:00 noon</strong><br /><span className="ik-muted">Late check-out is subject to demo availability.</span></span>
                </li>
                <li className="flex gap-3.5">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                  <span><strong className="font-bold">Sleeps up to {room.capNum} guests</strong><br /><span className="ik-muted">Occupancy limit is sample data for this demo suite.</span></span>
                </li>
              </ul>
              <Link to={reserveLink} className="ik-btn ik-btn-outline ik-btn-sm mt-6 w-full">
                Preview This Suite <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Similar suites */}
        <div className="mt-14 border-t border-[var(--ik-line)] pt-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">You might also like</p>
              <h2 className="ik-display mt-2 text-[2rem] leading-none sm:text-[2.3rem]">Other fictional suites</h2>
            </div>
            <Link to="/hotel/rooms" className="ik-link shrink-0">All six suites <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {similar.map((s) => (
              <Link
                key={s.slug}
                to={`/hotel/rooms/${s.slug}`}
                className="group flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                style={{ borderRadius: 'var(--ik-radius)' }}
              >
                <div className="ik-zoom overflow-hidden">
                  <img src={`${IMG}/${s.img}.jpg`} alt={`${s.name} — illustrative resort suite photography`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{s.cap} · {s.size}</p>
                  <h3 className="ik-display mt-1 text-[1.5rem] leading-none group-hover:text-[var(--ik-accent-text)]">{s.name}</h3>
                  <p className="mt-2 text-sm font-bold tabular-nums">{formatPKR(s.rate)} <span className="text-[11px] font-medium ik-muted">/ night</span></p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Prev / next */}
        <div className="mt-10 grid gap-4 border-t border-[var(--ik-line)] pt-8 sm:grid-cols-2">
          <Link to={`/hotel/rooms/${prev.slug}`} className="group border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)]" style={{ borderRadius: 'var(--ik-radius)' }}>
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted"><ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous suite</p>
            <p className="ik-display mt-1.5 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{prev.name}</p>
          </Link>
          <Link to={`/hotel/rooms/${next.slug}`} className="group border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 text-left transition-colors hover:border-[var(--ik-accent)] sm:text-right" style={{ borderRadius: 'var(--ik-radius)' }}>
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted sm:justify-end">Next suite <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></p>
            <p className="ik-display mt-1.5 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{next.name}</p>
          </Link>
        </div>

        <DemoNotice className="mt-6">
          {room.name} is a fictional suite concept inside KH Digital Showroom. Descriptions, amenities, rates and stay
          notes are sample content only — no real hotel room, availability, price or reservation is represented.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Dining                                                                    */
/* -------------------------------------------------------------------------- */

function HotelDining() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Dining · Three fictional venues"
        title="Three rooms, one long appetite."
        lead="A courtyard table that carries you from breakfast to candlelight, an open-fire grill on the timber deck and a tea pavilion for four o’clock. Every venue, dish and detail below is sample content for this demo resort."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="space-y-14">
          {DINING.map((d, i) => (
            <article key={d.name} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative">
                  <div className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                    <img
                      src={`${IMG}/${d.img}.jpg`}
                      alt={`${d.name} — illustrative resort dining photography`}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover"
                    />
                  </div>
                  <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
                    Venue 0{i + 1} · Demo
                  </span>
                </div>
              </div>

              <div className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="ik-eyebrow">{d.kind} · {d.hours}</p>
                <h2 className="ik-display mt-3 text-[2.5rem] leading-[0.98] tracking-[-0.015em] sm:text-[2.9rem]">
                  {d.name}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed ik-muted">{d.desc}</p>

                <div className="mt-6 border-t border-[var(--ik-line)] pt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Sample menu sketch (demo)</p>
                  <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                    {d.menu.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 text-sm font-medium">
                        <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ik-accent)]" aria-hidden="true" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/hotel/reservations" className="ik-btn ik-btn-sm">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> Plan a Stay
                  </Link>
                  <Link to="/hotel/experiences" className="ik-btn ik-btn-outline ik-btn-sm">See Experiences</Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-12">
          All venues, opening hours, menus and dishes shown are fictional demonstration content for The Aurelia Resort.
          No real restaurant, kitchen, allergen information or pricing is represented, and no table can be booked here.
        </DemoNotice>
      </section>

      {/* Chef's table band */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow !text-[#E9B08C]">Chef’s Table Tasting (Demo)</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.015em] sm:text-[3.2rem]">
              Seven courses, one counter, <span className="italic text-[#F0B494]">no hurry.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">
              On sample evenings, the kitchen opens its counter for a fictional tasting menu built around coastal
              catch, courtyard herbs and fruit from the surrounding gardens. It is imagined as the slowest dinner of
              your stay — and the one you talk about afterwards.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {['Seven sample courses', 'Tue – Sun · 7:30 PM', 'Kitchen counter seating (demo)', '2.5 hours'].map((t) => (
                <span key={t} className="rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-semibold text-white/75">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/hotel/experiences" className="ik-btn ik-btn-paper">
                View All Experiences <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/hotel/reservations" className="ik-btn !border-white/25 !text-white">Preview a Stay</Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden border border-white/15">
                <img src={`${IMG}/dining.jpg`} alt="Illustrative dining room set for the evening" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              </div>
              <div className="mt-8 overflow-hidden border border-white/15">
                <img src={`${IMG}/pool-night.jpg`} alt="Illustrative pool terrace in the evening" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              </div>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-white/45">
              Illustrative stock photography · Fictional dining concept · No real menu, price or table availability.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Experiences                                                               */
/* -------------------------------------------------------------------------- */

function HotelExperiences() {
  const featured = EXPERIENCES[0];
  const rest = EXPERIENCES.slice(1);

  return (
    <div>
      <SubPageHeader
        eyebrow="Experiences · Five slow rituals"
        title="Days that fill themselves, gently."
        lead="A four-thirty tea ritual, a sunrise walk through the palms, a fictional chef’s tasting and two quieter pleasures after dark. Five sample experiences imagined for The Aurelia Resort — join in only when you feel like it."
      />

      <section className="ik-wrap py-12 md:py-16">
        {/* Featured experience */}
        <article
          className="grid overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] md:grid-cols-2"
          style={{ borderRadius: 'var(--ik-radius)' }}
        >
          <div className="relative min-h-[260px] overflow-hidden">
            <img
              src={`${IMG}/${featured.img}.jpg`}
              alt={`${featured.name} — illustrative resort experience photography`}
              className="h-full w-full object-cover md:absolute md:inset-0"
            />
            <span className="absolute left-4 top-4 bg-[var(--ik-surface)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
              Signature ritual · Demo
            </span>
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--ik-accent-2)] text-[var(--ik-accent-text)]">
                <ExpIcon icon={featured.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">{featured.time}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[var(--ik-accent-text)]">{featured.duration}</p>
              </div>
            </div>
            <h2 className="ik-display mt-5 text-[2.4rem] leading-[0.98] tracking-[-0.015em] sm:text-[2.9rem]">
              {featured.name}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed ik-muted">{featured.desc}</p>
            <p className="mt-4 border-t border-[var(--ik-line)] pt-4 text-sm leading-relaxed ik-muted">
              In a real resort this would be the moment the trip finally slows down. Here it is a fictional sample
              ritual, included to show how an experience can be described with texture rather than a bullet list.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/hotel/reservations" className="ik-btn ik-btn-sm">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> Plan a Stay
              </Link>
              <Link to="/hotel/contact" className="ik-btn ik-btn-outline ik-btn-sm">Ask About Rituals</Link>
            </div>
          </div>
        </article>

        {/* Remaining experiences */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((e, i) => (
            <article
              key={e.name}
              className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <div className="ik-zoom relative overflow-hidden">
                <img
                  src={`${IMG}/${e.img}.jpg`}
                  alt={`${e.name} — illustrative resort experience photography`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ik-surface)] text-[var(--ik-accent-text)]">
                  <ExpIcon icon={e.icon} className="h-4 w-4" />
                </span>
                <span className="ik-display absolute right-3 top-2 text-2xl leading-none text-white/85 tabular-nums drop-shadow">
                  {String(i + 2).padStart(2, '0')}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">{e.time}</p>
                <h3 className="ik-display mt-1.5 text-[1.55rem] leading-[1.02] tracking-[-0.01em]">{e.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed ik-muted">{e.desc}</p>
                <p className="mt-4 border-t border-[var(--ik-line)] pt-3 text-[11px] font-semibold uppercase tracking-[0.12em] ik-muted">
                  {e.duration}
                </p>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-6">
          All five experiences, times, durations and descriptions are fictional demonstration content for KH Digital
          Showroom. No real activity, spa treatment, tasting or bonfire is offered or bookable.
        </DemoNotice>
      </section>

      {/* How it works band */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">How experiences work (in this demo)</p>
            <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.015em] sm:text-[2.9rem]">
              Unhurried by design, <span className="italic text-[var(--ik-accent-text)]">illustrative by nature.</span>
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                no: '01',
                icon: <Clock className="h-5 w-5" aria-hidden="true" />,
                title: 'Loosely scheduled',
                text: 'Each ritual has a sample time, repeated daily or on selected evenings — a prompt, never a parade.',
              },
              {
                no: '02',
                icon: <Sun className="h-5 w-5" aria-hidden="true" />,
                title: 'Outside is the point',
                text: 'Courtyards, palm gardens, timber decks and lagoon light do most of the work in this fictional concept.',
              },
              {
                no: '03',
                icon: <HeartHandshakeIcon />,
                title: 'A conversation, not a form',
                text: 'In a real stay you’d simply mention it to your host. Here, use the contact page to prepare a demo note.',
              },
            ].map((c) => (
              <article key={c.no} className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7" style={{ borderRadius: 'var(--ik-radius)' }}>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--ik-accent-2)] text-[var(--ik-accent-text)]">
                    {c.icon}
                  </span>
                  <span className="ik-display text-3xl leading-none text-[var(--ik-accent-2)] tabular-nums">{c.no}</span>
                </div>
                <h3 className="ik-display mt-5 text-[1.6rem] leading-none">{c.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed ik-muted">{c.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/hotel/reservations" className="ik-btn">
              Preview a Stay <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/hotel/gallery" className="ik-btn ik-btn-outline">Open the Gallery</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function HeartHandshakeIcon() {
  return <Sparkles className="h-5 w-5" aria-hidden="true" />;
}

/* -------------------------------------------------------------------------- */
/*  Gallery                                                                   */
/* -------------------------------------------------------------------------- */

function HotelGallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const activeImg = lightbox !== null ? GALLERY[lightbox] : null;

  const stepImage = (dir: 1 | -1) => {
    setLightbox((i) => (i === null ? null : (i + dir + GALLERY.length) % GALLERY.length));
  };

  const tileClass = (i: number) => {
    if (i === 0) return 'col-span-2 row-span-2 min-h-[240px]';
    if (i === 5) return 'col-span-2 aspect-[8/3]';
    return 'aspect-[4/3]';
  };

  return (
    <div>
      <SubPageHeader
        eyebrow="Gallery · Twelve demo frames"
        title="The resort, as imagined in frames."
        lead="Courtyards, pool light, palm gardens, lagoon sunsets and quiet interior corners — twelve illustrative photographs that set the mood for this fictional resort. Click any frame to open the demo lightbox."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold tabular-nums" role="status">
            {GALLERY.length} illustrative frames · Demo lightbox
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">Click any image to enlarge</p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {GALLERY.map((g, i) => (
            <button
              key={`${g.img}-${i}`}
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`Open image: ${g.caption}`}
              className={`group relative block overflow-hidden border border-[var(--ik-line)] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--ik-accent)] ${tileClass(i)}`}
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <img
                src={`${IMG}/${g.img}.jpg`}
                alt={g.caption}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent opacity-85 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              <span className="absolute left-3 top-3 bg-black/50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white tabular-nums backdrop-blur">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="absolute inset-x-0 bottom-0 p-3.5 text-[11px] font-semibold leading-snug text-white sm:text-xs">
                {g.caption}
              </span>
            </button>
          ))}
        </div>

        <DemoNotice className="mt-6">
          All twelve images are illustrative stock photography and do not depict a real resort, real guests or real
          rooms. The lightbox preview runs entirely in your browser — nothing is uploaded, stored or shared.
        </DemoNotice>
      </section>

      {activeImg && lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Resort gallery preview"
          onClick={() => setLightbox(null)}
        >
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="overflow-hidden rounded-[var(--ik-radius)] border border-white/15 bg-black">
              <img
                src={`${IMG}/${activeImg.img}.jpg`}
                alt={activeImg.caption}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-white">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
                  Resort gallery · {lightbox + 1} / {GALLERY.length}
                </p>
                <p className="mt-1 text-sm font-semibold">{activeImg.caption}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => stepImage(-1)} aria-label="Previous image" className="ik-icon-btn !border-white/25 !text-white">
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => stepImage(1)} aria-label="Next image" className="ik-icon-btn !border-white/25 !text-white">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => setLightbox(null)} aria-label="Close gallery preview" className="ik-icon-btn !border-white/25 !text-white">
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Reservations (preserved + enriched)                                       */
/* -------------------------------------------------------------------------- */

function formatStayDate(iso: string) {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function HotelReservations() {
  const today = new Date().toISOString().split('T')[0];
  const [searchParams] = useSearchParams();
  const initialRoom = ROOMS.find((r) => r.slug === searchParams.get('room'))?.slug ?? ROOMS[0].slug;

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState('');
  const [room, setRoom] = useState(initialRoom);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);

  const selectedRoom = ROOMS.find((r) => r.slug === room) ?? ROOMS[0];
  const stays = (() => {
    if (!checkIn || !checkOut) return 0;
    const inT = Date.parse(`${checkIn}T00:00:00`);
    const outT = Date.parse(`${checkOut}T00:00:00`);
    if (Number.isNaN(inT) || Number.isNaN(outT) || outT <= inT) return 0;
    return Math.max(0, Math.round((outT - inT) / 86400000));
  })();
  const total = stays * selectedRoom.rate;
  const overCap = guests > selectedRoom.capNum;
  const suggestions = ROOMS.filter((r) => r.capNum >= guests && r.slug !== selectedRoom.slug).slice(0, 2);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkOut || checkOut <= checkIn) {
      return setErr('Check-out date must be after check-in date.');
    }
    if (guests < 1) {
      return setErr('Please enter at least one guest.');
    }
    if (overCap) {
      return setErr(
        `${selectedRoom.name} hosts up to ${selectedRoom.capNum} guests in this demo. Choose a larger suite or reduce guests.`,
      );
    }
    if (name.trim().length < 2) {
      return setErr('Please enter your name.');
    }
    if (!isValidPakistaniPhone(phone)) {
      return setErr('Enter a valid Pakistani mobile (03XXXXXXXXX).');
    }
    setErr('');
    setDone(true);
  };

  const reset = () => {
    setDone(false);
    setCheckIn(today);
    setCheckOut('');
    setRoom(ROOMS[0].slug);
    setGuests(2);
    setName('');
    setPhone('');
    setErr('');
  };

  const whatsapp = buildDemoInquiryUrl(
    `THE AURELIA RESORT (Demo reservation · ${selectedRoom.name} · ${checkIn} → ${checkOut || 'checkout'} · ${stays} night${stays === 1 ? '' : 's'} · ${guests} guest${guests === 1 ? '' : 's'} · ${formatPKR(total)} total · Demo only)`,
    'Hotel & Resort',
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Reservations · Date range & suite picker (demo)"
        title="Preview a fictional stay."
        lead="Choose a check-in and check-out date, pick one of six fictional suites and see nights and an illustrative total update live. Nothing is checked against real availability, charged, stored or booked."
      />

      <section className="ik-wrap py-12 md:py-16">
        {done ? (
          <div className="mx-auto max-w-3xl">
            <div className="border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10" style={{ borderRadius: 'var(--ik-radius)' }}>
              <CheckCircle2 className="h-12 w-12 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5">Demo reservation prepared</p>
              <h2 className="ik-display mt-3 text-[2.5rem] leading-[0.98] tracking-[-0.015em] sm:text-4xl">
                Thank you, {name.trim().split(' ')[0]}.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed ik-muted">
                Demo only. No real room availability or booking was confirmed, and nothing was sent, stored or charged.
                Your sample stay summary is below — continue on WhatsApp if you&rsquo;d like to talk about building a real
                hotel website.
              </p>

              <div className="mt-7 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <div className="grid sm:grid-cols-12">
                  <div className="relative min-h-[170px] sm:col-span-5">
                    <img
                      src={`${IMG}/${selectedRoom.img}.jpg`}
                      alt={`${selectedRoom.name} — illustrative resort suite photography`}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5 sm:col-span-7 sm:p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Suite requested (demo)</p>
                    <h3 className="ik-display mt-1.5 text-[2rem] leading-none">{selectedRoom.name}</h3>
                    <p className="mt-2 text-sm ik-muted">{selectedRoom.cap} · {selectedRoom.size} · {selectedRoom.bed}</p>
                    <p className="mt-4 text-sm font-semibold tabular-nums text-[var(--ik-accent-text)]">
                      {formatPKR(selectedRoom.rate)} <span className="font-medium ik-muted">/ night (demo)</span>
                    </p>
                  </div>
                </div>
              </div>

              <dl className="mt-4 grid gap-px overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-line)] sm:grid-cols-2" style={{ borderRadius: 'var(--ik-radius)' }}>
                {[
                  ['Check-in', `${formatStayDate(checkIn)} (from 2:00 PM)`],
                  ['Check-out', `${formatStayDate(checkOut)} (by 12:00 noon)`],
                  ['Nights', `${stays} night${stays === 1 ? '' : 's'} (demo)`],
                  ['Guests', `${guests} guest${guests === 1 ? '' : 's'}`],
                  ['Guest name', name.trim()],
                  ['Mobile (demo)', phone],
                  ['Nightly rate (demo)', formatPKR(selectedRoom.rate)],
                  ['Estimated total (demo)', formatPKR(total)],
                  ['Status', 'Demo only · not booked or charged'],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[var(--ik-surface-2)] px-4 py-3.5">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{k}</dt>
                    <dd className="mt-0.5 text-sm font-semibold tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button type="button" onClick={reset} className="ik-btn ik-btn-outline">Make Another Demo Booking</button>
                <Link to="/hotel/rooms" className="ik-btn ik-btn-outline">Back to Suites</Link>
              </div>
              <p className="mt-5 text-[11px] leading-relaxed ik-muted">
                Demonstration only — no reservation exists, no payment was taken and no personal data is stored. Total
                shown is nights × nightly rate; taxes and extras are not quoted in this demo.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Form */}
            <form
              onSubmit={submit}
              noValidate
              className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8 lg:col-span-7"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <p className="ik-eyebrow">Date range &amp; room picker</p>
              <h2 className="ik-display mt-3 text-[2.1rem] leading-[1.02] tracking-[-0.015em] sm:text-[2.5rem]">
                Choose your dates and suite.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed ik-muted">
                Demo rates in PKR — no live availability is claimed. Fields marked * are validated for this illustration.
              </p>

              {err && (
                <p role="alert" className="mt-5 border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3.5 text-xs font-semibold" style={{ borderRadius: 'var(--ik-radius)' }}>
                  {err}
                </p>
              )}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="res-checkin" className="ik-label">Check-in *</label>
                  <input
                    id="res-checkin"
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="ik-input"
                  />
                  <p className="mt-1.5 text-[11px] ik-muted">Today or a future date.</p>
                </div>
                <div>
                  <label htmlFor="res-checkout" className="ik-label">Check-out *</label>
                  <input
                    id="res-checkout"
                    type="date"
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="ik-input"
                  />
                  <p className="mt-1.5 text-[11px] ik-muted">Must be after check-in.</p>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="res-room" className="ik-label">Suite *</label>
                  <select id="res-room" value={room} onChange={(e) => { setRoom(e.target.value); setErr(''); }} className="ik-input">
                    {ROOMS.map((r) => (
                      <option key={r.slug} value={r.slug}>
                        {r.name} — {formatPKR(r.rate)}/night · up to {r.capNum} guests (demo)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="res-guests" className="ik-label">Guests *</label>
                  <input
                    id="res-guests"
                    type="number"
                    min={1}
                    max={6}
                    value={guests}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setGuests(Number.isFinite(v) ? v : 1);
                      setErr('');
                    }}
                    className="ik-input"
                  />
                  <p className="mt-1.5 text-[11px] ik-muted">Minimum 1, maximum 6 in this demo.</p>
                </div>

                <div className="flex items-end">
                  <div className="w-full border border-[var(--ik-line)] bg-[var(--ik-surface-2)] px-4 py-3" style={{ borderRadius: 'var(--ik-radius)' }}>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">Selected suite</p>
                    <p className="mt-0.5 text-sm font-bold">{selectedRoom.size} · {selectedRoom.cap}</p>
                    <p className="mt-0.5 text-[11px] ik-muted">{selectedRoom.bed} · {selectedRoom.view}</p>
                  </div>
                </div>
              </div>

              {overCap && (
                <div role="status" className="mt-4 border border-[var(--ik-accent-2)] bg-[var(--ik-surface-2)] p-4 text-xs leading-relaxed" style={{ borderRadius: 'var(--ik-radius)' }}>
                  <strong className="font-bold">
                    {selectedRoom.name} sleeps up to {selectedRoom.capNum} guests in this demo.
                  </strong>{' '}
                  Reduce guests, or choose a larger suite
                  {suggestions.length > 0 && (
                    <>
                      {' '}such as{' '}
                      {suggestions.map((s, i) => (
                        <React.Fragment key={s.slug}>
                          {i > 0 && ' or '}
                          <button
                            type="button"
                            onClick={() => { setRoom(s.slug); setErr(''); }}
                            className="font-bold text-[var(--ik-accent-text)] underline underline-offset-2"
                          >
                            {s.name} (up to {s.capNum})
                          </button>
                        </React.Fragment>
                      ))}
                    </>
                  )}
                  .
                </div>
              )}

              <div className="mt-6 grid gap-5 border-t border-[var(--ik-line)] pt-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="res-name" className="ik-label">Your name *</label>
                  <input
                    id="res-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Zoya Ahmed"
                    className="ik-input"
                  />
                </div>
                <div>
                  <label htmlFor="res-phone" className="ik-label">Pakistani mobile *</label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XXXXXXXXX"
                    className="ik-input"
                  />
                  <p className="mt-1.5 text-[11px] ik-muted">Used only inside the prepared demo message.</p>
                </div>
              </div>

              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> Preview Demo Reservation
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demonstration only — nothing is checked, sent, stored, charged or booked.
              </p>
            </form>

            {/* Live summary */}
            <aside className="lg:col-span-5">
              <div className="overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:sticky lg:top-28" style={{ borderRadius: 'var(--ik-radius)' }}>
                <div className="relative">
                  <img
                    src={`${IMG}/${selectedRoom.img}.jpg`}
                    alt={`${selectedRoom.name} — illustrative resort suite photography`}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 bg-[var(--ik-band)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-band-ink)] backdrop-blur">
                    Illustrative photo · Demo suite
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <p className="ik-eyebrow">Stay summary (demo)</p>
                    <span className="ik-tag">{selectedRoom.cap}</span>
                  </div>
                  <h3 className="ik-display mt-2 text-[1.9rem] leading-none">{selectedRoom.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed ik-muted">{selectedRoom.desc}</p>

                  <dl className="mt-5 space-y-3 border-t border-[var(--ik-line)] pt-4 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="ik-muted">Check-in</dt>
                      <dd className="font-semibold tabular-nums">{formatStayDate(checkIn)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="ik-muted">Check-out</dt>
                      <dd className="font-semibold tabular-nums">{checkOut ? formatStayDate(checkOut) : 'Select a date'}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="ik-muted">Nights</dt>
                      <dd className="font-semibold tabular-nums">{stays > 0 ? stays : '—'}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="ik-muted">Guests</dt>
                      <dd className="font-semibold tabular-nums">
                        {guests}
                        {overCap && <span className="ml-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--ik-accent-text)]">over demo cap</span>}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="ik-muted">Nightly rate (demo)</dt>
                      <dd className="font-semibold tabular-nums">{formatPKR(selectedRoom.rate)}</dd>
                    </div>
                    <div className="flex items-end justify-between gap-3 border-t border-[var(--ik-line)] pt-3">
                      <dt className="font-bold">Estimated total</dt>
                      <dd className="ik-display text-[2rem] leading-none tabular-nums text-[var(--ik-accent-text)]">
                        {stays > 0 ? formatPKR(total) : '—'}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-[11px] leading-relaxed ik-muted">
                    {stays > 0
                      ? `${stays} night${stays === 1 ? '' : 's'} × ${formatPKR(selectedRoom.rate)} nightly rate. `
                      : 'Choose a check-out date to preview nights and total. '}
                    Taxes and extras are not included — none are quoted in this demo.
                  </p>

                  {stays === 0 && (
                    <div className="mt-4 flex items-center gap-2 border border-dashed border-[var(--ik-line)] px-3 py-2 text-[11px] ik-muted" style={{ borderRadius: 'var(--ik-radius)' }}>
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Check-out date must be after check-in to calculate nights.
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2.5 px-1 text-[11px] leading-relaxed ik-muted">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                No payment details are requested, nothing is stored and no real availability is checked.
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function HotelAbout() {
  return (
    <div>
      <SubPageHeader
        eyebrow="About The Aurelia Resort · Fictional sanctuary"
        title="A resort imagined around the courtyard."
        lead="The Aurelia Resort is a fictional hospitality concept created for KH Digital Showroom — a study in how palm green, terracotta warmth and cream linen can make a website feel like a slow, shaded arrival."
      />

      <section className="ik-wrap grid items-center gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/resort.jpg`}
                alt="Illustrative resort architecture and gardens"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="col-span-4 flex flex-col gap-4 pt-10">
              <div className="overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <img
                  src={`${IMG}/palms.jpg`}
                  alt="Illustrative palm garden at the resort"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="bg-[var(--ik-accent)] p-5 text-[var(--ik-accent-ink)]" style={{ borderRadius: 'var(--ik-radius)' }}>
                <p className="ik-display text-4xl leading-none tabular-nums">04</p>
                <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] opacity-85">Fictional promises</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="ik-eyebrow">Our fictional story</p>
          <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.98] tracking-[-0.015em] sm:text-[3.1rem]">
            Luxury measured in <span className="italic text-[var(--ik-accent-text)]">unhurried hours.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed ik-muted">
            The Aurelia began, in this concept, with a simple observation: the most memorable stays are rarely the
            busiest ones. So the resort is arranged like a sequence of courtyards — each one slightly quieter than the
            last, each one with somewhere soft to sit.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed ik-muted">
            The design follows the same idea. Cormorant Garamond carries the headlines like a hand-written welcome card,
            Jost keeps the practical details clear, and the palette moves between deep palm green and sun-warmed
            terracotta. Generous cream space gives every suite, dish and ritual room to breathe.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--ik-line)] pt-6 sm:grid-cols-4">
            {[
              ['06', 'Suites & villas'],
              ['03', 'Dining venues'],
              ['05', 'Sample experiences'],
              ['12', 'Gallery frames'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="ik-display text-[2.2rem] leading-none tabular-nums text-[var(--ik-accent-text)]">{n}</dt>
                <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">{l}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/hotel/rooms" className="ik-btn">Explore Suites <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/hotel/reservations" className="ik-btn ik-btn-outline">Preview a Stay</Link>
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">What we stand for (in this demo)</p>
            <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.015em] sm:text-[2.9rem]">
              Four promises, written on a <span className="italic text-[var(--ik-accent-text)]">welcome card.</span>
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROMISES.map((p) => (
              <article key={p.no} className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7" style={{ borderRadius: 'var(--ik-radius)' }}>
                <span className="ik-display text-4xl leading-none tabular-nums text-[var(--ik-accent-2)]">{p.no}</span>
                <h3 className="ik-display mt-5 text-[1.7rem] leading-none">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed ik-muted">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Imagery & data note */}
      <section className="ik-wrap py-12 md:py-16">
        <div className="grid overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:grid-cols-12" style={{ borderRadius: 'var(--ik-radius)' }}>
          <div className="relative min-h-[240px] lg:col-span-5">
            <img
              src={`${IMG}/pool-night.jpg`}
              alt="Illustrative pool terrace lit in the evening"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="p-7 sm:p-10 lg:col-span-7">
            <p className="ik-eyebrow">Imagery &amp; data note</p>
            <h2 className="ik-display mt-2 text-[2rem] leading-[1.05] tracking-[-0.015em] sm:text-4xl">
              This is a demonstration, not a hotel.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed ik-muted">
              The Aurelia Resort, its suites, restaurants, experiences, rates, availability and stay notes are
              fictional sample content created for KH Digital Showroom. Photographs are illustrative stock imagery and
              do not depict the fictional resort or its people. No real booking, charge, spa treatment, menu or
              reservation is represented anywhere on this site.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/hotel/gallery" className="ik-btn ik-btn-outline">See the Demo Gallery</Link>
              <Link to="/hotel/contact" className="ik-btn ik-btn-outline">Contact the Desk</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function HotelContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Suite enquiry (demo)');
  const [suite, setSuite] = useState('Not sure yet');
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
    setTopic('Suite enquiry (demo)');
    setSuite('Not sure yet');
    setMessage('');
    setErr('');
  };

  const whatsapp = buildDemoInquiryUrl(
    `THE AURELIA RESORT (${topic}${suite !== 'Not sure yet' ? ` · ${suite}` : ''}${message.trim() ? `: ${message.slice(0, 90)}` : ''})`,
    'Hotel & Resort',
  );

  return (
    <div>
      <SubPageHeader
        eyebrow="Contact · Resort desk (demo)"
        title="Write to a fictional sanctuary."
        lead="Ask about a suite, a ritual or this demonstration — or start a conversation about building a real website for your hotel. This form is a frontend demo: nothing is sent, stored or booked."
      />

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="space-y-4 lg:col-span-5">
          <a
            href={BUSINESS_CONTACT.phoneHref}
            className="flex items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-bold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>

          <a
            href={BUSINESS_CONTACT.emailHref}
            className="flex items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6"
            style={{ borderRadius: 'var(--ik-radius)' }}
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>

          <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6" style={{ borderRadius: 'var(--ik-radius)' }}>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Reservations desk (demo)</p>
            <p className="mt-2 text-sm font-bold">Monday – Sunday · 9:00 AM – 8:00 PM PKT</p>
            <p className="mt-1 flex items-center gap-2 text-xs ik-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Lagoon Road · Karachi (fictional, no real address)
            </p>
            <div className="mt-5 overflow-hidden border border-[var(--ik-line)]" style={{ borderRadius: 'var(--ik-radius)' }}>
              <img
                src={`${IMG}/resort.jpg`}
                alt="Illustrative resort pavilion and gardens"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-[11px] leading-relaxed ik-muted">
              Demo content only. For a real hotel website or project enquiry, reach the KH Digital Showroom desk
              directly.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col justify-center border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10" style={{ borderRadius: 'var(--ik-radius)' }}>
              <CheckCircle2 className="h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5">Demo message prepared</p>
              <h2 className="ik-display mt-3 text-[2.4rem] leading-[0.98] tracking-[-0.015em] sm:text-4xl">
                Thank you, {name.trim().split(' ')[0]}.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Nothing was sent or stored. Your sample note about <strong className="text-[var(--ik-ink)]">{topic}</strong> is
                ready if you would like to continue on WhatsApp — about this fictional resort or a real website for your
                property.
              </p>
              {message.trim() && (
                <p className="mt-4 border border-dashed border-[var(--ik-line)] p-4 text-sm ik-muted" style={{ borderRadius: 'var(--ik-radius)' }}>
                  “{message}”
                </p>
              )}
              <dl className="mt-6 grid gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-4 text-sm sm:grid-cols-2" style={{ borderRadius: 'var(--ik-radius)' }}>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Topic</dt>
                  <dd className="mt-0.5 font-semibold">{topic}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Suite of interest</dt>
                  <dd className="mt-0.5 font-semibold">{suite}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Contact number</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums">{phone}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Status</dt>
                  <dd className="mt-0.5 font-semibold">Demo only · not sent</dd>
                </div>
              </dl>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="ik-btn">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button type="button" onClick={reset} className="ik-btn ik-btn-outline">Write Another</button>
              </div>
              <p className="mt-5 text-[11px] leading-relaxed ik-muted">
                Demo only — no message, reservation or enquiry is transmitted, stored or booked.
              </p>
            </div>
          ) : (
            <form
              onSubmit={submit}
              noValidate
              className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8"
              style={{ borderRadius: 'var(--ik-radius)' }}
            >
              <p className="ik-eyebrow">Reservations &amp; general enquiry (demo)</p>
              <h2 className="ik-display mt-3 text-[2.1rem] leading-[1.02] tracking-[-0.015em] sm:text-[2.5rem]">
                Tell us how you&rsquo;d like to stay.
              </h2>
              <p className="mt-2 text-sm leading-relaxed ik-muted">
                Demonstration only — nothing is sent, stored or booked, and no payment details are requested.
              </p>

              {err && (
                <p role="alert" className="mt-5 border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3.5 text-xs font-semibold" style={{ borderRadius: 'var(--ik-radius)' }}>
                  {err}
                </p>
              )}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="htl-name" className="ik-label">Your name *</label>
                  <input
                    id="htl-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Zoya Ahmed"
                    className="ik-input"
                  />
                </div>
                <div>
                  <label htmlFor="htl-phone" className="ik-label">Pakistani mobile *</label>
                  <input
                    id="htl-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XXXXXXXXX"
                    className="ik-input"
                  />
                </div>
                <div>
                  <label htmlFor="htl-topic" className="ik-label">I&rsquo;m writing about</label>
                  <select id="htl-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="ik-input">
                    {[
                      'Suite enquiry (demo)',
                      'Reservations & dates (demo)',
                      'Dining & Chef’s Table',
                      'Experiences & spa',
                      'Weddings & private events (demo)',
                      'Build a website like this',
                      'General question',
                    ].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="htl-suite" className="ik-label">Suite of interest</label>
                  <select id="htl-suite" value={suite} onChange={(e) => setSuite(e.target.value)} className="ik-input">
                    <option>Not sure yet</option>
                    {ROOMS.map((r) => (
                      <option key={r.slug}>{r.name}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="htl-msg" className="ik-label">Message (optional)</label>
                  <textarea
                    id="htl-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Preferred dates, occasion, questions about a suite — or your project..."
                    className="ik-input resize-y"
                  />
                </div>
              </div>

              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                <Send className="h-4 w-4" aria-hidden="true" /> Prepare Demo Message
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demonstration only — nothing is transmitted, stored or booked. The final step prepares a demo note for
                WhatsApp.
              </p>
            </form>
          )}
        </div>
      </section>

      <div className="ik-wrap pb-10">
        <DemoNotice>
          The Aurelia Resort is a fictional hospitality demonstration inside KH Digital Showroom. No real hotel,
          availability, rate, restaurant, spa, event or reservation is represented.
        </DemoNotice>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Route                                                                     */
/* -------------------------------------------------------------------------- */

export default function HotelIndustryRoute() {
  return (
    <IndustryShell brandId="hotel" brandName="THE AURELIA RESORT" categoryName="Hotel & Resort">
      <HotelHeader />
      <main>
        <Routes>
          <Route index element={<HotelHome />} />
          <Route path="rooms" element={<HotelRooms />} />
          <Route path="rooms/:slug" element={<HotelRoomDetail />} />
          <Route path="dining" element={<HotelDining />} />
          <Route path="experiences" element={<HotelExperiences />} />
          <Route path="gallery" element={<HotelGallery />} />
          <Route path="reservations" element={<HotelReservations />} />
          <Route path="about" element={<HotelAbout />} />
          <Route path="contact" element={<HotelContact />} />
          <Route
            path="*"
            element={
              <div className="ik-wrap py-24 text-center">
                <p className="ik-eyebrow justify-center">404</p>
                <h1 className="ik-display mt-3 text-5xl">Page not found</h1>
                <p className="mx-auto mt-4 max-w-md text-sm ik-muted">That page is not part of The Aurelia Resort demo.</p>
                <Link to="/hotel" className="ik-btn mt-7">Back to The Aurelia Resort</Link>
              </div>
            }
          />
        </Routes>
      </main>
      <HotelFooter />
    </IndustryShell>
  );
}
