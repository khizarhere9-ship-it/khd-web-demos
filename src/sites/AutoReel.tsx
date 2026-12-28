import React, { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './hooks';

interface AutoReelProps {
  dir?: 'left' | 'right';
  speedSec: number;
  label: string;
  children: React.ReactNode;
}

/**
 * Truly infinite, iOS-Safari-safe auto-sliding reel.
 *
 * Uses **3 identical sets** (`[set 0 | set 1 | set 2]`) inside a native
 * `overflow-x: auto` container, keeping `scrollLeft` anchored in the middle
 * set `[w, 2w)` during BOTH auto-sliding AND manual left/right swiping:
 * - Zero walls & zero blank ends in either direction (true infinite loop).
 * - Zero CSS `@keyframes` transforms or `mask-image`, eliminating iOS WebKit
 *   GPU tile-dropouts where cards turn blank/invisible after tapping "+ Add".
 * - Tapping/touching any card immediately pauses sliding so the user can swipe
 *   left/right manually and add items to the cart.
 * - Scrolling the page vertically automatically resumes auto-sliding (unless
 *   paused explicitly via the Pause button).
 */
export const AutoReel: React.FC<AutoReelProps> = ({
  dir = 'left',
  speedSec,
  label,
  children,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const middleSetRef = useRef<HTMLDivElement>(null);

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
  const touchingRef = useRef(false);
  const wrapTimerRef = useRef<number | null>(null);

  pausedRef.current = paused;
  hoveredRef.current = hovered;

  const setScrollRaw = useCallback((el: HTMLDivElement, value: number) => {
    posRef.current = value;
    lastWrittenRef.current = value;
    el.scrollLeft = value;
  }, []);

  /** Wrap `scrollLeft` seamlessly back into the middle set `[w, 2w)`. */
  const normalizeScroll = useCallback(
    (force = false) => {
      const el = scrollerRef.current;
      const w = setWidthRef.current;
      if (!el || w <= 0) return;

      const cur = el.scrollLeft;
      // Avoid interrupting an active finger drag unless we're right on an outer wall.
      const lower = force ? w : w * 0.25;
      const upper = force ? w * 2 : w * 2.25;

      let next = cur;
      if (cur < lower) {
        while (next < w) next += w;
      } else if (cur >= upper) {
        while (next >= w * 2) next -= w;
      } else {
        posRef.current = cur;
        return;
      }
      setScrollRaw(el, next);
    },
    [setScrollRaw]
  );

  const pauseNow = useCallback((manual = false) => {
    manualPauseRef.current = manual;
    pauseScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;
    pauseTimeRef.current = typeof performance !== 'undefined' ? performance.now() : 0;
    setPaused(true);
  }, []);

  const resumeNow = useCallback(() => {
    manualPauseRef.current = false;
    normalizeScroll(true);
    setPaused(false);
  }, [normalizeScroll]);

  // Measure one complete set width and always start centered in the middle set `[w, 2w)`.
  useEffect(() => {
    const el = scrollerRef.current;
    const mid = middleSetRef.current;
    if (!el || !mid) return;

    const measure = () => {
      const w = mid.offsetWidth;
      if (w <= 0) return;
      const prevW = setWidthRef.current;
      setWidthRef.current = w;
      if (prevW <= 0) {
        // Start centered in Set 1 so both left and right swipes have a full buffer.
        setScrollRaw(el, dir === 'right' ? w * 1.5 : w);
      } else if (Math.abs(w - prevW) > 1) {
        // Keep proportional position inside middle set after viewport/font resize.
        const ratio = ((el.scrollLeft % prevW) + prevW) % prevW / prevW;
        setScrollRaw(el, w + ratio * w);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(mid);
    return () => ro.disconnect();
  }, [dir, setScrollRaw]);

  // Smooth infinite rAF loop inside the middle set `[w, 2w)`.
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const el = scrollerRef.current;
      const w = setWidthRef.current;

      if (el && w > 0 && !pausedRef.current && !hoveredRef.current && !touchingRef.current) {
        const pxPerSec = w / Math.max(12, speedSec);
        let next = posRef.current + (dir === 'right' ? -1 : 1) * pxPerSec * dt;
        while (next >= w * 2) next -= w;
        while (next < w) next += w;
        setScrollRaw(el, next);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [dir, speedSec, setScrollRaw]);

  // Resume auto-sliding automatically when the user scrolls the page vertically.
  useEffect(() => {
    const onWindowScroll = () => {
      if (!pausedRef.current || manualPauseRef.current) return;
      const now = performance.now();
      if (now - pauseTimeRef.current < 180) return;
      if (Math.abs(window.scrollY - pauseScrollYRef.current) >= 16) {
        resumeNow();
      }
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', onWindowScroll);
  }, [resumeNow]);

  useEffect(() => {
    return () => {
      if (wrapTimerRef.current !== null) window.clearTimeout(wrapTimerRef.current);
    };
  }, []);

  const handleScroll = () => {
    const el = scrollerRef.current;
    const w = setWidthRef.current;
    if (!el || w <= 0) return;

    const cur = el.scrollLeft;
    // Ignore events fired by our own rAF scrollLeft write.
    if (lastWrittenRef.current !== null && Math.abs(cur - lastWrittenRef.current) <= 2) {
      return;
    }
    lastWrittenRef.current = null;
    posRef.current = cur;

    // Immediately wrap if nearing outer edge (infinite manual swipe in both directions).
    if (!touchingRef.current && (cur < w * 0.25 || cur >= w * 2.25)) {
      normalizeScroll(true);
      return;
    }

    // Re-center inside `[w, 2w)` cleanly once manual swipe inertia settles.
    if (wrapTimerRef.current !== null) window.clearTimeout(wrapTimerRef.current);
    wrapTimerRef.current = window.setTimeout(() => {
      if (!touchingRef.current) normalizeScroll(true);
    }, 160);
  };

  const handleInteract = () => {
    if (!pausedRef.current) {
      pauseNow(false);
    } else {
      pauseScrollYRef.current = window.scrollY;
      pauseTimeRef.current = performance.now();
    }
  };

  const handleTouchStart = () => {
    touchingRef.current = true;
    handleInteract();
  };

  const handleTouchEnd = () => {
    touchingRef.current = false;
    if (wrapTimerRef.current !== null) window.clearTimeout(wrapTimerRef.current);
    wrapTimerRef.current = window.setTimeout(() => {
      if (!touchingRef.current) normalizeScroll(true);
    }, 180);
  };

  return (
    <>
      <div className="ks-autoreel-wrap">
        <div
          ref={scrollerRef}
          className={`ks-autoreel ${paused ? 'is-paused' : ''}`}
          aria-label="Auto-sliding showcase — tap any card to pause and swipe"
          onScroll={handleScroll}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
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
            <div className="ks-autoreel-set" aria-hidden="true">
              {children}
            </div>
            <div ref={middleSetRef} className="ks-autoreel-set">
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
