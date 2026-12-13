import { useEffect } from 'react';

function isNestedScrollable(target: EventTarget | null, deltaY: number): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    if (el.getAttribute('role') === 'dialog') {
      return true;
    }
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    const canScrollY =
      (overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 1;
    if (canScrollY) {
      const atTop = el.scrollTop <= 0 && deltaY < 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && deltaY > 0;
      if (!atTop && !atBottom) {
        return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Provides delta-time-normalized inertial smooth wheel scrolling on desktop
 * while preserving native touch inertia, keyboard navigation, nested scrollables,
 * and `prefers-reduced-motion` preferences.
 */
export function SmoothScrollController() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let lastTime = 0;
    let isAnimating = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clamp = (val: number) => Math.max(0, Math.min(val, getMaxScroll()));

    const step = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 16.6667, 3) : 1;
      lastTime = now;

      // Frame-rate independent exponential smoothing
      const ease = 1 - Math.pow(1 - 0.11, dt);
      const diff = targetY - currentY;

      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
        isAnimating = false;
        rafId = null;
        lastTime = 0;
        return;
      }

      currentY += diff * ease;
      window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
      rafId = window.requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      if (isNestedScrollable(e.target, e.deltaY)) return;

      e.preventDefault();

      // Normalize deltaMode (0 = pixels, 1 = lines, 2 = pages)
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      targetY = clamp(targetY + delta);

      if (!isAnimating) {
        isAnimating = true;
        lastTime = 0;
        rafId = window.requestAnimationFrame(step);
      }
    };

    const onNativeScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onResize = () => {
      targetY = clamp(targetY);
      currentY = clamp(currentY);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('resize', onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
