import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate } from 'animejs';

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates Lenis smooth scroll, GSAP ScrollTrigger section reveals,
 * and Anime.js mount micro-animations without competing with Framer Motion
 * or React Three Fiber. Respects prefers-reduced-motion.
 */
export function useMotionSystem() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    // 1. Lenis smooth scroll synced cleanly with GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // 2. Anime.js v4 subtle brand entrance on hero eyebrow
    animate('.kh-hero-badge', {
      opacity: [0, 1],
      translateY: [-8, 0],
      duration: 680,
      ease: 'outExpo',
    });

    // 3. GSAP subtle scroll-triggered reveals on major sections
    const sections = gsap.utils.toArray<HTMLElement>('main section[id]:not(#home)');
    const triggers = sections.map((sec) =>
      gsap.fromTo(
        sec,
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 86%',
            once: true,
          },
        }
      )
    );

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      triggers.forEach((t) => t.scrollTrigger?.kill());
    };
  }, []);
}
