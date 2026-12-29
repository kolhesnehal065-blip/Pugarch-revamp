'use client';

import { useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { Eye, Sparkles, Target } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ABOUT_COPY, FOUNDATION_COPY, HERO_COPY } from './content';
import { PROJECT_PANELS } from './design';
import { BODY_FONT, DISPLAY_FONT, type Actions } from './Overlays';
import {
  INDUSTRIES,
  type IndustryIconKey,
  type IndustryKey,
} from '../../data/pugarchData';
import { MobileStage } from '../motion/MobileStage';

const MobileJourneyCanvas = dynamic(() => import('./MobileJourneyCanvas'), { ssr: false });

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOUNDATION_ICONS: ReactNode[] = [
  <><circle cx="15" cy="17" r="11" /><circle cx="15" cy="17" r="5" /><path d="M15 17L28 4M22 4h6v6" /></>,
  <><path d="M2 16c4-7 9-10 14-10s10 3 14 10c-4 7-9 10-14 10S6 23 2 16z" /><circle cx="16" cy="16" r="5" /></>,
  <path d="M8 5h16l6 8-14 15L2 13zM2 13h28M11 13l5 15 5-15M8 5l3 8 5-8 5 8 3-8" />,
];

const WORK_SECTOR_ICONS: Record<IndustryIconKey, ReactNode> = {
  government: <><path d="M4 12.5L16 5l12 7.5H4z" /><path d="M7.5 12.5v10.5M13 12.5v10.5M19 12.5v10.5M24.5 12.5v10.5M3.5 23h25M2.5 26.5h27" /></>,
  fmcg: <><path d="M4 6.5h3.5l2.8 12.5h14.2l2.6-9H8.6" /><circle cx="12" cy="24" r="2" /><circle cx="22.5" cy="24" r="2" /><path d="M12 13.5h9.5" /></>,
  school: <><path d="M9.5 14l6.5-4.5 6.5 4.5v12.5h-13V14z" /><path d="M4.5 17.5h5v9h-5v-9zm18 0h5v9h-5v-9z" /><circle cx="16" cy="16" r="1.7" /></>,
  facility: <><rect x="5" y="6" width="22" height="20" rx="2.5" /><path d="M5 11.5h22" /><circle cx="16" cy="19" r="3" /></>,
  mining: <><path d="M6 26L16 9.5 26 26H6z" /><path d="M12.5 26l3.5-7 3.5 7M20.5 9.5V6H26v10.5" /></>,
  security: <><path d="M16 3.5l9.5 4v7.8c0 6.4-4 11.2-9.5 13.2-5.5-2-9.5-6.8-9.5-13.2V7.5l9.5-4z" /><circle cx="16" cy="12.5" r="2.7" /></>,
  agriculture: <><path d="M16 19.5v-10c0-3 2.7-4.8 6.2-4.3 0 3.5-2.2 6.2-6.2 6.2" /><path d="M16 13.3c-3.5 0-5.8-2.2-5.8-5.3 3.4-.4 5.8 1.4 5.8 5.3z" /><path d="M6 23.5h12.5c2.2 0 4-1.4 5.8-3.2" /></>,
  logistics: <><path d="M9.5 9H20v11.5H9.5V9zM20 12.5h4.5l2.7 3.6v4.4H20v-8z" /><circle cx="13.5" cy="23.2" r="2.1" /><circle cx="23.8" cy="23.2" r="2.1" /></>,
  other: <><rect x="4.5" y="4.5" width="9.5" height="9.5" rx="2" /><rect x="18" y="4.5" width="9.5" height="9.5" rx="2" /><rect x="4.5" y="18" width="9.5" height="9.5" rx="2" /><path d="M22.8 18v9.5M18 22.8h9.5" /></>,
};

