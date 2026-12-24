'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface FloatingFooterPanelProps {
  children: React.ReactNode;
  className?: string;
  /** Float amplitude in px (vertical bobbing). Default 4. */
  floatAmplitude?: number;
  /** Duration of one half-cycle in seconds. Default 3.6. */
  floatDuration?: number;
  /** Stagger delay in seconds so sibling panels float out of phase. */
  floatDelay?: number;
}

/**
 * Glassmorphic, dynamically floating footer panel with staggered ambient
 * levitation via GSAP (no pointer/hover effects).
 */
export function FloatingFooterPanel({
  children,
  className = '',
  floatAmplitude = 4,
  floatDuration = 3.6,
  floatDelay = 0,
}: FloatingFooterPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion) return;

    const amplitude = isCoarsePointer ? floatAmplitude * 0.65 : floatAmplitude;

    const floatTween = gsap.to(el, {
      y: -amplitude,
      duration: floatDuration,
      delay: floatDelay,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    return () => {
      floatTween.kill();
      gsap.killTweensOf(el);
    };
  }, [floatAmplitude, floatDuration, floatDelay]);

  return (
    <div
      ref={panelRef}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
