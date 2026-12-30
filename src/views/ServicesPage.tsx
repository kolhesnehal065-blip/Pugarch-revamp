'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Check,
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
import { useMobileCenterFocus } from '../components/motion/useMobileCenterFocus';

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
  const [isJourneyInView, setIsJourneyInView] = useState(true);
  const reduced = useReducedMotion();

  const servicesGridRef = useRef<HTMLDivElement>(null);
  const expertiseGridRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLElement>(null);

  useMobileCenterFocus(servicesGridRef, '[data-service-card]');
  useMobileCenterFocus(expertiseGridRef, '[data-expertise-card]');

  useEffect(() => {
    const el = journeyRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsJourneyInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsJourneyInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const autoPlaying = !reduced && !isPaused && isJourneyInView;

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoPlaying]);

  return (
    <main className="relative z-10 font-sans bg-gradient-to-b from-[#FFFFFF] via-[#F7F3F5] to-[#E9DCEB]/45 text-[#1b0e28] overflow-x-clip">
      {/* 1. Hero Banner */}
      <section className="relative bg-[#1b0e28] text-white py-10 sm:py-14 lg:py-20 overflow-hidden border-b border-[#E0506A]/25">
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
          <div className="text-xs font-semibold uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[#E9DCEB]">
            Our Offerings
          </div>
          <h1
            style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[-0.02em] leading-none text-white"
          >
            Services
          </h1>
          <p className="text-sm sm:text-base text-[#E9DCEB]/90 max-w-2xl mx-auto pt-1">
            End-to-end digital product engineering, cloud operations, and enterprise technology consultancy.
          </p>
        </motion.div>
      </section>

      {/* 2. What We Offer — 4-Column Core Services Grid */}
      <section className="relative py-9 sm:py-12 lg:py-[4.25rem] overflow-hidden">
        {/* Subtle layered atmospheric wash + architectural hairline grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_18%_12%,rgba(165,116,200,0.12),transparent_65%),radial-gradient(ellipse_65%_45%_at_84%_88%,rgba(224,80,106,0.09),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45 [background-image:linear-gradient(to_right,rgba(80,40,112,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(80,40,112,0.045)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_45%,#000_40%,transparent_100%)]"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#502870]/15 bg-white/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#502870] shadow-[0_2px_10px_-4px_rgba(80,40,112,0.18)] backdrop-blur-sm">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#B81020]" />
              <span>What We Offer</span>
            </div>
            <h2
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] font-light text-[#1b0e28] tracking-[-0.02em] [text-wrap:balance]"
            >
              Comprehensive Technology{' '}
              <span className="bg-gradient-to-r from-[#502870] via-[#841D57] to-[#B81020] bg-clip-text text-transparent font-normal">
                Solutions
              </span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4A4E59] leading-relaxed max-w-xl mx-auto [text-wrap:pretty]">
              From concept to deployment, we deliver a full spectrum of software engineering and cloud services tailored to your mission.
            </p>
          </div>

          <div
            ref={servicesGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-x-4 xl:gap-x-5 lg:gap-y-0 items-stretch"
          >
            {SERVICES_LIST.slice(0, 4).map((svc, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const isCrimson = svc.accent === 'red';
              const isSelected = selectedService?.index === svc.index;

              return (
                <motion.article
                  key={svc.index}
                  data-service-card
                  onClick={() => setSelectedService(svc)}
                  initial={reduced ? undefined : { opacity: 0, y: 20 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative flex flex-col lg:grid lg:grid-rows-subgrid lg:row-span-4 h-full w-full rounded-[22px] bg-white border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer overflow-hidden shadow-[0_1px_2px_rgba(27,14,40,0.03),0_12px_32px_-16px_rgba(80,40,112,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] hover:-translate-y-1.5 hover:shadow-[0_6px_16px_-4px_rgba(27,14,40,0.06),0_26px_48px_-18px_rgba(80,40,112,0.24)] data-[mobile-focus=true]:-translate-y-1.5 data-[mobile-focus=true]:shadow-[0_6px_16px_-4px_rgba(27,14,40,0.06),0_26px_48px_-18px_rgba(80,40,112,0.24)] has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-[#502870] has-[button:focus-visible]:ring-offset-2 ${
                    isSelected
                      ? 'border-[#502870]/60 shadow-[0_20px_44px_-16px_rgba(80,40,112,0.28)]'
                      : isCrimson
                        ? 'border-[#E6DAE9] hover:border-[#E0506A]/55 data-[mobile-focus=true]:border-[#E0506A]/55'
                        : 'border-[#E6DAE9] hover:border-[#A574C8]/75 data-[mobile-focus=true]:border-[#A574C8]/75'
                  }`}
                >
                  {/* Precision top accent hairline revealed on hover or mobile focus */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 inset-x-0 z-20 h-[3px] origin-left scale-x-[0.22] opacity-80 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-hover:opacity-100 group-data-[mobile-focus=true]:scale-x-100 group-data-[mobile-focus=true]:opacity-100 ${
                      isCrimson
                        ? 'bg-gradient-to-r from-[#B81020] via-[#E0506A] to-[#502870]'
                        : 'bg-gradient-to-r from-[#502870] via-[#A574C8] to-[#B81020]'
                    }`}
                  />

                  {/* Soft corner ambient hover wash */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 group-data-[mobile-focus=true]:opacity-100 ${
                      isCrimson
                        ? 'bg-gradient-to-br from-[#E0506A]/22 to-[#B81020]/10'
                        : 'bg-gradient-to-br from-[#A574C8]/25 to-[#502870]/12'
                    }`}
                  />

                  {/* Row 1: Icon + Unobstructed Editorial Index Numeral */}
                  <div className="relative z-10 px-5 xl:px-6 pt-5 pb-3.5 flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ring-4 ring-[#FBF8FC] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white group-hover:border-transparent group-hover:ring-transparent group-hover:scale-[1.04] group-data-[mobile-focus=true]:text-white group-data-[mobile-focus=true]:border-transparent group-data-[mobile-focus=true]:ring-transparent group-data-[mobile-focus=true]:scale-[1.04] ${
                        isCrimson
                          ? 'bg-gradient-to-br from-[#FDF2F4] to-[#F7F1F8] border-[#F0DCE2] text-[#B81020] group-hover:from-[#B81020] group-hover:via-[#8C1948] group-hover:to-[#502870] group-hover:shadow-[0_10px_22px_-8px_rgba(184,16,32,0.5)] group-data-[mobile-focus=true]:from-[#B81020] group-data-[mobile-focus=true]:via-[#8C1948] group-data-[mobile-focus=true]:to-[#502870] group-data-[mobile-focus=true]:shadow-[0_10px_22px_-8px_rgba(184,16,32,0.5)]'
                          : 'bg-gradient-to-br from-[#F4EEF9] to-[#FBF5F9] border-[#E5D7EE] text-[#502870] group-hover:from-[#502870] group-hover:via-[#7E1B55] group-hover:to-[#B81020] group-hover:shadow-[0_10px_22px_-8px_rgba(80,40,112,0.5)] group-data-[mobile-focus=true]:from-[#502870] group-data-[mobile-focus=true]:via-[#7E1B55] group-data-[mobile-focus=true]:to-[#B81020] group-data-[mobile-focus=true]:shadow-[0_10px_22px_-8px_rgba(80,40,112,0.5)]'
                      }`}
                    >
                      <Icon className="w-[20px] h-[20px] stroke-[1.9]" aria-hidden="true" />
                    </div>

                    <span
                      aria-hidden="true"
                      className={`select-none font-display font-extrabold text-[2.45rem] leading-[0.9] tracking-[-0.06em] tabular-nums transition-colors duration-300 pt-0.5 ${
                        isCrimson
                          ? 'text-[#B81020]/[0.11] group-hover:text-[#B81020]/[0.24] group-data-[mobile-focus=true]:text-[#B81020]/[0.24]'
                          : 'text-[#502870]/[0.11] group-hover:text-[#502870]/[0.24] group-data-[mobile-focus=true]:text-[#502870]/[0.24]'
                      }`}
                    >
                      {svc.index}
                    </span>
                  </div>

                  {/* Row 2: Category Pill + Title & Description (subgrid aligns divider across all 4 cards) */}
                  <div className="relative z-10 px-5 xl:px-6 pb-4 flex flex-col">
                    <div className="mb-2.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.07em] whitespace-nowrap border ${
                          isCrimson
                            ? 'bg-[#FDF4F6] text-[#9E1426] border-[#F2D9DF]'
                            : 'bg-[#F5F0F9] text-[#4C266A] border-[#E6DAF0]'
                        }`}
                      >
                        {svc.category}
                      </span>
                    </div>
                    <h3
                      style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                      className="font-light text-[18px] xl:text-[18.5px] leading-[1.24] tracking-[-0.02em] text-[#1b0e28] group-hover:text-[#502870] group-data-[mobile-focus=true]:text-[#502870] transition-colors duration-200 mb-2 [text-wrap:balance]"
                    >
                      {svc.title}
                    </h3>
                    <p className="text-[12.75px] text-[#4E525E] leading-[1.58] [text-wrap:pretty]">
                      {svc.description}
                    </p>
                  </div>

                  {/* Row 3: Aligned Deliverables Section */}
                  <div className="relative z-10 px-5 xl:px-6 pt-3.5 pb-4 border-t border-[#F0E8F3] flex-1">
                    <div className="mb-2.5 flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A6B82]">
                        Key Deliverables
                      </span>
                      <span className="text-[10px] font-medium text-[#9B8DA4] tabular-nums">
                        {String(svc.deliverables.length).padStart(2, '0')} items
                      </span>
                    </div>
                    <ul className="space-y-2 text-[12.5px] text-[#2F2138]">
                      {svc.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-[1.4]">
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-md border transition-colors duration-300 ${
                              isCrimson
                                ? 'bg-[#FDF2F4] border-[#F0D6DC] text-[#B81020] group-hover:bg-[#B81020]/12 group-hover:border-[#B81020]/30 group-data-[mobile-focus=true]:bg-[#B81020]/12 group-data-[mobile-focus=true]:border-[#B81020]/30'
                                : 'bg-[#F4EEF8] border-[#E4D6EE] text-[#502870] group-hover:bg-[#502870]/12 group-hover:border-[#502870]/30 group-data-[mobile-focus=true]:bg-[#502870]/12 group-data-[mobile-focus=true]:border-[#502870]/30'
                            }`}
                          >
                            <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Row 4: Tinted Tech Stack & CTA Footer Dock */}
                  <div className="relative z-10 mt-auto flex flex-col bg-[#FAF7FC]/85 border-t border-[#EFE6F3] transition-colors duration-300 group-hover:bg-[#F7F1FA] group-data-[mobile-focus=true]:bg-[#F7F1FA]">
                    <div className="px-4 xl:px-5 pt-3 pb-2.5">
                      <div className="flex flex-wrap items-center gap-1">
                        {svc.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-md border border-[#E5DAE9] bg-white px-[7px] py-[3px] text-[10px] font-medium tracking-[-0.015em] text-[#544260] whitespace-nowrap shadow-[0_1px_1px_rgba(27,14,40,0.03)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="px-5 xl:px-6 py-3 border-t border-[#EFE6F3]/80 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedService(svc);
                        }}
                        aria-expanded={isSelected}
                        aria-label={`Explore details for ${svc.title}`}
                        className="inline-flex items-center justify-between w-full gap-2 text-left focus-visible:outline-none cursor-pointer"
                      >
                        <span
                          className={`text-[12.5px] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                            isCrimson
                              ? 'text-[#1b0e28] group-hover:text-[#B81020] group-data-[mobile-focus=true]:text-[#B81020]'
                              : 'text-[#1b0e28] group-hover:text-[#502870] group-data-[mobile-focus=true]:text-[#502870]'
                          }`}
                        >
                          Explore Details
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-7 w-7 items-center justify-center rounded-full border bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-transparent group-hover:text-white group-hover:translate-x-0.5 group-data-[mobile-focus=true]:border-transparent group-data-[mobile-focus=true]:text-white group-data-[mobile-focus=true]:translate-x-0.5 ${
                            isCrimson
                              ? 'border-[#E6DAE9] text-[#B81020] group-hover:bg-[#B81020] group-hover:shadow-[0_6px_14px_-4px_rgba(184,16,32,0.45)] group-data-[mobile-focus=true]:bg-[#B81020] group-data-[mobile-focus=true]:shadow-[0_6px_14px_-4px_rgba(184,16,32,0.45)]'
                              : 'border-[#E6DAE9] text-[#502870] group-hover:bg-[#502870] group-hover:shadow-[0_6px_14px_-4px_rgba(80,40,112,0.45)] group-data-[mobile-focus=true]:bg-[#502870] group-data-[mobile-focus=true]:shadow-[0_6px_14px_-4px_rgba(80,40,112,0.45)]'
                          }`}
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Project Journey Band */}
      <section
        ref={journeyRef}
        className="bg-gradient-to-br from-[#3c2259] via-[#5d3380] to-[#472466] text-white py-9 sm:py-12 lg:py-16 border-y border-[#E0506A]/30"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-1.5 mb-7 sm:mb-10">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E0506A]">
              Our Process
            </div>
            <h2
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-3xl sm:text-4xl font-light tracking-[-0.02em] text-white"
            >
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

          {/* Mobile Vertical Connected Timeline + Fixed-Height Detail Panel (zero layout shift) */}
          <div className="sm:hidden space-y-4">
            <div className="relative space-y-2.5">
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
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center">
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
                        aria-current={isActive ? 'step' : undefined}
                        className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border font-display font-bold text-xs tabular-nums transition-colors duration-300 cursor-pointer ${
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

                    {/* Compact step selector row (constant height) */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStep(i);
                        setIsPaused(true);
                      }}
                      aria-current={isActive ? 'step' : undefined}
                      className={`flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-left transition-colors duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-[#2d1845]/80 border-[#E0506A]/60 shadow-[0_12px_30px_-14px_rgba(12,6,20,0.65)]'
                          : 'bg-white/[0.06] border-white/15'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`font-display font-bold text-[15px] ${isActive ? 'text-white' : 'text-[#F2E9F5]'}`}>
                            {step.title}
                          </span>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E0506A] tabular-nums">
                            {step.num}
                          </span>
                        </div>
                        <div className="text-xs text-[#E9DCEB]/75 mt-0.5 truncate">{step.desc}</div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-300 ${
                          isActive ? 'bg-[#E0506A] shadow-[0_0_10px_rgba(224,80,106,0.8)]' : 'bg-white/20'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Grid-stacked detail card: permanently sized to the tallest step so height never jumps */}
            <div className="relative overflow-hidden rounded-2xl bg-[#2d1845]/75 border border-[#E0506A]/45 shadow-[0_12px_30px_-14px_rgba(12,6,20,0.65)]">
              <div className="grid">
                {PROCESS_STEPS.map((step, i) => {
                  const isActive = activeStep === i;
                  return (
                    <div
                      key={step.num}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 p-4 pb-5 space-y-3 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'opacity-100 translate-y-0 z-10'
                          : 'opacity-0 translate-y-1.5 pointer-events-none select-none'
                      }`}
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E0506A] tabular-nums">
                        Step {step.num} / 0{PROCESS_STEPS.length} · {step.title}
                      </div>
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
                  );
                })}
              </div>

              {autoPlaying && (
                <motion.div
                  key={`m-bar-${activeStep}`}
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 3.6, ease: 'linear' }}
                  className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] origin-left bg-gradient-to-r from-[#A574C8] via-[#E0506A] to-[#B81020]"
                />
              )}
            </div>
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
                        className={`relative flex h-12 w-12 items-center justify-center rounded-full border font-display font-bold text-sm tabular-nums transition-colors duration-300 ${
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

            {/* Grid-stacked detail panel: locks height to the tallest step, text first then capsules */}
            <div className="relative mt-8 overflow-hidden rounded-2xl bg-[#2d1845]/55 border border-[#E0506A]/35 backdrop-blur-sm">
              <div className="grid">
                {PROCESS_STEPS.map((step, i) => {
                  const isActive = activeStep === i;
                  return (
                    <div
                      key={step.num}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 p-5 sm:p-6 flex flex-col gap-4 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'opacity-100 translate-y-0 z-10'
                          : 'opacity-0 translate-y-2 pointer-events-none select-none'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#E0506A] tabular-nums">
                          Step {step.num} / 0{PROCESS_STEPS.length} · {step.title}
                        </div>
                        <p className="text-xs sm:text-sm text-[#E9DCEB] leading-relaxed max-w-3xl">
                          {step.detail}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {step.deliverables.map((d) => (
                          <span
                            key={d}
                            className="px-3 py-1 rounded-full bg-[#462666]/80 border border-[#E0506A]/40 text-xs text-[#F2E9F5]"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Hairline auto-advance progress bar (absolute so toggling pause never shifts height) */}
              {autoPlaying && (
                <motion.div
                  key={`bar-${activeStep}`}
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 3.6, ease: 'linear' }}
                  className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] origin-left bg-gradient-to-r from-[#A574C8] via-[#E0506A] to-[#B81020]"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Expertise — Balanced 2-Column Capability Grid */}
      <section className="py-9 sm:py-12 lg:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#502870]/15 bg-white/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#502870] shadow-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#B81020]" />
            <span>Core Capabilities</span>
          </div>
          <h2
            style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
            className="text-3xl sm:text-4xl font-light text-[#1b0e28] tracking-[-0.02em]"
          >
            Our <span className="bg-gradient-to-r from-[#502870] to-[#B81020] bg-clip-text text-transparent font-normal">Expertise</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#3F434D] leading-relaxed">
            Specialized engineering domains powering reliable enterprise and public-sector platforms.
          </p>
        </div>

        <div
          ref={expertiseGridRef}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5"
        >
          {EXPERTISE_ITEMS.map((item, idx) => (
            <div
              key={item}
              data-expertise-card
              className="group relative flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5 rounded-2xl bg-white border border-[#502870]/18 p-3.5 sm:px-4 sm:py-3.5 shadow-[0_8px_22px_-12px_rgba(80,40,112,0.16)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#B81020]/45 hover:shadow-[0_14px_28px_-12px_rgba(80,40,112,0.22)] data-[mobile-focus=true]:-translate-y-0.5 data-[mobile-focus=true]:border-[#B81020]/45 data-[mobile-focus=true]:shadow-[0_14px_28px_-12px_rgba(80,40,112,0.22)]"
            >
              <div className="flex items-center justify-between sm:justify-start gap-2 shrink-0">
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-[#502870] to-[#B81020] text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_-6px_rgba(80,40,112,0.45)] transition-transform duration-300 group-hover:scale-105 group-data-[mobile-focus=true]:scale-105">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" aria-hidden="true" />
                </span>
                <span className="sm:hidden text-[10px] font-semibold text-[#502870]/55 tabular-nums transition-colors duration-300 group-hover:text-[#B81020] group-data-[mobile-focus=true]:text-[#B81020]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <span className="text-[12.5px] sm:text-sm font-semibold leading-snug text-[#1b0e28] transition-colors duration-300 group-hover:text-[#502870] group-data-[mobile-focus=true]:text-[#502870]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Process Detail Split Section */}
      <section className="py-9 sm:py-12 lg:py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#E9DCEB]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B81020]">
              Our Process
            </div>
            <h2
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-2xl sm:text-4xl font-light tracking-[-0.02em] text-[#1b0e28] leading-[1.15]"
            >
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
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E9DCEB]">
                    Delivery Blueprint
                  </span>
                </div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/15 text-white">
                  ISO-Certified
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs">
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
      <section className="bg-gradient-to-br from-[#3c2259] via-[#5d3380] to-[#472466] text-[#FFFFFF] py-9 sm:py-12 lg:py-16 border-t border-[#E0506A]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#2d1845]/55 border border-[#E0506A]/35 backdrop-blur-sm p-6 sm:p-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#502870] to-[#B81020] flex items-center justify-center text-white shadow-lg">
                  <ShieldCheck className="w-7 h-7" aria-hidden="true" />
                </div>
                <div
                  style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                  className="font-light tracking-[-0.02em] text-xl text-white"
                >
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
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E0506A]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Engineering Excellence</span>
              </div>
              <h2
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                className="text-3xl sm:text-4xl font-light tracking-[-0.02em] text-white leading-[1.15]"
              >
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
                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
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
