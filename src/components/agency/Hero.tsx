'use client';

import { RefObject, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
  viewportHeightPx?: number;
}

const OUTLINE_CITY_URL =
  'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/hero_city_outline_fzg37d.jpg';
const REALISTIC_CITY_URL =
  'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/hero_city_iglhwn.jpg';

export function Hero({ scrollContainerRef, viewportHeightPx }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [containerReady, setContainerReady] = useState(false);

  useEffect(() => {
    setContainerReady(Boolean(scrollContainerRef?.current));
  }, [scrollContainerRef]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    ...(containerReady && scrollContainerRef ? { container: scrollContainerRef } : {}),
    offset: ['start start', 'end end'],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['circle(0% at 50% 50%)', 'circle(150% at 50% 50%)']
  );
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  const outerStyle = viewportHeightPx
    ? { height: `${viewportHeightPx * 3}px` }
    : undefined;
  const stickyStyle = viewportHeightPx
    ? { height: `${viewportHeightPx}px` }
    : undefined;

  return (
    <section
      id="agency-hero"
      ref={heroRef}
      style={outerStyle}
      className={`relative w-full ${viewportHeightPx ? '' : 'h-[300vh]'}`}
    >
      <div
        style={stickyStyle}
        className={`sticky top-0 w-full overflow-hidden bg-[#0c1128] ${
          viewportHeightPx ? '' : 'h-screen'
        }`}
      >
        {/* Base Layer: Sketch Outline City + "Imagine the Future" */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.img
            src={OUTLINE_CITY_URL}
            alt="Architectural sketch outline of a futuristic city skyline"
            style={{ scale: bgScale }}
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0c1128]/70 via-[#0c1128]/45 to-[#0c1128]"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block mb-4 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#00f0ff] backdrop-blur-md">
              Field Management Solution
            </span>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
              Revolutionizing{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                On-Field Ops
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg font-light leading-relaxed text-[#d1d5db]">
              Perfect for sales, service, and inspection teams needing real-time
              coordination and tracking.
            </p>
          </div>
        </div>

        {/* Top Layer: Realistic City Skyline + "Build the Reality" (Scroll-Based Circular Mask) */}
        <motion.div
          style={{ clipPath }}
          className="absolute inset-0 z-20 flex items-center justify-center bg-[#0c1128]"
        >
          <motion.img
            src={REALISTIC_CITY_URL}
            alt="Illuminated realistic city skyline at dusk"
            style={{ scale: bgScale }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0c1128]/60 via-black/40 to-[#0c1128]"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block mb-4 rounded-full border border-[#b026ff]/40 bg-black/40 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#00f0ff] backdrop-blur-md shadow-[0_0_24px_rgba(176,38,255,0.3)]">
              Real-Time Field Suite
            </span>
            <div className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.75)]">
              Field Management{' '}
              <span className="bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
                Solution
              </span>
            </div>
            <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg font-medium leading-relaxed text-[#d1d5db]">
              Face-recognition attendance, route mapping, custom forms, SOS alerts,
              and seamless offline sync.
            </p>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: indicatorOpacity }}
          className="pointer-events-none absolute bottom-8 left-1/2 z-30 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af]">
            Scroll to Reveal
          </span>
          <ChevronDown
            className="h-6 w-6 text-[#00f0ff] animate-bounce"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
