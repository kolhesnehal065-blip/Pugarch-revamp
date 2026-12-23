'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

/**
 * Jumps scroll position immediately without smooth-scroll lag, keeping Lenis's
 * internal target synced so it does not pull the viewport back on the next frame.
 */
export function scrollImmediate(top: number) {
  if (typeof window === 'undefined') return;
  const clamped = Math.max(0, Math.round(top));
  if (activeLenis) {
    activeLenis.scrollTo(clamped, { immediate: true, force: true });
  }
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  window.scrollTo({ top: clamped, left: 0, behavior: 'instant' as ScrollBehavior });
  html.scrollTop = clamped;
  document.body.scrollTop = clamped;
  html.style.scrollBehavior = prevBehavior;
}

/**
 * Global smooth momentum scrolling via Lenis, synced to GSAP's ticker and ScrollTrigger.
 * Automatically disables when `prefers-reduced-motion: reduce` is active and preserves
 * native scrolling inside modal dialogs and nested scrollable containers.
 */
export function SmoothScrollController() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    // Preserve native hardware-accelerated touch momentum scrolling on mobile/tablet
    if (reducedMotion.matches || coarsePointer.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      prevent: (node) => {
        if (!(node instanceof HTMLElement)) return false;
        return Boolean(node.closest('[role="dialog"], [data-lenis-prevent]'));
      },
    });
    activeLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onReducedChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        if (activeLenis === lenis) activeLenis = null;
        lenis.destroy();
      }
    };
    reducedMotion.addEventListener('change', onReducedChange);

    return () => {
      reducedMotion.removeEventListener('change', onReducedChange);
      gsap.ticker.remove(tick);
      if (activeLenis === lenis) activeLenis = null;
      lenis.destroy();
    };
  }, []);

  return null;
}
