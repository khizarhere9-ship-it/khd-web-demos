import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import type { SiteConfig } from './types';
import { getSite, ENGINE_SITES } from './registry';
import { getSiteMotion } from './motion';
import { SHOWROOM_CATEGORIES } from '../data/categories';
import { paletteVars } from './color';
import { useSiteFonts } from './fonts';
import { prefersReducedMotion, useReveal, useScrolled, useSiteTheme, useSmoothScroll } from './hooks';
import { CartProvider } from './cartStore';
import { ScrollProgress, SmoothCursor } from './SmoothCursor';
import { Header, type NavItem } from './Header';
import { Footer } from './Footer';
import { Hero } from './Heroes';
import { SectionSwitch } from './SectionSwitch';
import { Cart } from './Cart';

const SERIF_DISPLAY = new Set([
  'Playfair Display', 'Young Serif', 'Cinzel', 'Tenor Sans', 'Cormorant Infant', 'Gilda Display', 'Rozha One', 'Amiri',
  'Bellefair', 'Prata', 'Cinzel Decorative', 'Forum', 'Yeseva One', 'Gloock', 'DM Serif Display', 'EB Garamond',
  'Libre Caslon Display', 'Libre Baskerville', 'Abril Fatface', 'Cormorant SC', 'Volkhov', 'DM Serif Text', 'Cardo',
]);

const ALT_KINDS = new Set(['story', 'collection', 'showcase', 'features', 'gallery', 'testimonials', 'process', 'faq', 'contact']);

const SiteView: React.FC<{ site: SiteConfig }> = ({ site }) => {
  const category = SHOWROOM_CATEGORIES.find((c) => c.id === site.category);
  const categoryTitle = category?.categoryName ?? site.category;
  const [theme, setTheme] = useSiteTheme(site.slug, site.defaultTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [animReady, setAnimReady] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrolled = useScrolled(10);
  const lenisRef = useSmoothScroll(Boolean(site.smooth), site.slug);
  const motion = useMemo(() => getSiteMotion(site, ENGINE_SITES), [site]);

  useSiteFonts(site.display, site.body);
  useReveal(rootRef, `${site.slug}:${theme}`, animReady);

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const palette = theme === 'dark' ? site.dark : site.light;
  const vars = useMemo(() => {
    const fallback = SERIF_DISPLAY.has(site.display) ? 'Georgia, serif' : 'system-ui, sans-serif';
    return {
      ...paletteVars(palette),
      '--ks-display': `'${site.display}', ${fallback}`,
      '--ks-body': `'${site.body}', system-ui, -apple-system, sans-serif`,
    } as React.CSSProperties;
  }, [palette, site.display, site.body]);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${site.brand} — ${categoryTitle} | KH Digital`;
    const prevBg = document.body.style.backgroundColor;
    document.body.style.backgroundColor = palette.bg;
    return () => {
      document.title = prevTitle;
      document.body.style.backgroundColor = prevBg;
    };
  }, [site.brand, categoryTitle, palette.bg]);

  const navItems = useMemo<NavItem[]>(
    () =>
      site.sections
        .map((s, i) => (s.nav ? { id: `s-${i + 1}`, label: s.nav } : null))
        .filter((n): n is NavItem => Boolean(n)),
    [site.sections]
  );

  const onAnchor = useCallback(
    (id: string) => {
      if (id === 'top') {
        if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        return;
      }
      const el = document.getElementById(id);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 84;
      if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 1.5 });
      else window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    },
    [lenisRef]
  );

  const renderedSections = useMemo(() => {
    let altCount = 0;
    return site.sections.map((s, i) => {
      const alt = ALT_KINDS.has(s.kind) ? altCount++ % 2 === 1 : false;
      return (
        <SectionSwitch
          key={`${s.kind}-${i}`}
          section={s}
          index={i}
          config={site}
          categoryTitle={categoryTitle}
          onAnchor={onAnchor}
          alt={alt}
        />
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [site, categoryTitle, onAnchor]);

  return (
    <CartProvider slug={site.slug}>
      <div
        ref={rootRef}
        id="top"
        className={`ks-root ${animReady ? 'ks-anim' : ''} ${site.cursor ? 'ks-cursor-on' : ''}`}
        data-house={site.house}
        data-theme={theme}
        data-hero={site.hero.kind}
        data-cart={site.cart.style}
        data-motion={motion.id}
        style={vars}
      >
        <ScrollProgress enabled={Boolean(site.smooth)} />
        <SmoothCursor enabled={Boolean(site.cursor)} />
        <a href="#ks-main" className="ks-sr">
          Skip to content
        </a>
        <Header
          config={site}
          categoryTitle={categoryTitle}
          navItems={navItems}
          onNav={onAnchor}
          theme={theme}
          onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          scrolled={scrolled}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />
        <main id="ks-main">
          <Hero config={site} categoryTitle={categoryTitle} onAnchor={onAnchor} />
          {renderedSections}
        </main>
        <Footer config={site} categoryTitle={categoryTitle} navItems={navItems} onNav={onAnchor} />
        {site.house === 'lumen' ? (
          <>
            <span className="ks-orb ks-orb-1" aria-hidden="true" />
            <span className="ks-orb ks-orb-2" aria-hidden="true" />
          </>
        ) : null}
        <Cart config={site} categoryTitle={categoryTitle} />
      </div>
    </CartProvider>
  );
};

export default function SitePage() {
  const { slug = '' } = useParams();
  const site = getSite(slug);
  if (!site) return <Navigate to="/categories" replace />;
  return <SiteView key={site.slug} site={site} />;
}
