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
  /** Max 3D tilt angle in degrees on pointer hover. Default 3.5. */
  maxTilt?: number;
}

/**
 * Glassmorphic, dynamically floating footer panel with staggered ambient
 * levitation and pointer-tracked 3D perspective tilt via GSAP.
 */
export function FloatingFooterPanel({
  children,
  className = '',
  floatAmplitude = 4,
  floatDuration = 3.6,
  floatDelay = 0,
  maxTilt = 3.5,
}: FloatingFooterPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const floatTweenRef = useRef<gsap.core.Tween | null>(null);
  const rotXTo = useRef<gsap.QuickToFunc | null>(null);
  const rotYTo = useRef<gsap.QuickToFunc | null>(null);
  const hoverYTo = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion) return;

    const amplitude = isCoarsePointer ? floatAmplitude * 0.65 : floatAmplitude;

    gsap.set(el, { transformPerspective: 1100, transformStyle: 'preserve-3d' });

    floatTweenRef.current = gsap.to(el, {
      y: -amplitude,
      duration: floatDuration,
      delay: floatDelay,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    rotXTo.current = gsap.quickTo(el, 'rotationX', { duration: 0.35, ease: 'power3.out' });
    rotYTo.current = gsap.quickTo(el, 'rotationY', { duration: 0.35, ease: 'power3.out' });
    // Touch keeps the idle float running; only a mouse pauses it to lift the panel.
    if (!isCoarsePointer) {
      hoverYTo.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
    }

    return () => {
      floatTweenRef.current?.kill();
      gsap.killTweensOf(el);
    };
  }, [floatAmplitude, floatDuration, floatDelay]);

  const handleMouseEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    floatTweenRef.current?.pause();
    hoverYTo.current?.(-floatAmplitude - 3);
  };

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = panelRef.current;
    if (!el || !rotXTo.current || !rotYTo.current) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = Math.max(-maxTilt, Math.min(maxTilt, ((y - centerY) / centerY) * -maxTilt));
    const rotateY = Math.max(-maxTilt, Math.min(maxTilt, ((x - centerX) / centerX) * maxTilt));

    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);
    rotXTo.current(rotateX);
    rotYTo.current(rotateY);
  };

  const handleMouseLeave = () => {
    rotXTo.current?.(0);
    rotYTo.current?.(0);
    floatTweenRef.current?.resume();
  };

  return (
    <div
      ref={panelRef}
      onPointerEnter={handleMouseEnter}
      onPointerDown={handleMouseMove}
      onPointerMove={handleMouseMove}
      onPointerUp={(e) => e.pointerType !== 'mouse' && handleMouseLeave()}
      onPointerCancel={handleMouseLeave}
      onPointerLeave={handleMouseLeave}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
