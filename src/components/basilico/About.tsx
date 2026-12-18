'use client';

import { RefObject, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

export function About({ scrollContainerRef }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const scroller = scrollContainerRef?.current ?? undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            scroller,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [scrollContainerRef]);

  return (
    <section
      id="basilico-about"
      ref={sectionRef}
      className="relative w-full py-24 bg-[#070707]"
    >
      <div className="mx-auto max-w-[1280px] px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Chef Alexander Thorne's Vision */}
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs font-light uppercase tracking-[0.28em] text-[#D9A35F]">
            Culinary Philosophy
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl leading-tight text-white">
            A Dialogue Between Fire, Heritage &amp; Restraint
          </h2>

          <p className="text-sm sm:text-base font-light leading-relaxed text-[#BDBDBD]">
            At Basilico, Chef Alexander Thorne treats every plate as an intimate
            study in provenance—pairing heritage European technique with the
            quiet drama of open-hearth reduction and nocturnal hospitality.
          </p>
          <p className="text-sm font-light leading-relaxed text-[#BDBDBD]">
            Each evening unfolds at an unhurried cadence: single-estate olive
            oils, hand-foraged winter truffles, and sauces reduced over
            thirty-six hours.
          </p>

          <div className="pt-4">
            <div className="font-serif italic text-4xl text-[#BDBDBD] opacity-80">
              Alexander Thorne
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[#D9A35F]">
              Executive Chef &amp; Founder
            </div>
          </div>
        </div>

        {/* Right: Overlapping Circular Image */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-72 sm:w-96 aspect-square rounded-full overflow-hidden border border-[#D9A35F]/40 shadow-[0_0_40px_rgba(217,163,95,0.16)]">
            <Image
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop"
              alt="Chef Alexander Thorne plating a signature dish"
              fill
              sizes="384px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
