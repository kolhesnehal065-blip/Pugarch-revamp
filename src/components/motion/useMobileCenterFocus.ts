'use client';

import { useEffect, type RefObject } from 'react';

const MOBILE_FOCUS_QUERY = '(hover: none), (pointer: coarse), (max-width: 767px)';

/**
 * Highlights the card closest to the viewport's visual center on touch/mobile screens
 * by toggling `data-mobile-focus="true"` on the single best-matching element inside `containerRef`.
 * Desktop pointers with true hover are left untouched.
 */
export function useMobileCenterFocus(
  containerRef: RefObject<HTMLElement | null>,
  itemSelector: string,
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const media = window.matchMedia(MOBILE_FOCUS_QUERY);
    let inView = false;
    let rafId = 0;
    let activeEl: HTMLElement | null = null;

    const clearActive = () => {
      if (activeEl) {
        activeEl.removeAttribute('data-mobile-focus');
        activeEl = null;
      }
      container
        .querySelectorAll<HTMLElement>(`${itemSelector}[data-mobile-focus="true"]`)
        .forEach((el) => el.removeAttribute('data-mobile-focus'));
    };

    const updateFocus = () => {
      rafId = 0;
      if (!media.matches || !inView) {
        clearActive();
        return;
      }

      const items = Array.from(container.querySelectorAll<HTMLElement>(itemSelector));
      if (items.length === 0) return;

      const vh = window.innerHeight;
      const focusY = vh * 0.46;
      const topGuard = vh * 0.08;
      const bottomGuard = vh * 0.92;

      let bestEl: HTMLElement | null = null;
      let bestDist = Infinity;

      for (const el of items) {
        const rect = el.getBoundingClientRect();
        if (rect.height === 0 || rect.bottom <= topGuard || rect.top >= bottomGuard) {
          continue;
        }
        const centerY = rect.top + rect.height * 0.5;
        const dist = Math.abs(centerY - focusY);
        if (dist < bestDist) {
          bestDist = dist;
          bestEl = el;
        }
      }

      if (bestEl === activeEl) return;

      if (activeEl) {
        activeEl.removeAttribute('data-mobile-focus');
      }
      if (bestEl) {
        bestEl.setAttribute('data-mobile-focus', 'true');
      }
      activeEl = bestEl;
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateFocus);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (!inView) {
          clearActive();
        } else {
          scheduleUpdate();
        }
      },
      { rootMargin: '0px 0px 0px 0px', threshold: 0 },
    );
    observer.observe(container);

    const onMediaChange = () => {
      if (!media.matches) {
        clearActive();
      } else {
        scheduleUpdate();
      }
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    media.addEventListener('change', onMediaChange);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      media.removeEventListener('change', onMediaChange);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      clearActive();
    };
  }, [containerRef, itemSelector]);
}
