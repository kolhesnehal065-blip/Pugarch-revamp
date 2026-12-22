'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ABOUT_COPY, FOUNDATION_COPY, HERO_COPY } from './content';
import { PROJECT_PANELS } from './design';
import { BODY_FONT, DISPLAY_FONT, type Actions } from './Overlays';
import {
  INDUSTRIES,
  type IndustryKey,
  getPortalsForIndustry,
} from '../../data/pugarchData';

/** Simplified layout for phones, tablets, reduced motion and browsers without WebGL. */
export function StackedSections({ onWork, onAbout, onOpenSandbox }: Actions) {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryKey>('government');
  const reduced = useReducedMotion();
  const reveal = reduced
    ? {}
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 } };
  const section = 'relative overflow-hidden px-5 py-16 sm:px-10 sm:py-24';
  const button = 'rounded-full bg-black px-6 py-3.5 text-sm font-semibold text-white cursor-pointer';
  const display = { fontFamily: DISPLAY_FONT, fontStretch: '115%' };

  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedIndustry) ?? INDUSTRIES[0];
  const portals = getPortalsForIndustry(selectedIndustry);

  return (
    <div
      className="text-[#08080a]"
      style={{ fontFamily: BODY_FONT, background: 'linear-gradient(180deg,#d3d4dc,#eeeef2 45%,#d9dae1)' }}
    >
      <section className={`${section} text-center`}>
        <motion.div {...reveal} className="mx-auto max-w-xl space-y-5">
          <p className="inline-block rounded-full border border-neutral-500 px-4 py-1.5 text-sm">
            ✦ {HERO_COPY.eyebrow.join(' • ')}
          </p>
          <h1 className="font-bold leading-[1.05]" style={{ ...display, fontSize: 'clamp(2.1rem,9vw,4rem)' }}>
            {HERO_COPY.headline[0]} {HERO_COPY.headline[1]}{' '}
            <span className="text-[#55565d]">{HERO_COPY.headline[2]}</span>
          </h1>
          <p>{HERO_COPY.description.join(' ')}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button type="button" className={button} onClick={onWork}>Explore Our Work →</button>
            <button type="button" className="px-4 text-sm font-semibold cursor-pointer" onClick={onAbout}>About Us ▶</button>
          </div>
        </motion.div>
      </section>

      <section id="home-about" className={`${section} scroll-mt-20`}>
        <motion.div {...reveal} className="mx-auto max-w-2xl space-y-6">
          <p className="inline-block rounded-full border border-neutral-400 px-4 py-1 text-sm font-semibold">
            {ABOUT_COPY.eyebrow}
          </p>
          <h2 className="text-4xl sm:text-6xl font-semibold leading-[1.05]" style={{ fontFamily: DISPLAY_FONT }}>
            {ABOUT_COPY.headline[0]} {ABOUT_COPY.headline[1]}{' '}
            <span className="text-[#5c5e68]">{ABOUT_COPY.headline[2]}</span>
          </h2>
          <p>{ABOUT_COPY.description.join(' ')}</p>
          <ul className="grid grid-cols-3 divide-x divide-neutral-400 text-center">
            {ABOUT_COPY.certifications.map(([code, label]) => (
              <li key={code} className="px-2">
                <strong className="block text-xs sm:text-base">{code}</strong>
                <span className="text-[11px] sm:text-sm">{label}</span>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2">
            {PROJECT_PANELS.map((p) => (
              <li key={p.id} className="rounded-lg border border-white bg-[#2a2c33] px-3 py-2 text-xs text-white shadow-lg">
                {p.lines.join(' ')}
              </li>
            ))}
          </ul>
          <button type="button" className={button} onClick={onWork}>Explore Our Work →</button>
        </motion.div>
      </section>

      <section className={`${section} text-center`}>
        <motion.div {...reveal} className="mx-auto max-w-2xl space-y-5">
          <p className="inline-block rounded-full border border-neutral-700 px-4 py-1 text-sm">● {FOUNDATION_COPY.eyebrow}</p>
          <h2 className="font-bold text-3xl sm:text-5xl" style={display}>{FOUNDATION_COPY.headline}</h2>
          <p>{FOUNDATION_COPY.description.join(' ')}</p>
        </motion.div>
        <div className="mx-auto mt-10 flex max-w-md flex-col gap-5 text-left">
          {FOUNDATION_COPY.panels.map((panel, i) => (
            <motion.article
              key={panel.title}
              {...reveal}
              className="rounded-2xl border-2 border-white bg-white/45 p-6 shadow-xl backdrop-blur"
              style={{ marginLeft: i === 1 ? 24 : 0, marginRight: i === 1 ? 0 : 24 }}
            >
              <h3 className="text-xl font-bold">{panel.title}</h3>
              <p className="mt-2 text-sm">{panel.lines.join(' ')}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="home-work" className={`${section} scroll-mt-20`}>
        <motion.div {...reveal} className="mx-auto max-w-2xl text-center space-y-4">
          <p className="inline-block rounded-full border border-neutral-600 px-4 py-1 text-sm">
            ✦ Industries • Deployed Portals
          </p>
          <h2 className="font-bold text-3xl sm:text-5xl" style={display}>
            Our <span className="text-[#55565d]">Work.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#17181c]">{activeIndustry.capability}</p>
        </motion.div>

        <div className="mx-auto mt-8 flex max-w-2xl gap-2 overflow-x-auto no-scrollbar pb-2" role="tablist">
          {INDUSTRIES.map((industry) => {
            const active = industry.id === selectedIndustry;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIndustry(industry.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                  active
                    ? 'bg-black text-white'
                    : 'border border-neutral-500 bg-white/45 text-[#17181c]'
                }`}
              >
                {industry.name}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-6 flex max-w-2xl flex-col gap-5">
          {portals.map((portal) => (
            <motion.article
              key={`${selectedIndustry}-${portal.id}`}
              {...reveal}
              className="rounded-2xl border-2 border-white bg-white/50 p-5 shadow-xl backdrop-blur space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[12px] font-medium tracking-wide text-[#55565d]">
                    {portal.domain}
                  </div>
                  <h3 className="text-lg font-bold">{portal.name}</h3>
                </div>
                <span className="rounded-full bg-black px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wide text-white">
                  {portal.status === 'platform' ? 'Platform' : 'Live'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-black px-4 py-2 text-xs font-semibold text-white"
                >
                  Visit Portal →
                </a>
                {portal.protoKey && onOpenSandbox && (
                  <button
                    type="button"
                    onClick={() => onOpenSandbox(portal.protoKey!)}
                    className="text-xs font-semibold text-[#08080a] cursor-pointer"
                  >
                    Sandbox ▶
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
