'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, MapPin, Maximize2, Sparkles } from 'lucide-react';

interface HeroProps {
  viewportHeightPx?: number;
  onNavigateSection?: (id: string) => void;
}

const HERO_VIDEO_URL =
  'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/hero_bg_video_real_estate.mp4';
const HERO_POSTER_URL =
  'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/luxonn_hero_bg%20_img.png';

const FLOATING_CARDS = [
  { label: 'Location', value: 'Beverly Hills, CA', Icon: MapPin },
  { label: 'Price', value: '$28,500,000', Icon: Sparkles },
  { label: 'Interior Area', value: '18,400 SQ FT', Icon: Maximize2 },
];

export function Hero({ viewportHeightPx, onNavigateSection }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const titles = root.querySelectorAll('[data-hero-title]');
      const subtext = root.querySelector('[data-hero-sub]');
      const ctas = root.querySelectorAll('[data-hero-cta]');
      const cards = root.querySelectorAll('[data-hero-card]');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (titles.length > 0) {
        tl.fromTo(
          titles,
          { y: 42, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.14 }
        );
      }
      if (subtext) {
        tl.fromTo(
          subtext,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          '-=0.45'
        );
      }
      if (ctas.length > 0) {
        tl.fromTo(
          ctas,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          '-=0.35'
        );
      }
      if (cards.length > 0) {
        tl.fromTo(
          cards,
          { x: 36, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, stagger: 0.12 },
          '-=0.5'
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  // Pause video for 5 seconds after finishing before restarting
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let pauseTimer: number | null = null;
    const handleEnded = () => {
      pauseTimer = window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          void videoRef.current.play().catch(() => {});
        }
      }, 5000);
    };

    video.addEventListener('ended', handleEnded);
    return () => {
      video.removeEventListener('ended', handleEnded);
      if (pauseTimer !== null) window.clearTimeout(pauseTimer);
    };
  }, []);

  return (
    <section
      id="luxonn-home"
      ref={heroRef}
      style={viewportHeightPx ? { height: `${viewportHeightPx}px` } : undefined}
      className={`relative w-full overflow-hidden bg-[#050505] ${
        viewportHeightPx ? '' : 'min-h-screen'
      }`}
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        src={HERO_VIDEO_URL}
        poster={HERO_POSTER_URL}
        autoPlay
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Left & Bottom Subtle Gradients (Center/Right stays bright) */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/45 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/30"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-between px-6 pt-16 pb-12">
        <div className="max-w-2xl">
          <span
            data-hero-title
            className="inline-flex items-center gap-2 rounded-full border border-[#D4A95F]/40 bg-black/50 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E7C98B] backdrop-blur-md mb-5"
          >
            Private Architectural Collection
          </span>

          <h1
            data-hero-title
            className="font-bebas text-6xl sm:text-8xl lg:text-[7.2rem] uppercase leading-[0.88] tracking-[0.08em] text-white drop-shadow-[0_12px_32px_rgba(0,0,0,0.7)]"
          >
            LUXURY{' '}
            <span className="text-[#D4A95F]">REDEFINED</span>
          </h1>

          <p
            data-hero-sub
            className="mt-5 max-w-lg text-sm sm:text-base font-light leading-relaxed text-[#A0A0A0]"
          >
            Curated ultra-prime estates across Dubai, New York, and Miami.
            Architectural purity paired with private concierge acquisition.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              data-hero-cta
              onClick={() => onNavigateSection?.('luxonn-properties')}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#D4A95F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#050505] shadow-[0_0_28px_rgba(212,169,95,0.45)] hover:border-white hover:bg-[#E7C98B] hover:shadow-[0_0_36px_rgba(231,201,139,0.65)] transition-all duration-300 cursor-pointer"
            >
              <span>Explore Estates</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-hero-cta
              onClick={() => onNavigateSection?.('luxonn-contact')}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md shadow-[0_0_20px_rgba(212,169,95,0.18)] hover:border-white hover:bg-white/10 transition-all duration-300 cursor-pointer"
            >
              <span>Private Viewing</span>
            </button>
          </div>
        </div>

        {/* Desktop-only Floating Glass Cards */}
        <div className="hidden lg:flex flex-col gap-3.5 w-64">
          {FLOATING_CARDS.map(({ label, value, Icon }) => (
            <div
              key={label}
              data-hero-card
              className="glass rounded-2xl p-4 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#A0A0A0]">
                <span>{label}</span>
                <Icon className="h-3.5 w-3.5 text-[#D4A95F]" aria-hidden="true" />
              </div>
              <div className="mt-1.5 font-bebas text-2xl tracking-[0.08em] text-white">
                {value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
