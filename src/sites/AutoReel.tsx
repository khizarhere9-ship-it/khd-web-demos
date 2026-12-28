import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { prefersReducedMotion } from './hooks';

interface AutoReelProps {
  dir?: 'left' | 'right';
  speedSec: number;
  label: string;
  children: React.ReactNode;
}

/**
 * iPhone-proof infinite auto-sliding conveyor belt.
 *
 * Positions EACH individual card inside a single clean `overflow: hidden`
 * viewport using plain 2D `translateX(...)`:
 * - Zero giant 3×-wide GPU layers (on mobile, 5 cards = only 5 DOM cards total!)
 * - Zero `will-change` / `backface-visibility` / `mask-image` / `grid-area` traps
 *   that trigger blank-layer eviction on iOS WebKit (Safari & iOS Chrome).
 * - Zero `scrollLeft` / `overflow-x: auto` stalling or rubber-banding.
 * - True infinite wrap in BOTH directions (auto-slide & manual swipe/drag).
 * - Tap any card to pause, swipe left/right with momentum, tap "+ Add",
 *   and scroll the page vertically to auto-resume sliding.
 */
function calcMetrics(vp: number) {
  const vw = typeof window !== 'undefined' ? window.innerWidth : vp;
  const isDesktop = vw >= 641;
  const cardW = isDesktop
    ? Math.round(Math.min(330, Math.max(250, vw * 0.26)))
    : Math.round(Math.min(330, Math.max(238, vw * 0.68)));
  const gap = Math.round(Math.min(26, Math.max(14, vw * 0.02)));
  return { cardW, gap, pitch: cardW + gap };
}

function normOffset(val: number, total: number): number {
  if (total <= 0) return val;
  let x = val % total;
  if (x > 0) x -= total;
  return x === 0 ? 0 : x;
}

function wrapCardX(raw: number, total: number, pitch: number): number {
  let x = raw % total;
  if (x < -pitch) x += total;
  if (x >= total - pitch) x -= total;
  return x;
}

