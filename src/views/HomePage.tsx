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
    <main className="relative z-10">
      {/* Hero Section: Light UI Architectural Canvas & Tactile Foreground */}
      <HeroArchitecturalSection
        onNavigate={onNavigate}
        onExploreSolutions={() => scrollToSection('home-services')}
      />

      {/* HOME SECTION 2: ABOUT US & MISSION / VISION / VALUES */}
      <section id="home-about" className="scroll-mt-20 relative overflow-hidden py-14 sm:py-20 bg-slate-50/70 border-t border-slate-200/80">
        <SmoothReveal className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          <AboutPartnerShowcase />

          <MissionVisionValues />
        </SmoothReveal>
      </section>

      {/* HOME SECTION 3: OUR SERVICES (FULL-BLEED 100VH FIRST-PERSON POV) */}
      <section id="home-services" className="scroll-mt-20 relative w-full bg-[#FAFAFC] border-t border-slate-200/80">
        <OurServicesShowcase />
      </section>

      {/* HOME SECTION 3B / OUR PRODUCTS: FACILITY & FIELD MANAGEMENT SOLUTIONS */}
      <section id="home-products" className="scroll-mt-20 py-14 sm:py-20 overflow-x-clip bg-slate-50/70 border-t border-slate-200/80">
        <SmoothReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

      {/* HOME SECTION 4: LIVE PROJECTS */}
      <section className="py-14 bg-white/75 border-t border-slate-200/80">
        <SmoothReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Live Deployed Projects Directory */}
          <LiveProjectsShowcase
            onNavigate={onNavigate}
            onOpenSandbox={(proto) => {
              onSelectPrototype(proto);
              onNavigate('work');
            }}
          />
        </SmoothReveal>
      </section>

      {/* HOME SECTION 5: INDUSTRIES WE SERVE (Live Sector Telemetry & Neural Circuit Grid) */}
      <SectorTelemetryGrid />

      {/* HOME SECTION 6: OUR CLIENTS */}
      <section id="home-clients" className="scroll-mt-20 py-12 bg-white/75 border-t border-slate-200/80 overflow-x-clip">
        <SmoothReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerReveal className="text-center max-w-2xl mx-auto mb-7" stagger={0.1}>
            <div data-reveal className="text-xs font-mono font-semibold text-[#DC2626]">
              06. Trusted Collaborations
            </div>
            <SplitHeadline
              as="h2"
              mode="words"
              className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Our{' '}
              <span className="bg-gradient-to-r from-[#DC2626] to-[#2563EB] bg-clip-text text-transparent">
                Clients
              </span>
            </SplitHeadline>
            <p data-reveal className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              We&apos;re proud to collaborate with industry-leading organizations that trust us to deliver
              innovation and results.
            </p>
          </StaggerReveal>
        </SmoothReveal>

        <div className="marquee-wrapper relative w-full overflow-hidden py-4">
          <div className="marquee-track-left flex items-center" style={{ animationDuration: '32s' }}>
            {[0, 1].map((halfIdx) => (
              <div
                key={`half-${halfIdx}`}
                aria-hidden={halfIdx === 1}
                className="flex shrink-0 items-center gap-8 sm:gap-12 lg:gap-16 pr-8 sm:pr-12 lg:pr-16"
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
                      style={{ animationDelay: `${(idx % 6) * 0.35}s` }}
                      className="client-logo-float group shrink-0 w-14 h-14 sm:w-18 sm:h-18 lg:w-20 lg:h-20 flex items-center justify-center"
                    >
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
