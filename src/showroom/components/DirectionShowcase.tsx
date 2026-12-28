import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Crown, Layers, Sparkles } from 'lucide-react';
import { SHOWROOM_CATEGORIES } from '../../data/categories';
import { ALL_SITES } from '../../sites/registry';
import { HOUSES } from '../../sites/houses';
import type { SiteConfig, ThemeMode } from '../../sites/types';
import './direction-showcase.css';

const SHORT: Record<string, string> = {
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
    <Link to={`/site/${site.slug}`} className="ds-mini" style={vars} aria-label={`Open ${site.brand} concept website`}>
      <div className="ds-mini-art">
        <img src={site.hero.images[0]} alt="" loading="lazy" draggable={false} />
        <span className="ds-mini-num">0{site.variant}</span>
        <div className="ds-mini-copy">
          <span className="ds-mini-brand">{site.brand}</span>
          <span className="ds-mini-title">{site.hero.title.map(strip).slice(0, 2).join(' ')}</span>
        </div>
      </div>
      <div className="ds-mini-foot">
        <div>
          <span className="ds-mini-house">
            <Layers size={11} strokeWidth={2.2} /> {house.label}
          </span>
          <span className="ds-mini-sub">{site.display}</span>
        </div>
        <span className="ds-mini-go">
          <ArrowUpRight size={15} strokeWidth={2.2} />
        </span>
      </div>
    </Link>
  );
};

const DirectionShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState('clothing');
  const category = useMemo(
    () => SHOWROOM_CATEGORIES.find((c) => c.id === activeId) ?? SHOWROOM_CATEGORIES[0],
    [activeId]
  );
  const concepts = useMemo(
    () => ALL_SITES.filter((s) => s.category === activeId).sort((a, b) => a.variant - b.variant),
    [activeId]
  );
  const isDark = (mode: ThemeMode) => mode === 'dark';

  return (
    <section className="ds-band" aria-labelledby="ds-title">
      <div className="sr-wrap">
        <div className="ds-head">
          <div>
            <span className="ds-eyebrow">
              <Sparkles size={13} strokeWidth={2.2} /> The five-direction system
            </span>
            <h2 id="ds-title" className="ds-title">
              One industry. <em>Five</em> websites.
            </h2>
            <p className="ds-lead">
              Every industry now opens with five complete websites — four brand-new 2D concept
              directions, each from a different design house, colour world, typeface pairing, hero
              style and cart — plus the original flagship. Pick an industry, then pick a direction.
            </p>
          </div>
          <Link to={`/collections/${category.id}`} className="ds-all">
            See all {concepts.length + 1} {SHORT[category.id] ?? category.id} websites
            <ArrowRight size={15} strokeWidth={2.2} />
          </Link>
        </div>

        <div className="ds-tabs" role="tablist" aria-label="Choose an industry">
          {SHOWROOM_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeId === cat.id}
              className={`ds-tab ${activeId === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveId(cat.id)}
            >
              <span className="ds-tab-num">{cat.number}</span>
              {SHORT[cat.id] ?? cat.categoryName}
              <span className="ds-tab-count">5</span>
            </button>
          ))}
        </div>

        <div className="ds-grid" role="tabpanel">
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
                <Crown size={11} strokeWidth={2.2} /> 05
              </span>
              <div className="ds-mini-copy">
                <span className="ds-mini-brand">{category.brandName}</span>
                <span className="ds-mini-title">Original flagship</span>
              </div>
            </div>
            <div className="ds-mini-foot">
              <div>
                <span className="ds-mini-house">
                  <Sparkles size={11} strokeWidth={2.2} /> Flagship experience
                </span>
                <span className="ds-mini-sub">{category.fonts}</span>
              </div>
              <span className="ds-mini-go">
                <ArrowUpRight size={15} strokeWidth={2.2} />
              </span>
            </div>
          </Link>
        </div>

        <p className="ds-note">
          {concepts.length} new concept{concepts.length === 1 ? '' : 's'} in {SHORT[category.id] ?? category.id}
          {' · '}
          {concepts.filter((s) => isDark(s.defaultTheme)).length} dark-first
          {' · '}
          {concepts.filter((s) => s.cursor).length} with the slow royal cursor
          {' · '}
          {concepts.filter((s) => s.hero.kind === 'slider').length} with a slider hero
          {' · '}
          <Link to={`/collections/${category.id}`}>compare all five directions</Link>
        </p>
      </div>
    </section>
  );
};

export default DirectionShowcase;
