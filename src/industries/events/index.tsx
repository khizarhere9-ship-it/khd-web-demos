import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Gem,
  Heart,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { SiteFooter, SiteHeader, Marquee, SubPageHeader, DemoNotice } from '../../shared/industry/IndustryKit';
import { formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const IMG = '/assets/industries/events';

const PORTFOLIO = [
  {
    slug: 'clifton-garden-nikkah',
    name: 'Clifton Garden Nikkah',
    type: 'Wedding',
    guests: 180,
    img: 'decor',
    venue: 'The Glass Conservatory (Demo)',
    season: 'Late winter · Evening',
    lead: 'An intimate nikkah beneath glass and string lights, with a garden-rose aisle and a candlelit dinner that lingered past midnight.',
    story: [
      'The brief imagined a wedding that felt like a private dinner party rather than a banquet — low tables, generous florals and warm light that flattered everyone.',
      'Champagne linen, deep wine accents and hand-tied cream roses carried the palette from the ceremony arch through to the dessert table.',
    ],
    details: [
      ['Ceremony', 'Garden-rose arch & quran khwani seating'],
      ['Dinner', 'Candlelit three-course seated service'],
      ['Palette', 'Ivory, wine & soft champagne'],
      ['Entertainment', 'Strings quartet & qawwali (sample)'],
    ],
    gallery: ['vow', 'rings-roses', 'hands'],
  },
  {
    slug: 'margalla-reception',
    name: 'Margalla Terrace Reception',
    type: 'Reception',
    guests: 350,
    img: 'ballroom',
    venue: 'Heritage Banquet Hall (Demo)',
    season: 'Spring · Evening',
    lead: 'A grand reception with a draped ceiling of fairy lights, a mirrored stage and a seated dinner for three hundred and fifty guests.',
    story: [
      'The room was dressed for volume without losing warmth: layered lighting, a layered ceiling and tall candelabra centrepieces that kept sightlines open.',
      'Dinner service ran in choreographed waves, so every table was served hot within the same twenty-minute window.',
    ],
    details: [
      ['Seating', '35 round tables of ten'],
      ['Stage', 'Mirrored backdrop with cascading florals'],
      ['Dinner', 'Plated three-course service'],
      ['Palette', 'Blush, champagne & antique gold'],
    ],
    gallery: ['long-table', 'table', 'gala'],
  },
  {
    slug: 'courtyard-mehndi',
    name: 'Lantern Courtyard Mehndi',
    type: 'Mehndi',
    guests: 260,
    img: 'table',
    venue: 'Courtyard Lawn Karachi (Demo)',
    season: 'Autumn · Night',
    lead: 'A joyful mehndi courtyard filled with marigold garlands, hanging lanterns, dholki seating and a feast of vibrant colour.',
    story: [
      'This concept leaned into saturated colour: marigold, magenta and emerald cushions on low charpai-style lounges arranged around an open dance floor.',
      'A canopy of lanterns created a warm glow from dusk onward, with a dedicated mehndi lounge for guests who wanted a quieter corner.',
    ],
    details: [
      ['Decor', 'Marigold garlands & hanging lanterns'],
      ['Seating', 'Low lounges & charpai-style seating'],
      ['Food', 'Live chaat, barbecue & kulfi counters'],
      ['Palette', 'Marigold, magenta & emerald'],
    ],
    gallery: ['chairs', 'tent', 'rings'],
  },
  {
    slug: 'summit-gala-dinner',
    name: 'Annual Summit Gala',
    type: 'Corporate',
    guests: 420,
    img: 'gala',
    venue: 'Rooftop Pavilion (Demo)',
    season: 'Winter · Evening',
    lead: 'A black-tie awards gala for four hundred and twenty guests, with a branded stage, illuminated tablescapes and a live band.',
    story: [
      'Corporate does not have to mean cold. A restrained palette of ink, wine and warm gold let the stage and the awardees hold the room.',
      'The evening ran on a minute-by-minute run sheet: arrivals, keynote, dinner, awards and after-party in one continuous flow.',
    ],
    details: [
      ['Programme', 'Keynote, dinner, awards & after-party'],
      ['Stage', 'Wide LED backdrop & speaker risers'],
      ['Dinner', 'Plated four-course service'],
      ['Palette', 'Ink, wine & warm gold'],
    ],
    gallery: ['summit', 'ballroom', 'hero'],
  },
  {
    slug: 'ivory-bridal-shower',
    name: 'Ivory Conservatory Brunch',
    type: 'Private',
    guests: 65,
    img: 'confetti',
    venue: 'The Glass Conservatory (Demo)',
    season: 'Spring · Brunch',
    lead: 'A soft ivory bridal brunch for sixty-five — long tables, confetti moments and a dessert spread styled like a magazine shoot.',
    story: [
      'Small gatherings deserve just as much thought. This concept revolved around one long table dressed in ivory linen and fresh garden roses.',
      'A confetti send-off by the glass doors gave the afternoon its photograph and its little burst of joy.',
    ],
    details: [
      ['Decor', 'Long ivory table & garden roses'],
      ['Food', 'Grazing brunch & dessert table'],
      ['Extras', 'Polaroid guest book & confetti send-off'],
      ['Palette', 'Ivory, blush & sage'],
    ],
    gallery: ['balloons', 'rings-roses', 'decor'],
  },
  {
    slug: 'heritage-walima',
    name: 'Heritage Pavilion Walima',
    type: 'Wedding',
    guests: 500,
    img: 'long-table',
    venue: 'Heritage Banquet Hall (Demo)',
    season: 'Winter · Evening',
    lead: 'A formal walima for five hundred guests inside a heritage pavilion, with tiered chandeliers, a grand floral entrance and plated dinner.',
    story: [
      'The challenge was scale with intimacy: the pavilion was divided into zones using tall florals and lighting so no guest felt lost in the crowd.',
      'A champagne-and-wine palette carried through five hundred place settings, from the entrance walkway to the stage backdrop.',
    ],
    details: [
      ['Seating', '50 tables across three zones'],
      ['Entrance', 'Floral walkway with chandeliers'],
      ['Dinner', 'Plated three-course service'],
      ['Palette', 'Champagne, wine & cream'],
    ],
    gallery: ['hero', 'gala', 'table'],
  },
  {
    slug: 'launch-evening-l',
    name: 'Atelier Launch Evening',
    type: 'Corporate',
    guests: 150,
    img: 'summit',
    venue: 'Rooftop Pavilion (Demo)',
    season: 'Autumn · Evening',
    lead: 'A brand launch evening for one hundred and fifty guests, with cocktail tables, a product reveal moment and a DJ set under the skyline.',
    story: [
      'A launch should feel like a first look. The rooftop was kept minimal so the reveal moment had the whole skyline as its backdrop.',
      'Wine lighting, deep burgundy florals and jazz-to-DJ handover carried guests from arrivals into a full evening.',
    ],
    details: [
      ['Format', 'Standing reception & reveal moment'],
      ['Decor', 'Cocktail tables & burgundy florals'],
      ['Extras', 'Product plinth, sound & lighting design'],
      ['Palette', 'Wine, black & champagne'],
    ],
    gallery: ['decor', 'ballroom', 'hands'],
  },
  {
    slug: 'winter-engagement',
    name: 'Winter Candlelight Engagement',
    type: 'Engagement',
    guests: 120,
    img: 'rings-roses',
    venue: 'Courtyard Lawn Karachi (Demo)',
    season: 'Winter · Evening',
    lead: 'A candlelit engagement for a hundred and twenty guests, with a garden of pillar candles, velvet seating and a warm winter feast.',
    story: [
      'An engagement is the first chapter. This concept was intimate and glow-lit, with hundreds of candles tracing the courtyard edges and a warm corner for the ring exchange.',
      'Velvet seating in deep wine and cream keepsakes made the evening feel like a family room under the stars.',
    ],
    details: [
      ['Decor', '200+ pillar candles & velvet lounges'],
      ['Moments', 'Ring exchange & family speeches'],
      ['Food', 'Warm winter buffet & dessert bar'],
      ['Palette', 'Wine, amber & ivory'],
    ],
    gallery: ['rings', 'vow', 'table'],
  },
];

type PortfolioItem = (typeof PORTFOLIO)[number];

const PORTFOLIO_TYPES = ['All', 'Wedding', 'Mehndi', 'Reception', 'Engagement', 'Corporate', 'Private'] as const;

const SERVICES = [
  {
    no: '01',
    name: 'Full Wedding Direction',
    tagline: 'One calm hand on the whole celebration.',
    img: 'vow',
    desc: 'From first mood board to the final farewell, we hold the concept, timeline and every creative decision so the family can simply be present.',
    includes: ['Concept & design direction', 'Master timeline & run sheet', 'Rehearsal & on-day direction', 'Family liaison for all three days'],
  },
  {
    no: '02',
    name: 'Floral & Spatial Styling',
    tagline: 'Rooms that feel like a story.',
    img: 'decor',
    desc: 'Stage backdrops, tablescapes, lighting and floral architecture composed as one continuous palette across every event of the celebration.',
    includes: ['Floral concept & sourcing', 'Stage, aisle & entrance design', 'Tablescape styling', 'Lighting & fabric treatment'],
  },
  {
    no: '03',
    name: 'Vendor & Venue Coordination',
    tagline: 'Everyone in the right place at the right hour.',
    img: 'chairs',
    desc: 'We brief, schedule and coordinate every vendor and venue — from catering and photography to sound, transport and guest hospitality.',
    includes: ['Venue walkthroughs & floor plans', 'Vendor briefs & schedules', 'Load-in & setup supervision', 'Guest hospitality & transport desk'],
  },
  {
    no: '04',
    name: 'Corporate Galas & Launches',
    tagline: 'Brand precision, with warmth.',
    img: 'summit',
    desc: 'Awards nights, galas and product launches run on exact run sheets and clean design — our corporate team brings both.',
    includes: ['Programme & run-sheet build', 'Stage & brand environment', 'Awards & keynote coordination', 'Guest registration & hospitality'],
  },
];

const PACKAGES = [
  {
    no: '01',
    name: 'Intimate Edit',
    base: 450000,
    desc: 'Up to 120 guests · Floral staging, lighting & timeline coordination.',
    audience: 'Nikkah · Engagement · Bridal Brunch',
    includes: ['Up to 120 guests', 'Floral staging & tablescape', 'Ambient & feature lighting', 'Day-of timeline coordination', 'On-site coordinator (demo)'],
    featured: false,
  },
  {
    no: '02',
    name: 'Signature Celebration',
    base: 950000,
    desc: 'Up to 300 guests · Full production design, seating, and on-day directors.',
    audience: 'Mehndi · Barat · Walima · Receptions',
    includes: ['Up to 300 guests', 'Full production design', 'Seating plan & floor layout', 'Two on-day directors (demo)', 'Vendor coordination & run sheet'],
    featured: true,
  },
  {
    no: '03',
    name: 'Grand Multi-Day',
    base: 1850000,
    desc: 'Up to 600 guests · End-to-end curation across Mehndi, Nikkah & Walima.',
    audience: 'Three-day weddings · Large galas',
    includes: ['Up to 600 guests', 'End-to-end curation across three days', 'Dedicated design & production team', 'Guest hospitality & transport desk', 'Rehearsal & full run-through'],
    featured: false,
  },
];

const VENUES = [
  {
    name: 'The Glass Conservatory (Demo)',
    img: 'hero',
    cap: 'Up to 220 seated · 300 standing',
    area: 'Fictional garden venue concept',
    note: 'A light-filled glasshouse wrapped in garden greenery — ideal for nikkahs, brunches and intimate receptions.',
    best: 'Nikkah · Brunch · Reception',
  },
  {
    name: 'Courtyard Lawn Karachi (Demo)',
    img: 'tent',
    cap: 'Up to 300 seated · 450 standing',
    area: 'Fictional open-air courtyard',
    note: 'An open courtyard under the sky with room for marquee canopies, low seating and a lantern-lit dance floor.',
    best: 'Mehndi · Engagement · Sangeet',
  },
  {
    name: 'Heritage Banquet Hall (Demo)',
    img: 'ballroom',
    cap: 'Up to 500 seated',
    area: 'Fictional heritage pavilion',
    note: 'A tall-ceilinged banquet hall with chandeliers and a grand entrance — designed for formal walimas and large receptions.',
    best: 'Walima · Reception · Gala',
  },
  {
    name: 'Rooftop Pavilion (Demo)',
    img: 'summit',
    cap: 'Up to 180 seated · 250 standing',
    area: 'Fictional skyline rooftop',
    note: 'A contemporary rooftop pavilion with a skyline backdrop — made for launches, cocktail evenings and awards nights.',
    best: 'Launch · Corporate · Cocktail',
  },
];

const PROCESS = [
  { no: '01', title: 'The Conversation', text: 'We begin with tea and a long list of questions — the story, the families, the mood and the number you have in mind.' },
  { no: '02', title: 'The Mood Book', text: 'A written concept and visual direction: palette, florals, tablescapes, lighting and the feeling of each event.' },
  { no: '03', title: 'The Plan', text: 'Floor plans, timelines, vendor briefs and a clear budget breakdown, signed off before a single lantern is hung.' },
  { no: '04', title: 'The Day', text: 'Our directors run the floor while you celebrate. We hold the schedule so you never have to look at a clock.' },
];

const ESTIMATOR_TIERS = [
  { tier: 'Intimate', perGuest: 2600, note: 'Garden & conservatory celebrations' },
  { tier: 'Signature', perGuest: 3900, note: 'Full production multi-event design' },
  { tier: 'Grand', perGuest: 5800, note: 'Large-scale galas & multi-day weddings' },
] as const;

type EstimatorTier = (typeof ESTIMATOR_TIERS)[number]['tier'];

const NAV = [
  { label: 'Services', to: '/events/services' },
  { label: 'Packages', to: '/events/packages' },
  { label: 'Portfolio', to: '/events/portfolio' },
  { label: 'Venues', to: '/events/venues' },
  { label: 'About', to: '/events/about' },
  { label: 'Contact', to: '/events/contact' },
];

function EventsHeader() {
  return (
    <SiteHeader
      brandName="Everafter Events"
      categoryName="Event & Wedding Planning"
      mark="events"
      homePath="/events"
      nav={NAV}
      announcement="Fictional Atelier Demo · 8 Sample Events · 4 Venues · 3 Packages · Estimates Are Illustrative Only"
      cta={{ label: 'Estimator', to: '/events/consultation' }}
      wordmarkClass="text-[19px] sm:text-[22px] tracking-[0.2em]"
    />
  );
}

function EventsFooter() {
  return (
    <SiteFooter
      brandName="Everafter Events"
      categoryName="Event & Wedding Planning"
      mark="events"
      tagline="A fictional event and wedding atelier built around wine-and-champagne palettes, generous florals and calm, unhurried direction — imagined for KH Digital Showroom."
      nav={[
        { label: 'Home', to: '/events' },
        { label: 'Services (4)', to: '/events/services' },
        { label: 'Packages (3)', to: '/events/packages' },
        { label: 'Portfolio (8)', to: '/events/portfolio' },
      ]}
      secondaryNav={[
        { label: 'Venues (4)', to: '/events/venues' },
        { label: 'Budget Estimator (Demo)', to: '/events/consultation' },
        { label: 'About', to: '/events/about' },
        { label: 'Contact', to: '/events/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Everafter Events is a fictional planning atelier inside KH Digital Showroom. Events, venues, packages, prices and estimates are sample content for demonstration. No real event is planned, reserved or quoted, and no payment is collected."
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function EventsHome() {
  const [activeService, setActiveService] = useState(0);
  const service = SERVICES[activeService];

  return (
    <div>
      {/* Editorial hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full border border-[var(--ik-accent-2)] opacity-30" aria-hidden="true" />
        <div className="ik-wrap grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="ik-rise lg:col-span-7">
            <p className="ik-eyebrow justify-start gap-2">
              <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              Editorial Event &amp; Wedding Direction · Fictional Atelier
            </p>
            <h1 className="ik-display mt-5 text-[3.3rem] leading-[0.96] sm:text-[4.6rem] lg:text-[5.4rem]">
              Composed celebrations,
              <span className="block italic text-[var(--ik-accent-text)]">timeless detail.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed ik-muted sm:text-base">
              Eight sample events, four fictional venues, three planning packages and an interactive guest-count estimator
              — an atelier concept shaped like the pages of a wedding magazine.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/events/consultation" className="ik-btn ik-btn-lg">
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Budget Estimator
              </Link>
              <Link to="/events/portfolio" className="ik-btn ik-btn-lg ik-btn-outline">
                View Portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <dl className="mt-11 grid max-w-xl grid-cols-3 border-t border-[var(--ik-line)] pt-6">
              {[
                ['08', 'Sample events'],
                ['04', 'Fictional venues'],
                ['03', 'Planning packages'],
              ].map(([n, l]) => (
                <div key={l} className="pr-3">
                  <dt className="ik-display text-[2.4rem] leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</dt>
                  <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="ik-rise ik-rise-2 lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="overflow-hidden rounded-t-full rounded-b-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img
                  src={`${IMG}/hero.jpg`}
                  alt="Everafter Events illustrative editorial celebration venue"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -left-3 bottom-8 w-[62%] rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 shadow-[0_18px_40px_-24px_rgba(50,26,30,0.55)] sm:-left-8">
                <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--ik-accent-text)]">The invitation</p>
                <p className="ik-display mt-2 text-2xl leading-[1.05]">
                  You are warmly invited to <span className="italic">begin</span>.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="h-px flex-1 bg-[var(--ik-accent-2)]" />
                  <Gem className="h-3.5 w-3.5 text-[var(--ik-accent-2)]" aria-hidden="true" />
                  <span className="h-px flex-1 bg-[var(--ik-accent-2)]" />
                </div>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Demo · Karachi · MMXXVI</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={['Nikkah', 'Mehndi', 'Walima', 'Receptions', 'Engagements', 'Galas', 'Launches', 'Timeless Detail']} />

      {/* Services — switchable editorial preview */}
      <section className="ik-section">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">The atelier · Four services</p>
              <h2 className="ik-display mt-3 max-w-xl text-[2.6rem] leading-[1.0] sm:text-5xl">
                Everything a celebration asks for, <span className="italic text-[var(--ik-accent-text)]">under one roof.</span>
              </h2>
            </div>
            <Link to="/events/services" className="ik-link shrink-0">All services <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img
                  key={service.img}
                  src={`${IMG}/${service.img}.jpg`}
                  alt={`${service.name} — illustrative editorial event detail`}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2d151a]/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="ik-display text-4xl italic leading-none">{service.no}</p>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/75">{service.tagline}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <ul className="border-t border-[var(--ik-line)]">
                {SERVICES.map((s, i) => {
                  const active = i === activeService;
                  return (
                    <li key={s.no} className="border-b border-[var(--ik-line)]">
                      <button
                        type="button"
                        onClick={() => setActiveService(i)}
                        onMouseEnter={() => setActiveService(i)}
                        onFocus={() => setActiveService(i)}
                        aria-pressed={active}
                        className="group flex w-full items-center gap-5 py-6 text-left sm:gap-7"
                      >
                        <span className={`ik-display shrink-0 text-xl tabular-nums transition-colors sm:text-2xl ${active ? 'text-[var(--ik-accent-text)]' : 'ik-muted'}`}>
                          {s.no}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`ik-display block text-[1.8rem] leading-none transition-colors sm:text-[2.2rem] ${active ? 'text-[var(--ik-accent-text)]' : ''}`}>
                            {s.name}
                          </span>
                          <span className={`mt-2 block text-sm leading-relaxed ik-muted ${active ? '' : 'hidden sm:block sm:opacity-70'}`}>
                            {active ? s.desc : s.tagline}
                          </span>
                        </span>
                        <ArrowUpRight
                          className={`h-5 w-5 shrink-0 transition-all ${active ? 'text-[var(--ik-accent-text)]' : 'opacity-30 group-hover:opacity-70'}`}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] ik-muted" role="status">
                Showing {service.name} · hover or tap a service to preview
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/events/services" className="ik-btn">Explore the Atelier <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                <Link to="/events/consultation" className="ik-btn ik-btn-outline">Try the Estimator</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected portfolio */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">Selected stories · 8 sample events</p>
              <h2 className="ik-display mt-3 max-w-2xl text-[2.6rem] leading-[1.0] sm:text-5xl">
                A portfolio of evenings <span className="italic text-[var(--ik-accent-text)]">worth remembering.</span>
              </h2>
            </div>
            <Link to="/events/portfolio" className="ik-btn ik-btn-outline shrink-0">Full Portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {[PORTFOLIO[0], PORTFOLIO[5], PORTFOLIO[1], PORTFOLIO[3], PORTFOLIO[2]].map((ev, i) => {
              const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4'];
              return (
                <Link
                  key={ev.slug}
                  to={`/events/portfolio/${ev.slug}`}
                  className={`group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] ${spans[i]} ${i === 0 ? 'sm:col-span-2 lg:min-h-[380px]' : 'lg:min-h-[320px]'}`}
                >
                  <img
                    src={`${IMG}/${ev.img}.jpg`}
                    alt={`${ev.name} — illustrative editorial event photography`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2d151a]/90 via-[#2d151a]/25 to-transparent" />
                  <div className="relative p-6 text-white">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75">
                      <span className="text-[var(--ik-accent-2)]">{ev.type}</span>
                      <span>·</span>
                      <span>{ev.guests} guests</span>
                    </p>
                    <h3 className={`ik-display mt-2 leading-[1.02] ${i === 0 ? 'text-[2.4rem] sm:text-[2.9rem]' : 'text-[1.9rem]'}`}>{ev.name}</h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85">
                      View story <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packages invitation cards */}
      <section className="ik-section">
        <div className="ik-wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="ik-eyebrow justify-center">Planning packages · Sample pricing</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[1.0] sm:text-5xl">
              Three ways to <span className="italic text-[var(--ik-accent-text)]">begin.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed ik-muted sm:text-base">
              Each package is a sample starting point in PKR. Final scope, guest count and venue are always tailored in
              conversation — figures here are demonstration content.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
            {PACKAGES.map((p) => (
              <article
                key={p.name}
                className={`relative flex flex-col rounded-[var(--ik-radius)] border p-7 sm:p-8 ${
                  p.featured
                    ? 'border-[var(--ik-accent)] bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                    : 'border-[var(--ik-line)] bg-[var(--ik-surface)]'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--ik-accent-2)] bg-[var(--ik-band)] px-4 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--ik-band-ink)]">
                    Most chosen
                  </span>
                )}
                <div className="flex items-center justify-between gap-3">
                  <span className={`ik-display text-2xl tabular-nums ${p.featured ? 'text-[var(--ik-accent-ink)] opacity-80' : 'text-[var(--ik-accent-text)]'}`}>{p.no}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.16em] ${p.featured ? 'opacity-75' : 'ik-muted'}`}>{p.audience}</span>
                </div>
                <h3 className="ik-display mt-5 text-[2.1rem] leading-none">{p.name}</h3>
                <div className={`mt-5 border-y py-4 ${p.featured ? 'border-white/25' : 'border-[var(--ik-line)]'}`}>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.18em] ${p.featured ? 'opacity-75' : 'ik-muted'}`}>Sample from</p>
                  <p className="ik-display mt-1 text-[2.1rem] leading-none tabular-nums">
                    {formatPKR(p.base)} <span className={`text-sm font-normal ${p.featured ? 'opacity-70' : 'ik-muted'}`}>/ demo</span>
                  </p>
                </div>
                <p className={`mt-4 text-sm leading-relaxed ${p.featured ? 'opacity-85' : 'ik-muted'}`}>{p.desc}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-sm">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-[var(--ik-accent-2)]' : 'text-[var(--ik-accent-text)]'}`} aria-hidden="true" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/events/consultation"
                  className={`ik-btn mt-7 w-full ${p.featured ? 'ik-btn-paper' : 'ik-btn-outline'}`}
                >
                  Estimate This Plan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-[11px] leading-relaxed ik-muted">
            Package names, inclusions and PKR figures are fictional sample data. No real quotation or booking is created.
          </p>
        </div>
      </section>

      {/* Venues teaser */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="ik-eyebrow">The venues · 4 fictional spaces</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[1.0] sm:text-5xl">
              Rooms that set the <span className="italic text-[var(--ik-accent-text)]">tone.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed ik-muted">
              From a glass conservatory to a skyline rooftop — four sample venue concepts with capacities and moods to help
              you picture the evening.
            </p>
            <Link to="/events/venues" className="ik-btn ik-btn-outline mt-7">Explore All Venues <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {VENUES.map((v) => (
                <Link
                  key={v.name}
                  to="/events/venues"
                  className="group overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
                >
                  <div className="ik-zoom overflow-hidden">
                    <img src={`${IMG}/${v.img}.jpg`} alt={`${v.name} — illustrative venue photograph`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="ik-display text-[1.5rem] leading-none group-hover:text-[var(--ik-accent-text)]">{v.name}</p>
                    <p className="mt-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" /> {v.cap}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing wine band */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Guest count &amp; budget · Demo estimator</p>
            <h2 className="ik-display mt-4 text-[2.8rem] leading-[0.98] sm:text-5xl lg:text-[3.8rem]">
              A first number, <span className="italic text-[var(--ik-accent-2)]">before the details.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">
              Move the guest slider, choose a planning tier, and see an illustrative total based on a sample per-guest
              rate. It is planning math only — never a quotation.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <Link to="/events/consultation" className="ik-btn ik-btn-lg ik-btn-paper w-full sm:w-auto">
              Open the Estimator <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildDemoInquiryUrl('EVERAFTER EVENTS', 'Event & Wedding Planning')}
              target="_blank"
              rel="noopener noreferrer"
              className="ik-btn ik-btn-lg ik-btn-outline w-full !border-white/25 !text-[var(--ik-band-ink)] sm:w-auto"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" /> Request This Website
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

function EventsServices() {
  return (
    <div>
      <SubPageHeader
        eyebrow="The atelier · 4 sample services"
        title="Designed, planned and directed."
        lead="Full wedding direction, floral and spatial styling, vendor coordination and corporate galas — four fictional services at Everafter Events, each with sample inclusions for demonstration."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="space-y-12 md:space-y-16">
          {SERVICES.map((s, i) => (
            <article key={s.no} className="grid items-center gap-8 border-b border-[var(--ik-line)] pb-12 last:border-0 last:pb-0 lg:grid-cols-12 lg:gap-14 md:pb-16">
              <div className={`relative lg:col-span-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                  <img src={`${IMG}/${s.img}.jpg`} alt={`${s.name} — illustrative editorial event detail`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                </div>
                <span className="ik-display absolute -bottom-5 left-6 text-[5rem] leading-none text-[var(--ik-accent-text)] opacity-90 sm:text-[6rem]">
                  {s.no}
                </span>
              </div>
              <div className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="ik-eyebrow">Service {s.no} · {s.tagline}</p>
                <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] sm:text-[2.9rem]">{s.name}</h2>
                <p className="mt-4 text-[15px] leading-relaxed ik-muted">{s.desc}</p>
                <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  {s.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-3.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/events/consultation" className="ik-btn">Estimate Your Event <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <Link to="/events/contact" className="ik-btn ik-btn-outline">Book a Consultation</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <DemoNotice className="mt-10">
          All services, inclusions and descriptions are fictional sample content. Imagery is illustrative stock photography
          and does not depict a real Everafter Events celebration.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Packages                                                                  */
/* -------------------------------------------------------------------------- */

function EventsPackages() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Planning packages · 3 sample tiers"
        title="An invitation for every scale."
        lead="Three fictional planning packages — from an intimate 120-guest gathering to a three-day, 600-guest celebration. Every figure is sample PKR pricing for demonstration only."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <article
              key={p.name}
              className={`relative flex flex-col rounded-[var(--ik-radius)] border p-7 sm:p-8 ${
                p.featured
                  ? 'border-[var(--ik-accent)] bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                  : 'border-[var(--ik-line)] bg-[var(--ik-surface)]'
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 rounded-full border border-[var(--ik-accent-2)] bg-[var(--ik-band)] px-4 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--ik-band-ink)]">
                  Most chosen
                </span>
              )}
              <div className="flex items-center justify-between gap-3">
                <span className={`ik-display text-3xl tabular-nums ${p.featured ? 'opacity-80' : 'text-[var(--ik-accent-text)]'}`}>{p.no}</span>
                <span className={`ik-tag ${p.featured ? '!bg-white/15 !text-[var(--ik-accent-ink)]' : ''}`}>{p.audience.split(' · ')[0]}</span>
              </div>
              <h2 className="ik-display mt-5 text-[2.3rem] leading-none">{p.name}</h2>
              <p className={`mt-2 text-xs font-semibold uppercase tracking-[0.14em] ${p.featured ? 'opacity-75' : 'ik-muted'}`}>{p.audience}</p>
              <div className={`mt-6 border-y py-5 ${p.featured ? 'border-white/25' : 'border-[var(--ik-line)]'}`}>
                <p className={`text-[10px] font-bold uppercase tracking-[0.18em] ${p.featured ? 'opacity-75' : 'ik-muted'}`}>Sample investment from</p>
                <p className="ik-display mt-1.5 text-[2.4rem] leading-none tabular-nums">{formatPKR(p.base)}</p>
                <p className={`mt-1.5 text-[11px] ${p.featured ? 'opacity-70' : 'ik-muted'}`}>Demo figure · not a quotation</p>
              </div>
              <p className={`mt-4 text-sm leading-relaxed ${p.featured ? 'opacity-85' : 'ik-muted'}`}>{p.desc}</p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-sm">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-[var(--ik-accent-2)]' : 'text-[var(--ik-accent-text)]'}`} aria-hidden="true" />
                    {inc}
                  </li>
                ))}
              </ul>
              <div className="mt-7 space-y-2.5">
                <a
                  href={buildDemoInquiryUrl(`EVERAFTER EVENTS (${p.name} package, demo from ${formatPKR(p.base)})`, 'Event & Wedding Planning')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`ik-btn w-full ${p.featured ? 'ik-btn-paper' : ''}`}
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Discuss on WhatsApp
                </a>
                <Link to="/events/consultation" className={`ik-btn w-full ${p.featured ? 'ik-btn-outline !border-white/30 !text-[var(--ik-accent-ink)]' : 'ik-btn-outline'}`}>
                  Open Budget Estimator
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:grid-cols-3 sm:p-8">
          {[
            ['01', 'Every package is a starting point', 'Scope is tailored around guest count, venue and the number of events in the celebration.'],
            ['02', 'Numbers are clearly sample data', 'Prices in PKR are fictional demonstration figures and never a real quotation.'],
            ['03', 'Estimate before you enquire', 'The estimator gives a quick illustrative total using a simple per-guest rate.'],
          ].map(([n, t, d]) => (
            <div key={n}>
              <p className="ik-display text-2xl text-[var(--ik-accent-text)] tabular-nums">{n}</p>
              <h3 className="mt-2 font-bold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed ik-muted">{d}</p>
            </div>
          ))}
        </div>

        <DemoNotice className="mt-6">
          All packages, inclusions and prices are fictional sample content written for KH Digital Showroom. No real
          planning service is offered and no booking or payment is collected.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Portfolio                                                                 */
/* -------------------------------------------------------------------------- */

function PortfolioCard({ ev, featured = false }: { ev: PortfolioItem; featured?: boolean }) {
  return (
    <Link
      to={`/events/portfolio/${ev.slug}`}
      className={`group flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)] ${featured ? 'sm:col-span-2' : ''}`}
    >
      <div className="ik-zoom relative overflow-hidden">
        <img
          src={`${IMG}/${ev.img}.jpg`}
          alt={`${ev.name} — illustrative editorial event photography`}
          loading="lazy"
          className={`w-full object-cover ${featured ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
        />
        <span className="absolute left-4 top-4 rounded-full bg-[var(--ik-band)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-band-ink)] backdrop-blur">
          {ev.type}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">
          <Users className="h-3.5 w-3.5" aria-hidden="true" /> {ev.guests} guests (sample)
        </p>
        <h2 className={`ik-display mt-2 leading-[1.02] ${featured ? 'text-[2.2rem]' : 'text-[1.8rem]'}`}>{ev.name}</h2>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] ik-muted">{ev.venue} · {ev.season}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed ik-muted">{ev.lead}</p>
        <span className="mt-5 inline-flex items-center gap-2 border-t border-[var(--ik-line)] pt-4 text-[10px] font-bold uppercase tracking-[0.16em]">
          Read the story <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ik-accent-text)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function EventsPortfolio() {
  const [typeFilter, setTypeFilter] = useState<(typeof PORTFOLIO_TYPES)[number]>('All');
  const filtered = useMemo(
    () => PORTFOLIO.filter((ev) => typeFilter === 'All' || ev.type === typeFilter),
    [typeFilter]
  );

  return (
    <div>
      <SubPageHeader
        eyebrow={`Portfolio · showing ${filtered.length} of ${PORTFOLIO.length} sample events`}
        title="Stories we would love to tell."
        lead="Eight fictional celebrations across weddings, mehndis, receptions, engagements, corporate galas and private gatherings. Filter by occasion to browse the sample collection."
      >
        <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter portfolio by event type">
          {PORTFOLIO_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              aria-pressed={typeFilter === t}
              className={`ik-chip ${typeFilter === t ? 'ik-chip-active' : ''}`}
            >
              {t}
              <span className="opacity-60 tabular-nums">
                {t === 'All' ? PORTFOLIO.length : PORTFOLIO.filter((ev) => ev.type === t).length}
              </span>
            </button>
          ))}
        </div>
      </SubPageHeader>

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ev, i) => (
            <PortfolioCard key={ev.slug} ev={ev} featured={typeFilter === 'All' && i === 0} />
          ))}
        </div>
        <DemoNotice className="mt-8">
          Every event, guest count, venue and story shown here is fictional sample content for demonstration. Imagery is
          illustrative editorial stock photography and does not depict real Everafter Events celebrations.
        </DemoNotice>
      </section>
    </div>
  );
}

function EventDetail() {
  const { slug } = useParams();
  const ev = PORTFOLIO.find((x) => x.slug === slug);

  if (!ev) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Portfolio</p>
        <h1 className="ik-display mt-3 text-5xl">Event not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">That sample story is not part of this demo collection.</p>
        <Link to="/events/portfolio" className="ik-btn mt-7">All Portfolio Stories</Link>
      </div>
    );
  }

  const idx = PORTFOLIO.indexOf(ev);
  const next = PORTFOLIO[(idx + 1) % PORTFOLIO.length];
  const prev = PORTFOLIO[(idx - 1 + PORTFOLIO.length) % PORTFOLIO.length];

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/events" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/events/portfolio" className="hover:text-[var(--ik-ink)]">Portfolio</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{ev.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-10 md:py-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="ik-eyebrow justify-center">{ev.type} · {ev.guests} Guests (Sample)</p>
          <h1 className="ik-display mt-4 text-[3rem] leading-[0.98] sm:text-5xl lg:text-[4.2rem]">{ev.name}</h1>
          <p className="mt-5 text-lg leading-relaxed ik-muted sm:text-xl">{ev.lead}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-bold uppercase tracking-[0.16em] ik-muted">
            <span className="inline-flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[var(--ik-accent-text)]" aria-hidden="true" />{ev.venue}</span>
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-3.5 w-3.5 text-[var(--ik-accent-text)]" aria-hidden="true" />{ev.season}</span>
            <span className="inline-flex items-center gap-2"><Users className="h-3.5 w-3.5 text-[var(--ik-accent-text)]" aria-hidden="true" />{ev.guests} guests</span>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
          <img src={`${IMG}/${ev.img}.jpg`} alt={`${ev.name} — illustrative editorial event photography`} className="aspect-[16/9] max-h-[560px] w-full object-cover" />
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">The story</p>
            <h2 className="ik-display mt-3 text-3xl leading-tight sm:text-4xl">How the evening came together.</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed ik-muted">
              <p>
                <span className="ik-display float-left mr-2 text-5xl leading-[0.82] text-[var(--ik-accent-text)]">{ev.story[0].charAt(0)}</span>
                {ev.story[0].slice(1)}
              </p>
              <p>{ev.story[1]}</p>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-3">
              {ev.gallery.map((g, i) => (
                <div key={`${g}-${i}`} className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                  <img src={`${IMG}/${g}.jpg`} alt={`${ev.name} — illustrative detail ${i + 1}`} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] ik-muted">Illustrative editorial photography for demonstration only.</p>
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7">
                <p className="ik-eyebrow">At a glance</p>
                <dl className="mt-4 divide-y divide-[var(--ik-line)]">
                  {ev.details.map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                      <dt className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">{k}</dt>
                      <dd className="text-sm font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-[var(--ik-radius)] bg-[var(--ik-band)] p-6 text-[var(--ik-band-ink)]">
                <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Planning something similar?</p>
                <h2 className="ik-display mt-2 text-2xl leading-tight">Start with a sample estimate.</h2>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={buildDemoInquiryUrl(`EVERAFTER EVENTS (Portfolio inspiration: ${ev.name})`, 'Event & Wedding Planning')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ik-btn ik-btn-paper w-full"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" /> Discuss This Style
                  </a>
                  <Link to="/events/consultation" className="ik-btn ik-btn-outline w-full !border-white/25 !text-[var(--ik-band-ink)]">
                    Open Estimator
                  </Link>
                </div>
              </div>

              <Link to="/events/portfolio" className="ik-link">All 8 Portfolio Stories <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-4 border-t border-[var(--ik-line)] pt-8 sm:grid-cols-2">
          <Link to={`/events/portfolio/${prev.slug}`} className="group rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)]">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Previous story</p>
            <p className="ik-display mt-1 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{prev.name}</p>
          </Link>
          <Link to={`/events/portfolio/${next.slug}`} className="group rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 text-left transition-colors hover:border-[var(--ik-accent)] sm:text-right">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Next story</p>
            <p className="ik-display mt-1 text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{next.name}</p>
          </Link>
        </div>
        <DemoNotice className="mx-auto mt-8 max-w-5xl">
          This portfolio story is fictional sample content produced for KH Digital Showroom. Guests, venue, palette and
          details are illustrative and no real event took place.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Venues                                                                    */
/* -------------------------------------------------------------------------- */

function EventsVenues() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Venues · 4 fictional spaces"
        title="Four rooms, four kinds of evening."
        lead="Glass conservatory, open courtyard, heritage banquet hall and a skyline rooftop — four fictional venue concepts with sample capacities and moods. No real venue, address or availability is represented."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="space-y-8">
          {VENUES.map((v, i) => (
            <article
              key={v.name}
              className="grid overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:grid-cols-12"
            >
              <div className={`relative min-h-[240px] lg:col-span-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img src={`${IMG}/${v.img}.jpg`} alt={`${v.name} — illustrative venue photograph`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute left-5 top-5 rounded-full bg-[var(--ik-band)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-band-ink)] backdrop-blur">
                  Venue 0{i + 1}
                </span>
              </div>
              <div className={`flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-text)]">{v.best}</p>
                <h2 className="ik-display mt-2 text-[2.3rem] leading-[1.0] sm:text-[2.8rem]">{v.name}</h2>
                <p className="mt-3 text-[15px] leading-relaxed ik-muted">{v.note}</p>
                <dl className="mt-6 grid gap-4 border-t border-[var(--ik-line)] pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Capacity (sample)</dt>
                    <dd className="mt-1 text-sm font-semibold">{v.cap}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Setting</dt>
                    <dd className="mt-1 text-sm font-semibold">{v.area}</dd>
                  </div>
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/events/consultation" className="ik-btn ik-btn-sm">Estimate an Event Here</Link>
                  <Link to="/events/contact" className="ik-btn ik-btn-outline ik-btn-sm">Enquire (Demo)</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <DemoNotice className="mt-8">
          All four venues, capacities, locations and descriptions are fictional sample content for demonstration. Imagery
          is illustrative stock photography of event spaces and does not depict any real property.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Consultation — Estimator                                                  */
/* -------------------------------------------------------------------------- */

function EstimationCard({ guests, setGuests, tier, setTier }: {
  guests: number;
  setGuests: (n: number) => void;
  tier: EstimatorTier;
  setTier: (t: EstimatorTier) => void;
}) {
  const activeTier = ESTIMATOR_TIERS.find((t) => t.tier === tier) ?? ESTIMATOR_TIERS[1];
  const estimate = guests * activeTier.perGuest;
  const whatsapp = buildDemoInquiryUrl(
    `EVERAFTER EVENTS (${tier}, ${guests} guests, est. ${formatPKR(estimate)})`,
    'Event & Wedding Planning'
  );

  return (
    <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
      <p className="ik-eyebrow"><Sparkles className="h-3.5 w-3.5" aria-hidden="true" />Budget &amp; Guest-Count Estimator (Demo)</p>
      <h2 className="ik-display mt-3 text-[2.2rem] leading-[1.0] sm:text-4xl">
        Shape your <span className="italic text-[var(--ik-accent-text)]">first number.</span>
      </h2>
      <p className="mt-3 text-sm leading-relaxed ik-muted">
        Illustrative planning estimate only — not a formal quotation. Adjust the guest count and choose a tier to preview
        a sample total.
      </p>

      <div className="mt-7">
        <div className="flex items-end justify-between gap-4">
          <label htmlFor="ev-guests" className="ik-label !mb-0">Expected Guests</label>
          <output htmlFor="ev-guests" className="ik-display text-[2rem] leading-none text-[var(--ik-accent-text)] tabular-nums">
            {guests}
          </output>
        </div>
        <input
          id="ev-guests"
          type="range"
          min={50}
          max={700}
          step={10}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="mt-3 h-2 w-full cursor-pointer accent-[var(--ik-accent)]"
          aria-valuetext={`${guests} guests`}
        />
        <div className="mt-1.5 flex justify-between text-[10px] font-semibold uppercase tracking-[0.12em] ik-muted" aria-hidden="true">
          <span>50 guests</span><span>375</span><span>700 guests</span>
        </div>
      </div>

      <div className="mt-7">
        <span id="ev-tier-label" className="ik-label">Planning tier</span>
        <div className="grid gap-2 sm:grid-cols-3" role="group" aria-labelledby="ev-tier-label">
          {ESTIMATOR_TIERS.map((t) => {
            const active = tier === t.tier;
            return (
              <button
                key={t.tier}
                type="button"
                onClick={() => setTier(t.tier)}
                aria-pressed={active}
                className={`rounded-[var(--ik-radius)] border px-4 py-3 text-left transition-colors ${
                  active
                    ? 'border-[var(--ik-accent)] bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                    : 'border-[var(--ik-line)] hover:border-[var(--ik-accent)]'
                }`}
              >
                <span className="block text-sm font-bold">{t.tier}</span>
                <span className={`mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.1em] tabular-nums ${active ? 'opacity-80' : 'ik-muted'}`}>
                  {formatPKR(t.perGuest)} / guest
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[11px] leading-relaxed ik-muted">{activeTier.note} · sample per-guest rate for demonstration.</p>
      </div>

      <div className="mt-7 rounded-[var(--ik-radius)] bg-[var(--ik-band)] p-5 text-[var(--ik-band-ink)] sm:p-6" role="status" aria-live="polite">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-65">Illustrative Total</p>
            <p className="ik-display mt-1.5 text-[2.9rem] leading-none tabular-nums text-[var(--ik-accent-2)] sm:text-[3.4rem]">
              {formatPKR(estimate)}
            </p>
          </div>
          <p className="text-right text-[11px] leading-relaxed opacity-70">
            {guests} guests × {formatPKR(activeTier.perGuest)}<br />{tier} tier (sample)
          </p>
        </div>
        <p className="mt-3 border-t border-white/15 pt-3 text-[11px] leading-relaxed opacity-65">
          Planning math only: guests × sample per-guest rate. Excludes venue, taxes and real vendor costs.
        </p>
      </div>

      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="ik-btn ik-btn-lg mt-6 w-full"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" /> Discuss Estimate on WhatsApp
      </a>
      <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
        Demo estimator — nothing is sent, stored, reserved or quoted. Estimate is illustrative sample content only.
      </p>
    </div>
  );
}

function EventsConsultation() {
  // NOTE: preserved initial state & formula from the original demo estimator
  const [guests, setGuests] = useState(200);
  const [tier, setTier] = useState<EstimatorTier>('Signature');

  return (
    <div>
      <SubPageHeader
        eyebrow="Consultation · Budget & guest-count estimator (demo)"
        title="Let’s find your starting point."
        lead="A simple planning tool: choose an expected guest count and a planning tier to preview an illustrative total in PKR. Every number is sample data — not a formal quotation."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="ik-eyebrow">How to use it</p>
            <h2 className="ik-display mt-3 text-[2.3rem] leading-[1.0] sm:text-4xl">
              Three simple <span className="italic text-[var(--ik-accent-text)]">moves.</span>
            </h2>
            <ol className="mt-6 space-y-4">
              {[
                ['01', 'Slide the guest count', 'From an intimate 50-guest nikkah to a 700-guest wedding evening.'],
                ['02', 'Choose a planning tier', 'Intimate, Signature or Grand — each with a different sample per-guest rate.'],
                ['03', 'Read the illustrative total', 'Guests × per-guest rate appears instantly. Send it to WhatsApp only if you want to talk.'],
              ].map(([n, t, d]) => (
                <li key={n} className="flex gap-4 border-b border-[var(--ik-line)] pb-4 last:border-0 last:pb-0">
                  <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</span>
                  <div>
                    <h3 className="font-bold">{t}</h3>
                    <p className="mt-1 text-sm leading-relaxed ik-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-t-full rounded-b-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img src={`${IMG}/rings-roses.jpg`} alt="Illustrative rings and roses detail" loading="lazy" className="aspect-[3/4] w-full object-cover" />
              </div>
              <div className="flex flex-col gap-4 pt-10">
                <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                  <img src={`${IMG}/vow.jpg`} alt="Illustrative wedding vow moment" loading="lazy" className="aspect-square w-full object-cover" />
                </div>
                <div className="rounded-[var(--ik-radius)] bg-[var(--ik-band)] p-4 text-[var(--ik-band-ink)]">
                  <p className="ik-display text-3xl leading-none text-[var(--ik-accent-2)]">3</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] opacity-70">Sample tiers</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EstimationCard guests={guests} setGuests={setGuests} tier={tier} setTier={setTier} />

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {ESTIMATOR_TIERS.map((t) => (
                <div key={t.tier} className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-4">
                  <p className="ik-display text-xl leading-none">{t.tier}</p>
                  <p className="mt-1.5 text-sm font-bold tabular-nums text-[var(--ik-accent-text)]">{formatPKR(t.perGuest)} <span className="text-[10px] font-normal ik-muted">/ guest (sample)</span></p>
                  <p className="mt-1 text-[11px] leading-relaxed ik-muted">{t.note}</p>
                </div>
              ))}
            </div>

            <DemoNotice className="mt-4">
              Estimator formula (demo): expected guests × sample per-guest rate. It does not include venue hire, catering
              minimums, taxes or real vendor costs, and it is not a quotation.
            </DemoNotice>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function EventsAbout() {
  return (
    <div>
      <SubPageHeader
        eyebrow="About Everafter Events · Fictional atelier"
        title="We plan for the feeling, not just the schedule."
        lead="Everafter Events is a fictional event and wedding atelier created inside KH Digital Showroom — an exercise in making a planning website feel like a beautifully printed invitation."
      />

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={`${IMG}/decor.jpg`} alt="Illustrative wedding decor and florals" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="col-span-4 flex flex-col gap-4 pt-12">
              <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img src={`${IMG}/hands.jpg`} alt="Illustrative hands detail from a celebration" loading="lazy" className="aspect-[3/4] w-full object-cover" />
              </div>
              <div className="rounded-[var(--ik-radius)] bg-[var(--ik-band)] p-4 text-[var(--ik-band-ink)]">
                <p className="ik-display text-3xl leading-none text-[var(--ik-accent-2)]">08</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] opacity-70">Sample stories</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="ik-eyebrow">Our fictional philosophy</p>
          <h2 className="ik-display mt-3 text-[2.5rem] leading-[1.0] sm:text-4xl">
            Warm rooms, calm <span className="italic text-[var(--ik-accent-text)]">families,</span> long tables.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed ik-muted">
            Most wedding websites shout. We wanted this one to feel like opening an invitation: textured ivory, wine serif
            type, generous space and a clear sense of how the day will feel.
          </p>
          <ul className="mt-8 space-y-5">
            {[
              ['01', 'A palette like a love letter', 'Ivory backgrounds, deep wine accents and champagne details drawn from an invitation suite.'],
              ['02', 'Clarity around pricing', 'Every package and estimate is in PKR and plainly labelled as fictional sample data.'],
              ['03', 'Calm, not cluttered', 'One clear next step on every page: estimate, browse the portfolio, or start a conversation.'],
              ['04', 'Fictional from top to bottom', 'No real events, venues, suppliers or reviews are represented anywhere on this site.'],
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
            <Link to="/events/portfolio" className="ik-btn">Browse the Portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/events/consultation" className="ik-btn ik-btn-outline">Try the Estimator</Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">The process</p>
            <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] sm:text-4xl">
              Four chapters from <span className="italic text-[var(--ik-accent-text)]">hello</span> to the last dance.
            </h2>
          </div>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <li key={p.no} className="flex flex-col rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6">
                <span className="ik-display text-4xl leading-none text-[var(--ik-accent-text)] tabular-nums">{p.no}</span>
                <h3 className="ik-display mt-4 text-2xl leading-none">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed ik-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-8 text-center sm:grid-cols-3">
          {[
            ['08', 'Fictional events in the portfolio'],
            ['04', 'Sample venues with capacities'],
            ['03', 'Planning packages with demo pricing'],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="ik-display text-5xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] ik-muted">{l}</p>
            </div>
          ))}
        </div>
        <DemoNotice className="mt-10">
          Imagery across this site is illustrative editorial stock photography of celebrations, tables and venues. It does
          not depict a real Everafter Events celebration. All events, venues, services, packages and prices are fictional
          sample content created for KH Digital Showroom.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function EventsContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('Wedding (Nikkah / Barat / Walima)');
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
        eyebrow="Contact · Atelier desk (demo)"
        title="Tell us about the celebration."
        lead="Planning a wedding, mehndi or corporate evening — or curious how a website like this could be built for your business? Reach the KH Digital Showroom desk directly or prepare a demo note below."
      />

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="space-y-4 lg:col-span-5">
          <a href={BUSINESS_CONTACT.phoneHref} className="flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-bold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>
          <a href={BUSINESS_CONTACT.emailHref} className="flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>
          <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Atelier hours (demo)</p>
            <p className="mt-2 text-sm font-bold">Monday – Saturday · 11:00 AM – 7:00 PM PKT</p>
            <p className="mt-1 flex items-center gap-2 text-xs ik-muted"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />Fictional atelier · Karachi (no real address)</p>
            <div className="mt-5 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={`${IMG}/table.jpg`} alt="Illustrative styled celebration table" loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col justify-center rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10">
              <CheckCircle2 className="h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5">Demo enquiry prepared</p>
              <h2 className="ik-display mt-3 text-[2.5rem] leading-none sm:text-4xl">Thank you, {name.split(' ')[0]}.</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Nothing was sent or stored. Your sample enquiry about <strong className="text-[var(--ik-ink)]">{occasion}</strong> is
                ready if you would like to continue on WhatsApp about planning a real celebration website.
              </p>
              {message.trim() && (
                <p className="mt-4 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] p-4 text-sm ik-muted">“{message}”</p>
              )}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildDemoInquiryUrl(`EVERAFTER EVENTS (${occasion}: ${message.slice(0, 90)})`, 'Event & Wedding Planning')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ik-btn"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button type="button" onClick={() => { setSent(false); setName(''); setPhone(''); setMessage(''); }} className="ik-btn ik-btn-outline">
                  Write Another
                </button>
              </div>
              <p className="mt-5 text-[11px] leading-relaxed ik-muted">Demo only — no event is reserved, quoted or planned.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
              <p className="ik-eyebrow">Enquiry (demo)</p>
              <h2 className="ik-display mt-3 text-3xl leading-none sm:text-4xl">A few details to begin.</h2>
              {err && <p role="alert" className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">{err}</p>}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ev-name" className="ik-label">Your name *</label>
                  <input id="ev-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Zainab Ahmed" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="ev-phone" className="ik-label">Pakistani mobile *</label>
                  <input id="ev-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ev-occasion" className="ik-label">Occasion</label>
                  <select id="ev-occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)} className="ik-input">
                    {['Wedding (Nikkah / Barat / Walima)', 'Mehndi / Sangeet', 'Engagement', 'Reception', 'Corporate Gala / Launch', 'Private Gathering', 'Build a website like this'].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ev-msg" className="ik-label">Message (optional)</label>
                  <textarea id="ev-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Guest count, city, dates, mood or anything you have in mind..." className="ik-input resize-y" />
                </div>
              </div>
              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                <Send className="h-4 w-4" aria-hidden="true" /> Prepare Demo Enquiry
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demonstration only — no message is transmitted, stored or booked, and no real quotation is created.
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

export default function EventsIndustryRoute() {
  return (
    <IndustryShell brandId="events" brandName="EVERAFTER EVENTS" categoryName="Event & Wedding Planning">
      <EventsHeader />
      <main>
        <Routes>
          <Route index element={<EventsHome />} />
          <Route path="services" element={<EventsServices />} />
          <Route path="packages" element={<EventsPackages />} />
          <Route path="portfolio" element={<EventsPortfolio />} />
          <Route path="portfolio/:slug" element={<EventDetail />} />
          <Route path="venues" element={<EventsVenues />} />
          <Route path="consultation" element={<EventsConsultation />} />
          <Route path="about" element={<EventsAbout />} />
          <Route path="contact" element={<EventsContact />} />
        </Routes>
      </main>
      <EventsFooter />
    </IndustryShell>
  );
}
