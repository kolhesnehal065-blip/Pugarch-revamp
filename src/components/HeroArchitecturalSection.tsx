'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowUpRight } from 'lucide-react';
import { RouteKey } from '../data/pugarchData';

const HeroCanvas3D = dynamic(
  () => import('./HeroCanvas3D').then((m) => m.HeroCanvas3D),
  { ssr: false }
);

interface HeroArchitecturalSectionProps {
  onNavigate: (route: RouteKey) => void;
  onExploreSolutions: () => void;
}

const JSON_LD_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'PugArch Technology Pvt. Ltd.',
      url: 'https://www.pugarch.in',
      description:
        'ISO 9001, 20000-1 & 27001 certified enterprise software, GIS, and e-procurement engineering company in Nagpur and Mumbai, India.',
      areaServed: 'IN',
      address: [
        {
          '@type': 'PostalAddress',
          addressLocality: 'Nagpur',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        {
          '@type': 'PostalAddress',
          addressLocality: 'Mumbai',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'jsgSmile SHG e-Procurement',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      provider: {
        '@type': 'Organization',
        name: 'PugArch Technology Pvt. Ltd.',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Forest & Field GIS (KML Patrol)',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Android, Web',
      provider: {
        '@type': 'Organization',
        name: 'PugArch Technology Pvt. Ltd.',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'AI Face-ID EMS & Offline FSM',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Android, iOS, Web',
      provider: {
        '@type': 'Organization',
        name: 'PugArch Technology Pvt. Ltd.',
      },
    },
  ],
};

export function HeroArchitecturalSection({
  onNavigate,
  onExploreSolutions,
}: HeroArchitecturalSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [mount3D, setMount3D] = useState(false);

  // Defer WebGL chunk load & shader compilation until after first paint (LCP H1)
  useEffect(() => {
    let cancelled = false;
    const enable = () => {
      if (!cancelled) setMount3D(true);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let rafId = 0;
    let idleId = 0;
    let timerId = 0;

    rafId = requestAnimationFrame(() => {
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(enable, { timeout: 250 });
      } else {
        timerId = window.setTimeout(enable, 0);
      }
    });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (idleId && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="PugArch Technology Overview"
      className="relative min-h-[84vh] sm:min-h-[90vh] hero-mesh-bg border-b border-slate-900/[0.08] overflow-hidden flex flex-col justify-between"
    >
      {/* Organization + SoftwareApplication JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_SCHEMA) }}
      />

      {/* Ambient Stage Aura behind 3D Sculpture (radial gradient without blur-3xl filter cost) */}
      <div
        className="pointer-events-none absolute right-[-6%] top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full opacity-70 hidden lg:block"
        style={{
          background:
            'radial-gradient(circle at 45% 45%, rgba(37, 99, 235, 0.14), rgba(93, 41, 125, 0.08) 42%, rgba(225, 29, 72, 0.04) 64%, transparent 76%)',
        }}
        aria-hidden="true"
      />

      {/* Deferred Interactive 3D WebGL Sculpture Layer */}
      {mount3D && <HeroCanvas3D sectionRef={sectionRef} />}

      {/* Editorial Foreground Content */}
      <div className="pointer-events-none relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="pointer-events-auto lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-white/95 border border-slate-200/90 shadow-xs max-w-full">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-[#E11D48] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E11D48]" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono font-semibold tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#0F172A] leading-snug">
                PUGARCH TECHNOLOGY • ISO 9001, 20000-1 &amp; 27001 CERTIFIED • NAGPUR &amp; MUMBAI
              </span>
            </div>

            {/* Primary H1 Headline */}
            <h1
              style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
              className="mt-5 sm:mt-6 font-extrabold text-3xl sm:text-5xl lg:text-[56px] text-[#0F172A] tracking-[-0.025em] leading-[1.08] sm:leading-[1.06]"
            >
              Turning Ideas into{' '}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#5D297D] bg-clip-text text-transparent">
                Intelligent Solutions
              </span>{' '}
              through advanced engineering.
            </h1>

            {/* Answer-First Subheadline */}
            <p className="mt-5 max-w-xl text-base sm:text-lg text-[#475569] leading-relaxed">
              We architect enterprise-grade software, AI-driven platforms, and scalable digital
              infrastructure for global leaders.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('talk-to-us')}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F172A] hover:bg-[#2563EB] text-white text-sm font-semibold shadow-[0_10px_24px_-6px_rgba(15,23,42,0.28)] hover:shadow-[0_14px_30px_-6px_rgba(37,99,235,0.38)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onExploreSolutions}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/95 border border-[#CBD5E1] hover:border-[#0F172A] hover:bg-white text-[#0F172A] text-sm font-semibold shadow-xs hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Explore Platforms</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#475569] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Architectural Trust & Capability Strip */}
            <div className="mt-9 pt-6 border-t border-slate-200/80 w-full max-w-xl grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <div className="font-mono text-sm sm:text-base font-bold text-[#0F172A]">15+</div>
                <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                  Enterprise &amp; GovTech Deployments
                </div>
              </div>
              <div>
                <div className="font-mono text-sm sm:text-base font-bold text-[#2563EB]">ISO Certified</div>
                <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                  9001 · 20000-1 · 27001
                </div>
              </div>
              <div>
                <div className="font-mono text-sm sm:text-base font-bold text-[#BC1823]">GIS · AI · ERP</div>
                <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                  Offline-First Field Stack
                </div>
              </div>
            </div>
          </div>

          {/* Mobile spacer so 3D sculpture framed below copy has breathing room */}
          <div className="lg:col-span-5 h-52 sm:h-72 lg:h-0 pointer-events-none" aria-hidden="true" />
        </div>
      </div>

      {/* Subtle Interactive 3D Hint */}
      <div className="pointer-events-none hidden lg:flex items-center gap-2 absolute bottom-5 right-8 z-10 px-3 py-1.5 rounded-full bg-white/90 border border-slate-200/80 text-[11px] font-mono text-slate-500 shadow-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        <span>Drag to orbit · Interactive 3D Matrix</span>
      </div>
    </section>
  );
}