/** Minimalist, GPU-animated mobile & tablet journey (used when WebGL desktop stage is inactive). */
export function StackedSections({ onWork, onAbout }: Actions) {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryKey>('government');
  const reduced = useReducedMotion();

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.12 as const },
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

  const section = 'relative overflow-x-clip px-4 sm:px-10 py-12 sm:py-20';
  const sectionCompactMobile = 'relative overflow-x-clip px-4 sm:px-10 pt-6 pb-8 md:py-20';
  const button =
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#B81020]/80 bg-gradient-to-r from-[#502870] to-[#B81020] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(80,40,112,0.45)] cursor-pointer transition-transform active:scale-[0.97]';
  const display = { fontFamily: DISPLAY_FONT, fontStretch: '115%' };

  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedIndustry) ?? INDUSTRIES[0];

  return (
    <div
      data-mobile-stage-host
      className="relative overflow-x-clip text-[#08080a]"
      style={{
        fontFamily: BODY_FONT,
        background:
          'linear-gradient(180deg, #FCF9FE 0%, #F6F0FC 18%, #EEE5FA 40%, #E5DAF7 68%, #EEE6F4 88%, #F7F3F5 100%)',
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
        @keyframes m-card-bob {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -6px, 0); }
        }
        @keyframes m-pulse-ring {
          0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.48; }
          50% { transform: translateX(-50%) scale(1.07); opacity: 0.78; }
        }
        @keyframes m-scroll-dot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(7px); opacity: 0.4; }
        }
        @keyframes m-sheen {
          0% { transform: translateX(-140%) skewX(-18deg); }
          45%, 100% { transform: translateX(340%) skewX(-18deg); }
        }
        @keyframes m-live-dot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.35); opacity: 0.55; }
        }
        .m-float-a { animation: m-float-a 7.5s ease-in-out infinite; }
        .m-float-b { animation: m-float-b 9s ease-in-out infinite; }
        .m-card-bob { animation: m-card-bob 5.8s ease-in-out infinite; }
        .m-card-bob-slow { animation: m-card-bob 6.8s ease-in-out infinite; animation-delay: 1.2s; }
        .m-card-bob-alt { animation: m-card-bob 6.2s ease-in-out infinite; animation-delay: 2.1s; }
        .m-ring { animation: m-pulse-ring 6s ease-in-out infinite; }
        .m-scroll-dot { animation: m-scroll-dot 1.8s ease-in-out infinite; }
        .m-sheen { animation: m-sheen 6.5s ease-in-out infinite; }
        .m-live-dot { animation: m-live-dot 2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .m-float-a, .m-float-b, .m-card-bob, .m-card-bob-slow, .m-card-bob-alt, .m-ring, .m-scroll-dot, .m-sheen, .m-live-dot { animation: none; }
        }
      `}</style>

      {/* Chrome ribbons, cubes and arcs, driven by scroll */}
      <MobileStage Canvas={MobileJourneyCanvas} />

      {/* Ambient GPU-only floating studio accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="m-ring absolute -top-24 left-1/2 h-[340px] w-[340px] rounded-full border border-white/80"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.78) 0%, rgba(188,166,255,0.18) 55%, transparent 75%)',
          }}
        />
        <span
          className="m-float-a absolute right-6 top-20 h-8 w-8 rounded-lg border border-white/85 shadow-[0_14px_26px_-10px_rgba(184,16,32,0.4)]"
          style={{
            background: 'linear-gradient(135deg, #E0506A 0%, #B81020 55%, #502870 100%)',
          }}
        />
        <span
          className="m-float-b absolute left-5 top-[34rem] h-7 w-7 rounded-md border border-white/80 shadow-[0_12px_22px_-10px_rgba(24,26,34,0.35)]"
          style={{
            background: 'linear-gradient(135deg, rgba(60,64,74,0.78), rgba(205,208,218,0.88))',
          }}
        />
        <span
          className="m-float-a absolute right-8 top-[68rem] h-6 w-6 rounded-md border border-white/85 shadow-[0_10px_20px_-8px_rgba(184,16,32,0.35)]"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(224,80,106,0.55))',
          }}
        />
        <span
          className="m-float-b absolute left-6 top-[96rem] h-7 w-7 rounded-lg border border-white/80 shadow-[0_12px_22px_-10px_rgba(75,46,131,0.3)]"
          style={{
            background: 'linear-gradient(135deg, rgba(165,116,200,0.65), rgba(255,255,255,0.9))',
          }}
        />
      </div>

      {/* Hero Section */}
      <section className={`${section} pt-14 pb-12 sm:py-24 text-center`}>
        <div className="relative z-10 mx-auto max-w-xl space-y-5">
          <motion.p
            {...mountReveal(0.05)}
            className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#A574C8]/80 bg-[#502870]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.06em] text-[#502870] shadow-[0_8px_22px_-10px_rgba(80,40,112,0.28)]"
          >
            <span aria-hidden="true" className="m-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            <span aria-hidden="true" className="relative text-[#B81020]">✦</span>
            <span className="relative">{HERO_COPY.eyebrow.join(' • ')}</span>
          </motion.p>

          <motion.h1
            {...mountReveal(0.14)}
            className="font-bold leading-[1.05] tracking-[-0.03em]"
            style={{ ...display, fontSize: 'clamp(2.2rem, 9.2vw, 4rem)' }}
          >
            {HERO_COPY.headline[0]} {HERO_COPY.headline[1]}{' '}
            <span className="text-[#B81020]">{HERO_COPY.headline[2]}</span>
          </motion.h1>

          <motion.p
            {...mountReveal(0.24)}
            className="mx-auto max-w-md text-[15px] leading-relaxed text-[#2f323b]"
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
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E0506A]/70 bg-white/75 px-5 py-3 text-sm font-semibold text-[#502870] shadow-[0_8px_20px_-10px_rgba(80,40,112,0.2)] cursor-pointer"
              onClick={onAbout}
            >
              <span>About Us</span>
              <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full border border-[#E0506A] bg-[#F7F3F5] text-[10px] text-[#B81020]">▶</span>
            </motion.button>
          </motion.div>

          {/* Desktop-matched animated Scroll Cue */}
          <motion.div
            {...mountReveal(0.45)}
            aria-hidden="true"
            className="flex flex-col items-center gap-1.5 pt-5 text-xs font-medium text-[#502870]/90"
          >
            <svg width="20" height="34" viewBox="0 0 22 38" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="1" y="1" width="20" height="36" rx="10" />
              <path d="M11 8v6" className="m-scroll-dot" />
            </svg>
            <span>Scroll to explore</span>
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
            <span className="text-[#B81020]">{ABOUT_COPY.headline[2]}</span>
          </motion.h2>

          <motion.div {...reveal(0.14)} className="space-y-2.5 text-[15px] leading-relaxed text-[#2f323b]">
            {ABOUT_COPY.description.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.ul
            {...reveal(0.2)}
            className="relative grid grid-cols-1 sm:grid-cols-3 gap-2.5"
          >
            {ABOUT_COPY.certifications.map((cert) => (
              <li
                key={cert.code}
                className="relative flex sm:flex-col items-center gap-3 sm:gap-1.5 rounded-2xl border border-[#A574C8]/35 bg-white/90 px-3.5 py-2.5 sm:px-2.5 sm:py-3 sm:text-center shadow-[0_12px_26px_-18px_rgba(75,46,131,0.3)]"
              >
                <img
                  src={cert.image}
                  alt={cert.code}
                  className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 object-contain"
                />
                <div className="min-w-0">
                  <strong className="block text-xs font-bold leading-tight text-[#08080a]">{cert.code}</strong>
                  <span className="mt-0.5 block text-[11px] text-[#4a4d57] leading-tight">{cert.label}</span>
                </div>
              </li>
            ))}
          </motion.ul>

          <ul className="flex flex-wrap gap-2">
            {PROJECT_PANELS.map((p, i) => (
              <motion.li
                key={p.id}
                {...reveal(0.12 + i * 0.05)}
                whileTap={reduced ? undefined : { scale: 0.96 }}
                className={`rounded-lg border border-white/80 bg-gradient-to-br from-[#2b2d38] to-[#1a1b22] px-3 py-2 text-xs font-medium text-white shadow-[0_12px_22px_-10px_rgba(8,8,10,0.48)] ${
                  i % 3 === 0 ? 'm-card-bob' : i % 3 === 1 ? 'm-card-bob-slow' : 'm-card-bob-alt'
                }`}
              >
                {p.lines.join(' ')}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core Foundation Section */}
      <section className="relative overflow-hidden h-auto min-h-0 px-4 pt-8 pb-8 md:px-10 md:py-20 text-center">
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
          <motion.p {...reveal(0.14)} className="mx-auto max-w-[300px] text-balance text-[13.5px] leading-relaxed text-[#4A4656] md:max-w-2xl md:text-[15px] md:text-[#3a3d47]">
            <span className="md:hidden">Purpose-built software shaped by clarity, craft, and trust.</span>
            <span className="hidden md:inline">{FOUNDATION_COPY.description.join(' ')}</span>
          </motion.p>
        </div>

        <div className="relative z-10 mx-auto mt-7 md:mt-9 flex w-full max-w-full md:max-w-md flex-col space-y-4 md:space-y-0 md:gap-4 text-left md:[perspective:900px]">
          {FOUNDATION_COPY.panels.map((panel, i) => {
            const mobileCards = [
              {
                label: '01 · Purpose',
                copy: 'Building reliable web & AI software that solves real problems.',
                Icon: Target,
              },
              {
                label: '02 · Direction',
                copy: 'Leading technology globally through innovation, quality, and trust.',
                Icon: Eye,
              },
              {
                label: '03 · Principles',
                copy: 'Innovation, integrity, collaboration, and excellence in every build.',
                Icon: Sparkles,
              },
            ];
            const m = mobileCards[i];
            const Icon = m.Icon;
            return (
              <motion.article
                key={panel.title}
                initial={reduced ? undefined : { opacity: 0, y: 20, scale: 0.96 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.56, delay: 0.08 + i * 0.1, ease: EASE_OUT }}
                className={`relative w-full rotate-0 overflow-hidden rounded-3xl border border-[#502870]/12 bg-gradient-to-br from-white/95 via-white/92 to-[#F5ECFB]/85 p-5 shadow-[0_14px_34px_-18px_rgba(80,40,112,0.22),inset_0_1px_0_rgba(255,255,255,1)] md:rounded-2xl md:border-[#A574C8]/55 md:bg-gradient-to-br md:from-white/92 md:via-[#F7F3F5]/86 md:to-[#E9DCEB]/72 md:p-6 md:shadow-[0_20px_38px_-20px_rgba(75,46,131,0.32),inset_0_1px_0_rgba(255,255,255,0.95)] md:backdrop-blur-md ${
                  i === 1 ? 'md:ml-6 md:m-card-bob-slow' : i === 2 ? 'md:mr-6 md:m-card-bob-alt' : 'md:mr-6 md:m-card-bob'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#502870]/60 via-[#B81020]/55 to-transparent md:hidden"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#A574C8]/14 blur-2xl md:hidden"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute bottom-1.5 right-4 font-bold text-[3.4rem] leading-none tracking-[-0.04em] text-[#502870] opacity-[0.055] md:hidden"
                >
                  0{i + 1}
                </span>
                <span aria-hidden="true" className="m-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent" />

                {/* Mobile-only elevated icon + mono label + concise copy */}
                <div className="relative z-10 flex items-start gap-3.5 md:hidden">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#502870] via-[#7E1B4B] to-[#B81020] text-white shadow-[0_10px_20px_-8px_rgba(80,40,112,0.45)]"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0 flex-1 pr-6">
                    <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8B1E4B]">
                      {m.label}
                    </span>
                    <h3 className="mt-0.5 text-[17px] font-bold leading-tight tracking-[-0.015em] text-[#111315]">
                      {panel.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.45] text-[#434654]">
                      {m.copy}
                    </p>
                  </div>
                </div>

                {/* Desktop/Tablet unchanged */}
                <div className="relative z-10 hidden items-center gap-3 md:flex">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#A574C8]/40 bg-white/85 text-[#502870] shadow-[0_6px_14px_-6px_rgba(80,40,112,0.3)]">
                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {FOUNDATION_ICONS[i]}
                    </svg>
                  </span>
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B81020]">0{i + 1}</span>
                    <h3 className="text-xl font-bold leading-tight text-[#08080a]">{panel.title}</h3>
                  </div>
                </div>
                <p className="relative mt-3 hidden text-[14px] leading-relaxed text-[#3d404a] md:block">
                  {panel.lines.join(' ')}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Industries Section */}
      <section id="home-work" className={`${sectionCompactMobile} h-auto min-h-0 py-10 pb-8 md:py-20 scroll-mt-20`}>
        <div className="relative z-10 mx-auto max-w-2xl text-center space-y-3.5">
          <motion.p
            {...reveal(0)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--lav-100)] bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#111315] backdrop-blur-sm"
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
              className="mx-auto min-h-[2.6em] max-w-md px-4 py-2 text-center text-sm leading-snug text-balance text-[#3a3d47] md:px-0 md:py-0 md:text-base"
            >
              <span className="font-semibold text-[#08080a]">{activeIndustry.name}</span>
              <span className="mx-1.5 text-slate-400">·</span>
              {activeIndustry.capability}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Responsive Industry Selector with shared-element active highlight */}
        <div
          className="relative z-10 mx-auto mt-6 grid max-w-md sm:max-w-2xl grid-cols-2 sm:grid-cols-4 items-stretch gap-3 md:gap-2.5"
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
                className={`relative flex h-full min-h-[104px] md:min-h-[64px] flex-col items-center justify-center gap-2 rounded-2xl px-3 py-4 md:px-2 md:py-2.5 text-center text-sm md:text-[11.5px] font-semibold leading-tight break-words cursor-pointer focus:outline-none transition-transform duration-200 active:scale-[0.96] ${
                  active
                    ? 'text-white'
                    : 'border border-white/95 bg-white/90 text-[#23252c] shadow-[0_8px_20px_-14px_rgba(24,26,34,0.2)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-industry-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#502870] to-[#B81020] shadow-[0_10px_22px_-10px_rgba(80,40,112,0.5)]"
                  />
                )}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="relative z-10 shrink-0"
                >
                  {WORK_SECTOR_ICONS[industry.icon]}
                </svg>
                <span className="relative z-10 text-balance">{industry.name}</span>
              </button>
            );
          })}
        </div>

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
    </div>
  );
}
