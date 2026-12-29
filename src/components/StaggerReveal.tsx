'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { isCompactScreen, playOnEnter } from './motion/revealOnEnter';

gsap.registerPlugin(ScrollTrigger);

interface StaggerRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  y?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * Reveals `[data-reveal]` descendants (or direct children) one by one
 * on mount (`immediate`) or when scrolled into view via GSAP ScrollTrigger.
 */
export function StaggerReveal({
  children,
  className = '',
  stagger = 0.1,
  delay = 0,
  y = 20,
  duration = 0.65,
  immediate = false,
}: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tagged = container.querySelectorAll<HTMLElement>('[data-reveal]');
    const targets = tagged.length > 0 ? Array.from(tagged) : Array.from(container.children);
    if (targets.length === 0) return;

    const compact = !immediate && isCompactScreen();
    let stopWatching: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const vars: gsap.TweenVars = {
        y,
        opacity: 0,
        duration,
        stagger,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      };

      if (compact) {
        vars.paused = true;
      } else if (!immediate) {
        vars.scrollTrigger = {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none none',
        };
      }

      const tween = gsap.from(targets, vars);
      if (compact) stopWatching = playOnEnter(tween, container);
    }, container);

    return () => {
      stopWatching?.();
      ctx.revert();
    };
  }, [stagger, delay, y, duration, immediate]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
