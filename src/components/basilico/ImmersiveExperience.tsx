'use client';

import { RefObject, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ImmersiveExperienceProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

export function ImmersiveExperience({
  scrollContainerRef,
}: ImmersiveExperienceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    const bg = bgRef.current;
    if (!root || !bg) return;

    const scroller = scrollContainerRef?.current ?? undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { y: -35 },
        {
          y: 35,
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
      className="relative w-full py-24 bg-[#070707]"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="relative h-[440px] overflow-hidden rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(217,163,95,0.12)]">
          <Image
            ref={bgRef}
            src="https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/restaurant_bg.png"
            alt="Basilico private dining room and wine cellar"
            fill
            sizes="1280px"
            className="object-cover scale-110"
          />

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#070707]/90 via-[#070707]/45 to-[#070707]/30"
            aria-hidden="true"
          />

          <div className="relative z-10 flex h-full flex-col justify-end p-8 sm:p-14 max-w-2xl">
            <span className="text-xs font-light uppercase tracking-[0.28em] text-[#D9A35F]">
              Self-Service &amp; Documents
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-white leading-tight">
              Employee Portal &amp; Document Repository
            </h2>
            <p className="mt-4 text-sm font-light leading-relaxed text-[#BDBDBD]">
              Velvet banquettes, hand-blown Murano glass, and a glass-walled
              vault housing 1,400 Old World vintages for intimate gatherings up
              to sixteen guests.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
