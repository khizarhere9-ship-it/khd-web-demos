import React, { useEffect, useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Compass,
  Layers,
  MessageCircle,
  Monitor,
  MousePointer2,
  Palette,
  ShoppingBag,
  Sparkles,
  Star,
  Type,
} from 'lucide-react';
import type { SiteConfig } from '../../sites/types';
import { getSitesByCategory } from '../../sites/registry';
import { HOUSES, HERO_LABELS, CART_LABELS } from '../../sites/houses';
import { SHOWROOM_CATEGORIES } from '../../data/categories';
import { buildShowroomInquiryUrl } from '../../config/business-contact';
import '../../sites/css/selection.css';

const SHORT_LABELS: Record<string, string> = {
  restaurant: 'Restaurant',
  clothing: 'Clothing',
  jewellery: 'Jewellery',
  salon: 'Salon',
  perfume: 'Perfume',
  gym: 'Gym',
  'real-estate': 'Real Estate',
  architecture: 'Architecture',
  clinic: 'Clinic',
  education: 'Education',
  hotel: 'Hotel',
  travel: 'Travel',
  automobile: 'Automobile',
  events: 'Events',
  agency: 'Agency',
};

const UPPERCASE_HOUSES = new Set(['brut', 'cinema', 'tech', 'kinetic', 'deco']);

const stripMarks = (s: string) => s.replace(/[*_]/g, '');

const previewVars = (site: SiteConfig): React.CSSProperties => {
  const p = site.defaultTheme === 'dark' ? site.dark : site.light;
  return {
    '--p-bg': p.bg,
    '--p-ink': p.ink,
    '--p-accent': p.accent,
    '--p-accent-ink': p.accentInk ?? '#ffffff',
    '--p-accent2': p.accent,
    '--p-display': `'${site.display}'`,
    '--p-body': `'${site.body}'`,
    '--p-case': UPPERCASE_HOUSES.has(site.house) ? 'uppercase' : 'none',
  } as React.CSSProperties;
};

const ConceptCard: React.FC<{ site: SiteConfig; index: number }> = ({ site, index }) => {
  const house = HOUSES[site.house];
  const heroLabel = HERO_LABELS[site.hero.kind];
  const cartLabel = CART_LABELS[site.cart.style];
  const previewTitle = site.hero.title.map(stripMarks).join(' ');
  const palette = site.defaultTheme === 'dark' ? site.dark : site.light;

  return (
    <Link
      to={`/site/${site.slug}`}
      className="kc-card"
      style={previewVars(site)}
      aria-label={`Open ${site.brand} — ${house.label} concept website`}
    >
      <div className="kc-preview" data-house={site.house} aria-hidden="true">
        <div className="kc-preview-image">
          <img src={site.hero.images[0]} alt="" loading="lazy" draggable={false} />
        </div>
        <div className="kc-preview-top">
          <span className="kc-preview-mark">
            <i />
            {site.brand}
          </span>
          <span className="kc-preview-tag">
            {String(site.variant).padStart(2, '0')} · {house.label}
          </span>
        </div>
        <div className="kc-preview-mid">
          <span className="kc-preview-house">
            {site.hero.eyebrow}
          </span>
          <p className="kc-preview-title">{previewTitle}</p>
        </div>
        <div className="kc-preview-bottom">
          <span>
            {site.cursor ? 'Slow royal cursor' : site.hero.kind === 'slider' ? 'Slider hero' : heroLabel}
          </span>
          <span className="kc-preview-btn">
            {site.navCta?.label ?? 'Explore'} <ArrowRight size={12} strokeWidth={2.4} />
          </span>
        </div>
      </div>

      <div className="kc-card-body">
        <div className="kc-card-head">
          <div>
            <h3 className="kc-card-brand">{site.brand}</h3>
            <p className="kc-card-tagline">{site.tagline}</p>
          </div>
          <span className="kc-card-num">Concept {String(index + 1).padStart(2, '0')}</span>
        </div>

        <p className="kc-card-about">{site.about}</p>

        <div className="kc-chiprow">
          <span className="kc-chip" data-tone="accent">
            <Layers size={12} strokeWidth={2} /> {house.label}
          </span>
          <span className="kc-chip">
            <Monitor size={12} strokeWidth={2} /> {heroLabel}
          </span>
          <span className="kc-chip">
            <ShoppingBag size={12} strokeWidth={2} /> {cartLabel}
          </span>
          <span className="kc-chip">
            <Type size={12} strokeWidth={2} /> {site.display}
          </span>
          {site.cursor ? (
            <span className="kc-chip">
              <MousePointer2 size={13} strokeWidth={2} /> Slow cursor
            </span>
          ) : null}
        </div>

        <div className="kc-card-foot">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              minWidth: 0,
            }}
          >
            <Palette size={13} strokeWidth={2} style={{ flexShrink: 0 }} />
            <span className="kc-swatches" aria-hidden="true">
              <i style={{ background: palette.bg }} />
              <i style={{ background: palette.ink }} />
              <i style={{ background: palette.accent }} />
            </span>
            <span
              style={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {(site.services ?? []).slice(0, 2).join(' · ')}
            </span>
          </span>
          <span className="kc-open">
            Open website <ArrowUpRight size={15} strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </Link>
  );
};

