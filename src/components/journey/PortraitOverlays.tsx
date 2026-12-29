'use client';

import { forwardRef, useEffect, useRef, type ReactNode } from 'react';
import { Eye, Sparkles, Target } from 'lucide-react';
import gsap from 'gsap';
import { ABOUT_COPY, FOUNDATION_COPY, HERO_COPY } from './content';
import { BODY_FONT, DISPLAY_FONT, WORK_SECTOR_ICONS, type Actions, type WorkCopyProps } from './Overlays';
import { INDUSTRIES } from '../../data/pugarchData';

/** Text layers for the upright 3D journey. The scroll timeline fades and lifts each root. */
const Layer = forwardRef<HTMLDivElement, { children: ReactNode }>(function Layer({ children }, ref) {
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10 text-[#08080a] [&_a]:pointer-events-auto [&_button]:pointer-events-auto" style={{ fontFamily: BODY_FONT }}>
      {children}
    </div>
  );
});

const primary =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_14px_28px_-10px_rgba(75,46,131,0.45)] cursor-pointer active:scale-[0.97]';
const eyebrow =
  'inline-block max-w-full rounded-full border border-[#A574C8]/50 bg-white/75 px-3.5 py-1 text-[10.5px] sm:text-[11px] font-semibold uppercase leading-snug tracking-[0.08em] text-[#502870]';
const display = { fontFamily: DISPLAY_FONT, fontStretch: '112%' };

export const PortraitHero = forwardRef<HTMLDivElement, Actions>(function PortraitHero({ onWork, onAbout }, ref) {
  return (
    <Layer ref={ref}>
      <div data-scene-text className="absolute inset-x-0 top-0 px-4 sm:px-5 pt-[2.5svh] sm:pt-[4svh] text-center">
        <p className={eyebrow}>✦ {HERO_COPY.eyebrow.join(' • ')}</p>
        <h1 className="mt-2.5 sm:mt-3 font-bold leading-[1.06] tracking-[-0.03em]" style={{ ...display, fontSize: 'clamp(1.85rem, min(8.6vw, 5.2svh), 3.75rem)' }}>
          {HERO_COPY.headline[0]}<br />{HERO_COPY.headline[1]}<br />
          <span className="text-[#B81020]">{HERO_COPY.headline[2]}</span>
        </h1>
        <p className="mx-auto mt-2.5 sm:mt-3 max-w-sm sm:max-w-lg text-[13px] sm:text-[15px] leading-relaxed text-[#23252c]">{HERO_COPY.description.join(' ')}</p>
        <div className="mt-3.5 sm:mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <button type="button" onClick={onWork} className={primary}>Explore Our Work <span aria-hidden="true">→</span></button>
          <button type="button" onClick={onAbout} className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E0506A] bg-white/80 px-5 py-2.5 text-[13px] font-semibold text-[#502870] cursor-pointer active:scale-[0.97]">About Us ▶</button>
        </div>
      </div>
      <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] flex justify-center [@media(max-height:720px)]:hidden">
        <span className="rounded-full bg-white/75 px-3.5 py-1 text-[12px] font-medium text-[#502870] shadow-sm backdrop-blur-sm">↓ Scroll to explore</span>
      </p>
    </Layer>
  );
});

