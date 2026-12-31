'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { JourneyLoadStage } from '../PageLoader';
import dynamic from 'next/dynamic';
import { Archivo } from 'next/font/google';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clamp01, FOUNDATION_PANELS, FRAME_H, FRAME_W, HEADER_IN_REF, smooth } from './design';
import type { JourneyState } from './journey';
import { AboutCopy, FoundationCopy, HeroCopy, WorkCopy, type Actions } from './Overlays';
import { StackedSections } from './StackedSections';
import { PORTRAIT_QUERY } from './portrait';
import { PortraitAbout, PortraitFoundation, PortraitHero, PortraitWork } from './PortraitOverlays';
import { STOPS, useJourneyTimeline } from './useJourneyTimeline';
import type { IndustryKey } from '../../data/pugarchData';

const JourneyCanvas = dynamic(() => import('./JourneyCanvas'), { ssr: false });

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-journey-display', display: 'swap' });

/** Height of the sticky site header on desktop (72px bar + 1px border). */
const HEADER = 73;
const DESKTOP = '(min-width: 768px) and (min-aspect-ratio: 11/8)';
const REDUCED = '(prefers-reduced-motion: reduce)';

/** Layout constants for the right-hand vertical portal aperture in Scene 4 (Our Work). */
const APERTURE_H = 610;
const CARD_H = 178;
const CARD_GAP = 24;
const CARD_STEP = CARD_H + CARD_GAP;

