'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';

interface AboutProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const STATS = [
  { value: '7+', label: 'Core Field Modules' },
  { value: '100%', label: 'Offline Ready' },
];

export function About({ scrollContainerRef }: AboutProps) {
  return (
    <section
      id="agency-about"
      className="relative w-full py-24 sm:py-32 overflow-hidden bg-[#0c1128]"
    >
      {/* Center-positioned absolute blurred purple circle */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/5 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Bold Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
              once: true,
              ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-100px' }),
            }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block mb-4 text-xs font-bold uppercase tracking-widest text-[#00f0ff]">
              On-Field Coordination
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tighter leading-[1.1] text-white">
              Built for sales, service &amp;{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                inspection teams.
              </span>
            </h2>
          </motion.div>

          {/* Right: Paragraph Descriptions + Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
              once: true,
              ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-100px' }),
            }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="space-y-6"
          >
            <p className="text-base sm:text-lg font-light leading-relaxed text-[#d1d5db]">
              Empowering distributed teams with attendance with face recognition,
              route planning &amp; mapping, and tour &amp; marketing activity logging.
            </p>
            <p className="text-sm sm:text-base font-light leading-relaxed text-[#9ca3af]">
              Submit expense claims, capture custom data collection forms, trigger
              SOS emergency alerts, and work uninterrupted with offline mode
              functionality.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
                >
                  <div className="text-3xl sm:text-4xl font-black tracking-tighter bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-xs font-bold uppercase tracking-widest text-[#9ca3af]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
