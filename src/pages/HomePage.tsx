import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_VALUES,
  MARQUEE_ITEMS,
  PrototypeKey,
  RouteKey,
  ServiceItem,
  SERVICES_LIST,
} from '../data/pugarchData';
import { HeroMatrix3D } from '../components/HeroMatrix3D';
import { LiveProjectsShowcase } from '../components/LiveProjectsShowcase';
import { ProductShowcases } from '../components/ProductShowcases';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { SmoothReveal } from '../components/SmoothReveal';
import { TiltCard } from '../components/TiltCard';

interface HomePageProps {
  onNavigate: (route: RouteKey) => void;
  onSelectPrototype: (proto: PrototypeKey) => void;
}

export function HomePage({ onNavigate, onSelectPrototype }: HomePageProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

 

  return (
    <main className="relative z-10">
      {/* Hero Section with Light Vision Liquid Flow & Concentric Arch Signal Waves */}
      <section className="relative architectural-grid pt-12 pb-20 lg:pt-16 lg:pb-24 overflow-hidden">
        {/* Concentric Signal Waves (Arch Motif — 1px stroke #5D297D at 7% opacity) */}
        <svg
          viewBox="0 0 1200 640"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {[180, 290, 400, 510, 620].map((r) => (
            <circle
              key={r}
              cx="920"
              cy="300"
              r={r}
              fill="none"
              stroke="#5D297D"
              strokeWidth="1"
              strokeOpacity="0.07"
            />
          ))}
        </svg>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card-elevated text-xs font-medium text-[#525866]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#BC1823] opacity-65" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#BC1823]" />
                </span>
                <span>Nagpur &amp; Mumbai · ISO 9001, 20000-1 &amp; 27001 Certified</span>
              </div>

              <h1
                className="font-display font-bold text-[#181A20] tracking-tight leading-[1.15] max-w-xl"
                style={{ fontSize: 'clamp(2.125rem, 3.8vw, 3rem)', textWrap: 'balance' }}
              >
                Building Intelligent{' '}
                <span className="bg-gradient-to-r from-[#BC1823] to-[#5D297D] bg-clip-text text-transparent">
                  Enterprise &amp; GovTech
                </span>{' '}
                Platforms
              </h1>

              <p className="text-[#525866] text-base sm:text-lg leading-relaxed max-w-[65ch]">
                <strong className="font-semibold text-[#181A20]">{COMPANY_INFO.name}</strong> engineers
                scalable web portals, offline-first field mobility apps, spatial GIS workflows, and
                AI biometric systems built for measurable ground accountability.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl btn-brand-primary text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Live Platforms</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl btn-brand-secondary text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Schedule Consultation</span>
                </button>
              </div>

              {/* Clean Editorial Trust Strip */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-5 border-t border-slate-200/80 max-w-lg">
                <div>
                  <div className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 tabular-nums">
                    5+
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">Flagship Systems</div>
                </div>
                <div className="border-l border-slate-200/80 pl-4 sm:pl-6">
                  <div className="font-display font-extrabold text-xl sm:text-2xl text-[#5D297D] tabular-nums">
                    99.4%
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">Biometric Accuracy</div>
                </div>
                <div className="border-l border-slate-200/80 pl-4 sm:pl-6">
                  <div className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">
                    Triple ISO
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">Security &amp; Quality</div>
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Architectural Showcase */}
            <div className="lg:col-span-6">
              <HeroMatrix3D
                onSelectPrototype={(proto) => {
                  onSelectPrototype(proto);
                  onNavigate('work');
                }}
                onNavigate={onNavigate}
              />
            </div>
          </div>

          {/* Continuous Capability Marquee */}
          <div className="mt-14 glass-card-elevated rounded-2xl overflow-hidden">
            <div className="marquee-wrapper marquee-fade-mask py-3.5 overflow-hidden">
              <div className="marquee-track-left gap-10 text-xs font-semibold tracking-wide text-slate-600 px-4">
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                  <span
                    key={`${item.text}-${idx}`}
                    className={`whitespace-nowrap ${
                      item.tone === 'red'
                        ? 'text-[#BC1823]'
                        : item.tone === 'blue'
                          ? 'text-[#5D297D]'
                          : 'text-slate-700'
                    }`}
                  >
                    {item.text}
                  </span>
                ))}
              </div>
            </div>
          </div>

         
        </div>
      </section>

      {/* HOME SECTION 2: ABOUT PUGARCH OVERVIEW */}
      <section id="home-about" className="scroll-mt-20 relative overflow-hidden py-20 bg-slate-50/70 border-t border-slate-200/80">
        <SmoothReveal className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-mono font-semibold text-[#BC1823]">
                01. About PugArch Technology
              </div>
              <h2
                className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Built for Ground-Level Reliability &amp; Enterprise Scale
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">{COMPANY_INFO.overview}</p>
              <p className="text-slate-600 text-sm leading-relaxed border-t border-slate-200 pt-4">
                <strong className="text-slate-900">Mission:</strong> {COMPANY_INFO.mission}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-2xs"
                >
                  Read Full Company Story →
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {CORE_VALUES.map((val) => (
                <TiltCard
                  key={val.index}
                  className="p-5 rounded-2xl glass-card-elevated h-full overflow-hidden"
                >
                  <div className="tilt-inner">
                    <div
                      className={`h-1 w-10 rounded-full mb-3 ${
                        val.accent === 'red'
                          ? 'bg-gradient-to-r from-[#BC1823] to-[#E51922]'
                          : 'bg-gradient-to-r from-[#5D297D] to-[#3F1A57]'
                      }`}
                      aria-hidden="true"
                    />
                    <div
                      className={`text-xs font-mono font-bold mb-1.5 tabular-nums ${
                        val.accent === 'red' ? 'text-[#BC1823]' : 'text-[#5D297D]'
                      }`}
                    >
                      {val.index}. {val.title}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{val.description}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </SmoothReveal>
      </section>

      {/* HOME SECTION 3: CORE SERVICES & CAPABILITIES */}
      <section id="home-services" className="scroll-mt-20 relative overflow-hidden py-20 bg-white/75 border-t border-slate-200/80">
        <SmoothReveal className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-3xl">
              <div className="text-xs font-mono font-semibold text-[#5D297D]">
                02. Core Engineering Capabilities
              </div>
              <h2
                className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                End-to-End Digital Product Engineering
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                From responsive website engineering and customized web apps to offline-first mobile applications,
                technology consultancy, resource augmentation, and ISO-certified cloud operations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#BC1823] to-[#5D297D] hover:opacity-95 text-white text-xs font-semibold transition-opacity self-start md:self-auto cursor-pointer whitespace-nowrap shrink-0"
            >
              Request Consultation →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SERVICES_LIST.map((svc) => (
              <TiltCard
                key={svc.index}
                onClick={() => setSelectedService(svc)}
                className="p-7 rounded-3xl bg-white border border-slate-200/90 shadow-(--shadow-soft) flex flex-col justify-between h-full cursor-pointer group"
              >
                <div className="tilt-inner flex flex-col justify-between h-full">
                  <div>
                    <div
                      className={`text-xs font-mono font-bold tabular-nums ${
                        svc.accent === 'red' ? 'text-[#BC1823]' : 'text-[#5D297D]'
                      }`}
                    >
                      {svc.index}. {svc.category}
                    </div>
                    <h3 className="font-display font-bold text-xl text-slate-900 mt-2 mb-3 group-hover:text-[#5D297D] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{svc.description}</p>
                    <ul className="space-y-1.5 text-xs text-slate-700 mb-5">
                      {svc.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                    <span className="truncate">{svc.tags.join(' · ')}</span>
                    <span className="text-[#5D297D] font-semibold opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      Details →
                    </span>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </SmoothReveal>
      </section>

      {/* HOME SECTION 3B / OUR PRODUCTS: FACILITY & FIELD MANAGEMENT SOLUTIONS */}
      <section className="py-20 bg-slate-50/70 border-t border-slate-200/80">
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
      <section className="py-20 bg-white/75 border-t border-slate-200/80">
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
            <h2
              className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="bg-gradient-to-r from-[#BC1823] to-[#5D297D] bg-clip-text text-transparent">
                Industries
              </span>{' '}
              We Serve
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Our solutions span across diverse industries, empowering businesses to operate smarter,
              faster, and more efficiently.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 items-stretch">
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

          <div className="marquee-wrapper marquee-fade-mask relative overflow-hidden py-2 -mx-4 sm:-mx-6 lg:-mx-8">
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
                ].map((client) => (
                  <div
                    key={`${client.id}-${loopIdx}`}
                    title={client.name}
                    aria-label={client.name}
                    className="group shrink-0 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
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
      {/* Interactive Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onNavigate={onNavigate}
      />
    </main>
  );
}
