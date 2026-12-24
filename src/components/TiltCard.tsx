'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  cursorPill?: string;
}

/**
 * 3D Perspective Card Tilt + Glare powered by gsap.quickTo()
 * Clamped to max 6deg rotation with a soft radial glare tracking pointer coordinates.
 */
export function TiltCard({ children, className = '', onClick, cursorPill }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotXTo = useRef<gsap.QuickToFunc | null>(null);
  const rotYTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.set(card, { transformPerspective: 1000, transformStyle: 'preserve-3d' });
    rotXTo.current = gsap.quickTo(card, 'rotationX', { duration: 0.32, ease: 'power3.out' });
    rotYTo.current = gsap.quickTo(card, 'rotationY', { duration: 0.32, ease: 'power3.out' });
    yTo.current = gsap.quickTo(card, 'y', { duration: 0.32, ease: 'power3.out' });

    return () => {
      gsap.killTweensOf(card);
    };
  }, []);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || !rotXTo.current || !rotYTo.current || !yTo.current) return;

    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = Math.max(-6, Math.min(6, ((y - centerY) / centerY) * -6));
    const rotateY = Math.max(-6, Math.min(6, ((x - centerX) / centerX) * 6));

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    rotXTo.current(rotateX);
    rotYTo.current(rotateY);
    yTo.current(-4);
  };

  const handleMouseLeave = () => {
    rotXTo.current?.(0);
    rotYTo.current?.(0);
    yTo.current?.(0);
  };

  return (
    <div
      ref={cardRef}
      // Mouse follows the cursor; a finger tilts the card while pressed.
      onPointerDown={handleMouseMove}
      onPointerMove={handleMouseMove}
      onPointerUp={(e) => e.pointerType !== 'mouse' && handleMouseLeave()}
      onPointerCancel={handleMouseLeave}
      onPointerLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor-pill={cursorPill}
      className={`tilt-3d-card bento-spotlight-card ${className}`}
    >
      <div className="tilt-sheen" aria-hidden="true" />
      {children}
    </div>
  );
}
