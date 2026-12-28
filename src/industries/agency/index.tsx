import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  Code2,
  Compass,
  Mail,
  MapPin,
  MessageSquare,
  Palette,
  PenTool,
  Phone,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { SiteFooter, SiteHeader, Marquee, SubPageHeader, DemoNotice } from '../../shared/industry/IndustryKit';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const IMG = '/assets/industries/agency';

const SERVICES = [
  { slug: 'web-platforms', name: 'Web Platforms & Apps', desc: 'Fast TypeScript frontends structured for real business workflows.' },
  { slug: 'brand-systems', name: 'Brand Identity Systems', desc: 'Logo architecture, typography, and scalable design tokens.' },
  { slug: 'ecommerce', name: 'E-Commerce Storefronts', desc: 'Variant carts, catalog filtering, and mobile checkout UX.' },
  { slug: 'ui-ux', name: 'Product & UI/UX Design', desc: 'Wireframes, interactive prototypes, and accessibility audits.' },
  { slug: 'seo-perf', name: 'Technical SEO & Speed', desc: 'Core Web Vitals tuning, semantic HTML, and structured data.' },
  { slug: 'content-strategy', name: 'Digital Content Strategy', desc: 'Clear product messaging and editorial landing architecture.' },
  { slug: 'analytics', name: 'Measurement & QA', desc: 'Cross-device verification and conversion funnel tracking.' },
  { slug: 'maintenance', name: 'Ongoing Retainers', desc: 'Scheduled updates, performance checks, and feature sprints.' },
];

interface ServiceDetail {
  img: string;
  lead: string;
  timeline: string;
  deliverables: string[];
  steps: [string, string][];
  stack: string[];
  relatedCase: string;
}

