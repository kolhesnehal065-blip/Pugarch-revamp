'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <main className="relative z-10 bg-gradient-to-b from-[#f4f5f8] via-[#eef0f5] to-[#d9dde6] text-zinc-950 overflow-x-clip">
      {/* 1. Hero Banner */}
      <section className="relative bg-[#08080a] text-white py-14 sm:py-20 overflow-hidden border-b border-white/10">
        <img
          src="/images/services-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35 grayscale"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(8, 8, 10, 0.78) 0%, rgba(8, 8, 10, 0.68) 50%, rgba(8, 8, 10, 0.92) 100%)',
          }}
        />
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3"
        >
          <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-zinc-400">
            Our Offerings
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-white">
            Services
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto pt-1">
            End-to-end digital product engineering, cloud operations, and enterprise technology consultancy.
          </p>
        </motion.div>
      </section>

      {/* 2. What We Offer — 2x2 Core Services Grid */}
      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
          <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-zinc-500">
            What We Offer
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-zinc-950 tracking-tight">
            Comprehensive Technology{' '}
            <span className="text-zinc-500">Solutions</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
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
                    className="shrink-0 w-[85vw] sm:w-[360px] lg:w-[380px] group relative bg-white border border-zinc-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_8px_30px_-12px_rgba(9,9,11,0.08)] hover:shadow-[0_18px_40px_-14px_rgba(9,9,11,0.16)] hover:border-zinc-400 transition-all cursor-pointer overflow-hidden"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#A1A1AA]/50 border border-[#E4E4E7] text-[#18181B] flex items-center justify-center mb-5">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>

                      <h3 className="font-display font-bold text-lg sm:text-xl text-[#09090B] group-hover:text-[#18181B] transition-colors mb-2.5">
                        {svc.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed mb-4">
                        {svc.description}
                      </p>

                      <ul className="space-y-1.5 text-xs text-[#3B2A30] mb-5">
                        {svc.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#18181B] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 flex items-center justify-between text-[11px] font-mono text-[#7A686E]">
                      <span className="truncate">{svc.tags.join(' · ')}</span>
                      <span className="text-[#18181B] font-semibold shrink-0">Details →</span>
                    </div>

                    {/* Bottom accent bar matching reference */}
                    <div className="absolute bottom-0 inset-x-0 h-1.5 bg-[#18181B]/85 group-hover:bg-[#18181B] transition-colors" />
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* 3. Project Journey Band */}
      <section className="bg-zinc-950 text-white py-12 sm:py-16 border-y border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-1.5 mb-10">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#A1A1AA]">
              Our Process
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Project Journey
            </h2>
          </div>

          <div className="relative grid grid-cols-2 sm:grid-cols-5 gap-6 sm:gap-4">
            {/* Continuous progressive horizontal track (desktop/tablet) */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-6 left-[10%] right-[10%] h-[2px] rounded-full bg-white/15 overflow-hidden"
            >
              <motion.div
                className="h-full w-full origin-left bg-gradient-to-r from-zinc-400 via-white to-white shadow-[0_0_12px_rgba(255,255,255,0.65)]"
                initial={false}
                animate={{
                  scaleX: activeStep / (PROCESS_STEPS.length - 1),
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {PROCESS_STEPS.map((step, i) => {
              const isActive = activeStep === i;
              const isDone = i < activeStep;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  className="relative flex flex-col items-center text-center cursor-pointer group rounded-xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/35"
                >
                  <div className="relative z-10 mb-3 flex h-12 w-12 items-center justify-center">
                    {/* Expanding ambient pulse ring on active step */}
                    {isActive && !reduced && (
                      <motion.span
                        key={`pulse-${activeStep}`}
                        aria-hidden="true"
                        initial={{ scale: 0.9, opacity: 0.55 }}
                        animate={{ scale: 1.55, opacity: 0 }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-full border border-white/60"
                      />
                    )}

                    <motion.div
                      animate={{ scale: isActive ? 1.08 : 1 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                      className={`relative flex h-12 w-12 items-center justify-center rounded-full border font-display font-bold text-sm transition-colors duration-300 ${
                        isActive
                          ? 'bg-white text-zinc-950 border-white shadow-[0_0_24px_rgba(255,255,255,0.35)]'
                          : isDone
                            ? 'bg-zinc-200 text-zinc-950 border-zinc-200'
                            : 'border-zinc-700 bg-zinc-900 text-zinc-400 group-hover:border-zinc-400 group-hover:text-white'
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" /> : step.num}
                    </motion.div>
                  </div>

                  <div
                    className={`font-semibold text-sm transition-colors duration-300 ${
                      isActive ? 'text-white' : isDone ? 'text-zinc-200' : 'text-zinc-400 group-hover:text-white'
                    }`}
                  >
                    {step.title}
                  </div>
                  <div className="text-xs text-[#A1A1AA]/80 mt-0.5">{step.desc}</div>
                </button>
              );
            })}
          </div>

          <div className="relative mt-8 overflow-hidden rounded-2xl bg-[#09090B]/70 border border-white/15">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={reduced ? undefined : { opacity: 0, y: 12 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Step {PROCESS_STEPS[activeStep].num} / 0{PROCESS_STEPS.length} · {PROCESS_STEPS[activeStep].title}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-100 leading-relaxed">
                    {PROCESS_STEPS[activeStep].detail}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  {PROCESS_STEPS[activeStep].deliverables.map((d, di) => (
                    <motion.span
                      key={d}
                      initial={reduced ? undefined : { opacity: 0, y: 6 }}
                      animate={reduced ? undefined : { opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.08 + di * 0.05 }}
                      className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-[11px] text-zinc-300"
                    >
                      {d}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Hairline auto-advance progress bar */}
            {!reduced && (
              <motion.div
                key={`bar-${activeStep}`}
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 3.2, ease: 'linear' }}
                className="h-[2px] w-full origin-left bg-gradient-to-r from-zinc-500 via-white to-white/90"
              />
            )}
          </div>
        </div>
      </section>

      {/* 4. Our Expertise — 2-Column Capability Rows */}
      <section className="py-10 sm:py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-7 sm:mb-8">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#09090B]">
            Our <span className="text-[#18181B]">Expertise</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {EXPERTISE_ITEMS.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7]/80 shadow-2xs"
            >
              <span className="w-6 h-6 rounded-full bg-[#A1A1AA]/60 text-[#18181B] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#09090B]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Process Detail Split Section */}
      <section className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#E4E4E7]/50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#18181B]">
              Our Process
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#09090B] leading-tight">
              Project Journey: From First Idea to Final Handover
            </h2>
            <p className="text-sm text-[#52525B] leading-relaxed">
              Every successful platform begins with a clear architecture and ends with reliable production operations. Our structured delivery ensures your vision is built with precision, security, and maintainability.
            </p>
            <ul className="space-y-2 pt-2">
              {HANDOVER_POINTS.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3B2A30]">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#18181B] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#09090B] text-[#FFFFFF] p-7 sm:p-9 border border-[#E4E4E7]/40 shadow-[0_20px_50px_-14px_rgba(9,9,11,0.28)] space-y-5">
              <div className="flex items-center justify-between border-b border-[#A1A1AA]/20 pb-4">
                <div className="flex items-center gap-2.5">
                  <Layers className="w-5 h-5 text-[#A1A1AA]" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                    Delivery Blueprint
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#18181B] text-[#A1A1AA]">
                  ISO-Certified
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-white/5 border border-[#A1A1AA]/15">
                  <div className="text-[#A1A1AA] font-semibold mb-1">Sprint Cadence</div>
                  <div className="text-[#D4D4D8]">2-week iterative releases with live staging previews</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-[#A1A1AA]/15">
                  <div className="text-[#A1A1AA] font-semibold mb-1">Quality Gates</div>
                  <div className="text-[#D4D4D8]">Automated testing, code review & security scans</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Engineering Excellence Split Band */}
      <section className="bg-[#0B0C0E] text-[#FFFFFF] py-12 sm:py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#09090B]/60 border border-[#A1A1AA]/30 p-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#A1A1AA]/15 border border-[#A1A1AA]/40 flex items-center justify-center text-[#A1A1AA]">
                  <ShieldCheck className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="font-display font-bold text-xl text-white">
                  Built for Mission-Critical Scale
                </div>
                <p className="text-xs text-[#D4D4D8] leading-relaxed">
                  Offline-first field systems, GIS intelligence, and high-availability cloud backends trusted by public and private sector leaders.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('talk-to-us')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A1A1AA] text-[#09090B] text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#A1A1AA]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Engineering Excellence</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">
                Where Creativity Meets Precision
              </h2>
              <p className="text-sm text-[#A1A1AA]/90 leading-relaxed max-w-xl">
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
                    className="rounded-xl border border-[#A1A1AA]/35 bg-[#09090B]/35 px-5 py-4 text-center"
                  >
                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#A1A1AA]/85 mt-1">{stat.label}</div>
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
