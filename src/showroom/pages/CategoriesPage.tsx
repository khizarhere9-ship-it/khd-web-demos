import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Layers, Search, X } from 'lucide-react';
import { CATEGORY_GROUPS, SHOWROOM_CATEGORIES } from '../../data/categories';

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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHOWROOM_CATEGORIES.filter((cat) => {
      if (activeGroup !== 'All' && cat.group !== activeGroup) return false;
      if (!q) return true;
      return (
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
        <div className="sr-wrap py-14 md:py-20">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="sr-reveal lg:col-span-8">
              <span className="sr-eyebrow">The gallery · 15 industries · 75 websites</span>
              <h1 className="sr-display mt-4 text-[3.1rem] leading-[0.9] sm:text-6xl lg:text-[5.4rem]">
                Find your <span className="sr-italic text-[var(--sr-accent-text)]">industry.</span>
                <br />
                Choose from five directions.
              </h1>
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[var(--sr-muted)]">
                Search across every industry or filter by sector. Each card opens a collection of five complete websites — four brand-new 2D concept directions with their own theme, typography, hero, motion and cart, plus the original flagship.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  ['15', 'industries'],
                  ['75', 'complete websites'],
                  ['60', 'new 2D concepts'],
                  ['12', 'design houses'],
                ].map(([num, label]) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--sr-line)] bg-[var(--sr-surface)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--sr-muted)]"
                  >
                    <strong className="font-extrabold text-[var(--sr-ink)] tabular-nums">{num}</strong>
                    {label}
                  </span>
                ))}
              </div>
            </div>
            <div className="hidden justify-end lg:col-span-4 lg:flex" aria-hidden="true">
              <div className="text-right">
                <p className="sr-display text-[7.5rem] leading-[0.8] text-[var(--sr-accent-text)]">75</p>
                <p className="mt-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--sr-muted)]">websites · 15 × 5</p>
              </div>
            </div>
          </div>

          {/* Search + group chips */}
          <div className="mt-10 rounded-[22px] border border-[var(--sr-line)] bg-[var(--sr-surface)] p-4 shadow-[0_24px_60px_-42px_var(--sr-shadow)] sm:p-5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[var(--sr-muted)]" aria-hidden="true" />
              <label htmlFor="showroom-search" className="sr-only">Search industries</label>
              <input
                id="showroom-search"
                type="search"
                value={query}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Try “salon”, “property”, “jewellery”, “wedding”, “car”, “agency”…"
                className="sr-input min-h-[54px] rounded-xl pl-11 pr-11 text-[15px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateParam('q', '')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--sr-line)] text-[var(--sr-muted)] hover:text-[var(--sr-ink)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2" role="tablist" aria-label="Industry groups">
              {CATEGORY_GROUPS.map((group) => {
                const selected = activeGroup === group;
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
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="sr-wrap py-10 md:py-14">
        {/* Count + active filters */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[var(--sr-muted)] tabular-nums" role="status">
            Showing <strong className="font-extrabold text-[var(--sr-ink)]">{filtered.length}</strong> of {SHOWROOM_CATEGORIES.length} industries
            <span> · <strong className="font-extrabold text-[var(--sr-ink)]">{filtered.length * 5}</strong> websites</span>
            {activeGroup !== 'All' && <span> in <strong className="font-bold text-[var(--sr-ink)]">{activeGroup}</strong></span>}
          </p>
          {(query || activeGroup !== 'All') && (
            <button type="button" onClick={clearAll} className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--sr-accent-text)] underline underline-offset-4">
              Clear all filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-[24px] border border-dashed border-[var(--sr-line)] bg-[var(--sr-surface)] px-6 py-20 text-center">
            <p className="sr-display text-5xl">Nothing here <span className="sr-italic">yet.</span></p>
            <p className="mx-auto mt-3 max-w-md text-sm text-[var(--sr-muted)]">
              No industry matches “{query}” in {activeGroup}. Try a broader keyword or reset the filters.
            </p>
            <button type="button" onClick={clearAll} className="sr-btn mt-7">Reset the gallery</button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cat, index) => (
              <article
                key={cat.id}
                className="sr-preview sr-reveal group"
                style={{ animationDelay: `${Math.min(index, 5) * 55}ms` }}
              >
                <div className="sr-preview-media relative aspect-[4/3] w-full">
                  <img src={cat.previewImage} alt={`${cat.brandName} — ${cat.categoryName} website preview`} loading="lazy" />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-4">
                    <span className="rounded-full bg-black/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                      {cat.number} · {cat.group}
                    </span>
                    <span className="rounded-full bg-white/[0.92] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#171411]">
                      5 websites
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/[0.72] via-black/25 to-transparent p-4 pt-10">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/85">
                      {cat.id === 'restaurant' ? 'Original flagship · 01' : 'Flagship · 05'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.16] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur">
                      <Layers className="h-3 w-3" aria-hidden="true" /> 4 new + 1 flagship
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--sr-accent-text)]">{cat.categoryName}</p>
                      <h2 className="sr-display mt-1.5 text-[30px] leading-[1.02]">{cat.brandName}</h2>
                    </div>
                    <span className="sr-card-arrow mt-1"><ArrowUpRight className="h-4 w-4" /></span>
                  </div>

                  <p className="mt-3 text-[13px] leading-relaxed text-[var(--sr-muted)]">{cat.shortDescription}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {cat.features.slice(0, 2).map((feat) => (
                      <span key={feat} className="rounded-full border border-[var(--sr-line)] px-2.5 py-1 text-[10.5px] font-medium text-[var(--sr-muted)]">
                        {feat}
                      </span>
                    ))}
                    <span className="rounded-full border border-[var(--sr-line)] bg-[var(--sr-bg-2)] px-2.5 py-1 text-[10.5px] font-bold tracking-[0.02em] text-[var(--sr-accent-text)]">
                      + 4 new concept directions
                    </span>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--sr-line)] pt-4">
                    <div className="flex items-center gap-2">
                      <span className="flex -space-x-1" aria-hidden="true">
                        <span className="h-4 w-4 rounded-full border border-[var(--sr-line)]" style={{ backgroundColor: cat.palette.bg }} />
                        <span className="h-4 w-4 rounded-full border border-[var(--sr-line)]" style={{ backgroundColor: cat.palette.text }} />
                        <span className="h-4 w-4 rounded-full border border-[var(--sr-line)]" style={{ backgroundColor: cat.palette.accent }} />
                      </span>
                      <span className="hidden text-[10.5px] text-[var(--sr-muted)] xl:inline">{cat.palette.bg} · {cat.palette.accent}</span>
                    </div>
                    <Link
                      to={`/collections/${cat.id}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-[var(--sr-ink)] underline decoration-[var(--sr-line)] underline-offset-4 transition-colors hover:text-[var(--sr-accent-text)] after:absolute after:inset-0"
                    >
                      Open 5 websites
                    </Link>
                  </div>

                  <div className="relative z-10 mt-3 flex items-center justify-between gap-3 text-[11px] text-[var(--sr-muted)]">
                    <span>
                      Flagship: <strong className="font-semibold text-[var(--sr-ink)]">{cat.brandName}</strong>
                    </span>
                    <Link
                      to={cat.route}
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--sr-accent-text)] underline decoration-[var(--sr-line)] underline-offset-2 hover:decoration-current"
                    >
                      Open flagship directly <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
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
