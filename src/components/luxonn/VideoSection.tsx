'use client';

import { RefObject, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface VideoSectionProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
  viewportHeightPx?: number;
}

export function VideoSection({
  scrollContainerRef,
  viewportHeightPx,
}: VideoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const playBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    const frame = frameRef.current;
    const playBtn = playBtnRef.current;
    if (!root || !frame || !playBtn) return;

    const scroller = scrollContainerRef?.current ?? undefined;
    const ctx = gsap.context(() => {
      gsap.to(playBtn, {
        scale: 1.12,
        duration: 1.35,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.fromTo(
        frame,
        { scale: 1, borderRadius: '0px' },
        {
          scale: 0.92,
          borderRadius: '28px',
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            scroller,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [scrollContainerRef]);

  return (
    <section
      ref={sectionRef}
      style={
        viewportHeightPx
          ? { height: `${Math.round(viewportHeightPx * 0.9)}px` }
          : undefined
      }
      className={`relative w-full overflow-hidden bg-[#050505] ${
        viewportHeightPx ? '' : 'h-[90vh]'
      }`}
    >
      <div
        ref={frameRef}
        className="relative h-full w-full overflow-hidden bg-[#111111]"
      >
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="Luxonn architectural film preview"
          fill
          sizes="100vw"
          className="object-cover"
        />

        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">
          <button
            ref={playBtnRef}
            type="button"
            aria-label="Play estate architectural film"
            className="flex h-24 w-24 items-center justify-center rounded-full border border-[#D4A95F]/60 bg-[#D4A95F]/20 text-[#E7C98B] backdrop-blur-md shadow-[0_0_40px_rgba(212,169,95,0.4)] hover:bg-[#D4A95F] hover:text-[#050505] transition-colors cursor-pointer"
          >
            <Play className="h-9 w-9 ml-1 fill-current" aria-hidden="true" />
          </button>

          <span className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E7C98B]">
            2026 Private Film
          </span>
          <h2 className="mt-2 font-bebas text-4xl sm:text-6xl uppercase tracking-[0.1em] text-white">
            Inside The Collection
          </h2>
        </div>
      </div>
    </section>
  );
}
