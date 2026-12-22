'use client';

import { useRef } from 'react';
import {
  PrototypeKey,
  RouteKey,
} from '../data/pugarchData';
import { CinematicJourney } from '../components/journey/CinematicJourney';
import { FloatingCubes, StudioBackdrop } from '../components/motion/StudioBackdrop';
import { ORGANISATION_JSON_LD } from '../data/organisationJsonLd';
import { ProductShowcases } from '../components/ProductShowcases';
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
        className="relative scroll-mt-20 py-14 sm:py-20 overflow-x-clip bg-gradient-to-b from-[#DFE2E7] via-[#E2E4E9] to-[#E5E7EC]"
      >
        <StudioBackdrop variant="ribbon" targetRef={productsRef} />
        <StudioBackdrop variant="grid" />
        <FloatingCubes targetRef={productsRef} />
        <SmoothReveal className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductShowcases
            onOpenSandbox={(proto) => {
              onSelectPrototype(proto);
              onNavigate('work');
            }}
            onNavigate={onNavigate}
            sectionLabel="03. Company Product Suite"
          />
        </SmoothReveal>
      </section>

      {/* OUR CLIENTS (Positioned Above Footer) */}
      <section
        id="home-clients"
        ref={clientsRef}
        className="relative scroll-mt-20 py-14 bg-gradient-to-b from-[#E5E7EC] via-[#ECEEF2] to-[#E5E7EC] overflow-x-clip"
      >
        <StudioBackdrop variant="ribbon" targetRef={clientsRef} />
        <StudioBackdrop variant="slabs" />
        <FloatingCubes targetRef={clientsRef} />
        <SmoothReveal className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerReveal
            className="text-center max-w-2xl mx-auto mb-8"
            stagger={0.1}
          >
            <div
              data-reveal
              className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#52525B]"
            >
              05. Trusted Collaborations
            </div>

            <SplitHeadline
              as="h2"
              mode="words"
              className="font-bold text-3xl sm:text-4xl text-[#18181B] mt-2 tracking-tight"
              style={{ textWrap: 'balance', fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
            >
              Our{' '}
              <span className="font-light text-[#52525B] px-1">
                Clients
              </span>
            </SplitHeadline>

            <p
              data-reveal
              className="text-sm sm:text-base text-[#52525B] mt-3 leading-relaxed"
            >
              We&apos;re proud to collaborate with industry-leading organizations that trust us to deliver
              innovation and results.
            </p>
          </StaggerReveal>
        </SmoothReveal>

        {/* Client Logo Marquee */}
        <div className="relative w-full pt-4 pb-2 overflow-hidden">
          <div className="marquee-wrapper relative z-10 w-full overflow-hidden py-3">
            <div
              className="marquee-track-left flex items-center"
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
                        className="client-ribbon-item group shrink-0 w-14 h-14 sm:w-18 sm:h-18 lg:w-20 lg:h-20 flex items-center justify-center"
                      >
                        <img
                          src={client.logo}
                          alt={`${client.name} logo`}
                          loading="lazy"
                          className="w-full h-full object-contain mix-blend-multiply opacity-90 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"
                        />
                      </div>
                    )),
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Monochrome Animated Ribbon */}
          <div
            className="relative w-full h-10 mt-3 overflow-hidden"
            aria-hidden="true"
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[200%] flex items-center svg-ribbon-flow">
              {[0, 1].map((waveIdx) => (
                <svg
                  key={`ribbon-${waveIdx}`}
                  viewBox="0 0 1440 48"
                  preserveAspectRatio="none"
                  className="w-1/2 h-10 shrink-0"
                >
                  <path
                    d="M0,24 C180,6 360,42 540,24 C720,6 900,42 1080,24 C1260,6 1350,34 1440,24"
                    fill="none"
                    stroke="#D4D4D8"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  <path
                    d="M0,24 C180,6 360,42 540,24 C720,6 900,42 1080,24 C1260,6 1350,34 1440,24"
                    fill="none"
                    stroke="#52525B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  <path
                    d="M0,24 C180,6 360,42 540,24 C720,6 900,42 1080,24 C1260,6 1350,34 1440,24"
                    fill="none"
                    stroke="#A1A1AA"
                    strokeWidth="3"
                    strokeDasharray="48 72"
                    strokeLinecap="round"
                    className="burgundy-ribbon-dash"
                  />
                </svg>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
