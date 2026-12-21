'use client';

import { RefObject, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const STATS = [
  { value: '99.1%', label: 'SLA Compliance' },
  { value: '348+', label: 'Tracked Assets' },
  { value: '24/7', label: 'Live Oversight' },
];

export function About({ scrollContainerRef }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    const imgEl = parallaxImgRef.current;
    if (!root || !imgEl) return;

    const scroller = scrollContainerRef?.current ?? undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgEl,
        { y: -28 },
        {
          y: 28,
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
      id="luxonn-about"
      ref={sectionRef}
      className="relative w-full py-24 bg-[#111111] border-y border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* Left: Parallax Architectural Image */}
        <div className="relative h-[460px] overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A]">
          <Image
            ref={parallaxImgRef}
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
            alt="Minimalist luxury architectural residence interior"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover scale-110"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Right: Editorial Copy + Stats */}
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4A95F]">
            Facility Management Solution
          </span>
          <h2 className="mt-3 font-bebas text-5xl sm:text-6xl uppercase tracking-[0.08em] leading-[0.94] text-white">
            EFFORTLESS{' '}
            <span className="text-[#D4A95F]">FACILITY OVERSIGHT</span>
          </h2>

          <p className="mt-6 text-sm sm:text-base font-light leading-relaxed text-[#A0A0A0]">
            Manage workforce, assets, and maintenance schedules with one smart
            system. Track on-site teams in real time and keep every tower,
            campus, and warehouse audit-ready.
          </p>
          <p className="mt-4 text-sm font-light leading-relaxed text-[#A0A0A0]">
            Combine incident reporting &amp; tracking, compliance &amp; vendor
            management, and multi-location dashboards in a single command hub.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-bebas text-4xl sm:text-5xl tracking-[0.06em] text-[#E7C98B]">
                  {stat.value}
                </div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
