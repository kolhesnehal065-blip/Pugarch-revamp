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
    tintGradient: 'from-blue-500/15 via-indigo-500/10 to-slate-100',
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
    tintGradient: 'from-rose-500/15 via-red-500/10 to-slate-100',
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
    tintGradient: 'from-blue-600/15 via-sky-500/10 to-slate-100',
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
    tintGradient: 'from-rose-500/15 via-orange-500/10 to-slate-100',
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
    tintGradient: 'from-red-500/15 via-rose-500/10 to-slate-100',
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
    tintGradient: 'from-blue-500/15 via-cyan-500/10 to-slate-100',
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
    tintGradient: 'from-rose-500/15 via-amber-500/10 to-slate-100',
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
    tintGradient: 'from-blue-500/15 via-violet-500/10 to-slate-100',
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
  const isRed = activeSector.accent === 'red';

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
        className="relative py-8 sm:py-11 bg-[#EFE7DC] border-t border-[#DFD4C6] overflow-hidden"
      >
        {/* Subtle Champagne-to-Burgundy Radial Ambient Glow */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div
            className="w-[min(960px,94vw)] h-[360px] rounded-full blur-3xl opacity-75"
            style={{
              background:
                'radial-gradient(ellipse at 32% 50%, rgba(100, 27, 52, 0.08), transparent 55%), radial-gradient(ellipse at 68% 50%, rgba(196, 155, 118, 0.18), transparent 55%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-7">
            <div
              data-sector-eyebrow
              className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold text-[#641B34] tracking-[0.2em] uppercase"
            >
              <span className="w-4 h-px bg-[#641B34]/40" aria-hidden="true" />
              <span>06. Sector Deployments</span>
              <span className="w-4 h-px bg-[#641B34]/40" aria-hidden="true" />
            </div>
            <SplitHeadline
              as="h2"
              className="font-display font-extrabold text-3xl sm:text-[2.5rem] text-[#1A1115] mt-2 tracking-tight leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              <span
                data-sector-script
                className="font-script font-bold text-[#641B34] text-[1.18em] leading-[0.88] inline-block pr-1.5"
              >
                Industries
              </span>{' '}
              We Serve
            </SplitHeadline>
            <p
              data-sector-subtitle
              className="text-sm sm:text-[15px] text-[#5B4E53] mt-2.5 leading-relaxed max-w-xl mx-auto"
              style={{ textWrap: 'balance' }}
            >
              Our solutions span across diverse industries, empowering businesses to operate smarter,
              faster, and more efficiently.
            </p>
          </div>

          {/* Aesthetic Split Layout: Left Compact 2x4 Sector Grid + Right Stacked Vertical Card Deck */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column (Desktop): Compact 2-Column Sector Index */}
            <div
              className="hidden lg:grid lg:col-span-5 grid-cols-2 lg:grid-rows-4 lg:h-[248px] gap-2.5"
              role="tablist"
              aria-orientation="vertical"
              aria-label="Choose an industry"
            >
              {SECTORS.map((sector, idx) => {
                const isSelected = idx === activeIndex;
                const isBurgundy = sector.accent === 'red';

                return (
                  <button
                    key={sector.name}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    data-sector-tab
                    onClick={() => handleSelectSector(idx)}
                    className={`group relative w-full text-left px-3 py-2 rounded-xl transition-all duration-300 cursor-pointer flex items-center gap-2.5 ${
                      isSelected
                        ? 'bg-[#FFFDFA] shadow-[0_12px_28px_-10px_rgba(100,27,52,0.14)] border border-[#D4BC96]'
                        : 'bg-[#FFFDFA]/60 hover:bg-[#FFFDFA] border border-[#E8DFD5]/80 hover:border-[#D4BC96]/70'
                    }`}
                  >
                    {/* Active left accent bar */}
                    {isSelected && (
                      <motion.span
                        layoutId="sector-rail-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className={`absolute left-0 top-2 bottom-2 w-1 rounded-full ${
                          isBurgundy ? 'bg-[#641B34]' : 'bg-[#C49B76]'
                        }`}
                        aria-hidden="true"
                      />
                    )}

                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? isBurgundy
                            ? 'bg-[#641B34]/10 text-[#641B34]'
                            : 'bg-[#C49B76]/20 text-[#7C5C3E]'
                          : 'bg-[#FAF6F0] text-[#8C7A6B] group-hover:text-[#641B34]'
                      }`}
                    >
                      <div className="scale-[0.7]">{sector.icon}</div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div
                        className={`font-display text-[12.5px] font-semibold tracking-[-0.01em] truncate transition-colors ${
                          isSelected ? 'text-[#1A1115]' : 'text-[#4A3E43] group-hover:text-[#1A1115]'
                        }`}
                      >
                        {sector.name}
                      </div>
                      <div
                        className={`font-mono text-[10px] tracking-wider font-medium transition-colors ${
                          isSelected
                            ? isBurgundy
                              ? 'text-[#641B34]'
                              : 'text-[#8C6239]'
                            : 'text-[#8C7A6B]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Vertical Stacked Card Deck (Shows 1 Hero Card + Depth Layers Below) */}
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
                className="relative h-[320px] sm:h-[274px] w-full select-none touch-pan-x cursor-grab active:cursor-grabbing focus:outline-none"
              >
                <AnimatePresence initial={false} mode="popLayout">
                  {stackOffsets
                    .slice()
                    .reverse()
                    .map((offset) => {
                      const idx = (activeIndex + offset) % count;
                      const sector = SECTORS[idx];
                      const isBurgundy = sector.accent === 'red';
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
                          className={`absolute inset-x-0 top-0 h-[290px] sm:h-[248px] rounded-3xl bg-[#FFFDFA] border overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-shadow duration-300 ${
                            isFront
                              ? 'border-[#E8DFD5] shadow-[0_24px_56px_-16px_rgba(26,17,21,0.14),0_8px_24px_-8px_rgba(100,27,52,0.08)]'
                              : 'border-[#E8DFD5]/80 shadow-[0_12px_26px_-12px_rgba(26,17,21,0.08)] cursor-pointer'
                          }`}
                        >
                          {/* Left Half: Sector Details */}
                          <div className="sm:col-span-6 p-5 sm:p-6 flex flex-col justify-between relative">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider border ${
                                  isBurgundy
                                    ? 'bg-[#641B34]/8 text-[#641B34] border-[#641B34]/20'
                                    : 'bg-[#FAF6F0] text-[#7C5C3E] border-[#DFD1C0]'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    isBurgundy ? 'bg-[#641B34]' : 'bg-[#C49B76]'
                                  }`}
                                  aria-hidden="true"
                                />
                                {String(idx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                              </span>

                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                                  isBurgundy
                                    ? 'bg-[#641B34]/8 text-[#641B34] border-[#641B34]/15'
                                    : 'bg-[#FAF6F0] text-[#7C5C3E] border-[#E8DFD5]'
                                }`}
                              >
                                <div className="scale-75">{sector.icon}</div>
                              </div>
                            </div>

                            <div className="my-auto py-2">
                              <h3
                                style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
                                className="font-extrabold text-xl sm:text-[1.6rem] text-[#1A1115] tracking-[-0.02em] leading-tight"
                              >
                                {sector.name}
                              </h3>
                              <p className="text-xs sm:text-[13.5px] text-[#6B5D62] mt-1.5 leading-relaxed">
                                {sector.subtitle}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-[#E8DFD5] flex items-center gap-2 text-xs font-medium text-[#2A1E22]">
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  isBurgundy ? 'text-[#641B34]' : 'text-[#8C6239]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{sector.capability}</span>
                            </div>
                          </div>

                          {/* Right Half: Visual Frame */}
                          <div className="sm:col-span-6 h-40 sm:h-full bg-[#EFE5D8] relative overflow-hidden">
                            {sector.image && (
                              <img
                                src={sector.image}
                                alt={sector.name}
                                draggable={false}
                                className="w-full h-full object-cover select-none"
                              />
                            )}
                            <div
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1115]/25 via-transparent to-transparent"
                              aria-hidden="true"
                            />
                          </div>

                          {/* Subtle Auto-Scroll Progress Bar along bottom edge of Front Card */}
                          {isFront && !reducedMotion && !isPaused && (
                            <motion.div
                              key={`progress-${activeIndex}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: intervalMs / 1000, ease: 'linear' }}
                              style={{ originX: 0 }}
                              className={`absolute bottom-0 left-0 right-0 h-[3px] ${
                                isRed
                                  ? 'bg-gradient-to-r from-[#641B34] to-[#C49B76]'
                                  : 'bg-gradient-to-r from-[#C49B76] to-[#641B34]'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                        </motion.div>
                      );
                    })}
                </AnimatePresence>
              </div>

              {/* Compact Bottom Controls (Quick Step + Mobile Sector Pills) */}
              <div data-sector-controls className="mt-3 flex items-center justify-between gap-4">
                <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-1 flex-1">
                  {SECTORS.map((sector, idx) => {
                    const isSelected = idx === activeIndex;
                    const isBurgundy = sector.accent === 'red';
                    return (
                      <button
                        key={sector.name}
                        type="button"
                        onClick={() => handleSelectSector(idx)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                          isSelected
                            ? 'bg-[#FFFDFA] border-[#641B34]/40 text-[#1A1115] shadow-xs'
                            : 'bg-[#FFFDFA]/70 border-[#E8DFD5] text-[#5B4E53]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isBurgundy ? 'bg-[#641B34]' : 'bg-[#C49B76]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{sector.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden lg:flex items-center gap-2 text-[11px] text-[#8C7A6B] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#641B34]" aria-hidden="true" />
                  <span>
                    {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} · {activeSector.name}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepSector(-1)}
                    aria-label="Previous industry"
                    className="w-8 h-8 rounded-full bg-[#FFFDFA] border border-[#E8DFD5] text-[#5B4E53] hover:text-[#641B34] hover:border-[#641B34]/40 shadow-xs flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSector(1)}
                    aria-label="Next industry"
                    className="w-8 h-8 rounded-full bg-[#FFFDFA] border border-[#E8DFD5] text-[#5B4E53] hover:text-[#641B34] hover:border-[#641B34]/40 shadow-xs flex items-center justify-center transition-colors cursor-pointer"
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
