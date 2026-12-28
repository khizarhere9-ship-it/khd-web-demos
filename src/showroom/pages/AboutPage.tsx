import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MessageSquare,
  Palette,
  PenTool,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_CONTACT, buildShowroomInquiryUrl } from '../../config/business-contact';
import { SHOWROOM_CATEGORIES } from '../../data/categories';

const CATEGORY_COUNT = SHOWROOM_CATEGORIES.length; // 16
const SITE_COUNT = CATEGORY_COUNT * 5; // 80
const CONCEPT_COUNT = CATEGORY_COUNT * 4; // 64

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

const CHECKS = [
  'No page-builder templates',
  'Original, hand-composed layouts',
  'Mobile-first responsive build',
  'Accessible contrast & focus states',
  'Light / Dark / System per brand',
  'Clear demo labelling throughout',
];

export const AboutPage: React.FC = () => (
  <div>
    {/* ── Hero ─────────────────────────────────────────────── */}
    <section className="sr-page-hero">
      <div className="sr-wrap sr-page-hero-inner">
        <div className="sr-about-grid">
          <div className="sr-reveal">
            <span className="sr-eyebrow">The studio behind the showroom</span>
            <h1 className="sr-page-title">
              We don’t decorate businesses. We <span className="sr-italic">position</span> them.
            </h1>
            <p className="sr-page-lead">
              KH Digital Showroom is a working gallery of independently art-directed websites for
              Pakistani businesses. Instead of talking about what a great site could look like, we
              built {SITE_COUNT} of them across {CATEGORY_COUNT} industries so you can click through
              the idea before you commission your own.
            </p>
            <div className="sr-hero-actions">
              <Link to="/categories" className="sr-btn">
                Explore the work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildShowroomInquiryUrl('Custom Website Consultation')}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-btn sr-btn-outline"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Discuss your brand
              </a>
            </div>
          </div>

          <div className="sr-reveal sr-reveal-2">
            <div className="sr-about-collage">
              <div className="sr-about-img sr-about-a">
                <img
                  src="/assets/industries/industrial/solar-field.jpg"
                  alt="Qila Industries utility-scale solar array — flagship preview"
                />
              </div>
              <div className="sr-about-img sr-about-b">
                <img
                  src="/assets/industries/events/vow.jpg"
                  alt="Everafter Events cinematic wedding preview"
                />
              </div>
              <div className="sr-about-img sr-about-c">
                <img
                  src="/assets/industries/jewellery/model.jpg"
                  alt="Aurelle Fine Jewels editorial preview"
                />
              </div>
              <div className="sr-about-plaque">
                <div>
                  <p className="sr-about-plaque-title">{CATEGORY_COUNT} worlds, one standard.</p>
                  <p className="sr-about-plaque-sub">
                    Every screen, route and theme built by hand.
                  </p>
                </div>
                <span className="sr-card-arrow" aria-hidden="true">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── Stats band ───────────────────────────────────────── */}
    <section className="sr-about-band" aria-label="Showroom in numbers">
      <div className="sr-wrap">
        <div className="sr-about-stats">
          {[
            { num: String(CATEGORY_COUNT), label: 'Industry worlds' },
            { num: String(SITE_COUNT), label: 'Complete websites' },
            { num: String(CONCEPT_COUNT), label: 'New 2D concepts' },
            { num: '12', label: 'Design houses' },
          ].map((s) => (
            <div key={s.label} className="sr-about-stat">
              <span className="sr-about-stat-num">
                <em>{s.num}</em>
              </span>
              <span className="sr-about-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Manifesto ────────────────────────────────────────── */}
    <section className="sr-section">
      <div className="sr-wrap sr-manifesto">
        <div>
          <span className="sr-eyebrow">Why this exists</span>
          <h2 className="sr-why-title">
            Business owners deserve to <span className="sr-italic">see</span> the idea, not imagine
            it.
          </h2>
        </div>
        <div>
          <div className="sr-manifesto-copy">
            <p>
              Most website conversations start with a collage of vague references and end with a
              template wearing someone else’s colours. It is hard to know what you are buying until
              it is already built.
            </p>
            <p>
              <strong>
                So we reversed the process. {CATEGORY_COUNT} trade categories, {SITE_COUNT}{' '}
                distinct fictional websites — five complete directions per industry, each with its
                own type pairing, colour architecture, page structure and industry-native
                interactions, from variant carts and date-range pickers to division packages and
                enquiry panels.
              </strong>
            </p>
            <p>
              The result is a showroom you can actually use: open a clothing atelier, change its
              theme, add a piece to the bag, run a demo checkout. Then open a solar EPC, switch its
              hero slide and send a project enquiry. Picture the same level of care applied to your
              logo, your menu, your listings, your story.
            </p>
          </div>
          <div className="sr-checklist">
            {CHECKS.map((item) => (
              <div key={item} className="sr-check-item">
                <span className="sr-check-mark" aria-hidden="true">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ── Principles ───────────────────────────────────────── */}
    <section className="sr-wrap pb-16 md:pb-24">
      <div className="sr-sec-head">
        <div>
          <span className="sr-eyebrow">How we think</span>
          <h2 className="sr-sec-title">Four principles behind every screen.</h2>
        </div>
        <p className="sr-sec-lead max-w-sm">
          The same standard applies whether we are designing a bridal studio, an industrial group
          or a car dealership.
        </p>
      </div>
      <div className="sr-principles">
        {PRINCIPLES.map(({ icon: Icon, num, title, text }) => (
          <article key={num} className="sr-principle">
            <span className="sr-principle-num">{num}</span>
            <span className="sr-principle-icon" aria-hidden="true">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="sr-principle-title">{title}</h3>
            <p className="sr-principle-text">{text}</p>
          </article>
        ))}
      </div>
    </section>

    {/* ── CTA band ─────────────────────────────────────────── */}
    <section className="sr-cta-sec">
      <div className="sr-wrap">
        <div className="sr-cta-panel">
          <div className="sr-cta-grid">
            <div>
              <span className="sr-cta-eyebrow">
                <i aria-hidden="true" /> Your world next
              </span>
              <h2 className="sr-cta-title">
                See something that feels like <span className="sr-italic">your</span> business?
                Let’s build the real thing.
              </h2>
              <div className="sr-cta-actions">
                <Link to="/contact" className="sr-btn sr-btn-band">
                  Start a project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/categories" className="sr-btn sr-btn-ghost-band">
                  Browse {SITE_COUNT} websites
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
