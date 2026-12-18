'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

interface HeroProps {
  viewportHeightPx?: number;
  onNavigateSection?: (id: string) => void;
}

const HERO_BG_URL =
  'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/restaurant_bg.png';
const HERO_VIDEO_URL =
  'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/hero_food_video.mp4';

export function Hero({ viewportHeightPx, onNavigateSection }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const videoCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = heroRef.current;
    const videoCard = videoCardRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll('[data-basilico-hero-line]');
      if (lines.length > 0) {
        gsap.fromTo(
          lines,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.35,
            stagger: 0.18,
            ease: 'power4.out',
          }
        );
      }

      if (videoCard) {
        gsap.fromTo(
          videoCard,
          { y: 60, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 1.4, ease: 'power3.out' }
        );

        gsap.to(videoCard, {
          y: -14,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="basilico-hero"
      ref={heroRef}
      style={viewportHeightPx ? { minHeight: `${viewportHeightPx}px` } : undefined}
      className="relative w-full overflow-hidden bg-[#070707] py-16 flex items-center"
    >
      {/* Background Image */}
      <Image
        src={HERO_BG_URL}
        alt="Basilico candlelit fine-dining interior"
        fill
        priority
        sizes="1280px"
        className="object-cover opacity-90"
      />

      {/* Subtle Radial Corner Vignette + Left Readability Gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 60% 50%, transparent 40%, rgba(7,7,7,0.72) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070707]/60 via-[#070707]/25 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Staggered Reveal Headline */}
        <div className="lg:col-span-7 space-y-6">
          <div className="overflow-hidden">
            <span
              data-basilico-hero-line
              className="inline-block text-xs font-light uppercase tracking-[0.3em] text-[#D9A35F]"
            >
              Michelin-Inspired Fine Dining
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-[50px] leading-[1.12] tracking-tight text-white">
            <span className="block overflow-hidden">
              <span data-basilico-hero-line className="block">
                Crafting
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                data-basilico-hero-line
                className="block bg-gradient-to-r from-[#D9A35F] to-[#C97A2B] bg-clip-text text-transparent"
              >
                Exceptional
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-basilico-hero-line className="block">
                Culinary Experiences
              </span>
            </span>
          </h1>

          <div className="overflow-hidden">
            <p
              data-basilico-hero-line
              className="max-w-lg text-sm sm:text-base font-light leading-relaxed text-[#BDBDBD]"
            >
              An intimate nocturnal sanctuary where rare seasonal ingredients,
              hearth-fired artistry, and cellar vintages converge.
            </p>
          </div>

          <div className="overflow-hidden pt-2">
            <div data-basilico-hero-line className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateSection?.('basilico-menu')}
                className="rounded-full border border-[#D9A35F] bg-[#D9A35F] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#070707] shadow-[0_0_30px_rgba(217,163,95,0.25)] hover:bg-[#C97A2B] hover:border-[#C97A2B] transition-colors duration-300 cursor-pointer"
              >
                Explore Menu
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection?.('basilico-reservations')}
                className="rounded-full border border-white/20 bg-white/5 px-7 py-3 text-xs font-light uppercase tracking-[0.2em] text-white backdrop-blur-md hover:border-[#D9A35F] transition-colors duration-300 cursor-pointer"
              >
                Book a Table
              </button>
            </div>
          </div>
        </div>

        {/* Center-Right: Floating Looping Video Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref={videoCardRef}
            className="relative w-full max-w-[380px] lg:max-w-[420px] aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-[#070707]/50 shadow-[0_0_30px_rgba(217,163,95,0.18)]"
          >
            <video
              src={HERO_VIDEO_URL}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070707]/85 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-[#070707]/60 px-4 py-3 backdrop-blur-md shadow-[0_0_30px_rgba(217,163,95,0.1)]">
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#D9A35F]">
                Tonight&apos;s Signature
              </div>
              <div className="mt-1 font-serif text-sm text-white">
                Chef&apos;s Special: Truffle Wagyu Ribeye
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
