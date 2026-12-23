'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

/* -------------------------------------------------------------------------- */
/* Configurable Constants                                                     */
/* -------------------------------------------------------------------------- */

const DEFAULT_SECTION_NUMBER = '07.';
const MARQUEE_DURATION_SECONDS = 44; // Adjust marquee speed (higher = slower)
const WAVE_AMPLITUDE_PX = 14; // Vertical sine-wave stagger (-14px to +14px)
const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/* Client Data                                                                */
/* -------------------------------------------------------------------------- */

export interface ClientItem {
  id: string;
  name: string;
  logoSrc: string;
  initials: string;
}

export const CLIENTS: ClientItem[] = [
  {
    id: 'ceinsys',
    name: 'Ceinsys',
    logoSrc: '/clients/ceinsys.png',
    initials: 'CE',
  },
  {
    id: 'achievers-school',
    name: 'The Achievers School',
    logoSrc: '/clients/achievers-school.png',
    initials: 'AS',
  },
  {
    id: 'gayatri-vidya-peeth',
    name: 'Gayatri Vidya Peeth',
    logoSrc: '/clients/gayatri-vidya-peeth.png',
    initials: 'GV',
  },
  {
    id: 'balaji-convent',
    name: 'Balaji Convent (Butibori)',
    logoSrc: '/clients/balaji-convent.png',
    initials: 'BC',
  },
  {
    id: 'jis-university',
    name: 'JIS University',
    logoSrc: '/clients/jis-university.png',
    initials: 'JU',
  },
  {
    id: 'zp-dhule',
    name: 'Zilla Parishad Dhule',
    logoSrc: '/clients/zp-dhule.png',
    initials: 'ZP',
  },
  {
    id: 'org-151',
    name: '151', // Placeholder — replace with exact organization name
    logoSrc: '/clients/151.png',
    initials: '151',
  },
  {
    id: 'gmc-nagpur',
    name: 'Govt. Medical College, Nagpur',
    logoSrc: '/clients/gmc-nagpur.png',
    initials: 'GM',
  },
  // Placeholder slots for partially visible edge seals/banners & future clients
  {
    id: 'amravati-institute',
    name: 'Amravati Institute Seal', // Placeholder — replace with exact name
    logoSrc: '/clients/amravati-institute.png',
    initials: 'AI',
  },
  {
    id: 'medical-wreath',
    name: 'Medical Wreath Crest', // Placeholder — replace with exact name
    logoSrc: '/clients/medical-wreath.png',
    initials: 'MW',
  },
  {
    id: 'ycce',
    name: 'YCCE', // Placeholder — replace with full institution name
    logoSrc: '/clients/ycce.png',
    initials: 'YC',
  },
];

/* Deterministic floating 3D cubes in far margins (no Math.random()) */
const FLOATING_CUBES = [
  { id: 'c1', top: '14%', left: '6%', size: 18, rotate: 18, opacity: 0.72 },
  { id: 'c2', top: '28%', right: '7%', size: 22, rotate: -24, opacity: 0.65 },
  { id: 'c3', top: '66%', left: '4%', size: 14, rotate: 32, opacity: 0.55 },
  { id: 'c4', top: '74%', right: '5%', size: 16, rotate: -15, opacity: 0.6 },
  { id: 'c5', top: '42%', left: '9%', size: 12, rotate: 45, opacity: 0.45 },
  { id: 'c6', top: '48%', right: '9%', size: 13, rotate: -38, opacity: 0.48 },
];

/* -------------------------------------------------------------------------- */
/* Sub-component: ClientMedallion                                             */
/* -------------------------------------------------------------------------- */

interface ClientMedallionProps {
  client: ClientItem;
  index: number;
  isHovered: boolean;
  hasAnyHover: boolean;
  failed: boolean;
  onImageError: (id: string) => void;
  onHoverChange: (id: string | null) => void;
  staticMode?: boolean;
}

