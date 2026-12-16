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
  accentBar: string;
  accentText: string;
  iconBg: string;
  glowRgb: string;
  hoverShadow: string;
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
    accentBar: 'bg-[#2563EB]',
    accentText: 'text-[#2563EB]',
    iconBg: 'bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20',
    glowRgb: '37, 99, 235',
    hoverShadow: 'hover:shadow-[0_22px_44px_-14px_rgba(37,99,235,0.2)]',
    icon: 'mission',
  },
  {
    index: '02',
    label: 'DIRECTION',
    title: 'Vision',
    description:
      'Our vision is to be a world leader in technology solution provider to influence growth and development of the people. We envision a future where technology seamlessly integrates with human needs to create unprecedented opportunities for growth.',
    tag: 'Human-Centric Future',
    accentBar: 'bg-[#E11D48]',
    accentText: 'text-[#E11D48]',
    iconBg: 'bg-[#E11D48]/10 text-[#E11D48] border-[#E11D48]/20',
    glowRgb: '225, 29, 72',
    hoverShadow: 'hover:shadow-[0_22px_44px_-14px_rgba(225,29,72,0.2)]',
    icon: 'vision',
  },
  {
    index: '03',
    label: 'PRINCIPLES',
    title: 'Values',
    description:
      'At the heart of everything we do is a commitment to purposeful innovation, human-centric design, and meaningful impact. We believe in solving real problems through collaboration, empathy, and forward-thinking approach.',
    tag: 'Purposeful Innovation',
    accentBar: 'bg-[#0F172A]',
    accentText: 'text-[#0F172A]',
    iconBg: 'bg-slate-900/5 text-[#0F172A] border-slate-900/15',
    glowRgb: '93, 41, 125',
    hoverShadow: 'hover:shadow-[0_22px_44px_-14px_rgba(15,23,42,0.18)]',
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
      className={`group relative bg-white border rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_6px_24px_-10px_rgba(15,23,42,0.08)] transition-[transform,border-color,box-shadow] duration-200 ease-out will-change-transform cursor-pointer ${
        isActive ? 'border-slate-300 ring-1 ring-slate-900/5' : 'border-slate-200 hover:border-slate-300'
      } ${pillar.hoverShadow}`}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Subtle Architectural Dot Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(15,23,42,0.045)_1px,transparent_1px)] [background-size:16px_16px]"
        aria-hidden="true"
      />

      {/* Parallax Watermark Index */}
      <span
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-3 -bottom-6 font-display font-black text-[84px] sm:text-[110px] leading-none text-slate-900/[0.03] transition-transform duration-300 ease-out"
      >
        {pillar.index}
      </span>

      {/* Animated Top Accent Line */}
      <div data-mvv-bar className={`relative z-10 h-[3px] w-full ${pillar.accentBar}`} />

      <div className="relative z-10 p-5 sm:p-7 flex-1 flex flex-col justify-between space-y-5 sm:space-y-6">
        <div>
          {/* Card Top Meta Row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-mono font-semibold text-[#475569] tabular-nums">
                {pillar.index}
              </span>
              <span className="text-slate-300">/</span>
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
            className="font-extrabold text-2xl text-[#0F172A] tracking-tight mt-5"
          >
            {pillar.title}
          </h3>

          {/* Body */}
          <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed mt-3">
            {pillar.description}
          </p>
        </div>

        {/* Footer Tag */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] font-mono font-medium text-[#475569]">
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
      className="pt-10 sm:pt-14 border-t border-slate-200/80 overflow-x-hidden [perspective:1000px]"
    >
      {/* Section Header */}
      <div
        data-mvv-header
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
      >
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]" aria-hidden="true" />
            <span>Core Foundation</span>
          </div>
          <h2
            style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
            className="font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-[-0.02em] mt-2"
          >
            Mission, Vision &amp; Values
          </h2>
        </div>
        <p className="text-sm text-[#475569] max-w-md leading-relaxed">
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
