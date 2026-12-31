'use client';

import { forwardRef, type ReactNode } from 'react';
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
      <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,calc(env(safe-area-inset-bottom)+0.75rem))] flex justify-center [@media(max-height:720px)]:hidden">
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
  const MOBILE_COPY = [
    'Building innovative software that solves real-world problems and creates lasting value through scalable web & AI platforms, reliable engineering, and measurable business growth.',
    'To be a global leader in technology, recognized for innovation, quality, and trust—blending modern software craft, resilient architecture, and long-term partnerships.',
    'Innovation, Integrity, Collaboration, and Excellence—the core principles that guide every product we build and every partnership we keep.',
  ];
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
      <div className="relative overflow-hidden flex h-full min-h-0 flex-col justify-center px-4 py-4 md:h-full md:justify-center md:overflow-visible md:px-6 md:py-[clamp(18px,3.5svh,40px)]">
        <div className="relative z-10 text-center">
          <p className={eyebrow}>• {FOUNDATION_COPY.eyebrow}</p>
          <h2 className="mt-2.5 sm:mt-3 font-bold leading-[1.08] tracking-[-0.025em]" style={{ ...display, fontSize: 'clamp(1.6rem, min(7.4vw, 4svh), 2.9rem)' }}>
            {FOUNDATION_COPY.headline}
          </h2>
          <p className="mx-auto mt-2 max-w-[320px] text-balance text-sm leading-relaxed text-gray-600 md:max-w-md md:text-[14px] md:text-[#23252c]">{FOUNDATION_COPY.description.join(' ')}</p>
        </div>
        <div className="relative z-10 mx-auto mt-7 flex w-full max-w-full flex-col space-y-6 md:mt-[clamp(24px,4.5svh,46px)] md:max-w-2xl md:space-y-0 md:gap-[clamp(18px,3.2svh,30px)]">
          {FOUNDATION_COPY.panels.map((panel, i) => (
            <article
              key={panel.title}
              className={`pj-card-${i} relative overflow-hidden w-full max-w-full rotate-0 rounded-2xl border border-purple-100/80 border-l-4 border-l-[#8b1e4b] bg-white/95 p-5 text-left shadow-sm md:w-[86%] md:max-w-md md:overflow-visible md:border-[#A574C8]/80 md:border-l md:bg-gradient-to-br md:from-white/92 md:via-[#ECE2FB]/65 md:to-white/86 md:p-5 md:shadow-[0_22px_40px_-18px_rgba(75,46,131,0.34)] md:backdrop-blur-md ${i === 1 ? 'md:self-end' : 'md:self-start'}`}
            >
              {/* Consistent oversized watermark numeral (mobile only) */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-2 right-3.5 font-bold text-5xl leading-none text-[#502870] opacity-[0.06] md:hidden"
              >
                0{i + 1}
              </span>
              <div className="relative z-10 flex items-center gap-3">
                <span aria-hidden="true" className="grid h-8 w-8 sm:h-9 sm:w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#502870] to-[#B81020] text-[11px] sm:text-[12px] font-bold text-white shadow-[0_8px_18px_-8px_rgba(80,40,112,0.5)]">0{i + 1}</span>
                <h3 className="text-[16px] sm:text-[18px] font-bold leading-tight text-[#111315]">{panel.title}</h3>
              </div>

              {/* Mobile-only clean prose text (no divider line, no bullet points) */}
              <p className="relative z-10 mt-2.5 text-[13.5px] leading-relaxed text-gray-700 md:hidden">
                {MOBILE_COPY[i]}
              </p>

              {/* Tablet/Desktop unchanged */}
              <p className="relative z-10 mt-2 hidden text-[13.5px] leading-relaxed text-[#23252c] md:block">{panel.lines.join(' ')}</p>
            </article>
          ))}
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
      <div className="flex h-full min-h-0 flex-col justify-center px-4 py-4 md:h-full md:justify-center md:px-6 md:py-[clamp(18px,3.5svh,40px)]">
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
