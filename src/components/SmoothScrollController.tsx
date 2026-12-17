'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
        let el: HTMLElement | null = node instanceof HTMLElement ? node : null;
        while (el && el !== document.body) {
          if (el.getAttribute('role') === 'dialog' || el.hasAttribute('data-lenis-prevent')) {
            return true;
          }
          const style = window.getComputedStyle(el);
          if (
            (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
            el.scrollHeight > el.clientHeight + 1
          ) {
            return true;
          }
          el = el.parentElement;
        }
        return false;
      },
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onReducedChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        lenis.destroy();
      }
    };
    reducedMotion.addEventListener('change', onReducedChange);

    return () => {
      reducedMotion.removeEventListener('change', onReducedChange);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
