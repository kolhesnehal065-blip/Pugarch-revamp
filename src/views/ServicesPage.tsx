'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import { RouteKey, ServiceItem, SERVICES_LIST } from '../data/pugarchData';
import { ServiceDetailModal } from '../components/ServiceDetailModal';

interface ServicesPageProps {
  onNavigate: (route: RouteKey) => void;
}

const SERVICE_ICONS = [Code2, Smartphone, Cloud, Compass, Users, Cpu];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Consultation',
    desc: 'Initial discovery & brief',
    detail:
      'We align on business goals, user workflows, technical constraints, and success metrics to define a clear project scope.',
    deliverables: ['Stakeholder discovery', 'Scope & feasibility brief', 'Timeline & budget estimate'],
  },
  {
    num: '02',
    title: 'Architecture',
    desc: 'System & UX blueprint',
    detail:
      'Our architects and designers craft the system topology, database schema, API contracts, and interactive UI/UX wireframes.',
    deliverables: ['System & cloud blueprint', 'Interactive UI/UX prototypes', 'Security & data model'],
  },
  {
    num: '03',
    title: 'Development',
    desc: 'Agile sprint delivery',
    detail:
      'Cross-functional engineering squads build in 2-week sprints with continuous integration, code reviews, and live staging demos.',
    deliverables: ['2-week sprint releases', 'API & frontend integration', 'Automated unit & E2E tests'],
  },
  {
    num: '04',
    title: 'QA & Launch',
    desc: 'Security & cloud rollout',
    detail:
      'Rigorous performance benchmarking, VAPT security hardening, and zero-downtime production deployment.',
    deliverables: ['Load & security audits', 'Zero-downtime deployment', 'Monitoring & alerting setup'],
  },
  {
    num: '05',
    title: 'Scale',
    desc: '24/7 support & growth',
    detail:
      'Post-launch SLA monitoring, feature iterations, and infrastructure scaling as your user base grows.',
    deliverables: ['24/7 SLA monitoring', 'Performance optimization', 'Continuous feature roadmap'],
  },
];

const EXPERTISE_ITEMS = [
  'Enterprise Web Applications',
  'Offline-First Mobile Apps',
  'GIS & Spatial Intelligence',
  'Cloud Architecture & DevOps',
  'API Gateways & Microservices',
  'UI/UX Design Systems',
  'AI & Predictive Analytics',
  'Legacy System Modernization',
  'Dedicated Engineering Teams',
  'ISO-Certified QA & Security',
  'Real-Time Telemetry & IoT',
  'Government & Civic Portals',
  'Automated CI/CD Pipelines',
  'Data Warehousing & BI',
];

