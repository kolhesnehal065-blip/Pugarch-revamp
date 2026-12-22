'use client';

import {
  PrototypeKey,
  RouteKey,
} from '../data/pugarchData';
import { AboutPartnerShowcase } from '../components/AboutPartnerShowcase';
import { HeroArchitecturalSection } from '../components/HeroArchitecturalSection';
import { LiveProjectsShowcase } from '../components/LiveProjectsShowcase';
import { MissionVisionValues } from '../components/MissionVisionValues';
import { OurServicesShowcase } from '../components/OurServicesShowcase';
import { ProductShowcases } from '../components/ProductShowcases';
import { SectorTelemetryGrid } from '../components/SectorTelemetryGrid';
import { SmoothReveal } from '../components/SmoothReveal';
import { SplitHeadline } from '../components/SplitHeadline';
import { StaggerReveal } from '../components/StaggerReveal';

interface HomePageProps {
  onNavigate: (route: RouteKey) => void;
  onSelectPrototype: (proto: PrototypeKey) => void;
}

export function HomePage({ onNavigate, onSelectPrototype }: HomePageProps) {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <main className="relative z-10 overflow-x-clip">
      {/* Hero Section: Light UI Architectural Canvas & Tactile Foreground */}
      <HeroArchitecturalSection
        onNavigate={onNavigate}
        onExploreSolutions={() => scrollToSection('home-services')}
      />

      {/* HOME SECTION 2: ABOUT US & MISSION / VISION / VALUES */}
      <section id="home-about" className="scroll-mt-20 relative overflow-hidden py-14 sm:py-20 bg-[#F4EFE8]/70 border-t border-[#E8DFD5]">
        <SmoothReveal className="relative z-10 max-w-[1440px] mx-auto px-0 sm:px-6 lg:px-0 space-y-12 sm:space-y-16">
          <AboutPartnerShowcase />

          <MissionVisionValues />
        </SmoothReveal>
      </section>

      {/* HOME SECTION 3: OUR SERVICES (FULL-BLEED 100VH FIRST-PERSON POV) */}
      <section id="home-services" className="scroll-mt-20 relative w-full bg-[#FAF7F2] border-t border-[#E8DFD5]">
        <OurServicesShowcase />
      </section>

      {/* HOME SECTION 3B / OUR PRODUCTS: FACILITY & FIELD MANAGEMENT SOLUTIONS */}
      <section id="home-products" className="scroll-mt-20 py-14 sm:py-20 overflow-x-clip bg-gradient-to-b from-[#FAF6F0] via-[#F2E9DC] to-[#EAE0D0] border-t border-[#E2D4C3]">
        <SmoothReveal className="max-w-[1440px] mx-auto px-0 sm:px-6 lg:px-0">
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

      {/* HOME SECTION 5: OUR CLIENTS */}
      <section id="home-clients" className="scroll-mt-20 py-14 bg-[#FBF8F3] border-t border-[#E8DBC2] overflow-x-clip">
        <SmoothReveal className="max-w-[1440px] mx-auto px-0 sm:px-6 lg:px-0">
          <StaggerReveal className="text-center max-w-2xl mx-auto mb-8" stagger={0.1}>
            <div data-reveal className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#5F1536]">
              05. Trusted Collaborations
            </div>
            <SplitHeadline
              as="h2"
              mode="words"
              className="font-display font-bold text-3xl sm:text-4xl text-[#23121B] mt-2 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Our{' '}
              <span className="font-script font-normal text-4xl sm:text-5xl text-[#5F1536] px-1">
                Clients
              </span>
            </SplitHeadline>
            <p data-reveal className="text-sm sm:text-base text-[#6E5A52] mt-3 leading-relaxed">
              We&apos;re proud to collaborate with industry-leading organizations that trust us to deliver
              innovation and results.
            </p>
          </StaggerReveal>
        </SmoothReveal>

        {/* Client Logo Marquee + Movable Burgundy Wave Line Outside Logos */}
        <div className="relative w-full pt-4 pb-2 overflow-hidden">
          {/* Smoothly Scrolling Client Logos */}
          <div className="marquee-wrapper relative z-10 w-full overflow-hidden py-3">
            <div className="marquee-track-left flex items-center" style={{ animationDuration: '36s' }}>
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

          {/* Movable Flowing Burgundy Ribbon Line Outside (Below) Logos */}
          <div className="relative w-full h-10 mt-3 overflow-hidden" aria-hidden="true">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[200%] flex items-center svg-ribbon-flow">
              {[0, 1].map((waveIdx) => (
                <svg
                  key={`burgundy-ribbon-${waveIdx}`}
                  viewBox="0 0 1440 48"
                  preserveAspectRatio="none"
                  className="w-1/2 h-10 shrink-0"
                >
                  {/* Soft Champagne Under-Ribbon */}
                  <path
                    d="M0,24 C180,6 360,42 540,24 C720,6 900,42 1080,24 C1260,6 1350,34 1440,24"
                    fill="none"
                    stroke="#EADCB9"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* Primary Movable Burgundy Wave Line */}
                  <path
                    d="M0,24 C180,6 360,42 540,24 C720,6 900,42 1080,24 C1260,6 1350,34 1440,24"
                    fill="none"
                    stroke="#5F1536"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Animated Traveling Burgundy Highlight Dash */}
                  <path
                    d="M0,24 C180,6 360,42 540,24 C720,6 900,42 1080,24 C1260,6 1350,34 1440,24"
                    fill="none"
                    stroke="#8E2952"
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

      {/* HOME SECTION 6: INDUSTRIES WE SERVE (Live Sector Telemetry & Neural Circuit Grid) */}
      <SectorTelemetryGrid />

      {/* HOME SECTION 7: LIVE PROJECTS (Before Footer) */}
      <section className="py-10 sm:py-14 lg:py-20 bg-gradient-to-b from-[#FAF5EC] via-[#F6EEE0] to-[#F2E7D4] border-t border-[#E8DBC5]">
        <SmoothReveal className="w-full max-w-[1440px] mx-auto px-0 sm:px-6 lg:px-0">
          <LiveProjectsShowcase
            onNavigate={onNavigate}
            onOpenSandbox={(proto) => {
              onSelectPrototype(proto);
              onNavigate('work');
            }}
          />
        </SmoothReveal>
      </section>
    </main>
  );
}
