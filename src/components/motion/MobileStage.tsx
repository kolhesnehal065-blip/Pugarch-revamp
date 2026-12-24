'use client';

import { useEffect, useRef, useState, type ComponentType, type MutableRefObject } from 'react';

export interface MobileCanvasProps {
  scrollProgress: MutableRefObject<number>;
  active: boolean;
  onReady?: () => void;
}

/**
 * Sticky, viewport-sized 3D backdrop for the phone / tablet layouts. Its parent must be
 * `relative`, and the foreground content must be positioned so it paints above.
 *
 * The WebGL canvas only exists while the section is near the screen, which keeps GPU
 * memory and battery use down. Page scroll drives the motion in place of the mouse.
 */
export function MobileStage({ Canvas }: { Canvas: ComponentType<MobileCanvasProps> }) {
  const host = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [enabled, setEnabled] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const webgl = !!document.createElement('canvas').getContext('webgl2');
    const decide = () => setEnabled(webgl && !reduced.matches);
    decide();
    reduced.addEventListener('change', decide);
    return () => reduced.removeEventListener('change', decide);
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!enabled || !el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const travel = Math.max(rect.height - window.innerHeight, 1);
      progress.current = Math.min(1, Math.max(0, -rect.top / travel));
    };
    const observer = new IntersectionObserver(
      (entries) => {
        // Several changes can be queued during a fast swipe; only the latest is current.
        setNear(entries[entries.length - 1].isIntersecting);
        update();
      },
      { rootMargin: '20% 0px' },
    );
    observer.observe(el);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, [enabled]);

  return (
    <div ref={host} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="sticky top-16 h-[calc(100svh-4rem)] max-h-full overflow-hidden sm:top-[73px] sm:h-[calc(100svh-73px)]">
        {enabled && near && (
          <Canvas scrollProgress={progress} active />
        )}
      </div>
    </div>
  );
}
