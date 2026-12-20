'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CTAProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

export function CTA({ scrollContainerRef }: CTAProps) {
  return (
    <section
      id="northline-cta"
      className="relative w-full overflow-hidden bg-black py-20 md:py-24"
    >
      <img
        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
        alt="Northline Commercial skyline backdrop"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/90 to-black/40"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-50px' }),
        }}
        transition={{ duration: 0.65 }}
        className="relative z-10 mx-auto max-w-7xl px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
      >
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-xl leading-tight">
          Ready for Smart Conservation Management?
        </h2>

        <button
          type="button"
          className="group inline-flex items-center gap-2.5 rounded-sm bg-[#d4af37] px-8 py-4 text-sm font-semibold text-black hover:bg-[#c29d2c] transition-colors cursor-pointer shrink-0"
        >
          <span>Request Demo</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </motion.div>
    </section>
  );
}
