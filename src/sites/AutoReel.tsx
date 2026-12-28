import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './hooks';

interface AutoReelProps {
  dir?: 'left' | 'right';
  speedSec: number;
  label: string;
  children: React.ReactNode;
}

/**
 * Bulletproof infinite auto-sliding reel using pure per-set `translate3d`.
 *
 * Why NOT `scrollLeft` or CSS `@keyframes` + `mask-image`?
 * - CSS `@keyframes` + `mask-image` causes iOS Safari to drop GPU layers after
 *   tapping "+ Add" / opening the cart modal, leaving cards invisible.
 * - `overflow-x: auto` + `scrollLeft` suffers from iOS sub-pixel rounding and
 *   delayed scroll events that stall auto-sliding and rubber-band past edges.
 * - Translating ONE giant 3×-wide track can exceed mobile Safari's GPU tile
 *   limits on 3× DPR screens. Translating 3 stacked sets independently keeps
 *   every GPU layer small and crisp.
 *
 * How this works:
 * - Renders 3 identical sets stacked via CSS Grid inside `overflow: hidden`.
 * - If a single copy of `children` is narrower than the viewport (e.g. 3 items
 *   on a wide desktop), each set automatically repeats `children` so one set
 *   width `w >= vp` — guaranteeing zero blank gaps at any screen width.
 * - A single float `offsetRef` stays strictly inside `(-w, 0]`, driving:
 *     set 0 -> x - w,  set 1 -> x,  set 2 -> x + w
 *   for a seamless infinite loop in BOTH directions (auto-slide & swipe/drag).
 * - Tapping/touching any card pauses auto-sliding so you can drag left/right
 *   freely (with momentum) and tap "+ Add".
 * - Scrolling vertically automatically resumes auto-sliding (unless paused
 *   explicitly with the Pause button).
 */