export const AutoReel: React.FC<AutoReelProps> = ({
  dir = 'left',
  speedSec,
  label,
  children,
}) => {
  const baseItems = useMemo(() => React.Children.toArray(children), [children]);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [paused, setPaused] = useState<boolean>(() => prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [repeats, setRepeats] = useState(1);

  const pausedRef = useRef(paused);
  const hoveredRef = useRef(hovered);
  const manualPauseRef = useRef(false);
  const pauseScrollYRef = useRef(0);
  const pauseTimeRef = useRef(0);

  // Motion & layout refs (0 React re-renders during sliding/dragging!)
  const offsetRef = useRef(0);
  const pitchRef = useRef(279);
  const rawTotalRef = useRef(0);
  const totalWRef = useRef(0);
  const velRef = useRef(0);
  const lastHeightRef = useRef(0);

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

  const totalSlots = baseItems.length * repeats;

  const layoutCards = useCallback((offset: number) => {
    const pitch = pitchRef.current;
    const totalW = totalWRef.current;
    if (totalW <= 0 || pitch <= 0) return;

    const slots = slotRefs.current;
    const len = slots.length;
    for (let i = 0; i < len; i++) {
      const el = slots[i];
      if (!el) continue;
      const x = wrapCardX(i * pitch + offset, totalW, pitch);
      el.style.transform = `translateX(${x.toFixed(1)}px)`;
    }
  }, []);

  const syncHeight = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let maxH = 0;
    const slots = slotRefs.current;
    for (let i = 0; i < slots.length; i++) {
      const el = slots[i];
      if (!el) continue;
      const card = el.firstElementChild as HTMLElement | null;
      const h = card ? Math.max(card.offsetHeight, card.scrollHeight) : el.offsetHeight;
      if (h > maxH) maxH = h;
    }
    if (maxH > 0) {
      const nextH = Math.ceil(maxH);
      if (nextH !== lastHeightRef.current) {
        lastHeightRef.current = nextH;
        stage.style.height = `${nextH}px`;
      }
    }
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

  // Measure viewport, compute exact card width / repeat count, and lay out before first paint.
  useLayoutEffect(() => {
    const vpEl = viewportRef.current;
    const stage = stageRef.current;
    if (!vpEl || !stage || baseItems.length === 0) return;

    const measure = () => {
      const vp = vpEl.clientWidth || window.innerWidth;
      const { cardW, pitch } = calcMetrics(vp);
      const rawTotal = baseItems.length * pitch;
      const needed = rawTotal > 0 ? Math.max(1, Math.min(4, Math.ceil((vp + pitch) / rawTotal))) : 1;

      stage.style.setProperty('--ks-reel-w', `${cardW}px`);
      pitchRef.current = pitch;
      rawTotalRef.current = rawTotal;

      const prevTotal = totalWRef.current;
      const nextTotal = baseItems.length * needed * pitch;
      totalWRef.current = nextTotal;

      if (needed !== repeats) {
        setRepeats(needed);
      }

      if (prevTotal <= 0) {
        offsetRef.current = dir === 'right' ? normOffset(-nextTotal * 0.5, nextTotal) : 0;
      } else if (Math.abs(nextTotal - prevTotal) > 1) {
        const progress = normOffset(offsetRef.current, prevTotal) / prevTotal;
        offsetRef.current = normOffset(progress * nextTotal, nextTotal);
      }

      layoutCards(offsetRef.current);
      syncHeight();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(vpEl);
    // Watch viewport & all card heights (fonts/images finishing load).
    for (let i = 0; i < slotRefs.current.length; i++) {
      const el = slotRefs.current[i];
      if (el) ro.observe(el);
    }

    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [baseItems.length, dir, repeats, layoutCards, syncHeight]);

  // Keep slotRefs array length trimmed when item count/repeats change.
  useEffect(() => {
    slotRefs.current.length = totalSlots;
    layoutCards(offsetRef.current);
    syncHeight();
  }, [totalSlots, layoutCards, syncHeight]);

  // Single rAF loop driving both auto-sliding AND post-swipe momentum.
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const totalW = totalWRef.current;
      if (totalW > 0 && !draggingRef.current) {
        if (Math.abs(velRef.current) > 4) {
          offsetRef.current = normOffset(offsetRef.current + velRef.current * dt, totalW);
          layoutCards(offsetRef.current);
          velRef.current *= Math.pow(0.92, dt * 60);
        } else {
          velRef.current = 0;
          if (!pausedRef.current && !hoveredRef.current) {
            const baseW = rawTotalRef.current > 0 ? rawTotalRef.current : totalW;
            const pxPerSec = baseW / Math.max(12, speedSec);
            const delta = (dir === 'right' ? 1 : -1) * pxPerSec * dt;
            offsetRef.current = normOffset(offsetRef.current + delta, totalW);
            layoutCards(offsetRef.current);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [dir, speedSec, layoutCards]);

  // Auto-resume when user scrolls page vertically (unless manually paused).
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
      draggingRef.current = false;
      if (!manualPauseRef.current) {
        resumeNow();
      }
      return;
    }

    movedRef.current = true;
    const totalW = totalWRef.current;
    if (totalW > 0) {
      offsetRef.current = normOffset(startOffsetRef.current + dx, totalW);
      layoutCards(offsetRef.current);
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
      const totalW = totalWRef.current;
      if (totalW > 0) {
        offsetRef.current = normOffset(startOffsetRef.current + dx, totalW);
        layoutCards(offsetRef.current);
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
  }, [layoutCards]);

  const onClickCapture = (e: React.MouseEvent) => {
    if (movedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      movedRef.current = false;
      return;
    }
    pauseNow(false);
  };

  const slots: { key: string; node: React.ReactNode; hidden: boolean }[] = [];
  for (let r = 0; r < repeats; r++) {
    for (let i = 0; i < baseItems.length; i++) {
      slots.push({
        key: `${r}-${i}`,
        node: baseItems[i],
        hidden: r > 0,
      });
    }
  }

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
          <div ref={stageRef} className="ks-autoreel-stage">
            {slots.map((slot, idx) => (
              <div
                key={slot.key}
                ref={(el) => {
                  slotRefs.current[idx] = el;
                }}
                className="ks-autoreel-slot"
                aria-hidden={slot.hidden ? true : undefined}
              >
                {slot.node}
              </div>
            ))}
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