export const PortraitAbout = forwardRef<HTMLDivElement, Actions>(function PortraitAbout(_, ref) {
  return (
    <Layer ref={ref}>
      <div
        data-scene-text
        className="absolute inset-x-0 top-0 px-4 sm:px-6 pt-5 sm:pt-7 pb-6 sm:pb-8"
      >
        <p className={eyebrow}>{ABOUT_COPY.eyebrow}</p>
        <h2
          className="mt-2 font-bold leading-[1.06] tracking-[-0.03em]"
          style={{
            fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif',
            fontSize: 'clamp(1.55rem, min(7.2vw, 3.8svh), 2.9rem)',
          }}
        >
          {ABOUT_COPY.headline[0]}{' '}
          <span className="block text-[#B81020]">{ABOUT_COPY.headline[1]}</span>
        </h2>
        <div
          className="mt-2 max-w-xl space-y-1.5 text-[#23252c]"
          style={{
            fontSize: 'clamp(12.5px, 1.65svh, 15.5px)',
            lineHeight: 1.48,
          }}
        >
          {ABOUT_COPY.description.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-3.5 grid max-w-xl grid-cols-3 items-stretch gap-2 sm:gap-2.5">
          {ABOUT_COPY.certifications.map((cert) => {
            const [prefix, standard] = cert.code.split(' ');
            return (
              <li
                key={cert.code}
                className="flex flex-col items-center justify-start rounded-2xl border border-[#A574C8]/38 bg-white/95 px-1.5 pt-3.5 pb-2.5 sm:px-2.5 sm:pt-4 sm:pb-3 text-center shadow-[0_10px_22px_-16px_rgba(80,40,112,0.34)] backdrop-blur-sm"
              >
                <img
                  src={cert.image}
                  alt={cert.code}
                  className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 object-contain"
                />
                <strong className="mt-1.5 flex min-h-[2.3em] flex-col items-center justify-center text-[10px] sm:text-[11.5px] font-bold leading-[1.18] tracking-[-0.015em] text-[#08080a]">
                  <span className="whitespace-nowrap">{prefix}</span>
                  <span className="whitespace-nowrap">{standard}</span>
                </strong>
                <span className="mt-1 block text-[9px] sm:text-[10.5px] leading-[1.22] text-[#4a4d57]">
                  {cert.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </Layer>
  );
});

export const PortraitFoundation = forwardRef<HTMLDivElement>(function PortraitFoundation(_, ref) {
  const localRef = useRef<HTMLDivElement>(null);
  const MOBILE_CARDS = [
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

  // Mobile-only staggered landing effect using IntersectionObserver so it triggers
  // reliably inside the sticky 3D journey stage without waiting on ScrollTrigger offsets.
  useEffect(() => {
    const root = localRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      const heads = gsap.utils.toArray<HTMLElement>('[data-fnd-head]', root);
      const cards = gsap.utils.toArray<HTMLElement>('[data-fnd-card]', root);
      gsap.set([...heads, ...cards], { opacity: 0, y: 18 });
      gsap.set(cards, { scale: 0.96 });

      const play = () => {
        gsap.to(heads, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.58,
          stagger: 0.1,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          play();
          observer.disconnect();
        },
        { threshold: 0.12 },
      );
      observer.observe(root);

      return () => {
        observer.disconnect();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <Layer ref={ref}>
      <style>{`
        @media (min-width: 768px) {
          @keyframes pj-float-l { 0%,100% { transform: perspective(700px) rotateY(8deg) rotate(-0.8deg) translateY(0); } 50% { transform: perspective(700px) rotateY(5deg) rotate(0.3deg) translateY(-6px); } }
          @keyframes pj-float-r { 0%,100% { transform: perspective(700px) rotateY(-8deg) rotate(0.8deg) translateY(-4px); } 50% { transform: perspective(700px) rotateY(-5deg) rotate(-0.3deg) translateY(2px); } }
          .pj-card-0 { animation: pj-float-l 7s ease-in-out 0s infinite; }
          .pj-card-1 { animation: pj-float-r 8s ease-in-out -2s infinite; }
          .pj-card-2 { animation: pj-float-l 9s ease-in-out -4s infinite; }
        }
      `}</style>
      <div ref={localRef} className="relative overflow-hidden flex h-auto min-h-0 flex-col justify-start px-4 pt-9 pb-8 md:h-full md:justify-center md:overflow-visible md:px-6 md:py-[clamp(18px,3.5svh,40px)]">
        <div className="relative z-10 text-center">
          <p data-fnd-head className={eyebrow}>• {FOUNDATION_COPY.eyebrow}</p>
          <h2 data-fnd-head className="mt-2.5 sm:mt-3 font-bold leading-[1.08] tracking-[-0.025em]" style={{ ...display, fontSize: 'clamp(1.6rem, min(7.4vw, 4svh), 2.9rem)' }}>
            {FOUNDATION_COPY.headline}
          </h2>
          <p data-fnd-head className="mx-auto mt-2 max-w-[300px] text-balance text-[13.5px] leading-relaxed text-[#4A4656] md:max-w-md md:text-[14px] md:text-[#23252c]">
            <span className="md:hidden">Purpose-built software shaped by clarity, craft, and trust.</span>
            <span className="hidden md:inline">{FOUNDATION_COPY.description.join(' ')}</span>
          </p>
        </div>

        <div className="relative z-10 mx-auto mt-7 flex w-full max-w-full flex-col space-y-4 md:mt-[clamp(24px,4.5svh,46px)] md:max-w-2xl md:space-y-0 md:gap-[clamp(18px,3.2svh,30px)]">
          {FOUNDATION_COPY.panels.map((panel, i) => {
            const m = MOBILE_CARDS[i];
            const Icon = m.Icon;
            return (
              <article
                key={panel.title}
                data-fnd-card
                className={`pj-card-${i} relative overflow-hidden w-full max-w-full rotate-0 rounded-3xl border border-[#502870]/12 bg-gradient-to-br from-white/95 via-white/92 to-[#F5ECFB]/85 p-5 text-left shadow-[0_14px_34px_-18px_rgba(80,40,112,0.22),inset_0_1px_0_rgba(255,255,255,1)] will-change-[transform,opacity] md:w-[86%] md:max-w-md md:overflow-visible md:rounded-2xl md:border-[#A574C8]/80 md:bg-gradient-to-br md:from-white/92 md:via-[#ECE2FB]/65 md:to-white/86 md:shadow-[0_22px_40px_-18px_rgba(75,46,131,0.34)] md:backdrop-blur-md ${i === 1 ? 'md:self-end' : 'md:self-start'}`}
              >
                {/* Mobile-only refined top gradient hairline & ambient corner glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#502870]/60 via-[#B81020]/55 to-transparent md:hidden"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#A574C8]/14 blur-2xl md:hidden"
                />
                {/* Faint editorial watermark numeral (mobile only) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute bottom-1.5 right-4 font-bold text-[3.4rem] leading-none tracking-[-0.04em] text-[#502870] opacity-[0.055] md:hidden"
                >
                  0{i + 1}
                </span>

                {/* Mobile-only icon + mono label + title + concise single-line copy */}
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

                {/* Tablet/Desktop unchanged */}
                <div className="relative z-10 hidden items-center gap-3 md:flex">
                  <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#502870] to-[#B81020] text-[12px] font-bold text-white shadow-[0_8px_18px_-8px_rgba(80,40,112,0.5)]">0{i + 1}</span>
                  <h3 className="text-[18px] font-bold leading-tight text-[#111315]">{panel.title}</h3>
                </div>
                <p className="relative z-10 mt-2 hidden text-[13.5px] leading-relaxed text-[#23252c] md:block">{panel.lines.join(' ')}</p>
              </article>
            );
          })}
        </div>
      </div>
    </Layer>
  );
});

export const PortraitWork = forwardRef<HTMLDivElement, WorkCopyProps>(function PortraitWork(
  { selectedIndustry, onSelectIndustry, onWork },
  ref,
) {
  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedIndustry) ?? INDUSTRIES[0];
  return (
    <Layer ref={ref}>
      <div className="flex h-auto min-h-0 flex-col justify-start px-4 py-10 pb-8 md:h-full md:justify-center md:px-6 md:py-[clamp(18px,3.5svh,40px)]">
        <div className="text-center">
          <p className={eyebrow}>✦ Industries</p>
          <h2 className="mt-2.5 sm:mt-3 font-bold tracking-[-0.03em]" style={{ ...display, fontSize: 'clamp(1.7rem, min(7.6vw, 4.2svh), 2.9rem)' }}>
            Industries{' '}
            <span className="bg-gradient-to-r from-[#502870] via-[#8F1B45] to-[#B81020] bg-clip-text text-transparent">
              We Serve
            </span>
          </h2>
          <p key={selectedIndustry} className="mx-auto mt-3 md:mt-2.5 inline-flex max-w-md items-start md:items-center justify-center gap-2.5 md:gap-2 rounded-2xl md:rounded-full border border-white/95 bg-white/85 md:bg-white/80 px-4 py-3 md:px-3.5 md:py-1.5 text-sm md:text-[12.5px] leading-snug text-[#3F434D] shadow-[0_8px_20px_-14px_rgba(80,40,112,0.25)] backdrop-blur-sm">
            <span aria-hidden="true" className="mt-1.5 md:mt-0 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020]" />
            <span className="text-center md:text-left text-balance md:line-clamp-2">
              <span className="font-semibold text-[#111315]">{activeIndustry.name}</span> · {activeIndustry.capability}
            </span>
          </p>
        </div>
        <div role="tablist" aria-label="Industries we serve" className="mx-auto mt-6 md:mt-[clamp(20px,3.5svh,34px)] grid w-full max-w-md md:max-w-2xl grid-cols-2 sm:grid-cols-4 gap-3 md:gap-3.5 items-stretch">
          {INDUSTRIES.map((industry) => {
            const on = industry.id === selectedIndustry;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => onSelectIndustry(industry.id)}
                className={`relative overflow-hidden flex h-full min-h-[104px] md:min-h-[96px] flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-4 md:px-2 md:py-3 text-center text-sm md:text-[12.5px] font-semibold leading-tight break-words backdrop-blur-md transition-all duration-200 active:scale-[0.96] cursor-pointer ${
                  on
                    ? '-translate-y-0.5 border-[#A574C8]/85 bg-white/95 text-[#111315] shadow-[0_16px_30px_-14px_rgba(80,40,112,0.34)]'
                    : 'border-white/95 bg-white/85 text-[#23252c] ring-1 ring-[#A574C8]/18 shadow-[0_8px_20px_-14px_rgba(24,26,34,0.18)]'
                }`}
              >
                {on && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 inset-x-4 h-[2.5px] rounded-full bg-gradient-to-r from-[#502870] via-[#E0506A] to-[#B81020]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors ${
                    on
                      ? 'bg-gradient-to-br from-[#502870] via-[#7E1D4B] to-[#B81020] text-white shadow-[0_8px_18px_-8px_rgba(80,40,112,0.5)]'
                      : 'bg-gradient-to-br from-[#F7F2FC] to-[#ECE1F7] text-[#502870]'
                  }`}
                >
                  <svg width="19" height="19" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {WORK_SECTOR_ICONS[industry.icon]}
                  </svg>
                </span>
                <span className="text-balance">{industry.name}</span>
              </button>
            );
          })}
        </div>
        <button type="button" onClick={onWork} className={`${primary} mx-auto mt-6 md:mt-[clamp(22px,3.8svh,36px)] self-center px-6`}>Explore All Work <span aria-hidden="true">→</span></button>
      </div>
    </Layer>
  );
});
