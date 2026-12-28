import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, MessageSquare, Palette, PenTool, ShieldCheck, Sparkles } from 'lucide-react';
import { buildShowroomInquiryUrl } from '../../config/business-contact';

const PRINCIPLES = [
  {
    icon: PenTool,
    num: '01',
    title: 'Direction before decoration',
    text: 'Every experience starts with a point of view: who the brand serves, how it should feel and what a visitor must do next. Layout, type and colour follow that decision — never the other way around.',
  },
  {
    icon: Palette,
    num: '02',
    title: 'Craft in both modes',
    text: 'Dark mode is not an afterthought or an inverted filter. Each brand’s Light and Dark palettes are tuned separately for contrast, warmth and legibility across every screen.',
  },
  {
    icon: Sparkles,
    num: '03',
    title: 'Details with a reason',
    text: 'Hover states, editorial numbering, image crops and considered whitespace are there to guide attention and build trust — not to show off. Premium is simply the absence of sloppy decisions.',
  },
  {
    icon: ShieldCheck,
    num: '04',
    title: 'Honest demo experiences',
    text: 'All fictional brands, prices and bookings are clearly labelled. Forms validate locally and prepare a message for WhatsApp; no sensitive medical, payment or personal data is ever collected.',
  },
];

export const AboutPage: React.FC = () => (
  <div>
    {/* Hero */}
    <section className="sr-page-hero">
      <div className="sr-wrap py-14 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="sr-reveal lg:col-span-7">
            <span className="sr-eyebrow">The studio behind the showroom</span>
            <h1 className="sr-display mt-5 text-[3.3rem] leading-[0.9] sm:text-7xl lg:text-[5.8rem]">
              We don’t decorate businesses. We <span className="sr-italic text-[var(--sr-accent-text)]">position</span> them.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--sr-muted)]">
              KH Digital Showroom is a working gallery of independently art-directed websites for Pakistani businesses. Instead of talking about what a great site could look like, we built fifteen of them so you can click through the idea before you commission your own.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/categories" className="sr-btn">
                Explore the work <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={buildShowroomInquiryUrl('Custom Website Consultation')} target="_blank" rel="noopener noreferrer" className="sr-btn sr-btn-outline">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Discuss your brand
              </a>
            </div>
          </div>

          <div className="sr-reveal sr-reveal-2 lg:col-span-5">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-[20px] border border-[var(--sr-line)] bg-[var(--sr-surface)] shadow-[0_30px_70px_-40px_var(--sr-shadow)]">
                <img src="/assets/industries/events/vow.jpg" alt="Everafter Events cinematic wedding preview" className="aspect-[4/5] w-full object-cover" />
              </div>
              <div className="col-span-4 flex flex-col gap-4 pt-10">
                <div className="overflow-hidden rounded-[16px] border border-[var(--sr-line)]">
                  <img src="/assets/industries/travel/hiker.jpg" alt="Horizon Trails mountain preview" className="aspect-[3/4] w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-[16px] border border-[var(--sr-line)]">
                  <img src="/assets/industries/jewellery/model.jpg" alt="Aurelle Fine Jewels preview" className="aspect-[3/4] w-full object-cover" />
                </div>
              </div>
              <div className="col-span-12 flex items-center justify-between gap-4 rounded-[16px] border border-[var(--sr-line)] bg-[var(--sr-surface)] px-5 py-4">
                <div>
                  <p className="sr-display text-3xl leading-none">15 worlds, one standard.</p>
                  <p className="mt-1 text-xs text-[var(--sr-muted)]">Every screen, route and theme built by hand.</p>
                </div>
                <span className="sr-card-arrow"><ArrowUpRight className="h-4 w-4" /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Manifesto */}
    <section className="sr-wrap py-16 md:py-24">
      <div className="grid gap-10 border-b border-[var(--sr-line)] pb-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <span className="sr-eyebrow">Why this exists</span>
          <h2 className="sr-display mt-4 text-4xl leading-[0.98] sm:text-5xl">
            Business owners deserve to <span className="sr-italic">see</span> the idea, not imagine it.
          </h2>
        </div>
        <div className="space-y-5 text-[16px] leading-relaxed text-[var(--sr-muted)] sm:text-[17px] lg:col-span-8">
          <p>
            Most website conversations start with a collage of vague references and end with a template wearing someone else’s colours. It is hard to know what you are buying until it is already built.
          </p>
          <p className="text-[var(--sr-ink)]">
            So we reversed the process. Fifteen trade categories, fifteen distinct fictional brands — each with its own type pairing, colour architecture, page structure and industry-native interactions, from variant carts and date-range pickers to step-by-step briefs and budget estimators.
          </p>
          <p>
            The result is a showroom you can actually use: open a clothing atelier, change its theme, add a piece to the bag, run a demo checkout. Then picture the same level of care applied to your logo, your menu, your listings, your story.
          </p>
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            {[
              'No page-builder templates',
              'Original, hand-composed layouts',
              'Mobile-first responsive build',
              'Accessible contrast & focus states',
              'Light / Dark / System per brand',
              'Clear demo labelling throughout',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-[var(--sr-ink)]">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--sr-accent)] text-[var(--sr-accent-ink)]">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Principles */}
      <div className="mt-16 md:mt-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="sr-eyebrow">How we think</span>
            <h2 className="sr-display mt-4 text-4xl sm:text-5xl">Four principles behind every screen.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--sr-muted)]">
            The same standard applies whether we are designing a bridal studio or a car dealership.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PRINCIPLES.map(({ icon: Icon, num, title, text }) => (
            <article key={num} className="rounded-[22px] border border-[var(--sr-line)] bg-[var(--sr-surface)] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--sr-bg-2)] text-[var(--sr-ink)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="sr-display text-4xl text-[var(--sr-muted)]/45 tabular-nums">{num}</span>
              </div>
              <h3 className="sr-display mt-8 text-[32px] leading-[1.02]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--sr-muted)]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* Dark band CTA */}
    <section className="bg-[var(--sr-bg)] pb-16 md:pb-24">
      <div className="sr-wrap">
        <div className="relative overflow-hidden rounded-[26px] bg-[var(--sr-band)] px-6 py-12 text-[var(--sr-band-ink)] sm:px-12 md:py-16">
          <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border border-white/10" aria-hidden="true" />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F58C68]">Your world next</span>
              <h2 className="sr-display mt-4 text-4xl leading-[0.98] sm:text-5xl md:text-6xl">
                See something that feels like <span className="sr-italic text-[#F58C68]">your</span> business? Let’s build the real thing.
              </h2>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link to="/contact" className="sr-btn sr-btn-band">
                Start a project <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/categories" className="sr-btn sr-btn-ghost-band">Browse experiences</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);
