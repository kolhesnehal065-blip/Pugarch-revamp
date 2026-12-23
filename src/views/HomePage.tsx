'use client';

import { useRef } from 'react';
import {
  PrototypeKey,
  RouteKey,
} from '../data/pugarchData';
import { CinematicJourney } from '../components/journey/CinematicJourney';
import { FloatingCubes, StudioBackdrop } from '../components/motion/StudioBackdrop';
import ClientsParallaxBg from '../components/ClientsParallaxBg';
import { ORGANISATION_JSON_LD } from '../data/organisationJsonLd';
<<<<<<< HEAD
import { LiveProjectsShowcase } from '../components/LiveProjectsShowcase';
import { OurServicesShowcase } from '../components/OurServicesShowcase';
import { ProductsJourney } from '../components/products/ProductsJourney';
import { SectorTelemetryGrid } from '../components/SectorTelemetryGrid';
=======
import { ProductsJourney } from '../components/products/ProductsJourney';
>>>>>>> origin/main
import { SmoothReveal } from '../components/SmoothReveal';
import { SplitHeadline } from '../components/SplitHeadline';
import { StaggerReveal } from '../components/StaggerReveal';

import type { JourneyLoadStage } from '../components/PageLoader';

interface HomePageProps {
  onNavigate: (route: RouteKey) => void;
  onSelectPrototype: (proto: PrototypeKey) => void;
  onJourneyStage?: (stage: JourneyLoadStage) => void;
}

export function HomePage({ onNavigate, onSelectPrototype, onJourneyStage }: HomePageProps) {
  const productsRef = useRef<HTMLElement>(null);
  const clientsRef = useRef<HTMLElement>(null);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <main className="relative z-10 overflow-x-clip">
      {/* Hero -> About Us -> Core Foundation -> Our Work as one seamless scroll-driven Three.js 3D journey */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANISATION_JSON_LD) }}
      />
      <CinematicJourney
        onLoadStage={onJourneyStage}
        onWork={() => onNavigate('work')}
        onAbout={() => scrollToSection('home-about')}
        onOpenSandbox={(proto) => {
          onSelectPrototype(proto);
          onNavigate('work');
        }}
      />

      {/* OUR PRODUCTS: FACILITY & FIELD MANAGEMENT SOLUTIONS */}
      <section
        id="home-products"
        ref={productsRef}
        className="relative scroll-mt-20 overflow-x-clip"
      >
        <ProductsJourney onNavigate={onNavigate} />
      </section>

<<<<<<< HEAD
      {/* HOME SECTION 3B / OUR PRODUCTS: scroll-driven 3D product world */}
      <section id="home-products" style={{ scrollMarginTop: 73 }}>
        <ProductsJourney onNavigate={onNavigate} />
      </section>
