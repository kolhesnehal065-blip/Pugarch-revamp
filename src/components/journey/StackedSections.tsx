'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ABOUT_COPY, FOUNDATION_COPY, HERO_COPY } from './content';
import { PROJECT_PANELS } from './design';
import { BODY_FONT, DISPLAY_FONT, type Actions } from './Overlays';

/** Simplified layout for phones, tablets, reduced motion and browsers without WebGL. */
export function StackedSections({ onWork, onAbout }: Actions) {
  const reduced = useReducedMotion();
  const reveal = reduced
    ? {}
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 } };
  const section = 'relative overflow-hidden px-5 py-16 sm:px-10 sm:py-24';
  const button = 'rounded-full bg-black px-6 py-3.5 text-sm font-semibold text-white cursor-pointer';
  const display = { fontFamily: DISPLAY_FONT, fontStretch: '115%' };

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
    </div>
  );
}