export const AutoReel: React.FC<AutoReelProps> = ({
  dir = 'left',
  speedSec,
  label,
  children,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const set0Ref = useRef<HTMLDivElement>(null);
  const set1Ref = useRef<HTMLDivElement>(null);
  const set2Ref = useRef<HTMLDivElement>(null);

  const [paused, setPaused] = useState<boolean>(() => prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [repeats, setRepeats] = useState(1);

  const pausedRef = useRef(paused);
  const hoveredRef = useRef(hovered);
  const repeatsRef = useRef(repeats);
  const manualPauseRef = useRef(false);
  const pauseScrollYRef = useRef(0);
  const pauseTimeRef = useRef(0);

  // Motion & drag state (all refs -> 0 React re-renders during sliding/dragging!)
  const offsetRef = useRef(0); // always strictly inside (-w, 0]
  const setWidthRef = useRef(0); // width of 1 full set (repeats * rawW)
  const rawWidthRef = useRef(0); // width of 1 unrepeated copy of children
  const velRef = useRef(0); // px/s for post-swipe momentum

  const draggingRef = useRef(false);
  const axisLockedRef = useRef<'none' | 'x' | 'y'>('none');
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startOffsetRef = useRef(0);
  const lastXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const movedRef = useRef(false);

  pausedRef.current = paused;
  hoveredRef.current = hovered;
  repeatsRef.current = repeats;

  const wrapOffset = useCallback((val: number, w: number): number => {
    if (w <= 0) return val;
    let x = val % w;
    if (x > 0) x -= w;
    return x === 0 ? 0 : x;
  }, []);

  const applyTransform = useCallback((x: number, w: number) => {
    const s0 = set0Ref.current;
    const s1 = set1Ref.current;
    const s2 = set2Ref.current;
    if (s0) s0.style.transform = `translate3d(${(x - w).toFixed(2)}px, 0, 0)`;
    if (s1) s1.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    if (s2) s2.style.transform = `translate3d(${(x + w).toFixed(2)}px, 0, 0)`;
  }, []);

  const pauseNow = useCallback((manual = false) => {
    manualPauseRef.current = manual;
    pauseScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;
    pauseTimeRef.current = typeof performance !== 'undefined' ? performance.now() : 0;
    if (!pausedRef.current) {
      pausedRef.current = true;
      setPaused(true);
    }
  }, []);

  const resumeNow = useCallback(() => {
    manualPauseRef.current = false;
    velRef.current = 0;
    if (pausedRef.current) {
      pausedRef.current = false;
      setPaused(false);
    }
  }, []);

  // Measure set width & viewport width before first paint so stacked sets never overlap.
  useLayoutEffect(() => {
    const vpEl = viewportRef.current;
    const mid = set1Ref.current;
    if (!vpEl || !mid) return;

    const measure = () => {
      const w = mid.offsetWidth;
      const vp = vpEl.clientWidth;
      if (w <= 0) return;

      const curRepeats = Math.max(1, repeatsRef.current);
      const rawW = w / curRepeats;
      rawWidthRef.current = rawW;

      if (vp > 0 && rawW > 0) {
        const needed = Math.max(1, Math.min(4, Math.ceil(vp / rawW)));
        if (needed !== curRepeats) {
          repeatsRef.current = needed;
          setRepeats(needed);
        }
      }

      const prevW = setWidthRef.current;
      setWidthRef.current = w;

      if (prevW <= 0) {
        offsetRef.current = dir === 'right' ? wrapOffset(-w * 0.5, w) : 0;
      } else if (Math.abs(w - prevW) > 1) {
        const progress = wrapOffset(offsetRef.current, prevW) / prevW;
        offsetRef.current = wrapOffset(progress * w, w);
      }
      applyTransform(offsetRef.current, w);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(mid);
    ro.observe(vpEl);
    return () => ro.disconnect();
  }, [dir, repeats, applyTransform, wrapOffset]);

  // Single clean rAF loop driving both auto-sliding AND post-swipe momentum.
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const w = setWidthRef.current;
      if (w > 0 && !draggingRef.current) {
        if (Math.abs(velRef.current) > 4) {
          // Smooth inertia glide after a manual swipe.
          offsetRef.current = wrapOffset(offsetRef.current + velRef.current * dt, w);
          applyTransform(offsetRef.current, w);
          velRef.current *= Math.pow(0.92, dt * 60);
        } else {
          velRef.current = 0;
          if (!pausedRef.current && !hoveredRef.current) {
            const baseW = rawWidthRef.current > 0 ? rawWidthRef.current : w;
            const pxPerSec = baseW / Math.max(12, speedSec);
            const delta = (dir === 'right' ? 1 : -1) * pxPerSec * dt;
            offsetRef.current = wrapOffset(offsetRef.current + delta, w);
            applyTransform(offsetRef.current, w);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [dir, speedSec, applyTransform, wrapOffset]);

  // Resume auto-sliding automatically when the user scrolls the page vertically.
  useEffect(() => {
    const onWindowScroll = () => {
      if (!pausedRef.current || manualPauseRef.current || draggingRef.current) return;
      const now = performance.now();
      if (now - pauseTimeRef.current < 180) return;
      if (Math.abs(window.scrollY - pauseScrollYRef.current) >= 16) {
        resumeNow();
      }
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', onWindowScroll);
  }, [resumeNow]);

  // Touch drag handlers (keeps vertical page scroll 100% natural).
  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    draggingRef.current = true;
    axisLockedRef.current = 'none';
    movedRef.current = false;
    velRef.current = 0;
    startXRef.current = t.clientX;
    startYRef.current = t.clientY;
    lastXRef.current = t.clientX;
    lastMoveTimeRef.current = performance.now();
    startOffsetRef.current = offsetRef.current;

    // Pause right away on any touch inside the reel (if user turns out to be
    // scrolling vertically, onTouchMove restores sliding automatically).
    pauseNow(manualPauseRef.current);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!draggingRef.current || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - startXRef.current;
    const dy = t.clientY - startYRef.current;

    if (axisLockedRef.current === 'none') {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      axisLockedRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }

    if (axisLockedRef.current === 'y') {
      // User is just scrolling the page vertically — let it scroll & keep sliding.
      draggingRef.current = false;
      if (!manualPauseRef.current) {
        resumeNow();
      }
      return;
    }

    movedRef.current = true;
    const w = setWidthRef.current;
    if (w > 0) {
      offsetRef.current = wrapOffset(startOffsetRef.current + dx, w);
      applyTransform(offsetRef.current, w);
    }

    const now = performance.now();
    const dt = (now - lastMoveTimeRef.current) / 1000;
    if (dt > 0.004) {
      velRef.current = Math.max(-1800, Math.min(1800, (t.clientX - lastXRef.current) / dt));
      lastXRef.current = t.clientX;
      lastMoveTimeRef.current = now;
    }
  };

  const onTouchEnd = () => {
    const wasVertical = axisLockedRef.current === 'y';
    draggingRef.current = false;
    axisLockedRef.current = 'none';
    if (!wasVertical) {
      pauseScrollYRef.current = window.scrollY;
      pauseTimeRef.current = performance.now();
    }
  };

  // Mouse drag handlers (desktop click-and-drag left/right).
  const onMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    movedRef.current = false;
    const target = e.target as Element | null;
    if (target?.closest('button, a')) {
      pauseNow(false);
      return;
    }
    draggingRef.current = true;
    velRef.current = 0;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    startOffsetRef.current = offsetRef.current;
    pauseNow(false);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - startXRef.current;
      if (Math.abs(dx) > 4) movedRef.current = true;
      const w = setWidthRef.current;
      if (w > 0) {
        offsetRef.current = wrapOffset(startOffsetRef.current + dx, w);
        applyTransform(offsetRef.current, w);
      }
      const now = performance.now();
      const dt = (now - lastMoveTimeRef.current) / 1000;
      if (dt > 0.004) {
        velRef.current = Math.max(-1800, Math.min(1800, (e.clientX - lastXRef.current) / dt));
        lastXRef.current = e.clientX;
        lastMoveTimeRef.current = now;
      }
    };
    const onMouseUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      pauseScrollYRef.current = window.scrollY;
      pauseTimeRef.current = performance.now();
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [applyTransform, wrapOffset]);

  const onClickCapture = (e: React.MouseEvent) => {
    // Only swallow a stray click right after a horizontal drag/swipe.
    if (movedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      movedRef.current = false;
      return;
    }
    pauseNow(false);
  };

  const renderSetContent = () =>
    Array.from({ length: repeats }, (_, idx) => (
      <React.Fragment key={idx}>{children}</React.Fragment>
    ));

  return (
    <>
      <div className="ks-autoreel-wrap">
        <div
          ref={viewportRef}
          className={`ks-autoreel ${paused ? 'is-paused' : ''}`}
          aria-label="Auto-sliding showcase — tap any card to pause and drag left or right"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
          onMouseDown={onMouseDown}
          onClickCapture={onClickCapture}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setHovered(false);
          }}
        >
          <div className="ks-autoreel-track">
            <div ref={set0Ref} className="ks-autoreel-set" aria-hidden="true">
              {renderSetContent()}
            </div>
            <div ref={set1Ref} className="ks-autoreel-set">
              {renderSetContent()}
            </div>
            <div ref={set2Ref} className="ks-autoreel-set" aria-hidden="true">
              {renderSetContent()}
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
