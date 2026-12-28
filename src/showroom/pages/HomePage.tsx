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
import { useHoldPause } from '../../sites/hooks';
import { categoryShort } from '../../data/categoryShort';

// Lazily loaded so the 64 concept configs are not part of the homepage's first paint.
const DirectionShowcase = lazy(() => import('../components/DirectionShowcase'));

const CATEGORY_COUNT = SHOWROOM_CATEGORIES.length; // 16
const SITE_COUNT = CATEGORY_COUNT * 5; // 80
const CONCEPT_COUNT = CATEGORY_COUNT * 4; // 64

const STEPS = [
  {
    num: '01',
    title: 'Pick an industry',
    text: `Open any of the ${CATEGORY_COUNT} industries and choose between five complete website directions — four new concepts plus the flagship.`,
  },
  {
    num: '02',
    title: 'Feel the direction',
    text: 'Compare typography, palettes, heroes, carts and motion side by side. Every concept is a live, scrollable website.',
  },
  {
    num: '03',
    title: 'Tell us your story',
    text: 'Share your brand, products or services on WhatsApp. We map the direction that fits your goals and your customers.',
  },
  {
    num: '04',
    title: 'Launch your version',
    text: 'Your custom frontend is built around your real content, operations and WhatsApp flow — ready to go live.',
  },
];

const DIFFERENTIATORS = [
  {
    icon: Layers,
    title: 'Five directions for every trade',
    text: `A bridal atelier, a property portal, a solar EPC and a boxing lab should never share a template. Each of the ${CATEGORY_COUNT} industries carries five complete websites — four new concepts from twelve design houses, plus its flagship.`,
  },
  {
    icon: MonitorSmartphone,
    title: 'Light. Dark. System. Handled.',
    text: `Every one of the ${SITE_COUNT} websites is tuned twice: a crafted light palette and a considered dark palette, switchable from the top bar. Ten hero archetypes, six cart styles and twenty-one motion profiles keep every direction distinct.`,
  },
  {
    icon: Zap,
    title: 'Interactions that fit the business',
    text: 'Carts and WhatsApp checkout for retail. Booking flows for salons and clinics. Menus and reservations for restaurants and hotels. Division packages and an enquiry panel for industry. Slow royal cursors and Lenis smooth scrolling on selected luxury houses.',
  },
];

const SPECS = [
  { num: '80', label: 'Live websites' },
  { num: '64', label: 'New 2D concepts' },
  { num: '16', label: 'Industry worlds' },
  { num: '12', label: 'Design houses' },
  { num: '10', label: 'Hero archetypes' },
  { num: '6', label: 'Cart styles' },
];

const WING_DIVISIONS = [
  { num: '01', name: 'Mechanical works', desc: 'Structural steel, CNC machining, process piping and plant shutdown crews.' },
  { num: '02', name: 'Electrical power', desc: 'Switchgear panels, 11 kV substations and building automation.' },
  { num: '03', name: 'Utility-scale solar', desc: 'Rooftop, farm, estate and orchard EPC from 5 kW to 1 MW and beyond.' },
  { num: '04', name: 'Precision hardware', desc: 'Hand tools, fixings, pallet racking and site consumables at trade scale.' },
];

const WING_CONCEPTS = [
  { name: 'Aahang Heavy', meta: 'Mechanical · 01', slug: 'aahang-heavy', img: 'forge-sparks' },
  { name: 'Aftab Energy', meta: 'Solar · 02', slug: 'aftab-energy', img: 'solar-rooftop' },
  { name: 'Arcline Electrical', meta: 'Electrical · 03', slug: 'arcline-electrical', img: 'powerlines' },
  { name: 'Bolt & Brass', meta: 'Hardware · 04', slug: 'bolt-brass', img: 'cad-desk' },
];

const ChromeBar: React.FC<{ url: string; tag?: string }> = ({ url, tag }) => (
  <div className="sr-frame-bar">
    <span className="sr-frame-dots" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
    <span className="sr-frame-url">{url}</span>
    {tag ? <span className="sr-frame-tag">{tag}</span> : null}
  </div>
);

