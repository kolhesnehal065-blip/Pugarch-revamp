'use client';

import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitHeadline } from './SplitHeadline';

gsap.registerPlugin(ScrollTrigger);

interface SectorItem {
  name: string;
  subtitle: string;
  capability: string;
  accent: 'red' | 'blue';
  image?: string;
  tintGradient: string;
  icon: ReactNode;
}

const SECTORS: SectorItem[] = [
  {
    name: 'Government',
    subtitle: 'Public portals & GIS telemetry',
    capability: 'E-Governance & Spatial KML Dashboards',
    accent: 'blue',
    image: '/assets/projects/bhulekh.jpg',
    tintGradient: 'from-zinc-500/15 via-slate-500/10 to-zinc-100',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 14L18 6l13 8H5z" />
        <path strokeLinecap="round" d="M8 14v12M14 14v12M22 14v12M28 14v12M4 26h28M3 30h30" />
      </svg>
    ),
  },
  {
    name: 'School',
    subtitle: 'Campus workflows & parent alerts',
    capability: 'Smart Attendance, Fee & Parent Portals',
    accent: 'red',
    image: '/assets/projects/school.jpg',
    tintGradient: 'from-zinc-500/15 via-neutral-500/10 to-zinc-100',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 6v4m0-4h5l-1 2.5 1 2.5h-5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l7-5 7 5v14H11V16z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h6v10H5V20zm20 0h6v10h-6V20z" />
        <circle cx="18" cy="18" r="2" />
        <path strokeLinecap="round" d="M16 30v-5h4v5" />
      </svg>
    ),
  },
  {
    name: 'Mining',
    subtitle: 'Site geofencing & safety logs',
    capability: '100m Perimeter Check & Shift Compliance',
    accent: 'blue',
    image: '/assets/projects/mining.jpg',
    tintGradient: 'from-slate-500/15 via-zinc-500/10 to-zinc-100',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 29L18 11l11 18H7z" />
        <path strokeLinecap="round" d="M14 29l4-8 4 8M23 11V7h6v12" />
        <circle cx="26" cy="11" r="1.8" />
        <path strokeLinecap="round" d="M5 29h26" />
      </svg>
    ),
  },
  {
    name: 'FMCG',
    subtitle: 'Beat routes & offline order sync',
    capability: 'Offline-First Retail & Distributor Sync',
    accent: 'red',
    image: '/assets/projects/fmcg.png',
    tintGradient: 'from-neutral-500/15 via-zinc-500/10 to-zinc-100',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h4l3 14h16l3-10H9" />
        <circle cx="13" cy="27" r="2.2" />
        <circle cx="25" cy="27" r="2.2" />
        <path strokeLinecap="round" d="M13 15h11" />
      </svg>
    ),
  },
  {
    name: 'Security Guard',
    subtitle: 'AI Face-ID & 100m perimeter check',
    capability: 'Biometric Face-ID & Live Guard Patrols',
    accent: 'red',
    image: '/assets/projects/security-guard.jpg',
    tintGradient: 'from-zinc-500/15 via-neutral-500/10 to-zinc-100',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 4l11 4.5v8.8c0 7.2-4.6 12.7-11 14.7-6.4-2-11-7.5-11-14.7V8.5L18 4z" />
        <circle cx="18" cy="14" r="3" />
        <path strokeLinecap="round" d="M13 23c1.2-2.4 3.1-3.5 5-3.5s3.8 1.1 5 3.5" />
      </svg>
    ),
  },
  {
    name: 'Facility Management',
    subtitle: 'QR equipment & SLA maintenance',
    capability: 'QR Asset Audits & Automated SLA Tickets',
    accent: 'blue',
    image: '/assets/projects/facility-management.jpg',
    tintGradient: 'from-slate-500/15 via-zinc-500/10 to-zinc-100',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6" aria-hidden="true">
        <rect x="6" y="7" width="24" height="22" rx="3" />
        <path strokeLinecap="round" d="M6 13h24M12 10h2M22 10h2" />
        <circle cx="18" cy="21" r="3.2" />
        <path strokeLinecap="round" d="M18 16v1.5M18 24.5V26M13 21h1.5M21.5 21H23" />
      </svg>
    ),
  },
  {
    name: 'Agriculture',
    subtitle: 'Field data & spatial KML maps',
    capability: 'Geo-Tagged Plot Surveys & Offline Capture',
    accent: 'red',
    image: '/assets/projects/agriculture.jpg',
    tintGradient: 'from-zinc-500/15 via-slate-500/10 to-zinc-100',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 22V11c0-3.5 3-5.5 7-5 0 4-2.5 7-7 7" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 15c-4 0-6.5-2.5-6.5-6 3.8-.5 6.5 1.5 6.5 6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 26h14c2.5 0 4.5-1.5 6.5-3.5-1.8-.8-4-.5-6.5.5H15c-2.5 0-5 1-8 3z" />
      </svg>
    ),
  },
  {
    name: 'Logistics',
    subtitle: 'GPS fleet beats & dispatch alerts',
    capability: 'Live Fleet Telemetry & Route Verification',
    accent: 'blue',
    image: '/assets/projects/logistics.jpg',
    tintGradient: 'from-slate-500/15 via-zinc-500/10 to-zinc-100',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 10h12v13H11V10zm12 4h5l3 4v5h-8v-9z" />
        <circle cx="15" cy="26" r="2.3" />
        <circle cx="27" cy="26" r="2.3" />
        <path strokeLinecap="round" d="M4 14h5M3 18h6M5 22h4" />
      </svg>
    ),
  },
];

