'use client';

import { motion } from 'motion/react';
import { ArrowRight, PlayCircle } from 'lucide-react';

interface HeroProps {
  viewportHeightPx?: number;
  onNavigateSection?: (id: string) => void;
}

const HERO_VIDEO_URL =
  'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/real_estate_bg_hero_1.mp4';

export function Hero({ viewportHeightPx, onNavigateSection }: HeroProps) {
  return (
    <section
      id="northline-hero"
      style={viewportHeightPx ? { minHeight: `${viewportHeightPx}px` } : undefined}
      className={`relative w-full flex items-center overflow-hidden bg-[#0B0E14] ${
        viewportHeightPx ? 'pb-28 pt-28' : 'min-h-screen pb-32 pt-28'
      }`}
    >
      {/* Absolute Video Background */}
      <video
        src={HERO_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />

      {/* Two Gradient Overlays */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 to-black/90"
        aria-hidden="true"
      />

      {/* Left-Aligned Content Block */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#d4af37] mb-4">
            PREMIUM SPACES. PRIME LOCATIONS.
          </span>

          <h1 className="text-5xl md:text-7xl lg:text-7xl font-bold tracking-tight leading-[1] text-white">
            Spaces That Inspire Success
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-gray-300 leading-relaxed">
            Institutional-grade office towers, flagship retail corridors, and
            strategic industrial hubs engineered for enduring commercial value.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => onNavigateSection?.('northline-properties')}
              className="group inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#d4af37] px-7 py-3.5 text-sm font-semibold text-black hover:bg-[#c29d2c] transition-colors cursor-pointer"
            >
              <span>Explore Properties</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigateSection?.('northline-about')}
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#d4af37] transition-colors cursor-pointer"
            >
              <PlayCircle className="h-5 w-5 text-[#d4af37]" aria-hidden="true" />
              <span>Watch Video</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
