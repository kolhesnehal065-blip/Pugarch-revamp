'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface AboutProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const STATS = [
  { value: '7', label: 'Core Forest Modules' },
  { value: 'KML', label: 'Territory Mapping' },
  { value: '100%', label: 'Offline Sync Ready' },
];

export function About({ scrollContainerRef }: AboutProps) {
  return (
    <section
      id="northline-about"
      className="w-full bg-[#0B0E14] py-16 md:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-50px' }),
        }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-7xl px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
      >
        {/* Left: Copy + Stats */}
        <div>
          <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#d4af37]">
            Smart Conservation Management
          </h3>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white">
            Operations, Safety &amp; Environmental Monitoring
          </h2>
          <p className="mt-5 text-base text-gray-400 leading-relaxed">
            A dedicated platform for forest departments featuring beat-wise
            attendance with face recognition, beat inspection logs, wildlife
            monitoring, and KML-based territory mapping—backed by offline
            sync-enabled dashboards.
          </p>

          <div className="my-8 grid grid-cols-3 gap-6 border-y border-white/10 py-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-bold text-[#d4af37]">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-gray-400 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="group inline-flex items-center gap-2 rounded-sm bg-[#d4af37] px-6 py-3 text-sm font-semibold text-black hover:bg-[#c29d2c] transition-colors cursor-pointer"
          >
            <span>Explore Conservation Suite</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Right: Skyscraper Image */}
        <div className="group relative h-80 md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
            alt="Northline Commercial glass skyscraper facade"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-transparent"
            aria-hidden="true"
          />
        </div>
      </motion.div>
    </section>
  );
}
