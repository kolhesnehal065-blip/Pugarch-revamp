'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, BarChart3, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { DeviceMockup3D } from './DeviceMockup3D';
import { SplitHeadline } from './SplitHeadline';

gsap.registerPlugin(ScrollTrigger);

interface WalkthroughStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string }[];
  portalName: string;
  portalUrl: string;
  accent: 'purple' | 'crimson';
  bullets: string[];
}

const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    id: 'field-tracking',
    number: '01',
    title: 'Real-Time Field Tracking',
    subtitle: 'PugArch FSM & EMS Telemetry',
    description:
      'Monitor distributed field officers, beat routes, and geofenced attendance check-ins with AI face verification and offline-first sync.',
    metrics: [
      { label: 'Active Field Nodes', value: '2,480+' },
      { label: 'Geo-Fence Accuracy', value: '100m' },
      { label: 'Offline Sync', value: 'Zero-Loss' },
    ],
    portalName: 'PugArch FSM',
    portalUrl: 'fsm.pugarch.in/telemetry',
    accent: 'purple',
    bullets: ['AI Face-ID Attendance', 'Live KML Beat Mapping', 'SOS Instant Dispatch'],
  },
  {
    id: 'compliance-audit',
    number: '02',
    title: 'Automated Compliance Audit',
    subtitle: 'ISO 27001 & GovTech Governance',
    description:
      'Every field inspection, vendor SLA, and municipal record is cryptographically timestamped and routed through role-based approval workflows.',
    metrics: [
      { label: 'Audit Trail', value: '100% Immutable' },
      { label: 'SLA Adherence', value: '99.4%' },
      { label: 'Compliance Ready', value: 'DPDPA / ISO' },
    ],
    portalName: 'jsgSmile Portal',
    portalUrl: 'jsgsmile.gov.in/audit',
    accent: 'crimson',
    bullets: ['Role-Based Access Control', 'Automated SLA Alerts', 'Tamper-Proof Logs'],
  },
  {
    id: 'executive-analytics',
    number: '03',
    title: 'Executive Analytics',
    subtitle: 'Unified Command Dashboards',
    description:
      'Consolidate multi-district operations, resource utilization, and forest/facility KPIs into real-time executive scorecards.',
    metrics: [
      { label: 'Districts Unified', value: '36+' },
      { label: 'Report Latency', value: '<1.2s' },
      { label: 'Uptime SLA', value: '99.9%' },
    ],
    portalName: 'Command Center',
    portalUrl: 'analytics.pugarch.in/exec',
    accent: 'purple',
    bullets: ['Multi-District Heatmaps', 'Exportable Audit Briefs', 'Predictive Bottlenecks'],
  },
];

/**
 * Pinned Sticky Feature Walkthrough using GSAP ScrollTrigger.
 * Left column scrolls through 3 concise capability steps while the right column
 * remains pinned and cross-fades matching portal UI screens smoothly.
 */
export function StickyFeatureWalkthrough() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const triggers: ScrollTrigger[] = [];
    const ctx = gsap.context(() => {
      stepRefs.current.forEach((stepEl, idx) => {
        if (!stepEl) return;
        const st = ScrollTrigger.create({
          trigger: stepEl,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
        triggers.push(st);
      });
    }, container);

    return () => {
      triggers.forEach((t) => t.kill());
      ctx.revert();
    };
  }, []);

  const activeStep = WALKTHROUGH_STEPS[activeIndex] ?? WALKTHROUGH_STEPS[0];

  return (
    <div ref={sectionRef} className="space-y-10">
      <div className="max-w-2xl">
        <div className="text-xs font-mono font-semibold text-[#A61E2A]">
          04. Operational Architecture
        </div>
        <SplitHeadline
          as="h2"
          className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 tracking-tight"
        >
          From Field Signal to Executive Clarity
        </SplitHeadline>
        <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
          Scroll through how PugArch unifies field telemetry, compliance governance, and executive decision-making.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Scrolling Capability Steps */}
        <div className="lg:col-span-5 space-y-6">
          {WALKTHROUGH_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={step.id}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                onClick={() => setActiveIndex(idx)}
                className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-white border-[#A61E2A]/45 shadow-[0_18px_40px_-14px_rgba(100, 66, 80,0.18)]'
                    : 'bg-white/65 border-slate-200/80 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-[#A61E2A] text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    {step.subtitle}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {step.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {step.bullets.map((b) => (
                    <span
                      key={b}
                      className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-[#FAFAFA] border border-slate-200/80 text-slate-700"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#A61E2A]" aria-hidden="true" />
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Pinned 3D Device Mockup Cross-Fade */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <DeviceMockup3D
            title={activeStep.portalName}
            url={activeStep.portalUrl}
            accent={activeStep.accent}
          >
            <div key={activeStep.id} className="space-y-5 animate-fade-slide-up">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#A61E2A] font-semibold">
                    Step {activeStep.number} · Live Module
                  </div>
                  <h4 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 mt-0.5">
                    {activeStep.title}
                  </h4>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#F5F4F5] text-[#A61E2A] flex items-center justify-center">
                  {activeIndex === 0 ? (
                    <MapPin className="w-5 h-5" />
                  ) : activeIndex === 1 ? (
                    <ShieldCheck className="w-5 h-5 text-[#A61E2A]" />
                  ) : (
                    <BarChart3 className="w-5 h-5" />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {activeStep.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3.5 rounded-xl bg-[#FAFAFA] border border-slate-200/70"
                  >
                    <div className="text-[10px] font-mono text-slate-500 uppercase">
                      {m.label}
                    </div>
                    <div className="font-display font-extrabold text-base sm:text-lg text-slate-900 mt-1">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Architectural Telemetry Preview Bars */}
              <div className="p-4 rounded-xl bg-[#FAFAFA] border border-slate-200/70 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-[#A61E2A]" />
                    System Telemetry Stream
                  </span>
                  <span className="text-[#A61E2A] font-semibold">NOMINAL</span>
                </div>
                <div className="space-y-2">
                  {[86, 94, 78].map((pct, i) => (
                    <div key={i} className="h-2 rounded-full bg-slate-200/80 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          background:
                            i === 1
                              ? 'linear-gradient(90deg, #A61E2A, #C4535E)'
                              : 'linear-gradient(90deg, #A61E2A, #A61E2A)',
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DeviceMockup3D>
        </div>
      </div>
    </div>
  );
}
