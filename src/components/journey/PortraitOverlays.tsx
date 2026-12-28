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
                className="flex flex-col items-center justify-start rounded-2xl border border-[#A574C8]/38 bg-white/95 px-1.5 py-2.5 sm:px-2.5 sm:py-3 text-center shadow-[0_10px_22px_-16px_rgba(80,40,112,0.34)] backdrop-blur-sm"
              >
                <img
                  src={cert.image}
                  alt={cert.code}
                  className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 object-contain"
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
  return (
    <Layer ref={ref}>
      <style>{`
        @keyframes pj-float-l { 0%,100% { transform: perspective(700px) rotateY(8deg) rotate(-0.8deg) translateY(0); } 50% { transform: perspective(700px) rotateY(5deg) rotate(0.3deg) translateY(-6px); } }
        @keyframes pj-float-r { 0%,100% { transform: perspective(700px) rotateY(-8deg) rotate(0.8deg) translateY(-4px); } 50% { transform: perspective(700px) rotateY(-5deg) rotate(-0.3deg) translateY(2px); } }
      `}</style>
      <div className="flex h-full flex-col justify-start px-4 sm:px-5 pt-[clamp(16px,3.2svh,36px)] pb-[clamp(20px,4svh,44px)]">
        <div className="text-center">
          <p className={eyebrow}>• {FOUNDATION_COPY.eyebrow}</p>
          <h2 className="mt-2 sm:mt-3 font-bold leading-[1.08] tracking-[-0.025em]" style={{ ...display, fontSize: 'clamp(1.45rem, min(7vw, 3.8svh), 2.8rem)' }}>
            {FOUNDATION_COPY.headline}
          </h2>
          <p className="mx-auto mt-1.5 sm:mt-2 max-w-md text-[12px] sm:text-[13px] leading-snug text-[#23252c]">{FOUNDATION_COPY.description.join(' ')}</p>
        </div>
        <div className="mx-auto mt-[clamp(16px,3.2svh,34px)] flex w-full max-w-2xl flex-col gap-[clamp(12px,2.4svh,22px)]">
          {FOUNDATION_COPY.panels.map((panel, i) => (
            <article
              key={panel.title}
              className={`w-[92%] sm:w-[86%] max-w-md rounded-2xl border border-[#A574C8] bg-gradient-to-br from-white/88 via-[#ddd0ff]/55 to-white/82 px-3.5 py-3 sm:p-4 shadow-[0_20px_36px_-18px_rgba(75,46,131,0.36)] backdrop-blur-md ${i === 1 ? 'self-end' : 'self-start'}`}
              style={{ animation: `${i === 1 ? 'pj-float-r' : 'pj-float-l'} ${7 + i}s ease-in-out ${-i * 2}s infinite` }}
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span aria-hidden="true" className="grid h-7 w-7 sm:h-8 sm:w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#502870] to-[#B81020] text-[10.5px] sm:text-[11px] font-bold text-white">0{i + 1}</span>
                <h3 className="text-[15px] sm:text-[17px] font-bold leading-tight">{panel.title}</h3>
              </div>
              <p className="mt-1 sm:mt-1.5 text-[11.5px] sm:text-[12.5px] leading-snug text-[#15161b]">{panel.lines.join(' ')}</p>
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
      <div className="flex h-full flex-col justify-start px-4 sm:px-5 pt-[clamp(16px,3.2svh,36px)] pb-[clamp(24px,5svh,52px)]">
        <div className="text-center">
          <p className={eyebrow}>✦ Industries</p>
          <h2 className="mt-2 sm:mt-2.5 font-bold tracking-[-0.03em]" style={{ ...display, fontSize: 'clamp(1.6rem, min(7.4vw, 4.2svh), 2.9rem)' }}>
            Industries <span className="text-[#B81020]">We Serve</span>
          </h2>
          <p key={selectedIndustry} className="mx-auto mt-1.5 sm:mt-2 line-clamp-2 min-h-[2.6em] max-w-md text-[12px] sm:text-[13px] leading-[1.45] text-slate-600 transition-opacity duration-200">
            <span className="font-semibold text-slate-900">{activeIndustry.name}</span> · {activeIndustry.capability}
          </p>
        </div>
        <div role="tablist" aria-label="Industries we serve" className="mx-auto mt-[clamp(16px,3svh,28px)] grid w-full max-w-md md:max-w-2xl grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {INDUSTRIES.map((industry) => {
            const on = industry.id === selectedIndustry;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => onSelectIndustry(industry.id)}
                className={`flex min-h-[60px] sm:min-h-[clamp(68px,9svh,86px)] flex-col items-center justify-center gap-1 sm:gap-1.5 rounded-2xl border px-1.5 py-2 sm:px-2 sm:py-2.5 text-center text-[10.5px] sm:text-[11.5px] font-semibold leading-tight break-words transition-all duration-200 active:scale-[0.96] cursor-pointer ${
                  on
                    ? '-translate-y-0.5 border-[#502870] bg-[#502870] text-white shadow-[0_14px_26px_-12px_rgba(75,46,131,0.55)]'
                    : 'border-white/95 bg-white/92 text-slate-900 shadow-[0_8px_20px_-14px_rgba(24,26,34,0.22)] hover:bg-white'
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true" className="shrink-0 sm:h-5 sm:w-5">
                  {WORK_SECTOR_ICONS[industry.icon]}
                </svg>
                <span>{industry.name}</span>
              </button>
            );
          })}
        </div>
        <button type="button" onClick={onWork} className={`${primary} mx-auto mt-[clamp(18px,3.2svh,32px)] self-center`}>Explore All Work <span aria-hidden="true">→</span></button>
      </div>
    </Layer>
  );
});
