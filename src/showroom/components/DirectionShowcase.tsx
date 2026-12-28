import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Crown, Layers, Sparkles } from 'lucide-react';
import { SHOWROOM_CATEGORIES } from '../../data/categories';
import { ALL_SITES } from '../../sites/registry';
import { HOUSES } from '../../sites/houses';
import { categoryShort } from '../../data/categoryShort';
import { prefersReducedMotion } from '../../sites/hooks';
import type { SiteConfig, ThemeMode } from '../../sites/types';
import './direction-showcase.css';

const strip = (s: string) => s.replace(/[*_]/g, '');

const ConceptMini: React.FC<{ site: SiteConfig }> = ({ site }) => {
  const pal: SiteConfig['light'] = site.defaultTheme === 'dark' ? site.dark : site.light;
  const house = HOUSES[site.house];
  const vars = {
    '--m-bg': pal.bg,
    '--m-ink': pal.ink,
    '--m-accent': pal.accent,
    '--m-accent-ink': pal.accentInk ?? '#ffffff',
    '--m-display': `'${site.display}'`,
    '--m-upper': ['brut', 'cinema', 'tech', 'kinetic', 'deco'].includes(site.house) ? 'uppercase' : 'none',
  } as React.CSSProperties;

  return (
    <Link
      to={`/site/${site.slug}`}
      className="ds-mini"
      style={vars}
      aria-label={`Open ${site.brand} concept website`}
    >
      <div className="ds-mini-art">
        <img src={site.hero.images[0]} alt="" loading="lazy" draggable={false} />
        <span className="ds-mini-num">0{site.variant}</span>
        <span className="ds-mini-palette" aria-hidden="true">
          <i style={{ background: pal.bg }} />
          <i style={{ background: pal.ink }} />
          <i style={{ background: pal.accent }} />
        </span>
        <div className="ds-mini-copy">
          <span className="ds-mini-brand">{site.brand}</span>
          <span className="ds-mini-title">{site.hero.title.map(strip).slice(0, 2).join(' ')}</span>
        </div>
      </div>
      <div className="ds-mini-foot">
        <div>
          <span className="ds-mini-house">
            <Layers size={11} strokeWidth={2.2} aria-hidden="true" /> {house.label}
          </span>
          <span className="ds-mini-sub">
            {site.display} · {site.defaultTheme === 'dark' ? 'Dark-first' : 'Light-first'}
          </span>
        </div>
        <span className="ds-mini-go" aria-hidden="true">
          <ArrowUpRight size={15} strokeWidth={2.2} />
        </span>
      </div>
    </Link>
  );
};

const DirectionShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState('clothing');
  const tabsRef = useRef<HTMLDivElement>(null);
  const category = useMemo(
    () => SHOWROOM_CATEGORIES.find((c) => c.id === activeId) ?? SHOWROOM_CATEGORIES[0],
    [activeId]
  );
  const concepts = useMemo(
    () => ALL_SITES.filter((s) => s.category === activeId).sort((a, b) => a.variant - b.variant),
    [activeId]
  );
  const isDark = (mode: ThemeMode) => mode === 'dark';

  const selectCategory = (id: string, el?: HTMLButtonElement | null) => {
    setActiveId(id);
    const wrap = tabsRef.current;
    if (!wrap || !el) return;
    const target = el.offsetLeft - (wrap.clientWidth - el.offsetWidth) / 2;
    wrap.scrollTo({ left: Math.max(0, target), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const wrap = tabsRef.current;
    if (!wrap) return;
    const btns = Array.from(wrap.querySelectorAll<HTMLButtonElement>('button[role="tab"]'));
    const idx = btns.findIndex((b) => b.dataset.id === activeId);
    const next = e.key === 'ArrowRight' ? (idx + 1) % btns.length : (idx - 1 + btns.length) % btns.length;
    const target = btns[next];
    if (!target) return;
    e.preventDefault();
    target.focus();
    selectCategory(target.dataset.id ?? activeId, target);
  };

  return (
    <section className="ds-band" aria-labelledby="ds-title">
      <div className="sr-wrap">
        <div className="ds-head">
          <div className="ds-head-copy">
            <span className="ds-eyebrow">
              <Sparkles size={13} strokeWidth={2.2} aria-hidden="true" /> The five-direction system
            </span>
            <h2 id="ds-title" className="ds-title">
              One industry. <em>Five</em> websites.
            </h2>
            <p className="ds-lead">
              Every industry opens with five complete websites — four brand-new 2D concept directions, each
              from a different design house, colour world, typeface pairing, hero style and cart, plus the
              flagship website at number five. Pick an industry, then pick a direction.
            </p>
          </div>
          <div className="ds-head-side">
            <div className="ds-legend" aria-hidden="true">
              <span>
                <i className="ds-legend-dot" /> 4 new concepts
              </span>
              <span>
                <Crown size={11} strokeWidth={2.2} /> 1 flagship
              </span>
            </div>
            <Link to={`/collections/${category.id}`} className="ds-all">
              See all {concepts.length + 1} {categoryShort(category.id)} websites
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="ds-tabs-wrap">
          <div
            ref={tabsRef}
            className="ds-tabs"
            role="tablist"
            aria-label="Choose an industry"
            onKeyDown={onTabKeyDown}
          >
            {SHOWROOM_CATEGORIES.map((cat) => {
              const selected = activeId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  data-id={cat.id}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  className={`ds-tab ${selected ? 'is-active' : ''}`}
                  onClick={(e) => selectCategory(cat.id, e.currentTarget)}
                >
                  <span className="ds-tab-num">{cat.number}</span>
                  {categoryShort(cat.id, cat.categoryName)}
                  <span className="ds-tab-count">5</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="ds-grid" role="tabpanel" key={activeId}>
          {concepts.map((site) => (
            <ConceptMini key={site.slug} site={site} />
          ))}

          <Link
            to={category.route}
            className="ds-mini ds-mini-flag"
            aria-label={`Open flagship ${category.brandName} website`}
          >
            <div className="ds-mini-art">
              <img src={category.previewImage} alt="" loading="lazy" draggable={false} />
              <span className="ds-mini-num ds-mini-num-flag">
                <Crown size={11} strokeWidth={2.2} aria-hidden="true" /> 05
              </span>
              <span className="ds-mini-palette" aria-hidden="true">
                <i style={{ background: category.palette.bg }} />
                <i style={{ background: category.palette.text }} />
                <i style={{ background: category.palette.accent }} />
              </span>
              <div className="ds-mini-copy">
                <span className="ds-mini-brand">{category.brandName}</span>
                <span className="ds-mini-title">Flagship website</span>
              </div>
            </div>
            <div className="ds-mini-foot">
              <div>
                <span className="ds-mini-house">
                  <Crown size={11} strokeWidth={2.2} aria-hidden="true" /> Flagship · 5th direction
                </span>
                <span className="ds-mini-sub">{category.fonts}</span>
              </div>
              <span className="ds-mini-go" aria-hidden="true">
                <ArrowUpRight size={15} strokeWidth={2.2} />
              </span>
            </div>
          </Link>
        </div>

        <div className="ds-foot">
          <p className="ds-note">
            {[
              `${concepts.length} new concept${concepts.length === 1 ? '' : 's'} in ${categoryShort(category.id)}`,
              `${concepts.filter((s) => isDark(s.defaultTheme)).length} dark-first`,
              concepts.filter((s) => s.cursor).length > 0
                ? `${concepts.filter((s) => s.cursor).length} with the slow royal cursor`
                : null,
              concepts.filter((s) => s.hero.kind === 'slider').length > 0
                ? `${concepts.filter((s) => s.hero.kind === 'slider').length} with a slider hero`
                : null,
            ]
              .filter(Boolean)
              .join(' · ')}
          </p>
          <Link to={`/collections/${category.id}`} className="ds-compare">
            Compare all five directions
            <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DirectionShowcase;