export const SelectionPage: React.FC = () => {
  const { categoryId = '' } = useParams();
  const category = useMemo(
    () => SHOWROOM_CATEGORIES.find((c) => c.id === categoryId),
    [categoryId]
  );
  const sites = useMemo(
    () => (category ? getSitesByCategory(category.id) : []),
    [category]
  );

  useEffect(() => {
    if (!category) return;
    const prev = document.title;
    document.title = `${category.categoryName} — 5 Website Directions | KH Digital`;
    return () => {
      document.title = prev;
    };
  }, [category]);

  if (!category) return <Navigate to="/categories" replace />;

  const flagship = category;
  const slowCursorCount = sites.filter((s) => s.cursor).length;
  const sliderCount = sites.filter((s) => s.hero.kind === 'slider').length;
  const shortLabel = SHORT_LABELS[category.id] ?? category.categoryName;

  return (
    <div className="kc-page">
      <div className="kc-wrap">
        <div className="kc-topbar">
          <Link to="/categories" className="kc-crumb">
            <ArrowLeft size={14} strokeWidth={2} /> All 15 industries
          </Link>
          <nav className="kc-switcher" aria-label="Switch industry">
            {SHOWROOM_CATEGORIES.map((c) => (
              <Link
                key={c.id}
                to={`/collections/${c.id}`}
                data-active={c.id === category.id ? 'true' : 'false'}
              >
                {c.number} · {SHORT_LABELS[c.id] ?? c.categoryName}
              </Link>
            ))}
          </nav>
        </div>

        <header className="kc-hero">
          <div>
            <p className="kc-eyebrow">
              Industry {category.number} · {category.group} · 5 websites
            </p>
            <h1 className="kc-title">
              {category.categoryName} <em>— five directions.</em>
            </h1>
            <p className="kc-lead">
              Choose how your industry should feel online. Four brand-new 2D concept websites —
              each with its own house, palette, typography, hero, motion and cart — plus the
              original {flagship.brandName} flagship. Click any direction to open the full,
              scrollable website.
            </p>
          </div>

          <aside className="kc-hero-side">
            <div className="kc-hero-note">
              <strong>{sites.length + 1} websites</strong>
              <span>
                {sites.length} new 2D concepts + 1 flagship. Every concept is a fully built,
                mobile-friendly website with cart, WhatsApp enquiry and Khizar Hayat / KH Digital
                credit.
              </span>
              <div className="kc-chiprow" style={{ marginTop: 2 }}>
                <span className="kc-chip">
                  <Sparkles size={12} strokeWidth={2} /> {sites.length} new concepts
                </span>
                {slowCursorCount > 0 ? (
                  <span className="kc-chip">
                    <MousePointer2 size={12} strokeWidth={2} /> {slowCursorCount} slow-cursor
                  </span>
                ) : null}
                {sliderCount > 0 ? (
                  <span className="kc-chip">
                    <Compass size={12} strokeWidth={2} /> {sliderCount} slider hero
                  </span>
                ) : null}
              </div>
            </div>
            <a className="kc-flagship-link" href="#kc-flagship">
              <span>
                Jump to the flagship
                <small>{flagship.brandName}</small>
              </span>
              <ArrowRight size={16} strokeWidth={2.2} />
            </a>
          </aside>
        </header>

        <div className="kc-section-head">
          <h2>Pick a concept direction</h2>
          <p>4 new concepts · 0% overlap with each other or the flagship</p>
        </div>

        <div className="kc-grid">
          {sites.map((site, i) => (
            <ConceptCard key={site.slug} site={site} index={i} />
          ))}
        </div>

        <div className="kc-section-head" id="kc-flagship" style={{ scrollMarginTop: 90 }}>
          <h2>The flagship website</h2>
          <p>Existing full experience · 5th website in this category</p>
        </div>

        <Link
          to={flagship.route}
          className="kc-flag"
          aria-label={`Open flagship ${flagship.brandName} website`}
        >
          <div className="kc-flag-media">
            <img src={flagship.previewImage} alt={flagship.brandName} loading="lazy" draggable={false} />
            <span className="kc-flag-badge">Flagship · 5th website</span>
          </div>
          <div className="kc-flag-body">
            <span className="kc-flag-kicker">{flagship.categoryName}</span>
            <h3 className="kc-flag-brand">{flagship.brandName}</h3>
            <p className="kc-flag-text">{flagship.shortDescription}</p>
            <div className="kc-flag-meta">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <span className="kc-swatches" aria-hidden="true">
                  <i style={{ background: flagship.palette.bg }} />
                  <i style={{ background: flagship.palette.text }} />
                  <i style={{ background: flagship.palette.accent }} />
                </span>
                {flagship.palette.bg} · {flagship.palette.accent}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Type size={13} strokeWidth={2} /> {flagship.fonts}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Star size={13} strokeWidth={2} /> {flagship.features.length} signature features
              </span>
            </div>
            <span className="kc-flag-cta">
              Open flagship website <ArrowUpRight size={16} strokeWidth={2.2} />
            </span>
          </div>
        </Link>

        <section className="kc-strip">
          <div>
            <h3>Want one of these directions for your own brand?</h3>
            <p>
              Tell us the concept that fits your business — we replace the demo content with your
              real products, services, prices and WhatsApp number, then launch it live.
            </p>
          </div>
          <a
            href={buildShowroomInquiryUrl(`${shortLabel} website direction`)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} strokeWidth={2.2} /> Discuss on WhatsApp
          </a>
        </section>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            justifyContent: 'center',
            marginTop: 30,
            fontSize: 12.5,
            color: 'var(--kc-soft)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Bookmark size={13} strokeWidth={2} /> Every concept is a 2D-only website — no 3D anywhere
          </span>
          <span aria-hidden="true">·</span>
          <span>Crafted by Khizar Hayat · KH Digital</span>
        </div>
      </div>
    </div>
  );
};
