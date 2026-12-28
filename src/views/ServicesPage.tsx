'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Layers,
  Pause,
  Play,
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
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const reduced = useReducedMotion();

  const autoPlaying = !reduced && !isPaused && !isHovering;

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoPlaying]);

  return (
    <main className="relative z-10 bg-gradient-to-b from-[#FFFFFF] via-[#F7F3F5] to-[#E9DCEB]/45 text-[#1b0e28] overflow-x-clip">
      {/* 1. Hero Banner */}
      <section className="relative bg-[#1b0e28] text-white py-14 sm:py-20 overflow-hidden border-b border-[#E0506A]/25">
        <img
          src="/images/services-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[#1f0d30]/90 via-[#502870]/75 to-[#B81020]/55"
        />
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3"
        >
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.24em] text-[#E9DCEB]">
            Our Offerings
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-white">
            Services
          </h1>
          <p className="text-sm sm:text-base text-[#E9DCEB]/90 max-w-2xl mx-auto pt-1">
            End-to-end digital product engineering, cloud operations, and enterprise technology consultancy.
          </p>
        </motion.div>
      </section>

      {/* 2. What We Offer — 4-Column Core Services Grid */}
      <section className="py-12 sm:py-16 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2.5">
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#B81020]">
            What We Offer
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1b0e28] tracking-tight">
            Comprehensive Technology{' '}
            <span className="bg-gradient-to-r from-[#502870] to-[#B81020] bg-clip-text text-transparent">Solutions</span>
          </h2>
          <p className="text-sm sm:text-base text-[#3F434D] leading-relaxed">
            From concept to deployment, we deliver a full spectrum of software engineering and cloud services tailored to your mission.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5 items-stretch">
          {SERVICES_LIST.slice(0, 4).map((svc, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <motion.button
                key={svc.index}
                type="button"
                onClick={() => setSelectedService(svc)}
                initial={reduced ? undefined : { opacity: 0, y: 20 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-full w-full text-left bg-white border border-[#E6DAE9] rounded-2xl p-5 xl:p-6 flex flex-col shadow-[0_1px_2px_rgba(27,14,40,0.04),0_12px_30px_-14px_rgba(80,40,112,0.12)] hover:shadow-[0_4px_12px_rgba(27,14,40,0.05),0_22px_44px_-16px_rgba(80,40,112,0.22)] hover:border-[#A574C8]/80 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#502870] focus-visible:ring-offset-2 active:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer overflow-hidden"
              >
                {/* Subtle hover ambient glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-[#A574C8]/20 to-[#E0506A]/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Top row: Icon + Index & Category */}
                <div className="relative z-10 flex items-start justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#502870]/10 via-[#A574C8]/10 to-[#B81020]/10 border border-[#E6DAE9] text-[#502870] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:from-[#502870] group-hover:via-[#7E1B55] group-hover:to-[#B81020] group-hover:text-white group-hover:border-transparent group-hover:shadow-[0_8px_18px_-8px_rgba(80,40,112,0.55)]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col items-end pt-0.5 min-w-0">
                    <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#B81020]/85 tabular-nums">
                      {svc.index}
                    </span>
                    <span className="text-[10.5px] font-medium text-[#6B5B73] text-right leading-tight mt-0.5 truncate max-w-full">
                      {svc.category}
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="relative z-10">
                  <h3 className="font-display font-bold text-[17px] xl:text-[18px] leading-[1.28] tracking-[-0.015em] text-[#1b0e28] group-hover:text-[#502870] transition-colors mb-2.5 [text-wrap:balance]">
                    {svc.title}
                  </h3>
                  <p className="text-[13px] text-[#4A4E59] leading-[1.6]">
                    {svc.description}
                  </p>
                </div>

                {/* Deliverables */}
                <ul className="relative z-10 mt-5 pt-4 border-t border-[#F1E8F4] space-y-2.5 text-[12.5px] text-[#2F2138]">
                  {svc.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 leading-[1.4]">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#B81020]/10 text-[#B81020]"
                      >
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Spacer keeps tags & CTA aligned evenly across all 4 cards */}
                <div className="relative z-10 mt-auto pt-5 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {svc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md border border-[#EAE0EE] bg-[#FBF8FC] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#5A4866] whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3.5 border-t border-[#F1E8F4] flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#502870] group-hover:text-[#B81020] transition-colors">
                      Explore Details
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F6F0F8] text-[#502870] transition-all duration-300 group-hover:bg-[#B81020] group-hover:text-white group-hover:translate-x-0.5"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                {/* Bottom accent bar matching PugArch logo gradient */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#502870] via-[#B81020] to-[#E0506A] opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                />
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 3. Project Journey Band */}
      <section
        className="bg-gradient-to-br from-[#3c2259] via-[#5d3380] to-[#472466] text-white py-12 sm:py-16 border-y border-[#E0506A]/30"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onFocus={() => setIsHovering(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsHovering(false);
          }
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-1.5 mb-7 sm:mb-10">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#E0506A]">
              Our Process
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Project Journey
            </h2>
            {!reduced && (
              <div className="pt-2 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-pressed={isPaused}
                  aria-label={isPaused ? 'Resume project journey auto-advance' : 'Pause project journey auto-advance'}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium text-[#F2E9F5] hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45 transition-colors cursor-pointer"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" />
                      <span>Resume</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Mobile Vertical Connected Timeline (eliminates 2+2+1 orphan step) */}
          <div className="sm:hidden relative space-y-2.5">
            {/* Vertical background & progress track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 bottom-7 left-[23px] w-[2px] rounded-full bg-white/15 overflow-hidden"
            >
              <motion.div
                className="h-full w-full origin-top bg-gradient-to-b from-[#A574C8] via-[#E0506A] to-[#B81020]"
                initial={false}
                animate={{ scaleY: activeStep / (PROCESS_STEPS.length - 1) }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {PROCESS_STEPS.map((step, i) => {
              const isActive = activeStep === i;
              const isDone = i < activeStep;
              return (
                <div key={step.num} className="relative pl-14">
                  {/* Step circle aligned to vertical track */}
                  <div className="absolute left-0 top-2.5 flex h-12 w-12 items-center justify-center">
                    {isActive && autoPlaying && (
                      <motion.span
                        key={`m-pulse-${activeStep}`}
                        aria-hidden="true"
                        initial={{ scale: 0.9, opacity: 0.55 }}
                        animate={{ scale: 1.45, opacity: 0 }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-full border border-white/55"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStep(i);
                        setIsPaused(true);
                      }}
                      aria-label={`Step ${step.num}: ${step.title}`}
                      aria-expanded={isActive}
                      className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border font-display font-bold text-xs transition-colors duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-br from-[#B81020] to-[#E0506A] text-white border-[#E0506A] shadow-[0_0_20px_rgba(224,80,106,0.45)]'
                          : isDone
                            ? 'bg-[#E9DCEB] text-[#502870] border-[#E9DCEB]'
                            : 'border-white/25 bg-[#462666] text-[#F2E9F5]/90'
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" /> : step.num}
                    </button>
                  </div>

                  {/* Interactive step card with inline expandable details */}
                  <div
                    className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#2d1845]/75 border-[#E0506A]/55 shadow-[0_12px_30px_-14px_rgba(12,6,20,0.65)]'
                        : 'bg-white/[0.06] border-white/15'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStep(i);
                        setIsPaused(true);
                      }}
                      aria-expanded={isActive}
                      className="flex min-h-[64px] w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`font-display font-bold text-[15px] ${isActive ? 'text-white' : 'text-[#F2E9F5]'}`}>
                            {step.title}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#E0506A]">
                            {step.num}
                          </span>
                        </div>
                        <div className="text-xs text-[#E9DCEB]/75 mt-0.5 truncate">{step.desc}</div>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#E9DCEB]/75 transition-transform duration-300 ${isActive ? 'rotate-180 text-[#E0506A]' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={reduced ? undefined : { height: 0, opacity: 0 }}
                          animate={reduced ? undefined : { height: 'auto', opacity: 1 }}
                          exit={reduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-0.5 space-y-3 border-t border-white/10">
                            <p className="text-[13px] text-[#E9DCEB] leading-relaxed">
                              {step.detail}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {step.deliverables.map((d) => (
                                <span
                                  key={d}
                                  className="px-2.5 py-1 rounded-full bg-[#462666]/85 border border-[#E0506A]/40 text-[11px] font-medium text-[#F2E9F5]"
                                >
                                  {d}
                                </span>
                              ))}
                            </div>
                          </div>
                          {autoPlaying && (
                            <motion.div
                              key={`m-bar-${activeStep}`}
                              aria-hidden="true"
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 3.6, ease: 'linear' }}
                              className="h-[2px] w-full origin-left bg-gradient-to-r from-[#A574C8] via-[#E0506A] to-[#B81020]"
                            />
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tablet/Desktop Horizontal Stepper */}
          <div className="hidden sm:block">
            <div className="relative grid grid-cols-5 gap-4">
              {/* Continuous progressive horizontal track */}
              <div
                aria-hidden="true"
                className="absolute top-6 left-[10%] right-[10%] h-[2px] rounded-full bg-white/15 overflow-hidden"
              >
                <motion.div
                  className="h-full w-full origin-left bg-gradient-to-r from-[#A574C8] via-[#E0506A] to-[#B81020] shadow-[0_0_12px_rgba(224,80,106,0.55)]"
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
                    onClick={() => {
                      setActiveStep(i);
                      setIsPaused(true);
                    }}
                    aria-current={isActive ? 'step' : undefined}
                    className="relative flex flex-col items-center text-center cursor-pointer group rounded-xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/35"
                  >
                    <div className="relative z-10 mb-3 flex h-12 w-12 items-center justify-center">
                      {isActive && autoPlaying && (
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
                            ? 'bg-gradient-to-br from-[#B81020] to-[#E0506A] text-white border-[#E0506A] shadow-[0_0_24px_rgba(224,80,106,0.45)]'
                            : isDone
                              ? 'bg-[#E9DCEB] text-[#502870] border-[#E9DCEB]'
                              : 'border-white/25 bg-[#462666] text-[#F2E9F5]/85 group-hover:border-[#E0506A]/65 group-hover:text-white'
                        }`}
                      >
                        {isDone ? <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" /> : step.num}
                      </motion.div>
                    </div>

                    <div
                      className={`font-semibold text-sm transition-colors duration-300 ${
                        isActive ? 'text-white' : isDone ? 'text-[#E9DCEB]' : 'text-[#E9DCEB]/65 group-hover:text-white'
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="text-xs text-[#E9DCEB]/70 mt-0.5">{step.desc}</div>
                  </button>
                );
              })}
            </div>

            <div className="relative mt-8 overflow-hidden rounded-2xl bg-[#2d1845]/55 border border-[#E0506A]/35 backdrop-blur-sm">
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
                    <div className="text-xs font-mono uppercase tracking-wider text-[#E0506A]">
                      Step {PROCESS_STEPS[activeStep].num} / 0{PROCESS_STEPS.length} · {PROCESS_STEPS[activeStep].title}
                    </div>
                    <p className="text-xs sm:text-sm text-[#E9DCEB] leading-relaxed">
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
                        className="px-3 py-1 rounded-full bg-[#462666]/80 border border-[#E0506A]/40 text-xs text-[#F2E9F5]"
                      >
                        {d}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Hairline auto-advance progress bar */}
              {autoPlaying && (
                <motion.div
                  key={`bar-${activeStep}`}
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 3.6, ease: 'linear' }}
                  className="h-[2px] w-full origin-left bg-gradient-to-r from-[#A574C8] via-[#E0506A] to-[#B81020]"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Expertise — Balanced 2-Column Capability Grid */}
      <section className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#502870]/15 bg-white/90 px-3.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#502870] shadow-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#B81020]" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1b0e28] tracking-tight">
            Our <span className="bg-gradient-to-r from-[#502870] to-[#B81020] bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#3F434D] leading-relaxed">
            Specialized engineering domains powering reliable enterprise and public-sector platforms.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
          {EXPERTISE_ITEMS.map((item, idx) => (
            <div
              key={item}
              className="group relative flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5 rounded-2xl bg-white border border-[#502870]/18 p-3.5 sm:px-4 sm:py-3.5 shadow-[0_8px_22px_-12px_rgba(80,40,112,0.16)] hover:border-[#B81020]/45 hover:shadow-[0_14px_28px_-12px_rgba(80,40,112,0.22)] transition-all"
            >
              <div className="flex items-center justify-between sm:justify-start gap-2 shrink-0">
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-[#502870] to-[#B81020] text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_-6px_rgba(80,40,112,0.45)]">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" aria-hidden="true" />
                </span>
                <span className="sm:hidden font-mono text-[10px] font-semibold text-[#502870]/55">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <span className="text-[12.5px] sm:text-sm font-semibold leading-snug text-[#1b0e28]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Process Detail Split Section */}
      <section className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#E9DCEB]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#B81020]">
              Our Process
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1b0e28] leading-tight">
              Project Journey: From First Idea to Final Handover
            </h2>
            <p className="text-sm text-[#3F434D] leading-relaxed">
              Every successful platform begins with a clear architecture and ends with reliable production operations. Our structured delivery ensures your vision is built with precision, security, and maintainability.
            </p>
            <ul className="space-y-2 pt-2">
              {HANDOVER_POINTS.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3B2A30]">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B81020] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-gradient-to-br from-[#2b1340] via-[#502870] to-[#8f1430] text-[#FFFFFF] p-5 sm:p-9 border border-[#E0506A]/30 shadow-[0_20px_50px_-14px_rgba(80,40,112,0.35)] space-y-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-2.5">
                  <Layers className="w-5 h-5 text-[#E0506A]" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#E9DCEB]">
                    Delivery Blueprint
                  </span>
                </div>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/15 text-white">
                  ISO-Certified
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                  <div className="text-white font-semibold mb-1">Sprint Cadence</div>
                  <div className="text-[#E9DCEB]/90">2-week iterative releases with live staging previews</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                  <div className="text-white font-semibold mb-1">Quality Gates</div>
                  <div className="text-[#E9DCEB]/90">Automated testing, code review & security scans</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Engineering Excellence Split Band */}
      <section className="bg-gradient-to-br from-[#3c2259] via-[#5d3380] to-[#472466] text-[#FFFFFF] py-12 sm:py-16 border-t border-[#E0506A]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#2d1845]/55 border border-[#E0506A]/35 backdrop-blur-sm p-6 sm:p-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#502870] to-[#B81020] flex items-center justify-center text-white shadow-lg">
                  <ShieldCheck className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="font-display font-bold text-xl text-white">
                  Built for Mission-Critical Scale
                </div>
                <p className="text-xs text-[#E9DCEB]/90 leading-relaxed">
                  Offline-first field systems, GIS intelligence, and high-availability cloud backends trusted by public and private sector leaders.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] text-white text-xs font-semibold hover:brightness-110 transition-all cursor-pointer shadow-lg"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#E0506A]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Engineering Excellence</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">
                Where Creativity Meets Precision
              </h2>
              <p className="text-sm text-[#E9DCEB]/90 leading-relaxed max-w-xl">
                Our engineering philosophy blends thoughtful product design with deep technical rigor—building software that looks refined, performs reliably, and scales effortlessly.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2">
                {[
                  { value: '300+', label: 'Projects Delivered' },
                  { value: '15+', label: 'Years Experience' },
                  { value: '100%', label: 'Client Satisfaction' },
                  { value: '50+', label: 'Certified Engineers' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#E0506A]/35 bg-[#2d1845]/45 backdrop-blur-sm px-3 py-3.5 sm:px-5 sm:py-4 text-center"
                  >
                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#E9DCEB]/85 mt-1">{stat.label}</div>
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
