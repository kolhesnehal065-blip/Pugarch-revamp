'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Archivo } from 'next/font/google';
import { FOUNDATION_PANELS, FRAME_H, FRAME_W, HEADER_IN_REF } from './design';
import type { JourneyState } from './journey';
import { AboutCopy, FoundationCopy, HeroCopy, type Actions } from './Overlays';
import { StackedSections } from './StackedSections';
import { STOPS, useJourneyTimeline } from './useJourneyTimeline';

const JourneyCanvas = dynamic(() => import('./JourneyCanvas'), { ssr: false });

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-journey-display', display: 'swap' });

/** Height of the sticky site header on desktop (72px bar + 1px border). */
const HEADER = 73;
const DESKTOP = '(min-width: 1024px) and (min-aspect-ratio: 6/5)';
const REDUCED = '(prefers-reduced-motion: reduce)';

function hasWebGL() {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

export function CinematicJourney(actions: Actions) {
  const [cinematic, setCinematic] = useState<boolean | null>(null);
  const [active, setActive] = useState(true);
  const [scale, setScale] = useState(1);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const about = useRef<HTMLDivElement>(null);
  const foundation = useRef<HTMLDivElement>(null);
  const journey = useRef<JourneyState>({ s: 0, pointerX: 0, pointerY: 0 });
  const refs = useMemo(() => ({ track, hero, about, foundation, journey }), []);

  // Choose the cinematic or the simplified experience.
  useEffect(() => {
    const queries = [window.matchMedia(DESKTOP), window.matchMedia(REDUCED)];
    const webgl = hasWebGL();
    const decide = () => setCinematic(webgl && queries[0].matches && !queries[1].matches);
    decide();
    queries.forEach((q) => q.addEventListener('change', decide));
    return () => queries.forEach((q) => q.removeEventListener('change', decide));
  }, []);

  // Fit the 1672 x 875 reference frame inside the stage, stop rendering off screen.
  useEffect(() => {
    const el = stage.current;
    if (!cinematic || !el) return;
    const resize = new ResizeObserver(() => setScale(Math.min(el.clientWidth / FRAME_W, el.clientHeight / FRAME_H)));
    resize.observe(el);
    const visibility = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    visibility.observe(el);
    const onPointer = (e: PointerEvent) => {
      journey.current.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      journey.current.pointerY = 1 - (e.clientY / window.innerHeight) * 2;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, [cinematic]);

  // Gentle independent float of the three foundation panels.
  useEffect(() => {
    if (!cinematic || !active) return;
    let raf = 0;
    const loop = (now: number) => {
      const t = now / 1000;
      foundation.current?.querySelectorAll<HTMLElement>('[data-float-panel]').forEach((el, i) => {
        // Each panel floats and turns about its own centre.
        const quad = FOUNDATION_PANELS[i];
        const cx = quad.reduce((sum, c) => sum + c[0], 0) / 4;
        const cy = quad.reduce((sum, c) => sum + c[1], 0) / 4 - HEADER_IN_REF;
        el.style.transformOrigin = `${cx}px ${cy}px`;
        el.style.transform = `translate3d(0, ${Math.sin(t * 0.7 + i * 2.1) * 7}px, 0) rotate(${Math.sin(t * 0.45 + i * 1.4) * 0.6}deg)`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [cinematic, active]);

  useJourneyTimeline(cinematic === true, HEADER, refs);

  const scrollToAbout = () => {
    document.getElementById('home-about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const handlers: Actions = { onWork: actions.onWork, onAbout: scrollToAbout };

  if (cinematic === false) {
    return (
      <div className={archivo.variable}>
        <StackedSections {...handlers} />
      </div>
    );
  }

  return (
    <div
      ref={track}
      className={`${archivo.variable} relative`}
      style={{ height: `calc(600vh - ${HEADER}px)` }}
    >
      {/* Scroll target for the About navigation link: the point where scene 2 rests. */}
      <div
        id="home-about"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: `calc((600vh - ${HEADER}px - (100svh - ${HEADER}px)) * ${STOPS[1]})`,
          height: 1,
          scrollMarginTop: HEADER,
        }}
      />
      {/* CSS sticky (not ScrollTrigger pinning): App's animated route wrapper is transformed. */}
      <div
        ref={stage}
        className="sticky overflow-hidden"
        style={{
          top: HEADER,
          height: `calc(100svh - ${HEADER}px)`,
          background: 'radial-gradient(ellipse 70% 60% at 50% 35%, #f1f1f4, #dcdde3 60%, #c6c8d0)',
        }}
      >
        {cinematic && <JourneyCanvas journey={journey} active={active} />}
        <div
          style={{
            position: 'absolute', left: '50%', top: '50%', width: FRAME_W, height: FRAME_H,
            transform: `translate(-50%, -50%) scale(${scale})`, pointerEvents: 'none',
            visibility: cinematic ? 'visible' : 'hidden',
          }}
        >
          <div className="[&_button]:pointer-events-auto">
            <HeroCopy ref={hero} {...handlers} />
          </div>
          <div className="[&_button]:pointer-events-auto">
            <AboutCopy ref={about} {...handlers} />
          </div>
          <FoundationCopy ref={foundation} />
        </div>
      </div>
    </div>
  );
}
