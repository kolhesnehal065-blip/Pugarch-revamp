'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Atom, Compass, Lightbulb } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PillarItem {
  index: string;
  label: string;
  title: string;
  description: string;
  tag: string;
  cardSurface: string;
  borderClass: string;
  dividerClass: string;
  titleColor: string;
  bodyColor: string;
  metaColor: string;
  ringColor: string;
  accentBar: string;
  accentText: string;
  iconBg: string;
  glowRgb: string;
  hoverShadow: string;
  watermarkColor: string;
  icon: 'mission' | 'vision' | 'values';
}

const PILLARS: PillarItem[] = [
  {
    index: '01',
    label: 'PURPOSE',
    title: 'Mission',
    description:
      'Our mission is to make life of the people around us better and safer through technology and innovation. We strive to create solutions that not only solve problems but also enhance the quality of life for our community and beyond.',
    tag: 'Community & Safety First',
    cardSurface: 'bg-[#FFFFFF]',
    borderClass: 'border-[#E9E6E8] hover:border-[#D6CFD2]',
    dividerClass: 'border-[#E9E6E8]',
    titleColor: 'text-[#111315]',
    bodyColor: 'text-[#3F434D]',
    metaColor: 'text-[#8C7A6B]',
    ringColor: 'text-[#D6CFD2]/25',
    accentBar: 'bg-[#A61E2A]',
    accentText: 'text-[#A61E2A]',
    iconBg: 'bg-[#F9F8F9] text-[#A61E2A] border-[#E9E6E8]',
    glowRgb: '100, 27, 52',
    hoverShadow: 'hover:shadow-[0_24px_48px_-16px_rgba(100, 27, 52,0.16)]',
    watermarkColor: 'text-[#A61E2A]/[0.04]',
    icon: 'mission',
  },
  {
    index: '02',
    label: 'DIRECTION',
    title: 'Vision',
    description:
      'Our vision is to be a world leader in technology solution provider to influence growth and development of the people. We envision a future where technology seamlessly integrates with human needs to create unprecedented opportunities for growth.',
    tag: 'Human-Centric Future',
    cardSurface: 'bg-gradient-to-br from-[#6A4756] via-[#A61E2A] to-[#3B0D1D]',
    borderClass: 'border-[#7A2744] hover:border-[#D6CFD2]/60',
    dividerClass: 'border-white/15',
    titleColor: 'text-[#FFFFFF]',
    bodyColor: 'text-[#F9F8F9]/85',
    metaColor: 'text-[#E6D3B3]',
    ringColor: 'text-[#E6D3B3]/20',
    accentBar: 'bg-[#E6D3B3]',
    accentText: 'text-[#E6D3B3]',
    iconBg: 'bg-white/10 text-[#E6D3B3] border-white/15',
    glowRgb: '230, 211, 179',
    hoverShadow: 'hover:shadow-[0_26px_54px_-16px_rgba(78, 20, 40,0.45)]',
    watermarkColor: 'text-[#E6D3B3]/[0.07]',
    icon: 'vision',
  },
  {
    index: '03',
    label: 'PRINCIPLES',
    title: 'Values',
    description:
      'At the heart of everything we do is a commitment to purposeful innovation, human-centric design, and meaningful impact. We believe in solving real problems through collaboration, empathy, and forward-thinking approach.',
    tag: 'Purposeful Innovation',
    cardSurface: 'bg-gradient-to-br from-[#F9F8F9] via-[#F4ECE1] to-[#ECE0D0]',
    borderClass: 'border-[#E2D4C3] hover:border-[#D6CFD2]',
    dividerClass: 'border-[#DFD1C0]',
    titleColor: 'text-[#111315]',
    bodyColor: 'text-[#3F434D]',
    metaColor: 'text-[#7C5C3E]',
    ringColor: 'text-[#A61E2A]/12',
    accentBar: 'bg-[#D6CFD2]',
    accentText: 'text-[#7C5C3E]',
    iconBg: 'bg-[#FFFFFF]/90 text-[#A61E2A] border-[#E2D4C3]',
    glowRgb: '196, 155, 118',
    hoverShadow: 'hover:shadow-[0_24px_48px_-16px_rgba(196, 155, 118,0.28)]',
    watermarkColor: 'text-[#7C5C3E]/[0.06]',
    icon: 'values',
  },
];

