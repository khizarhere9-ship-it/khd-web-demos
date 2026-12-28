import React, { useState } from 'react';
import { Link, Route, Routes, useParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
  Plus,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { SiteFooter, SiteHeader, Marquee, SubPageHeader } from '../../shared/industry/IndustryKit';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const IMG = '/assets/industries/architecture';

const PROJECTS = [
  { slug: 'courtyard-house-k', name: 'Courtyard House K', type: 'Residential', year: '2026', city: 'Karachi', tone: '#383430', mat: 'Board-formed concrete, teak, travertine', img: 'house', note: 'A family house folded around a shaded central court, keeping the street face quiet and the interior open to sky.' },
  { slug: 'atelier-gallery-l', name: 'Atelier Gallery L', type: 'Commercial', year: '2026', city: 'Lahore', tone: '#6E6359', mat: 'Lime plaster, blackened steel', img: 'curves', note: 'A gallery and working atelier planned as a sequence of curved plaster volumes around a daylit spine.' },
  { slug: 'ridge-pavilion', name: 'Ridge Pavilion', type: 'Hospitality', year: '2025', city: 'Islamabad', tone: '#4C4A43', mat: 'Local sandstone, cedar soffits', img: 'pavilion', note: 'A low pavilion set against the ridge, its deep verandah shading tea terraces and evening gatherings.' },
  { slug: 'monolith-loft', name: 'Monolith Loft', type: 'Interior', year: '2025', city: 'Karachi', tone: '#262524', mat: 'Honed basalt, oak joinery', img: 'lounge', note: 'A compact urban loft organised by a single basalt plinth, with oak joinery concealed along the perimeter.' },
  { slug: 'brick-library', name: 'Brick Courtyard Library', type: 'Architecture', year: '2025', city: 'Lahore', tone: '#7D5C46', mat: 'Kiln brick, brushed brass', img: 'hero', note: 'A reading library built from kiln brick screens and cross-ventilated reading courts for long afternoons.' },
  { slug: 'quiet-spa-suite', name: 'Quiet Thermal Suite', type: 'Hospitality', year: '2025', city: 'Karachi', tone: '#8B7B6B', mat: 'Microcement, ash timber', img: 'bedroom-warm', note: 'A small thermal suite composed in soft microcement tones, aged ash and filtered daylight.' },
  { slug: 'glass-office-n', name: 'North Wing Studio', type: 'Commercial', year: '2024', city: 'Islamabad', tone: '#4F5254', mat: 'Acoustic felt, anodized aluminum', img: 'towers', note: 'A calm workplace wing with acoustic felt bays, anodized fins and a north-lit shared studio floor.' },
  { slug: 'terrace-residence', name: 'Terrace Residence', type: 'Residential', year: '2024', city: 'Lahore', tone: '#62564B', mat: 'Terrazzo, whitewashed masonry', img: 'facade', note: 'Stepped terraces step back from the street, giving each room a planted outdoor room of its own.' },
  { slug: 'raw-coffee-bar', name: 'Roastery Concept Bar', type: 'Interior', year: '2024', city: 'Karachi', tone: '#3A322C', mat: 'Walnut veneer, honed marble', img: 'salon', note: 'A compact roastery bar in walnut and veined marble, laid out around the ritual of the pour.' },
  { slug: 'garden-chapel', name: 'Garden Reflection Hall', type: 'Architecture', year: '2024', city: 'Islamabad', tone: '#5C5852', mat: 'Rammed earth, glass skylight', img: 'skyline', note: 'A quiet hall in rammed earth lit only from above, framing a single tree in its entrance court.' },
].map((p) => ({ ...p, image: `${IMG}/${p.img}.jpg` }));

const SERVICES = ['Architectural Design', 'Interior Architecture', 'Material Curation', 'Spatial Planning', 'Concept Visualization'];

const SERVICE_DETAIL: Record<string, { no: string; lead: string; body: string; deliverables: string[]; img: string }> = {
  'Architectural Design': {
    no: '01',
    lead: 'From site reading to a resolved building language.',
    body: 'We test massing, light and circulation together until a house, pavilion or workplace feels inevitable on its site. Each move is drawn, questioned and shown clearly.',
    deliverables: ['Site & climate reading', 'Massing options', 'Schematic design', 'Design development set'],
    img: 'house',
  },
  'Interior Architecture': {
    no: '02',
    lead: 'Rooms shaped by proportion, joinery and shadow.',
    body: 'Interiors are treated as architecture at close range: thresholds, ceiling heights, built-in joinery and the path of daylight are composed before finishes are chosen.',
    deliverables: ['Spatial layout', 'Joinery & built-ins', 'Ceiling & lighting plan', 'Finish schedules'],
    img: 'lounge',
  },
  'Material Curation': {
    no: '03',
    lead: 'Fewer materials, honestly detailed.',
    body: 'A tight material palette is selected for how it ages in local light and climate — board-formed concrete, lime plaster, teak, kiln brick, stone and unlacquered metal.',
    deliverables: ['Palette board', 'Physical samples list', 'Detailing ethos', 'Ageing & maintenance notes'],
    img: 'curves',
  },
  'Spatial Planning': {
    no: '04',
    lead: 'Clear plans that hold daily life well.',
    body: 'We map routines, guests, storage and service routes before committing to walls. Good planning is quiet — you feel it as ease, not as a diagram.',
    deliverables: ['Brief & adjacency study', 'Option plans', 'Circulation review', 'Furniture layouts'],
    img: 'pavilion',
  },
  'Concept Visualization': {
    no: '05',
    lead: 'Atmosphere communicated before construction.',
    body: 'Fictional visualisations and model studies show light, texture and proportion so clients can respond to the feeling of a space, not only its dimensions.',
    deliverables: ['Key interior views', 'Exterior studies', 'Material close-ups', 'Presentation booklet'],
    img: 'bedroom-warm',
  },
};

const STEPS = [
  { n: '01', title: 'Brief', lead: 'Listen before drawing.', text: 'We start with how you live or work, the site, light and the budget horizon. A short written brief aligns everyone before any form is proposed.' },
  { n: '02', title: 'Concept', lead: 'One clear spatial idea.', text: 'Massing, section and circulation are tested together through sketches, models and simple diagrams. We present one direction in depth and two alternates.' },
  { n: '03', title: 'Material', lead: 'Choose fewer things well.', text: 'A restrained palette is selected for texture, local availability and how it will weather. Samples are reviewed in the actual light of the site.' },
  { n: '04', title: 'Detail', lead: 'Resolve the junctions.', text: 'Door reveals, shadows gaps, joinery, lighting and thresholds are drawn so the built result keeps the calm of the concept. Fictional studio process — demonstration copy.' },
];

const NAV = [
  { label: 'Projects', to: '/architecture/projects' },
  { label: 'Services', to: '/architecture/services' },
  { label: 'Studio', to: '/architecture/studio' },
  { label: 'Process', to: '/architecture/process' },
  { label: 'Contact', to: '/architecture/contact' },
];

function ArchitectureHeader() {
  return (
    <SiteHeader
      brandName="Forme Studio"
      categoryName="Architecture & Interior Design"
      mark="architecture"
      homePath="/architecture"
      nav={NAV}
      announcement="Fictional Architecture & Interior Practice · 10 Concept Works · Material-Led Design"
      cta={{ label: 'Start a Project', to: '/architecture/contact' }}
      wordmarkClass="text-[19px] sm:text-[21px] font-bold uppercase tracking-[0.08em]"
    />
  );
}

function ArchitectureFooter() {
  return (
    <SiteFooter
      brandName="Forme Studio"
      categoryName="Architecture & Interior Design"
      mark="architecture"
      tagline="A fictional architecture and interior practice exploring material honesty, measured proportion and quiet volume across residential, hospitality, commercial and interior works."
      nav={[
        { label: 'Home', to: '/architecture' },
        { label: 'Projects (10)', to: '/architecture/projects' },
        { label: 'Services (5)', to: '/architecture/services' },
        { label: 'Process', to: '/architecture/process' },
      ]}
      secondaryNav={[
        { label: 'The Studio', to: '/architecture/studio' },
        { label: 'Contact', to: '/architecture/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Fictional architecture practice demonstration inside KH Digital Showroom. Projects, materials, years and descriptions are sample concept content. Stock imagery is illustrative and does not depict real Forme Studio work."
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function ArchitectureHome() {
  const [preview, setPreview] = useState(PROJECTS[0]);

  return (
    <div>
      {/* Hero with live index preview */}
      <section className="overflow-hidden">
        <div className="ik-wrap grid gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="ik-rise flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="ik-eyebrow"><span className="inline-block h-2 w-2 bg-[var(--ik-accent)]" aria-hidden="true" />Forme Studio · Fictional Practice · 2026</p>
              <h1 className="ik-display mt-6 text-[3.4rem] leading-[0.88] sm:text-[4.8rem] lg:text-[5.9rem]">
                Material
                <br />
                honesty &amp;
                <br />
                quiet
                <br />
                <span className="text-[var(--ik-accent-text)]">volume.</span>
              </h1>
              <p className="mt-7 max-w-md text-[15px] leading-relaxed ik-muted">
                Ten sample architecture and interior concepts built around concrete, timber, stone and light. Hover
                the project index to preview a work, then open any record for its palette and materials.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/architecture/projects" className="ik-btn ik-btn-lg">
                  View All 10 Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/architecture/services" className="ik-btn ik-btn-lg ik-btn-outline">Studio Services</Link>
              </div>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 border-t border-[var(--ik-line)] pt-5">
              {[
                ['10', 'Concept works'],
                ['05', 'Service areas'],
                ['03', 'Sample cities'],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="ik-display text-3xl leading-none tabular-nums">{n}</dt>
                  <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="ik-rise ik-rise-2 lg:col-span-7">
            <div className="overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]">
              <div className="relative">
                <img
                  key={preview.slug}
                  src={preview.image}
                  alt={`${preview.name} — sample ${preview.type.toLowerCase()} concept by Forme Studio`}
                  className="aspect-[16/11] w-full object-cover"
                />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="bg-[var(--ik-band)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-band-ink)]">Live index preview</span>
                  <span className="border border-white/35 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur">Sample concept</span>
                </div>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4 p-5 text-white sm:p-6" style={{ backgroundColor: preview.tone }}>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-80">{preview.type} · {preview.city} · {preview.year}</p>
                  <h2 className="ik-display mt-2 text-[2rem] leading-none sm:text-[2.4rem]">{preview.name}</h2>
                  <p className="mt-2 text-xs opacity-85">{preview.mat}</p>
                </div>
                <Link
                  to={`/architecture/projects/${preview.slug}`}
                  aria-label={`Open ${preview.name}`}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-white/40 bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-[#161616]"
                >
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-5 hidden items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] ik-muted lg:flex">
              <span className="inline-flex items-center gap-2"><ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />Hover or focus a row to preview</span>
              <span>Index 01 — 10</span>
            </div>
          </div>
        </div>

        {/* Index rows */}
        <div className="ik-wrap pb-14 lg:pb-20">
          <ul className="border-t border-[var(--ik-line)]">
            {PROJECTS.map((p, i) => (
              <li key={p.slug} className="border-b border-[var(--ik-line)]">
                <Link
                  to={`/architecture/projects/${p.slug}`}
                  onMouseEnter={() => setPreview(p)}
                  onFocus={() => setPreview(p)}
                  className={`group grid grid-cols-[44px_1fr_auto] items-center gap-4 py-4 transition-colors sm:grid-cols-[64px_1fr_180px_90px_44px] sm:py-5 ${
                    preview.slug === p.slug ? 'text-[var(--ik-accent-text)]' : ''
                  }`}
                >
                  <span className="text-[11px] font-bold tabular-nums ik-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ik-display text-[1.4rem] leading-none transition-transform duration-300 group-hover:translate-x-1.5 sm:text-[1.9rem]">{p.name}</span>
                  <span className="hidden text-[10px] font-bold uppercase tracking-[0.16em] ik-muted sm:block">{p.type}</span>
                  <span className="hidden text-[10px] font-bold uppercase tracking-[0.16em] ik-muted sm:block">{p.year} · {p.city}</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center border border-[var(--ik-line)] transition-colors group-hover:border-[var(--ik-accent)] group-hover:bg-[var(--ik-accent)] group-hover:text-[var(--ik-accent-ink)]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Marquee items={['Concrete', 'Teak', 'Travertine', 'Lime Plaster', 'Daylight', 'Proportion', 'Stone', 'Quiet Volume']} />

      {/* Practice statement */}
      <section className="ik-section">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="ik-eyebrow">The practice · Demo manifesto</p>
            <h2 className="ik-display mt-4 text-[2.6rem] leading-[0.95] sm:text-5xl">
              We shape silence <span className="text-[var(--ik-accent-text)]">before surface.</span>
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed sm:text-xl">
              Architecture begins where noise ends. Each Forme Studio concept is a fictional study in reducing the
              palette, clarifying the plan and letting one material meet another with honesty.
            </p>
            <div className="mt-8 grid gap-6 border-t border-[var(--ik-line)] pt-6 sm:grid-cols-3">
              {[
                ['01', 'Read the site', 'Sun path, breeze, street rhythm and existing trees are drawn before any massing.'],
                ['02', 'Draw the section', 'Ceiling height and threshold are tuned so rooms breathe without excess area.'],
                ['03', 'Detail the junction', 'Where concrete meets timber is where a building tells the truth.'],
              ].map(([n, t, d]) => (
                <div key={n}>
                  <span className="text-[11px] font-bold tabular-nums text-[var(--ik-accent-text)]">{n}</span>
                  <h3 className="ik-display mt-2 text-xl leading-tight">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed ik-muted">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected work mosaic */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow">Selected concepts · Fictional portfolio</p>
              <h2 className="ik-display mt-3 text-[2.5rem] leading-[0.94] sm:text-5xl">Four ways of building.</h2>
            </div>
            <Link to="/architecture/projects" className="ik-link shrink-0">Full project index <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PROJECTS.slice(0, 4).map((p, i) => (
              <Link
                key={p.slug}
                to={`/architecture/projects/${p.slug}`}
                className={`group relative overflow-hidden border border-[var(--ik-line)] ${i === 0 || i === 3 ? 'sm:col-span-2' : ''}`}
              >
                <img
                  src={p.image}
                  alt={`${p.name} — ${p.type} sample concept`}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${i === 0 || i === 3 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 text-white sm:p-8">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">{String(i + 1).padStart(2, '0')} · {p.type} · {p.city}</p>
                    <h3 className={`ik-display mt-2 leading-none ${i === 0 || i === 3 ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}>{p.name}</h3>
                    <p className="mt-2 text-xs text-white/75">{p.mat}</p>
                  </div>
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-white/40 bg-black/20 backdrop-blur transition-colors group-hover:bg-[var(--ik-accent)] group-hover:text-[var(--ik-accent-ink)]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services list preview */}
      <section className="ik-section">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="ik-eyebrow">What the studio does</p>
            <h2 className="ik-display mt-4 text-[2.6rem] leading-[0.94] sm:text-5xl">Five disciplines, one line of thought.</h2>
            <Link to="/architecture/services" className="ik-btn mt-7">Explore Services <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="lg:col-span-8">
            <div className="border-t border-[var(--ik-line)]">
              {SERVICES.map((s, i) => (
                <Link key={s} to="/architecture/services" className="group flex items-center justify-between gap-4 border-b border-[var(--ik-line)] py-5 transition-colors hover:text-[var(--ik-accent-text)]">
                  <span className="flex items-baseline gap-5">
                    <span className="text-[11px] font-bold tabular-nums ik-muted">{String(i + 1).padStart(2, '0')}</span>
                    <span className="ik-display text-[1.6rem] leading-none sm:text-[2rem]">{s}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">Commissions open (in this fictional studio)</p>
            <h2 className="ik-display mt-4 text-[3rem] leading-[0.9] sm:text-5xl lg:text-[4.4rem]">
              Bring us a site, a room or an <span className="text-[var(--ik-accent)]">idea.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <Link to="/architecture/contact" className="ik-btn ik-btn-lg ik-btn-paper w-full sm:w-auto">Start a Conversation <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <a
              href={buildDemoInquiryUrl('FORME STUDIO', 'Architecture & Interior Design')}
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
/*  Projects                                                                  */
/* -------------------------------------------------------------------------- */

function ArchitectureProjects() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Project index · 10 fictional concepts"
        title="Works in concrete, timber & light."
        lead="A sample portfolio across residential, hospitality, commercial, interiors and public architecture. Every project is a fictional concept — no built work is claimed."
      />
      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Link
              key={p.slug}
              to={`/architecture/projects/${p.slug}`}
              className={`group block overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)] ${i === 0 ? 'sm:col-span-2' : ''}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={`${p.name} — sample ${p.type.toLowerCase()} project`}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${i === 0 ? 'aspect-[16/8]' : 'aspect-[16/11]'}`}
                />
                <span className="absolute left-4 top-4 bg-[var(--ik-band)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-band-ink)]">
                  {String(i + 1).padStart(2, '0')} / 10
                </span>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">{p.type} · {p.city} · {p.year}</p>
                  <h2 className="ik-display mt-2 text-[2rem] leading-none sm:text-[2.4rem]">{p.name}</h2>
                  <p className="mt-2 text-xs ik-muted">{p.mat}</p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--ik-line)] transition-colors group-hover:border-[var(--ik-accent)] group-hover:bg-[var(--ik-accent)] group-hover:text-[var(--ik-accent-ink)]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-8 border-t border-[var(--ik-line)] pt-5 text-[11px] leading-relaxed ik-muted">
          All projects, materials, locations and years shown are sample concepts for demonstration. Imagery is
          illustrative stock photography, not built Forme Studio work.
        </p>
      </section>
    </div>
  );
}

function ArchitectureProjectDetail() {
  const { slug } = useParams();
  const p = PROJECTS.find((x) => x.slug === slug);

  if (!p) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Project index</p>
        <h1 className="ik-display mt-3 text-5xl">Concept not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm ik-muted">That project record is not part of this demo index.</p>
        <Link to="/architecture/projects" className="ik-btn mt-7">Back to Projects</Link>
      </div>
    );
  }

  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const galleryPool = ['living', 'bedroom', 'white-living', 'gallery', 'studio', 'curves'];
  const gallery = [galleryPool[idx % galleryPool.length], galleryPool[(idx + 2) % galleryPool.length]];

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/architecture" className="hover:text-[var(--ik-ink)]">Forme</Link>
          <span>/</span>
          <Link to="/architecture/projects" className="hover:text-[var(--ik-ink)]">Projects</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{p.name}</span>
        </div>
      </div>

      <section className="ik-wrap py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow">{p.type} · {p.city} · {p.year} · Sample Concept</p>
            <h1 className="ik-display mt-4 text-[3rem] leading-[0.9] sm:text-6xl lg:text-[4.8rem]">{p.name}</h1>
          </div>
          <div className="lg:col-span-4">
            <div className="border-l-2 pl-4" style={{ borderColor: p.tone }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Primary palette</p>
              <div className="mt-2 flex items-center gap-3">
                <span className="inline-block h-7 w-7 border border-[var(--ik-line)]" style={{ backgroundColor: p.tone }} aria-hidden="true" />
                <p className="text-sm font-semibold">{p.mat}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-9 overflow-hidden border border-[var(--ik-line)]">
          <img src={p.image} alt={`${p.name} — fictional ${p.type.toLowerCase()} concept`} className="aspect-[16/9] w-full object-cover" />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">Concept note</p>
            <p className="mt-4 text-xl leading-relaxed sm:text-2xl">{p.note}</p>
            <p className="mt-5 text-[15px] leading-relaxed ik-muted">
              This concept explores the dialogue between {p.mat.toLowerCase()}. The plan is organised around a clear
              threshold and a single generous moment of light, while service spaces are kept compact so primary rooms
              can remain calm. All drawings, areas and descriptions are fictional demonstration material.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {gallery.map((g, i) => (
                <div key={`${g}-${i}`} className="overflow-hidden border border-[var(--ik-line)]">
                  <img src={`${IMG}/${g}.jpg`} alt={`${p.name} illustrative detail ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-5 lg:sticky lg:top-28">
              <dl className="border border-[var(--ik-line)] bg-[var(--ik-surface)]">
                {[
                  ['Project type', p.type],
                  ['Location', `${p.city} (fictional)`],
                  ['Year', p.year],
                  ['Materials', p.mat],
                  ['Status', 'Concept study · Demo'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-5 border-b border-[var(--ik-line)] p-4 text-sm last:border-0 sm:p-5">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{k}</dt>
                    <dd className="text-right font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={buildDemoInquiryUrl(`FORME STUDIO (Project reference: ${p.name})`, 'Architecture & Interior Design')}
                target="_blank"
                rel="noopener noreferrer"
                className="ik-btn w-full"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" /> Discuss a Similar Project
              </a>
              <div className="border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Next concept</p>
                <Link to={`/architecture/projects/${next.slug}`} className="group mt-2 flex items-center justify-between gap-4">
                  <span className="ik-display text-2xl leading-none group-hover:text-[var(--ik-accent-text)]">{next.name}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

function ArchitectureServices() {
  return (
    <div>
      <SubPageHeader
        eyebrow="Studio services · 5 disciplines"
        title="From first sketch to final junction."
        lead="Five fictional service areas showing how Forme Studio approaches architecture and interiors. Scope and deliverables are sample demonstration copy."
      />
      <section className="ik-wrap py-12 md:py-16">
        <div className="space-y-5">
          {SERVICES.map((s) => {
            const d = SERVICE_DETAIL[s];
            return (
              <article key={s} className="grid overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] lg:grid-cols-12">
                <div className={`relative min-h-[220px] lg:col-span-4 ${SERVICES.indexOf(s) % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img src={`${IMG}/${d.img}.jpg`} alt={`${s} — illustrative sample image`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className={`p-6 sm:p-9 lg:col-span-8 ${SERVICES.indexOf(s) % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">Service {d.no}</p>
                      <h2 className="ik-display mt-2 text-[2rem] leading-none sm:text-[2.5rem]">{s}</h2>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Demo scope</span>
                  </div>
                  <p className="mt-4 text-lg font-medium">{d.lead}</p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed ik-muted">{d.body}</p>
                  <ul className="mt-6 grid gap-2.5 border-t border-[var(--ik-line)] pt-5 sm:grid-cols-2">
                    {d.deliverables.map((x) => (
                      <li key={x} className="flex items-start gap-2.5 text-sm">
                        <Plus className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6 sm:p-8">
          <div>
            <p className="ik-eyebrow">Curious how we work?</p>
            <h2 className="ik-display mt-2 text-3xl leading-none">Walk through the four-stage process.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/architecture/process" className="ik-btn">View Process <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/architecture/contact" className="ik-btn ik-btn-outline">Start a Project</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Studio                                                                    */
/* -------------------------------------------------------------------------- */

function ArchitectureStudio() {
  return (
    <div>
      <SubPageHeader
        eyebrow="The studio · Fictional practice profile"
        title="A small studio with long attention."
        lead="Forme Studio is a fictional architecture and interior practice inside KH Digital Showroom. This page is a demonstration profile — no real office, registration or built portfolio is claimed."
      />

      <section className="ik-wrap grid gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-7">
          <div className="overflow-hidden border border-[var(--ik-line)]">
            <img src={`${IMG}/studio.jpg`} alt="Forme Studio illustrative workspace" className="aspect-[16/10] w-full object-cover" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <img src={`${IMG}/white-living.jpg`} alt="Sample minimalist interior with daylight" loading="lazy" className="aspect-[4/3] w-full border border-[var(--ik-line)] object-cover" />
            <img src={`${IMG}/gallery.jpg`} alt="Sample gallery interior with natural light" loading="lazy" className="aspect-[4/3] w-full border border-[var(--ik-line)] object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-center md:col-span-5">
          <p className="ik-eyebrow">Why the studio exists</p>
          <h2 className="ik-display mt-3 text-[2.3rem] leading-[1.02] sm:text-4xl">
            Fewer gestures. <span className="text-[var(--ik-accent-text)]">Better rooms.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed ik-muted">
            The fictional practice was assembled around a simple question: what remains when decoration is removed?
            Our sample projects answer with clear plans, honest materials and carefully held light.
          </p>
          <ul className="mt-7 space-y-4 border-t border-[var(--ik-line)] pt-6">
            {[
              ['Measured restraint', 'A room should feel complete before the next object is added.'],
              ['Local material logic', 'Stone, brick, timber and plaster are chosen as they exist in the region.'],
              ['Close collaboration', 'Clients see each drawing and sample as the design develops, not after.'],
              ['Honest documentation', 'This is a fictional showcase; every project is clearly labelled sample content.'],
            ].map(([t, d]) => (
              <li key={t}>
                <h3 className="font-bold">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed ik-muted">{d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/architecture/projects" className="ik-btn">View Projects <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/architecture/process" className="ik-btn ik-btn-outline">Our Process</Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap grid gap-8 sm:grid-cols-3">
          {[
            ['10', 'Fictional concept works'],
            ['05', 'Service disciplines'],
            ['04', 'Process stages'],
          ].map(([n, l]) => (
            <div key={l} className="border-t border-[var(--ik-line)] pt-5">
              <p className="ik-display text-5xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] ik-muted">{l}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Process                                                                   */
/* -------------------------------------------------------------------------- */

function ArchitectureProcess() {
  return (
    <div>
      <SubPageHeader
        eyebrow="How we work · Fictional studio process"
        title="Four stages. No unnecessary layers."
        lead="A sample collaboration rhythm from first brief to resolved detail. The process description is demonstration copy for this fictional practice."
      />
      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          {STEPS.map((s, i) => (
            <article key={s.n} className="flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]">
              <div className="flex items-end justify-between gap-4 border-b border-[var(--ik-line)] p-6 sm:p-8">
                <div>
                  <p className="ik-eyebrow">Stage {s.n}</p>
                  <h2 className="ik-display mt-3 text-[2.6rem] leading-none sm:text-[3.2rem]">{s.title}</h2>
                </div>
                <span className="ik-display text-[4rem] leading-none text-[var(--ik-accent-text)] opacity-35 tabular-nums">{s.n}</span>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                <div>
                  <p className="text-lg font-semibold">{s.lead}</p>
                  <p className="mt-3 text-sm leading-relaxed ik-muted">{s.text}</p>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--ik-line)] pt-4 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">
                  <span>Phase 0{i + 1} of 04</span>
                  <span>{['Listening', 'Drawing', 'Choosing', 'Resolving'][i]}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border border-[var(--ik-line)] bg-[var(--ik-band)] p-7 text-[var(--ik-band-ink)] sm:p-9">
          <div>
            <p className="ik-eyebrow">Ready when you are</p>
            <h2 className="ik-display mt-2 text-3xl leading-none sm:text-4xl">Begin with a simple conversation.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/architecture/contact" className="ik-btn ik-btn-paper">Start a Project <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/architecture/services" className="ik-btn ik-btn-outline !border-white/25 !text-[var(--ik-band-ink)]">Review Services</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function ArchitectureContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [scope, setScope] = useState('Residential');
  const [note, setNote] = useState('');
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
        eyebrow="Contact · Studio enquiries (demo)"
        title="Bring us the site. We’ll bring the questions."
        lead="A fictional studio desk for residential, hospitality, commercial and interior concepts. Send a demo note or reach the showroom contact directly."
      />
      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="space-y-4 lg:col-span-5">
          <a href={BUSINESS_CONTACT.phoneHref} className="flex items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center border border-[var(--ik-line)]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-bold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>
          <a href={BUSINESS_CONTACT.emailHref} className="flex items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--ik-line)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>
          <div className="border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Studio hours (demo)</p>
            <p className="mt-2 text-sm">Monday – Friday · 10:00 AM – 6:00 PM PKT</p>
            <p className="mt-1 text-sm">Site visits by fictional appointment</p>
            <div className="mt-5 overflow-hidden border border-[var(--ik-line)]">
              <img src={`${IMG}/facade.jpg`} alt="Illustrative architectural facade study" loading="lazy" className="aspect-[16/9] w-full object-cover" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col items-start justify-center border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-7 sm:p-10">
              <CheckCircle2 className="h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5">Demo enquiry prepared</p>
              <h2 className="ik-display mt-3 text-4xl leading-[0.95] sm:text-5xl">Thank you, {name.split(' ')[0]}.</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Nothing was sent, stored or shared. Your sample {scope.toLowerCase()} enquiry is ready if you would
                like to continue the conversation on WhatsApp about a real architecture website.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildDemoInquiryUrl(`FORME STUDIO (${scope} enquiry: ${note.slice(0, 100)})`, 'Architecture & Interior Design')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ik-btn"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </a>
                <button type="button" onClick={() => setSent(false)} className="ik-btn ik-btn-outline">Write Another</button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
              <p className="ik-eyebrow">Project enquiry (demo)</p>
              <h2 className="ik-display mt-3 text-3xl leading-none sm:text-4xl">Tell us what you have in mind.</h2>
              {err && <p role="alert" className="mt-5 border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">{err}</p>}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ar-name" className="ik-label">Your name *</label>
                  <input id="ar-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Zainab Ahmed" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="ar-phone" className="ik-label">Pakistani mobile *</label>
                  <input id="ar-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="ar-scope" className="ik-label">Project scope</label>
                <select id="ar-scope" value={scope} onChange={(e) => setScope(e.target.value)} className="ik-input">
                  {['Residential', 'Hospitality', 'Commercial', 'Interior', 'Material Curation', 'Concept Visualization'].map((x) => <option key={x}>{x}</option>)}
                </select>
              </div>
              <div className="mt-5">
                <label htmlFor="ar-note" className="ik-label">A few lines about the project</label>
                <textarea id="ar-note" rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Site, approximate size, timeline, mood..." className="ik-input resize-y" />
              </div>
              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">Prepare Demo Enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">Demonstration only — no message is transmitted or stored.</p>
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

export default function ArchitectureIndustryRoute() {
  return (
    <IndustryShell brandId="architecture" brandName="FORME STUDIO" categoryName="Architecture & Interior Design">
      <ArchitectureHeader />
      <main>
        <Routes>
          <Route index element={<ArchitectureHome />} />
          <Route path="projects" element={<ArchitectureProjects />} />
          <Route path="projects/:slug" element={<ArchitectureProjectDetail />} />
          <Route path="services" element={<ArchitectureServices />} />
          <Route path="studio" element={<ArchitectureStudio />} />
          <Route path="process" element={<ArchitectureProcess />} />
          <Route path="contact" element={<ArchitectureContact />} />
        </Routes>
      </main>
      <ArchitectureFooter />
    </IndustryShell>
  );
}
