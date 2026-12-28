import React, { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Check,
  Layers,
  Mail,
  MessageSquare,
  MonitorSmartphone,
  Phone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { SHOWROOM_CATEGORIES, ShowroomCategory } from '../../data/categories';
import { BUSINESS_CONTACT, buildShowroomInquiryUrl } from '../../config/business-contact';

// Lazily loaded so the 60 concept configs are not part of the homepage's first paint.
const DirectionShowcase = lazy(() => import('../components/DirectionShowcase'));

const STEPS = [
  { num: '01', title: 'Pick an industry', text: 'Open any of the 15 industries and choose between five complete website directions — four new concepts plus the flagship.' },
  { num: '02', title: 'Feel the direction', text: 'Compare typography, palettes, heroes, carts and motion side by side. Every concept is a live, scrollable website.' },
  { num: '03', title: 'Tell us your story', text: 'Share your brand, products or services on WhatsApp. We map the direction that fits your goals and your customers.' },
  { num: '04', title: 'Launch your version', text: 'Your custom frontend is built around your real content, operations and WhatsApp flow — ready to go live.' },
];

const DIFFERENTIATORS = [
  {
    icon: Layers,
    title: 'Five directions for every trade',
    text: 'A bridal atelier, a property portal and a boxing lab should never share a template. Each industry now carries five complete websites — four new concepts from twelve design houses, plus the original flagship.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Light. Dark. System. Handled.',
    text: 'Every one of the 75 websites is tuned twice: a crafted light palette and a considered dark palette, switchable from the top bar. Six cart styles and ten hero archetypes keep every concept distinct.',
  },
  {
    icon: Zap,
    title: 'Interactions that fit the business',
    text: 'Carts and WhatsApp checkout for retail. Booking flows for salons and clinics. Menus and reservations for restaurants and hotels. Slow royal cursors and Lenis smooth scrolling on selected luxury houses.',
  },
];

export const HomePage: React.FC = () => {
  const byId = (id: string) => SHOWROOM_CATEGORIES.find((c) => c.id === id) as ShowroomCategory;
  const flagship = byId('restaurant');
  const [activeIndex, setActiveIndex] = useState(2);
  const active = SHOWROOM_CATEGORIES[activeIndex];
  const leadCards = [byId('clothing'), byId('jewellery'), byId('gym'), byId('agency')];
  const sideTop = byId('hotel');
  const sideBottom = byId('automobile');

  const marqueeWords = ['Restaurant', 'Fashion', 'Jewellery', 'Salon', 'Perfume', 'Gym', 'Real Estate', 'Architecture', 'Clinic', 'Education', 'Hotel', 'Travel', 'Automobile', 'Events', 'Agency'];

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="sr-hero">
        <div className="sr-wrap grid items-center gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="sr-reveal lg:col-span-7">
            <span className="sr-eyebrow">KH Digital Showroom · 2026 edition · 75 websites</span>
            <h1 className="sr-display mt-5 text-[2.7rem] leading-[0.9] sm:text-[4rem] lg:text-[4.6rem] xl:text-[5.2rem]">
              Seventy-five sites.
              <br />
              <span className="sr-italic text-[var(--sr-accent-text)]">Fifteen</span> worlds.
            </h1>
            <p className="mt-6 max-w-[56ch] text-[15px] leading-relaxed text-[var(--sr-muted)] sm:text-base">
              Not templates with new colours. A living gallery of 75 independently art-directed 2D websites — five complete directions for every industry, each built around how that trade actually sells, books, lists and welcomes customers.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/categories" className="sr-btn">
                Explore all 15 industries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="#five-directions" className="sr-btn sr-btn-outline">
                See the five-direction system
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-[var(--sr-line)] pt-6">
              {[
                ['75', 'Live websites'],
                ['60', 'New 2D concepts'],
                ['15', 'Industries · 5 each'],
                ['12', 'Design houses'],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="sr-display text-[32px] leading-none tabular-nums">{num}</p>
                  <p className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--sr-muted)]">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="sr-reveal sr-reveal-2 lg:col-span-5">
            <div className="sr-collage" aria-label="A collage of recent industry website previews">
              <div className="sr-collage-card sr-collage-a">
                <img src="/assets/industries/events/vow.jpg" alt="Everafter Events cinematic wedding preview" />
                <div className="sr-collage-badge">
                  <span>14 · Everafter Events</span>
                  <span className="tabular-nums">01</span>
                </div>
              </div>
              <div className="sr-collage-card sr-collage-b">
                <img src="/assets/industries/automobile/white-super.jpg" alt="Vantage Motors automotive showroom preview" />
                <div className="sr-collage-badge">
                  <span>13 · Vantage Motors</span>
                </div>
              </div>
              <div className="sr-collage-card sr-collage-c">
                <img src="/assets/industries/travel/lake.jpg" alt="Horizon Trails mountain lake preview" />
                <div className="sr-collage-badge">
                  <span>12 · Horizon Trails</span>
                </div>
              </div>
              <span className="sr-collage-chip sr-collage-chip-1">
                <Sparkles className="h-3.5 w-3.5 text-[var(--sr-accent-text)]" aria-hidden="true" />
                5 directions per industry
              </span>
              <span className="sr-collage-chip sr-collage-chip-2">
                <span className="h-2 w-2 rounded-full bg-[var(--sr-accent)] ik-pulse" />
                All 75 live now
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee band ─────────────────────────────────────── */}
      <div className="overflow-hidden bg-[var(--sr-band)] py-4 text-[var(--sr-band-ink)]" aria-hidden="true">
        <div className="sr-marquee">
          <div className="sr-marquee-track">
            {[...marqueeWords, ...marqueeWords].map((word, i) => (
              <span key={`${word}-${i}`} className="sr-display inline-flex items-center gap-8 px-8 text-[28px] sm:text-[34px]">
                {word}
                <Asterisk className="h-5 w-5 shrink-0 text-[var(--sr-accent)]" strokeWidth={2.4} />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Featured worlds (each opens its 5-direction chooser) ── */}
      <section className="sr-wrap py-16 md:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="sr-eyebrow">Curated selection · 5 websites each</span>
            <h2 className="sr-display mt-4 max-w-2xl text-4xl sm:text-5xl lg:text-[3.6rem]">
              Step inside a few of our <span className="sr-italic">favourite</span> worlds.
            </h2>
          </div>
          <Link to="/categories" className="sr-btn sr-btn-outline sr-btn-sm shrink-0">
            View the full gallery
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Original flagship — restaurant */}
          <Link to={`/collections/${flagship.id}`} className="sr-preview group lg:col-span-7">
            <div className="sr-preview-media relative aspect-[16/10] w-full">
              <img src={flagship.previewImage} alt="k_H Fire-Crafted Kitchen restaurant hero" className="h-full w-full object-cover" />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#0B0B0B]/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F5F1E9] backdrop-blur">
                  Original flagship · 01
                </span>
                <span className="rounded-full bg-[#D7192D] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                  4 new concepts + flagship
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--sr-accent-text)]">{flagship.categoryName} · 5 websites</p>
                  <h3 className="sr-display mt-2 text-3xl sm:text-4xl">{flagship.brandName}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--sr-muted)]">{flagship.shortDescription}</p>
                </div>
                <span className="sr-card-arrow"><ArrowUpRight className="h-4 w-4" /></span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--sr-line)] pt-5">
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--sr-muted)]">
                  {flagship.features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[var(--sr-accent-text)]" />{f}</li>
                  ))}
                </ul>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sr-ink)]">Choose one of 5</span>
              </div>
            </div>
          </Link>

          {/* Two stacked side previews */}
          <div className="grid gap-5 lg:col-span-5">
            {[sideTop, sideBottom].map((cat) => (
              <Link key={cat.id} to={`/collections/${cat.id}`} className="sr-preview group">
                <div className="sr-preview-media relative aspect-[16/8] w-full">
                  <img src={cat.previewImage} alt={`${cat.brandName} website preview`} loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                    {cat.number} · {cat.group}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#171411]">
                    5 websites
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--sr-accent-text)]">{cat.categoryName}</p>
                    <h3 className="sr-display mt-1 text-[27px] leading-tight">{cat.brandName}</h3>
                  </div>
                  <span className="sr-card-arrow"><ArrowUpRight className="h-4 w-4" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Four small preview cards */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {leadCards.map((cat) => (
            <Link key={cat.id} to={`/collections/${cat.id}`} className="sr-preview group">
              <div className="sr-preview-media relative aspect-[4/3] w-full">
                <img src={cat.previewImage} alt={`${cat.brandName} website preview`} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-white backdrop-blur">
                  {cat.number}
                </span>
                <span className="absolute right-3.5 top-3.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-[#171411]">
                  5 sites
                </span>
                <div className="absolute bottom-3.5 right-3.5 flex gap-1" aria-hidden="true">
                  <span className="h-3.5 w-3.5 rounded-full border border-white/40" style={{ backgroundColor: cat.palette.bg }} />
                  <span className="h-3.5 w-3.5 rounded-full border border-white/40" style={{ backgroundColor: cat.palette.text }} />
                  <span className="h-3.5 w-3.5 rounded-full border border-white/40" style={{ backgroundColor: cat.palette.accent }} />
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--sr-accent-text)]">{cat.categoryName}</p>
                  <h3 className="sr-display mt-1 text-[22px] leading-tight">{cat.brandName}</h3>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--sr-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Five directions showcase (lazy: 60 concept configs) ── */}
      <div id="five-directions" style={{ scrollMarginTop: 80 }}>
        <Suspense fallback={<div style={{ minHeight: 560, background: '#14100c' }} aria-hidden="true" />}>
          <DirectionShowcase />
        </Suspense>
      </div>

      {/* ── Interactive Index ────────────────────────────────── */}
      <section className="border-y border-[var(--sr-line)] bg-[var(--sr-bg-2)] py-16 md:py-24">
        <div className="sr-wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="sr-eyebrow">The complete index · 15 × 5</span>
              <h2 className="sr-display mt-4 text-4xl sm:text-5xl">
                One studio. <span className="sr-italic">Every</span> kind of business.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--sr-muted)]">
                Hover or tap any line to preview its flagship. Every industry opens a chooser with five complete websites — four new concept directions and the original flagship — each with its own navigation, hero, sections and working cart or enquiry flow.
              </p>
              <div className="sr-index-thumb mt-8 hidden aspect-[4/3] lg:block">
                <img key={active.id} src={active.previewImage} alt={`${active.brandName} preview`} className="sr-reveal h-full w-full object-cover" />
              </div>
              <div className="mt-5 hidden items-end justify-between gap-4 lg:flex">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--sr-accent-text)]">
                    {active.number} · {active.categoryName} · 5 websites
                  </p>
                  <p className="sr-display mt-1 text-3xl">{active.brandName}</p>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-[var(--sr-muted)]">{active.shortDescription}</p>
                </div>
                <Link to={`/collections/${active.id}`} className="sr-btn sr-btn-sm shrink-0">
                  Open 5 directions <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-[var(--sr-line)]">
              {SHOWROOM_CATEGORIES.map((cat, i) => (
                <Link
                  key={cat.id}
                  to={`/collections/${cat.id}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  className={`sr-index-row group ${activeIndex === i ? 'is-active' : ''}`}
                >
                  <span className="sr-index-num">{cat.number}</span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="sr-display text-[24px] leading-tight sm:text-[28px]">{cat.categoryName}</span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sr-muted)]">{cat.brandName}</span>
                    </span>
                    <span className="mt-1 hidden text-xs leading-relaxed text-[var(--sr-muted)] sm:block">{cat.shortDescription}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="hidden rounded-full border border-[var(--sr-line)] px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--sr-muted)] xl:inline">
                      5 websites
                    </span>
                    <span className="sr-card-arrow h-9 w-9">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Why different ────────────────────────────────────── */}
      <section className="sr-wrap py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="sr-eyebrow">Not another template</span>
            <h2 className="sr-display mt-4 text-4xl sm:text-5xl">
              Designed like a brand. Built like a <span className="sr-italic">product.</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--sr-muted)]">
              The details that make a website feel expensive are not decoration. They are decisions — repeated consistently from the first headline to the final button. Here, those decisions are made 75 times over.
            </p>
            <Link to="/about" className="sr-btn sr-btn-outline mt-7">
              Our approach
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {DIFFERENTIATORS.map(({ icon: Icon, title, text }, idx) => (
              <article key={title} className="flex flex-col rounded-[18px] border border-[var(--sr-line)] bg-[var(--sr-surface)] p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--sr-bg-2)] text-[var(--sr-ink)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="sr-display text-2xl text-[var(--sr-muted)]/60 tabular-nums">0{idx + 1}</span>
                </div>
                <h3 className="sr-display mt-8 text-[27px] leading-[1.05]">{title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-[var(--sr-muted)]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section className="border-y border-[var(--sr-line)] bg-[var(--sr-surface)] py-16 md:py-24">
        <div className="sr-wrap">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="sr-eyebrow">How it works</span>
              <h2 className="sr-display mt-4 text-4xl sm:text-5xl">From first look to <span className="sr-italic">launch.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--sr-muted)]">
              A simple, direct process — no lengthy proposals, no jargon. You see real frontend work from day one.
            </p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[18px] border border-[var(--sr-line)] bg-[var(--sr-line)] sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <article key={step.num} className="group bg-[var(--sr-surface)] p-7 transition-colors duration-300 hover:bg-[var(--sr-bg-2)]">
                <div className="flex items-center justify-between">
                  <span className="sr-display text-[46px] leading-none text-[var(--sr-accent-text)]">{step.num}</span>
                  <span className="h-2 w-2 rounded-full bg-[var(--sr-line)] transition-colors group-hover:bg-[var(--sr-accent)]" />
                </div>
                <h3 className="mt-6 text-base font-extrabold tracking-[-0.01em]">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--sr-muted)]">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA band ─────────────────────────────────────────── */}
      <section className="bg-[var(--sr-bg)] py-16 md:py-24">
        <div className="sr-wrap">
          <div className="relative overflow-hidden rounded-[26px] bg-[var(--sr-band)] px-6 py-12 text-[var(--sr-band-ink)] sm:px-10 md:px-14 md:py-16">
            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full border border-white/10" aria-hidden="true" />
            <div className="relative grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F58C68]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F58C68]" /> Your brand next?
                </span>
                <h2 className="sr-display mt-5 max-w-3xl text-4xl leading-[0.98] sm:text-5xl md:text-[4.2rem]">
                  You already have a business worth talking about. Let’s give it a <span className="sr-italic text-[#F58C68]">home online.</span>
                </h2>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={buildShowroomInquiryUrl('Custom Website Project')} target="_blank" rel="noopener noreferrer" className="sr-btn sr-btn-band">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                  <Link to="/contact" className="sr-btn sr-btn-ghost-band">
                    Prepare a project brief
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="grid gap-2.5 text-sm lg:col-span-4">
                <a href={BUSINESS_CONTACT.phoneHref} className="flex items-center gap-3 rounded-2xl border border-white/15 px-4 py-3.5 tabular-nums transition-colors hover:border-white/40">
                  <Phone className="h-4 w-4 text-[#F58C68]" aria-hidden="true" />
                  {BUSINESS_CONTACT.phoneDisplay}
                </a>
                <a href={BUSINESS_CONTACT.emailHref} className="flex items-center gap-3 rounded-2xl border border-white/15 px-4 py-3.5 transition-colors hover:border-white/40">
                  <Mail className="h-4 w-4 shrink-0 text-[#F58C68]" aria-hidden="true" />
                  <span className="break-all">{BUSINESS_CONTACT.email}</span>
                </a>
                <p className="px-1 pt-1 text-xs uppercase tracking-[0.16em] opacity-50">{BUSINESS_CONTACT.city}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
