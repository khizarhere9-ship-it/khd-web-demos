import { useEffect, useRef, useState } from 'react';
import type React from 'react';
import Lenis from 'lenis';
import { useBrandTheme } from '../shared/theme/useBrandTheme';

/**
 * Touch hold-to-pause helper for infinite marquees, auto-sliding reels and
 * carousels. While a finger rests on the strip the motion pauses; the moment
 * the finger lifts (or the browser cancels the pointer for a scroll) it
 * resumes infinitely. Mouse hover pauses are handled separately in CSS behind
 * `@media (hover: hover) and (pointer: fine)` so mobile never gets a sticky
 * `:hover` pause after a tap.
 */
export function useHoldPause() {
  const [held, setHeld] = useState(false);
  const release = () => setHeld(false);
  const bind = {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.pointerType !== 'mouse') setHeld(true);
    },
    onPointerUp: release,
    onPointerCancel: release,
    onPointerLeave: release,
    onTouchStart: () => setHeld(true),
    onTouchEnd: release,
    onTouchCancel: release,
    onBlur: release,
  };
  return { held, bind };
}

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

/**
 * Persisted light/dark preference per site slug.
 * Shares the showroom-wide `theme:<brand>` storage contract (via
 * useBrandTheme) so concept sites, legacy flagships and the showroom
 * all persist preferences the same way, and `system` is honoured if
 * it is ever stored for a site. The header exposes a two-way toggle
 * because every concept is art-directed around a specific default.
 */
export function useSiteTheme(slug: string, fallback: 'light' | 'dark') {
  const { resolved, setPreference } = useBrandTheme(`site:${slug}`, fallback);
  const setTheme = (next: 'light' | 'dark') => setPreference(next);
  return [resolved, setTheme] as const;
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
