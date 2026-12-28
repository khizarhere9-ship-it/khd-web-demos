import React, { useEffect, useRef, useState } from 'react';

/**
 * DeepSeek-style circular difference-blend cursor lens.
 * Appears smoothly whenever the pointer hovers over or clicks any heading (h1, h2, h3).
 * Uses mix-blend-mode: difference so text inside the circle crisply inverts.
 */
export const HeadingCursorLens: React.FC = () => {
  const lensRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const targetPos = useRef({ x: -200, y: -200 });
  const currentPos = useRef({ x: -200, y: -200 });
  const activeHeading = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    let rafId = 0;

    const animate = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.22;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.22;
      if (lensRef.current) {
        lensRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%) scale(${
          activeHeading.current ? (pressed ? 1.18 : 1) : 0.2
        })`;
      }
      rafId = requestAnimationFrame(animate);
    };

    const isHeadingTarget = (el: EventTarget | null) => {
      if (!(el instanceof Element)) return false;
      return Boolean(el.closest('h1, h2, h3'));
    };

    const onMouseMove = (e: MouseEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      const overHeading = isHeadingTarget(e.target);
      if (overHeading !== activeHeading.current) {
        activeHeading.current = overHeading;
        setVisible(overHeading);
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (isHeadingTarget(e.target)) {
        targetPos.current.x = e.clientX;
        targetPos.current.y = e.clientY;
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
        activeHeading.current = true;
        setVisible(true);
        setPressed(true);
      }
    };

    const onMouseUp = () => setPressed(false);
    const onMouseLeave = () => {
      activeHeading.current = false;
      setVisible(false);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [pressed]);

  return (
    <div
      ref={lensRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-20 w-20 rounded-full bg-[#F5F1E9] transition-opacity duration-200 will-change-transform md:block"
      style={{
        mixBlendMode: 'difference',
        opacity: visible ? 1 : 0,
      }}
    />
  );
};
