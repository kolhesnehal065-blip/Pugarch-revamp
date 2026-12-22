'use client';

import { RefObject, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TestimonialsProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const TESTIMONIALS = [
  {
    quote:
      'Real-time workforce tracking and preventive maintenance alerts cut our equipment downtime across three tech parks within the first month.',
    name: 'Rajesh Deshmukh',
    role: 'VP Facilities · Metro Tech Parks',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  },
  {
    quote:
      'Having asset & inventory management, vendor compliance, and multi-location dashboards in one smart system transformed our daily audits.',
    name: 'Elena Rostova',
    role: 'Operations Director · Nexus Estates',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
  },
];

export function Testimonials({ scrollContainerRef }: TestimonialsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const scroller = scrollContainerRef?.current ?? undefined;
    const ctx = gsap.context(() => {
      const cards = root.querySelectorAll('[data-testimonial-card]');
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.16,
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
      ref={sectionRef}
      aria-label="Client Testimonials"
      className="relative w-full py-24 bg-[#050505]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14">
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4A95F]">
            Client Voices
          </span>
          <h2 className="mt-2 font-bebas text-5xl sm:text-6xl uppercase tracking-[0.1em] text-white leading-none">
            Trusted Globally
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              data-testimonial-card
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-8 sm:p-10"
            >
              {/* Large Gold Quotation Mark */}
              <span
                className="pointer-events-none absolute top-4 right-8 font-bebas text-[9rem] leading-none text-[#D4A95F]/15 select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[#D4A95F] text-[#D4A95F]"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="relative z-10 text-base sm:text-lg font-light leading-relaxed text-white/90">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="mt-8 flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#D4A95F]/50">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#A0A0A0]">{item.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
