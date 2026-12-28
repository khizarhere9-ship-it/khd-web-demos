import React, { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './hooks';

interface AutoReelProps {
  dir?: 'left' | 'right';
  speedSec: number;
  label: string;
  children: React.ReactNode;
}

/**
 * iOS-Safari-safe, native-scroll infinite auto-sliding reel.
 *
 * Uses `scrollLeft` inside requestAnimationFrame instead of CSS `@keyframes`
 * transforms + `mask-image`, which prevents WebKit/iOS GPU layer dropouts
 * where cards turn blank/invisible after tapping "+ Add" or opening the cart.
 *
 * UX contract:
 * - Auto-slides seamlessly in `dir` ('left' | 'right') using two equal sets.
 * - Immediately pauses when the user taps, clicks, touches, or drags any card.
 * - While paused, native horizontal swipe/scroll (`overflow-x: auto`) lets the
 *   user browse left/right freely and add multiple items to the cart.
 * - Automatically resumes sliding once the user scrolls the page vertically.
 */
export const AutoReel: React.FC<AutoReelProps> = ({
  dir = 'left',
  speedSec,
  label,
  children,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  const [paused, setPaused] = useState<boolean>(() => prefersReducedMotion());
  const [hovered, setHovered] = useState(false);

  const pausedRef = useRef(paused);
  const hoveredRef = useRef(hovered);
  const posRef = useRef(0);
  const setWidthRef = useRef(0);
  const lastWrittenRef = useRef<number | null>(null);
  const pauseScrollYRef = useRef(0);
  const pauseTimeRef = useRef(0);
  const manualPauseRef = useRef(false);

  pausedRef.current = paused;
  hoveredRef.current = hovered;

  const pauseNow = useCallback((manual = false) => {
    manualPauseRef.current = manual;
    pauseScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;
    pauseTimeRef.current = typeof performance !== 'undefined' ? performance.now() : 0;
    setPaused(true);
  }, []);

  const resumeNow = useCallback(() => {
    manualPauseRef.current = false;
    const el = scrollerRef.current;
    const w = setWidthRef.current;
    if (el && w > 0) {
      // Sync float accumulator with wherever the user left off.
      posRef.current = ((el.scrollLeft % w) + w) % w;
    }
    setPaused(false);
  }, []);

  // Measure the width of one complete item set and keep reverse reels initialized cleanly.
  useEffect(() => {
    const el = scrollerRef.current;
    const setEl = firstSetRef.current;
    if (!el || !setEl) return;

    const measure = () => {
      const w = setEl.offsetWidth;
      if (w <= 0) return;
      const hadWidth = setWidthRef.current > 0;
      setWidthRef.current = w;
      if (!hadWidth && dir === 'right') {
        posRef.current = w;
        lastWrittenRef.current = w;
        el.scrollLeft = w;
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(setEl);
    return () => ro.disconnect();
  }, [dir]);

  // Smooth infinite rAF loop driving native scrollLeft.
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const el = scrollerRef.current;
      const w = setWidthRef.current;

      if (el && w > 0 && !pausedRef.current && !hoveredRef.current) {
        const pxPerSec = w / Math.max(12, speedSec);
        let next = posRef.current + (dir === 'right' ? -1 : 1) * pxPerSec * dt;
        if (next >= w) next -= w;
        else if (next < 0) next += w;
        posRef.current = next;
        lastWrittenRef.current = next;
        el.scrollLeft = next;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [dir, speedSec]);

  // Resume auto-sliding automatically when the user scrolls the page vertically.
  useEffect(() => {
    const onWindowScroll = () => {
      if (!pausedRef.current || manualPauseRef.current) return;
      const now = performance.now();
      if (now - pauseTimeRef.current < 180) return;
      if (Math.abs(window.scrollY - pauseScrollYRef.current) >= 12) {
        resumeNow();
      }
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', onWindowScroll);
  }, [resumeNow]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    const w = setWidthRef.current;
    if (!el || w <= 0) return;
    const cur = el.scrollLeft;
    // Ignore scroll events triggered by our own rAF write (avoids sub-pixel stall).
    if (lastWrittenRef.current !== null && Math.abs(cur - lastWrittenRef.current) <= 2) {
      return;
    }
    posRef.current = ((cur % w) + w) % w;
    lastWrittenRef.current = null;
  };

  const handleInteract = () => {
    if (!pausedRef.current) {
      pauseNow(false);
    } else {
      // Refresh grace window & scroll anchor so tapping multiple cards keeps it paused.
      pauseScrollYRef.current = window.scrollY;
      pauseTimeRef.current = performance.now();
    }
  };

  return (
    <>
      <div className="ks-autoreel-wrap">
        <div
          ref={scrollerRef}
          className={`ks-autoreel ${paused ? 'is-paused' : ''}`}
          aria-label="Auto-sliding showcase — tap any card to pause and swipe"
          onScroll={handleScroll}
          onTouchStart={handleInteract}
          onPointerDown={handleInteract}
          onClick={handleInteract}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setHovered(false);
          }}
        >
          <div className="ks-autoreel-track">
            <div ref={firstSetRef} className="ks-autoreel-set">
              {children}
            </div>
            <div className="ks-autoreel-set" aria-hidden="true">
              {children}
            </div>
          </div>
        </div>
      </div>

      <div className="ks-autoreel-controls">
        <span className="ks-autoreel-hint">
          <span className={`ks-autoreel-dot ${paused || hovered ? 'is-paused' : ''}`} aria-hidden="true" />
          {paused ? 'Paused · Swipe left / right' : hovered ? 'Paused on hover' : 'Auto-sliding'} · {label}
        </span>
        <button
          type="button"
          className="ks-autoreel-toggle"
          onClick={() => {
            if (paused) resumeNow();
            else pauseNow(true);
          }}
        >
          {paused ? 'Resume slide' : 'Pause slide'}
        </button>
      </div>
    </>
  );
};