=======
      {/* OUR CLIENTS (Positioned Above Footer) */}
      <section
        id="home-clients"
        ref={clientsRef}
        className="relative scroll-mt-20 py-20 sm:py-24 bg-[#CFD4DC] overflow-hidden"
      >
        {/* Top atmospheric fade so the seam from Products dissolves smoothly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-28 sm:h-36"
          style={{
            background:
              'linear-gradient(180deg, #CFD4DC 0%, rgba(207, 212, 220, 0.72) 45%, rgba(207, 212, 220, 0) 100%)',
          }}
        />
>>>>>>> origin/main

        {/* GSAP ScrollTrigger 60fps Parallax Background */}
        <ClientsParallaxBg sectionRef={clientsRef} />

        <SmoothReveal className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerReveal
            className="text-center max-w-2xl mx-auto mb-10"
            stagger={0.1}
          >
            {/* Clean centered OUR CLIENTS badge matching the portal theme */}
            <div
              data-reveal
              className="flex items-center justify-center gap-4"
            >
              <span
                aria-hidden="true"
                className="h-px w-12 sm:w-28 bg-gradient-to-l from-slate-800/45 to-transparent"
              />
              <span className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#18181B] shadow-[0_6px_18px_-8px_rgba(15,23,42,0.14)] backdrop-blur-md">
                <span aria-hidden="true" className="text-[9px] text-slate-700">✦</span>
                Our Clients
              </span>
              <span
                aria-hidden="true"
                className="h-px w-12 sm:w-28 bg-gradient-to-r from-slate-800/45 to-transparent"
              />
            </div>

            <SplitHeadline
              as="h2"
              mode="words"
              className="font-bold text-4xl sm:text-5xl text-[#09090B] mt-5 tracking-tight leading-[1.08]"
              style={{ textWrap: 'balance', fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
            >
              Trusted{' '}
              <span className="font-bold text-[#4B5563]">
                Collaborations.
              </span>
            </SplitHeadline>

            <p
              data-reveal
              className="text-sm sm:text-base text-[#3F3F46] mt-3.5 leading-relaxed max-w-xl mx-auto"
            >
              We&apos;re proud to collaborate with industry-leading organizations that trust us to deliver
              innovation and results.
            </p>
          </StaggerReveal>
        </SmoothReveal>

        {/* Client Logo Marquee */}
        <div className="relative w-full pt-4 pb-6 overflow-hidden">
          <div className="marquee-wrapper relative z-10 w-full overflow-hidden py-4">
            <div
              className="marquee-track-left flex items-center hover:[animation-play-state:paused]"
              style={{ animationDuration: '36s' }}
            >
              {[0, 1].map((halfIdx) => (
                <div
                  key={`half-${halfIdx}`}
                  aria-hidden={halfIdx === 1}
                  className="flex shrink-0 items-center gap-10 sm:gap-14 lg:gap-18 pr-10 sm:pr-14 lg:pr-18"
                >
                  {[0, 1].flatMap((subLoop) =>
                    [
                      { id: 'jis', name: 'JIS Group', logo: '/assets/clients/jis.svg' },
                      { id: 'zp-dhule', name: 'Zilla Parishad, Dhule', logo: '/assets/clients/zp-dhule.png' },
                      { id: 'nmc-nagpur', name: 'Nagpur Municipal Corporation', logo: '/assets/clients/nmc-nagpur.svg' },
                      { id: 'gmc-nagpur', name: 'Government Medical College, Nagpur', logo: '/assets/clients/gmc-nagpur.png' },
                      { id: 'ycce-nagpur', name: 'Yeshwantrao Chavan College of Engineering', logo: '/assets/clients/ycce-nagpur.jpg' },
                      { id: 'meghe-group', name: 'Meghe Group of Institutions', logo: '/assets/clients/meghe-group.png' },
                      { id: 'vnit-nagpur', name: 'Visvesvaraya National Institute of Technology', logo: '/assets/clients/vnit-nagpur.jpeg' },
                      { id: 'sipna-coet', name: 'Sipna College of Engineering & Technology', logo: '/assets/clients/sipna-coet.png' },
                      { id: 'ceinsys', name: 'Ceinsys Tech', logo: '/assets/clients/ceinsys.png' },
                      { id: 'dmims', name: 'Datta Meghe Institute of Medical Sciences', logo: '/assets/clients/dmims.png' },
                      { id: 'achievers-school', name: 'The Achievers School', logo: '/assets/clients/achievers-school.png' },
                      { id: 'gayatri-vidya-peeth', name: 'J.L.M. Gayatri Vidya Peeth', logo: '/assets/clients/gayatri-vidya-peeth.png' },
                      { id: 'balaji-convent', name: 'Balaji Convent, Butibori', logo: '/assets/clients/balaji-convent.png' },
                    ].map((client, idx) => (
                      <div
                        key={`${client.id}-${halfIdx}-${subLoop}`}
                        title={client.name}
                        aria-label={client.name}
                        style={{ animationDelay: `${(idx % 6) * 0.45}s` }}
                        className="client-ribbon-item group relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-22 lg:h-22 flex flex-col items-center justify-center"
                      >
                        <img
                          src={client.logo}
                          alt={`${client.name} logo`}
                          loading="lazy"
                          className="w-full h-full object-contain mix-blend-multiply opacity-95 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"
                        />
                        {/* Soft elliptical floor shadow */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 h-2 rounded-full bg-slate-900/15 blur-[4px] transition-all duration-300 group-hover:w-14 group-hover:bg-slate-900/20"
                        />
                      </div>
                    )),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Soft bottom seam blend into CinematicFooter */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 sm:h-36"
          style={{
            background:
              'linear-gradient(180deg, rgba(217, 221, 230, 0) 0%, rgba(217, 221, 230, 0.58) 55%, rgba(217, 221, 230, 0.96) 90%, #d9dde6 100%)',
          }}
        />
      </section>
    </main>
  );
}
