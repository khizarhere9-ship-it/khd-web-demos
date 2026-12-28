import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { SiteFooter, SiteHeader, Marquee } from '../../shared/industry/IndustryKit';
import { formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

/* -------------------------------------------------------------------------- */
/*  Data (exports preserved from the original salon module)                   */
/* -------------------------------------------------------------------------- */

export const SALON_SERVICES = [
  { slug: 'signature-haircut', name: 'Signature Precision Haircut', cat: 'Hair', dur: '45 min', price: 3500 },
  { slug: 'blowout-gloss', name: 'Editorial Blowout & Gloss', cat: 'Hair', dur: '50 min', price: 4200 },
  { slug: 'balayage-color', name: 'Soft Balayage Color', cat: 'Color', dur: '150 min', price: 18500 },
  { slug: 'keratin-ritual', name: 'Smoothing Keratin Ritual', cat: 'Treatments', dur: '120 min', price: 16000 },
  { slug: 'scalp-spa', name: 'Botanical Scalp Spa', cat: 'Treatments', dur: '60 min', price: 5800 },
  { slug: 'hydra-facial', name: 'Radiant Hydra Facial', cat: 'Facial', dur: '60 min', price: 7500 },
  { slug: 'vitamin-c-glow', name: 'Vitamin C Brightening Facial', cat: 'Facial', dur: '55 min', price: 6800 },
  { slug: 'classic-barber-cut', name: 'Classic Barber Taper', cat: 'Barber', dur: '40 min', price: 2400 },
  { slug: 'hot-towel-shave', name: 'Hot Towel Straight Shave', cat: 'Barber', dur: '35 min', price: 2200 },
  { slug: 'beard-sculpt', name: 'Beard Sculpt & Oil Care', cat: 'Barber', dur: '30 min', price: 1800 },
  { slug: 'soft-glam-makeup', name: 'Soft Glam Makeup', cat: 'Beauty', dur: '75 min', price: 12000 },
  { slug: 'evening-updo', name: 'Evening Chignon Updo', cat: 'Beauty', dur: '60 min', price: 6500 },
  { slug: 'gel-manicure', name: 'Minimalist Gel Manicure', cat: 'Nails', dur: '50 min', price: 3200 },
  { slug: 'spa-pedicure', name: 'Warm Stone Spa Pedicure', cat: 'Nails', dur: '60 min', price: 4200 },
  { slug: 'brow-lamination', name: 'Brow Lamination & Tint', cat: 'Beauty', dur: '45 min', price: 4500 },
  { slug: 'bridal-trial', name: 'Bridal Look Consultation', cat: 'Beauty', dur: '90 min', price: 9500 },
];

export const SALON_TEAM = [
  { slug: 'ayesha-noor', name: 'Ayesha Noor', role: 'Creative Hair Director (Demo)', spec: 'Precision cutting & editorial styling' },
  { slug: 'zain-malik', name: 'Zain Malik', role: 'Master Barber (Demo)', spec: 'Classic tapers & hot-towel grooming' },
  { slug: 'hira-kamran', name: 'Hira Kamran', role: 'Lead Colorist (Demo)', spec: 'Dimensional balayage & glossing' },
  { slug: 'sana-rizvi', name: 'Sana Rizvi', role: 'Skin Specialist (Demo)', spec: 'Restorative facials & scalp rituals' },
  { slug: 'mehak-ali', name: 'Mehak Ali', role: 'Makeup Artist (Demo)', spec: 'Soft glam & bridal consultations' },
  { slug: 'omar-farooq', name: 'Omar Farooq', role: 'Senior Stylist (Demo)', spec: 'Texture shaping & keratin therapy' },
];

export const SALON_PACKAGES = [
  { name: 'Weekend Refresh', price: 9800, items: ['Precision Haircut', 'Botanical Scalp Spa', 'Editorial Blowout'] },
  { name: 'Gentleman Grooming Edit', price: 5800, items: ['Classic Barber Taper', 'Hot Towel Shave', 'Beard Sculpt'] },
  { name: 'Evening Ready Suite', price: 18500, items: ['Soft Glam Makeup', 'Evening Updo', 'Gel Manicure'] },
];

/* -------------------------------------------------------------------------- */
/*  Editorial media maps (verified local assets)                              */
/* -------------------------------------------------------------------------- */

const IMG = '/assets/industries/salon';

const SERVICE_IMG: Record<string, string> = {
  Hair: `${IMG}/styling.jpg`,
  Color: `${IMG}/glam.jpg`,
  Treatments: `${IMG}/massage.jpg`,
  Facial: `${IMG}/facial.jpg`,
  Barber: `${IMG}/barber.jpg`,
  Beauty: `${IMG}/makeup.jpg`,
  Nails: `${IMG}/nails.jpg`,
};

const TEAM_IMG: Record<string, string> = {
  'ayesha-noor': `${IMG}/styling.jpg`,
  'zain-malik': `${IMG}/fade.jpg`,
  'hira-kamran': `${IMG}/glam.jpg`,
  'sana-rizvi': `${IMG}/facial.jpg`,
  'mehak-ali': `${IMG}/makeup.jpg`,
  'omar-farooq': `${IMG}/barber.jpg`,
};

const GALLERY = [
  { img: `${IMG}/styling.jpg`, title: 'Hair Direction', sub: 'Cutting floor' },
  { img: `${IMG}/barber.jpg`, title: 'Barber Suite', sub: 'Hot towel chairs' },
  { img: `${IMG}/facial.jpg`, title: 'Skin Ritual', sub: 'Facial room' },
  { img: `${IMG}/glam.jpg`, title: 'Colour Bar', sub: 'Balayage & gloss' },
  { img: `${IMG}/makeup.jpg`, title: 'Bridal Room', sub: 'Occasion artistry' },
  { img: `${IMG}/massage.jpg`, title: 'Botanical Lounge', sub: 'Scalp & body' },
  { img: `${IMG}/nails.jpg`, title: 'Nail Atelier', sub: 'Manicure bar' },
  { img: `${IMG}/mirrors.jpg`, title: 'The Salon Floor', sub: 'Light-filled mirrors' },
  { img: `${IMG}/studio.jpg`, title: 'Private Studio', sub: 'Quiet appointments' },
  { img: `${IMG}/fade.jpg`, title: 'Classic Taper', sub: 'Grooming detail' },
  { img: `${IMG}/brick.jpg`, title: 'Warm Brick Walls', sub: 'Heritage interior' },
  { img: `${IMG}/hero.jpg`, title: 'The Atrium', sub: 'Arrival lounge' },
];

const CATEGORIES = ['All', 'Hair', 'Color', 'Treatments', 'Facial', 'Barber', 'Beauty', 'Nails'];
const SLOTS = ['11:00 AM', '12:30 PM', '2:00 PM', '4:00 PM', '5:30 PM', '7:00 PM'];

/* -------------------------------------------------------------------------- */
/*  Shared chrome                                                             */
/* -------------------------------------------------------------------------- */

const NAV = [
  { label: 'Services', to: '/salon/services' },
  { label: 'Team', to: '/salon/team' },
  { label: 'Packages', to: '/salon/packages' },
  { label: 'Gallery', to: '/salon/gallery' },
];
const SECONDARY = [
  { label: 'About', to: '/salon/about' },
  { label: 'Contact', to: '/salon/contact' },
];

function SalonHeader() {
  return (
    <SiteHeader
      brandName="Maison Éclat"
      categoryName="Salon, Barber & Beauty"
      mark="salon"
      homePath="/salon"
      nav={NAV}
      secondaryNav={SECONDARY}
      center
      announcement="Now Booking Demo Appointments · 16 Rituals · 6 Specialists · Fictional Showcase"
      cta={{ label: 'Book a Visit', to: '/salon/booking' }}
      wordmarkClass="text-[22px] sm:text-[25px] tracking-[0.2em]"
    />
  );
}

function SalonFooter() {
  return (
    <SiteFooter
      brandName="Maison Éclat"
      categoryName="Salon, Barber & Beauty"
      mark="salon"
      tagline="A fictional beauty atelier composed around unhurried rituals, warm brick rooms and modern craft — built as a living frontend demonstration."
      nav={[
        { label: 'Home', to: '/salon' },
        { label: 'Services Menu (16)', to: '/salon/services' },
        { label: 'Specialists', to: '/salon/team' },
        { label: 'Curated Packages', to: '/salon/packages' },
        { label: 'Gallery', to: '/salon/gallery' },
        { label: 'Book a Demo Visit', to: '/salon/booking' },
      ]}
      secondaryNav={[
        { label: 'About the Maison', to: '/salon/about' },
        { label: 'Contact & Hours', to: '/salon/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Fictional salon demonstration built for KH Digital Showroom. All services, stylists, durations and PKR prices are sample data."
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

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
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="ik-eyebrow">{eyebrow}</p>
        <h2 className="ik-display mt-3 text-[2.5rem] leading-[1.02] sm:text-5xl lg:text-[3.6rem]">{title}</h2>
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

function ServiceRow({ slug, index }: { slug: string; index: number }) {
  const service = SALON_SERVICES.find((s) => s.slug === slug)!;
  return (
    <Link
      to={`/salon/services/${service.slug}`}
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-[var(--ik-line)] py-5 transition-colors first:border-t sm:gap-6 sm:py-6"
    >
      <span className="ik-display text-lg text-[var(--ik-accent-text)] tabular-nums sm:text-xl">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-bold tracking-tight transition-colors group-hover:text-[var(--ik-accent-text)] sm:text-lg">
          {service.name}
        </span>
        <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.16em] ik-muted">
          {service.cat} · {service.dur}
        </span>
      </span>
      <span className="flex items-center gap-3 sm:gap-5">
        <span className="text-sm font-bold tabular-nums sm:text-base">{formatPKR(service.price)}</span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ik-line)] transition-all group-hover:border-[var(--ik-accent)] group-hover:bg-[var(--ik-accent)] group-hover:text-[var(--ik-accent-ink)]">
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function SalonHome() {
  const signatureSlugs = [
    'signature-haircut',
    'balayage-color',
    'hydra-facial',
    'classic-barber-cut',
    'soft-glam-makeup',
    'gel-manicure',
  ];

  return (
    <div>
      {/* ── Editorial hero ── */}
      <section className="relative overflow-hidden">
        <div className="ik-wrap grid items-center gap-12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="ik-rise lg:col-span-6">
            <p className="ik-eyebrow">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Hair · Barber · Skin · Beauty
            </p>
            <h1 className="ik-display mt-6 text-[3.3rem] leading-[0.94] sm:text-[4.6rem] lg:text-[5.4rem]">
              Unhurried rituals,
              <br />
              <span className="italic text-[var(--ik-accent-text)]">modern</span> craft.
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed ik-muted">
              A quiet ivory townhouse of hair, skin and grooming rooms — where appointments breathe, mirrors
              flatter, and every detail is composed with care. This is a fictional salon demonstration.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/salon/booking" className="ik-btn ik-btn-lg">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Start Booking
              </Link>
              <Link to="/salon/services" className="ik-btn ik-btn-lg ik-btn-outline">
                View the Menu
              </Link>
            </div>
            <dl className="mt-11 grid max-w-lg grid-cols-3 gap-6 border-t border-[var(--ik-line)] pt-6">
              {[
                ['16', 'Curated rituals'],
                ['06', 'Demo specialists'],
                ['04', 'Booking steps'],
              ].map(([num, label]) => (
                <div key={label}>
                  <dt className="ik-display text-[34px] leading-none">{num}</dt>
                  <dd className="mt-2 text-[10.5px] font-bold uppercase tracking-[0.18em] ik-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="ik-rise ik-rise-2 relative lg:col-span-6">
            <div className="relative mx-auto w-[88%] max-w-[460px]">
              <div className="overflow-hidden rounded-t-[999px] rounded-b-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] shadow-[0_44px_90px_-52px_rgba(64,32,36,0.55)]">
                <img
                  src={`${IMG}/hero.jpg`}
                  alt="Maison Éclat salon interior with warm light and styling chairs"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-4 w-[44%] overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-1.5 shadow-[0_28px_50px_-30px_rgba(64,32,36,0.5)] sm:-left-10">
                <img
                  src={`${IMG}/glam.jpg`}
                  alt="Editorial colour and gloss styling at Maison Éclat"
                  className="aspect-[3/4] w-full rounded-[1px] object-cover"
                />
              </div>
              <div className="absolute -right-4 top-16 hidden rotate-90 text-[10px] font-bold uppercase tracking-[0.34em] ik-muted xl:block">
                Maison Éclat — Est. Demo
              </div>
              <div className="absolute -top-3 right-6 rounded-full border border-[var(--ik-line)] bg-[var(--ik-surface)] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] shadow-sm">
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--ik-accent)]" />
                Appointments Open
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={['Precision Hair', 'Soft Colour', 'Barber Craft', 'Skin Rituals', 'Occasion Beauty']} />

      {/* ── Signature menu ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="The ritual menu"
            title={
              <>
                Six signatures, <span className="italic text-[var(--ik-accent-text)]">composed</span> slowly.
              </>
            }
            link="/salon/services"
            linkLabel="All 16 services"
          />
          <div className="mt-10 grid gap-x-14 lg:grid-cols-2">
            {signatureSlugs.map((slug, i) => (
              <ServiceRow key={slug} slug={slug} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Packages on dark band ── */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Pared-back indulgence</p>
              <h2 className="ik-display mt-3 text-[2.5rem] leading-none sm:text-5xl">
                Curated <span className="italic">packages.</span>
              </h2>
            </div>
            <Link to="/salon/packages" className="ik-btn ik-btn-paper shrink-0">
              Compare Packages
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {SALON_PACKAGES.map((p, idx) => (
              <div
                key={p.name}
                className={`flex flex-col justify-between rounded-[var(--ik-radius)] border p-7 ${
                  idx === 2 ? 'border-[var(--ik-accent-2)] bg-white/[0.06]' : 'border-white/15'
                }`}
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-55">
                    Edit 0{idx + 1}
                  </p>
                  <h3 className="ik-display mt-3 text-[2rem] leading-none">{p.name}</h3>
                  <p className="mt-3 text-xl font-semibold text-[var(--ik-accent-2)] tabular-nums">
                    {formatPKR(p.price)}
                    <span className="ml-2 text-[10px] font-bold uppercase tracking-[0.16em] opacity-60">Demo</span>
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm opacity-80">
                    {p.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="inline-block h-1 w-1 rounded-full bg-[var(--ik-accent-2)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to="/salon/booking"
                  className="mt-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-2)]"
                >
                  Reserve this edit <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team preview ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="The hands behind the chair"
            title={
              <>
                Meet the <span className="italic text-[var(--ik-accent-text)]">specialists.</span>
              </>
            }
            link="/salon/team"
            linkLabel="Full team"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {SALON_TEAM.slice(0, 3).map((member) => (
              <Link key={member.slug} to={`/salon/team/${member.slug}`} className="group">
                <div className="overflow-hidden rounded-t-[999px] rounded-b-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
                  <img
                    src={TEAM_IMG[member.slug]}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                  />
                </div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">
                      {member.role}
                    </p>
                    <h3 className="ik-display mt-1.5 text-[1.9rem] leading-none">{member.name}</h3>
                    <p className="mt-1.5 text-xs ik-muted">{member.spec}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery preview ── */}
      <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface)] py-16 md:py-24">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="Inside the townhouse"
            title={
              <>
                Rooms made for <span className="italic text-[var(--ik-accent-text)]">stillness.</span>
              </>
            }
            link="/salon/gallery"
            linkLabel="Full gallery"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-12">
            <Link to="/salon/gallery" className="group relative col-span-2 overflow-hidden rounded-[var(--ik-radius)] lg:col-span-6 lg:row-span-2">
              <img src={`${IMG}/mirrors.jpg`} alt="Light-filled salon floor with mirrors" loading="lazy" className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] lg:aspect-[4/5]" />
              <span className="absolute bottom-4 left-4 rounded-full bg-black/45 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">The Salon Floor</span>
            </Link>
            {[
              { img: `${IMG}/barber.jpg`, label: 'Barber Suite' },
              { img: `${IMG}/facial.jpg`, label: 'Skin Room' },
              { img: `${IMG}/makeup.jpg`, label: 'Bridal Room' },
              { img: `${IMG}/massage.jpg`, label: 'Botanical Lounge' },
            ].map((g) => (
              <Link key={g.label} to="/salon/gallery" className="group relative overflow-hidden rounded-[var(--ik-radius)] lg:col-span-3">
                <img src={g.img} alt={g.label} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">{g.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <div className="grid items-center gap-8 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-8">
              <p className="ik-eyebrow">Your chair is waiting</p>
              <h2 className="ik-display mt-4 text-3xl leading-[0.98] sm:text-5xl">
                Begin with a quiet <span className="italic text-[var(--ik-accent-text)]">consultation.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed ik-muted">
                Try the four-step demo booking, or ask us to build a salon website this considered for your own
                studio, chairs and team.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <Link to="/salon/booking" className="ik-btn w-full">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a Demo Visit
              </Link>
              <a
                href={buildDemoInquiryUrl('MAISON ÉCLAT', 'Salon, Barber & Beauty')}
                target="_blank"
                rel="noopener noreferrer"
                className="ik-btn ik-btn-outline w-full"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Request This Website
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

function SalonServices() {
  const [cat, setCat] = useState('All');
  const list = cat === 'All' ? SALON_SERVICES : SALON_SERVICES.filter((s) => s.cat === cat);

  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Service menu · {SALON_SERVICES.length} rituals</p>
          <h1 className="ik-display mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">
            Everything we do, <span className="italic text-[var(--ik-accent-text)]">slowly.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Filter by ritual family, then open any service for the full description and a direct link into the
            demo booking flow. All durations and PKR prices are illustrative.
          </p>
        </div>
      </section>

      <section className="ik-wrap py-10 md:py-14">
        <div className="flex flex-wrap items-center gap-2">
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
                {c === 'All' ? SALON_SERVICES.length : SALON_SERVICES.filter((s) => s.cat === c).length}
              </span>
            </button>
          ))}
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] ik-muted" role="status">
          Showing {list.length} of {SALON_SERVICES.length} rituals
        </p>

        <div className="mt-4 grid gap-x-14 lg:grid-cols-2">
          {list.map((s, i) => (
            <ServiceRow key={s.slug} slug={s.slug} index={i} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
          <div>
            <p className="ik-eyebrow">Not sure what to choose?</p>
            <h2 className="ik-display mt-2 text-3xl leading-none">Let a specialist guide the ritual.</h2>
          </div>
          <Link to="/salon/booking" className="ik-btn">
            Open Booking <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function SalonServiceDetail() {
  const { slug } = useParams();
  const service = SALON_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Unavailable</p>
        <h1 className="ik-display mt-3 text-5xl">Service not found</h1>
        <Link to="/salon/services" className="ik-btn mt-7">Back to the menu</Link>
      </div>
    );
  }

  const related = SALON_SERVICES.filter((s) => s.cat === service.cat && s.slug !== service.slug).slice(0, 3);
  const specialists = SALON_TEAM.slice(0, 3);

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/salon" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/salon/services" className="hover:text-[var(--ik-ink)]">Services</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{service.name}</span>
        </div>
      </div>

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-t-[999px] rounded-b-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
            <img
              src={SERVICE_IMG[service.cat]}
              alt={`${service.name} at Maison Éclat`}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="ik-eyebrow">{service.cat} ritual · Demo service</p>
          <h1 className="ik-display mt-4 text-[3rem] leading-[0.94] sm:text-6xl">{service.name}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-[var(--ik-line)] py-5">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <Clock className="h-4 w-4 text-[var(--ik-accent-text)]" aria-hidden="true" />
              {service.dur}
            </span>
            <span className="text-sm font-bold tabular-nums">{formatPKR(service.price)} <span className="text-xs font-medium ik-muted">(Demo)</span></span>
          </div>
          <p className="mt-6 text-[15px] leading-relaxed ik-muted">
            Every appointment begins with a short consultation so the ritual is shaped around your hair texture,
            skin comfort and the occasion. Expect a calm room, considered products and a finish that feels like
            you — only more rested. This description is sample demonstration copy.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {[
              'Private consultation before every ritual',
              'Premium demo product menu',
              'Complimentary herbal tea service',
              'Sample aftercare guidance card',
            ].map((line) => (
              <li key={line} className="flex items-center gap-2.5 text-sm">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--ik-accent)]" />
                {line}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={`/salon/booking?service=${service.slug}`} className="ik-btn ik-btn-lg">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book This Ritual
            </Link>
            <Link to="/salon/packages" className="ik-btn ik-btn-lg ik-btn-outline">
              View Packages
            </Link>
          </div>

          <div className="mt-10 border-t border-[var(--ik-line)] pt-6">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] ik-muted">Recommended with</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {specialists.map((t) => (
                <Link key={t.slug} to={`/salon/team/${t.slug}`} className="ik-chip">
                  {t.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface)] py-14 md:py-20">
          <div className="ik-wrap">
            <SectionTitle
              eyebrow={`More ${service.cat.toLowerCase()} rituals`}
              title={
                <>
                  Pair it <span className="italic text-[var(--ik-accent-text)]">thoughtfully.</span>
                </>
              }
              link="/salon/services"
              linkLabel="Back to menu"
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {related.map((s) => (
                <Link key={s.slug} to={`/salon/services/${s.slug}`} className="group overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-bg)] transition-colors hover:border-[var(--ik-accent)]">
                  <div className="overflow-hidden">
                    <img src={SERVICE_IMG[s.cat]} alt={s.name} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-text)]">{s.cat} · {s.dur}</p>
                    <h3 className="ik-display mt-2 text-2xl leading-none">{s.name}</h3>
                    <p className="mt-3 text-sm font-bold tabular-nums">{formatPKR(s.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Team                                                                      */
/* -------------------------------------------------------------------------- */

function SalonTeam() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">The atelier team · Fictional profiles</p>
          <h1 className="ik-display mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">
            Artists of the <span className="italic text-[var(--ik-accent-text)]">house.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Six demo specialists across hair, colour, barbering, skin and occasion artistry. Open a profile to
            see their craft focus and begin a booking with them.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-x-6 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-3 md:py-20">
        {SALON_TEAM.map((t, idx) => (
          <Link key={t.slug} to={`/salon/team/${t.slug}`} className="group">
            <div className={`overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] ${idx % 3 === 1 ? 'rounded-t-[999px]' : ''}`}>
              <img
                src={TEAM_IMG[t.slug]}
                alt={`${t.name} — ${t.role}`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">{t.role}</p>
                <h2 className="ik-display mt-1.5 text-[2rem] leading-none">{t.name}</h2>
                <p className="mt-2 text-sm ik-muted">{t.spec}</p>
              </div>
              <span className="ik-display text-lg text-[var(--ik-accent-text)] tabular-nums">0{idx + 1}</span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}

function SalonTeamDetail() {
  const { slug } = useParams();
  const member = SALON_TEAM.find((t) => t.slug === slug);

  if (!member) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Unavailable</p>
        <h1 className="ik-display mt-3 text-5xl">Specialist not found</h1>
        <Link to="/salon/team" className="ik-btn mt-7">Back to team</Link>
      </div>
    );
  }

  const others = SALON_TEAM.filter((t) => t.slug !== member.slug).slice(0, 3);

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/salon" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/salon/team" className="hover:text-[var(--ik-ink)]">Team</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{member.name}</span>
        </div>
      </div>

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-t-[999px] rounded-b-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
            <img src={TEAM_IMG[member.slug]} alt={`${member.name} — ${member.role}`} className="aspect-[4/5] w-full object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="ik-eyebrow">{member.role}</p>
          <h1 className="ik-display mt-4 text-[3.2rem] leading-[0.92] sm:text-6xl">{member.name}</h1>
          <p className="mt-5 text-lg font-semibold text-[var(--ik-accent-text)]">{member.spec}</p>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Known for a calm, consultative chair-side manner, {member.name.split(' ')[0]} shapes every appointment
            around natural texture, face geometry and the client&apos;s real routine. This is a fictional
            demonstration profile — no real certifications or employment history are claimed.
          </p>
          <dl className="mt-8 grid max-w-lg grid-cols-3 gap-5 border-y border-[var(--ik-line)] py-5">
            {[
              ['08+', 'Demo yrs craft'],
              ['4.9', 'Sample rating'],
              ['PKR', 'Sample rates'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="ik-display text-3xl leading-none">{n}</dt>
                <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{l}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={`/salon/booking?stylist=${member.slug}`} className="ik-btn ik-btn-lg">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book with {member.name.split(' ')[0]}
            </Link>
            <Link to="/salon/team" className="ik-btn ik-btn-lg ik-btn-outline">All Specialists</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface)] py-14 md:py-20">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="More of the house"
            title={
              <>
                Other <span className="italic text-[var(--ik-accent-text)]">hands.</span>
              </>
            }
            link="/salon/team"
            linkLabel="View everyone"
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {others.map((t) => (
              <Link key={t.slug} to={`/salon/team/${t.slug}`} className="group">
                <div className="overflow-hidden rounded-t-[999px] rounded-b-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
                  <img src={TEAM_IMG[t.slug]} alt={t.name} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]" />
                </div>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-text)]">{t.role}</p>
                <h3 className="ik-display mt-1 text-2xl">{t.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Packages                                                                  */
/* -------------------------------------------------------------------------- */

function SalonPackages() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Curated edits · Demo pricing</p>
          <h1 className="ik-display mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">
            A little of everything, <span className="italic text-[var(--ik-accent-text)]">beautifully.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Three composed visits that pair our most-loved rituals. Book any package as-is and the team will
            sequence the appointments around your schedule.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-6 py-14 lg:grid-cols-3 md:py-20">
        {SALON_PACKAGES.map((p, idx) => (
          <div
            key={p.name}
            className={`flex flex-col justify-between rounded-[var(--ik-radius)] border p-7 sm:p-8 ${
              idx === 1
                ? 'border-transparent bg-[var(--ik-band)] text-[var(--ik-band-ink)]'
                : 'border-[var(--ik-line)] bg-[var(--ik-surface)]'
            }`}
          >
            <div>
              <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${idx === 1 ? 'text-[var(--ik-accent-2)]' : 'text-[var(--ik-accent-text)]'}`}>
                {idx === 1 ? 'Most requested · Demo' : `Edit 0${idx + 1}`}
              </p>
              <h2 className="ik-display mt-4 text-[2.4rem] leading-[0.95]">{p.name}</h2>
              <p className={`mt-4 text-3xl font-semibold tabular-nums ${idx === 1 ? 'text-[var(--ik-accent-2)]' : 'text-[var(--ik-ink)]'}`}>
                {formatPKR(p.price)}
              </p>
              <p className={`mt-1 text-[11px] uppercase tracking-[0.16em] ${idx === 1 ? 'opacity-60' : 'ik-muted'}`}>
                Sample package total
              </p>
              <ul className={`mt-7 space-y-3 text-sm ${idx === 1 ? 'opacity-85' : ''}`}>
                {p.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 border-b border-dashed border-current/20 pb-3">
                    <span className={`inline-block h-1.5 w-1.5 rounded-full ${idx === 1 ? 'bg-[var(--ik-accent-2)]' : 'bg-[var(--ik-accent)]'}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-9 space-y-3">
              <Link to="/salon/booking" className={`ik-btn w-full ${idx === 1 ? 'ik-btn-paper' : ''}`}>
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book This Edit
              </Link>
              <a
                href={buildDemoInquiryUrl(`MAISON ÉCLAT (${p.name})`, 'Salon, Barber & Beauty')}
                target="_blank"
                rel="noopener noreferrer"
                className={`ik-btn w-full ${idx === 1 ? 'ik-btn-outline !border-white/25 !text-[var(--ik-band-ink)]' : 'ik-btn-outline'}`}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Ask About It
              </a>
            </div>
          </div>
        ))}
      </section>

      <section className="border-t border-[var(--ik-line)] py-14 md:py-20">
        <div className="ik-wrap grid gap-8 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-7">
            <p className="ik-eyebrow">Occasions & bridal parties</p>
            <h2 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">
              Planning a <span className="italic text-[var(--ik-accent-text)]">celebration?</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed ik-muted">
              We can compose private-hire edits for brides, grooms and family — hair, makeup and nails sequenced
              across one unhurried morning.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-3 lg:col-span-5">
            <Link to="/salon/booking" className="ik-btn w-full">Request a Party Quote</Link>
            <Link to="/salon/contact" className="ik-btn ik-btn-outline w-full">Contact the Atelier</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Gallery                                                                   */
/* -------------------------------------------------------------------------- */

function SalonGallery() {
  const [active, setActive] = useState<number | null>(null);
  const shown = active === null ? GALLERY : [GALLERY[active]];

  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Studio gallery · {GALLERY.length} frames</p>
          <h1 className="ik-display mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">
            A house of warm <span className="italic text-[var(--ik-accent-text)]">light.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Brick, blush plaster, brushed brass and quiet corners. Select a room to bring it forward.
          </p>
        </div>
      </section>

      <section className="ik-wrap py-10 md:py-14">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setActive(null)} className={`ik-chip ${active === null ? 'ik-chip-active' : ''}`}>
            All rooms ({GALLERY.length})
          </button>
          {GALLERY.slice(0, 6).map((g, i) => (
            <button key={g.title} type="button" onClick={() => setActive(i)} className={`ik-chip ${active === i ? 'ik-chip-active' : ''}`}>
              {g.title}
            </button>
          ))}
        </div>

        <div className={`mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${active !== null ? 'lg:grid-cols-12' : ''}`}>
          {shown.map((g) => {
            const idx = GALLERY.indexOf(g);
            return (
              <figure
                key={g.title}
                className={`group overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] ${
                  active !== null ? 'lg:col-span-12' : ''
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={g.img}
                    alt={`${g.title} — ${g.sub} at Maison Éclat`}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                      active !== null ? 'max-h-[620px] aspect-[16/10]' : idx % 5 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'
                    }`}
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">{g.sub}</p>
                    <p className="ik-display mt-1 text-2xl leading-none">{g.title}</p>
                  </div>
                  <span className="ik-display text-lg ik-muted tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <p className="mt-6 text-xs ik-muted">
          Demonstration interior mood imagery — styling shown is illustrative and not tied to a real location.
        </p>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Booking (4-step interactive demo)                                         */
/* -------------------------------------------------------------------------- */

function SalonBooking() {
  const [params] = useSearchParams();
  const today = new Date().toISOString().split('T')[0];

  const presetService = SALON_SERVICES.find((s) => s.slug === params.get('service'));
  const presetStylist = SALON_TEAM.find((t) => t.slug === params.get('stylist'));

  const [step, setStep] = useState(1);
  const [serviceSlug, setServiceSlug] = useState(presetService?.slug ?? SALON_SERVICES[0].slug);
  const [stylistSlug, setStylistSlug] = useState(presetStylist?.slug ?? SALON_TEAM[0].slug);
  const [date, setDate] = useState(today);
  const [slot, setSlot] = useState(SLOTS[2]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');

  const service = SALON_SERVICES.find((s) => s.slug === serviceSlug) ?? SALON_SERVICES[0];
  const stylist = SALON_TEAM.find((t) => t.slug === stylistSlug) ?? SALON_TEAM[0];
  const grouped = useMemo(() => {
    const map: Record<string, typeof SALON_SERVICES> = {};
    SALON_SERVICES.forEach((s) => {
      map[s.cat] = map[s.cat] ? [...map[s.cat], s] : [s];
    });
    return map;
  }, []);

  const finish = (e: React.FormEvent) => {
    e.preventDefault();
    if (date < today) {
      setErr('Please select today or a future date.');
      return;
    }
    if (name.trim().length < 2 || !isValidPakistaniPhone(phone)) {
      setErr('Provide your name and a valid Pakistani mobile (03XXXXXXXXX).');
      return;
    }
    setErr('');
    setStep(4);
  };

  const reset = () => {
    setStep(1);
    setServiceSlug(SALON_SERVICES[0].slug);
    setStylistSlug(SALON_TEAM[0].slug);
    setDate(today);
    setSlot(SLOTS[2]);
    setName('');
    setPhone('');
    setErr('');
  };

  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-12 md:py-16">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Appointments · Interactive demo</p>
          <h1 className="ik-display mt-3 max-w-3xl text-5xl leading-[0.92] sm:text-6xl">
            Book your <span className="italic text-[var(--ik-accent-text)]">ritual.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed ik-muted">
            Four calm steps. Nothing is stored or sent anywhere in this demonstration.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-8 py-10 md:py-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {/* Step rail */}
          <ol className="grid grid-cols-4 gap-2 text-[10px] font-bold uppercase tracking-[0.14em] sm:text-[11px]">
            {[
              { n: 1, label: 'Ritual & Hand' },
              { n: 2, label: 'Day & Time' },
              { n: 3, label: 'Your Details' },
              { n: 4, label: 'Prepared' },
            ].map((s) => (
              <li
                key={s.n}
                aria-current={step === s.n ? 'step' : undefined}
                className={`border-t-2 pt-2.5 ${
                  step >= s.n
                    ? 'border-[var(--ik-accent)] text-[var(--ik-ink)]'
                    : 'border-[var(--ik-line)] text-[var(--ik-muted)]'
                }`}
              >
                <span className="block tabular-nums opacity-60">0{s.n}</span>
                <span className="mt-0.5 block">{s.label}</span>
              </li>
            ))}
          </ol>

          <div className="mt-6 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
            {step === 1 && (
              <div className="ik-rise">
                <h2 className="ik-display text-3xl leading-none">Choose your ritual</h2>
                <p className="mt-2 text-sm ik-muted">Pair a service with a specialist from the demo team.</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="salon-service" className="ik-label">Service *</label>
                    <select
                      id="salon-service"
                      value={serviceSlug}
                      onChange={(e) => setServiceSlug(e.target.value)}
                      className="ik-input"
                    >
                      {Object.entries(grouped).map(([cat, list]) => (
                        <optgroup key={cat} label={cat}>
                          {list.map((s) => (
                            <option key={s.slug} value={s.slug}>
                              {s.name} — {s.dur} · {formatPKR(s.price)}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="salon-stylist" className="ik-label">Preferred specialist</label>
                    <select
                      id="salon-stylist"
                      value={stylistSlug}
                      onChange={(e) => setStylistSlug(e.target.value)}
                      className="ik-input"
                    >
                      {SALON_TEAM.map((t) => (
                        <option key={t.slug} value={t.slug}>{t.name} — {t.role}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 rounded-[var(--ik-radius)] bg-[var(--ik-surface-2)] p-4 text-sm">
                  <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-[var(--ik-accent-text)]" aria-hidden="true" />{service.dur}</span>
                  <span className="font-bold tabular-nums">{formatPKR(service.price)} <span className="text-xs font-medium ik-muted">(demo)</span></span>
                  <span className="text-xs ik-muted">with {stylist.name}</span>
                </div>

                <button type="button" onClick={() => setStep(2)} className="ik-btn ik-btn-lg mt-6 w-full">
                  Continue to Day & Time <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="ik-rise">
                <h2 className="ik-display text-3xl leading-none">Pick a day & hour</h2>
                <p className="mt-2 text-sm ik-muted">Sample availability — every slot is illustrative.</p>
                <div className="mt-6 max-w-xs">
                  <label htmlFor="salon-date" className="ik-label">Preferred date *</label>
                  <input
                    id="salon-date"
                    type="date"
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="ik-input"
                  />
                </div>
                <p className="ik-label mt-6">Preferred time</p>
                <div className="grid grid-cols-3 gap-2 sm:max-w-md">
                  {SLOTS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSlot(t)}
                      aria-pressed={slot === t}
                      className={`min-h-[44px] rounded-[max(2px,calc(var(--ik-radius)-2px))] border px-2 text-xs font-bold transition-colors ${
                        slot === t
                          ? 'border-[var(--ik-ink)] bg-[var(--ik-ink)] text-[var(--ik-bg)]'
                          : 'border-[var(--ik-line)] bg-[var(--ik-surface)] hover:border-[var(--ik-accent)]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={() => setStep(1)} className="ik-btn ik-btn-outline sm:flex-1">Back</button>
                  <button type="button" onClick={() => setStep(3)} className="ik-btn sm:flex-1">
                    Continue to Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={finish} noValidate className="ik-rise">
                <h2 className="ik-display text-3xl leading-none">Almost there</h2>
                <p className="mt-2 text-sm ik-muted">We only need a name and mobile number for this demo request.</p>
                {err && (
                  <p role="alert" className="mt-5 rounded-[var(--ik-radius)] border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">
                    {err}
                  </p>
                )}
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="salon-name" className="ik-label">Your name *</label>
                    <input id="salon-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Zoya Ahmed" className="ik-input" />
                  </div>
                  <div>
                    <label htmlFor="salon-phone" className="ik-label">Pakistani mobile *</label>
                    <input id="salon-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                  </div>
                </div>
                <div className="mt-6 rounded-[var(--ik-radius)] border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-4 text-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Your selection</p>
                  <p className="ik-display mt-1 text-2xl leading-none">{service.name}</p>
                  <p className="mt-2 text-xs ik-muted">with {stylist.name} · {date} at {slot} · {formatPKR(service.price)} (demo)</p>
                </div>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={() => setStep(2)} className="ik-btn ik-btn-outline sm:flex-1">Back</button>
                  <button type="submit" className="ik-btn sm:flex-1">Confirm Demo Request</button>
                </div>
              </form>
            )}

            {step === 4 && (
              <div className="ik-rise text-center">
                <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--ik-surface-2)]">
                  <CheckCircle2 className="h-8 w-8 text-[var(--ik-accent-text)]" aria-hidden="true" />
                </span>
                <p className="ik-eyebrow mt-5 justify-center">Demo booking prepared</p>
                <h2 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">
                  We&apos;ll see you <span className="italic text-[var(--ik-accent-text)]">soon.</span>
                </h2>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed ik-muted">
                  Demo only — nothing was sent, saved or charged. Here is the appointment you assembled:
                </p>
                <dl className="mx-auto mt-6 max-w-md space-y-2.5 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)] p-5 text-left text-sm">
                  {[
                    ['Ritual', service.name],
                    ['Specialist', stylist.name],
                    ['Date & time', `${date} · ${slot}`],
                    ['Demo total', `${formatPKR(service.price)} (sample)`],
                    ['Guest', name],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">{k}</dt>
                      <dd className="text-right font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildDemoInquiryUrl(`MAISON ÉCLAT (${service.name}, ${date} at ${slot})`, 'Salon, Barber & Beauty')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ik-btn"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Send on WhatsApp
                  </a>
                  <button type="button" onClick={reset} className="ik-btn ik-btn-outline">Book Another</button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Booking summary aside */}
        <aside className="lg:col-span-4">
          <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 lg:sticky lg:top-28">
            <p className="ik-eyebrow">Your appointment</p>
            <div className="mt-4 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
              <img src={SERVICE_IMG[service.cat]} alt={service.name} className="aspect-[16/10] w-full object-cover" />
            </div>
            <h3 className="ik-display mt-4 text-[1.8rem] leading-none">{service.name}</h3>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] ik-muted">{service.cat} · {service.dur}</p>
            <dl className="mt-5 space-y-3 border-t border-[var(--ik-line)] pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="ik-muted">Specialist</dt>
                <dd className="text-right font-semibold">{stylist.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="ik-muted">Date</dt>
                <dd className="text-right font-semibold">{date}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="ik-muted">Time</dt>
                <dd className="text-right font-semibold">{slot}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-[var(--ik-line)] pt-3 text-base font-extrabold">
                <dt>Demo total</dt>
                <dd className="tabular-nums">{formatPKR(service.price)}</dd>
              </div>
            </dl>
            <p className="mt-4 text-[11px] leading-relaxed ik-muted">
              No real appointment is reserved. For a real booking system with deposits, reminders and calendars,
              this demo can be connected to your backend.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About & Contact                                                           */
/* -------------------------------------------------------------------------- */

function SalonAbout() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] py-14 md:py-20">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow">The maison · Fictional atelier</p>
            <h1 className="ik-display mt-5 text-[3.4rem] leading-[0.9] sm:text-6xl lg:text-[5rem]">
              A slower kind of <span className="italic text-[var(--ik-accent-text)]">beautiful.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed ik-muted">
              Maison Éclat is a fictional salon and barber atelier built for KH Digital Showroom. The idea is
              simple: fewer clients at a time, warmer rooms, and rituals worth lingering for.
            </p>
          </div>
        </div>
      </section>

      <section className="ik-wrap grid gap-8 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <div className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
            <img src={`${IMG}/studio.jpg`} alt="Maison Éclat private styling studio" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8 md:col-span-5">
          <div>
            <h2 className="ik-display text-4xl leading-none sm:text-5xl">Four house principles.</h2>
            <ul className="mt-7 space-y-5">
              {[
                ['01', 'Unhurried time', 'Appointments are spaced generously so no ritual ever feels rushed.'],
                ['02', 'Warm architecture', 'Brick, blush plaster and soft mirrors make the room itself part of the care.'],
                ['03', 'Honest guidance', 'We recommend only what suits your hair, skin and routine — never the upsell.'],
                ['04', 'Demo transparency', 'Every service, specialist and price on this site is illustrative sample content.'],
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
          <Link to="/salon/booking" className="ik-btn w-fit">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book a Demo Visit
          </Link>
        </div>
      </section>

      <section className="border-t border-[var(--ik-line)] py-4">
        <div className="ik-wrap grid grid-cols-2 gap-4 py-10 sm:grid-cols-4">
          {[
            { img: `${IMG}/mirrors.jpg`, label: 'Mirror hall' },
            { img: `${IMG}/brick.jpg`, label: 'Brick lounge' },
            { img: `${IMG}/barber.jpg`, label: 'Barber chairs' },
            { img: `${IMG}/massage.jpg`, label: 'Botanical room' },
          ].map((x) => (
            <div key={x.label} className="overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)]">
              <img src={x.img} alt={x.label} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow !text-[var(--ik-accent-2)]">Wear the idea</p>
            <h2 className="ik-display mt-4 text-4xl leading-[0.96] sm:text-5xl">
              Picture this atelier wearing <span className="italic">your</span> name.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-70">
              We can tailor this experience around your real services, stylists, booking rules and brand voice.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Link to="/salon/contact" className="ik-btn ik-btn-paper">Contact the Atelier</Link>
            <Link to="/salon/packages" className="ik-btn ik-btn-outline !border-white/25 !text-[var(--ik-band-ink)]">Browse Packages</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function SalonContact() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Client care · Demo desk</p>
          <h1 className="ik-display mt-4 max-w-3xl text-5xl leading-[0.92] sm:text-6xl">
            Say <span className="italic text-[var(--ik-accent-text)]">hello.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            Questions about a ritual, a demo booking, or building a salon website like this for your own studio?
            Reach out through whichever channel suits you.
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
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>
          <a href={BUSINESS_CONTACT.emailHref} className="group flex items-center justify-between gap-4 rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--ik-surface-2)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.18em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>
          <div className="rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 text-sm ik-muted">
            <p className="font-bold text-[var(--ik-ink)]">Atelier hours (demo)</p>
            <p className="mt-2">Monday – Saturday · 11:00 AM – 8:00 PM PKT</p>
            <p className="mt-1">Sunday · Private appointments only</p>
            <p className="mt-3 text-xs">Karachi · Lahore · Islamabad (fictional locations)</p>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[var(--ik-radius)] border border-[var(--ik-line)] bg-[var(--ik-surface)]">
            <div className="p-7 sm:p-9">
              <p className="ik-eyebrow">Prefer to talk it through?</p>
              <h2 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">Start with a simple message.</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed ik-muted">
                Tell us whether you need help with a demo appointment or want an atelier website of your own. We
                usually reply within one working day.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm ik-muted">
                {['Ritual & aftercare guidance', 'Demo booking questions', 'Private studio websites & digital menus'].map((x) => (
                  <li key={x} className="flex items-center gap-2.5"><span className="h-1.5 w-1.5 rounded-full bg-[var(--ik-accent)]" />{x}</li>
                ))}
              </ul>
            </div>
            <img src={`${IMG}/makeup.jpg`} alt="Bridal room at Maison Éclat" loading="lazy" className="hidden max-h-60 w-full object-cover sm:block" />
            <div className="flex flex-wrap gap-3 p-7 pt-0 sm:p-9 sm:pt-0">
              <a href={buildDemoInquiryUrl('MAISON ÉCLAT', 'Salon, Barber & Beauty')} target="_blank" rel="noopener noreferrer" className="ik-btn">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Open WhatsApp
              </a>
              <Link to="/salon/booking" className="ik-btn ik-btn-outline">Book a Visit</Link>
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

export default function SalonIndustryRoute() {
  return (
    <IndustryShell brandId="salon" brandName="MAISON ÉCLAT" categoryName="Salon, Barber & Beauty">
      <SalonHeader />
      <main>
        <Routes>
          <Route index element={<SalonHome />} />
          <Route path="services" element={<SalonServices />} />
          <Route path="services/:slug" element={<SalonServiceDetail />} />
          <Route path="team" element={<SalonTeam />} />
          <Route path="team/:slug" element={<SalonTeamDetail />} />
          <Route path="packages" element={<SalonPackages />} />
          <Route path="gallery" element={<SalonGallery />} />
          <Route path="booking" element={<SalonBooking />} />
          <Route path="about" element={<SalonAbout />} />
          <Route path="contact" element={<SalonContact />} />
        </Routes>
      </main>
      <SalonFooter />
    </IndustryShell>
  );
}