const SERVICE_DETAIL: Record<string, ServiceDetail> = {
  'web-platforms': {
    img: 'laptop-bw',
    lead: 'A fast TypeScript frontend backed by a clean content model — built so your team can update pages without touching code.',
    timeline: '4 – 8 weeks (sample)',
    deliverables: [
      'Discovery workshop & workflow map',
      'Component library with design tokens',
      'Typed React / TypeScript build',
      'Headless CMS or API integration',
      'Analytics-ready event structure',
    ],
    steps: [
      ['Discover', 'We map the pages, flows and content your business actually needs — nothing decorative for its own sake.'],
      ['Build', 'Interfaces are assembled from reusable components so new pages stay consistent and fast.'],
      ['Launch', 'We hand over documentation, a content guide and a post-launch QA checklist.'],
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Headless CMS'],
    relatedCase: 'property-index',
  },
  'brand-systems': {
    img: 'sticky',
    lead: 'A complete identity system — not just a logo — with rules that keep every page, deck and social asset recognisably yours.',
    timeline: '2 – 4 weeks (sample)',
    deliverables: [
      'Logo architecture & responsive marks',
      'Typography, colour & spacing system',
      'Design tokens for web and product',
      'Brand guidelines document',
      'Launch & social templates',
    ],
    steps: [
      ['Position', 'A short workshop to agree on voice, audience and the feeling the brand should leave behind.'],
      ['Design', 'Marks, type and colour are explored in real layouts — never presented on a blank slide.'],
      ['Systemise', 'Everything becomes tokens and rules so the identity survives across every future touchpoint.'],
    ],
    stack: ['Figma', 'Design Tokens', 'Type Systems', 'Guidelines'],
    relatedCase: 'atelier-lookbook',
  },
  ecommerce: {
    img: 'dashboard',
    lead: 'Storefronts built around one clear path: browse, filter, add to bag, checkout — with product architecture that scales.',
    timeline: '5 – 10 weeks (sample)',
    deliverables: [
      'Catalogue, collection & search architecture',
      'Variant cart and clear order totals',
      'Mobile-first product & checkout pages',
      'Merchandising and promotion patterns',
      'Order inquiry / WhatsApp handoff flows',
    ],
    steps: [
      ['Architect', 'We structure collections, variants and filters around how customers actually shop.'],
      ['Build', 'Cart logic, pricing and state are implemented cleanly and verified on every device size.'],
      ['Merchandise', 'Launch support includes photography guidance, copy structure and promotion templates.'],
    ],
    stack: ['React', 'Variant Carts', 'Checkout UX', 'Headless Commerce'],
    relatedCase: 'retail-ledger',
  },
  'ui-ux': {
    img: 'desk',
    lead: 'Research-led product design: wireframes, interactive prototypes and accessibility checks before a single line of code.',
    timeline: '3 – 6 weeks (sample)',
    deliverables: [
      'Stakeholder interviews & journey map',
      'Information architecture & user flows',
      'Wireframes and clickable prototype',
      'Accessibility audit (WCAG-oriented)',
      'Developer handoff specifications',
    ],
    steps: [
      ['Understand', 'We watch how real tasks are done today, then sketch the shortest path to done.'],
      ['Prototype', 'Flows are made clickable early so feedback is about behaviour, not opinions.'],
      ['Validate', 'Accessibility, copy and edge cases are reviewed before handoff to engineering.'],
    ],
    stack: ['Figma', 'Prototyping', 'Accessibility', 'User Flows'],
    relatedCase: 'health-portal',
  },
  'seo-perf': {
    img: 'code',
    lead: 'A technically clean site that loads quickly and explains itself clearly to search engines — without keyword stuffing.',
    timeline: '2 – 4 weeks (sample)',
    deliverables: [
      'Core Web Vitals baseline & fixes',
      'Semantic HTML and heading structure',
      'Metadata, Open Graph & sitemap',
      'Structured data (LocalBusiness, Product, FAQ)',
      'Before / after performance report',
    ],
    steps: [
      ['Measure', 'We record a baseline for speed, accessibility and indexing before changing anything.'],
      ['Optimise', 'Fonts, images, scripts and layouts are tuned for real mid-range mobile devices.'],
      ['Verify', 'Rich results, sitemap and performance budgets are checked and documented at handover.'],
    ],
    stack: ['Core Web Vitals', 'Schema.org', 'Semantic HTML', 'Lighthouse'],
    relatedCase: 'resort-direct',
  },
  'content-strategy': {
    img: 'workshop',
    lead: 'Clear product messaging and editorial landing architecture, so every page knows what it is for and who it speaks to.',
    timeline: '2 – 4 weeks (sample)',
    deliverables: [
      'Messaging framework & value pillars',
      'Landing page architecture & sitemap',
      'Tone-of-voice guide with examples',
      'Conversion-focused page copy',
      'Editorial calendar template',
    ],
    steps: [
      ['Clarify', 'We separate what you do from why anyone should care — and write it down in plain language.'],
      ['Structure', 'Every page gets one job, one audience and one next step before writing begins.'],
      ['Write', 'Copy is drafted in the layout, at the right length for mobile reading and scanning.'],
    ],
    stack: ['Messaging', 'UX Writing', 'Sitemaps', 'Editorial'],
    relatedCase: 'property-index',
  },
  analytics: {
    img: 'glass',
    lead: 'Cross-device verification and conversion funnel tracking, so you know what works and what quietly breaks.',
    timeline: '1 – 3 weeks (sample)',
    deliverables: [
      'Event & funnel measurement plan',
      'Cross-device QA matrix & bug log',
      'Conversion tracking map (demo)',
      'Lead / inquiry attribution review',
      'Monthly insights report template',
    ],
    steps: [
      ['Define', 'We choose the few numbers that matter — inquiries, add-to-bag, completed bookings.'],
      ['Instrument', 'Events are named consistently and tested across desktop, tablet and mobile.'],
      ['Review', 'Straightforward reports highlight where visitors pause, leave or convert.'],
    ],
    stack: ['Event Tracking', 'QA Matrix', 'Funnels', 'Dashboards'],
    relatedCase: 'motors-config',
  },
  maintenance: {
    img: 'office',
    lead: 'A dependable monthly retainer for updates, performance checks and small feature sprints — no ticket black holes.',
    timeline: 'Monthly · sample retainer',
    deliverables: [
      'Scheduled content & image updates',
      'Dependency & security checks',
      'Monthly performance review',
      'Prioritised feature sprint planning',
      'Priority support window (demo)',
    ],
    steps: [
      ['Plan', 'Each month starts with a short list: what needs updating and what would move the business forward.'],
      ['Ship', 'Small improvements are released in tidy batches, tested before and after deployment.'],
      ['Report', 'You get a plain-language summary of what changed and what it means for performance.'],
    ],
    stack: ['Support Plans', 'Feature Sprints', 'Performance Checks', 'Content Updates'],
    relatedCase: 'retail-ledger',
  },
};

const SERVICE_IMAGES_FALLBACK = 'hero';

interface CaseStudy {
  slug: string;
  name: string;
  metric: string;
  sector: string;
  img: string;
  summary: string;
  challenge: string;
  approach: string;
  built: string[];
  results: [string, string][];
}

const CASES: CaseStudy[] = [
  {
    slug: 'retail-ledger',
    name: 'Meridian Retail Redesign',
    metric: 'Demo: -38% bounce rate',
    sector: 'E-Commerce',
    img: 'dashboard',
    summary: 'A catalogue and checkout rebuild for a fictional online retailer — one clear path from browse to bag.',
    challenge:
      'The sample retailer had outgrown a patchwork store: mobile pages loaded slowly, filters were buried, and shoppers dropped out before reaching the cart.',
    approach:
      'We rebuilt the storefront around a single shopping path, with collection filtering up front, variants handled inline and a two-step checkout summary that keeps totals visible.',
    built: [
      'Filterable collection architecture with clear counts',
      'Variant-aware cart with persistent bag state',
      'Mobile-first product and category pages',
      'Streamlined checkout with plain-language demo notices',
    ],
    results: [
      ['-38%', 'Demo bounce rate'],
      ['2.4x', 'Demo mobile add-to-bag'],
      ['1.2s', 'Demo LCP target'],
    ],
  },
  {
    slug: 'health-portal',
    name: 'Careline Booking UX',
    metric: 'Demo: 2.1x mobile completions',
    sector: 'Healthcare',
    img: 'laptop',
    summary: 'A calmer appointment flow for a fictional clinic network, designed for first-time patients on a phone.',
    challenge:
      'Booking a fictional appointment meant long forms and unclear next steps, so many mobile visitors left before choosing a time.',
    approach:
      'The flow was shortened to choosing a department or doctor, picking a slot and confirming with simple validation — with demo notices and contact handoff built in.',
    built: [
      'Department and doctor directories with filters',
      'Four-step appointment request with date & slot selection',
      'Mobile-first validation and accessible error messages',
      'Clear demo-only confirmation summary',
    ],
    results: [
      ['2.1x', 'Demo mobile completions'],
      ['-46%', 'Demo form drop-off'],
      ['04', 'Demo steps to book'],
    ],
  },
  {
    slug: 'property-index',
    name: 'Stonebridge Listings',
    metric: 'Demo: 18 filterable attributes',
    sector: 'Real Estate',
    img: 'glass',
    summary: 'A structured property index for a fictional real-estate brand, built for comparing homes side by side.',
    challenge:
      'Property seekers were given photo galleries but little structured detail, making it hard to compare areas, sizes and payment plans.',
    approach:
      'Every listing was rebuilt as a consistent record with a specification sheet, mode and city filters, saved properties and a compare tray for up to three homes.',
    built: [
      'Filterable listing index with URL-driven state',
      'Side-by-side compare tray with spec table',
      'Detailed property pages with advisor cards',
      'Validated seller valuation flow (demo)',
    ],
    results: [
      ['18', 'Demo filterable attributes'],
      ['03', 'Homes in compare tray'],
      ['1.6x', 'Demo listing-page depth'],
    ],
  },
  {
    slug: 'resort-direct',
    name: 'Canopy Resort Direct',
    metric: 'Demo: streamlined 3-step booking',
    sector: 'Hospitality',
    img: 'office',
    summary: 'A direct-booking preview for a fictional garden resort, built around dates, suites and clear sample rates.',
    challenge:
      'The fictional resort wanted guests to picture a stay before committing — with rates, rooms and experiences readable at a glance.',
    approach:
      'We designed a calm, editorial site with a suite collection, dining and experience guides, plus a date-range reservation preview showing nightly rate and estimated total.',
    built: [
      'Suite collection with room-level detail pages',
      'Date-range reservation preview with live estimate',
      'Dining and experience editorial pages',
      'WhatsApp-ready demo stay summary',
    ],
    results: [
      ['03', 'Demo steps to preview a stay'],
      ['06', 'Sample suites & villas'],
      ['04.5', 'Demo guest rating'],
    ],
  },
  {
    slug: 'atelier-lookbook',
    name: 'Noir Capsule Store',
    metric: 'Demo: interactive lookbook UI',
    sector: 'Fashion',
    img: 'sticky',
    summary: 'An editorial lookbook and small storefront for a fictional fashion capsule, built around story and outfit context.',
    challenge:
      'A lookbook alone does not sell, and a bare product grid loses the mood. The fictional label needed both in one place.',
    approach:
      'We paired full-bleed editorial imagery with shoppable outfit notes and a compact bag, so visitors can move from inspiration to item in a single scroll.',
    built: [
      'Editorial lookbook with outfit breakdowns',
      'Product pages with fabric & fit details',
      'Bag drawer with size and quantity controls',
      'Launch-page templates for future capsules',
    ],
    results: [
      ['+54%', 'Demo average session time'],
      ['03', 'Looks in the sample capsule'],
      ['1.4x', 'Demo returns to bag'],
    ],
  },
  {
    slug: 'motors-config',
    name: 'DriveLine Inventory',
    metric: 'Demo: side-by-side comparison',
    sector: 'Automotive',
    img: 'code',
    summary: 'A spec-first inventory for a fictional car dealership, with filters, compare and an illustrative instalment estimator.',
    challenge:
      'Car buyers compare — but a list of photos hides the numbers that matter: fuel, transmission, economy and monthly cost.',
    approach:
      'We made every vehicle record a clear spec sheet, added a two-car compare tray and built a transparent 0% demo instalment estimator with visible math.',
    built: [
      'Fuel and marque filters with live counts',
      'Two-vehicle compare table',
      'Vehicle detail pages with complete demo specifications',
      'Instalment estimator with down-payment slider and tenure options',
    ],
    results: [
      ['18', 'Sample vehicle records'],
      ['02', 'Cars side by side'],
      ['1.8x', 'Demo inventory engagement'],
    ],
  },
];

const CASE_IMAGES = CASES.map((c) => c.img);

const PROCESS = [
  { no: '01', title: 'Discover', text: 'A short, focused conversation about the business, the customers and what success looks like in numbers.' },
  { no: '02', title: 'Architect', text: 'Sitemap, page jobs and content structure agreed before any pixels — so design has something solid to stand on.' },
  { no: '03', title: 'Build in sprints', text: 'Design and frontend advance together in weekly slices you can click, review and react to.' },
  { no: '04', title: 'Launch & measure', text: 'We ship, verify every device, and set up the few measurements that tell you whether it is working.' },
];

const PRINCIPLES = [
  { no: '01', title: 'Clarity over decoration', text: 'Every section answers a question a visitor actually has. If it only decorates, it gets cut.' },
  { no: '02', title: 'Performance is a feature', text: 'Fast pages, considered fonts and optimised images are part of the design, not an afterthought.' },
  { no: '03', title: 'Honest labels', text: 'Demo numbers stay labelled as demo numbers. Trust is built by being plain about what is sample data.' },
  { no: '04', title: 'Built to be handed over', text: 'Design tokens, clean components and short documentation so your team can keep the site alive.' },
];

const TEAM = [
  { slug: 'ayesha-raza', name: 'Ayesha Raza', initials: 'AR', role: 'Founder & Strategy Director', focus: 'Discovery, positioning & scope', bio: 'Leads the brief-to-scope conversation, turning business goals into a clear sitemap and measurable page jobs.', tags: ['Strategy', 'Discovery', 'Messaging'] },
  { slug: 'hamza-siddiqui', name: 'Hamza Siddiqui', initials: 'HS', role: 'Design Director', focus: 'Interface systems & brand craft', bio: 'Owns the visual language of every build: typography, spacing, colour systems and component behaviour.', tags: ['UI Design', 'Design Tokens', 'Brand'] },
  { slug: 'zainab-qureshi', name: 'Zainab Qureshi', initials: 'ZQ', role: 'Lead Frontend Engineer', focus: 'Typed React builds & accessibility', bio: 'Translates systems into fast, accessible frontends with sensible component boundaries and performance budgets.', tags: ['React', 'TypeScript', 'A11y'] },
  { slug: 'bilal-ahmed', name: 'Bilal Ahmed', initials: 'BA', role: 'E-Commerce Lead', focus: 'Carts, catalogues & checkout flows', bio: 'Designs and builds storefront logic — collections, variants, bag state and checkout summaries that stay clear.', tags: ['E-Commerce', 'Carts', 'Merchandising'] },
  { slug: 'mahnoor-fatima', name: 'Mahnoor Fatima', initials: 'MF', role: 'Content Strategist', focus: 'Messaging & landing architecture', bio: 'Writes the words that carry the interface: page structure, value propositions and microcopy.', tags: ['UX Writing', 'Content', 'Landing Pages'] },
  { slug: 'usman-tariq', name: 'Usman Tariq', initials: 'UT', role: 'Analytics & QA Lead', focus: 'Measurement plans & cross-device QA', bio: 'Checks every flow on real devices, defines meaningful events and reports on what actually moved.', tags: ['QA', 'Analytics', 'Funnels'] },
];

const CAPABILITY_SHORT = ['Web Platforms', 'Brand Systems', 'E-Commerce', 'UI/UX Design', 'Technical SEO', 'Content Strategy', 'Measurement & QA', 'Retainers'];

const BUDGETS = ['PKR 75,000 - 150,000', 'PKR 150,000 - 350,000', 'PKR 350,000 - 750,000', 'PKR 750,000+'];
const PROJECT_TYPES = ['Business Website', 'E-Commerce Store', 'Booking Portal', 'Custom Web App'];

const NAV = [
  { label: 'Services', to: '/agency/services' },
  { label: 'Work', to: '/agency/portfolio' },
  { label: 'Team', to: '/agency/team' },
  { label: 'About', to: '/agency/about' },
  { label: 'Contact', to: '/agency/contact' },
];

function AgencyHeader() {
  return (
    <SiteHeader
      brandName="Nexora Digital"
      categoryName="Digital Agency & Corporate Business"
      mark="agency"
      homePath="/agency"
      nav={NAV}
      announcement="Independent Digital Studio (Demo) · 8 Capabilities · 6 Sample Case Studies · 3-Step Project Brief · All Figures Illustrative"
      cta={{ label: 'Start Brief', to: '/agency/start-project' }}
      wordmarkClass="!normal-case !tracking-[-0.02em] text-[20px] sm:text-[23px]"
    />
  );
}

function AgencyFooter() {
  return (
    <SiteFooter
      brandName="Nexora Digital"
      categoryName="Digital Agency & Corporate Business"
      mark="agency"
      tagline="A fictional digital agency concept built around structured systems, crisp solid surfaces and honest demo numbers — imagined for KH Digital Showroom."
      nav={[
        { label: 'Home', to: '/agency' },
        { label: 'Services (8)', to: '/agency/services' },
        { label: 'Case Studies (6)', to: '/agency/portfolio' },
        { label: 'Team (6)', to: '/agency/team' },
      ]}
      secondaryNav={[
        { label: 'About', to: '/agency/about' },
        { label: 'Start a Project Brief', to: '/agency/start-project' },
        { label: 'Contact', to: '/agency/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Nexora Digital is a fictional agency demonstration inside KH Digital Showroom. Services, case studies, people, metrics and budgets are sample content only. No real client engagement, result, project or contract is represented."
    />
  );
}

function ServiceIcon({ slug, className = 'h-5 w-5' }: { slug: string; className?: string }) {
  switch (slug) {
    case 'web-platforms': return <Code2 className={className} aria-hidden="true" />;
    case 'brand-systems': return <Palette className={className} aria-hidden="true" />;
    case 'ecommerce': return <ShoppingBag className={className} aria-hidden="true" />;
    case 'ui-ux': return <PenTool className={className} aria-hidden="true" />;
    case 'seo-perf': return <Search className={className} aria-hidden="true" />;
    case 'content-strategy': return <Compass className={className} aria-hidden="true" />;
    case 'analytics': return <BarChart3 className={className} aria-hidden="true" />;
    default: return <Wrench className={className} aria-hidden="true" />;
  }
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function AgencyHome() {
  const featuredCase = CASES[0];
  const otherCases = CASES.slice(1);

  return (
    <div>
      {/* Hero — Swiss grid */}
      <section className="relative overflow-hidden border-b border-[var(--ik-line)]">
        <div className="ik-grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--ik-bg)] to-[var(--ik-bg)]" aria-hidden="true" />
        <div className="ik-wrap relative grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="ik-rise lg:col-span-7">
            <p className="ik-eyebrow">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--ik-accent)]" aria-hidden="true" />
              Independent Digital Studio · Demo Experience
            </p>
            <h1 className="ik-display mt-5 text-[3.1rem] leading-[0.94] tracking-[-0.04em] sm:text-[4.5rem] lg:text-[5.4rem]">
              Digital systems built to <span className="text-[var(--ik-accent-text)]">perform.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed ik-muted sm:text-base">
              Eight capabilities, six sample case studies and a multi-step project brief builder. Zero gradients, crisp
              solid surfaces and numbers that are always labelled as demonstrations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/agency/start-project" className="ik-btn ik-btn-lg">
                Launch Project Brief <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/agency/portfolio" className="ik-btn ik-btn-lg ik-btn-outline">
                View Case Studies
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              {['React', 'TypeScript', 'Tailwind CSS', 'Headless CMS'].map((t) => (
                <span key={t} className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em]">
                  {t}
                </span>
              ))}
            </div>

            <dl className="mt-10 grid max-w-xl grid-cols-3 border-t border-[var(--ik-line)] pt-6">
              {[
                ['08', 'Capabilities'],
                ['06', 'Sample case studies'],
                ['03', 'Steps to a brief'],
              ].map(([n, l]) => (
                <div key={l} className="pr-3">
                  <dt className="ik-display text-[2.4rem] leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</dt>
                  <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="ik-rise ik-rise-2 lg:col-span-5">
            <div className="relative">
              <div className="pointer-events-none absolute -right-3 -top-3 h-24 w-24 rounded-tr-[var(--ik-radius)] border-r-4 border-t-4 border-[var(--ik-accent)]" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--ik-line)] px-5 py-3.5">
                  <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
                    <span className="inline-flex h-2 w-2 rounded-full bg-[var(--ik-accent)] ik-pulse" aria-hidden="true" />
                    NX—01 / Studio build
                  </span>
                  <span className="rounded-[max(2px,calc(var(--ik-radius)-6px))] bg-[var(--ik-band)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ik-band-ink)]">
                    Demo only
                  </span>
                </div>
                <div className="relative overflow-hidden">
                  <img
                    src={`${IMG}/hero.jpg`}
                    alt="Nexora Digital illustrative contemporary design studio workspace"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-[var(--ik-radius)] bg-[var(--ik-accent)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-ink)]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Structured, not decorated
                  </div>
                </div>
                <div className="grid grid-cols-3 divide-x divide-[var(--ik-line)] border-t border-[var(--ik-line)]">
                  {[
                    ['From', 'PKR 75k'],
                    ['Typical build', '4–8 weeks'],
                    ['Brief', '3 steps'],
                  ].map(([k, v]) => (
                    <div key={k} className="p-4">
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] ik-muted">{k}</p>
                      <p className="mt-1 text-sm font-bold tabular-nums">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.14em] ik-muted">Sample figures for demonstration only.</p>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={CAPABILITY_SHORT} />

      {/* Services grid */}
      <section className="ik-section">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">Capabilities · 8 disciplines</p>
              <h2 className="ik-display mt-3 max-w-2xl text-[2.5rem] leading-[1.0] tracking-[-0.03em] sm:text-5xl">
                Everything a serious web presence <span className="text-[var(--ik-accent-text)]">asks for.</span>
              </h2>
            </div>
            <Link to="/agency/services" className="ik-btn ik-btn-outline shrink-0">
              All Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => {
              const featured = i === 0;
              return (
                <Link
                  key={s.slug}
                  to={`/agency/services/${s.slug}`}
                  className={`group flex min-h-[250px] flex-col rounded-[var(--ik-radius)] border p-6 transition-colors ${
                    featured
                      ? 'border-[var(--ik-accent)] bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                      : 'border-[var(--ik-line)] bg-[var(--ik-surface)] hover:border-[var(--ik-accent)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-[var(--ik-radius)] ${featured ? 'bg-white/15' : 'bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]'}`}>
                      <ServiceIcon slug={s.slug} />
                    </span>
                    <span className={`text-[11px] font-bold uppercase tracking-[0.16em] tabular-nums ${featured ? 'opacity-70' : 'ik-muted'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="ik-display mt-6 text-[1.45rem] leading-[1.1] tracking-[-0.02em]">{s.name}</h3>
                  <p className={`mt-2 flex-1 text-sm leading-relaxed ${featured ? 'opacity-80' : 'ik-muted'}`}>{s.desc}</p>
                  <span className={`mt-5 inline-flex items-center gap-2 border-t pt-4 text-[10px] font-bold uppercase tracking-[0.16em] ${featured ? 'border-white/25' : 'border-[var(--ik-line)]'}`}>
                    Capability detail
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected work on ink band */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Selected work · 6 sample case studies</p>
              <h2 className="ik-display mt-3 max-w-2xl text-[2.5rem] leading-[1.0] tracking-[-0.03em] sm:text-5xl">
                Built, launched, <span className="text-[var(--ik-accent-2)]">measured.</span>
              </h2>
            </div>
            <Link to="/agency/portfolio" className="ik-btn ik-btn-paper shrink-0">
              All Case Studies <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <Link
              to={`/agency/case-studies/${featuredCase.slug}`}
              className="group flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-white/12 bg-white/[0.04] transition-colors hover:border-[var(--ik-accent-2)] lg:col-span-7"
            >
              <div className="relative overflow-hidden">
                <img src={`${IMG}/${featuredCase.img}.jpg`} alt={`${featuredCase.name} — illustrative case study visual`} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute left-4 top-4 rounded-full bg-[var(--ik-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-ink)]">
                  {featuredCase.sector}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="ik-display text-[2.2rem] leading-[1.02] tracking-[-0.025em]">{featuredCase.name}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65">{featuredCase.summary}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5">
                  <span className="text-sm font-bold text-[var(--ik-accent-2)]">{featuredCase.metric}</span>
                  <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em]">
                    Read case study <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>

            <div className="flex flex-col divide-y divide-white/12 rounded-[var(--ik-radius)] border border-white/12 bg-white/[0.04] lg:col-span-5">
              {otherCases.map((c) => (
                <Link key={c.slug} to={`/agency/case-studies/${c.slug}`} className="group flex flex-1 items-center gap-4 p-5 transition-colors hover:bg-white/[0.05]">
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-[max(2px,calc(var(--ik-radius)-6px))]">
                    <img src={`${IMG}/${c.img}.jpg`} alt={`${c.name} — illustrative case study visual`} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-2)]">{c.sector}</p>
                    <h3 className="ik-display mt-1 text-lg leading-tight tracking-[-0.015em] group-hover:text-[var(--ik-accent-2)]">{c.name}</h3>
                    <p className="mt-1 truncate text-[11px] text-white/60">{c.metric}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ik-accent-2)]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <p className="mt-5 text-[11px] leading-relaxed text-white/45">
            Every case study, client name and metric on this page is fictional demonstration content. No real results are claimed.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="ik-section">
        <div className="ik-wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="ik-eyebrow">How we work</p>
              <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.03em] sm:text-4xl">
                A calm, four-step <span className="text-[var(--ik-accent-text)]">engagement.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed ik-muted">
                No black boxes and no endless discovery. Each phase ends with something you can read, click or measure.
              </p>
              <Link to="/agency/start-project" className="ik-btn mt-7">
                Start Your Brief <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {PROCESS.map((p) => (
                <li key={p.no} className="flex flex-col rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 items-center rounded-full bg-[var(--ik-surface-2)] px-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-text)] tabular-nums">
                      Step {p.no}
                    </span>
                    <span className="h-px w-12 bg-[var(--ik-accent)]" aria-hidden="true" />
                  </div>
                  <h3 className="ik-display mt-5 text-2xl leading-none tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed ik-muted">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Studio preview / principles */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img src={`${IMG}/collab.jpg`} alt="Illustrative team collaborating in a studio" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              </div>
              <div className="col-span-4 flex flex-col gap-4 pt-12">
                <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                  <img src={`${IMG}/desk.jpg`} alt="Illustrative design desk workspace" loading="lazy" className="aspect-[3/4] w-full object-cover" />
                </div>
                <div className="rounded-[var(--ik-radius)] bg-[var(--ik-accent)] p-4 text-[var(--ik-accent-ink)]">
                  <p className="ik-display text-3xl leading-none tabular-nums">06</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">Sample specialists</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="ik-eyebrow">The studio standard</p>
            <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.03em] sm:text-[2.9rem]">
              Four rules we <span className="text-[var(--ik-accent-text)]">don&rsquo;t bend.</span>
            </h2>
            <ul className="mt-8 space-y-5">
              {PRINCIPLES.map((p) => (
                <li key={p.no} className="flex gap-5 border-b border-[var(--ik-line)] pb-5 last:border-0 last:pb-0">
                  <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{p.no}</span>
                  <div>
                    <h3 className="font-bold">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed ik-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/agency/about" className="ik-btn ik-btn-outline">About Nexora</Link>
              <Link to="/agency/team" className="ik-btn ik-btn-outline">Meet the Team</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cobalt CTA */}
      <section className="bg-[var(--ik-accent)] py-16 text-[var(--ik-accent-ink)] md:py-20">
        <div className="ik-wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-75">Project brief builder · Demo</p>
            <h2 className="ik-display mt-3 text-[2.7rem] leading-[0.98] tracking-[-0.035em] sm:text-5xl">
              Have a brief in mind? <span className="opacity-80">Three steps and it&rsquo;s ready.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed opacity-80">
              Choose what you are building, pick a sample budget range and add your number. Nothing is sent until you
              decide to continue on WhatsApp.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <Link to="/agency/start-project" className="ik-btn ik-btn-lg ik-btn-paper w-full sm:w-auto">
              Start Project Brief <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/agency/contact" className="ik-btn ik-btn-lg w-full !border-current !text-current sm:w-auto">
              Contact the Studio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

function AgencyServices() {
  return (
    <div>
      <SubPageHeader
        eyebrow={`Services · ${SERVICES.length} capabilities`}
        title="Eight ways we build & sharpen digital products."
        lead="From TypeScript web platforms and brand systems to e-commerce, technical SEO and monthly retainers. Every capability below is a fictional demonstration offering with sample deliverables and timelines."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Link
              key={s.slug}
              to={`/agency/services/${s.slug}`}
              className="group flex min-h-[260px] flex-col rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 transition-colors hover:border-[var(--ik-accent)]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]">
                  <ServiceIcon slug={s.slug} />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] tabular-nums ik-muted">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h2 className="ik-display mt-6 text-[1.45rem] leading-[1.1] tracking-[-0.02em] group-hover:text-[var(--ik-accent-text)]">{s.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed ik-muted">{s.desc}</p>
              <span className="mt-5 inline-flex items-center gap-2 border-t border-[var(--ik-line)] pt-4 text-[10px] font-bold uppercase tracking-[0.16em]">
                View capability <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ik-accent-text)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="ik-eyebrow">Not sure where to start?</p>
            <h2 className="ik-display mt-2 text-2xl leading-tight tracking-[-0.02em] sm:text-3xl">The brief builder narrows it down in three steps.</h2>
          </div>
          <Link to="/agency/start-project" className="ik-btn ik-btn-lg shrink-0">
            Start a Brief <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <DemoNotice className="mt-6">
          All services, deliverables, timelines and technology labels are fictional sample content for demonstration.
          Imagery is illustrative stock photography.
        </DemoNotice>
      </section>
    </div>
  );
}

function AgencyServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  const detail = slug ? SERVICE_DETAIL[slug] : undefined;

  if (!service || !detail) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Capabilities</p>
        <h1 className="ik-display mt-3 text-5xl tracking-[-0.03em]">Service not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">That capability is not part of this demo studio.</p>
        <Link to="/agency/services" className="ik-btn mt-7">All Services</Link>
      </div>
    );
  }

  const idx = SERVICES.indexOf(service);
  const related = CASES.find((c) => c.slug === detail.relatedCase) ?? CASES[0];
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const img = detail.img || SERVICE_IMAGES_FALLBACK;

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-bold uppercase tracking-[0.14em] ik-muted">
          <Link to="/agency" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/agency/services" className="hover:text-[var(--ik-ink)]">Services</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{service.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-10 md:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">Capability {String(idx + 1).padStart(2, '0')} · Demo service</p>
            <h1 className="ik-display mt-4 text-[2.9rem] leading-[0.98] tracking-[-0.035em] sm:text-5xl lg:text-[3.8rem]">{service.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed ik-muted">{detail.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/agency/start-project" className="ik-btn ik-btn-lg">
                Start a Project Brief <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/agency/portfolio" className="ik-btn ik-btn-lg ik-btn-outline">See Related Work</Link>
            </div>

            <div className="mt-9 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={`${IMG}/${img}.jpg`} alt={`${service.name} — illustrative studio process photograph`} className="aspect-[16/9] w-full object-cover" />
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="ik-eyebrow">What you get</p>
                <h2 className="ik-display mt-2 text-2xl leading-tight tracking-[-0.02em] sm:text-3xl">Deliverables</h2>
                <ul className="mt-5 space-y-2.5">
                  {detail.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-3.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="ik-eyebrow">How it runs</p>
                <h2 className="ik-display mt-2 text-2xl leading-tight tracking-[-0.02em] sm:text-3xl">Three phases</h2>
                <ol className="mt-5 space-y-4">
                  {detail.steps.map(([t, d], i) => (
                    <li key={t} className="flex gap-4 border-b border-[var(--ik-line)] pb-4 last:border-0 last:pb-0">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ik-accent)] text-[11px] font-bold text-[var(--ik-accent-ink)] tabular-nums">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-bold">{t}</h3>
                        <p className="mt-1 text-sm leading-relaxed ik-muted">{d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7">
                <p className="ik-eyebrow">At a glance</p>
                <dl className="mt-4 space-y-4 text-sm">
                  <div className="flex items-center justify-between gap-4 border-b border-[var(--ik-line)] pb-4">
                    <dt className="ik-muted">Typical timeline (sample)</dt>
                    <dd className="text-right font-bold">{detail.timeline}</dd>
                  </div>
                  <div className="border-b border-[var(--ik-line)] pb-4">
                    <dt className="ik-muted">Typical stack</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {detail.stack.map((st) => (
                        <span key={st} className="ik-tag">{st}</span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="ik-muted">Best paired with</dt>
                    <dd className="mt-3 space-y-2">
                      {otherServices.map((o) => (
                        <Link key={o.slug} to={`/agency/services/${o.slug}`} className="group flex items-center justify-between gap-3 rounded-[var(--ik-radius)] border border-[var(--ik-line)] px-3.5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--ik-accent)]">
                          {o.name}
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      ))}
                    </dd>
                  </div>
                </dl>
                <Link to="/agency/start-project" className="ik-btn mt-6 w-full">
                  Get a Demo Scope <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <Link
                to={`/agency/case-studies/${related.slug}`}
                className="group block overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
              >
                <div className="ik-zoom overflow-hidden">
                  <img src={`${IMG}/${related.img}.jpg`} alt={`${related.name} — illustrative case study`} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-accent-text)]">Related demo case study · {related.sector}</p>
                  <h3 className="ik-display mt-1.5 text-xl leading-tight tracking-[-0.02em] group-hover:text-[var(--ik-accent-text)]">{related.name}</h3>
                  <p className="mt-1.5 text-xs font-semibold ik-muted">{related.metric}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em]">
                    Read case study <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>

              <Link to="/agency/services" className="ik-link">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back to all 8 capabilities
              </Link>
            </div>
          </aside>
        </div>

        <DemoNotice className="mt-10">
          Service descriptions, deliverables, timelines, stack labels and related work are fictional sample content. No real
          agency service, project or result is represented.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Portfolio                                                                 */
/* -------------------------------------------------------------------------- */

function AgencyPortfolio() {
  return (
    <div>
      <SubPageHeader
        eyebrow={`Portfolio · ${CASES.length} sample case studies`}
        title="Work that ships and measures."
        lead="Six fictional case studies across retail, healthcare, real estate, hospitality, fashion and automotive. Every client, build and metric below is demonstration content, clearly labelled as sample data."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CASES.map((c) => (
            <Link
              key={c.slug}
              to={`/agency/case-studies/${c.slug}`}
              className="group flex flex-col overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]"
            >
              <div className="ik-zoom relative overflow-hidden">
                <img src={`${IMG}/${c.img}.jpg`} alt={`${c.name} — illustrative case study visual`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-[var(--ik-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-ink)]">
                  {c.sector}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="ik-display text-[1.7rem] leading-[1.05] tracking-[-0.025em] group-hover:text-[var(--ik-accent-text)]">{c.name}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed ik-muted">{c.summary}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                  <span className="text-xs font-bold text-[var(--ik-accent-text)]">{c.metric}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <DemoNotice className="mt-8">
          All case studies, sectors, names and metrics are fictional sample content created for KH Digital Showroom.
          Imagery is illustrative stock photography. No real client work or performance result is claimed.
        </DemoNotice>
      </section>
    </div>
  );
}

function CaseStudyDetail() {
  const { slug } = useParams();
  const c = CASES.find((x) => x.slug === slug);

  if (!c) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Case Studies</p>
        <h1 className="ik-display mt-3 text-5xl tracking-[-0.03em]">Case study not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">That sample case study is not part of this demo portfolio.</p>
        <Link to="/agency/portfolio" className="ik-btn mt-7">All Case Studies</Link>
      </div>
    );
  }

  const idx = CASES.indexOf(c);
  const next = CASES[(idx + 1) % CASES.length];
  const prev = CASES[(idx - 1 + CASES.length) % CASES.length];
  const gallery = [CASE_IMAGES[(idx + 2) % CASE_IMAGES.length], CASE_IMAGES[(idx + 4) % CASE_IMAGES.length]];
  const relatedServiceSlug =
    c.slug === 'retail-ledger' ? 'ecommerce'
      : c.slug === 'health-portal' ? 'ui-ux'
        : c.slug === 'property-index' ? 'web-platforms'
          : c.slug === 'resort-direct' ? 'seo-perf'
            : c.slug === 'atelier-lookbook' ? 'brand-systems'
              : 'analytics';
  const relatedService = SERVICES.find((s) => s.slug === relatedServiceSlug) ?? SERVICES[0];

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-bold uppercase tracking-[0.14em] ik-muted">
          <Link to="/agency" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/agency/portfolio" className="hover:text-[var(--ik-ink)]">Case Studies</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{c.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-10 md:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">{c.sector} · Sample case study {String(idx + 1).padStart(2, '0')} / 06</p>
            <h1 className="ik-display mt-4 text-[2.9rem] leading-[0.98] tracking-[-0.035em] sm:text-5xl lg:text-[3.8rem]">{c.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed ik-muted">{c.summary}</p>

            <div className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] px-5 py-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Headline sample metric</span>
              <span className="ik-display text-xl leading-none tracking-[-0.02em] text-[var(--ik-accent-text)]">{c.metric}</span>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {c.results.map(([n, l]) => (
                <div key={l} className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 sm:p-5">
                  <p className="ik-display text-[2rem] leading-none tracking-[-0.03em] text-[var(--ik-accent-text)] tabular-nums sm:text-[2.4rem]">{n}</p>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">{l}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] ik-muted">All metrics are illustrative demonstration figures, not verified client results.</p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
              <img src={`${IMG}/${c.img}.jpg`} alt={`${c.name} — illustrative case study visual`} className="aspect-[4/3] w-full object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-[var(--ik-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-ink)]">{c.sector}</span>
              <span className="absolute right-4 top-4 rounded-full bg-[var(--ik-band)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ik-band-ink)] backdrop-blur">Demo build</span>
            </div>
            <div className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6">
              <p className="ik-eyebrow">Likely capability</p>
              <div className="mt-2 flex items-center justify-between gap-4">
                <div>
                  <h2 className="ik-display text-2xl leading-none tracking-[-0.02em]">{relatedService.name}</h2>
                  <p className="mt-1.5 text-xs ik-muted">Demo match for this case study</p>
                </div>
                <Link to={`/agency/services/${relatedService.slug}`} aria-label={`View ${relatedService.name} capability`} className="ik-btn ik-btn-outline ik-btn-sm shrink-0">
                  View
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 border-t border-[var(--ik-line)] pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="ik-eyebrow">The challenge</p>
            <h2 className="ik-display mt-3 text-3xl leading-tight tracking-[-0.025em]">What wasn&rsquo;t working.</h2>
            <p className="mt-4 text-[15px] leading-relaxed ik-muted">{c.challenge}</p>
          </div>
          <div className="lg:col-span-4">
            <p className="ik-eyebrow">The approach</p>
            <h2 className="ik-display mt-3 text-3xl leading-tight tracking-[-0.025em]">What we changed.</h2>
            <p className="mt-4 text-[15px] leading-relaxed ik-muted">{c.approach}</p>
          </div>
          <div className="lg:col-span-4">
            <p className="ik-eyebrow">What we built</p>
            <h2 className="ik-display mt-3 text-3xl leading-tight tracking-[-0.025em]">Inside the build.</h2>
            <ul className="mt-4 space-y-2.5">
              {c.built.map((b) => (
                <li key={b} className="flex items-start gap-2.5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-3.5 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4">
          {gallery.map((g, i) => (
            <div key={`${g}-${i}`} className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={`${IMG}/${g}.jpg`} alt={`${c.name} — illustrative project detail ${i + 1}`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] ik-muted">Illustrative stock photography — not actual project screenshots.</p>

        <div className="mt-12 grid gap-4 border-t border-[var(--ik-line)] pt-8 sm:grid-cols-2">
          <Link to={`/agency/case-studies/${prev.slug}`} className="group rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)]">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted"><ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous case study</p>
            <p className="ik-display mt-1.5 text-2xl leading-none tracking-[-0.02em] group-hover:text-[var(--ik-accent-text)]">{prev.name}</p>
          </Link>
          <Link to={`/agency/case-studies/${next.slug}`} className="group rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 text-left transition-colors hover:border-[var(--ik-accent)] sm:text-right">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted sm:justify-end">Next case study <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></p>
            <p className="ik-display mt-1.5 text-2xl leading-none tracking-[-0.02em] group-hover:text-[var(--ik-accent-text)]">{next.name}</p>
          </Link>
        </div>

        {/* CTA band */}
        <div className="mt-10 flex flex-col justify-between gap-5 rounded-[var(--ik-radius)] bg-[var(--ik-accent)] p-7 text-[var(--ik-accent-ink)] sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-75">Have something similar in mind?</p>
            <h2 className="ik-display mt-2 text-3xl leading-none tracking-[-0.025em]">Start a three-step demo brief.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/agency/start-project" className="ik-btn ik-btn-paper">Start Project Brief <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <a
              href={buildDemoInquiryUrl(`NEXORA DIGITAL (Case study: ${c.name})`, 'Digital Agency')}
              target="_blank"
              rel="noopener noreferrer"
              className="ik-btn !border-current !text-current"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>

        <DemoNotice className="mt-6">
          {c.name} is a fictional demonstration case study. The client, challenge, approach, features and every metric
          are sample content created for KH Digital Showroom. No real engagement or result is represented.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Team                                                                      */
/* -------------------------------------------------------------------------- */

function AgencyTeam() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Leadership team · 6 fictional specialists"
        title="Small team, senior hands."
        lead="Strategy, design, engineering, e-commerce, content and analytics — six fictional specialists imagined for the Nexora Digital demonstration. Every profile below is sample content."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m, i) => (
            <article key={m.slug} className="flex flex-col rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-[var(--ik-radius)] bg-[var(--ik-accent)] text-xl font-bold tracking-[-0.02em] text-[var(--ik-accent-ink)]">
                  {m.initials}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] tabular-nums ik-muted">
                  {String(i + 1).padStart(2, '0')} / 06
                </span>
              </div>
              <h2 className="ik-display mt-5 text-[1.7rem] leading-none tracking-[-0.025em]">{m.name}</h2>
              <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ik-accent-text)]">{m.role}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed ik-muted">{m.bio}</p>
              <dl className="mt-5 border-t border-[var(--ik-line)] pt-4 text-xs">
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] ik-muted">Focus</dt>
                <dd className="mt-1 font-semibold">{m.focus}</dd>
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                {m.tags.map((t) => <span key={t} className="ik-tag">{t}</span>)}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-8 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">How we staff projects</p>
            <h2 className="ik-display mt-2 text-2xl leading-tight tracking-[-0.02em] sm:text-3xl">A small core team, one clear point of contact.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed ik-muted">
              Each demo engagement is led by a strategist and a designer, with an engineer embedded from week one. You
              always know who is doing what and when the next review lands.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link to="/agency/start-project" className="ik-btn">Start a Project Brief <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/agency/contact" className="ik-btn ik-btn-outline">Contact</Link>
          </div>
        </div>

        <DemoNotice className="mt-6">
          Names, roles, initials and biographies on this page are fictional and created for the KH Digital Showroom
          demonstration. No real team members or client relationships are represented.
        </DemoNotice>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function AgencyAbout() {
  return (
    <div>
      <SubPageHeader
        eyebrow="About Nexora Digital · Fictional agency"
        title="Structure first. Then the flourish."
        lead="Nexora Digital is a fictional corporate agency concept built inside KH Digital Showroom — an exploration of how a digital studio website can feel precise, confident and genuinely useful."
      />

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={`${IMG}/team.jpg`} alt="Illustrative studio team working together" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            </div>
            <div className="flex flex-col gap-4 pt-10">
              <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img src={`${IMG}/workshop.jpg`} alt="Illustrative workshop session with sticky notes" loading="lazy" className="aspect-square w-full object-cover" />
              </div>
              <div className="rounded-[var(--ik-radius)] bg-[var(--ik-accent)] p-5 text-[var(--ik-accent-ink)]">
                <p className="ik-display text-4xl leading-none tabular-nums">06</p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">Sample case studies shipped</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="ik-eyebrow">Our fictional story</p>
          <h2 className="ik-display mt-3 text-[2.5rem] leading-[1.0] tracking-[-0.03em] sm:text-4xl">
            Websites are <span className="text-[var(--ik-accent-text)]">systems</span> before they are pictures.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed ik-muted">
            Most agency sites sell a feeling. This concept starts with the structure: what each page must do, what
            visitors need to compare, and what a clear next step looks like. Then the design makes that structure feel
            effortless.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed ik-muted">
            The result is an off-white grid, one electric cobalt accent, crisp solid surfaces and honest sample numbers —
            a fictional studio we would be glad to hire.
          </p>
          <ul className="mt-8 space-y-5">
            {PRINCIPLES.map((p) => (
              <li key={p.no} className="flex gap-5 border-b border-[var(--ik-line)] pb-5 last:border-0 last:pb-0">
                <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{p.no}</span>
                <div>
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed ik-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/agency/team" className="ik-btn">Meet the Team <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/agency/portfolio" className="ik-btn ik-btn-outline">View Case Studies</Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <div className="max-w-2xl">
            <p className="ik-eyebrow">Engagement model</p>
            <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.03em] sm:text-4xl">
              Four phases, each with something <span className="text-[var(--ik-accent-text)]">you can hold.</span>
            </h2>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <li key={p.no} className="flex flex-col rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6">
                <span className="ik-display text-4xl leading-none text-[var(--ik-accent-text)] tabular-nums">{p.no}</span>
                <h3 className="ik-display mt-4 text-2xl leading-none tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed ik-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-8 text-center sm:grid-cols-3">
          {[
            ['08', 'Capabilities across design & engineering'],
            ['06', 'Fictional case studies in the portfolio'],
            ['06', 'Sample specialists in the studio'],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="ik-display text-5xl leading-none tracking-[-0.03em] text-[var(--ik-accent-text)] tabular-nums">{n}</p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.14em] ik-muted">{l}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
          <p className="ik-eyebrow">Imagery &amp; data note</p>
          <h2 className="ik-display mt-2 text-2xl leading-tight tracking-[-0.02em]">Everything here is a demonstration.</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed ik-muted">
            Photographs are illustrative stock imagery of studios, workspaces and teams. Nexora Digital, its people,
            clients, case studies, metrics and sample budgets are fictional content created for KH Digital Showroom. No
            real agency, client engagement or result is represented.
          </p>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Start a Project — 3-step brief builder (preserved)                        */
/* -------------------------------------------------------------------------- */

function StartProjectBrief() {
  const [step, setStep] = useState(1);
  const [biz, setBiz] = useState('');
  const [type, setType] = useState('Business Website');
  const [budget, setBudget] = useState('PKR 150,000 - 350,000');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');

  const finish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidPakistaniPhone(phone)) return setErr('Enter a valid Pakistani mobile (03XXXXXXXXX).');
    setErr('');
    setStep(4);
  };

  const reset = () => {
    setStep(1);
    setBiz('');
    setType('Business Website');
    setBudget('PKR 150,000 - 350,000');
    setPhone('');
    setErr('');
  };

  const progress = step >= 4 ? 100 : step === 3 ? 86 : step === 2 ? 55 : 22;
  const whatsapp = buildDemoInquiryUrl(`NEXORA DIGITAL (${type}, ${budget})`, 'Digital Agency');

  return (
    <div>
      <SubPageHeader
        eyebrow="Start a project · Interactive brief builder (demo)"
        title="Tell us what you want to build."
        lead="Three short steps: your business and project type, a sample budget range, then your number. Nothing is sent or stored — the final step prepares a demo message you can continue on WhatsApp."
      />

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="ik-eyebrow">Project brief (Demo)</p>
              <h2 className="ik-display mt-3 text-[2.4rem] leading-[1.0] tracking-[-0.03em] sm:text-4xl">
                A good project starts with a <span className="text-[var(--ik-accent-text)]">clear brief.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed ik-muted">
                This builder mirrors how a first conversation usually goes — just structured into three tidy steps so
                nothing important is missed.
              </p>

              <ol className="mt-8 space-y-3">
                {[
                  ['01', 'Business & project type', 'What you do and what you want built.'],
                  ['02', 'Scope & sample budget', 'A rough range so the conversation starts realistically.'],
                  ['03', 'Contact number', 'Validated Pakistani mobile, used only in the prepared message.'],
                ].map(([n, t, d]) => (
                  <li key={n} className="flex gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4">
                    <span className="ik-display text-xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</span>
                    <div>
                      <h3 className="text-sm font-bold">{t}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed ik-muted">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
                <img src={`${IMG}/pair.jpg`} alt="Illustrative Nexora Digital team member at work" loading="lazy" className="aspect-[16/9] w-full object-cover" />
              </div>

              <div className="mt-6 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Prefer to talk directly?</p>
                <a href={BUSINESS_CONTACT.phoneHref} className="mt-1.5 block text-lg font-bold tabular-nums hover:text-[var(--ik-accent-text)]">{BUSINESS_CONTACT.phoneDisplay}</a>
                <p className="mt-1 text-xs ik-muted">KH Digital Showroom desk · demo conversation</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
              {/* Progress header */}
              <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="ik-display text-xl leading-none tracking-[-0.02em] sm:text-2xl">
                    {step >= 4 ? 'Brief Prepared' : 'Multi-Step Project Brief'}
                  </p>
                  <span className="rounded-full bg-[var(--ik-band)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ik-band-ink)]">
                    {step >= 4 ? 'Complete · Demo' : `Step 0${step} of 03`}
                  </span>
                </div>
                <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--ik-line)]" aria-hidden="true">
                  <div className="h-full rounded-full bg-[var(--ik-accent)] transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    [1, '01 Brief'],
                    [2, '02 Scope'],
                    [3, '03 Contact'],
                    [4, '04 Done'],
                  ].map(([n, label]) => {
                    const num = n as number;
                    const active = step === num;
                    const done = step > num;
                    return (
                      <span
                        key={num}
                        aria-current={active ? 'step' : undefined}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] ${
                          active
                            ? 'bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                            : done
                              ? 'bg-[var(--ik-surface-2)] text-[var(--ik-accent-text)]'
                              : 'border border-[var(--ik-line)] ik-muted'
                        }`}
                      >
                        {done && <Check className="h-3 w-3" aria-hidden="true" />}
                        {label as string}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                {step === 1 && (
                  <div>
                    <p className="ik-eyebrow">Step 01 · The basics</p>
                    <h2 className="ik-display mt-2 text-[1.9rem] leading-tight tracking-[-0.025em]">What are we building?</h2>
                    <p className="mt-2 text-sm leading-relaxed ik-muted">The business name is optional in this demo. Project type helps shape the sample scope.</p>

                    <div className="mt-6 space-y-5">
                      <div>
                        <label htmlFor="ab-biz" className="ik-label">Business / Brand Name</label>
                        <input
                          id="ab-biz"
                          type="text"
                          value={biz}
                          onChange={(e) => setBiz(e.target.value)}
                          placeholder="Business / Brand Name"
                          className="ik-input"
                        />
                      </div>
                      <div>
                        <label htmlFor="ab-type" className="ik-label">Project type</label>
                        <select id="ab-type" value={type} onChange={(e) => setType(e.target.value)} className="ik-input">
                          {PROJECT_TYPES.map((x) => <option key={x}>{x}</option>)}
                        </select>
                        <p className="mt-2 text-[11px] leading-relaxed ik-muted">
                          {type === 'Business Website' && 'A clear marketing site with services, proof and enquiry flows.'}
                          {type === 'E-Commerce Store' && 'A product catalogue with cart, checkout and order handoff.'}
                          {type === 'Booking Portal' && 'Appointments, dates or reservations with a clean confirmation flow.'}
                          {type === 'Custom Web App' && 'A tailored tool or dashboard around your specific workflow.'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => { setErr(''); setStep(2); }}
                        className="ik-btn ik-btn-lg min-h-[46px] w-full sm:flex-1"
                      >
                        Next: Scope &amp; Budget <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-3 text-[11px] ik-muted">No account, no email and no data storage — this is a demonstration flow.</p>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <p className="ik-eyebrow">Step 02 · Scope &amp; budget</p>
                    <h2 className="ik-display mt-2 text-[1.9rem] leading-tight tracking-[-0.025em]">Pick a sample budget range.</h2>
                    <p className="mt-2 text-sm leading-relaxed ik-muted">Ranges are in PKR and are purely illustrative — they help frame the demo conversation.</p>

                    <div className="mt-6">
                      <label htmlFor="ab-budget" className="ik-label">Estimated budget</label>
                      <select id="ab-budget" value={budget} onChange={(e) => setBudget(e.target.value)} className="ik-input">
                        {BUDGETS.map((x) => <option key={x}>{x}</option>)}
                      </select>
                    </div>

                    <div className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Your brief so far</p>
                      <dl className="mt-3 space-y-2 text-sm">
                        <div className="flex justify-between gap-4"><dt className="ik-muted">Business</dt><dd className="font-semibold">{biz.trim() || 'Client (not specified)'}</dd></div>
                        <div className="flex justify-between gap-4"><dt className="ik-muted">Project type</dt><dd className="font-semibold">{type}</dd></div>
                        <div className="flex justify-between gap-4"><dt className="ik-muted">Budget range</dt><dd className="font-semibold tabular-nums">{budget}</dd></div>
                      </dl>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <button type="button" onClick={() => { setErr(''); setStep(1); }} className="ik-btn ik-btn-lg ik-btn-outline min-h-[46px] sm:w-40">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
                      </button>
                      <button type="button" onClick={() => { setErr(''); setStep(3); }} className="ik-btn ik-btn-lg min-h-[46px] w-full sm:flex-1">
                        Next: Contact <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <form onSubmit={finish} noValidate>
                    <p className="ik-eyebrow">Step 03 · Contact</p>
                    <h2 className="ik-display mt-2 text-[1.9rem] leading-tight tracking-[-0.025em]">Where should the message say to reach you?</h2>
                    <p className="mt-2 text-sm leading-relaxed ik-muted">Only used to prepare the demo WhatsApp message — never stored or transmitted by this page.</p>

                    {err && (
                      <p role="alert" className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">
                        {err}
                      </p>
                    )}

                    <div className="mt-6">
                      <label htmlFor="ab-phone" className="ik-label">Pakistani mobile *</label>
                      <input
                        id="ab-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="03XXXXXXXXX"
                        className="ik-input"
                      />
                      <p className="mt-2 text-[11px] leading-relaxed ik-muted">Format: 11 digits starting with 03 (e.g. 03001234567), or +923XXXXXXXXX.</p>
                    </div>

                    <div className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Brief summary</p>
                      <p className="mt-1.5 text-sm font-semibold">{biz.trim() || 'Client'} · {type} · {budget}</p>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <button type="button" onClick={() => { setErr(''); setStep(2); }} className="ik-btn ik-btn-lg ik-btn-outline min-h-[46px] sm:w-40">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
                      </button>
                      <button type="submit" className="ik-btn ik-btn-lg min-h-[46px] w-full sm:flex-1">
                        Complete Demo Brief <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                      Demonstration only — nothing is sent, stored or booked. You will see a summary first.
                    </p>
                  </form>
                )}

                {step === 4 && (
                  <div className="text-center">
                    <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </span>
                    <p className="ik-eyebrow mt-5 justify-center">Step 04 · Demo complete</p>
                    <h2 className="ik-display mt-2 text-[2.2rem] leading-none tracking-[-0.03em] sm:text-4xl">Brief Prepared</h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed ik-muted">
                      Demo only. Nothing has been sent. ({biz.trim() || 'Client'} · {type} · {budget})
                    </p>

                    <dl className="mx-auto mt-6 max-w-md space-y-2.5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5 text-left text-sm">
                      <div className="flex justify-between gap-4"><dt className="ik-muted">Business</dt><dd className="font-semibold">{biz.trim() || 'Client (not specified)'}</dd></div>
                      <div className="flex justify-between gap-4"><dt className="ik-muted">Project type</dt><dd className="font-semibold">{type}</dd></div>
                      <div className="flex justify-between gap-4"><dt className="ik-muted">Budget range</dt><dd className="font-semibold tabular-nums">{budget}</dd></div>
                      <div className="flex justify-between gap-4"><dt className="ik-muted">Contact</dt><dd className="font-semibold tabular-nums">{phone}</dd></div>
                    </dl>

                    <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                      <a
                        href={whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ik-btn ik-btn-lg"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" /> Send via WhatsApp
                      </a>
                      <button type="button" onClick={reset} className="ik-btn ik-btn-lg ik-btn-outline">
                        Start Another Brief
                      </button>
                    </div>
                    <p className="mx-auto mt-5 max-w-md text-[11px] leading-relaxed ik-muted">
                      Demo only — no brief is transmitted, stored or booked. WhatsApp opens with a prepared message about
                      building a website like this one.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <DemoNotice className="mt-5">
              The project brief builder is a demonstration interface for KH Digital Showroom. Submitted details are never
              transmitted or stored, and budget ranges are sample figures.
            </DemoNotice>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function AgencyContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('New project / website');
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
        eyebrow="Contact · Studio desk (demo)"
        title="Start a conversation with the studio."
        lead="Have a project in mind, a question about a capability or a case study — or want a website like this for your business? Reach the KH Digital Showroom desk directly or prepare a demo note below."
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
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Studio hours (demo)</p>
            <p className="mt-2 text-sm font-bold">Monday – Friday · 10:00 AM – 6:30 PM PKT</p>
            <p className="mt-1 flex items-center gap-2 text-xs ik-muted"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />Fictional studio · Karachi (no real address)</p>
            <div className="mt-5 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={`${IMG}/talk.jpg`} alt="Illustrative studio conversation" loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col justify-center rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10">
              <CheckCircle2 className="h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5">Demo message prepared</p>
              <h2 className="ik-display mt-3 text-[2.5rem] leading-none tracking-[-0.03em] sm:text-4xl">Thank you, {name.split(' ')[0]}.</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Nothing was sent or stored. Your sample message about <strong className="text-[var(--ik-ink)]">{topic}</strong> is
                ready if you would like to continue on WhatsApp about building a real website.
              </p>
              {message.trim() && (
                <p className="mt-4 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] p-4 text-sm ik-muted">“{message}”</p>
              )}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildDemoInquiryUrl(`NEXORA DIGITAL (${topic}: ${message.slice(0, 90)})`, 'Digital Agency')}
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
              <p className="mt-5 text-[11px] leading-relaxed ik-muted">Demo only — no message is transmitted, stored or booked.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
              <p className="ik-eyebrow">Studio enquiry (demo)</p>
              <h2 className="ik-display mt-3 text-3xl leading-none tracking-[-0.025em] sm:text-4xl">Tell us what you need.</h2>
              {err && <p role="alert" className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">{err}</p>}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ag-name" className="ik-label">Your name *</label>
                  <input id="ag-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Hamza Ali" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="ag-phone" className="ik-label">Pakistani mobile *</label>
                  <input id="ag-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ag-topic" className="ik-label">Topic</label>
                  <select id="ag-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="ik-input">
                    {['New project / website', 'E-commerce store', 'Booking portal or web app', 'Brand or UI/UX design', 'SEO & performance', 'Build a website like this'].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ag-msg" className="ik-label">Message (optional)</label>
                  <textarea id="ag-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="A little about your business, timeline or questions..." className="ik-input resize-y" />
                </div>
              </div>
              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                <Send className="h-4 w-4" aria-hidden="true" /> Prepare Demo Message
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demonstration only — no message is transmitted, stored or booked.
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

export default function AgencyIndustryRoute() {
  return (
    <IndustryShell brandId="agency" brandName="NEXORA DIGITAL" categoryName="Digital Agency & Corporate Business">
      <AgencyHeader />
      <main>
        <Routes>
          <Route index element={<AgencyHome />} />
          <Route path="services" element={<AgencyServices />} />
          <Route path="services/:slug" element={<AgencyServiceDetail />} />
          <Route path="portfolio" element={<AgencyPortfolio />} />
          <Route path="case-studies/:slug" element={<CaseStudyDetail />} />
          <Route path="team" element={<AgencyTeam />} />
          <Route path="about" element={<AgencyAbout />} />
          <Route path="start-project" element={<StartProjectBrief />} />
          <Route path="contact" element={<AgencyContact />} />
        </Routes>
      </main>
      <AgencyFooter />
    </IndustryShell>
  );
}
