'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Touch-screen counterpart of the cursor-following ambient spotlight: it drifts as the
 * page scrolls and moves to the finger. Animates `transform` only, so it stays cheap.
 */
export function TouchGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const decide = () => setEnabled(coarse.matches && !reduced.matches);
    decide();
    coarse.addEventListener('change', decide);
    reduced.addEventListener('change', decide);
    return () => {
      coarse.removeEventListener('change', decide);
      reduced.removeEventListener('change', decide);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    let raf = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.42;

    const flush = () => {
      raf = 0;
      el.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
    };
    const schedule = (x: number, y: number) => {
      targetX = x;
      targetY = y;
      if (!raf) raf = requestAnimationFrame(flush);
    };
    const onScroll = () => {
      const phase = window.scrollY / 420;
      schedule(window.innerWidth * (0.5 + Math.sin(phase) * 0.36), window.innerHeight * (0.42 + Math.cos(phase * 0.7) * 0.2));
    };
    const onTouch = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) schedule(touch.clientX, touch.clientY);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[360px] w-[360px] rounded-full will-change-transform"
      style={{ background: 'radial-gradient(circle, rgba(224,80,106,0.09), rgba(165,116,200,0.06) 40%, transparent 70%)' }}
    />
  );
}
