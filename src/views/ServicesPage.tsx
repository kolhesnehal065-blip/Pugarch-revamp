'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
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
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <main className="relative z-10 font-sans studio-bright text-zinc-950 overflow-hidden">
      {/* 1. Full-Bleed Editorial Hero Banner */}
      <section
        aria-label="Our Services Hero"
        className="relative w-full min-h-[280px] sm:min-h-[340px] flex items-center justify-center overflow-hidden bg-zinc-950"
      >
        <img
          src="/images/services-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 opacity-55 grayscale select-none pointer-events-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-900/70 to-zinc-950/90"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_65%)]"
          aria-hidden="true"
        />

        <motion.div className="relative z-10 text-center px-6 py-14 max-w-4xl mx-auto">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400 mb-3">
            Our Offerings
          </p>
          <h1
            style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
            className="text-5xl sm:text-6xl md:text-7xl font-light tracking-[-0.02em] leading-none"
          >
            <span className="text-white">Our </span>
            <span className="text-zinc-400">Services</span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto mt-4 leading-relaxed">
            End-to-end digital product engineering, cloud operations, and enterprise technology consultancy.
          </p>
        </motion.div>
      </section>

      {/* 2. What We Offer — 2x2 Core Services Grid */}
      <section className="py-14 sm:py-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-zinc-500">
            What We Offer
          </p>
          <h2
            style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
            className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.02em] leading-[1.15] text-zinc-950"
          >
            Comprehensive Technology{' '}
            <span className="text-zinc-500">Solutions</span>
          </h2>
          <div className="w-16 h-[1px] bg-zinc-300 mx-auto" />
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed pt-1">
            From concept to deployment, we deliver a full spectrum of software engineering and cloud services tailored to your mission.
          </p>
        </div>

        <div className="marquee-wrapper overflow-hidden py-2">
          <div
            className="marquee-track-left items-stretch gap-6 pr-6"
            style={{ animationDuration: '28s' }}
          >
            {[0, 1].map((dupIdx) =>
              SERVICES_LIST.slice(0, 4).map((svc, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <div
                    key={`${dupIdx}-${svc.index}`}
                    onClick={() => setSelectedService(svc)}
                    role="button"
                    tabIndex={dupIdx === 0 ? 0 : -1}
                    aria-hidden={dupIdx === 1 ? true : undefined}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedService(svc);
                      }
                    }}
                    className="shrink-0 w-[85vw] sm:w-[360px] lg:w-[380px] group relative bg-white/90 backdrop-blur-md border border-zinc-200/90 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_18px_45px_-15px_rgba(9,9,11,0.08)] hover:shadow-[0_24px_54px_-16px_rgba(9,9,11,0.16)] hover:border-zinc-400 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <div className="w-11 h-11 rounded-xl bg-zinc-100 border border-zinc-200 text-zinc-900 group-hover:bg-zinc-950 group-hover:text-white group-hover:border-zinc-950 flex items-center justify-center transition-colors">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-500">
                          {svc.index} · {svc.category}
                        </span>
                      </div>

                      <h3
                        style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                        className="text-xl sm:text-2xl font-medium tracking-[-0.015em] text-zinc-950 mb-2.5"
                      >
                        {svc.title}
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed mb-5">
                        {svc.description}
                      </p>

                      <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 mb-6">
                        {svc.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1 h-1 rounded-full bg-zinc-900 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-zinc-200/80 flex items-center justify-between gap-3 text-[11px] font-mono text-zinc-500">
                      <span className="truncate">{svc.tags.join(' · ')}</span>
                      <span className="inline-flex items-center gap-1 text-zinc-950 font-semibold shrink-0 group-hover:translate-x-0.5 transition-transform">
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Bottom monochrome accent bar matching editorial cards */}
                    <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-zinc-900 via-zinc-600 to-zinc-800 opacity-85 group-hover:opacity-100 transition-opacity" />
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* 3. Project Journey Monochrome Dark Band */}
      <section className="w-full bg-zinc-950 text-white py-14 sm:py-20 border-y border-zinc-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10 sm:mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-zinc-400">
              Our Process
            </p>
            <h2
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.02em] text-white"
            >
              Project <span className="text-zinc-400">Journey</span>
            </h2>
            <div className="w-16 h-[1px] bg-zinc-700 mx-auto" />
          </div>

          <div className="max-w-6xl mx-auto">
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
                        className="hidden sm:block absolute top-6 left-[60%] w-[80%] h-px bg-zinc-700/70"
                        aria-hidden="true"
                      />
                    )}
                    <div
                      className={`relative z-10 w-12 h-12 rounded-full border font-mono font-semibold text-xs flex items-center justify-center mb-3 transition-all ${
                        isActive
                          ? 'bg-white text-zinc-950 border-white scale-105 shadow-md'
                          : 'border-zinc-700 bg-zinc-900 text-zinc-400 group-hover:border-zinc-400 group-hover:text-white'
                      }`}
                    >
                      {step.num}
                    </div>
                    <div
                      className={`font-medium text-sm transition-colors ${
                        isActive ? 'text-white' : 'text-zinc-300 group-hover:text-white'
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="text-xs text-zinc-400 mt-0.5">{step.desc}</div>
                  </button>
                );
              })}
            </div>

            <div className="mt-10 rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-900/90 to-zinc-800/80 border border-zinc-800 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)]">
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-400">
                  Step {PROCESS_STEPS[activeStep].num} · {PROCESS_STEPS[activeStep].title}
                </div>
                <p className="text-sm text-zinc-200 leading-relaxed">
                  {PROCESS_STEPS[activeStep].detail}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {PROCESS_STEPS[activeStep].deliverables.map((d) => (
                  <span
                    key={d}
                    className="px-3.5 py-1.5 rounded-full bg-zinc-950/80 border border-zinc-700 text-xs text-zinc-200"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Expertise — 2-Column Capability Rows */}
      <section className="py-14 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-zinc-500">
            Capabilities
          </p>
          <h2
            style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
            className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.02em] text-zinc-950"
          >
            Our <span className="text-zinc-500">Expertise</span>
          </h2>
          <div className="w-16 h-[1px] bg-zinc-300 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {EXPERTISE_ITEMS.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3.5 px-4 py-3 rounded-xl bg-white/90 backdrop-blur-md border border-zinc-200/90 shadow-[0_8px_24px_-12px_rgba(9,9,11,0.08)] hover:border-zinc-400 transition-colors"
            >
              <span className="w-6 h-6 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-900 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-zinc-900">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Process Detail Split Section (Matching Editorial Framed Cards) */}
      <section className="py-14 sm:py-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-300/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-zinc-500">
              Our Process
            </p>
            <h2
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.02em] leading-[1.15] text-zinc-950"
            >
              Project Journey:{' '}
              <span className="text-zinc-500">From First Idea to Final Handover</span>
            </h2>
            <div className="w-16 h-[1px] bg-zinc-300" />
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed pt-1">
              Every successful platform begins with a clear architecture and ends with reliable production operations. Our structured delivery ensures your vision is built with precision, security, and maintainability.
            </p>
            <ul className="space-y-2.5 pt-2">
              {HANDOVER_POINTS.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-900 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="p-3 rounded-[28px] border border-zinc-200 bg-zinc-50/80 shadow-[0_18px_45px_-15px_rgba(9,9,11,0.08)]">
              <div className="rounded-[20px] bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 text-white p-7 sm:p-9 space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                      Delivery Blueprint
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-zinc-200">
                    ISO-Certified
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                    <div className="text-white font-semibold">Sprint Cadence</div>
                    <div className="text-zinc-300 leading-relaxed">
                      2-week iterative releases with live staging previews
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                    <div className="text-white font-semibold">Quality Gates</div>
                    <div className="text-zinc-300 leading-relaxed">
                      Automated testing, code review &amp; security scans
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Engineering Excellence Split Band */}
      <section className="w-full bg-zinc-950 text-white py-14 sm:py-20 border-t border-zinc-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800/90 border border-zinc-800 p-8 sm:p-10 text-center space-y-5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)]">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white">
                  <ShieldCheck className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3
                  style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                  className="text-xl sm:text-2xl font-medium text-white tracking-tight"
                >
                  Built for Mission-Critical Scale
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  Offline-first field systems, GIS intelligence, and high-availability cloud backends trusted by public and private sector leaders.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('talk-to-us')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-zinc-400">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Engineering Excellence</span>
              </div>
              <h2
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.02em] text-white leading-[1.15]"
              >
                Where Creativity Meets{' '}
                <span className="text-zinc-400">Precision</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl">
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
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/70 px-5 py-5 text-center"
                  >
                    <div
                      style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                      className="text-2xl sm:text-3xl font-light tracking-tight text-white tabular-nums"
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">{stat.label}</div>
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
