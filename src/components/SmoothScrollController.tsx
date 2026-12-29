'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Showing/hiding the mobile address bar must not recalculate triggers mid-swipe.
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Global smooth momentum scrolling via Lenis, synced to GSAP's ticker and ScrollTrigger.
 * Automatically disables when `prefers-reduced-motion: reduce` is active and preserves
 * native scrolling inside modal dialogs and nested scrollable containers.
 */
export function SmoothScrollController() {
  // Trigger positions go stale when the page height changes (layout swaps, late content).
  useEffect(() => {
    let timer = 0;
    let height = document.body.offsetHeight;
    const observer = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return;
      height = document.body.offsetHeight;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(true), 200);
    });
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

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

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onScrollTop = () => {
      lenis.stop();
      lenis.scrollTo(0, { immediate: true, force: true });
      lenis.start();
    };
    const onScrollToSection = (event: Event) => {
      const customEvent = event as CustomEvent<{
        id: string;
        offset?: number;
        immediate?: boolean;
        handled?: boolean;
      }>;
      const el = document.getElementById(customEvent.detail?.id ?? '');
      if (!el) return;
      customEvent.detail.handled = true;
      lenis.resize();
      lenis.scrollTo(el, {
        offset: customEvent.detail.offset ?? 0,
        immediate: customEvent.detail.immediate ?? false,
        force: true,
        duration: 1.0,
      });
    };
    window.addEventListener('pugarch:scroll-top', onScrollTop);
    window.addEventListener('pugarch:scroll-to-section', onScrollToSection);

    const onReducedChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        lenis.destroy();
      }
    };
    reducedMotion.addEventListener('change', onReducedChange);

    return () => {
      window.removeEventListener('pugarch:scroll-top', onScrollTop);
      window.removeEventListener('pugarch:scroll-to-section', onScrollToSection);
      reducedMotion.removeEventListener('change', onReducedChange);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