export function SectorTelemetryGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const count = SECTORS.length;
  const dragStartYRef = useRef<number | null>(null);
  const intervalMs = 2800;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const stepSector = useCallback(
    (delta: 1 | -1) => {
      setActiveIndex((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  const handleSelectSector = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  // Continuous automatic scrolling one card at a time
  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      stepSector(1);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion, stepSector]);

  const sectionRef = useRef<HTMLElement>(null);
  const activeSector = SECTORS[activeIndex];

  // Build visible 3-card vertical stack (front, +1, +2)
  const stackOffsets = [0, 1, 2];

  // Editorial GSAP ScrollTrigger landing & scroll-re-entry choreography
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse',
        },
        defaults: { ease: 'expo.out' },
      });

      tl.fromTo(
        '[data-sector-eyebrow]',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55 },
        0
      )
        .fromTo(
          '[data-sector-script]',
          { y: 20, rotateZ: -2.5, scale: 0.94, opacity: 0, filter: 'blur(3px)' },
          { y: 0, rotateZ: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.68 },
          0.08
        )
        .fromTo(
          '[data-sector-subtitle]',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          0.18
        )
        .fromTo(
          '[data-sector-tab]',
          { y: 18, x: -12, opacity: 0 },
          { y: 0, x: 0, opacity: 1, duration: 0.55, stagger: 0.045, ease: 'power3.out' },
          0.22
        )
        .fromTo(
          '[data-sector-deck]',
          { y: 28, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.75, ease: 'power3.out' },
          0.24
        )
        .fromTo(
          '[data-sector-controls]',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
          0.42
        );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="Industries We Serve"
        className="relative py-12 sm:py-20 lg:py-28 bg-[#E8E8EA] border-t border-[#D1D1D4] overflow-hidden"
      >
        {/* Monochrome Technical Grid and Ambient Glow */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(82, 82, 91, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(82, 82, 91, 0.045) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'radial-gradient(ellipse 75% 75% at 50% 50%, black 20%, transparent 82%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 75% 75% at 50% 50%, black 20%, transparent 82%)',
            }}
          />
          <div
            className="w-[min(960px,94vw)] h-[360px] rounded-full blur-3xl opacity-75"
            style={{
              background:
                'radial-gradient(ellipse at 32% 50%, rgba(82, 82, 91, 0.10), transparent 55%), radial-gradient(ellipse at 68% 50%, rgba(161, 161, 170, 0.16), transparent 55%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Section Header */}
          <div className="relative text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(560px,90vw)] h-32 rounded-full blur-2xl opacity-80"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.9) 0%, rgba(161, 161, 170, 0.25) 48%, rgba(82, 82, 91, 0.12) 72%, transparent 90%)',
              }}
              aria-hidden="true"
            />
            <div
              data-sector-eyebrow
              className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold text-[#52525B] tracking-[0.2em] uppercase"
            >
              <span className="w-4 h-px bg-[#52525B]/40" aria-hidden="true" />
              <span>06. Sector Deployments</span>
              <span className="w-4 h-px bg-[#52525B]/40" aria-hidden="true" />
            </div>
            <SplitHeadline
              as="h2"
              className="font-display font-extrabold text-3xl sm:text-[2.5rem] text-[#18181B] mt-2 tracking-tight leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              <span
                data-sector-script
                className="font-script font-bold text-[#52525B] text-[1.18em] leading-[0.88] inline-block pr-1.5"
              >
                Industries
              </span>{' '}
              We Serve
            </SplitHeadline>
            <p
              data-sector-subtitle
              className="text-sm sm:text-[15px] text-[#52525B] mt-2.5 leading-relaxed mx-auto"
            >
              Our solutions span across diverse industries, empowering businesses to operate{' '}
              <br className="hidden sm:inline" />
              smarter, faster, and more efficiently.
            </p>
          </div>

          {/* Split Layout: Left Sector Grid + Right Stacked Card Deck */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: Sector Index */}
            <div
              className="hidden lg:grid lg:col-span-5 grid-cols-2 lg:grid-rows-4 lg:h-[320px] gap-3"
              role="tablist"
              aria-orientation="vertical"
              aria-label="Choose an industry"
            >
              {SECTORS.map((sector, idx) => {
                const isSelected = idx === activeIndex;

                return (
                  <button
                    key={sector.name}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    data-sector-tab
                    onClick={() => handleSelectSector(idx)}
                    className={`group relative w-full text-left px-3.5 py-2.5 rounded-xl transition-all duration-300 cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? 'bg-white shadow-[0_14px_30px_-10px_rgba(24, 24, 27,0.14)] border border-[#52525B]/35'
                        : 'bg-white/65 hover:bg-white hover:-translate-y-0.5 border border-[#D4D4D8]/85 hover:border-[#A1A1AA]/80 hover:shadow-xs'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#52525B]/10 text-[#52525B]'
                          : 'bg-[#F4F4F5] text-[#71717A] group-hover:text-[#18181B]'
                      }`}
                    >
                      <div className="scale-[0.7]">{sector.icon}</div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div
                        className={`font-display text-[12.5px] font-semibold tracking-[-0.01em] truncate transition-colors ${
                          isSelected ? 'text-[#18181B]' : 'text-[#3F3F46] group-hover:text-[#18181B]'
                        }`}
                      >
                        {sector.name}
                      </div>
                      <div className="font-mono text-[10px] tracking-wider font-medium text-[#71717A]">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Vertical Stacked Card Deck */}
            <div data-sector-deck className="lg:col-span-7">
              <div
                onPointerDown={(e) => {
                  if (e.button !== 0 && e.pointerType === 'mouse') return;
                  setIsPaused(true);
                  dragStartYRef.current = e.clientY;
                }}
                onPointerUp={(e) => {
                  setIsPaused(false);
                  if (dragStartYRef.current === null) return;
                  const dy = e.clientY - dragStartYRef.current;
                  dragStartYRef.current = null;
                  if (Math.abs(dy) > 36) {
                    stepSector(dy < 0 ? 1 : -1);
                  }
                }}
                onPointerCancel={() => {
                  setIsPaused(false);
                  dragStartYRef.current = null;
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    stepSector(1);
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    stepSector(-1);
                  }
                }}
                tabIndex={0}
                aria-roledescription="carousel"
                aria-label="Industries stacked card showcase"
                className="relative h-[450px] sm:h-[346px] w-full select-none touch-pan-x cursor-grab active:cursor-grabbing focus:outline-none"
              >
                <AnimatePresence initial={false} mode="popLayout">
                  {stackOffsets
                    .slice()
                    .reverse()
                    .map((offset) => {
                      const idx = (activeIndex + offset) % count;
                      const sector = SECTORS[idx];
                      const isFront = offset === 0;

                      const yOffset = offset * 10;
                      const scale = 1 - offset * 0.04;
                      const opacity = isFront ? 1 : offset === 1 ? 0.78 : 0.45;
                      const zIndex = 30 - offset * 10;

                      return (
                        <motion.div
                          key={sector.name}
                          style={{ zIndex, originX: 0.5, originY: 0 }}
                          initial={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 42, scale: 0.94 }
                          }
                          animate={{
                            opacity,
                            y: yOffset,
                            scale,
                          }}
                          exit={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -38, scale: 0.96 }
                          }
                          transition={{
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          onClick={() => {
                            if (!isFront) stepSector(1);
                          }}
                          className={`absolute inset-x-0 top-0 h-[420px] sm:h-[320px] rounded-3xl bg-[#18181B] border overflow-hidden transition-shadow duration-300 ${
                            isFront
                              ? 'border-[#D4D4D8] ring-1 ring-white/15 shadow-[0_24px_56px_-16px_rgba(24, 24, 27,0.22),0_8px_24px_-8px_rgba(82, 82, 91,0.14)]'
                              : 'border-[#D4D4D8]/80 shadow-[0_12px_26px_-12px_rgba(24, 24, 27,0.08)] cursor-pointer'
                          }`}
                        >
                          {/* Full-Bleed Background Image */}
                          {sector.image && (
                            <img
                              src={sector.image}
                              alt={sector.name}
                              draggable={false}
                              className="absolute inset-0 w-full h-full object-cover select-none"
                            />
                          )}

                          {/* Dark Gradient for Text Contrast */}
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C080A]/95 via-[#0C080A]/55 to-[#0C080A]/15"
                            aria-hidden="true"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C080A]/70 via-[#0C080A]/25 to-transparent"
                            aria-hidden="true"
                          />

                          {/* Overlaid Text & Details */}
                          <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
                            <div className="flex items-center justify-between gap-2">
                              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono font-semibold tracking-wider uppercase">
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#D4D4D8]"
                                  aria-hidden="true"
                                />
                                <span>Sector Solution</span>
                              </div>

                              <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/15 backdrop-blur-md border border-white/20 text-white">
                                <div className="scale-75">{sector.icon}</div>
                              </div>
                            </div>

                            <div>
                              <h3
                                style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
                                className="font-extrabold text-2xl sm:text-[1.75rem] text-white tracking-[-0.02em] leading-tight drop-shadow-xs"
                              >
                                {sector.name}
                              </h3>
                              <p className="text-xs sm:text-sm text-white/85 mt-1 leading-relaxed max-w-md">
                                {sector.subtitle}
                              </p>

                              <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center gap-2 text-xs font-medium text-white/95">
                                <CheckCircle2
                                  className="w-4 h-4 shrink-0 text-[#D4D4D8]"
                                  aria-hidden="true"
                                />
                                <span>{sector.capability}</span>
                              </div>
                            </div>
                          </div>

                          {/* Auto-Scroll Progress Bar */}
                          {isFront && !reducedMotion && !isPaused && (
                            <motion.div
                              key={`progress-${activeIndex}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: intervalMs / 1000, ease: 'linear' }}
                              style={{ originX: 0 }}
                              className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#52525B] to-[#A1A1AA]"
                              aria-hidden="true"
                            />
                          )}
                        </motion.div>
                      );
                    })}
                </AnimatePresence>
              </div>

              {/* Bottom Controls */}
              <div data-sector-controls className="mt-5 flex items-center justify-between gap-4">
                <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-1 flex-1">
                  {SECTORS.map((sector, idx) => {
                    const isSelected = idx === activeIndex;

                    return (
                      <button
                        key={sector.name}
                        type="button"
                        onClick={() => handleSelectSector(idx)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                          isSelected
                            ? 'bg-white border-[#52525B]/40 text-[#18181B] shadow-xs'
                            : 'bg-white/70 border-[#D4D4D8] text-[#52525B]'
                        }`}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#71717A]"
                          aria-hidden="true"
                        />
                        <span>{sector.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden lg:flex items-center gap-3 text-[11px] text-[#71717A] font-mono">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {SECTORS.map((s, idx) => (
                      <button
                        key={s.name}
                        type="button"
                        onClick={() => handleSelectSector(idx)}
                        aria-label={`Select ${s.name}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === activeIndex
                            ? 'w-5 bg-[#52525B]'
                            : 'w-1.5 bg-[#D4D4D8] hover:bg-[#71717A]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="tabular-nums">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} · {activeSector.name}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepSector(-1)}
                    aria-label="Previous industry"
                    className="w-8 h-8 rounded-full bg-white border border-[#D4D4D8] text-[#52525B] hover:text-[#18181B] hover:border-[#71717A] shadow-xs flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSector(1)}
                    aria-label="Next industry"
                    className="w-8 h-8 rounded-full bg-white border border-[#D4D4D8] text-[#52525B] hover:text-[#18181B] hover:border-[#71717A] shadow-xs flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
