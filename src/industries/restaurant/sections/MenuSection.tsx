import React, { useMemo, useState } from 'react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { Flame, Plus, Search, SlidersHorizontal, Star } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { MenuCategory, MenuItem } from '../types';
import { formatPrice } from '../utils/format';

interface MenuSectionProps {
  onSelectProduct: (product: MenuItem) => void;
  externalCategory?: MenuCategory | 'All';
}

type SortOption = 'featured' | 'price_asc' | 'price_desc' | 'rating';

export const MenuSection: React.FC<MenuSectionProps> = ({
  onSelectProduct,
  externalCategory,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>(
    externalCategory ?? 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [gridRef] = useAutoAnimate<HTMLDivElement>({ duration: 240 });

  React.useEffect(() => {
    if (externalCategory) setSelectedCategory(externalCategory);
  }, [externalCategory]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      const catMatch =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(Boolean(b.signature)) - Number(Boolean(a.signature));
    });
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <section
      id="menu"
      className="relative border-t border-kh-border bg-kh-black py-10 sm:py-16 lg:py-20 kh-grain"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kh-red">
              Full Culinary Catalog
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase text-kh-cream sm:text-5xl">
              The k_H Menu
            </h2>
          </div>
          <p className="max-w-md text-sm text-kh-muted">
            Select any dish to inspect in 3D, customize sizes and add-ons, and review pricing before confirming cart updates.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-kh-muted"
              aria-hidden="true"
            />
            <label htmlFor="menu-search" className="sr-only">
              Search menu items
            </label>
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search burgers, pepperoni, truffle, spicy..."
              className="w-full rounded-sm border border-kh-border bg-kh-charcoal py-2.5 pl-10 pr-4 text-sm text-kh-cream placeholder:text-kh-muted focus:border-kh-yellow focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-kh-yellow" aria-hidden="true" />
            <label htmlFor="menu-sort" className="sr-only">
              Sort menu items
            </label>
            <select
              id="menu-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-sm border border-kh-border bg-kh-charcoal px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-kh-cream focus:border-kh-yellow focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* 9 Categories Scrollable Tabs */}
        <div
          className="mt-5 flex gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Menu categories"
        >
          {(['All', ...MENU_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-sm border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors motion-reduce:transition-none ${
                  active
                    ? 'border-kh-red bg-kh-red text-kh-cream'
                    : 'border-kh-border bg-kh-charcoal text-kh-muted hover:border-kh-borderStrong hover:text-kh-cream'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-lg border border-kh-border bg-kh-charcoal p-12 text-center">
            <p className="font-display text-2xl uppercase text-kh-cream">
              No Dishes Found
            </p>
            <p className="mt-2 text-sm text-kh-muted">
              Try clearing your search term or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-5 rounded-sm bg-kh-yellow px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-kh-black"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="mt-6 grid grid-cols-2 gap-2.5 min-[380px]:grid-cols-3 sm:mt-8 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="kh-card-hover group flex flex-col overflow-hidden rounded-md border border-kh-border bg-kh-charcoal sm:rounded-lg"
              >
                <div className="relative aspect-square overflow-hidden bg-kh-black sm:aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform motion-reduce:transition-none duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-1.5 top-1.5 flex gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
                    <span className="hidden rounded-sm bg-kh-black/85 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-kh-yellow sm:inline-block">
                      {item.category}
                    </span>
                    {item.spiceLevel >= 2 && (
                      <span className="inline-flex items-center gap-0.5 rounded-sm bg-kh-red px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-kh-cream sm:px-2 sm:py-1 sm:text-xs">
                        <Flame className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                        <span className="hidden sm:inline">Hot</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-2 sm:p-4">
                  <div className="flex items-start justify-between gap-1 sm:gap-2">
                    <h3 className="line-clamp-2 font-display text-xs font-bold uppercase leading-tight text-kh-cream sm:text-lg">
                      {item.name}
                    </h3>
                    <span className="hidden shrink-0 items-center gap-1 text-xs font-semibold text-kh-yellow tabular-nums sm:inline-flex">
                      <Star className="h-3.5 w-3.5 fill-kh-yellow" aria-hidden="true" />
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-1.5 hidden flex-1 text-xs leading-relaxed text-kh-muted sm:line-clamp-2 sm:block">
                    {item.shortDescription}
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5 border-t border-kh-border pt-2 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-3">
                    <span className="font-display text-xs font-bold text-kh-yellow tabular-nums sm:text-lg">
                      {formatPrice(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="kh-glow-red inline-flex w-full items-center justify-center gap-1 rounded-sm bg-kh-red px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-kh-cream hover:bg-kh-redHover sm:w-auto sm:px-3.5 sm:py-2 sm:text-xs"
                    >
                      <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
