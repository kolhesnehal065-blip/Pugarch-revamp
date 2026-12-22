'use client';

import { RefObject, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PropertyShowcaseProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const SHOWCASE_SLIDES = [
  {
    title: 'Multi-Location Dashboards',
    price: 'LIVE TELEMETRY',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Compliance & Vendor Management',
    price: '100% AUDIT READY',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Incident Reporting & Tracking',
    price: 'INSTANT ALERTS',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
  },
];

export function PropertyShowcase({ scrollContainerRef }: PropertyShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const scroller = scrollContainerRef?.current ?? undefined;
    const ctx = gsap.context(() => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - root.clientWidth + 48);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          scroller,
          start: 'top top',
          end: () => `+=${Math.max(400, getScrollAmount())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [scrollContainerRef]);

  return (
    <section
      ref={sectionRef}
      aria-label="Prestigious Property Showcase"
      className="relative w-full overflow-hidden bg-[#050505] py-16"
    >
      <div className="mx-auto max-w-7xl px-6 mb-8 flex items-end justify-between">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4A95F]">
            Unified Control
          </span>
          <h2 className="mt-1 font-bebas text-4xl sm:text-5xl uppercase tracking-[0.1em] text-white">
            Site Command Views
          </h2>
        </div>
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#A0A0A0]">
          Horizontal Exhibition
        </span>
      </div>

      <div ref={trackRef} className="flex gap-6 px-6 w-max">
        {SHOWCASE_SLIDES.map((slide) => (
          <div
            key={slide.title}
            className="relative h-[340px] w-[620px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111111]"
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              sizes="620px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <div className="font-bebas text-3xl tracking-[0.08em] text-white">
                  {slide.title}
                </div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A95F]">
                  {slide.price}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
