'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';
import { Hexagon, Mountain, Shield, Target, Triangle, Zap } from 'lucide-react';

interface TrustedCompaniesProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const COMPANIES = [
  { name: 'BEAT LOGS', Icon: Hexagon },
  { name: 'KML GIS', Icon: Target },
  { name: 'WILDLIFE', Icon: Triangle },
  { name: 'PATROL', Icon: Mountain },
  { name: 'FACE ID', Icon: Shield },
  { name: 'OFFLINE', Icon: Zap },
];

export function TrustedCompanies({ scrollContainerRef }: TrustedCompaniesProps) {
  return (
    <section
      aria-label="Trusted Institutional Partners"
      className="w-full bg-white border-b border-gray-200 py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-50px' }),
        }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl px-6 md:px-8 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-8">
          Built for Forest Departments, Range Officers &amp; Conservation Teams
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0">
          {COMPANIES.map(({ name, Icon }) => (
            <div
              key={name}
              className="group flex items-center gap-2.5 text-gray-800"
            >
              <Icon
                className="h-5 w-5 text-gray-600 transition-colors duration-300 group-hover:text-[#d4af37]"
                aria-hidden="true"
              />
              <span className="text-sm font-bold tracking-widest">{name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