function PillarIcon({ type, reducedMotion }: { type: PillarItem['icon']; reducedMotion: boolean }) {
  if (type === 'mission') {
    return (
      <Atom
        className={`w-5 h-5 ${reducedMotion ? '' : 'animate-[spin_14s_linear_infinite]'}`}
        aria-hidden="true"
      />
    );
  }
  if (type === 'vision') {
    return (
      <Lightbulb
        className={`w-5 h-5 ${reducedMotion ? '' : 'animate-pulse'}`}
        aria-hidden="true"
      />
    );
  }
  return (
    <Compass
      className={`w-5 h-5 transition-transform duration-700 ease-out group-hover:rotate-45`}
      aria-hidden="true"
    />
  );
}

function PillarCard({
  pillar,
  reducedMotion,
  isActive,
  onActivate,
}: {
  pillar: PillarItem;
  reducedMotion: boolean;
  isActive: boolean;
  onActivate: () => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLSpanElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    card.style.transform = `perspective(950px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`;

    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.background = `radial-gradient(320px circle at ${x}px ${y}px, rgba(${pillar.glowRgb}, 0.11), transparent 65%)`;
    }

    if (watermarkRef.current) {
      watermarkRef.current.style.transform = `translate(${(-px * 12).toFixed(1)}px, ${(-py * 10).toFixed(1)}px)`;
    }
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform = '';
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
    if (watermarkRef.current) {
      watermarkRef.current.style.transform = '';
    }
  };

  return (
    <article
      ref={cardRef}
      data-mvv-card
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onActivate}
      className={`group relative ${pillar.cardSurface} border ${pillar.borderClass} rounded-3xl overflow-hidden flex flex-col justify-between shadow-[0_14px_38px_-14px_rgba(26, 17, 21,0.10)] transition-[transform,border-color,box-shadow] duration-200 ease-out will-change-transform cursor-pointer ${
        isActive ? 'ring-1 ring-[#A61E2A]/20' : ''
      } ${pillar.hoverShadow}`}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Subtle Editorial Concentric Ring Motif */}
      <svg
        viewBox="0 0 140 140"
        className={`pointer-events-none absolute -right-8 -top-8 w-40 h-40 ${pillar.ringColor}`}
        fill="none"
        aria-hidden="true"
      >
        <circle cx="70" cy="70" r="52" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="70" cy="70" r="34" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
      </svg>

      {/* Parallax Watermark Index */}
      <span
        ref={watermarkRef}
        aria-hidden="true"
        className={`pointer-events-none select-none absolute -right-3 -bottom-6 font-display font-black text-[84px] sm:text-[110px] leading-none ${pillar.watermarkColor} transition-transform duration-300 ease-out`}
      >
        {pillar.index}
      </span>

      {/* Animated Top Accent Line */}
      <div data-mvv-bar className={`relative z-10 h-[3px] w-full ${pillar.accentBar}`} />

      <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5 sm:space-y-6">
        <div>
          {/* Card Top Meta Row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className={`text-xs font-mono font-semibold tabular-nums ${pillar.metaColor}`}>
                {pillar.index}
              </span>
              <span className={pillar.metaColor}>/</span>
              <span
                className={`text-[10.5px] font-mono font-semibold tracking-wider uppercase ${pillar.accentText}`}
              >
                {pillar.label}
              </span>
            </div>

            <div
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${pillar.iconBg}`}
            >
              <PillarIcon type={pillar.icon} reducedMotion={reducedMotion} />
            </div>
          </div>

          {/* Title */}
          <h3
            style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
            className={`font-extrabold text-2xl sm:text-[26px] tracking-tight mt-5 ${pillar.titleColor}`}
          >
            {pillar.title}
          </h3>

          {/* Body */}
          <p className={`text-sm sm:text-[15px] leading-relaxed mt-3 ${pillar.bodyColor}`}>
            {pillar.description}
          </p>
        </div>

        {/* Footer Tag */}
        <div className={`pt-4 border-t ${pillar.dividerClass} flex items-center justify-between`}>
          <span className={`text-[11px] font-mono font-medium ${pillar.metaColor}`}>
            {pillar.tag}
          </span>
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {!reducedMotion && (
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-50 ${pillar.accentBar}`}
              />
            )}
            <span className={`relative inline-flex rounded-full h-2 w-2 ${pillar.accentBar}`} />
          </span>
        </div>
      </div>
    </article>
  );
}

export function MissionVisionValues() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeIndex, setActiveIndex] = useState<string>('01');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const grid = gridRef.current;
    if (!container || !grid) return;

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const header = container.querySelector('[data-mvv-header]');
    const slots = Array.from(grid.querySelectorAll<HTMLElement>('[data-mvv-slot]'));
    const bars = Array.from(grid.querySelectorAll<HTMLElement>('[data-mvv-bar]'));

    const ctx = gsap.context(() => {
      if (isReduced) {
        gsap.set([header, slots], {
          opacity: 1,
          x: 0,
          y: 0,
          z: 0,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
        });
        gsap.set(bars, { scaleX: 1 });
        return;
      }

      const [missionSlot, visionSlot, valuesSlot] = slots;

      // Smooth bidirectional 3D scroll-scrubbed choreography (scroll down & scroll up)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 92%',
          end: 'bottom 10%',
          scrub: 0.65,
        },
      });

      if (header) {
        tl.fromTo(
          header,
          { opacity: 0.2, y: 24, rotateX: 6, transformPerspective: 1000 },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.35, ease: 'power2.out' },
          0
        ).to(
          header,
          { opacity: 0.85, y: -10, duration: 0.35, ease: 'power1.inOut' },
          0.65
        );
      }

      if (missionSlot) {
        tl.fromTo(
          missionSlot,
          {
            opacity: 0.2,
            x: -36,
            y: 38,
            z: -120,
            rotateY: 16,
            rotateX: 8,
            scale: 0.93,
            transformPerspective: 1100,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            z: 0,
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.42,
            ease: 'power2.out',
          },
          0
        ).to(
          missionSlot,
          {
            y: -18,
            z: -60,
            rotateX: -7,
            rotateY: -5,
            scale: 0.97,
            duration: 0.38,
            ease: 'power1.inOut',
          },
          0.62
        );
      }

      if (visionSlot) {
        tl.fromTo(
          visionSlot,
          {
            opacity: 0.18,
            y: 48,
            z: -180,
            rotateX: 12,
            scale: 0.9,
            transformPerspective: 1100,
          },
          {
            opacity: 1,
            y: 0,
            z: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.44,
            ease: 'power2.out',
          },
          0.03
        ).to(
          visionSlot,
          {
            y: -24,
            z: -80,
            rotateX: -9,
            scale: 0.96,
            duration: 0.38,
            ease: 'power1.inOut',
          },
          0.62
        );
      }

      if (valuesSlot) {
        tl.fromTo(
          valuesSlot,
          {
            opacity: 0.2,
            x: 36,
            y: 38,
            z: -120,
            rotateY: -16,
            rotateX: 8,
            scale: 0.93,
            transformPerspective: 1100,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            z: 0,
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.42,
            ease: 'power2.out',
          },
          0.06
        ).to(
          valuesSlot,
          {
            y: -18,
            z: -60,
            rotateX: -7,
            rotateY: 5,
            scale: 0.97,
            duration: 0.38,
            ease: 'power1.inOut',
          },
          0.62
        );
      }

      if (bars.length > 0) {
        tl.fromTo(
          bars,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.32, stagger: 0.04, ease: 'power2.out' },
          0.14
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="pt-10 sm:pt-14 border-t border-[#E9E6E8] overflow-x-hidden [perspective:1000px]"
    >
      {/* Section Header */}
      <div
        data-mvv-header
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
      >
        <div>
          <div className="inline-flex items-center gap-2.5 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#3F434D]">
            <span className="w-6 h-[1.5px] bg-[#A61E2A]/75" aria-hidden="true" />
            <span>Core Foundation</span>
          </div>
          <h2
            style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
            className="font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#111315] tracking-[-0.03em] leading-[1.08] mt-2.5"
          >
            Mission, Vision &amp;{' '}
            <span className="font-script font-bold text-[#A61E2A] text-[1.18em] leading-[0.85] tracking-normal inline-block pr-1">
              Values.
            </span>
          </h2>
        </div>
        <p className="text-sm text-[#3F434D] max-w-md leading-relaxed">
          The engineering principles guiding every enterprise platform, public-sector deployment,
          and human-centric product we build.
        </p>
      </div>

      {/* 3-Column Architectural Card Grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 [perspective:1000px] [transform-style:preserve-3d]"
      >
        {PILLARS.map((pillar) => (
          <div key={pillar.index} data-mvv-slot className="[transform-style:preserve-3d] will-change-transform">
            <PillarCard
              pillar={pillar}
              reducedMotion={reducedMotion}
              isActive={activeIndex === pillar.index}
              onActivate={() => setActiveIndex(pillar.index)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
