'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ABOUT_COPY, FOUNDATION_COPY, HERO_COPY } from './content';
import { PROJECT_PANELS } from './design';
import { BODY_FONT, DISPLAY_FONT, type Actions } from './Overlays';
import {
  INDUSTRIES,
  type IndustryKey,
  getPortalsForIndustry,
} from '../../data/pugarchData';

const MobileJourneyCanvas = dynamic(() => import('./MobileJourneyCanvas'), { ssr: false });

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function hasWebGL2() {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

/** Minimalist, GPU-animated mobile & tablet journey (used when WebGL desktop stage is inactive). */
export function StackedSections({ onWork, onAbout, onOpenSandbox }: Actions) {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryKey>('government');
  const [canRender3D, setCanRender3D] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [inView, setInView] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    setCanRender3D(!reduced && hasWebGL2());
  }, [reduced]);

  useEffect(() => {
    const el = rootRef.current;
    if (!canRender3D || !el) return;

    const visibility = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    });
    visibility.observe(el);

    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      scrollProgress.current = Math.min(1, Math.max(0, raw));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      visibility.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [canRender3D]);

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 'some' as const },
          transition: { duration: 0.6, delay, ease: EASE_OUT },
        };

  const mountReveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE_OUT },
        };

  const section = 'relative overflow-x-clip px-5 py-16 sm:px-10 sm:py-24';
  const button =
    'inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--lav-900)] to-[var(--lav-700)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(75,46,131,0.45)] cursor-pointer transition-transform active:scale-[0.97]';
  const display = { fontFamily: DISPLAY_FONT, fontStretch: '115%' };

  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedIndustry) ?? INDUSTRIES[0];
  const portals = getPortalsForIndustry(selectedIndustry);

  return (
    <div
      ref={rootRef}
      className="relative overflow-x-clip text-[#08080a]"
      style={{
        fontFamily: BODY_FONT,
        background: 'linear-gradient(180deg, #FFFFFF 0%, #EDE5FF 36%, #DFD3FF 72%, #F5F2FF 100%)',
      }}
    >
      <style>{`
        @keyframes m-float-a {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(12deg); }
          50% { transform: translate3d(0, -14px, 0) rotate(18deg); }
        }
        @keyframes m-float-b {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(-14deg); }
          50% { transform: translate3d(0, 12px, 0) rotate(-6deg); }
        }
        @keyframes m-pulse-ring {
          0%, 100% { transform: scale(1); opacity: 0.45; }
          50% { transform: scale(1.06); opacity: 0.7; }
        }
        .m-float-a { animation: m-float-a 7.5s ease-in-out infinite; }
        .m-float-b { animation: m-float-b 9s ease-in-out infinite; }
        .m-ring { animation: m-pulse-ring 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .m-float-a, .m-float-b, .m-ring { animation: none; }
        }
      `}</style>

      {/* Sticky lightweight Three.js backdrop (chrome ribbons, metallic cubes, orbital arcs) */}
      {canRender3D && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
          <div
            className="sticky top-16 sm:top-[72px] h-[calc(100svh-4rem)] sm:h-[calc(100svh-72px)] w-full overflow-hidden transition-opacity duration-700"
            style={{ opacity: canvasReady ? 1 : 0 }}
          >
            <MobileJourneyCanvas
              scrollProgress={scrollProgress}
              active={inView}
              onReady={() => setCanvasReady(true)}
            />
          </div>
        </div>
      )}

      {/* Ambient studio radial glow + CSS fallback cubes when WebGL is inactive */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="m-ring absolute -top-24 left-1/2 -translate-x-1/2 h-[340px] w-[340px] rounded-full border border-white/80"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.75) 0%, rgba(198,202,214,0.16) 55%, transparent 75%)',
          }}
        />
        {!canvasReady && (
          <>
            <span
              className="m-float-a absolute right-6 top-20 h-9 w-9 rounded-lg border border-white/90 shadow-[0_14px_26px_-10px_rgba(24,26,34,0.35)]"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(140,145,158,0.5))',
              }}
            />
            <span
              className="m-float-b absolute left-5 top-[34rem] h-7 w-7 rounded-md border border-white/80 shadow-[0_12px_22px_-10px_rgba(24,26,34,0.35)]"
              style={{
                background: 'linear-gradient(135deg, rgba(60,64,74,0.75), rgba(205,208,218,0.85))',
              }}
            />
            <span
              className="m-float-a absolute right-8 top-[68rem] h-6 w-6 rounded-md border border-white/85 shadow-[0_10px_20px_-8px_rgba(24,26,34,0.3)]"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.85), rgba(130,134,148,0.45))',
              }}
            />
          </>
        )}
      </div>

      {/* Hero Section */}
      <section className={`${section} pt-20 pb-16 sm:py-24 text-center`}>
        <div className="relative z-10 mx-auto max-w-xl space-y-5">
          <motion.p
            {...mountReveal(0.05)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--lav-100)] bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-[0.06em] text-[#111315] shadow-[0_6px_18px_-8px_rgba(75,46,131,0.1)] backdrop-blur-md"
          >
            <span aria-hidden="true" className="text-[var(--lav-700)]">✦</span>
            <span>{HERO_COPY.eyebrow.join(' • ')}</span>
          </motion.p>

          <motion.h1
            {...mountReveal(0.14)}
            className="font-bold leading-[1.06] tracking-[-0.03em]"
            style={{ ...display, fontSize: 'clamp(2.15rem, 9vw, 4rem)' }}
          >
            {HERO_COPY.headline[0]} {HERO_COPY.headline[1]}{' '}
            <span className="text-[var(--lav-700)]">{HERO_COPY.headline[2]}</span>
          </motion.h1>

          <motion.p
            {...mountReveal(0.24)}
            className="mx-auto max-w-md text-[15px] leading-relaxed text-[#3a3d47]"
          >
            {HERO_COPY.description.join(' ')}
          </motion.p>

          <motion.div
            {...mountReveal(0.32)}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-1"
          >
            <motion.button
              type="button"
              whileTap={reduced ? undefined : { scale: 0.97 }}
              className={button}
              onClick={onWork}
            >
              <span>Explore Our Work</span>
              <span aria-hidden="true">→</span>
            </motion.button>
            <motion.button
              type="button"
              whileTap={reduced ? undefined : { scale: 0.97 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/50 bg-white/50 px-5 py-3.5 text-sm font-semibold text-[#17181c] backdrop-blur-sm cursor-pointer"
              onClick={onAbout}
            >
              <span>About Us</span>
              <span aria-hidden="true" className="text-[11px]">▶</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="home-about" className={`${section} scroll-mt-20`}>
        <div className="relative z-10 mx-auto max-w-2xl space-y-6">
          <motion.p
            {...reveal(0)}
            className="inline-block rounded-full border border-[var(--lav-100)] bg-[var(--lav-50)]/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--lav-900)] backdrop-blur-sm"
          >
            {ABOUT_COPY.eyebrow}
          </motion.p>

          <motion.h2
            {...reveal(0.08)}
            className="text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {ABOUT_COPY.headline[0]} {ABOUT_COPY.headline[1]}{' '}
            <span className="text-[#5c5e68]">{ABOUT_COPY.headline[2]}</span>
          </motion.h2>

          <motion.p {...reveal(0.14)} className="text-[15px] leading-relaxed text-[#2f323b]">
            {ABOUT_COPY.description.join(' ')}
          </motion.p>

          <motion.ul
            {...reveal(0.2)}
            className="grid grid-cols-3 divide-x divide-slate-400/40 rounded-2xl border border-white/90 bg-white/55 py-4 text-center shadow-[0_14px_30px_-18px_rgba(24,26,34,0.2)] backdrop-blur-md"
          >
            {ABOUT_COPY.certifications.map(([code, label]) => (
              <li key={code} className="px-2">
                <strong className="block text-[11px] sm:text-sm font-bold text-[#08080a]">{code}</strong>
                <span className="mt-0.5 block text-[10px] sm:text-xs text-[#4a4d57] leading-tight">{label}</span>
              </li>
            ))}
          </motion.ul>

          <ul className="flex flex-wrap gap-2">
            {PROJECT_PANELS.map((p, i) => (
              <motion.li
                key={p.id}
                {...reveal(0.12 + i * 0.05)}
                whileTap={reduced ? undefined : { scale: 0.96 }}
                className="rounded-lg border border-white/80 bg-[#23252c] px-3 py-2 text-[11.5px] font-medium text-white shadow-[0_10px_20px_-10px_rgba(8,8,10,0.45)]"
              >
                {p.lines.join(' ')}
              </motion.li>
            ))}
          </ul>

          <motion.div {...reveal(0.24)}>
            <motion.button
              type="button"
              whileTap={reduced ? undefined : { scale: 0.97 }}
              className={button}
              onClick={onWork}
            >
              <span>Explore Our Work</span>
              <span aria-hidden="true">→</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Core Foundation Section */}
      <section className={`${section} text-center`}>
        <div className="relative z-10 mx-auto max-w-2xl space-y-4">
          <motion.p
            {...reveal(0)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--lav-100)] bg-white/75 px-4 py-1 text-xs font-semibold uppercase tracking-[0.12em] backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--lav-700)]" />
            {FOUNDATION_COPY.eyebrow}
          </motion.p>
          <motion.h2
            {...reveal(0.08)}
            className="font-bold text-3xl sm:text-5xl tracking-[-0.025em]"
            style={display}
          >
            {FOUNDATION_COPY.headline}
          </motion.h2>
          <motion.p {...reveal(0.14)} className="text-[15px] leading-relaxed text-[#3a3d47]">
            {FOUNDATION_COPY.description.join(' ')}
          </motion.p>
        </div>

        <div className="relative z-10 mx-auto mt-9 flex max-w-md flex-col gap-4 text-left">
          {FOUNDATION_COPY.panels.map((panel, i) => (
            <motion.article
              key={panel.title}
              {...reveal(0.1 + i * 0.1)}
              className={`rounded-2xl border border-white/95 bg-white/65 p-5 sm:p-6 shadow-[0_18px_36px_-20px_rgba(24,26,34,0.28),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-lg ${
                i === 1 ? 'sm:ml-6' : 'sm:mr-6'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[10px] font-semibold text-[var(--lav-700)]">0{i + 1}</span>
                <h3 className="text-lg sm:text-xl font-bold text-[#08080a]">{panel.title}</h3>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-[#3d404a]">
                {panel.lines.join(' ')}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Industries Section */}
      <section id="home-work" className={`${section} scroll-mt-20`}>
        <div className="relative z-10 mx-auto max-w-2xl text-center space-y-3.5">
          <motion.p
            {...reveal(0)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--lav-100)] bg-white/80 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111315] backdrop-blur-sm"
          >
            <span aria-hidden="true" className="text-[var(--lav-700)]">✦</span>
            <span>Industries</span>
          </motion.p>

          <motion.h2
            {...reveal(0.08)}
            className="font-bold text-3xl sm:text-5xl tracking-[-0.03em]"
            style={display}
          >
            Industries <span className="text-[#5b5e68]">We Serve</span>
          </motion.h2>

          <AnimatePresence mode="wait">
            <motion.p
              key={selectedIndustry}
              initial={reduced ? undefined : { opacity: 0, y: 8 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="text-sm sm:text-base text-[#3a3d47]"
            >
              <span className="font-semibold text-[#08080a]">{activeIndustry.name}</span>
              <span className="mx-1.5 text-slate-400">·</span>
              {activeIndustry.capability}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Scrollable Pill Selector with shared-element animated pill */}
        <div
          className="relative z-10 mx-auto mt-7 flex max-w-2xl gap-2 overflow-x-auto no-scrollbar pb-2 px-0.5"
          role="tablist"
          aria-label="Industries we serve"
        >
          {INDUSTRIES.map((industry) => {
            const active = industry.id === selectedIndustry;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIndustry(industry.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer focus:outline-none transition-colors ${
                  active
                    ? 'text-white'
                    : 'border border-white/90 bg-white/60 text-[#23252c] backdrop-blur-sm'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-industry-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#08080a] shadow-[0_8px_18px_-8px_rgba(8,8,10,0.55)]"
                  />
                )}
                <span className="relative z-10">{industry.name}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Portal Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndustry}
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="relative z-10 mx-auto mt-5 flex max-w-2xl flex-col gap-3.5"
          >
            {portals.map((portal) => (
              <motion.article
                key={`${selectedIndustry}-${portal.id}`}
                whileTap={reduced ? undefined : { scale: 0.985 }}
                className="rounded-2xl border border-white/95 bg-white/70 p-5 shadow-[0_16px_32px_-20px_rgba(24,26,34,0.28),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-lg space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate font-mono text-[11px] font-medium tracking-wide text-[#5b5e68]">
                      {portal.domain}
                    </div>
                    <h3 className="mt-0.5 text-[17px] font-bold text-[#08080a]">{portal.name}</h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#08080a] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                    {portal.status === 'platform' ? 'Platform' : 'Live'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-0.5">
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#08080a] px-4 py-2 text-xs font-semibold text-white active:scale-[0.97] transition-transform"
                  >
                    <span>Visit Portal</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  {portal.protoKey && onOpenSandbox && (
                    <button
                      type="button"
                      onClick={() => onOpenSandbox(portal.protoKey!)}
                      className="rounded-full border border-slate-400/50 bg-white/60 px-3.5 py-2 text-xs font-semibold text-[#08080a] cursor-pointer active:scale-[0.97] transition-transform"
                    >
                      Sandbox ▶
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div {...reveal(0.15)} className="relative z-10 mt-8 text-center">
          <motion.button
            type="button"
            whileTap={reduced ? undefined : { scale: 0.97 }}
            className={button}
            onClick={onWork}
          >
            <span>Explore All Work</span>
            <span aria-hidden="true">→</span>
          </motion.button>
        </motion.div>
      </section>

      {/* Soft bottom seam blend into ProductsJourney */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 sm:h-36"
        style={{
          background:
            'linear-gradient(180deg, rgba(217, 219, 225, 0) 0%, rgba(217, 219, 225, 0.6) 55%, rgba(217, 219, 225, 0.96) 88%, #d9dbe1 100%)',
        }}
      />
    </div>
  );
}
