'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, CheckCircle2 } from 'lucide-react';
import { ServiceOfficeCanvas } from './ServiceOfficeCanvas';

interface ServiceShowcaseRow {
  id: string;
  index: string;
  shortLabel: string;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  targetProgress: number;
}

const SERVICE_ROWS: ServiceShowcaseRow[] = [
  {
    id: 'website-development',
    index: '01',
    shortLabel: '01 Web',
    tag: 'Web Engineering',
    title: 'Website Development',
    description:
      "We design and develop responsive, visually stunning, and performance-optimized websites that elevate your brand's online presence.",
    bullets: [
      'Modern, interactive UI/UX design',
      'SEO-friendly architecture',
      'Fast loading speeds',
      'Secure hosting integration',
      'E-commerce-ready solutions',
    ],
    targetProgress: 0.21,
  },
  {
    id: 'mobile-app-development',
    index: '02',
    shortLabel: '02 Mobile',
    tag: 'iOS & Android',
    title: 'Mobile Application Development',
    description:
      'From Android to iOS and cross-platform, we create mobile apps that are engaging, reliable, and built for scale.',
    bullets: [
      'Native & cross-platform apps',
      'Smooth performance & scalability',
      'Secure payment gateway integration',
      'Backend system integration',
      'User-centric design with offline mode',
    ],
    targetProgress: 0.45,
  },
  {
    id: 'custom-web-app',
    index: '03',
    shortLabel: '03 Enterprise',
    tag: 'Enterprise Systems',
    title: 'Customized Web App Development',
    description:
      'Tailored to your unique workflows and business needs, our web apps improve efficiency, automate processes, and adapt as you grow.',
    bullets: [
      'Fully customized functionality',
      'Scalable architecture',
      'API & third-party integrations',
      'Role-based access control',
      'High-level security & optimization',
    ],
    targetProgress: 0.69,
  },
  {
    id: 'resource-provider',
    index: '04',
    shortLabel: '04 GD Talent',
    tag: 'Dedicated Talent',
    title: 'Resource Provider',
    description:
      'Get skilled developers, designers, and tech professionals to support your projects without long-term hiring commitments.',
    bullets: [
      'Experienced technology experts',
      'Flexible hiring models (short-term/long-term)',
      'Transparent pricing',
      'Quick onboarding process',
    ],
    targetProgress: 0.92,
  },
];

export function OurServicesShowcase() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);

  const [activeStationIndex, setActiveStationIndex] = useState<number | null>(null);
  const [isWalking, setIsWalking] = useState(false);
  const [atEntrance, setAtEntrance] = useState(true);

  useEffect(() => {
    const updateScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      const progress = scrolled / totalScrollable;

      scrollProgressRef.current = progress;
      setAtEntrance(progress < 0.06);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const walkToStation = useCallback((stationIndex: number) => {
    const el = wrapperRef.current;
    const row = SERVICE_ROWS[stationIndex];
    if (!el || !row) return;

    const totalScrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
    const elTop = window.scrollY + el.getBoundingClientRect().top;
    const targetY = elTop + row.targetProgress * totalScrollable;

    window.scrollTo({
      top: targetY,
      behavior: 'smooth',
    });
  }, []);

  const activeService =
    activeStationIndex !== null ? SERVICE_ROWS[activeStationIndex] ?? null : null;

  return (
    <div ref={wrapperRef} className="relative w-full h-[460vh] bg-[#FAFAFC]">
      {/* Sticky Full-Bleed 100vh First-Person POV Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ServiceOfficeCanvas
          scrollProgressRef={scrollProgressRef}
          onStationArrivalChange={setActiveStationIndex}
          onWalkingStateChange={setIsWalking}
        />

        {/* HUD Overlay Layer */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
          {/* Top Studio Header & Wayfinder */}
          <div className="pt-14 sm:pt-16 flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Top-Left Live Status Pill */}
            <div className="pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/85 backdrop-blur-md border border-slate-200 shadow-2xs self-start">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  activeService
                    ? activeStationIndex !== null && activeStationIndex % 2 === 0
                      ? 'bg-[#2563EB]'
                      : 'bg-[#E11D48]'
                    : isWalking
                      ? 'bg-[#2563EB] animate-pulse'
                      : 'bg-[#0F172A]'
                }`}
                aria-hidden="true"
              />
              <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold tracking-wider uppercase text-[#0F172A]">
                PUGARCH STUDIO // OUR SERVICES
              </span>
              <span className="hidden sm:inline text-slate-300">|</span>
              <span className="hidden sm:inline text-[10.5px] font-mono font-semibold uppercase text-[#475569]">
                {activeService
                  ? `STATION ${activeService.index} • ${activeService.tag}`
                  : isWalking
                    ? 'WALKING CORRIDOR'
                    : 'STUDIO ENTRANCE'}
              </span>
            </div>

            {/* Top-Right Quick-Jump Station Pills */}
            <div className="pointer-events-auto inline-flex items-center gap-1.5 p-1 rounded-full bg-white/85 backdrop-blur-md border border-slate-200 shadow-2xs self-start md:self-auto overflow-x-auto max-w-full">
              {SERVICE_ROWS.map((row, idx) => {
                const isActive = activeStationIndex === idx;
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => walkToStation(idx)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-mono font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-100'
                    }`}
                  >
                    {row.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Scroll Cue (Visible at Studio Entrance) */}
          <div
            className={`pointer-events-none flex justify-center pb-4 transition-opacity duration-300 ${
              atEntrance && activeService === null ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-slate-200 text-xs font-mono font-semibold text-[#0F172A] shadow-2xs">
              <span>Scroll to walk through studio</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#2563EB] animate-bounce" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Proximity-Triggered Arrival Detail Card */}
        <div
          aria-live="polite"
          className={`pointer-events-none absolute z-20 inset-x-4 bottom-4 md:inset-x-auto md:bottom-8 md:right-8 md:w-full md:max-w-md transition-all duration-[320ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            activeService
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-4 scale-[0.97]'
          }`}
        >
          {activeService && (
            <article className="pointer-events-auto rounded-2xl bg-white/92 backdrop-blur-xl border border-slate-200/90 p-5 sm:p-6 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)] max-h-[44vh] md:max-h-none overflow-y-auto">
              {/* Index & Tag Header */}
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-md bg-[#2563EB] text-white text-xs font-mono font-bold tabular-nums">
                    {activeService.index}
                  </span>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#475569]">
                    {activeService.tag}
                  </span>
                </div>
                <span className="w-2 h-2 rounded-full bg-[#E11D48]" aria-hidden="true" />
              </div>

              {/* Title & Description */}
              <h2
                style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
                className="font-extrabold text-xl sm:text-2xl text-[#0F172A] tracking-tight mt-4"
              >
                {activeService.title}
              </h2>

              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-2.5">
                {activeService.description}
              </p>

              {/* Bullets */}
              <ul className="mt-4 pt-4 border-t border-slate-200/80 space-y-2">
                {activeService.bullets.map((bullet, bIdx) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[#0F172A] font-medium"
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        bIdx % 2 === 0 ? 'text-[#2563EB]' : 'text-[#E11D48]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