export const HomePage: React.FC = () => {
  const byId = (id: string) => SHOWROOM_CATEGORIES.find((c) => c.id === id) as ShowroomCategory;
  const flagship = byId('restaurant');
  const industrial = byId('industrial');
  const hotel = byId('hotel');
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SHOWROOM_CATEGORIES[activeIndex];
  const lowCards = [byId('clothing'), byId('jewellery'), byId('events'), byId('agency')];

  const marqueeWords = SHOWROOM_CATEGORIES.map((c) => categoryShort(c.id, c.categoryName));
  const { held: marqueeHeld, bind: marqueeBind } = useHoldPause();

  return (
    <div className="sr-home">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="sr-hero">
        <div className="sr-wrap sr-hero-grid">
          <div className="sr-hero-copy sr-reveal">
            <div className="sr-hero-eyebrow-row">
              <span className="sr-eyebrow">KH Digital Showroom</span>
              <span className="sr-hero-edition">2026 edition · {SITE_COUNT} websites</span>
            </div>
            <h1 className="sr-hero-title sr-display">
              Eighty websites.
              <br />
              <span className="sr-italic">Sixteen</span> worlds.
            </h1>
            <p className="sr-hero-lead">
              Not templates with new colours. A living gallery of {SITE_COUNT} independently art-directed 2D
              websites — five complete directions for each of {CATEGORY_COUNT} industries, from bridal ateliers
              and charcoal grills to utility-scale solar, each built around how that trade actually sells,
              books, lists and welcomes customers.
            </p>
            <div className="sr-hero-actions">
              <Link to="/categories" className="sr-btn sr-btn-lg">
                Explore all {CATEGORY_COUNT} industries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="#five-directions" className="sr-btn sr-btn-lg sr-btn-outline">
                See the five-direction system
              </a>
            </div>
            <dl className="sr-hero-stats">
              {[
                [String(SITE_COUNT), 'Live websites'],
                [String(CONCEPT_COUNT), 'New 2D concepts'],
                [String(CATEGORY_COUNT), 'Industries · 5 each'],
                ['12', 'Design houses'],
              ].map(([num, label]) => (
                <div key={label}>
                  <dt className="sr-stat-num">{num}</dt>
                  <dd className="sr-stat-label">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="sr-hero-art sr-reveal sr-reveal-2">
            <div className="sr-wall" aria-label={`A composed wall of website previews from the ${CATEGORY_COUNT} industry worlds`}>
              <span className="sr-wall-tag">New wing · Industry {industrial.number}</span>

              <Link
                to={`/collections/${industrial.id}`}
                className="sr-wall-main"
                aria-label={`Open the ${industrial.categoryName} collection — 5 website directions`}
              >
                <div className="sr-frame sr-frame-dark">
                  <ChromeBar url={`khdigital.showroom/collections/${industrial.id}`} tag="5 directions" />
                  <div className="sr-frame-view">
                    <img
                      src="/assets/industries/industrial/solar-field.jpg"
                      alt="Qila Industries utility-scale solar array — website preview"
                    />
                    <div className="sr-frame-caption">
                      <span className="sr-frame-cat">
                        {industrial.number} · {industrial.categoryName}
                      </span>
                      <span className="sr-frame-brand">Qila Industries</span>
                      <span className="sr-frame-meta">4 new concepts + flagship website</span>
                    </div>
                  </div>
                </div>
              </Link>

              <Link
                to="/collections/clothing"
                className="sr-wall-sub"
                aria-label="Open the Clothing & Fashion collection — 5 website directions"
              >
                <div className="sr-frame">
                  <ChromeBar url="khdigital.showroom/collections/clothing" />
                  <div className="sr-frame-view">
                    <img
                      src="/assets/industries/clothing/editorial-saree.jpg"
                      alt="Atelier Noir fashion website preview"
                    />
                  </div>
                </div>
              </Link>

              <div className="sr-wall-pill">
                <span className="sr-pulse" aria-hidden="true" />
                <div>
                  <span className="sr-pill-title">All {SITE_COUNT} live now</span>
                  <span className="sr-pill-sub">
                    {CATEGORY_COUNT} industries · 5 directions each
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee band ─────────────────────────────────────── */}
      <div className="sr-marquee-band" aria-hidden="true">
        <div className={`sr-marquee ${marqueeHeld ? 'is-held' : ''}`} {...marqueeBind}>
          <div className="sr-marquee-track">
            {[...marqueeWords, ...marqueeWords].map((word, i) => (
              <span key={`${word}-${i}`} className="sr-marquee-item">
                <span className="sr-marquee-word">{word}</span>
                <Asterisk className="sr-marquee-star h-5 w-5" strokeWidth={2.2} />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── New wing spotlight · Industry 16 ─────────────────── */}
      <section className="sr-section" aria-labelledby="wing-title">
        <div className="sr-wrap">
          <div className="sr-wing">
            <div className="sr-wing-media">
              <Link
                to="/site/qila-industries"
                className="sr-wing-main"
                aria-label="Open Qila Industries flagship website"
              >
                <div className="sr-frame sr-frame-dark">
                  <ChromeBar url="khdigital.showroom/site/qila-industries" tag="Flagship · 05" />
                  <div className="sr-frame-view">
                    <img
                      src="/assets/industries/industrial/plant.jpg"
                      alt="Qila Industries process plant at dusk — flagship website preview"
                    />
                    <div className="sr-frame-caption">
                      <div className="sr-frame-caption-row">
                        <div>
                          <span className="sr-frame-cat">
                            {industrial.number} · {industrial.group} · Flagship
                          </span>
                          <span className="sr-frame-brand">Qila Industries</span>
                          <span className="sr-frame-meta">
                            Mechanical · Electrical · Solar · Hardware
                          </span>
                        </div>
                        <span className="sr-caption-go" aria-hidden="true">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              <div className="sr-wing-thumbs">
                {WING_CONCEPTS.map((c) => (
                  <Link key={c.slug} to={`/site/${c.slug}`} className="sr-wing-thumb">
                    <span className="sr-wing-thumb-img">
                      <img
                        src={`/assets/industries/industrial/${c.img}.jpg`}
                        alt={`${c.name} concept website preview`}
                        loading="lazy"
                      />
                    </span>
                    <span>
                      <span className="sr-wing-thumb-name">{c.name}</span>
                      <span className="sr-wing-thumb-meta">{c.meta}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="sr-wing-copy">
              <span className="sr-eyebrow">New wing · Industry {industrial.number}</span>
              <h2 id="wing-title" className="sr-wing-title">
                Heavy industry, dressed like a <span className="sr-italic">flagship.</span>
              </h2>
              <p className="sr-wing-lead">
                The gallery’s sixteenth world is built for mechanical works, electrical power, utility-scale
                solar and precision hardware. One premium industrial group — Qila Industries — plus four
                distinct directions, from a brutalist fabricator to a solar specialist, an electrical
                engineering house and a trade hardware brand.
              </p>
              <ul className="sr-wing-list">
                {WING_DIVISIONS.map((d) => (
                  <li key={d.num}>
                    <span className="sr-wing-list-num">{d.num}</span>
                    <span>
                      <span className="sr-wing-list-name">{d.name}</span>
                      <span className="sr-wing-list-desc">{d.desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="sr-wing-actions">
                <Link to={`/collections/${industrial.id}`} className="sr-btn">
                  Enter the industrial wing
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/site/qila-industries" className="sr-btn sr-btn-outline">
                  Open Qila Industries
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Curated worlds ───────────────────────────────────── */}
      <section className="sr-wrap pb-16 md:pb-24" aria-labelledby="curated-title">
        <div className="sr-sec-head">
          <div>
            <span className="sr-eyebrow">Curated selection · 5 websites each</span>
            <h2 id="curated-title" className="sr-sec-title">
              Step inside a few of our <span className="sr-italic">favourite</span> worlds.
            </h2>
          </div>
          <Link to="/categories" className="sr-btn sr-btn-outline sr-btn-sm shrink-0">
            View the full gallery
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="sr-bento">
          {/* Original flagship — restaurant */}
          <Link to={`/collections/${flagship.id}`} className="sr-world sr-world-main sr-bento-main">
            <div className="sr-frame sr-frame-dark">
              <ChromeBar url={`khdigital.showroom/collections/${flagship.id}`} tag="5 websites" />
              <div className="sr-frame-view">
                <img
                  src={flagship.previewImage}
                  alt={`${flagship.brandName} restaurant hero preview`}
                />
                <span className="sr-world-badge sr-world-badge-accent">
                  <Sparkles className="h-3 w-3" aria-hidden="true" /> Original flagship · 01
                </span>
              </div>
            </div>
            <div className="sr-world-body">
              <div>
                <p className="sr-world-eyebrow">
                  {flagship.number} · {flagship.categoryName} · 5 websites
                </p>
                <h3 className="sr-world-brand">{flagship.brandName}</h3>
                <p className="sr-world-desc">{flagship.shortDescription}</p>
                <ul className="sr-world-meta">
                  {flagship.features.slice(0, 3).map((f) => (
                    <li key={f}>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                  <li>Choose one of 5</li>
                </ul>
              </div>
              <span className="sr-card-arrow" aria-hidden="true">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          {/* Two stacked side previews */}
          <div className="sr-bento-side">
            {[hotel, industrial].map((cat) => (
              <Link key={cat.id} to={`/collections/${cat.id}`} className="sr-world sr-world-side">
                <div className="sr-frame">
                  <ChromeBar url={`khdigital.showroom/collections/${cat.id}`} tag="5 websites" />
                  <div className="sr-frame-view">
                    <img
                      src={cat.previewImage}
                      alt={`${cat.brandName} website preview`}
                      loading="lazy"
                    />
                    <span
                      className={`sr-world-badge ${
                        cat.id === 'industrial' ? 'sr-world-badge-gold' : ''
                      }`}
                    >
                      {cat.id === 'industrial' ? `New wing · ${cat.number}` : `${cat.number} · ${cat.group}`}
                    </span>
                  </div>
                </div>
                <div className="sr-world-body">
                  <div>
                    <p className="sr-world-eyebrow">{cat.categoryName}</p>
                    <h3 className="sr-world-brand">{cat.brandName}</h3>
                    <p className="sr-world-desc">{cat.shortDescription}</p>
                  </div>
                  <span className="sr-card-arrow" aria-hidden="true">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Four compact previews */}
          {lowCards.map((cat) => (
            <Link key={cat.id} to={`/collections/${cat.id}`} className="sr-world sr-world-low sr-bento-low">
              <div className="sr-frame">
                <ChromeBar url={`khdigital.showroom/collections/${cat.id}`} tag="5 sites" />
                <div className="sr-frame-view">
                  <img
                    src={cat.previewImage}
                    alt={`${cat.brandName} website preview`}
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="sr-world-body">
                <div>
                  <p className="sr-world-eyebrow">
                    {cat.number} · {categoryShort(cat.id, cat.categoryName)}
                  </p>
                  <h3 className="sr-world-brand">{cat.brandName}</h3>
                </div>
                <span className="sr-card-arrow" aria-hidden="true">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Five directions showcase (lazy: 64 concept configs) ── */}
      <div id="five-directions" style={{ scrollMarginTop: 76 }}>
        <Suspense fallback={<div style={{ minHeight: 560, background: '#14100c' }} aria-hidden="true" />}>
          <DirectionShowcase />
        </Suspense>
      </div>

      {/* ── Interactive Index ────────────────────────────────── */}
      <section className="sr-index-sec" aria-labelledby="index-title">
        <div className="sr-wrap sr-index-grid">
          <div className="sr-index-aside">
            <div className="sr-index-sticky">
              <span className="sr-eyebrow">The complete index · {CATEGORY_COUNT} × 5</span>
              <h2 id="index-title" className="sr-index-title">
                One studio. <span className="sr-italic">Every</span> kind of business.
              </h2>
              <p className="sr-index-copy">
                Hover or tap any line to preview its flagship brand. Every industry opens a chooser with
                five complete websites — four new concept directions and the flagship — each with its own
                navigation, hero, sections and working cart or enquiry flow.
              </p>

              <div className="sr-index-preview">
                <div className="sr-frame">
                  <ChromeBar url={`khdigital.showroom/collections/${active.id}`} tag="5 websites" />
                  <div className="sr-frame-view">
                    <img
                      key={active.id}
                      src={active.previewImage}
                      alt={`${active.brandName} preview`}
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="sr-index-preview-meta">
                  <div>
                    <p className="sr-index-kicker">
                      {active.number} · {active.categoryName} · 5 websites
                    </p>
                    <p className="sr-index-brand">{active.brandName}</p>
                    <p className="sr-index-blurb">{active.shortDescription}</p>
                  </div>
                  <Link to={`/collections/${active.id}`} className="sr-btn sr-btn-sm shrink-0">
                    Open 5 directions
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="sr-index-list">
              <div className="sr-index-listhead" aria-hidden="true">
                <span>No.</span>
                <span>Industry &amp; flagship brand</span>
                <span>Websites</span>
              </div>
              {SHOWROOM_CATEGORIES.map((cat, i) => (
                <Link
                  key={cat.id}
                  to={`/collections/${cat.id}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  className={`sr-index-row ${activeIndex === i ? 'is-active' : ''}`}
                >
                  <span className="sr-index-num">{cat.number}</span>
                  <span className="min-w-0">
                    <span className="sr-index-name">{cat.categoryName}</span>
                    <span className="sr-index-brandline">
                      {cat.brandName}
                      {cat.id === 'restaurant' ? ' · Original flagship' : ''}
                    </span>
                    <span className="sr-index-desc">{cat.shortDescription}</span>
                  </span>
                  <span className="sr-index-meta">
                    <span className="sr-index-sites">5 websites</span>
                    <span className="sr-index-arrow" aria-hidden="true">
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
      <section className="sr-section" aria-labelledby="why-title">
        <div className="sr-wrap">
          <div className="sr-why-grid">
            <div>
              <span className="sr-eyebrow">Not another template</span>
              <h2 id="why-title" className="sr-why-title">
                Designed like a brand. Built like a <span className="sr-italic">product.</span>
              </h2>
              <p className="sr-why-copy">
                The details that make a website feel expensive are not decoration. They are decisions —
                repeated consistently from the first headline to the final button. Here, those decisions are
                made eighty times over.
              </p>
              <Link to="/about" className="sr-btn sr-btn-outline mt-7">
                Our approach
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="sr-why-cards">
              {DIFFERENTIATORS.map(({ icon: Icon, title, text }, idx) => (
                <article key={title} className="sr-why-card">
                  <div className="sr-why-card-top">
                    <span className="sr-why-icon">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="sr-why-num">0{idx + 1}</span>
                  </div>
                  <h3 className="sr-why-card-title">{title}</h3>
                  <p className="sr-why-card-text">{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="sr-specs">
            {SPECS.map((s) => (
              <div key={s.label} className="sr-spec">
                <span className="sr-spec-num">
                  <em>{s.num}</em>
                </span>
                <span className="sr-spec-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section className="sr-process" aria-labelledby="process-title">
        <div className="sr-wrap">
          <div className="sr-sec-head">
            <div>
              <span className="sr-eyebrow">How it works</span>
              <h2 id="process-title" className="sr-sec-title">
                From first look to <span className="sr-italic">launch.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--sr-muted)]">
              A simple, direct process — no lengthy proposals, no jargon. You see real frontend work from
              day one.
            </p>
          </div>
          <div className="sr-steps">
            {STEPS.map((step) => (
              <article key={step.num} className="sr-step">
                <div className="sr-step-top">
                  <span className="sr-step-num">{step.num}</span>
                  <span className="sr-step-dot" aria-hidden="true" />
                </div>
                <h3 className="sr-step-title">{step.title}</h3>
                <p className="sr-step-text">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA band ─────────────────────────────────────────── */}
      <section className="sr-cta-sec">
        <div className="sr-wrap">
          <div className="sr-cta-panel">
            <div className="sr-cta-grid">
              <div>
                <span className="sr-cta-eyebrow">
                  <i aria-hidden="true" /> Your brand next?
                </span>
                <h2 className="sr-cta-title">
                  You already have a business worth talking about. Let’s give it a{' '}
                  <span className="sr-italic">home online.</span>
                </h2>
                <div className="sr-cta-actions">
                  <a
                    href={buildShowroomInquiryUrl('Custom Website Project')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sr-btn sr-btn-band"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                  <Link to="/contact" className="sr-btn sr-btn-ghost-band">
                    Prepare a project brief
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="sr-cta-contact-wrap">
                <a href={BUSINESS_CONTACT.phoneHref} className="sr-cta-contact tabular-nums">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {BUSINESS_CONTACT.phoneDisplay}
                </a>
                <a href={BUSINESS_CONTACT.emailHref} className="sr-cta-contact">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="break-all">{BUSINESS_CONTACT.email}</span>
                </a>
                <p className="sr-cta-city">{BUSINESS_CONTACT.city}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
