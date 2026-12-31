'use client';

import { useEffect, type MutableRefObject, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { smooth } from './design';
import type { JourneyState } from './journey';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/** Scroll progress (0..1) at which each composition is framed: Hero, About, Foundation, Our Work. */
export const STOPS = [0, 1 / 3, 2 / 3, 1];

interface Refs {
  track: RefObject<HTMLDivElement | null>;
  hero: RefObject<HTMLDivElement | null>;
  about: RefObject<HTMLDivElement | null>;
  foundation: RefObject<HTMLDivElement | null>;
  work: RefObject<HTMLDivElement | null>;
  journey: MutableRefObject<JourneyState>;
}

function setLayer(el: HTMLElement | null, opacity: number, y: number) {
  if (!el) return;
  el.style.opacity = String(opacity);
  el.style.transform = `translate3d(0, ${y}px, 0)`;
  const hidden = opacity < 0.02;
  el.style.visibility = hidden ? 'hidden' : 'visible';
  el.inert = opacity < 0.9;
}

export function useJourneyTimeline(enabled: boolean, headerHeight: number, refs: Refs) {
  useEffect(() => {
    const track = refs.track.current;
    if (!enabled || !track) return;
    const state = refs.journey.current;

    const apply = () => {
      const s = state.s;
      setLayer(refs.hero.current, 1 - smooth(0.12, 0.5, s), -90 * smooth(0.05, 0.55, s));
      setLayer(
        refs.about.current,
        smooth(0.62, 0.96, s) * (1 - smooth(1.08, 1.42, s)),
        60 * (1 - smooth(0.6, 1, s)) - 90 * smooth(1.05, 1.5, s),
      );
      setLayer(
        refs.foundation.current,
        smooth(1.68, 1.97, s) * (1 - smooth(2.08, 2.42, s)),
        70 * (1 - smooth(1.6, 2, s)) - 90 * smooth(2.05, 2.5, s),
      );
      setLayer(
        refs.work.current,
        smooth(2.64, 2.96, s),
        70 * (1 - smooth(2.6, 3, s)),
      );
    };

    const mm = gsap.matchMedia();

    const buildTimeline = (isMobile: boolean) => {
      const tl = gsap.timeline({
        onUpdate: apply,
        scrollTrigger: {
          trigger: track,
          start: `top top+=${headerHeight}`,
          end: 'bottom bottom',
          scrub: isMobile ? 0.35 : 0.9,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 'labelsDirectional',
            duration: isMobile ? { min: 0.35, max: 0.65 } : { min: 0.6, max: 1.15 },
            delay: isMobile ? 0.25 : 0.22,
            ease: 'power2.inOut',
          },
        },
      });

      tl.addLabel('hero', 0)
        .to(state, { s: 1, workScroll: 0, duration: 1 / 3, ease: 'none' }, 0)
        .addLabel('about', 1 / 3)
        .to(state, { s: 2, workScroll: 0.35, duration: 1 / 3, ease: 'none' }, 1 / 3)
        .addLabel('foundation', 2 / 3)
        .to(state, { s: 3, workScroll: 1, duration: 1 / 3, ease: 'none' }, 2 / 3)
        .addLabel('work', 1)
        // Short hold pause at the end so the final Work composition rests cleanly.
        .to({}, { duration: 0.08 })
        .addLabel('end');

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    };

    mm.add('(min-width: 768px)', () => buildTimeline(false));
    mm.add('(max-width: 767px)', () => {
      const cleanup = buildTimeline(true);
      const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      return () => {
        window.clearTimeout(refreshId);
        cleanup();
      };
    });
    apply();

    return () => {
      mm.revert();
      state.s = 0;
      state.workScroll = 0;
    };
    // The refs object is stable for the lifetime of the component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, headerHeight]);
}
