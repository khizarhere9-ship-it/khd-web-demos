import React, { useMemo, useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Dumbbell,
  Flame,
  Mail,
  MapPin,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Users,
  Zap,
} from 'lucide-react';
import { IndustryShell } from '../../shared/components/IndustryShell';
import { SiteFooter, SiteHeader, Marquee } from '../../shared/industry/IndustryKit';
import { createStoreCart, formatPKR } from '../../shared/cart/createStoreCart';
import {
  BUSINESS_CONTACT,
  buildDemoInquiryUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';

const useGymCart = createStoreCart('cart:gym');

/* -------------------------------------------------------------------------- */
/*  Catalog & club data                                                        */
/* -------------------------------------------------------------------------- */

const IMG = '/assets/industries/gym';

export const GYM_PRODUCTS = [
  { id: 'gp-01', slug: 'isolate-whey-chocolate', name: 'Gold Isolate Whey (2kg)', cat: 'Protein', price: 18500, img: `${IMG}/supplements.jpg`, desc: 'Fast-mixing whey isolate powder in rich cocoa flavor (demo catalog item; no medical claims).' },
  { id: 'gp-02', slug: 'plant-protein-vanilla', name: 'Clean Plant Protein Blend (1kg)', cat: 'Protein', price: 11200, img: `${IMG}/supplements.jpg`, desc: 'Pea & brown rice blend suited for dairy-free daily intake.' },
  { id: 'gp-03', slug: 'creatine-monohydrate-300g', name: 'Creatine Monohydrate (300g)', cat: 'Performance', price: 6800, img: `${IMG}/supplements.jpg`, desc: 'Unflavored micronized powder, 60 servings per tub (demo).' },
  { id: 'gp-04', slug: 'ignite-pre-workout', name: 'Ignite Pre-Workout Berry', cat: 'Performance', price: 7900, img: `${IMG}/supplements.jpg`, desc: 'Pre-training beverage mix in wild berry flavor (demo).' },
  { id: 'gp-05', slug: 'crunch-protein-bars', name: 'Crunch Protein Bars (Box of 12)', cat: 'Nutrition', price: 5400, img: `${IMG}/supplements.jpg`, desc: 'Dark chocolate peanut butter bars for convenient post-session snacking.' },
  { id: 'gp-06', slug: 'electrolyte-recovery', name: 'Electrolyte Recovery Mix', cat: 'Nutrition', price: 4200, img: `${IMG}/supplements.jpg`, desc: 'Citrus hydration sachets for long conditioning blocks.' },
  { id: 'gp-07', slug: 'matte-steel-shaker', name: 'Matte Black Shaker (700ml)', cat: 'Accessories', price: 2400, img: `${IMG}/gear.jpg`, desc: 'Leak-proof lid with quiet mixing mesh.' },
  { id: 'gp-08', slug: 'insulated-gym-flask', name: 'Insulated Steel Bottle (1L)', cat: 'Accessories', price: 3800, img: `${IMG}/gear.jpg`, desc: 'Double-wall stainless bottle built for the lifting floor.' },
  { id: 'gp-09', slug: 'canvas-duffel-bag', name: 'Iron District Duffel Bag', cat: 'Gear', price: 6900, img: `${IMG}/gear.jpg`, desc: '40L matte canvas bag with ventilated shoe compartment.' },
  { id: 'gp-10', slug: 'leather-lifting-belt', name: '10mm Leather Lifting Belt', cat: 'Gear', price: 8500, img: `${IMG}/weights.jpg`, desc: 'Heavy-duty prong belt for braced compound lifting.' },
  { id: 'gp-11', slug: 'training-grip-gloves', name: 'Padded Training Gloves', cat: 'Gear', price: 2600, img: `${IMG}/gear.jpg`, desc: 'Breathable wrist-wrap gloves with reinforced palm.' },
  { id: 'gp-12', slug: 'resistance-band-kit', name: '5-Level Resistance Band Kit', cat: 'Equipment', price: 4600, img: `${IMG}/bands.jpg`, desc: 'Color-coded heavy latex loop bands with carry pouch.' },
];

const STORE_CATS = ['All', 'Protein', 'Performance', 'Nutrition', 'Gear', 'Accessories', 'Equipment'] as const;

const TRAINERS = [
  { slug: 'saad-khan', name: 'Saad Khan', role: 'Head Strength Coach (Demo)', focus: 'Barbell mechanics & hypertrophy', img: `${IMG}/deadlift.jpg`, years: '11', cert: 'Strength & Conditioning (Fictional)' },
  { slug: 'maira-tariq', name: 'Maira Tariq', role: 'Conditioning Lead (Demo)', focus: 'Metabolic circuits & endurance', img: `${IMG}/row.jpg`, years: '08', cert: 'Engine Conditioning (Fictional)' },
  { slug: 'bilal-reza', name: 'Bilal Reza', role: 'Mobility Specialist (Demo)', focus: 'Joint resilience & recovery', img: `${IMG}/core.jpg`, years: '09', cert: 'Movement & Mobility (Fictional)' },
  { slug: 'zara-ahmed', name: 'Zara Ahmed', role: 'Functional Coach (Demo)', focus: 'Kettlebell flow & core stability', img: `${IMG}/press.jpg`, years: '06', cert: 'Functional Training (Fictional)' },
  { slug: 'usman-gill', name: 'Usman Gill', role: 'Boxing Coach (Demo)', focus: 'Footwork & high-output rounds', img: `${IMG}/focus.jpg`, years: '12', cert: 'Combat Conditioning (Fictional)' },
  { slug: 'amna-sheikh', name: 'Amna Sheikh', role: 'Group Studio Lead (Demo)', focus: 'Athletic Pilates & posture', img: `${IMG}/class.jpg`, years: '07', cert: 'Studio & Pilates (Fictional)' },
];

const PROGRAMS = [
  { name: 'Strength Lab', desc: 'Progressive barbell blocks structured around measurable lifts.', img: `${IMG}/barbell.jpg`, tag: 'Barbell · Power · 5x/week', level: 'All levels (demo)' },
  { name: 'Engine Conditioning', desc: 'Sleds, rowers, and interval blocks built for work capacity.', img: `${IMG}/sled.jpg`, tag: 'Sled · Row · Intervals', level: 'Intermediate (demo)' },
  { name: 'Functional Turf', desc: 'Loaded carries, agility patterns, and core integration.', img: `${IMG}/turf.jpg`, tag: 'Carries · Agility · Core', level: 'All levels (demo)' },
  { name: 'Combat Rounds', desc: 'Non-contact heavy bag conditioning and timing drills.', img: `${IMG}/class.jpg`, tag: 'Pads · Footwork · Rounds', level: 'Beginner friendly (demo)' },
  { name: 'Yoga & Mobility', desc: 'Guided recovery, posture alignment, and hip/shoulder range.', img: `${IMG}/core.jpg`, tag: 'Recovery · Range · Breath', level: 'All levels (demo)' },
  { name: 'Personal Training', desc: 'One-on-one demo programming tailored to schedule and goals.', img: `${IMG}/focus.jpg`, tag: '1:1 · Programming · Check-ins', level: 'By consultation (demo)' },
];

const PLANS = [
  { name: 'Basic', monthly: 8500, quarterly: 23500, annual: 84000, perks: ['Open gym floor access', 'Locker & shower suite', '2 intro orientation sessions'] },
  { name: 'Standard', monthly: 14500, quarterly: 40500, annual: 144000, perks: ['All Basic benefits', 'Unlimited group studio classes', 'Sauna & recovery lounge'] },
  { name: 'Premium', monthly: 24000, quarterly: 67500, annual: 240000, perks: ['All Standard benefits', '8 personal training sessions/mo', '10% demo discount at Supplement Store'] },
];

const TIMETABLE = [
  { day: 'Monday', slot: '07:00 AM', cls: 'Strength Lab', coach: 'Saad Khan', spots: '6 open (demo)' },
  { day: 'Tuesday', slot: '06:30 PM', cls: 'Engine Conditioning', coach: 'Maira Tariq', spots: '4 open (demo)' },
  { day: 'Wednesday', slot: '07:00 PM', cls: 'Combat Rounds', coach: 'Usman Gill', spots: '8 open (demo)' },
  { day: 'Thursday', slot: '06:00 PM', cls: 'Functional Turf', coach: 'Zara Ahmed', spots: '5 open (demo)' },
  { day: 'Friday', slot: '07:30 PM', cls: 'Yoga & Mobility', coach: 'Bilal Reza', spots: '9 open (demo)' },
  { day: 'Saturday', slot: '10:00 AM', cls: 'Team Conditioning', coach: 'Maira Tariq', spots: '3 open (demo)' },
  { day: 'Sunday', slot: '11:00 AM', cls: 'Athletic Pilates', coach: 'Amna Sheikh', spots: '7 open (demo)' },
];

const FAQS = [
  { q: 'Can I pause or cancel a membership?', a: 'Demo policy: Annual and quarterly plans can be paused up to 30 days once per year with written notice. Actual billing requires a connected payment backend.' },
  { q: 'Are supplements sold with medical claims?', a: 'No. Every product in the Iron District Store is a demo catalog item. Consult a qualified professional before starting any supplement routine.' },
  { q: 'Do you offer a trial session?', a: 'Yes — request a sample 1-day trial tour via WhatsApp using the contact details in the footer.' },
];

const FACILITIES = [
  { img: `${IMG}/floor.jpg`, title: 'Main Lifting Floor', sub: 'Platforms · Racks · Chalk' },
  { img: `${IMG}/dumbbells.jpg`, title: 'Dumbbell Gallery', sub: 'Full run to 60kg (demo)' },
  { img: `${IMG}/barbell.jpg`, title: 'Power Racks', sub: 'Squat · Bench · Pull' },
  { img: `${IMG}/turf.jpg`, title: 'Turf Lane', sub: 'Sled · Carries · Agility' },
  { img: `${IMG}/sled.jpg`, title: 'Conditioning Bay', sub: 'Sleds · Rowers · Bikes' },
  { img: `${IMG}/class.jpg`, title: 'Group Studio', sub: 'Classes · Mobility · Combat' },
  { img: `${IMG}/row.jpg`, title: 'Engine Row', sub: 'Ergometers · Intervals' },
  { img: `${IMG}/gear.jpg`, title: 'Gear Counter', sub: 'Supplements · Accessories' },
];

const BILLING = ['monthly', 'quarterly', 'annual'] as const;
type Billing = (typeof BILLING)[number];

/* -------------------------------------------------------------------------- */
/*  Chrome                                                                    */
/* -------------------------------------------------------------------------- */

const NAV = [
  { label: 'Membership', to: '/gym/membership' },
  { label: 'Store', to: '/gym/store' },
  { label: 'Programs', to: '/gym/programs' },
  { label: 'Trainers', to: '/gym/trainers' },
  { label: 'Timetable', to: '/gym/timetable' },
];
const SECONDARY = [
  { label: 'Facilities', to: '/gym/facilities' },
  { label: 'Nutrition', to: '/gym/nutrition' },
  { label: 'About', to: '/gym/about' },
  { label: 'Contact', to: '/gym/contact' },
];

function GymHeader() {
  const count = useGymCart((s) => s.items.reduce((a, b) => a + b.quantity, 0));
  return (
    <SiteHeader
      brandName="Iron District"
      categoryName="Gym & Fitness"
      mark="gym"
      homePath="/gym"
      nav={NAV}
      secondaryNav={SECONDARY}
      announcement="Strength Club + Supplement Store · 18 Sample Pieces · Demo Only · No Medical Claims"
      cartPath="/gym/cart"
      cartCount={count}
      cta={{ label: 'Join Now', to: '/gym/membership' }}
      wordmarkClass="text-[22px] sm:text-[26px] tracking-[0.06em]"
    />
  );
}

function GymFooter() {
  return (
    <SiteFooter
      brandName="Iron District"
      categoryName="Gym & Fitness"
      mark="gym"
      tagline="A fictional strength club and supplement store — lifting floor, coached classes, memberships and gear, built as an interactive frontend demonstration."
      nav={[
        { label: 'Home', to: '/gym' },
        { label: 'Membership Plans', to: '/gym/membership' },
        { label: 'Fitness Store (12)', to: '/gym/store' },
        { label: 'Programs (6)', to: '/gym/programs' },
        { label: 'Coaching Team', to: '/gym/trainers' },
        { label: 'Weekly Timetable', to: '/gym/timetable' },
      ]}
      secondaryNav={[
        { label: 'Facilities Tour', to: '/gym/facilities' },
        { label: 'Nutrition Education', to: '/gym/nutrition' },
        { label: 'About', to: '/gym/about' },
        { label: 'Contact', to: '/gym/contact' },
        { label: 'KH Digital Showroom', to: '/' },
      ]}
      note="Fictional gym demonstration in KH Digital Showroom. Supplements and gear are sample catalog entries with no medical or performance claims. All plans, timetables and prices are illustrative."
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Shared pieces                                                             */
/* -------------------------------------------------------------------------- */

function SectionTitle({
  eyebrow,
  title,
  link,
  linkLabel,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  link?: string;
  linkLabel?: string;
  light?: boolean;
}) {
  return (
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="ik-eyebrow">{eyebrow}</p>
        <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.92] sm:text-5xl lg:text-[4rem]">{title}</h2>
      </div>
      {link && linkLabel && (
        <Link to={link} className={`ik-link shrink-0 ${light ? '!border-white/25 !text-[var(--ik-band-ink)]' : ''}`}>
          {linkLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function ProductCard({ p }: { p: (typeof GYM_PRODUCTS)[number] }) {
  const addItem = useGymCart((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({ productId: p.id, slug: p.slug, name: p.name, image: p.img, price: p.price, variantLabel: 'Standard' }, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group flex flex-col border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors duration-300 hover:border-[var(--ik-accent)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--ik-surface-2)]">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <span className="ik-tag ik-tag-accent absolute left-3 top-3">{p.cat}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[15px] font-bold uppercase leading-tight tracking-tight">{p.name}</h3>
        <p className="mt-2 flex-1 text-xs leading-relaxed ik-muted">{p.desc}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
          <span className="ik-display text-xl leading-none tabular-nums">{formatPKR(p.price)}</span>
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex min-h-[38px] items-center gap-1.5 px-4 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
              added
                ? 'bg-[var(--ik-ink)] text-[var(--ik-bg)]'
                : 'bg-[var(--ik-accent)] text-[var(--ik-accent-ink)] hover:opacity-85'
            }`}
          >
            {added ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" aria-hidden="true" />}
            {added ? 'Added' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                      */
/* -------------------------------------------------------------------------- */

function GymHome() {
  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-[var(--ik-band)] text-[var(--ik-band-ink)]">
        <div className="ik-wrap grid items-stretch gap-0 lg:grid-cols-12">
          <div className="ik-rise flex flex-col justify-center py-14 lg:col-span-7 lg:py-24 lg:pr-12">
            <p className="ik-eyebrow">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              Strength Club + Supplement Store · Demo
            </p>
            <h1 className="ik-display mt-5 text-[3.6rem] leading-[0.86] sm:text-[5.6rem] lg:text-[7rem]">
              Built for
              <br />
              <span className="text-[var(--ik-accent)]">serious</span>
              <br />
              output.
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed opacity-70 sm:text-[15px]">
              A fictional training floor with monthly, quarterly and annual memberships, a 12-piece supplement
              and gear store, six coached programs and a weekly timetable.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/gym/membership" className="ik-btn ik-btn-lg">
                <Flame className="h-4 w-4" aria-hidden="true" />
                See Membership Plans
              </Link>
              <Link to="/gym/store" className="ik-btn ik-btn-lg ik-btn-outline !border-white/25 !text-[var(--ik-band-ink)]">
                Shop Store (12)
              </Link>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-white/15 pt-6">
              {[
                ['12', 'Store items'],
                ['06', 'Coached programs'],
                ['07', 'Days on the clock'],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="ik-display text-[2.2rem] leading-none text-[var(--ik-accent)]">{n}</dt>
                  <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.2em] opacity-55">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="ik-rise ik-rise-2 relative lg:col-span-5">
            <div className="relative h-full min-h-[300px] overflow-hidden border-x border-t border-white/15 lg:border-b-0">
              <img
                src={`${IMG}/hero.jpg`}
                alt="Iron District training floor with racks and plates"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute right-4 top-4 bg-[var(--ik-accent)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-ink)]">
                Est. Demo · No Shortcuts
              </span>
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">The floor</p>
                  <p className="ik-display mt-1 text-4xl leading-none text-white">Iron District</p>
                </div>
                <Link to="/gym/facilities" className="inline-flex h-11 w-11 items-center justify-center border border-white/40 bg-black/30 text-white backdrop-blur transition-colors hover:bg-[var(--ik-accent)] hover:text-[var(--ik-accent-ink)]" aria-label="Tour the facilities">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={['Strength Lab', 'Engine Conditioning', 'Functional Turf', 'Combat Rounds', 'Yoga & Mobility', 'Personal Training']} />

      {/* ── Store strip ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="Supplements · Gear · Accessories"
            title={
              <>
                The <span className="text-[var(--ik-accent-text)]">store.</span>
              </>
            }
            link="/gym/store"
            linkLabel="Shop all 12 items"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {GYM_PRODUCTS.slice(0, 4).map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          <p className="mt-6 text-[11px] leading-relaxed ik-muted">
            Demo catalog only. Supplements and gear are fictional entries — no medical or performance claims are made.
          </p>
        </div>
      </section>

      {/* ── Membership preview ── */}
      <section className="border-y border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-24">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="ik-eyebrow">Membership · Three tiers</p>
            <h2 className="ik-display mt-4 text-[3rem] leading-[0.9] sm:text-5xl lg:text-[4.2rem]">
              Pick your
              <br />
              <span className="text-[var(--ik-accent-text)]">commitment.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed ik-muted">
              Switch between monthly, quarterly and annual billing to compare demo rates. Every tier starts with
              the same floor access and builds from there.
            </p>
            <Link to="/gym/membership" className="ik-btn mt-8">
              Compare All Plans <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="border border-[var(--ik-line)] bg-[var(--ik-bg)] p-5">
                <p className="ik-display text-4xl leading-none text-[var(--ik-accent-text)]">6AM</p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Early floor access (demo)</p>
              </div>
              <div className="border border-[var(--ik-line)] bg-[var(--ik-bg)] p-5">
                <p className="ik-display text-4xl leading-none text-[var(--ik-accent-text)]">22H</p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Late close on weekdays (demo)</p>
              </div>
            </div>
          </div>
          <div className="space-y-3 lg:col-span-7">
            {PLANS.map((p, idx) => (
              <div
                key={p.name}
                className={`flex flex-wrap items-center justify-between gap-4 border p-6 sm:flex-nowrap ${
                  idx === 1
                    ? 'border-[var(--ik-accent)] bg-[var(--ik-surface)]'
                    : 'border-[var(--ik-line)] bg-[var(--ik-surface)]'
                }`}
              >
                <div className="flex items-center gap-5">
                  <span className="ik-display text-2xl leading-none text-[var(--ik-muted)] tabular-nums">0{idx + 1}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="ik-display text-[2rem] leading-none">{p.name}</h3>
                      {idx === 1 && <span className="ik-tag ik-tag-accent">Most Popular · Demo</span>}
                    </div>
                    <p className="mt-1.5 text-xs ik-muted">{p.perks[0]}</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <p className="ik-display text-[1.9rem] leading-none tabular-nums">{formatPKR(p.monthly)}</p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">per month (demo)</p>
                  </div>
                  <Link
                    to="/gym/membership"
                    aria-label={`View ${p.name} membership`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--ik-line)] transition-colors hover:border-[var(--ik-accent)] hover:bg-[var(--ik-accent)] hover:text-[var(--ik-accent-ink)]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Programs preview ── */}
      <section className="ik-section">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="Six coached tracks"
            title={
              <>
                Programs built on <span className="text-[var(--ik-accent-text)]">progression.</span>
              </>
            }
            link="/gym/programs"
            linkLabel="Explore all programs"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.slice(0, 3).map((p, i) => (
              <Link key={p.name} to="/gym/programs" className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden border border-[var(--ik-line)]">
                <img src={p.img} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5" />
                <div className="relative p-6 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--ik-accent)]">0{i + 1} · {p.tag}</span>
                  <h3 className="ik-display mt-2 text-[2.2rem] leading-none">{p.name}</h3>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/75">{p.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Facility band ── */}
      <section className="bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap">
          <SectionTitle
            light
            eyebrow="Inside the district"
            title={
              <>
                Every corner has a <span className="text-[var(--ik-accent)]">purpose.</span>
              </>
            }
            link="/gym/facilities"
            linkLabel="Full facilities tour"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { img: `${IMG}/weights.jpg`, title: 'Barbell Lifting Floor', sub: 'Platforms, racks and calibrated plates (demo layout).' },
              { img: `${IMG}/class.jpg`, title: 'Coach-Led Studio', sub: 'Six classes a week across mobility, combat and conditioning.' },
              { img: `${IMG}/gear.jpg`, title: 'Gear & Recovery Zone', sub: 'Sample store counter, sauna and stretch lounge.' },
            ].map((f) => (
              <Link key={f.title} to="/gym/facilities" className="group border border-white/15 transition-colors hover:border-[var(--ik-accent)]">
                <div className="overflow-hidden">
                  <img src={f.img} alt={f.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                </div>
                <div className="p-5">
                  <h3 className="ik-display text-2xl leading-none">{f.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed opacity-65">{f.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="ik-wrap py-16 md:py-24">
        <div className="grid items-center gap-8 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-8 sm:p-12 lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow">First session on us (demo)</p>
            <h2 className="ik-display mt-4 text-[2.8rem] leading-[0.9] sm:text-5xl lg:text-[4rem]">
              Walk in. <span className="text-[var(--ik-accent-text)]">Lift.</span> Repeat.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed ik-muted">
              Explore the demo timetable, meet the coaching team, or ask us to build a fitness club website with a
              working store for your own gym.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Link to="/gym/membership" className="ik-btn w-full">
              Join Iron District <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildDemoInquiryUrl('IRON DISTRICT FITNESS', 'Gym & Fitness')}
              target="_blank"
              rel="noopener noreferrer"
              className="ik-btn ik-btn-outline w-full"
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
/*  Membership                                                                */
/* -------------------------------------------------------------------------- */

function GymMembership() {
  const [billing, setBilling] = useState<Billing>('monthly');

  return (
    <div>
      <section className="relative overflow-hidden border-b border-[var(--ik-line)] bg-[var(--ik-band)] py-14 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap relative">
          <p className="ik-eyebrow">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            Memberships · Demo subscriptions
          </p>
          <div className="mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h1 className="ik-display max-w-3xl text-[3rem] leading-[0.88] sm:text-6xl lg:text-[5.2rem]">
              Choose your <span className="text-[var(--ik-accent)]">tier.</span>
            </h1>
            <p className="max-w-md text-sm leading-relaxed opacity-70">
              Three demo tiers, three billing cycles. No payment is processed here — selecting a plan prepares a
              pre-filled WhatsApp inquiry so you can discuss real terms.
            </p>
          </div>
        </div>
      </section>

      <section className="ik-wrap py-12 md:py-16">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] ik-muted" role="status">
            Showing {billing} billing · Demo rates in PKR
          </p>
          <div className="inline-flex border border-[var(--ik-line)] bg-[var(--ik-surface)] p-1" role="group" aria-label="Billing cycle">
            {BILLING.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBilling(b)}
                aria-pressed={billing === b}
                className={`min-h-[40px] px-4 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  billing === b
                    ? 'bg-[var(--ik-accent)] text-[var(--ik-accent-ink)]'
                    : 'text-[var(--ik-muted)] hover:text-[var(--ik-ink)]'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {PLANS.map((p) => {
            const featured = p.name === 'Standard';
            return (
              <div
                key={p.name}
                className={`relative flex flex-col justify-between border p-7 sm:p-8 ${
                  featured
                    ? 'border-[var(--ik-accent)] bg-[var(--ik-surface)] shadow-[0_24px_60px_-40px_rgba(0,0,0,0.5)]'
                    : 'border-[var(--ik-line)] bg-[var(--ik-surface)]'
                }`}
              >
                {featured && (
                  <span className="ik-tag ik-tag-accent absolute -top-3 left-7">Most Popular · Demo</span>
                )}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] ik-muted">Tier 0{PLANS.indexOf(p) + 1}</p>
                  <h2 className="ik-display mt-3 text-[3rem] leading-none">{p.name}</h2>
                  <p className="mt-5 flex items-baseline gap-2">
                    <span className="ik-display text-[2.5rem] leading-none tabular-nums text-[var(--ik-accent-text)]">
                      {formatPKR(p[billing])}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">/ {billing} (demo)</span>
                  </p>
                  {billing === 'quarterly' && (
                    <p className="mt-2 text-[11px] font-semibold text-[var(--ik-accent-text)]">
                      Sample saving vs 3 × monthly: {formatPKR(p.monthly * 3 - p.quarterly)}
                    </p>
                  )}
                  {billing === 'annual' && (
                    <p className="mt-2 text-[11px] font-semibold text-[var(--ik-accent-text)]">
                      Sample saving vs 12 × monthly: {formatPKR(p.monthly * 12 - p.annual)}
                    </p>
                  )}
                  <ul className="mt-7 space-y-3 border-t border-[var(--ik-line)] pt-6 text-sm">
                    {p.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={buildDemoInquiryUrl(`IRON DISTRICT FITNESS (${p.name} — ${billing} plan, ${formatPKR(p[billing])})`, 'Gym & Fitness')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`ik-btn mt-8 w-full ${featured ? '' : 'ik-btn-outline'}`}
                >
                  Request This Plan
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>

        {/* FAQ */}
        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="ik-eyebrow">Good to know</p>
            <h2 className="ik-display mt-3 text-[2.5rem] leading-[0.92] sm:text-4xl">Membership FAQs.</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed ik-muted">
              Policies below are demonstration copy. Real billing, pausing or cancellation would require a
              connected backend or member portal.
            </p>
          </div>
          <div className="divide-y divide-[var(--ik-line)] border-y border-[var(--ik-line)] lg:col-span-8">
            {FAQS.map((f) => (
              <details key={f.q} className="ik-faq group py-5">
                <summary className="flex items-center justify-between gap-4 text-base font-bold">
                  {f.q}
                  <Plus className="ik-faq-plus h-4 w-4 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed ik-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Store                                                                     */
/* -------------------------------------------------------------------------- */

function GymStore() {
  const [params, setParams] = useSearchParams();
  const catParam = params.get('cat') ?? 'All';
  const cat = (STORE_CATS as readonly string[]).includes(catParam) ? catParam : 'All';
  const [q, setQ] = useState('');
  const count = useGymCart((s) => s.items.reduce((a, b) => a + b.quantity, 0));

  const setCat = (c: string) => {
    if (c === 'All') setParams({}, { replace: true });
    else setParams({ cat: c }, { replace: true });
  };

  const items = useMemo(
    () =>
      GYM_PRODUCTS.filter((p) => {
        if (cat !== 'All' && p.cat !== cat) return false;
        if (!q.trim()) return true;
        return p.name.toLowerCase().includes(q.toLowerCase()) || p.desc.toLowerCase().includes(q.toLowerCase());
      }),
    [cat, q]
  );

  return (
    <div>
      <section className="relative overflow-hidden border-b border-[var(--ik-line)] bg-[var(--ik-band)] py-14 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Supplements · Performance · Gear · Demo Store</p>
          <div className="mt-4 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <h1 className="ik-display max-w-3xl text-[3.2rem] leading-[0.88] sm:text-6xl lg:text-[5.4rem]">
              The <span className="text-[var(--ik-accent)]">store.</span>
            </h1>
            <Link to="/gym/cart" className="ik-btn ik-btn-lg shrink-0">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              View Cart ({count})
            </Link>
          </div>
          <p className="mt-5 max-w-xl text-sm leading-relaxed opacity-70">
            Twelve fictional store items across protein, performance, nutrition, gear, accessories and equipment.
            Add anything to the demo cart — no payment is collected.
          </p>
        </div>
      </section>

      <section className="ik-wrap py-10 md:py-14">
        <div className="flex flex-col gap-5 border-b border-[var(--ik-line)] pb-7">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ik-muted" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search whey, creatine, belt, shaker..."
              aria-label="Search store products"
              className="ik-input !pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter store by category">
            {STORE_CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`ik-chip !rounded-none ${cat === c ? 'ik-chip-active' : ''}`}
              >
                {c}
                <span className="opacity-55 tabular-nums">
                  {c === 'All' ? GYM_PRODUCTS.length : GYM_PRODUCTS.filter((p) => p.cat === c).length}
                </span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] ik-muted" role="status">
              Showing {items.length} of {GYM_PRODUCTS.length} demo items{cat !== 'All' ? ` · ${cat}` : ''}
            </p>
            {(cat !== 'All' || q.trim()) && (
              <button
                type="button"
                onClick={() => {
                  setQ('');
                  setCat('All');
                }}
                className="text-[11px] font-bold uppercase tracking-[0.16em] underline underline-offset-4 hover:text-[var(--ik-accent-text)]"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-20 text-center">
            <Dumbbell className="mx-auto h-8 w-8 ik-muted" aria-hidden="true" />
            <p className="ik-display mt-4 text-4xl">Nothing matches that search.</p>
            <p className="mx-auto mt-3 max-w-sm text-sm ik-muted">Try a broader term or reset the category filter.</p>
            <button
              type="button"
              onClick={() => {
                setQ('');
                setCat('All');
              }}
              className="ik-btn mt-6"
            >
              Show All 12 Items
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        )}

        <p className="mt-8 border-t border-[var(--ik-line)] pt-5 text-[11px] leading-relaxed ik-muted">
          Disclaimer: All supplements and gear are fictional demo entries. No medical or performance claims are
          made. Consult a qualified professional before starting any supplement routine.
        </p>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cart                                                                      */
/* -------------------------------------------------------------------------- */

function GymCart() {
  const { items, updateQty, removeItem, subtotal, clear } = useGymCart();
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="ik-wrap py-16 md:py-24">
        <div className="mx-auto max-w-2xl border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-8 text-center sm:p-12">
          <CheckCircle2 className="mx-auto h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
          <p className="ik-eyebrow mt-5 justify-center">Demo order summary prepared</p>
          <h1 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">Order noted. Nothing charged.</h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed ik-muted">
            This is a demonstration only — no payment was processed, no order was stored and nothing was shipped.
            The demo cart has been emptied.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={buildDemoInquiryUrl('IRON DISTRICT FITNESS (Store order inquiry)', 'Gym & Fitness')}
              target="_blank"
              rel="noopener noreferrer"
              className="ik-btn"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Discuss a Real Store
            </a>
            <button type="button" onClick={() => setDone(false)} className="ik-btn ik-btn-outline">
              Back to Cart
            </button>
            <Link to="/gym/store" className="ik-btn ik-btn-outline">Keep Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ik-wrap py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="ik-eyebrow">Demo cart · cart:gym</p>
          <h1 className="ik-display mt-3 text-[3rem] leading-[0.9] sm:text-5xl">Store <span className="text-[var(--ik-accent-text)]">cart.</span></h1>
        </div>
        <Link to="/gym/store" className="ik-link">
          Keep shopping <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] px-6 py-20 text-center">
          <ShoppingBag className="mx-auto h-8 w-8 ik-muted" aria-hidden="true" />
          <p className="ik-display mt-4 text-4xl">Your Iron District cart is empty.</p>
          <p className="mx-auto mt-3 max-w-sm text-sm ik-muted">Twelve sample items are waiting in the store.</p>
          <Link to="/gym/store" className="ik-btn mt-7">Browse Store</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            {items.map((it) => (
              <div key={it.key} className="flex flex-wrap items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-4 sm:flex-nowrap sm:p-5">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
                    {it.image ? (
                      <img src={it.image} alt={it.name} className="h-full w-full object-cover" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center"><Dumbbell className="h-5 w-5 ik-muted" aria-hidden="true" /></span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold uppercase leading-tight">{it.name}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.14em] ik-muted">{it.variantLabel}</p>
                    <p className="mt-1.5 text-xs font-semibold tabular-nums">{formatPKR(it.price)}</p>
                  </div>
                </div>
                <div className="flex w-full items-center justify-between gap-2 sm:w-auto">
                  <div className="flex items-center border border-[var(--ik-line)]">
                    <button type="button" onClick={() => updateQty(it.key, it.quantity - 1)} aria-label={`Decrease ${it.name}`} className="flex h-10 w-9 items-center justify-center">
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-7 text-center text-xs font-bold tabular-nums" aria-live="polite">{it.quantity}</span>
                    <button type="button" onClick={() => updateQty(it.key, it.quantity + 1)} aria-label={`Increase ${it.name}`} className="flex h-10 w-9 items-center justify-center">
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(it.key)}
                    aria-label={`Remove ${it.name}`}
                    className="flex h-10 w-10 items-center justify-center border border-[var(--ik-line)] text-[var(--ik-accent-text)] transition-colors hover:border-[var(--ik-accent)]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={clear}
              className="text-[11px] font-bold uppercase tracking-[0.16em] ik-muted underline underline-offset-4 hover:text-[var(--ik-ink)]"
            >
              Empty cart
            </button>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-7 lg:sticky lg:top-28">
              <h2 className="ik-display text-3xl">Order summary</h2>
              <dl className="mt-5 space-y-3 border-t border-[var(--ik-line)] pt-5 text-sm">
                <div className="flex justify-between"><dt className="ik-muted">Demo subtotal</dt><dd className="font-semibold tabular-nums">{formatPKR(subtotal())}</dd></div>
                <div className="flex justify-between"><dt className="ik-muted">Delivery</dt><dd className="font-semibold">Sample pickup · Free</dd></div>
                <div className="flex justify-between border-t border-[var(--ik-line)] pt-4 text-lg font-bold"><dt>Demo total</dt><dd className="tabular-nums">{formatPKR(subtotal())}</dd></div>
              </dl>
              <button
                type="button"
                onClick={() => {
                  clear();
                  setDone(true);
                }}
                className="ik-btn mt-6 w-full"
              >
                Complete Demo Order <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-4 text-[11px] leading-relaxed ik-muted">
                Demo only — completing this order clears the cart and shows a summary. No real payment is
                processed.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Programs                                                                  */
/* -------------------------------------------------------------------------- */

function GymPrograms() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Coached tracks · 6 programs</p>
          <h1 className="ik-display mt-4 max-w-4xl text-[3.2rem] leading-[0.88] sm:text-6xl lg:text-[5.6rem]">
            Train with a <span className="text-[var(--ik-accent-text)]">plan.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed ik-muted sm:text-[15px]">
            Six fictional coached programs built around clear weekly structure. Every track below is sample
            programming — no real coaching or results are promised.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-5 py-12 md:grid-cols-2 md:py-16">
        {PROGRAMS.map((p, i) => (
          <article key={p.name} className="group overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)]">
            <div className="relative overflow-hidden">
              <img src={p.img} alt={p.name} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              <span className="absolute left-4 top-4 bg-[var(--ik-band)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent)]">
                Program 0{i + 1}
              </span>
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="ik-display text-[2.2rem] leading-none">{p.name}</h2>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-text)]">{p.level}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed ik-muted">{p.desc}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ik-line)] pt-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">{p.tag}</span>
                <Link to="/gym/timetable" className="ik-link">
                  Find a session <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="border-t border-[var(--ik-line)] bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
          <div>
            <p className="ik-eyebrow">Not sure where to start?</p>
            <h2 className="ik-display mt-3 text-[2.6rem] leading-[0.92] sm:text-5xl">
              Book a sample <span className="text-[var(--ik-accent)]">orientation.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/gym/membership" className="ik-btn ik-btn-lg">View Membership</Link>
            <Link to="/gym/trainers" className="ik-btn ik-btn-lg ik-btn-outline !border-white/25 !text-[var(--ik-band-ink)]">Meet the Coaches</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Trainers                                                                  */
/* -------------------------------------------------------------------------- */

function TrainerDetail() {
  const { slug } = useParams();
  const t = TRAINERS.find((x) => x.slug === slug);

  if (!t) {
    return (
      <div className="ik-wrap py-24 text-center">
        <p className="ik-eyebrow justify-center">Off the floor</p>
        <h1 className="ik-display mt-3 text-5xl">Coach not found</h1>
        <Link to="/gym/trainers" className="ik-btn mt-7">Back to the Team</Link>
      </div>
    );
  }

  const others = TRAINERS.filter((x) => x.slug !== t.slug).slice(0, 3);

  return (
    <div>
      <div className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)]">
        <div className="ik-wrap flex flex-wrap items-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] ik-muted">
          <Link to="/gym" className="hover:text-[var(--ik-ink)]">Home</Link>
          <span>/</span>
          <Link to="/gym/trainers" className="hover:text-[var(--ik-ink)]">Trainers</Link>
          <span>/</span>
          <span className="text-[var(--ik-ink)]">{t.name}</span>
        </div>
      </div>

      <section className="ik-wrap grid gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden border border-[var(--ik-line)]">
            <img src={t.img} alt={`${t.name} — ${t.role}`} className="aspect-[4/5] w-full object-cover" />
            <span className="absolute left-4 top-4 bg-[var(--ik-band)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent)]">
              Coach profile · Demo
            </span>
          </div>
        </div>
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="ik-eyebrow">{t.role}</p>
          <h1 className="ik-display mt-4 text-[3.2rem] leading-[0.9] sm:text-6xl">{t.name}</h1>
          <p className="mt-4 text-lg font-bold text-[var(--ik-accent-text)]">{t.focus}</p>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed ik-muted">
            {t.name.split(' ')[0]} coaches on the Iron District floor with an emphasis on repeatable technique,
            honest intensity and steady progress. This is a fictional demonstration profile — no real
            certifications, employment or client outcomes are claimed.
          </p>
          <dl className="mt-8 grid max-w-lg grid-cols-3 gap-5 border-y border-[var(--ik-line)] py-5">
            <div>
              <dt className="ik-display text-3xl leading-none text-[var(--ik-accent-text)] tabular-nums">{t.years}</dt>
              <dd className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ik-muted">Demo yrs coaching</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sm font-bold uppercase">Specialty</dt>
              <dd className="mt-1.5 text-xs ik-muted">{t.cert}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={buildDemoInquiryUrl(`IRON DISTRICT FITNESS (Coach: ${t.name} — trial session)`, 'Gym & Fitness')}
              target="_blank"
              rel="noopener noreferrer"
              className="ik-btn ik-btn-lg"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Request a Session
            </a>
            <Link to="/gym/timetable" className="ik-btn ik-btn-lg ik-btn-outline">See Timetable</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-16 md:py-20">
        <div className="ik-wrap">
          <SectionTitle
            eyebrow="More coaches"
            title={
              <>
                Meet the <span className="text-[var(--ik-accent-text)]">team.</span>
              </>
            }
            link="/gym/trainers"
            linkLabel="All 6 coaches"
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} to={`/gym/trainers/${o.slug}`} className="group border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]">
                <div className="overflow-hidden">
                  <img src={o.img} alt={o.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent-text)]">{o.role}</p>
                  <h3 className="ik-display mt-2 text-2xl leading-none">{o.name}</h3>
                  <p className="mt-1.5 text-xs ik-muted">{o.focus}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function GymTrainers() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Coaching team · 6 demo profiles</p>
          <h1 className="ik-display mt-4 max-w-4xl text-[3.2rem] leading-[0.88] sm:text-6xl lg:text-[5.6rem]">
            Coaches who <span className="text-[var(--ik-accent-text)]">show up.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed ik-muted sm:text-[15px]">
            Six fictional specialists across strength, conditioning, mobility, functional training, boxing and
            studio classes. Open any profile to see their focus and request a sample session.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-5 py-12 sm:grid-cols-2 md:py-16 lg:grid-cols-3">
        {TRAINERS.map((t, i) => (
          <Link key={t.slug} to={`/gym/trainers/${t.slug}`} className="group flex flex-col overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] transition-colors hover:border-[var(--ik-accent)]">
            <div className="relative overflow-hidden">
              <img src={t.img} alt={`${t.name} — ${t.role}`} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]" />
              <span className="absolute right-4 top-4 bg-[var(--ik-band)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ik-accent)] tabular-nums">
                0{i + 1}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">{t.role}</p>
                <h2 className="ik-display mt-2 text-[2rem] leading-none">{t.name}</h2>
                <p className="mt-2 text-sm ik-muted">{t.focus}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 border-t border-[var(--ik-line)] pt-4 text-[11px] font-bold uppercase tracking-[0.16em]">
                View profile <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Facilities                                                                */
/* -------------------------------------------------------------------------- */

function GymFacilities() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-band)] py-14 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Facilities & equipment tour · Demo layout</p>
          <h1 className="ik-display mt-4 max-w-4xl text-[3.2rem] leading-[0.88] sm:text-6xl lg:text-[5.6rem]">
            10,000 sq ft of <span className="text-[var(--ik-accent)]">focus.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed opacity-70 sm:text-[15px]">
            A fictional club floor organised into eight training zones. Imagery is illustrative stock and does
            not depict a real location.
          </p>
        </div>
      </section>

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FACILITIES.map((f, i) => (
            <figure key={f.title} className={`group overflow-hidden border border-[var(--ik-line)] bg-[var(--ik-surface)] ${i === 0 || i === 5 ? 'sm:col-span-2' : ''}`}>
              <div className="overflow-hidden">
                <img
                  src={f.img}
                  alt={f.title}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${i === 0 || i === 5 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="ik-display text-xl leading-none">{f.title}</p>
                  <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">{f.sub}</p>
                </div>
                <span className="ik-display text-sm ik-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <MapPin className="h-5 w-5 shrink-0 text-[var(--ik-accent-text)]" aria-hidden="true" />
            <div>
              <p className="ik-display text-2xl leading-none">Want the full walkthrough?</p>
              <p className="mt-1.5 text-xs ik-muted">Book a 1-day demo tour via WhatsApp · Fictional address, no physical club.</p>
            </div>
          </div>
          <a
            href={buildDemoInquiryUrl('IRON DISTRICT FITNESS (Facilities tour)', 'Gym & Fitness')}
            target="_blank"
            rel="noopener noreferrer"
            className="ik-btn"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Book a Tour
          </a>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Timetable                                                                 */
/* -------------------------------------------------------------------------- */

function GymTimetable() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Weekly schedule · 7 sample sessions</p>
          <h1 className="ik-display mt-4 max-w-4xl text-[3.2rem] leading-[0.88] sm:text-6xl lg:text-[5.6rem]">
            The weekly <span className="text-[var(--ik-accent-text)]">timetable.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed ik-muted sm:text-[15px]">
            One sample class per day. Spots and coach assignments are fictional demonstration data — request a
            place via WhatsApp to discuss how a live booking backend could connect.
          </p>
        </div>
      </section>

      <section className="ik-wrap py-10 md:py-14">
        <div className="hidden overflow-x-auto border border-[var(--ik-line)] md:block">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Weekly class timetable (demo)</caption>
            <thead className="bg-[var(--ik-band)] text-[10px] uppercase tracking-[0.18em] text-[var(--ik-band-ink)]">
              <tr>
                <th scope="col" className="px-5 py-4 font-bold">Day</th>
                <th scope="col" className="px-5 py-4 font-bold">Time</th>
                <th scope="col" className="px-5 py-4 font-bold">Class</th>
                <th scope="col" className="px-5 py-4 font-bold">Coach</th>
                <th scope="col" className="px-5 py-4 font-bold">Availability</th>
                <th scope="col" className="px-5 py-4 text-right font-bold">Spot</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ik-line)] bg-[var(--ik-surface)]">
              {TIMETABLE.map((row, i) => (
                <tr key={row.day} className="transition-colors hover:bg-[var(--ik-surface-2)]">
                  <td className="px-5 py-4 font-bold uppercase tracking-wide">{row.day}</td>
                  <td className="px-5 py-4 font-semibold tabular-nums text-[var(--ik-accent-text)]">{row.slot}</td>
                  <td className="px-5 py-4 font-bold uppercase">{row.cls}</td>
                  <td className="px-5 py-4 ik-muted">{row.coach}</td>
                  <td className="px-5 py-4 text-xs ik-muted">{row.spots}</td>
                  <td className="px-5 py-4 text-right">
                    <a
                      href={buildDemoInquiryUrl(`IRON DISTRICT FITNESS (Class: ${row.cls}, ${row.day} ${row.slot})`, 'Gym & Fitness')}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Request a spot in ${row.cls} on ${row.day} at ${row.slot}`}
                      className="inline-flex h-9 w-9 items-center justify-center border border-[var(--ik-line)] transition-colors hover:border-[var(--ik-accent)] hover:bg-[var(--ik-accent)] hover:text-[var(--ik-accent-ink)]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="space-y-3 md:hidden">
          {TIMETABLE.map((row) => (
            <div key={row.day} className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">{row.day}</span>
                <span className="flex items-center gap-1.5 text-xs font-bold tabular-nums"><Clock className="h-3.5 w-3.5 ik-muted" aria-hidden="true" />{row.slot}</span>
              </div>
              <h2 className="ik-display mt-2 text-2xl leading-none">{row.cls}</h2>
              <p className="mt-2 text-xs ik-muted">Coach: {row.coach} · {row.spots}</p>
              <a
                href={buildDemoInquiryUrl(`IRON DISTRICT FITNESS (Class: ${row.cls}, ${row.day} ${row.slot})`, 'Gym & Fitness')}
                target="_blank"
                rel="noopener noreferrer"
                className="ik-btn ik-btn-sm ik-btn-outline mt-4 w-full"
              >
                Request a Spot
              </a>
            </div>
          ))}
        </div>

        <p className="mt-6 text-[11px] leading-relaxed ik-muted">
          Demo timetable only — no live class capacity is tracked and no place is reserved through this site.
        </p>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Nutrition                                                                 */
/* -------------------------------------------------------------------------- */

const NUTRITION_ARTICLES = [
  { title: 'Understanding Protein Intake', tag: 'Protein', read: '4 min read (demo)', body: 'An educational overview of how daily protein is commonly discussed in fitness settings — portion timing, whole-food sources and the role of convenience supplements. Sample copy only.' },
  { title: 'Hydration & Electrolytes Basics', tag: 'Hydration', read: '3 min read (demo)', body: 'Why fluids and electrolytes matter around long sessions, and simple cues for staying consistent through Karachi summers. General information only.' },
  { title: 'Pre-Session Fueling Guide', tag: 'Fueling', read: '5 min read (demo)', body: 'A sample look at light meals before training, how to gauge portions, and why individual tolerance matters more than any single template.' },
  { title: 'Reading Supplement Labels Safely', tag: 'Labels', read: '4 min read (demo)', body: 'A fictional walkthrough of label sections — serving size, ingredient list and third-party testing — and why a qualified professional should be consulted first.' },
];

function GymNutrition() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-band)] py-14 text-[var(--ik-band-ink)] md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Nutrition & supplement education · General information only</p>
          <h1 className="ik-display mt-4 max-w-4xl text-[3.2rem] leading-[0.88] sm:text-6xl lg:text-[5.4rem]">
            Fuel the <span className="text-[var(--ik-accent)]">work.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed opacity-70 sm:text-[15px]">
            Four sample educational article slots written in plain language. Nothing here is medical advice, and
            no product is claimed to treat or improve any condition.
          </p>
        </div>
      </section>

      <section className="ik-wrap py-12 md:py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {NUTRITION_ARTICLES.map((a, i) => (
            <article key={a.title} className="flex flex-col border border-[var(--ik-line)] bg-[var(--ik-surface)] p-7 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="ik-tag ik-tag-accent">{a.tag}</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] ik-muted">Guide 0{i + 1} · {a.read}</span>
              </div>
              <h2 className="ik-display mt-5 text-[2.1rem] leading-[0.95]">{a.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed ik-muted">{a.body}</p>
              <p className="mt-6 border-t border-[var(--ik-line)] pt-4 text-[11px] leading-relaxed ik-muted">
                Sample educational article slot — ready for a qualified nutritionist to author real content.
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-5 border border-dashed border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ik-accent-text)]">Health disclaimer</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed ik-muted">
              The content on this page and in the Iron District Store is fictional demonstration material. It is
              not medical or dietary advice. Always consult a qualified healthcare professional before changing
              your nutrition or starting supplements.
            </p>
          </div>
          <Link to="/gym/contact" className="ik-btn ik-btn-outline shrink-0">Ask a Question</Link>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function GymAbout() {
  return (
    <div>
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-band)] py-16 text-[var(--ik-band-ink)] md:py-24">
        <div className="ik-wrap grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="ik-eyebrow">The district · Fictional club story</p>
            <h1 className="ik-display mt-5 text-[3.4rem] leading-[0.86] sm:text-6xl lg:text-[5.6rem]">
              Strong is a <span className="text-[var(--ik-accent)]">habit.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed opacity-70">
              Iron District Fitness is a fictional strength club and supplement store built as a demonstration
              inside KH Digital Showroom.
            </p>
          </div>
        </div>
      </section>

      <section className="ik-wrap grid gap-10 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-6">
          <div className="overflow-hidden border border-[var(--ik-line)]">
            <img src={`${IMG}/floor.jpg`} alt="Iron District main training floor" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <img src={`${IMG}/dumbbells.jpg`} alt="Dumbbell rack" loading="lazy" className="aspect-[4/3] w-full border border-[var(--ik-line)] object-cover" />
            <img src={`${IMG}/turf.jpg`} alt="Turf training lane" loading="lazy" className="aspect-[4/3] w-full border border-[var(--ik-line)] object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-center md:col-span-6">
          <p className="ik-eyebrow">Four house rules</p>
          <h2 className="ik-display mt-3 text-[2.8rem] leading-[0.9] sm:text-5xl">How we train.</h2>
          <ol className="mt-8 space-y-5">
            {[
              ['01', 'Technique before load', 'Positions are earned before weight is added — on every track, for every level.'],
              ['02', 'Show up on time', 'Sessions start on the hour, together. Warm-ups are never skipped.'],
              ['03', 'Respect the floor', 'Re-rack, wipe down, make space. The room belongs to everyone training in it.'],
              ['04', 'Honest demonstration', 'This is a fictional club. No real records, coaches, certifications or results are claimed.'],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-5 border-b border-[var(--ik-line)] pb-5 last:border-0 last:pb-0">
                <span className="ik-display text-2xl leading-none text-[var(--ik-accent-text)] tabular-nums">{n}</span>
                <div>
                  <h3 className="font-bold uppercase tracking-tight">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed ik-muted">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/gym/membership" className="ik-btn">View Membership <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/gym/facilities" className="ik-btn ik-btn-outline">Facilities Tour</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

function GymContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Membership');
  const [msg, setMsg] = useState('');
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
      <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
        <div className="ik-wrap">
          <p className="ik-eyebrow">Front desk · Demo contact</p>
          <h1 className="ik-display mt-4 max-w-3xl text-[3.2rem] leading-[0.88] sm:text-6xl lg:text-[5.4rem]">
            Talk to the <span className="text-[var(--ik-accent-text)]">floor.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed ik-muted sm:text-[15px]">
            Membership questions, trial sessions or building a gym website with a working store? Send a demo
            message below or reach the front desk directly.
          </p>
        </div>
      </section>

      <section className="ik-wrap grid gap-8 py-12 md:grid-cols-12 md:py-16">
        <div className="space-y-4 md:col-span-5">
          <a href={BUSINESS_CONTACT.phoneHref} className="group flex items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center bg-[var(--ik-surface-2)]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Call or WhatsApp</span>
                <span className="mt-0.5 block text-lg font-bold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 ik-muted" aria-hidden="true" />
          </a>
          <a href={BUSINESS_CONTACT.emailHref} className="group flex items-center justify-between gap-4 border border-[var(--ik-line)] bg-[var(--ik-surface)] p-5 transition-colors hover:border-[var(--ik-accent)] sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--ik-surface-2)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] ik-muted">Email</span>
                <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 ik-muted" aria-hidden="true" />
          </a>
          <div className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 text-sm ik-muted">
            <p className="font-bold uppercase tracking-wide text-[var(--ik-ink)]">Club hours (demo)</p>
            <p className="mt-2 flex items-center gap-2"><Clock className="h-3.5 w-3.5" aria-hidden="true" />Mon – Fri · 6:00 AM – 11:00 PM PKT</p>
            <p className="mt-1.5 flex items-center gap-2"><Clock className="h-3.5 w-3.5" aria-hidden="true" />Sat – Sun · 8:00 AM – 9:00 PM PKT</p>
            <p className="mt-3 flex items-center gap-2 text-xs"><Users className="h-3.5 w-3.5" aria-hidden="true" />Coached classes as per demo timetable</p>
            <p className="mt-1.5 flex items-center gap-2 text-xs"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />Fictional location · Karachi (demo)</p>
          </div>
        </div>

        <div className="md:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center border border-[var(--ik-accent)] bg-[var(--ik-surface)] p-8 text-center sm:p-12">
              <CheckCircle2 className="h-11 w-11 text-[var(--ik-accent-text)]" aria-hidden="true" />
              <p className="ik-eyebrow mt-5 justify-center">Demo message prepared</p>
              <h2 className="ik-display mt-3 text-4xl leading-none sm:text-5xl">Thanks, {name.split(' ')[0]}.</h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed ik-muted">
                Nothing was sent or stored. Your sample {topic.toLowerCase()} message is ready to continue on
                WhatsApp if you want to discuss a real website or membership setup.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href={buildDemoInquiryUrl(`IRON DISTRICT FITNESS (${topic}: ${msg.slice(0, 100)})`, 'Gym & Fitness')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ik-btn"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setPhone('');
                    setMsg('');
                  }}
                  className="ik-btn ik-btn-outline"
                >
                  Write Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="border border-[var(--ik-line)] bg-[var(--ik-surface)] p-6 sm:p-8">
              <p className="ik-eyebrow">Send a demo message</p>
              <h2 className="ik-display mt-3 text-3xl leading-none">What can we help with?</h2>
              {err && (
                <p role="alert" className="mt-5 border border-[var(--ik-accent)] bg-[var(--ik-surface-2)] p-3 text-xs font-semibold">{err}</p>
              )}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="gym-name" className="ik-label">Your name *</label>
                  <input id="gym-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Hamza Ali" className="ik-input" />
                </div>
                <div>
                  <label htmlFor="gym-phone" className="ik-label">Pakistani mobile *</label>
                  <input id="gym-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="ik-input" />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="gym-topic" className="ik-label">Topic</label>
                <select id="gym-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="ik-input">
                  {['Membership', 'Trial Session', 'Store Order', 'Personal Training', 'Build a Website Like This'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="mt-5">
                <label htmlFor="gym-msg" className="ik-label">Message</label>
                <textarea id="gym-msg" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tell us what you need (optional in this demo)" className="ik-input resize-y" />
              </div>
              <button type="submit" className="ik-btn ik-btn-lg mt-7 w-full">
                Prepare Demo Message <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed ik-muted">
                Demo only — no message is stored, submitted or shared.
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

export default function GymIndustryRoute() {
  return (
    <IndustryShell brandId="gym" brandName="IRON DISTRICT FITNESS" categoryName="Gym & Fitness">
      <GymHeader />
      <main>
        <Routes>
          <Route index element={<GymHome />} />
          <Route path="membership" element={<GymMembership />} />
          <Route path="store" element={<GymStore />} />
          <Route path="cart" element={<GymCart />} />
          <Route path="nutrition" element={<GymNutrition />} />
          <Route path="programs" element={<GymPrograms />} />
          <Route path="trainers" element={<GymTrainers />} />
          <Route path="trainers/:slug" element={<TrainerDetail />} />
          <Route path="facilities" element={<GymFacilities />} />
          <Route path="timetable" element={<GymTimetable />} />
          <Route path="about" element={<GymAbout />} />
          <Route path="contact" element={<GymContact />} />
        </Routes>
      </main>
      <GymFooter />
    </IndustryShell>
  );
}
