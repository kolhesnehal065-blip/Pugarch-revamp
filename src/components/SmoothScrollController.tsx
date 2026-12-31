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
  // Trigger positions go stale when the page height changes (layout swaps, late content,
  // orientation changes, or fonts/images finishing load).
  useEffect(() => {
    let timer = 0;
    let height = document.body.offsetHeight;
    let width = window.innerWidth;

    const scheduleRefresh = (delay = 200) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(true), delay);
    };

    const observer = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return;
      height = document.body.offsetHeight;
      scheduleRefresh(200);
    });
    observer.observe(document.body);

    const onResize = () => {
      // Ignore mobile address-bar height-only resizes; refresh on real width/layout changes.
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      scheduleRefresh(180);
    };

    const onOrientationChange = () => {
      width = window.innerWidth;
      scheduleRefresh(260);
    };

    const onWindowLoad = () => scheduleRefresh(120);

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onOrientationChange, { passive: true });
    window.addEventListener('load', onWindowLoad);

    let cancelled = false;
    if ('fonts' in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) scheduleRefresh(100);
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrientationChange);
      window.removeEventListener('load', onWindowLoad);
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

    let scrollLockCount = 0;
    const onScrollLock = () => {
      scrollLockCount += 1;
      lenis.stop();
    };
    const onScrollUnlock = () => {
      scrollLockCount = Math.max(0, scrollLockCount - 1);
      if (scrollLockCount === 0) {
        lenis.start();
      }
    };

    const onScrollTop = () => {
      lenis.stop();
      lenis.scrollTo(0, { immediate: true, force: true });
      if (scrollLockCount === 0) {
        lenis.start();
      }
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
    const onScrollToY = (event: Event) => {
      const customEvent = event as CustomEvent<{ top: number; handled?: boolean }>;
      if (typeof customEvent.detail?.top !== 'number') return;
      customEvent.detail.handled = true;
      lenis.resize();
      lenis.scrollTo(customEvent.detail.top, { force: true, duration: 0.9 });
    };
    window.addEventListener('pugarch:scroll-lock', onScrollLock);
    window.addEventListener('pugarch:scroll-unlock', onScrollUnlock);
    window.addEventListener('pugarch:scroll-top', onScrollTop);
    window.addEventListener('pugarch:scroll-to-section', onScrollToSection);
    window.addEventListener('pugarch:scroll-to-y', onScrollToY);

    const onReducedChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        lenis.destroy();
      }
    };
    reducedMotion.addEventListener('change', onReducedChange);

    return () => {
      window.removeEventListener('pugarch:scroll-lock', onScrollLock);
      window.removeEventListener('pugarch:scroll-unlock', onScrollUnlock);
      window.removeEventListener('pugarch:scroll-top', onScrollTop);
      window.removeEventListener('pugarch:scroll-to-section', onScrollToSection);
      window.removeEventListener('pugarch:scroll-to-y', onScrollToY);
      reducedMotion.removeEventListener('change', onReducedChange);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
