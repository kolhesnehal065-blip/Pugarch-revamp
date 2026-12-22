'use client';

import { RefObject, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FeaturedPropertiesProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const PROPERTIES = [
  {
    city: 'Workforce',
    title: 'Real-Time Workforce Tracking',
    price: 'LIVE SHIFTS',
    specs: 'Geo-verified attendance · Guard & staff rosters · Zone check-ins',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
  },
  {
    city: 'Assets',
    title: 'Asset & Inventory Management',
    price: '348+ ASSETS',
    specs: 'QR-tagged equipment · Lifecycle logs · Spare parts control',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    city: 'Maintenance',
    title: 'Maintenance Scheduling & Alerts',
    price: 'AUTO SLA',
    specs: 'Preventive schedules · Instant escalation · Multi-location dashboards',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
];

export function FeaturedProperties({ scrollContainerRef }: FeaturedPropertiesProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const scroller = scrollContainerRef?.current ?? undefined;
    const ctx = gsap.context(() => {
      const cards = root.querySelectorAll('[data-prop-card]');
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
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
      id="luxonn-properties"
      ref={sectionRef}
      className="relative w-full py-24 bg-[#050505]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4A95F]">
              Facility Suite
            </span>
            <h2 className="mt-2 font-bebas text-5xl sm:text-6xl uppercase tracking-[0.1em] text-white leading-none">
              Core Facility Modules
            </h2>
          </div>
          <p className="max-w-md text-sm font-light text-[#A0A0A0]">
            Manage workforce, assets, and maintenance schedules with one smart
            system built for multi-site operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROPERTIES.map((prop) => (
            <article
              key={prop.title}
              data-prop-card
              className="group relative h-[440px] overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition-all duration-500 hover:border-[#D4A95F]/75 hover:shadow-[0_0_34px_rgba(212,169,95,0.22)]"
            >
              <Image
                src={prop.image}
                alt={`${prop.title} in ${prop.city}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/35 to-transparent"
                aria-hidden="true"
              />

              {/* Top Location Pill */}
              <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7C98B] backdrop-blur-md border border-white/15">
                <MapPin className="h-3 w-3 text-[#D4A95F]" aria-hidden="true" />
                <span>{prop.city}</span>
              </div>

              {/* Sliding Info Box */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 transition-transform duration-500 ease-out group-hover:-translate-y-2">
                <div className="font-bebas text-2xl tracking-[0.06em] text-[#D4A95F]">
                  {prop.price}
                </div>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {prop.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#A0A0A0]">{prop.specs}</p>

                <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E7C98B] opacity-85 group-hover:opacity-100">
                  <span>Inspect Module</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
