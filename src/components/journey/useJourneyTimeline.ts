'use client';

import { useEffect, type MutableRefObject, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { smooth } from './design';
import type { JourneyState } from './journey';

gsap.registerPlugin(ScrollTrigger);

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

    const ctx = gsap.context(() => {
      // Single continuous linear sweep with no holds or stops between compositions.
      gsap
        .timeline({
          onUpdate: apply,
          scrollTrigger: {
            trigger: track,
            start: `top top+=${headerHeight}`,
            end: 'bottom bottom',
            scrub: 0.15,
            invalidateOnRefresh: true,
          },
        })
        .to(state, { s: 3, workScroll: 1, duration: 1, ease: 'none' });
    }, track);
    apply();

    return () => {
      ctx.revert();
      state.s = 0;
      state.workScroll = 0;
    };
    // The refs object is stable for the lifetime of the component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, headerHeight]);
}
