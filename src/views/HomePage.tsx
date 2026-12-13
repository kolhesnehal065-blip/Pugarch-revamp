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
import { SmoothReveal } from '../components/SmoothReveal';
import { SplitHeadline } from '../components/SplitHeadline';
import { TiltCard } from '../components/TiltCard';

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
      <section id="home-about" className="scroll-mt-20 relative overflow-hidden py-20 bg-slate-50/70 border-t border-slate-200/80">
        <SmoothReveal className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <AboutPartnerShowcase />

          <MissionVisionValues />
        </SmoothReveal>
      </section>

      {/* HOME SECTION 3: OUR SERVICES (FULL-BLEED 100VH FIRST-PERSON POV) */}
      <section id="home-services" className="scroll-mt-20 relative w-full bg-[#FAFAFC] border-t border-slate-200/80">
        <OurServicesShowcase />
      </section>

      {/* HOME SECTION 3B / OUR PRODUCTS: FACILITY & FIELD MANAGEMENT SOLUTIONS */}
      <section className="py-20 overflow-x-clip bg-slate-50/70 border-t border-slate-200/80">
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

      {/* HOME SECTION 5: INDUSTRIES WE SERVE */}
      <section className="py-20 bg-slate-50/70 border-t border-slate-200/80">
        <SmoothReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-mono font-semibold text-[#5D297D]">
              05. Sector Deployments
            </div>
            <SplitHeadline
              as="h2"
              className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="bg-gradient-to-r from-[#BC1823] to-[#5D297D] bg-clip-text text-transparent">
                Industries
              </span>{' '}
              We Serve
            </SplitHeadline>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Our solutions span across diverse industries, empowering businesses to operate smarter,
              faster, and more efficiently.
            </p>
          </div>

          <div className="bento-spotlight-grid grid grid-cols-2 md:grid-cols-4 gap-5 items-stretch">
            {(
              [
                {
                  name: 'Government',
                  subtitle: 'Public portals & GIS telemetry',
                  accent: 'blue',
                  proto: 'jsgsmile' as PrototypeKey,
                  icon: (
                    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 14L18 6l13 8H5z" />
                      <path strokeLinecap="round" d="M8 14v12M14 14v12M22 14v12M28 14v12M4 26h28M3 30h30" />
                    </svg>
                  ),
                },
                {
                  name: 'School',
                  subtitle: 'Campus workflows & parent alerts',
                  accent: 'red',
                  proto: 'ems' as PrototypeKey,
                  icon: (
                    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 6v4m0-4h5l-1 2.5 1 2.5h-5" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l7-5 7 5v14H11V16z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h6v10H5V20zm20 0h6v10h-6V20z" />
                      <circle cx="18" cy="18" r="2" />
                      <path strokeLinecap="round" d="M16 30v-5h4v5" />
                    </svg>
                  ),
                },
                {
                  name: 'Mining',
                  subtitle: 'Site geofencing & safety logs',
                  accent: 'blue',
                  proto: 'fsm' as PrototypeKey,
                  icon: (
                    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 29L18 11l11 18H7z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 29l4-8 4 8M23 11V7h6v12" />
                      <circle cx="26" cy="11" r="1.8" />
                      <path strokeLinecap="round" d="M5 29h26" />
                    </svg>
                  ),
                },
                {
                  name: 'FMCG',
                  subtitle: 'Beat routes & offline order sync',
                  accent: 'red',
                  proto: 'fsm' as PrototypeKey,
                  icon: (
                    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h4l3 14h16l3-10H9" />
                      <circle cx="13" cy="27" r="2.2" />
                      <circle cx="25" cy="27" r="2.2" />
                      <path strokeLinecap="round" d="M13 15h11" />
                    </svg>
                  ),
                },
                {
                  name: 'Security Guard',
                  subtitle: 'AI Face-ID & 100m perimeter check',
                  accent: 'red',
                  proto: 'ems' as PrototypeKey,
                  icon: (
                    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 4l11 4.5v8.8c0 7.2-4.6 12.7-11 14.7-6.4-2-11-7.5-11-14.7V8.5L18 4z" />
                      <circle cx="18" cy="14" r="3" />
                      <path strokeLinecap="round" d="M13 23c1.2-2.4 3.1-3.5 5-3.5s3.8 1.1 5 3.5" />
                    </svg>
                  ),
                },
                {
                  name: 'Facility Management',
                  subtitle: 'QR equipment & SLA maintenance',
                  accent: 'blue',
                  proto: 'facility' as PrototypeKey,
                  icon: (
                    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
                      <rect x="6" y="7" width="24" height="22" rx="3" />
                      <path strokeLinecap="round" d="M6 13h24M12 10h2M22 10h2" />
                      <circle cx="18" cy="21" r="3.2" />
                      <path strokeLinecap="round" d="M18 16v1.5M18 24.5V26M13 21h1.5M21.5 21H23" />
                    </svg>
                  ),
                },
                {
                  name: 'Agriculture',
                  subtitle: 'Field data & spatial KML maps',
                  accent: 'red',
                  proto: 'forest' as PrototypeKey,
                  icon: (
                    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 22V11c0-3.5 3-5.5 7-5 0 4-2.5 7-7 7" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 15c-4 0-6.5-2.5-6.5-6 3.8-.5 6.5 1.5 6.5 6z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 26h14c2.5 0 4.5-1.5 6.5-3.5-1.8-.8-4-.5-6.5.5H15c-2.5 0-5 1-8 3z" />
                    </svg>
                  ),
                },
                {
                  name: 'Logistics',
                  subtitle: 'GPS fleet beats & dispatch alerts',
                  accent: 'blue',
                  proto: 'fsm' as PrototypeKey,
                  icon: (
                    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 10h12v13H11V10zm12 4h5l3 4v5h-8v-9z" />
                      <circle cx="15" cy="26" r="2.3" />
                      <circle cx="27" cy="26" r="2.3" />
                      <path strokeLinecap="round" d="M4 14h5M3 18h6M5 22h4" />
                    </svg>
                  ),
                },
              ] as const
            ).map((sector) => (
              <TiltCard
                key={sector.name}
                cursorPill="explore"
                onClick={() => {
                  onSelectPrototype(sector.proto);
                  onNavigate('work');
                }}
                className="p-6 rounded-3xl glass-card-elevated hover:border-[#5D297D]/40 flex flex-col items-center text-center group cursor-pointer transition-all h-full"
              >
                <div className="tilt-inner flex flex-col items-center justify-between h-full">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-105 ${
                        sector.accent === 'red'
                          ? 'bg-[#FDF2F3] text-[#BC1823]'
                          : 'bg-[#F5F0F9] text-[#5D297D]'
                      }`}
                    >
                      {sector.icon}
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900 group-hover:text-[#5D297D] transition-colors">
                      {sector.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{sector.subtitle}</p>
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-[#5D297D] mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore Solution →
                  </span>
                </div>
              </TiltCard>
            ))}
          </div>
        </SmoothReveal>
      </section>

      {/* HOME SECTION 6: OUR CLIENTS */}
      <section id="home-clients" className="scroll-mt-20 py-12 bg-white/75 border-t border-slate-200/80 overflow-hidden">
        <SmoothReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-7">
            <div className="text-xs font-mono font-semibold text-[#BC1823]">
              06. Trusted Collaborations
            </div>
            <h2
              className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Our{' '}
              <span className="bg-gradient-to-r from-[#BC1823] to-[#5D297D] bg-clip-text text-transparent">
                Clients
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              We&apos;re proud to collaborate with industry-leading organizations that trust us to deliver
              innovation and results.
            </p>
          </div>

          <div className="marquee-wrapper marquee-fade-mask relative overflow-hidden py-4 -mx-4 sm:-mx-6 lg:-mx-8">
            <div className="marquee-track-left gap-8 sm:gap-10 items-center">
              {[0, 1].flatMap((loopIdx) =>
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
                    key={`${client.id}-${loopIdx}`}
                    title={client.name}
                    aria-label={client.name}
                    style={{ animationDelay: `${(idx % 6) * 0.35}s` }}
                    className="client-logo-float group shrink-0 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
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
          </div>
        </SmoothReveal>
      </section>
    </main>
  );
}
