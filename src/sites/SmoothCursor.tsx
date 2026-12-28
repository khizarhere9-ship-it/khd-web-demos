import React, { useEffect, useRef, useState } from 'react';
import { isFinePointer, prefersReducedMotion } from './hooks';

/**
 * Royal, butter-smooth cursor for luxury houses (maison, noir, riviera, deco):
 * - Both the accent dot and trailing ring lerp smoothly for silky, weighty motion.
 * - Hovering headings expands a large mix-blend-mode: difference circle lens
 *   (inverting the heading typography inside it on both light & dark themes).
 * - Hovering photography shows a subtle "VIEW" lens indicator.
 * - Desktop fine pointers only; respects reduced motion.
 */
export const SmoothCursor: React.FC<{ enabled: boolean; lag?: number; dotLag?: number }> = ({
  enabled,
  lag = 0.055,
  dotLag = 0.22,
}) => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!enabled || !isFinePointer() || prefersReducedMotion()) {
      setActive(false);
      return;
    }
    if (!active) {
      setActive(true);
      return;
    }

    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!ring || !dot) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let dx = mx;
    let dy = my;
    let rx = mx;
    let ry = my;
    let rafId = 0;

    const HOT = 'a, button, summary, [data-cursor], input, textarea, select';
    const HEADING = 'h1, h2, h3, .ks-display, .ks-hero-title, .ks-sec-title, .ks-ft-word';
    const MEDIA = '.ks-img, .ks-gal-item, .ks-slide, .ks-show-media';

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      ring.classList.remove('is-hidden');
      dot.classList.remove('is-hidden');
      const target = e.target as Element | null;
      const isHot = Boolean(target?.closest?.(HOT));
      const isText = !isHot && Boolean(target?.closest?.(HEADING));
      const isMedia = !isHot && !isText && Boolean(target?.closest?.(MEDIA));

      ring.classList.toggle('is-hot', isHot);
      ring.classList.toggle('is-text', isText);
      ring.classList.toggle('is-media', isMedia);
      dot.classList.toggle('is-text', isText);
      if (label) {
        label.textContent = isMedia ? 'VIEW' : '';
      }
    };
    const onLeave = () => {
      ring.classList.add('is-hidden');
      dot.classList.add('is-hidden');
    };
    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');

    const tick = () => {
      dx += (mx - dx) * dotLag;
      dy += (my - dy) * dotLag;
      rx += (mx - rx) * lag;
      ry += (my - ry) * lag;
      dot.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [active, enabled, lag, dotLag]);

  if (!active) return null;
  return (
    <>
      <div ref={dotRef} className="ks-cur-dot is-hidden" aria-hidden="true" />
      <div ref={ringRef} className="ks-cur-ring is-hidden" aria-hidden="true">
        <span ref={labelRef} className="ks-cur-label" />
      </div>
    </>
  );
};

/**
 * Razor-thin butter-smooth scroll progress hairline along the top edge
 * for luxury sites.
 */
export const ScrollProgress: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const bar = barRef.current;
    if (!bar) return;

    let current = 0;
    let target = 0;
    let rafId = 0;

    const updateTarget = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const tick = () => {
      current += (target - current) * 0.08;
      bar.style.transform = `scaleX(${current.toFixed(4)})`;
      rafId = requestAnimationFrame(tick);
    };

    updateTarget();
    rafId = requestAnimationFrame(tick);
    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div className="ks-scroll-rail" aria-hidden="true">
      <div ref={barRef} className="ks-scroll-bar" />
    </div>
  );
};
