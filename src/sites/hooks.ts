import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
}

/**
 * Scroll-reveal observer. Watches every [data-reveal] inside the root and
 * toggles `.is-in` once it enters the viewport.
 */
export function useReveal(rootRef: React.RefObject<HTMLElement | null>, key: string, anim: boolean): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    const markIn = (el: Element) => {
      el.setAttribute('data-in', 'true');
      el.classList.add('is-in');
    };
    if (!anim || prefersReducedMotion() || !('IntersectionObserver' in window)) {
      nodes.forEach(markIn);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markIn(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [rootRef, key, anim]);
}

/**
 * Optional ultra-smooth, buttery-slow inertia scrolling (Lenis) for luxury sites.
 * Returns a ref so nav links can call lenis.scrollTo.
 */
export function useSmoothScroll(enabled: boolean, key: string) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return;
    const lenis = new Lenis({
      lerp: 0.048,
      wheelMultiplier: 0.65,
      touchMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled, key]);

  return lenisRef;
}

/** Persisted light/dark preference per site slug. */
export function useSiteTheme(slug: string, fallback: 'light' | 'dark') {
  const storageKey = `ks:theme:${slug}`;
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      /* ignore */
    }
    return fallback;
  });
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      /* ignore */
    }
  }, [theme, storageKey]);
  return [theme, setTheme] as const;
}

/** Tracks whether the page has scrolled (for sticky header states). */
export function useScrolled(threshold = 12): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}