function ClientMedallion({
  client,
  index,
  isHovered,
  hasAnyHover,
  failed,
  onImageError,
  onHoverChange,
  staticMode = false,
}: ClientMedallionProps) {
  const verticalOffset = staticMode
    ? 0
    : Math.round(Math.sin(index * 0.85) * WAVE_AMPLITUDE_PX);

  const isDimmed = hasAnyHover && !isHovered;

  return (
    <div
      className="relative flex flex-col items-center shrink-0"
      style={{
        transform: `translateY(${verticalOffset}px)`,
      }}
    >
      <button
        type="button"
        onMouseEnter={() => onHoverChange(client.id)}
        onMouseLeave={() => onHoverChange(null)}
        onFocus={() => onHoverChange(client.id)}
        onBlur={() => onHoverChange(null)}
        aria-label={client.name}
        className="group relative w-[78px] h-[78px] sm:w-[84px] sm:h-[84px] md:w-[104px] md:h-[104px] rounded-full flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111315]/60 transition-all duration-300 ease-out"
        style={{
          background: 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: isHovered
            ? '1px solid rgba(255, 255, 255, 0.98)'
            : '1px solid rgba(255, 255, 255, 0.88)',
          boxShadow: isHovered
            ? '0 24px 48px -12px rgba(17, 19, 21, 0.24), inset 0 1px 1px rgba(255, 255, 255, 0.95)'
            : '0 18px 40px -14px rgba(17, 19, 21, 0.14), 0 0 0 1px rgba(17, 19, 21, 0.08)',
          transform: isHovered
            ? 'translateY(-10px) scale(1.12)'
            : 'translateY(0) scale(1)',
          opacity: isDimmed ? 0.4 : 1,
        }}
      >
        {/* Top-left specular sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/70 via-transparent to-transparent opacity-80"
        />

        {failed ? (
          <span
            className="relative z-10 font-semibold tracking-tight text-sm md:text-base transition-colors duration-300"
            style={{ color: isHovered ? '#111315' : '#4B5563' }}
          >
            {client.initials}
          </span>
        ) : (
          <div className="relative w-full h-full">
            <Image
              src={client.logoSrc}
              alt={client.name}
              fill
              sizes="(max-width: 768px) 84px, 112px"
              onError={() => onImageError(client.id)}
              className="object-contain p-3.5 md:p-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                filter: isHovered
                  ? 'grayscale(0%) contrast(1.02) opacity(1)'
                  : 'grayscale(100%) contrast(1.12) opacity(0.72)',
              }}
            />
          </div>
        )}
      </button>

      {/* Dark-charcoal tooltip pill */}
      <div
        role="tooltip"
        className={`pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 z-30 px-3 py-1 rounded-full bg-[#111315] text-white text-[11px] font-medium whitespace-nowrap shadow-lg transition-all duration-200 ${
          isHovered
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-1.5'
        }`}
      >
        {client.name}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Section: ClientsSection                                               */
/* -------------------------------------------------------------------------- */

export interface ClientsSectionProps {
  sectionNumber?: string;
  showClosingCta?: boolean;
  onCtaClick?: () => void;
}

export default function ClientsSection({
  sectionNumber = DEFAULT_SECTION_NUMBER,
  showClosingCta = false,
  onCtaClick,
}: ClientsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [isTrackPaused, setIsTrackPaused] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const ribbonY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const cubesY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  const handleImageError = (id: string) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const useStaticGrid = mounted && Boolean(prefersReducedMotion);
  const marqueeClients = [...CLIENTS, ...CLIENTS];

  return (
    <section
      id="clients"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-x-clip select-none"
      style={{
        background:
          'radial-gradient(ellipse 75% 55% at 50% 0%, #F5F3F4 0%, #E2E4E9 55%, #CFD3DA 100%)',
      }}
    >
      {/* Perspective Horizon Grid anchored near lower floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255,0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255,0.65) 1px, transparent 1px)',
          backgroundSize: '56px 36px',
          transform: 'perspective(520px) rotateX(58deg)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, black 0%, transparent 92%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 92%)',
        }}
      />

      {/* Sweeping Translucent Frosted-Silver S-Curve Ribbon */}
      <motion.div
        aria-hidden="true"
        style={{ y: prefersReducedMotion ? 0 : ribbonY }}
        className="pointer-events-none absolute inset-x-0 top-[34%] flex justify-center overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          className="w-[1440px] max-w-none h-[180px] md:h-[220px] opacity-65"
        >
          <path
            d="M-80 155 C 260 20, 560 220, 920 95 C 1180 5, 1340 130, 1520 70"
            stroke="url(#clientsRibbonGrad)"
            strokeWidth="44"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="clientsRibbonGrad"
              x1="0"
              y1="0"
              x2="1440"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="70%" stopColor="#E2E4E9" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Angled Matte Architectural Wedges (Lower Corners) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-10 w-44 h-28 md:w-64 md:h-36 rotate-[-14deg] rounded-xl opacity-80"
        style={{
          background: 'linear-gradient(135deg, #2A2E35 0%, #4B515C 100%)',
          boxShadow: '0 20px 40px rgba(17, 19, 21, 0.22)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 w-44 h-28 md:w-64 md:h-36 rotate-[14deg] rounded-xl opacity-75"
        style={{
          background: 'linear-gradient(135deg, #8C929C 0%, #2A2E35 100%)',
          boxShadow: '0 20px 40px rgba(17, 19, 21, 0.2)',
        }}
      />

      {/* Deterministic Floating 3D Cubes */}
      <motion.div
        aria-hidden="true"
        style={{ y: prefersReducedMotion ? 0 : cubesY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {FLOATING_CUBES.map((cube) => (
          <div
            key={cube.id}
            className="hidden sm:block absolute rounded-[4px] bg-[#2A2E35] border border-white/20 shadow-md"
            style={{
              top: cube.top,
              left: cube.left,
              right: cube.right,
              width: cube.size,
              height: cube.size,
              opacity: cube.opacity,
              transform: `rotate(${cube.rotate}deg)`,
            }}
          />
        ))}
      </motion.div>

      {/* Header Stack */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white/90 shadow-sm text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111315]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#111315]" aria-hidden="true" />
          <span>{sectionNumber} TRUSTED COLLABORATIONS</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: ARCHITECTURAL_EASE }}
          className="mt-5 text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[1.05]"
        >
          <span className="font-bold text-[#111315]">Our </span>
          <span className="font-light text-[#525866]">Clients</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.16, ease: ARCHITECTURAL_EASE }}
          className="mt-4 max-w-[580px] mx-auto text-sm sm:text-base text-[#555B66] leading-relaxed"
        >
          We&apos;re proud to collaborate with industry-leading organizations that
          trust us to deliver innovation and results.
        </motion.p>
      </div>

      {/* Wavy Logo Marquee / Reduced-Motion Grid */}
      <div className="relative z-10 mt-14 md:mt-16">
        {useStaticGrid ? (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {CLIENTS.map((client, idx) => (
              <ClientMedallion
                key={client.id}
                client={client}
                index={idx}
                isHovered={hoveredId === client.id}
                hasAnyHover={hoveredId !== null}
                failed={Boolean(failedIds[client.id])}
                onImageError={handleImageError}
                onHoverChange={setHoveredId}
                staticMode
              />
            ))}
          </div>
        ) : (
          <div
            className="relative w-full overflow-hidden py-10"
            onMouseEnter={() => setIsTrackPaused(true)}
            onMouseLeave={() => {
              setIsTrackPaused(false);
              setHoveredId(null);
            }}
          >
            {/* Dual-Tone Dashed Sine-Wave Baseline */}
            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, ease: ARCHITECTURAL_EASE }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
            >
              <svg
                viewBox="0 0 1440 60"
                preserveAspectRatio="none"
                className="w-full h-[52px]"
                fill="none"
              >
                <path
                  d="M0 30 Q 90 10, 180 30 T 360 30 T 540 30 T 720 30 T 900 30 T 1080 30 T 1260 30 T 1440 30"
                  stroke="#9CA3AF"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  strokeDasharray="18 22"
                  className="clients-wave-flow"
                />
                <path
                  d="M0 30 Q 90 10, 180 30 T 360 30 T 540 30 T 720 30 T 900 30 T 1080 30 T 1260 30 T 1440 30"
                  stroke="#1F2329"
                  strokeOpacity="0.7"
                  strokeWidth="2"
                  strokeDasharray="18 22"
                  strokeDashoffset="20"
                  className="clients-wave-flow"
                />
              </svg>
            </motion.div>

            {/* Infinite Marquee Track */}
            <div
              className="flex w-max items-center gap-6 sm:gap-8 md:gap-10 px-4 clients-marquee-track"
              style={{
                animationDuration: `${MARQUEE_DURATION_SECONDS}s`,
                animationPlayState:
                  isTrackPaused || hoveredId !== null ? 'paused' : 'running',
              }}
            >
              {marqueeClients.map((client, idx) => (
                <ClientMedallion
                  key={`${client.id}-${idx}`}
                  client={client}
                  index={idx}
                  isHovered={hoveredId === client.id}
                  hasAnyHover={hoveredId !== null}
                  failed={Boolean(failedIds[client.id])}
                  onImageError={handleImageError}
                  onHoverChange={setHoveredId}
                />
              ))}
            </div>

            {/* Side Edge Fade Masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 md:w-40 bg-gradient-to-r from-[#DFE2E7] to-transparent z-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 md:w-40 bg-gradient-to-l from-[#DFE2E7] to-transparent z-20"
            />
          </div>
        )}
      </div>

      {/* Optional Closing CTA */}
      {showClosingCta && (
        <div className="relative z-10 mt-12 flex justify-center px-4">
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#111315] hover:bg-[#1F2329] text-white text-sm font-medium shadow-lg transition-colors cursor-pointer"
          >
            <span>Get In Touch</span>
            <span
              aria-hidden="true"
              className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-xs"
            >
              →
            </span>
          </button>
        </div>
      )}

      {/* Bottom Hairline Silver Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#9CA3AF]/50 to-transparent"
      />
    </section>
  );
}
