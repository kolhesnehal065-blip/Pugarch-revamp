'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

/**
 * Immediately moves the page while synchronizing Lenis's scroll position.
 * Used for navigation and direct section jumps.
 */
export function scrollImmediate(top: number) {
  if (typeof window === 'undefined') return;

  const clamped = Math.max(0, Math.round(top));

  if (activeLenis) {
    activeLenis.scrollTo(clamped, {
      immediate: true,
      force: true,
    });
  }

  const html = document.documentElement;
  const previousBehavior = html.style.scrollBehavior;

  html.style.scrollBehavior = 'auto';

  window.scrollTo({
    top: clamped,
    left: 0,
    behavior: 'instant' as ScrollBehavior,
  });

  html.scrollTop = clamped;
  document.body.scrollTop = clamped;

  html.style.scrollBehavior = previousBehavior;
}

/**
 * Global smooth scrolling.
 * Uses Lenis with GSAP ticker synchronization.
 * Native scrolling is preserved for touch devices and reduced-motion users.
 */
export function SmoothScrollController() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    const coarsePointer = window.matchMedia(
      '(pointer: coarse)',
    );

    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    const stopLenis = () => {
      if (!lenis) return;

      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }

      if (activeLenis === lenis) {
        activeLenis = null;
      }

      lenis.destroy();
      lenis = null;
    };

    const startLenis = () => {
      if (
        lenis ||
        reducedMotion.matches ||
        coarsePointer.matches
      ) {
        return;
      }

      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
        syncTouch: false,
        prevent: (node) => {
          if (!(node instanceof HTMLElement)) return false;

          return Boolean(
            node.closest(
              '[role="dialog"], [data-lenis-prevent]',
            ),
          );
        },
      });

      activeLenis = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    };

    const updateScrollMode = () => {
      if (
        reducedMotion.matches ||
        coarsePointer.matches
      ) {
        stopLenis();
      } else {
        startLenis();
      }
    };

    updateScrollMode();

    reducedMotion.addEventListener(
      'change',
      updateScrollMode,
    );

    coarsePointer.addEventListener(
      'change',
      updateScrollMode,
    );

    return () => {
      reducedMotion.removeEventListener(
        'change',
        updateScrollMode,
      );

      coarsePointer.removeEventListener(
        'change',
        updateScrollMode,
      );

      stopLenis();

      // Restore GSAP's default lag-smoothing settings.
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);

  return null;
}
