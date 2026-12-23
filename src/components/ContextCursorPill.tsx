'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Context-aware cursor indicator using gsap.quickTo() that expands into a
 * branded #A61E2A pill reading "Explore →" when hovering interactive solution/portfolio cards
 * marked with [data-cursor-pill="explore"].
 */
export function ContextCursorPill() {
  const pillRef = useRef<HTMLDivElement>(null);
  const [activeLabel, setActiveLabel] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const pill = pillRef.current;
    if (!pill) return;

    const xTo = gsap.quickTo(pill, 'x', { duration: 0.24, ease: 'power3.out' });
    const yTo = gsap.quickTo(pill, 'y', { duration: 0.24, ease: 'power3.out' });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      xTo(e.clientX + 16);
      yTo(e.clientY + 16);

      const target = e.target instanceof HTMLElement ? e.target : null;
      const trigger = target?.closest<HTMLElement>('[data-cursor-pill]');
      const label = trigger?.getAttribute('data-cursor-pill') ?? null;
      setActiveLabel((prev) => (prev === label ? prev : label));
    };

    const onPointerLeave = () => {
      setActiveLabel(null);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      gsap.killTweensOf(pill);
    };
  }, []);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[70] pointer-events-none select-none hidden md:flex items-center gap-1.5 rounded-full bg-[#A61E2A] text-white font-mono text-[11px] font-semibold tracking-wide shadow-[0_10px_28px_-6px_rgba(100, 66, 80,0.55)] border border-white/20 transition-[opacity,transform,padding] duration-200 ${
        activeLabel
          ? 'opacity-100 scale-100 px-3.5 py-1.5'
          : 'opacity-0 scale-75 px-2 py-1'
      }`}
    >
      <span>{activeLabel === 'explore' ? 'Explore →' : activeLabel ?? ''}</span>
    </div>
  );
}
