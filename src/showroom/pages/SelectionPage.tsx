import React, { useEffect, useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Compass,
  Crown,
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
import { categoryShort } from '../../data/categoryShort';
import { buildShowroomInquiryUrl } from '../../config/business-contact';
import '../../sites/css/selection.css';

const UPPERCASE_HOUSES = new Set(['brut', 'cinema', 'tech', 'kinetic', 'deco']);

const stripMarks = (s: string) => s.replace(/[*_]/g, '');

const previewVars = (site: SiteConfig): React.CSSProperties =>
  ({
    '--p-bg': (site.defaultTheme === 'dark' ? site.dark : site.light).bg,
    '--p-ink': (site.defaultTheme === 'dark' ? site.dark : site.light).ink,
    '--p-accent': (site.defaultTheme === 'dark' ? site.dark : site.light).accent,
    '--p-accent-ink': (site.defaultTheme === 'dark' ? site.dark : site.light).accentInk ?? '#ffffff',
    '--p-accent2': (site.defaultTheme === 'dark' ? site.dark : site.light).accent,
    '--p-display': `'${site.display}'`,
    '--p-body': `'${site.body}'`,
    '--p-case': UPPERCASE_HOUSES.has(site.house) ? 'uppercase' : 'none',
  }) as React.CSSProperties;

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
      <div className="kc-chrome" aria-hidden="true">
        <span className="kc-chrome-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="kc-chrome-url">khdigital.showroom/site/{site.slug}</span>
        <span className="kc-chrome-tag">
          {site.defaultTheme === 'dark' ? 'Dark-first' : 'Light-first'}
        </span>
      </div>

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
          <span className="kc-preview-house">{site.hero.eyebrow}</span>
          <p className="kc-preview-title">{previewTitle}</p>
        </div>
        <div className="kc-preview-bottom">
          <span>
            {site.cursor
              ? 'Slow royal cursor'
              : site.hero.kind === 'slider'
                ? 'Slider hero'
                : heroLabel}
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
          <span className="kc-card-foot-info">
            <Palette size={13} strokeWidth={2} style={{ flexShrink: 0 }} />
            <span className="kc-swatches" aria-hidden="true">
              <i style={{ background: palette.bg }} />
              <i style={{ background: palette.ink }} />
              <i style={{ background: palette.accent }} />
            </span>
            <span className="kc-card-foot-text">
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
  const isOriginalFlagship = category.id === 'restaurant';
  const flagshipBadge = isOriginalFlagship ? 'Original flagship · 01' : 'Flagship · 05';
  const slowCursorCount = sites.filter((s) => s.cursor).length;
  const sliderCount = sites.filter((s) => s.hero.kind === 'slider').length;
  const shortLabel = categoryShort(category.id, category.categoryName);

  return (
    <div className="kc-page">
      <div className="sr-wrap">
        {/* ── Topbar: back + 16-industry switcher ─────────────── */}
        <div className="kc-topbar">
          <Link to="/categories" className="kc-crumb">
            <ArrowLeft size={14} strokeWidth={2.2} aria-hidden="true" />
            All {SHOWROOM_CATEGORIES.length} industries
          </Link>
          <nav className="kc-switcher" aria-label="Switch industry">
            {SHOWROOM_CATEGORIES.map((c) => (
              <Link
                key={c.id}
                to={`/collections/${c.id}`}
                data-active={c.id === category.id ? 'true' : 'false'}
                aria-current={c.id === category.id ? 'page' : undefined}
              >
                <span>{c.number}</span>
                {categoryShort(c.id, c.categoryName)}
              </Link>
            ))}
          </nav>
        </div>

        {/* ── Hero ────────────────────────────────────────────── */}
        <header className="kc-hero">
          <div className="kc-hero-copy sr-reveal">
            <p className="kc-eyebrow">
              Industry {category.number} · {category.group} · 5 websites
            </p>
            <h1 className="kc-title">
              {category.categoryName} <em>— five directions.</em>
            </h1>
            <p className="kc-lead">
              Choose how your industry should feel online. Four brand-new 2D concept websites — each
              with its own design house, palette, typography, hero, motion and cart — plus the{' '}
              {flagship.brandName} flagship. Click any direction to open the full, scrollable
              website.
            </p>
            <div className="kc-hero-meta">
              <span className="kc-meta-item">
                <span className="kc-swatches" aria-hidden="true">
                  <i style={{ background: category.palette.bg }} />
                  <i style={{ background: category.palette.text }} />
                  <i style={{ background: category.palette.accent }} />
                </span>
                {category.palette.bg} · {category.palette.accent}
              </span>
              <span className="kc-meta-item">
                <Type size={13} strokeWidth={2} aria-hidden="true" /> {category.fonts}
              </span>
              <span className="kc-meta-item">
                <Layers size={13} strokeWidth={2} aria-hidden="true" /> 4 new concepts + 1 flagship
              </span>
            </div>
          </div>

          <aside className="kc-hero-side sr-reveal sr-reveal-2">
            <div className="kc-hero-note">
              <strong>{sites.length + 1} websites, one industry</strong>
              <span>
                {sites.length} new 2D concepts + 1 flagship. Every concept is a fully built,
                mobile-friendly website with its own cart or enquiry flow and Khizar Hayat / KH
                Digital credit.
              </span>
              <div className="kc-chiprow">
                <span className="kc-chip" data-tone="accent">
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
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </aside>
        </header>

        {/* ── Four concept directions ─────────────────────────── */}
        <div className="kc-section-head">
          <div>
            <span className="kc-kicker">Four new directions</span>
            <h2>Pick a concept direction</h2>
          </div>
          <p>
            {sites.length} new concepts · 0% overlap with each other or the flagship
          </p>
        </div>

        <div className="kc-grid">
          {sites.map((site, i) => (
            <ConceptCard key={site.slug} site={site} index={i} />
          ))}
        </div>

        {/* ── Flagship website ────────────────────────────────── */}
        <div className="kc-section-head" id="kc-flagship" style={{ scrollMarginTop: 100 }}>
          <div>
            <span className="kc-kicker">The fifth website</span>
            <h2>The flagship website</h2>
          </div>
          <p>
            {isOriginalFlagship
              ? 'Original flagship · the site that started the showroom'
              : 'Flagship website · 5th website in this category'}
          </p>
        </div>

        <Link
          to={flagship.route}
          className="kc-flag"
          aria-label={`Open flagship ${flagship.brandName} website`}
        >
          <div className="kc-chrome kc-flag-chrome" aria-hidden="true">
            <span className="kc-chrome-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="kc-chrome-url">khdigital.showroom{flagship.route}</span>
            <span className="kc-chrome-tag">{flagshipBadge}</span>
          </div>

          <div className="kc-flag-media">
            <img
              src={flagship.previewImage}
              alt={`${flagship.brandName} flagship website preview`}
              loading="lazy"
              draggable={false}
            />
            <span className="kc-flag-badge">
              <Crown size={12} strokeWidth={2.2} aria-hidden="true" />
              {flagshipBadge}
            </span>
          </div>

          <div className="kc-flag-body">
            <span className="kc-flag-kicker">
              <Crown size={12} strokeWidth={2.2} aria-hidden="true" />
              {flagship.categoryName}
            </span>
            <h3 className="kc-flag-brand">{flagship.brandName}</h3>
            <p className="kc-flag-text">{flagship.shortDescription}</p>
            <div className="kc-flag-meta">
              <span className="kc-meta-item">
                <span className="kc-swatches" aria-hidden="true">
                  <i style={{ background: flagship.palette.bg }} />
                  <i style={{ background: flagship.palette.text }} />
                  <i style={{ background: flagship.palette.accent }} />
                </span>
                {flagship.palette.bg} · {flagship.palette.accent}
              </span>
              <span className="kc-meta-item">
                <Type size={13} strokeWidth={2} aria-hidden="true" /> {flagship.fonts}
              </span>
              <span className="kc-meta-item">
                <Star size={13} strokeWidth={2} aria-hidden="true" /> {flagship.features.length}{' '}
                signature features
              </span>
            </div>
            <span className="kc-flag-cta">
              Open flagship website
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </span>
          </div>
        </Link>

        {/* ── CTA strip ───────────────────────────────────────── */}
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
            <MessageCircle size={16} strokeWidth={2.2} aria-hidden="true" /> Discuss on WhatsApp
          </a>
        </section>

        <div className="kc-credit">
          <span>
            <Bookmark size={13} strokeWidth={2} aria-hidden="true" /> Every concept is a 2D-only
            website — no 3D anywhere
          </span>
          <span aria-hidden="true">·</span>
          <span>Crafted by Khizar Hayat · KH Digital</span>
        </div>
      </div>
    </div>
  );
};
