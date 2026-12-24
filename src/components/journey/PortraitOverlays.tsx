'use client';

import { forwardRef, type ReactNode } from 'react';
import { ABOUT_COPY, FOUNDATION_COPY, HERO_COPY } from './content';
import { BODY_FONT, DISPLAY_FONT, WORK_SECTOR_ICONS, type Actions, type WorkCopyProps } from './Overlays';
import { INDUSTRIES, getPortalsForIndustry } from '../../data/pugarchData';

/** Text layers for the upright 3D journey. The scroll timeline fades and lifts each root. */
const Layer = forwardRef<HTMLDivElement, { children: ReactNode }>(function Layer({ children }, ref) {
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 text-[#08080a] [&_a]:pointer-events-auto [&_button]:pointer-events-auto" style={{ fontFamily: BODY_FONT }}>
      {children}
    </div>
  );
});

const primary =
  'inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_14px_28px_-10px_rgba(75,46,131,0.45)] cursor-pointer active:scale-[0.97]';
const eyebrow =
  'inline-block rounded-full border border-[#A574C8]/50 bg-white/70 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#502870]';
const display = { fontFamily: DISPLAY_FONT, fontStretch: '112%' };

export const PortraitHero = forwardRef<HTMLDivElement, Actions>(function PortraitHero({ onWork, onAbout }, ref) {
  return (
    <Layer ref={ref}>
      <div data-scene-text className="absolute inset-x-0 top-0 px-5 pt-[4svh] text-center">
        <p className={eyebrow}>✦ {HERO_COPY.eyebrow.join(' • ')}</p>
        <h1 className="mt-3 font-bold leading-[1.06] tracking-[-0.03em]" style={{ ...display, fontSize: 'clamp(2rem, min(9vw, 5.4svh), 4rem)' }}>
          {HERO_COPY.headline[0]}<br />{HERO_COPY.headline[1]}<br />
          <span className="text-[#B81020]">{HERO_COPY.headline[2]}</span>
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-[#23252c]">{HERO_COPY.description.join(' ')}</p>
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={onWork} className={primary}>Explore Our Work <span aria-hidden="true">→</span></button>
          <button type="button" onClick={onAbout} className="rounded-full border border-[#E0506A] bg-white/70 px-5 py-3 text-[13px] font-semibold text-[#502870] cursor-pointer">About Us ▶</button>
        </div>
      </div>
      <p aria-hidden="true" className="absolute inset-x-0 bottom-3 text-center text-[12px] font-medium text-[#502870] [@media(max-height:720px)]:hidden">↓ Scroll to explore</p>
    </Layer>
  );
});

export const PortraitAbout = forwardRef<HTMLDivElement, Actions>(function PortraitAbout({ onWork }, ref) {
  return (
    <Layer ref={ref}>
      <div data-scene-text className="absolute inset-x-0 top-0 px-5 pt-[2svh]">
        <p className={eyebrow}>{ABOUT_COPY.eyebrow}</p>
        <h2 className="mt-2 font-bold leading-[1.06] tracking-[-0.03em]" style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif', fontSize: 'clamp(1.7rem, min(8vw, 4.4svh), 3.2rem)' }}>
          {ABOUT_COPY.headline[0]} <span className="block text-[#B81020]">{ABOUT_COPY.headline[1]}</span>
        </h2>
        <p className="mt-2 max-w-xl text-[#23252c]" style={{ fontSize: 'clamp(11.5px, 1.65svh, 15px)', lineHeight: 1.45 }}>
          {ABOUT_COPY.description.join(' ')}
        </p>
        <ul className="mt-2.5 grid max-w-xl grid-cols-3 divide-x divide-[#A574C8]/40 text-center">
          {ABOUT_COPY.certifications.map(([code, label]) => (
            <li key={code} className="px-1">
              <strong className="block text-[12px]">{code}</strong>
              <span className="block text-[10px] leading-tight text-[#3d404a]">{label}</span>
            </li>
          ))}
        </ul>
        <button type="button" onClick={onWork} className={`${primary} mt-3 !py-2.5`}>Explore Our Work <span aria-hidden="true">→</span></button>
      </div>
    </Layer>
  );
});

export const PortraitFoundation = forwardRef<HTMLDivElement>(function PortraitFoundation(_, ref) {
  return (
    <Layer ref={ref}>
      <style>{`
        @keyframes pj-float-l { 0%,100% { transform: perspective(700px) rotateY(13deg) rotate(-1deg) translateY(0); } 50% { transform: perspective(700px) rotateY(9deg) rotate(0.4deg) translateY(-8px); } }
        @keyframes pj-float-r { 0%,100% { transform: perspective(700px) rotateY(-13deg) rotate(1deg) translateY(-6px); } 50% { transform: perspective(700px) rotateY(-9deg) rotate(-0.4deg) translateY(2px); } }
      `}</style>
      <div className="flex h-full flex-col justify-center px-5">
        <div className="text-center">
          <p className={eyebrow}>• {FOUNDATION_COPY.eyebrow}</p>
          <h2 className="mt-3 font-bold leading-[1.1] tracking-[-0.025em]" style={{ ...display, fontSize: 'clamp(1.6rem, min(7.4vw, 4.2svh), 3rem)' }}>
            {FOUNDATION_COPY.headline}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-[#23252c]">{FOUNDATION_COPY.description.join(' ')}</p>
        </div>
        <div className="mt-[3svh] flex flex-col gap-[2svh]">
          {FOUNDATION_COPY.panels.map((panel, i) => (
            <article
              key={panel.title}
              className={`w-[86%] max-w-md rounded-2xl border border-[#A574C8] bg-gradient-to-br from-white/85 via-[#ddd0ff]/55 to-white/80 p-4 shadow-[0_24px_42px_-18px_rgba(75,46,131,0.4)] backdrop-blur-md ${i === 1 ? 'self-end' : 'self-start'}`}
              style={{ animation: `${i === 1 ? 'pj-float-r' : 'pj-float-l'} ${7 + i}s ease-in-out ${-i * 2}s infinite` }}
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#502870] to-[#B81020] text-[11px] font-bold text-white">0{i + 1}</span>
                <h3 className="text-[17px] font-bold">{panel.title}</h3>
              </div>
              <p className="mt-1.5 text-[12.5px] leading-snug text-[#15161b]">{panel.lines.join(' ')}</p>
            </article>
          ))}
        </div>
      </div>
    </Layer>
  );
});

export const PortraitWork = forwardRef<HTMLDivElement, WorkCopyProps>(function PortraitWork(
  { selectedIndustry, onSelectIndustry, onWork, onOpenSandbox },
  ref,
) {
  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedIndustry) ?? INDUSTRIES[0];
  const portals = getPortalsForIndustry(selectedIndustry);
  return (
    <Layer ref={ref}>
      <div className="flex h-full flex-col justify-center px-4">
        <div className="text-center">
          <p className={eyebrow}>✦ Industries</p>
          <h2 className="mt-2 font-bold tracking-[-0.03em]" style={{ ...display, fontSize: 'clamp(1.6rem, min(7.4vw, 4.2svh), 3rem)' }}>
            Industries <span className="text-[#B81020]">We Serve</span>
          </h2>
          <p key={selectedIndustry} className="mx-auto mt-1 line-clamp-2 min-h-[2.8em] max-w-md text-[12.5px] leading-[1.4] text-slate-600">
            <span className="font-semibold text-slate-900">{activeIndustry.name}</span> · {activeIndustry.capability}
          </p>
        </div>
        <div role="tablist" aria-label="Industries we serve" className="mx-auto mt-[1.5svh] grid w-full max-w-xl grid-cols-3 gap-2">
          {INDUSTRIES.map((industry) => {
            const on = industry.id === selectedIndustry;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => onSelectIndustry(industry.id)}
                className={`flex min-h-[clamp(52px,8svh,80px)] flex-col items-center justify-center gap-1 rounded-2xl border px-1.5 text-center text-[11.5px] font-semibold leading-tight backdrop-blur-md transition-all cursor-pointer ${
                  on ? '-translate-y-0.5 border-[#502870] bg-[#502870] text-white shadow-[0_14px_26px_-12px_rgba(75,46,131,0.6)]' : 'border-white bg-white/75 text-slate-900'
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  {WORK_SECTOR_ICONS[industry.icon]}
                </svg>
                {industry.name}
              </button>
            );
          })}
        </div>
        <div key={selectedIndustry} className="no-scrollbar pointer-events-auto mx-auto mt-[2svh] flex w-full max-w-xl snap-x gap-2.5 overflow-x-auto pb-2">
          {portals.map((portal) => (
            <article key={portal.id} className={`shrink-0 snap-start rounded-2xl border border-white bg-white/85 p-3.5 shadow-[0_16px_32px_-20px_rgba(24,26,34,0.35)] ${portals.length > 1 ? 'w-[78%]' : 'w-full'}`}>
              <div className="truncate font-mono text-[10.5px] text-[#5b5e68]">{portal.domain}</div>
              <h3 className="truncate text-[15px] font-bold">{portal.name}</h3>
              <div className="mt-2 flex gap-2">
                <a href={portal.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center rounded-full bg-[#08080a] px-3.5 text-[11.5px] font-semibold text-white">Visit Portal ↗</a>
                {portal.protoKey && onOpenSandbox && (
                  <button type="button" onClick={() => onOpenSandbox(portal.protoKey!)} className="min-h-9 rounded-full border border-slate-400/50 bg-white px-3.5 text-[11.5px] font-semibold cursor-pointer">Sandbox ▶</button>
                )}
              </div>
            </article>
          ))}
        </div>
        <button type="button" onClick={onWork} className={`${primary} mx-auto mt-[1.5svh]`}>Explore All Work <span aria-hidden="true">→</span></button>
      </div>
    </Layer>
  );
});
