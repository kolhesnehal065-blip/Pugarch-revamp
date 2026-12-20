'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';
import {
  Camera,
  CreditCard,
  Globe2,
  Hexagon,
  ShoppingBag,
  Tv,
} from 'lucide-react';

interface ClientsProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const CLIENT_LOGOS = [
  { name: 'Face Recognition', Icon: Camera },
  { name: 'Route Mapping', Icon: Globe2 },
  { name: 'Expense Claims', Icon: CreditCard },
  { name: 'Tour Logging', Icon: ShoppingBag },
  { name: 'SOS Alerts', Icon: Tv },
  { name: 'Offline Mode', Icon: Hexagon },
];

export function Clients({ scrollContainerRef }: ClientsProps) {
  const repeatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      aria-label="Trusted Clients"
      className="relative w-full py-24 overflow-hidden bg-[#0c1128]"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-100px' }),
        }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12 text-center">
          <h2 className="text-sm sm:text-base font-medium text-[#9ca3af] tracking-tight">
            Trusted across sales, service &amp; inspection teams
          </h2>
          <span className="inline-flex items-center rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#00f0ff]">
            Live Sync
          </span>
        </div>
      </motion.div>

      {/* Infinite Ticker Wrapper with Edge Fades */}
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 sm:w-40 bg-gradient-to-r from-[#0c1128] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 sm:w-40 bg-gradient-to-l from-[#0c1128] to-transparent"
          aria-hidden="true"
        />

        <motion.div
          className="flex w-max items-center gap-12 sm:gap-16 py-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
        >
          {repeatedLogos.map(({ name, Icon }, idx) => (
            <div
              key={`${name}-${idx}`}
              className="group flex items-center gap-3 text-[#9ca3af] hover:text-white transition-colors duration-300 shrink-0"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-[#00f0ff]/40 transition-colors">
                <Icon className="h-5 w-5 text-[#d1d5db] group-hover:text-[#00f0ff] transition-colors" aria-hidden="true" />
              </div>
              <span className="text-lg sm:text-xl font-bold tracking-tight">
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