function hasWebGL() {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

export interface CinematicJourneyProps extends Actions {
  onLoadStage?: (stage: JourneyLoadStage) => void;
}

export function CinematicJourney({ onLoadStage, ...actions }: CinematicJourneyProps) {
  const [mode, setMode] = useState<'wide' | 'portrait' | 'stacked' | null>(null);
  const cinematic = mode === null ? null : mode !== 'stacked';
  const portrait = mode === 'portrait';
  const [header, setHeader] = useState(HEADER);
  const [active, setActive] = useState(true);
  const [scale, setScale] = useState(1);
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryKey>('government');
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const about = useRef<HTMLDivElement>(null);
  const foundation = useRef<HTMLDivElement>(null);
  const work = useRef<HTMLDivElement>(null);
  const journey = useRef<JourneyState>({ s: 0, workScroll: 0, pointerX: 0, pointerY: 0 });
  const refs = useMemo(() => ({ track, hero, about, foundation, work, journey }), []);
  const readySent = useRef(false);

  const signalReady = useCallback(() => {
    if (readySent.current) return;
    readySent.current = true;
    const waitFonts =
      typeof document !== 'undefined' && 'fonts' in document
        ? Promise.race([
            document.fonts.ready,
            new Promise((resolve) => window.setTimeout(resolve, 1200)),
          ])
        : Promise.resolve();
    void waitFonts.then(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          onLoadStage?.('ready');
        });
      });
    });
  }, [onLoadStage]);

  const handleCanvasStage = useCallback(
    (stage: 'rendering' | 'ready') => {
      if (stage === 'ready') {
        signalReady();
        if (window.matchMedia('(max-width: 767px)').matches) {
          requestAnimationFrame(() => ScrollTrigger.refresh());
        }
      } else if (!readySent.current) {
        onLoadStage?.('rendering');
      }
    },
    [onLoadStage, signalReady],
  );

  useEffect(() => {
    if (cinematic === true && !readySent.current) {
      onLoadStage?.('canvas');
    } else if (cinematic === false) {
      signalReady();
    }
  }, [cinematic, onLoadStage, signalReady]);

  // Choose the cinematic or the simplified experience.
  useEffect(() => {
    const queries = [DESKTOP, REDUCED, PORTRAIT_QUERY].map((q) => window.matchMedia(q));
    const webgl = hasWebGL();
    const decide = () => {
      const [desktop, reduced, upright] = queries.map((q) => q.matches);
      const next = !webgl || reduced ? 'stacked' : desktop ? 'wide' : upright ? 'portrait' : 'stacked';
      journey.current.portrait = next === 'portrait';
      setHeader(next === 'portrait' ? (document.querySelector('header')?.offsetHeight ?? HEADER) : HEADER);
      setMode(next);
    };
    decide();
    queries.forEach((q) => q.addEventListener('change', decide));
    return () => queries.forEach((q) => q.removeEventListener('change', decide));
  }, []);

  // Portrait: tell the camera how much room the text takes above each scene.
  useEffect(() => {
    if (!portrait) return;
    const blocks = [hero, about].map((r) => r.current?.querySelector<HTMLElement>('[data-scene-text]') ?? null);
    const measure = () => {
      journey.current.tops = blocks.map((b) => (b ? b.offsetTop + b.offsetHeight : 0));
    };
    const observer = new ResizeObserver(measure);
    blocks.forEach((b) => b && observer.observe(b));
    measure();
    return () => observer.disconnect();
  }, [portrait]);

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

  // Gentle independent 3D hover/float for Foundation panels AND Scene 4 (Our Work) floating cards + top->bottom scroll travel.
  useEffect(() => {
    if (mode !== 'wide' || !active) return;
    let raf = 0;
    const loop = (now: number) => {
      const t = now / 1000;
      const { s, workScroll } = journey.current;

      // Scene 3: Core Foundation panels float
      foundation.current?.querySelectorAll<HTMLElement>('[data-float-panel]').forEach((el, i) => {
        const quad = FOUNDATION_PANELS[i];
        const cx = quad.reduce((sum, c) => sum + c[0], 0) / 4;
        const cy = quad.reduce((sum, c) => sum + c[1], 0) / 4 - HEADER_IN_REF;
        el.style.transformOrigin = `${cx}px ${cy}px`;
        el.style.transform = `translate3d(0, ${Math.sin(t * 0.7 + i * 2.1) * 7}px, 0) rotate(${Math.sin(t * 0.45 + i * 1.4) * 0.6}deg)`;
      });

      // Scene 4: Our Work floating industry pills & vertical top-to-bottom floating portal cards
      if (s > 2.4 && work.current) {
        work.current.querySelectorAll<HTMLElement>('[data-work-industry-btn]').forEach((el, i) => {
          const driftX = Math.sin(t * 0.55 + i * 0.9) * 2.5;
          const driftY = Math.cos(t * 0.65 + i * 1.1) * 1.8;
          el.style.transform = `translate3d(${driftX.toFixed(2)}px, ${driftY.toFixed(2)}px, 0)`;
        });

        const cards = work.current.querySelectorAll<HTMLElement>('[data-work-portal-card]');
        const count = cards.length;
        if (count > 0) {
          const stackH = count * CARD_STEP - CARD_GAP;
          // Natural scroll: scrolling down advances down the list (card 0 starts at top, lower cards enter from below).
          const startY = count === 1 ? 185 : count === 2 ? 96 : 44;
          const endY =
            count === 1
              ? 125
              : count === 2
                ? 44
                : Math.min(44, APERTURE_H - stackH - 44);
          const baseY = startY + (endY - startY) * workScroll;

          cards.forEach((el, i) => {
            const cardTop = baseY + i * CARD_STEP;
            const cardCenter = cardTop + CARD_H * 0.5;
            const enterTop = smooth(-45, 130, cardCenter);
            const exitBottom = 1 - smooth(APERTURE_H - 130, APERTURE_H + 45, cardCenter);
            const vis = clamp01(Math.min(enterTop, exitBottom));
            const floatY = Math.sin(t * 0.75 + i * 1.9) * 5.5;
            const floatRotZ = Math.sin(t * 0.45 + i * 1.35) * 0.48;
            // Subtle 3D tilt matching previous direction with narrowed card width
            const tiltY = -11 + Math.sin(t * 0.4 + i * 1.2) * 1.4;
            const tiltX = 1.5 + Math.cos(t * 0.35 + i) * 0.6;
            const cardScale = 0.94 + vis * 0.06;

            el.style.opacity = vis.toFixed(3);
            el.style.transform = `translate3d(0, ${(cardTop + floatY).toFixed(2)}px, 0) rotateY(${tiltY.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) rotateZ(${floatRotZ.toFixed(2)}deg) scale(${cardScale.toFixed(4)})`;
            el.style.pointerEvents = vis > 0.3 ? 'auto' : 'none';
          });
        }
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mode, active, selectedIndustry]);

  useJourneyTimeline(cinematic === true, header, refs);

  const handlers: Actions = {
    onWork: actions.onWork,
    onAbout: actions.onAbout,
    onOpenSandbox: actions.onOpenSandbox,
  };

  if (cinematic === false) {
    return (
      <div className={archivo.variable}>
        <StackedSections {...handlers} />
      </div>
    );
  }

  // Keep the scroll track steady with svh on phones while letting the visible stage fill 100dvh
  // so no gap appears below the hero/scenes when the mobile address bar collapses.
  const unit = portrait ? 'svh' : 'vh';
  const trackSpan = portrait ? 560 : 650;
  const stageBg = portrait
    ? 'radial-gradient(150% 90% at 50% 22%, rgba(255, 255, 255, 0.92) 0%, rgba(250, 246, 253, 0.65) 38%, rgba(240, 232, 252, 0.28) 68%, rgba(226, 214, 250, 0) 100%), linear-gradient(180deg, #FBF8FE 0%, #F6F0FC 26%, #EEE5FA 58%, #E4D8F8 84%, #DDD0F6 100%)'
    : 'radial-gradient(ellipse 76% 66% at 50% 30%, #FFFFFF 0%, #F7F3F5 40%, #E5DAFF 78%, #D4C3FF 100%)';

  return (
    <div
      ref={track}
      className={`${archivo.variable} relative`}
      style={{ height: `calc(${trackSpan}${unit} - ${header}px)`, background: portrait ? '#E4D8F8' : undefined }}
    >
      {/* Scroll target for the About navigation link: the point where scene 2 rests. */}
      <div
        id="home-about"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: `calc((${trackSpan}${unit} - ${header}px - (100dvh - ${header}px)) * ${STOPS[1]})`,
          height: 1,
          scrollMarginTop: header,
        }}
      />
      {/* Scroll target for Our Work: the point where scene 4 rests. */}
      <div
        id="home-work"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: `calc((${trackSpan}${unit} - ${header}px - (100dvh - ${header}px)) * ${STOPS[3]})`,
          height: 1,
          scrollMarginTop: header,
        }}
      />
      {/* CSS sticky (not ScrollTrigger pinning): App's animated route wrapper is transformed. */}
      <div
        ref={stage}
        className="sticky overflow-hidden"
        style={{
          top: header,
          minHeight: portrait ? `calc(100svh - ${header}px)` : undefined,
          height: `calc(100dvh - ${header}px)`,
          background: stageBg,
        }}
      >
        {cinematic && <JourneyCanvas key={mode} journey={journey} active={active} onStage={handleCanvasStage} />}
        {portrait ? (
          <>
            <PortraitHero ref={hero} {...handlers} />
            <PortraitAbout ref={about} {...handlers} />
            <PortraitFoundation ref={foundation} />
            <PortraitWork
              ref={work}
              selectedIndustry={selectedIndustry}
              onSelectIndustry={setSelectedIndustry}
              {...handlers}
            />
          </>
        ) : (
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
            <div className="[&_button]:pointer-events-auto [&_a]:pointer-events-auto">
              <WorkCopy
                ref={work}
                selectedIndustry={selectedIndustry}
                onSelectIndustry={setSelectedIndustry}
                {...handlers}
              />
            </div>
          </div>
        )}
      </div>
      {/* Soft bottom seam blend into ProductsJourney */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 sm:h-16 md:h-32 lg:h-44"
        style={{
          background:
            'linear-gradient(180deg, rgba(233, 220, 235, 0) 0%, rgba(246, 239, 250, 0.72) 62%, #F6EFFA 100%)',
        }}
      />
    </div>
  );
}