const HANDOVER_POINTS = [
  'Initial concept discovery and stakeholder alignment',
  'Detailed system architecture and technical specifications',
  'Agile sprint execution with transparent milestone demos',
  'Automated testing, security audits, and cloud hardening',
  'Final handover with full documentation and team training',
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <main className="relative z-10 bg-[#FAF7F2] text-[#1A1115] overflow-hidden">
      {/* 1. Hero Banner */}
      <section className="relative bg-[#23121B] text-[#FAF7F2] py-12 sm:py-16 overflow-hidden border-b border-[#D8C79F]/30">
        <img
          src="/images/services-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(35, 18, 27, 0.72) 0%, rgba(35, 18, 27, 0.62) 50%, rgba(35, 18, 27, 0.82) 100%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#EADCB9]">
            Our Offerings
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-white">
            Services
          </h1>
          <p className="text-sm sm:text-base text-[#CBBBAE] max-w-2xl mx-auto pt-1">
            End-to-end digital product engineering, cloud operations, and enterprise technology consultancy.
          </p>
        </div>
      </section>

      {/* 2. What We Offer — 2x2 Core Services Grid */}
      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
          <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5F1536]">
            What We Offer
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1115] tracking-tight">
            Comprehensive Technology{' '}
            <span className="text-[#5F1536]">Solutions</span>
          </h2>
          <p className="text-sm sm:text-base text-[#5C4B51] leading-relaxed">
            From concept to deployment, we deliver a full spectrum of software engineering and cloud services tailored to your mission.
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth">
          {SERVICES_LIST.slice(0, 4).map((svc, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <div
                key={svc.index}
                onClick={() => setSelectedService(svc)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedService(svc);
                  }
                }}
                className="shrink-0 w-[85vw] sm:w-[360px] lg:w-[380px] snap-start group relative bg-[#FFFDF9] border border-[#D8C79F]/80 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_8px_30px_-12px_rgba(35,18,27,0.08)] hover:shadow-[0_18px_40px_-14px_rgba(95,21,54,0.18)] hover:border-[#5F1536]/40 transition-all cursor-pointer overflow-hidden"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#EADCB9]/50 border border-[#D8C79F] text-[#5F1536] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#1A1115] group-hover:text-[#5F1536] transition-colors mb-2.5">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C4B51] leading-relaxed mb-4">
                    {svc.description}
                  </p>

                  <ul className="space-y-1.5 text-xs text-[#3B2A30] mb-5">
                    {svc.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[#5F1536] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 flex items-center justify-between text-[11px] font-mono text-[#7A686E]">
                  <span className="truncate">{svc.tags.join(' · ')}</span>
                  <span className="text-[#5F1536] font-semibold shrink-0">Details →</span>
                </div>

                {/* Bottom accent bar matching reference */}
                <div className="absolute bottom-0 inset-x-0 h-1.5 bg-[#5F1536]/85 group-hover:bg-[#5F1536] transition-colors" />
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Project Journey Band */}
      <section className="bg-[#3F0D23] text-[#FAF7F2] py-10 sm:py-12 border-y border-[#D8C79F]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-1.5 mb-8">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#EADCB9]">
              Our Process
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Project Journey
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 sm:gap-4 relative">
            {PROCESS_STEPS.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  className="relative flex flex-col items-center text-center cursor-pointer group focus:outline-none"
                >
                  {i < PROCESS_STEPS.length - 1 && (
                    <div
                      className="hidden sm:block absolute top-6 left-[60%] w-[80%] h-px bg-[#EADCB9]/35"
                      aria-hidden="true"
                    />
                  )}
                  <div
                    className={`relative z-10 w-12 h-12 rounded-full border font-display font-bold text-sm flex items-center justify-center mb-3 transition-all ${
                      isActive
                        ? 'bg-[#EADCB9] text-[#23121B] border-[#EADCB9] scale-105 shadow-md'
                        : 'border-[#EADCB9]/60 bg-[#23121B]/50 text-[#EADCB9] group-hover:border-[#EADCB9] group-hover:bg-[#23121B]/80'
                    }`}
                  >
                    {step.num}
                  </div>
                  <div
                    className={`font-semibold text-sm transition-colors ${
                      isActive ? 'text-[#EADCB9]' : 'text-white'
                    }`}
                  >
                    {step.title}
                  </div>
                  <div className="text-xs text-[#EADCB9]/80 mt-0.5">{step.desc}</div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-[#23121B]/55 border border-[#EADCB9]/25 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#EADCB9]">
                Step {PROCESS_STEPS[activeStep].num} · {PROCESS_STEPS[activeStep].title}
              </div>
              <p className="text-xs sm:text-sm text-[#FAF7F2]/90 leading-relaxed">
                {PROCESS_STEPS[activeStep].detail}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {PROCESS_STEPS[activeStep].deliverables.map((d) => (
                <span
                  key={d}
                  className="px-3 py-1 rounded-full bg-[#3F0D23] border border-[#EADCB9]/30 text-[11px] text-[#EADCB9]"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Expertise — 2-Column Capability Rows */}
      <section className="py-10 sm:py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-7 sm:mb-8">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1115]">
            Our <span className="text-[#5F1536]">Expertise</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {EXPERTISE_ITEMS.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#D8C79F]/80 shadow-2xs"
            >
              <span className="w-6 h-6 rounded-full bg-[#EADCB9]/60 text-[#5F1536] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#1A1115]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Process Detail Split Section */}
      <section className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#D8C79F]/50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5F1536]">
              Our Process
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1A1115] leading-tight">
              Project Journey: From First Idea to Final Handover
            </h2>
            <p className="text-sm text-[#5C4B51] leading-relaxed">
              Every successful platform begins with a clear architecture and ends with reliable production operations. Our structured delivery ensures your vision is built with precision, security, and maintainability.
            </p>
            <ul className="space-y-2 pt-2">
              {HANDOVER_POINTS.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3B2A30]">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#5F1536] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#23121B] text-[#FAF7F2] p-7 sm:p-9 border border-[#D8C79F]/40 shadow-[0_20px_50px_-14px_rgba(35,18,27,0.28)] space-y-5">
              <div className="flex items-center justify-between border-b border-[#EADCB9]/20 pb-4">
                <div className="flex items-center gap-2.5">
                  <Layers className="w-5 h-5 text-[#EADCB9]" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#EADCB9]">
                    Delivery Blueprint
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#5F1536] text-[#EADCB9]">
                  ISO-Certified
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-white/5 border border-[#EADCB9]/15">
                  <div className="text-[#EADCB9] font-semibold mb-1">Sprint Cadence</div>
                  <div className="text-[#CBBBAE]">2-week iterative releases with live staging previews</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-[#EADCB9]/15">
                  <div className="text-[#EADCB9] font-semibold mb-1">Quality Gates</div>
                  <div className="text-[#CBBBAE]">Automated testing, code review & security scans</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Engineering Excellence Split Band */}
      <section className="bg-[#3F0D23] text-[#FAF7F2] py-12 sm:py-16 border-t border-[#D8C79F]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#23121B]/60 border border-[#EADCB9]/30 p-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#EADCB9]/15 border border-[#EADCB9]/40 flex items-center justify-center text-[#EADCB9]">
                  <ShieldCheck className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="font-display font-bold text-xl text-white">
                  Built for Mission-Critical Scale
                </div>
                <p className="text-xs text-[#CBBBAE] leading-relaxed">
                  Offline-first field systems, GIS intelligence, and high-availability cloud backends trusted by public and private sector leaders.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('talk-to-us')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EADCB9] text-[#23121B] text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#EADCB9]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Engineering Excellence</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">
                Where Creativity Meets Precision
              </h2>
              <p className="text-sm text-[#EADCB9]/90 leading-relaxed max-w-xl">
                Our engineering philosophy blends thoughtful product design with deep technical rigor—building software that looks refined, performs reliably, and scales effortlessly.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {[
                  { value: '300+', label: 'Projects Delivered' },
                  { value: '15+', label: 'Years Experience' },
                  { value: '100%', label: 'Client Satisfaction' },
                  { value: '50+', label: 'Certified Engineers' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#EADCB9]/35 bg-[#23121B]/35 px-5 py-4 text-center"
                  >
                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#EADCB9]/85 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onNavigate={onNavigate}
      />
    </main>
  );
}
