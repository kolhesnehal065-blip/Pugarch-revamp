'use client';

import { useState } from 'react';
import {
  Building2,
  Calendar,
  CheckCircle2,
  Download,
  FileBarChart2,
  Globe,
  LayoutDashboard,
  MapPin,
  Search,
  Settings,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { TiltCard } from './TiltCard';
import { SplitHeadline } from './SplitHeadline';
import { StaggerReveal } from './StaggerReveal';

type ConsoleTab = 'Dashboard' | 'Departments' | 'Location Tracker' | 'Reports';

const TABLET_NAV_ITEMS: { label: string; icon: typeof LayoutDashboard; tab?: ConsoleTab }[] = [
  { label: 'Dashboard', icon: LayoutDashboard, tab: 'Dashboard' },
  { label: 'Departments', icon: Building2, tab: 'Departments' },
  { label: 'Location Tracker', icon: MapPin, tab: 'Location Tracker' },
  { label: 'Reports', icon: FileBarChart2, tab: 'Reports' },
  { label: 'Extension Officer', icon: UserCheck },
  { label: 'Your Diary', icon: Calendar },
  { label: 'Add User', icon: UserPlus },
  { label: 'Download Employee', icon: Download },
  { label: 'Account Setting', icon: Settings },
  { label: 'Change Language', icon: Globe },
];

const TABLET_METRICS = [
  { label: 'Active Clients', value: '5', accent: 'text-[#2563EB]', dot: 'bg-[#2563EB]' },
  { label: 'Managed Sites', value: '9', accent: 'text-[#0F172A]', dot: 'bg-slate-700' },
  { label: 'Open Incidents', value: '0', accent: 'text-emerald-600', dot: 'bg-emerald-500' },
  { label: 'Checked In', value: '7', accent: 'text-[#2563EB]', dot: 'bg-[#2563EB]' },
  { label: 'Late Show', value: '5', accent: 'text-amber-600', dot: 'bg-amber-500' },
  { label: 'No Show', value: '3', accent: 'text-[#DC2626]', dot: 'bg-[#DC2626]' },
];

const DAILY_BARS = [
  { day: '1', pct: 62, tone: 'blue' as const },
  { day: '2', pct: 74, tone: 'slate' as const },
  { day: '3', pct: 68, tone: 'blue' as const },
  { day: '4', pct: 86, tone: 'blue' as const },
  { day: '5', pct: 72, tone: 'red' as const },
  { day: '6', pct: 96, tone: 'blue' as const },
  { day: '7', pct: 78, tone: 'slate' as const },
  { day: '8', pct: 90, tone: 'blue' as const },
  { day: '9', pct: 80, tone: 'red' as const },
  { day: '10', pct: 66, tone: 'slate' as const },
  { day: '11', pct: 84, tone: 'blue' as const },
  { day: '12', pct: 74, tone: 'red' as const },
  { day: '13', pct: 64, tone: 'slate' as const },
  { day: '14', pct: 82, tone: 'blue' as const },
];

const DEPARTMENT_ROWS = [
  { name: 'Field Operations', headcount: '48 Staff', compliance: '98%' },
  { name: 'GIS & Survey Unit', headcount: '26 Staff', compliance: '100%' },
  { name: 'Facility & Security', headcount: '64 Staff', compliance: '94%' },
  { name: 'Enterprise Support', headcount: '18 Staff', compliance: '99%' },
];

const LOCATION_SITES = [
  { site: 'Nagpur HQ · Manewada', status: 'Geofence Active', staff: '42 On-Site', tone: 'blue' as const },
  { site: 'Mumbai · Thane Branch', status: 'Face-ID Verified', staff: '31 On-Site', tone: 'red' as const },
  { site: 'Pench Beat · Sector 11', status: 'Offline Sync OK', staff: '16 On Patrol', tone: 'blue' as const },
];

const REPORT_EXPORTS = [
  { title: 'Daily Muster Roll (Face-ID)', meta: 'CSV / PDF · Updated 2m ago', tag: 'READY' },
  { title: '100m Perimeter Audit Log', meta: 'ISO 27001 Signed · 9 Sites', tag: 'VERIFIED' },
  { title: 'SLA & Beat Route Summary', meta: '14-Day Telemetry Export', tag: 'READY' },
];

export function AboutPartnerShowcase() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>('Dashboard');
  const [hoveredBar, setHoveredBar] = useState<(typeof DAILY_BARS)[number] | null>(null);

  // SVG Donut geometry: radius 32, circumference ~ 201.06
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const attendancePct = 80;
  const strokeDashoffset = circumference * (1 - attendancePct / 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left Editorial Copy */}
      <StaggerReveal className="lg:col-span-6 space-y-6" stagger={0.11}>
        <div
          data-reveal
          className="inline-flex items-center gap-3 text-xs font-mono font-bold tracking-wider uppercase text-[#DC2626]"
        >
          <span
            className="h-0.5 w-6 rounded-full bg-gradient-to-r from-[#DC2626] to-[#2563EB]"
            aria-hidden="true"
          />
          <span>ABOUT US</span>
        </div>

        <SplitHeadline
          as="h2"
          mode="words"
          className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] tracking-tight leading-[1.08]"
          style={{ textWrap: 'balance' }}
        >
          Your Technology Partner for the{' '}
          <span className="bg-gradient-to-r from-[#DC2626] to-[#2563EB] bg-clip-text text-transparent">
            Future
          </span>
        </SplitHeadline>

        <div className="space-y-4 text-slate-600 text-base sm:text-[17px] leading-relaxed">
          <p data-reveal>
            <strong className="font-semibold text-[#0F172A]">PugArch Technology Pvt. Ltd.</strong> is an
            IT solutions provider specializing in website and application development, technology
            consultancy, and resource augmentation.
          </p>
          <p data-reveal>
            Founded to build reliable, scalable, and practical software, we help organizations across
            industries modernize their daily operations and public-facing portals.
          </p>
          <p data-reveal>
            Every project we ship is held to strict standards for performance, ISO-aligned security,
            and long-term maintainability.
          </p>
        </div>

        {/* Clean Trust & Delivery Proof Strip */}
        <div className="pt-2 flex flex-wrap items-center gap-2.5">
          <span
            data-reveal
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs text-xs font-medium text-[#0F172A]"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
            <span>ISO 9001 · 20000-1 · 27001</span>
          </span>
          <span
            data-reveal
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs text-xs font-medium text-[#0F172A]"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
            <span>Enterprise &amp; GovTech Ready</span>
          </span>
          <span
            data-reveal
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs text-xs font-medium text-slate-600"
          >
            <MapPin className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span>Nagpur &amp; Mumbai</span>
          </span>
        </div>
      </StaggerReveal>

      {/* Right Light-Themed Interactive Tablet Dashboard Mockup */}
      <div className="lg:col-span-6">
        <TiltCard className="relative rounded-[24px] sm:rounded-[30px] bg-gradient-to-br from-slate-700 via-slate-900 to-slate-950 p-[3px] shadow-[0_28px_64px_-18px_rgba(15,23,42,0.28),0_12px_28px_-10px_rgba(37,99,235,0.14)]">
          <div className="rounded-[21px] sm:rounded-[27px] bg-slate-950 p-2 sm:p-3">
            <div className="relative tilt-inner rounded-[15px] sm:rounded-[19px] bg-[#FAFAFC] border border-slate-200/90 overflow-hidden">
              {/* Subtle Diagonal Glass Reflection Sheen */}
              <div
                className="pointer-events-none absolute inset-0 z-20"
                style={{
                  background: 'linear-gradient(125deg, rgba(255,255,255,0.18) 0%, transparent 40%)',
                }}
                aria-hidden="true"
              />

              {/* Tablet Top Status Bar */}
              <div className="px-3 sm:px-4 py-1.5 bg-white border-b border-slate-200/80 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span className="font-semibold text-[#0F172A]">PugArch Command Console</span>
                </div>
                <span className="tabular-nums text-slate-400">10:15 AM · 100%</span>
              </div>

              {/* Mobile-Only Compact Interactive Nav Strip */}
              <div className="flex sm:hidden items-center gap-1.5 px-2.5 py-2 bg-white border-b border-slate-200/80 overflow-x-auto no-scrollbar">
                {TABLET_NAV_ITEMS.filter((i) => i.tab).map((item) => {
                  const Icon = item.icon;
                  const isActive = item.tab === activeTab;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => item.tab && setActiveTab(item.tab)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-blue-50 text-[#2563EB] font-semibold border border-blue-200/80'
                          : 'text-slate-500 bg-slate-50 hover:text-slate-800'
                      }`}
                    >
                      <Icon className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-12 min-h-[320px] sm:min-h-[356px]">
                {/* Tablet Sidebar */}
                <aside className="hidden sm:flex sm:col-span-4 bg-white border-r border-slate-200/90 p-3 flex-col justify-between">
                  <div>
                    <div className="px-1.5 pb-2.5 mb-2 border-b border-slate-100 flex items-center justify-between">
                      <img
                        src="/assets/aistudio/image_1b6b2826.png"
                        alt="PugArch"
                        className="h-5 w-auto object-contain"
                      />
                      <span className="text-[8.5px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                        v4.2
                      </span>
                    </div>
                    <ul className="space-y-0.5">
                      {TABLET_NAV_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const isInteractive = Boolean(item.tab);
                        const isActive = item.tab === activeTab;
                        return (
                          <li key={item.label}>
                            {isInteractive ? (
                              <button
                                type="button"
                                onClick={() => item.tab && setActiveTab(item.tab)}
                                className={`w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-medium truncate transition-colors cursor-pointer ${
                                  isActive
                                    ? 'bg-blue-50/90 text-[#2563EB] font-semibold border border-blue-200/80'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#0F172A]'
                                }`}
                              >
                                <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span className="truncate">{item.label}</span>
                              </button>
                            ) : (
                              <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-medium text-slate-400 truncate">
                                <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span className="truncate">{item.label}</span>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </aside>

                {/* Tablet Main Dashboard Canvas */}
                <div className="col-span-12 sm:col-span-8 p-3 sm:p-4 space-y-3 bg-[#FAFAFC]">
                  {/* Search Header */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-[10px] text-slate-400 shadow-2xs">
                      <Search className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                      <span className="truncate">Search sites, staff, or alerts...</span>
                    </div>
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#DC2626] to-[#2563EB] flex items-center justify-center text-white shrink-0 shadow-xs">
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </div>

                  {activeTab === 'Dashboard' && (
                    <>
                      {/* 3x2 Spacious KPI Stat Tiles (Zero Truncation) */}
                      <div className="grid grid-cols-3 gap-2">
                        {TABLET_METRICS.map((metric) => (
                          <div
                            key={metric.label}
                            className="p-2 sm:p-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className={`font-display font-extrabold text-sm sm:text-base leading-none tabular-nums ${metric.accent}`}
                              >
                                {metric.value}
                              </span>
                              <span className={`w-1.5 h-1.5 rounded-full ${metric.dot}`} aria-hidden="true" />
                            </div>
                            <div className="text-[9.5px] text-slate-500 mt-1.5 font-medium leading-tight">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Bottom Analytics Grid: Attendance Donut + 14-Day Bar Chart */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        {/* Donut Chart Card */}
                        <div className="sm:col-span-5 p-3 rounded-xl bg-white border border-slate-200/90 flex flex-col justify-between shadow-2xs">
                          <div className="text-[10px] font-semibold text-[#0F172A]">
                            Today&apos;s Attendance
                          </div>
                          <div className="my-2 flex items-center justify-center">
                            <div className="relative w-20 h-20 flex items-center justify-center">
                              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                                <defs>
                                  <linearGradient id="pugarch-donut-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#DC2626" />
                                    <stop offset="100%" stopColor="#2563EB" />
                                  </linearGradient>
                                </defs>
                                <circle
                                  cx="40"
                                  cy="40"
                                  r={radius}
                                  fill="none"
                                  stroke="#E2E8F0"
                                  strokeWidth="8"
                                />
                                <circle
                                  cx="40"
                                  cy="40"
                                  r={radius}
                                  fill="none"
                                  stroke="url(#pugarch-donut-grad)"
                                  strokeWidth="8"
                                  strokeLinecap="round"
                                  strokeDasharray={circumference}
                                  strokeDashoffset={strokeDashoffset}
                                />
                              </svg>
                              <span className="absolute font-display font-extrabold text-sm text-[#0F172A] tabular-nums">
                                80%
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-[9px] text-slate-500 pt-1 border-t border-slate-100">
                            <span className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" aria-hidden="true" />
                              Absent
                            </span>
                            <span className="flex items-center gap-1 font-semibold text-[#2563EB] tabular-nums">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                              80%
                            </span>
                          </div>
                        </div>

                        {/* Interactive 14-Day Bar Chart Card */}
                        <div className="sm:col-span-7 p-3 rounded-xl bg-white border border-slate-200/90 flex flex-col justify-between shadow-2xs">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-semibold text-[#0F172A]">Check-In Telemetry</span>
                            <span className="font-mono text-[9px] font-semibold text-[#2563EB] tabular-nums">
                              {hoveredBar ? `Day ${hoveredBar.day} · ${hoveredBar.pct}%` : '14 Days'}
                            </span>
                          </div>

                          <div className="h-24 flex items-end justify-between gap-1 pt-3 border-b border-slate-100">
                            {DAILY_BARS.map((bar) => {
                              const isBarHovered = hoveredBar?.day === bar.day;
                              return (
                                <div
                                  key={bar.day}
                                  onMouseEnter={() => setHoveredBar(bar)}
                                  onMouseLeave={() => setHoveredBar(null)}
                                  className="flex-1 flex flex-col items-center gap-1 h-full justify-end cursor-pointer"
                                >
                                  <div
                                    className={`w-full max-w-[9px] rounded-t-sm transition-all duration-150 ${
                                      bar.tone === 'blue'
                                        ? isBarHovered
                                          ? 'bg-[#1D4ED8] scale-y-105'
                                          : 'bg-[#2563EB]'
                                        : bar.tone === 'red'
                                          ? isBarHovered
                                            ? 'bg-[#B91C1C] scale-y-105'
                                            : 'bg-[#DC2626]'
                                          : isBarHovered
                                            ? 'bg-slate-400'
                                            : 'bg-slate-300'
                                    }`}
                                    style={{ height: `${bar.pct}%` }}
                                  />
                                </div>
                              );
                            })}
                          </div>

                          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400 pt-1 tabular-nums">
                            <span>Day 1</span>
                            <span>Day 5</span>
                            <span>Day 10</span>
                            <span>Day 14</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {activeTab === 'Departments' && (
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono font-semibold text-[#2563EB] uppercase tracking-wider">
                        Active Departments · 4 Units
                      </div>
                      {DEPARTMENT_ROWS.map((dept) => (
                        <div
                          key={dept.name}
                          className="p-2.5 rounded-xl bg-white border border-slate-200/90 flex items-center justify-between shadow-2xs"
                        >
                          <div>
                            <div className="text-[11px] font-bold text-[#0F172A]">{dept.name}</div>
                            <div className="text-[9.5px] text-slate-500">{dept.headcount}</div>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200/70 text-[9.5px] font-mono font-semibold text-[#2563EB]">
                            {dept.compliance}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'Location Tracker' && (
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono font-semibold text-[#DC2626] uppercase tracking-wider">
                        Live Geofence &amp; Site Telemetry
                      </div>
                      {LOCATION_SITES.map((loc) => (
                        <div
                          key={loc.site}
                          className="p-2.5 rounded-xl bg-white border border-slate-200/90 flex items-center justify-between shadow-2xs"
                        >
                          <div>
                            <div className="text-[11px] font-bold text-[#0F172A]">{loc.site}</div>
                            <div className="text-[9.5px] text-slate-500">{loc.status}</div>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[9.5px] font-mono font-semibold ${
                              loc.tone === 'red'
                                ? 'bg-red-50 text-[#DC2626] border border-red-200/70'
                                : 'bg-blue-50 text-[#2563EB] border border-blue-200/70'
                            }`}
                          >
                            {loc.staff}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'Reports' && (
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono font-semibold text-[#0F172A] uppercase tracking-wider">
                        ISO Audit &amp; Telemetry Exports
                      </div>
                      {REPORT_EXPORTS.map((rep) => (
                        <div
                          key={rep.title}
                          className="p-2.5 rounded-xl bg-white border border-slate-200/90 flex items-center justify-between shadow-2xs"
                        >
                          <div>
                            <div className="text-[11px] font-bold text-[#0F172A]">{rep.title}</div>
                            <div className="text-[9.5px] text-slate-500">{rep.meta}</div>
                          </div>
                          <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[9px] font-mono font-semibold text-emerald-700">
                            {rep.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
  );
}
