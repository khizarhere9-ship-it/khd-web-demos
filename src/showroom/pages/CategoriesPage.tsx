import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Layers, Search, X } from 'lucide-react';
import { CATEGORY_GROUPS, SHOWROOM_CATEGORIES } from '../../data/categories';

const CATEGORY_COUNT = SHOWROOM_CATEGORIES.length; // 16
const SITE_COUNT = CATEGORY_COUNT * 5; // 80
const CONCEPT_COUNT = CATEGORY_COUNT * 4; // 64

export const CategoriesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const activeGroup = searchParams.get('group') ?? 'All';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || (key === 'group' && value === 'All')) next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const clearAll = () => setSearchParams({}, { replace: true });

  const groupCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    SHOWROOM_CATEGORIES.forEach((cat) => {
      counts[cat.group] = (counts[cat.group] ?? 0) + 1;
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHOWROOM_CATEGORIES.filter((cat) => {
      if (activeGroup !== 'All' && cat.group !== activeGroup) return false;
      if (!q) return true;
      return (
        cat.id.toLowerCase().includes(q) ||
        cat.categoryName.toLowerCase().includes(q) ||
        cat.brandName.toLowerCase().includes(q) ||
        cat.shortDescription.toLowerCase().includes(q) ||
        cat.urduSummary.toLowerCase().includes(q) ||
        cat.features.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [query, activeGroup]);

  return (
    <div>
      {/* Explorer hero */}
      <section className="sr-page-hero">
        <div className="sr-wrap sr-page-hero-inner">
          <div className="sr-cat-hero-grid">
            <div className="sr-reveal">
              <span className="sr-eyebrow">
                The gallery · {CATEGORY_COUNT} industries · {SITE_COUNT} websites
              </span>
              <h1 className="sr-page-title">
                Find your <span className="sr-italic">industry.</span>
                <br />
                Choose from five directions.
              </h1>
              <p className="sr-page-lead">
                Search across every industry or filter by sector. Each card opens a collection of five complete
                websites — four brand-new 2D concept directions with their own theme, typography, hero, motion
                and cart, plus the flagship website.
              </p>
              <div className="sr-cat-chips">
                {[
                  [String(CATEGORY_COUNT), 'industries'],
                  [String(SITE_COUNT), 'complete websites'],
                  [String(CONCEPT_COUNT), 'new 2D concepts'],
                  ['12', 'design houses'],
                ].map(([num, label]) => (
                  <span key={label} className="sr-cat-chip">
                    <strong>{num}</strong>
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="sr-cat-counter sr-reveal sr-reveal-2" aria-hidden="true">
              <p className="sr-cat-counter-num">{SITE_COUNT}</p>
              <p className="sr-cat-counter-label">
                websites in the gallery
                <br />
                {CATEGORY_COUNT} worlds × 5 directions
              </p>
              <span className="sr-cat-counter-swatches">
                <i style={{ background: '#c8451f' }} />
                <i style={{ background: '#1d4637' }} />
                <i style={{ background: '#14423a' }} />
                <i style={{ background: '#17130f' }} />
              </span>
            </div>
          </div>

          {/* Search + group chips */}
          <div className="sr-explorer">
            <div className="sr-search">
              <Search className="sr-search-icon h-[18px] w-[18px]" aria-hidden="true" />
              <label htmlFor="showroom-search" className="sr-only">
                Search industries
              </label>
              <input
                id="showroom-search"
                type="search"
                value={query}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Try “solar”, “industrial”, “salon”, “property”, “jewellery”, “agency”…"
                className="sr-search-input"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateParam('q', '')}
                  aria-label="Clear search"
                  className="sr-search-clear"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="sr-explorer-groups" role="tablist" aria-label="Industry groups">
              {CATEGORY_GROUPS.map((group) => {
                const selected = activeGroup === group;
                const count = group === 'All' ? CATEGORY_COUNT : groupCounts[group] ?? 0;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => updateParam('group', group)}
                    className={`sr-chip ${selected ? 'sr-chip-active' : ''}`}
                  >
                    {group}
                    <span className="sr-chip-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="sr-wrap pb-20 pt-8 md:pb-28 md:pt-10">
        {/* Count + active filters */}
        <div className="sr-explorer-foot">
          <p role="status">
            Showing <strong>{filtered.length}</strong> of {CATEGORY_COUNT} industries
            <span>
              {' '}
              · <strong>{filtered.length * 5}</strong> websites
            </span>
            {activeGroup !== 'All' && (
              <span>
                {' '}
                in <strong>{activeGroup}</strong>
              </span>
            )}
          </p>
          {(query || activeGroup !== 'All') && (
            <button type="button" onClick={clearAll} className="sr-explorer-clear">
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear all filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="sr-empty">
            <p className="sr-empty-title">
              Nothing here <span className="sr-italic">yet.</span>
            </p>
            <p className="sr-empty-text">
              No industry matches “{query}” in {activeGroup}. Try a broader keyword or reset the filters.
            </p>
            <button type="button" onClick={clearAll} className="sr-btn">
              Reset the gallery
            </button>
          </div>
        ) : (
          <div className="sr-cat-grid">
            {filtered.map((cat, index) => (
              <article
                key={cat.id}
                className="sr-cat-card sr-reveal"
                style={{ animationDelay: `${Math.min(index, 5) * 50}ms` }}
              >
                <Link
                  to={`/collections/${cat.id}`}
                  className="sr-cat-stretch"
                  aria-label={`Open ${cat.categoryName} collection — 5 websites`}
                />

                <div className="sr-frame">
                  <div className="sr-frame-bar">
                    <span className="sr-frame-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="sr-frame-url">khdigital.showroom/collections/{cat.id}</span>
                    <span className="sr-frame-tag">5 websites</span>
                  </div>
                  <div className="sr-frame-view">
                    <img
                      src={cat.previewImage}
                      alt={`${cat.brandName} — ${cat.categoryName} website preview`}
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="sr-cat-card-badges" aria-hidden="true">
                  <span className={`sr-world-badge ${cat.id === 'industrial' ? 'sr-world-badge-gold' : ''}`}>
                    {cat.id === 'industrial' ? 'New wing' : `${cat.number} · ${cat.group}`}
                  </span>
                  <span className="sr-world-badge sr-world-badge-light">4 new + 1 flagship</span>
                </div>

                <div className="sr-cat-card-body">
                  <div className="sr-cat-card-top">
                    <div>
                      <p className="sr-cat-card-kicker">
                        {cat.number} · {cat.categoryName}
                      </p>
                      <h2 className="sr-cat-card-brand">{cat.brandName}</h2>
                    </div>
                    <span className="sr-card-arrow mt-1" aria-hidden="true">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="sr-cat-card-desc">{cat.shortDescription}</p>

                  <div className="sr-cat-card-chips">
                    {cat.features.slice(0, 2).map((feat) => (
                      <span key={feat} className="sr-cat-card-chip">
                        {feat}
                      </span>
                    ))}
                    <span className="sr-cat-card-chip sr-cat-card-chip-accent">
                      <Layers className="h-3 w-3" aria-hidden="true" /> 4 new + flagship
                    </span>
                  </div>

                  <div className="sr-cat-card-palette">
                    <span>
                      <span className="sr-swatches" aria-hidden="true">
                        <i style={{ background: cat.palette.bg }} />
                        <i style={{ background: cat.palette.text }} />
                        <i style={{ background: cat.palette.accent }} />
                      </span>
                      {cat.palette.bg} · {cat.palette.accent}
                    </span>
                    <span className="sr-cat-card-open">
                      Open 5 websites
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="sr-cat-card-foot">
                    <span>
                      Fonts · <strong>{cat.fonts}</strong>
                    </span>
                    <Link to={cat.route} className="sr-cat-card-flaglink">
                      Open flagship
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
