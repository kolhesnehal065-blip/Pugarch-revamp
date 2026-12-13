'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Primary CTA button that subtly pulls toward the cursor within a ~20px radius
 * using gsap.quickTo() for 60fps zero-rerender micro-interactions.
 */
export function MagneticButton({
  children,
  strength = 0.32,
  className = '',
  type = 'button',
  ...rest
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    quickXRef.current = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    quickYRef.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    return () => {
      gsap.killTweensOf(el);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (!el || !quickXRef.current || !quickYRef.current) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const maxPull = 14;
    const tx = Math.max(-maxPull, Math.min(maxPull, dx * strength));
    const ty = Math.max(-maxPull, Math.min(maxPull, dy * strength));
    quickXRef.current(tx);
    quickYRef.current(ty);
  };

  const handleMouseLeave = () => {
    quickXRef.current?.(0);
    quickYRef.current?.(0);
  };

  return (
    <button
      ref={btnRef}
      type={type}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`magnetic-btn group ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
