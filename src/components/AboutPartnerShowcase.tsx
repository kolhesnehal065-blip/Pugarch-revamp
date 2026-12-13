'use client';

import {
  Building2,
  Calendar,
  Download,
  FileBarChart2,
  Globe,
  LayoutDashboard,
  MapPin,
  Search,
  Settings,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { TiltCard } from './TiltCard';

const TABLET_NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Account Setting', icon: Settings, active: false },
  { label: 'Departments', icon: Building2, active: false },
  { label: 'Extension Officer', icon: UserCheck, active: false },
  { label: 'Your Diary', icon: Calendar, active: false },
  { label: 'Add User', icon: UserPlus, active: false },
  { label: 'Reports', icon: FileBarChart2, active: false },
  { label: 'Location Tracker', icon: MapPin, active: false },
  { label: 'Download Employee', icon: Download, active: false },
  { label: 'Change Language', icon: Globe, active: false },
];

const TABLET_METRICS = [
  { label: 'Clients', value: '5', accent: 'text-[#5D297D]' },
  { label: 'Sites', value: '9', accent: 'text-slate-900' },
  { label: 'Incidents', value: '0', accent: 'text-emerald-700' },
  { label: 'Check In', value: '7', accent: 'text-[#5D297D]' },
  { label: 'Late Show', value: '5', accent: 'text-amber-700' },
  { label: 'No Show', value: '3', accent: 'text-[#BC1823]' },
];

const DAILY_BARS = [
  { day: '1', height: 24, tone: 'blue' as const },
  { day: '2', height: 34, tone: 'slate' as const },
  { day: '3', height: 28, tone: 'blue' as const },
  { day: '4', height: 52, tone: 'blue' as const },
  { day: '5', height: 36, tone: 'red' as const },
  { day: '6', height: 68, tone: 'blue' as const },
  { day: '7', height: 42, tone: 'slate' as const },
  { day: '8', height: 58, tone: 'blue' as const },
  { day: '9', height: 44, tone: 'red' as const },
  { day: '10', height: 30, tone: 'slate' as const },
  { day: '11', height: 48, tone: 'blue' as const },
  { day: '12', height: 34, tone: 'red' as const },
  { day: '13', height: 26, tone: 'slate' as const },
  { day: '14', height: 40, tone: 'blue' as const },
];

export function AboutPartnerShowcase() {
  // SVG Donut geometry: radius 32, circumference ~ 201.06
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const attendancePct = 80;
  const strokeDashoffset = circumference * (1 - attendancePct / 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left Editorial Copy matching User Specification in Light Theme */}
      <div className="lg:col-span-6 space-y-6">
        <div className="inline-flex items-center gap-3 text-xs font-mono font-bold tracking-wider uppercase text-[#5D297D]">
          <span
            className="h-0.5 w-6 rounded-full bg-gradient-to-r from-[#BC1823] to-[#5D297D]"
            aria-hidden="true"
          />
          <span>ABOUT US</span>
        </div>

        <h1
          className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight leading-[1.08]"
          style={{ textWrap: 'balance' }}
        >
          Your Technology Partner for the{' '}
          <span className="bg-gradient-to-r from-[#BC1823] to-[#5D297D] bg-clip-text text-transparent">
            Future
          </span>
        </h1>

        <div className="space-y-4 text-slate-600 text-base sm:text-[17px] leading-relaxed">
          <p>
            <strong className="font-semibold text-slate-900">PugArch Technology Pvt. Ltd.</strong> is an
            IT solutions provider specializing in website and application development, technology
            consultancy, and resource augmentation.
          </p>
          <p>
            Founded to build reliable, scalable, and practical software, we help organizations across
            industries modernize their daily operations and public-facing portals.
          </p>
          <p>
            Every project we ship is held to strict standards for performance, ISO-aligned security,
            and long-term maintainability.
          </p>
        </div>
      </div>

      {/* Right Light-Themed Interactive Tablet Dashboard Mockup */}
      <div className="lg:col-span-6">
        <TiltCard className="rounded-[28px] bg-slate-900 p-2.5 sm:p-3.5 shadow-(--shadow-elevated) border border-slate-800">
          <div className="tilt-inner rounded-[20px] bg-slate-50 border border-slate-200 overflow-hidden">
            {/* Tablet Top Status Bar */}
            <div className="px-4 py-1.5 bg-white border-b border-slate-200/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>PugArch Command Console</span>
              <span className="tabular-nums">10:15 AM · 100%</span>
            </div>

            <div className="grid grid-cols-12 min-h-[340px]">
              {/* Tablet Sidebar */}
              <aside className="col-span-4 sm:col-span-4 bg-white border-r border-slate-200/90 p-2.5 sm:p-3 flex flex-col justify-between">
                <div>
                  <div className="px-1.5 pb-2.5 mb-2 border-b border-slate-100">
                    <img
                      src="/assets/aistudio/image_1b6b2826.png"
                      alt="PugArch"
                      className="h-5 w-auto object-contain"
                    />
                  </div>
                  <ul className="space-y-0.5">
                    {TABLET_NAV_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li
                          key={item.label}
                          className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-medium truncate ${
                            item.active
                              ? 'bg-blue-50 text-[#5D297D] font-semibold border border-blue-200/70'
                              : 'text-slate-600'
                          }`}
                        >
                          <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span className="truncate">{item.label}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </aside>

              {/* Tablet Main Dashboard Canvas */}
              <div className="col-span-8 sm:col-span-8 p-3 sm:p-4 space-y-3 bg-slate-50/90">
                {/* Search Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1 flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-[10px] text-slate-400">
                    <Search className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                    <span className="truncate">Search sites, staff, or alerts...</span>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#BC1823] to-[#5D297D] flex items-center justify-center text-white shrink-0">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </div>

                {/* 6 KPI Stat Tiles */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {TABLET_METRICS.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-2 rounded-xl bg-white border border-slate-200/90 text-center shadow-2xs"
                    >
                      <div
                        className={`font-display font-extrabold text-sm leading-none tabular-nums ${metric.accent}`}
                      >
                        {metric.value}
                      </div>
                      <div className="text-[9px] text-slate-500 mt-1 truncate font-medium">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Analytics Grid: Attendance Donut + 14-Day Bar Chart */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  {/* Donut Chart Card */}
                  <div className="sm:col-span-5 p-3 rounded-xl bg-white border border-slate-200/90 flex flex-col justify-between shadow-2xs">
                    <div className="text-[10px] font-semibold text-slate-800">
                      Todays Attendance
                    </div>
                    <div className="my-2 flex items-center justify-center">
                      <div className="relative w-20 h-20 flex items-center justify-center">
                        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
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
                            stroke="#5D297D"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                          />
                        </svg>
                        <span className="absolute font-display font-extrabold text-sm text-slate-900 tabular-nums">
                          80%
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[9px] text-slate-500 pt-1 border-t border-slate-100">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300" aria-hidden="true" />
                        Absent
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-[#5D297D] tabular-nums">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5D297D]" aria-hidden="true" />
                        80%
                      </span>
                    </div>
                  </div>

                  {/* Bar Chart Card */}
                  <div className="sm:col-span-7 p-3 rounded-xl bg-white border border-slate-200/90 flex flex-col justify-between shadow-2xs">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-semibold text-slate-800">Check-In Telemetry</span>
                      <span className="font-mono text-[9px] text-slate-400">14 Days</span>
                    </div>

                    <div className="h-24 flex items-end justify-between gap-1 pt-3 border-b border-slate-100">
                      {DAILY_BARS.map((bar) => (
                        <div key={bar.day} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <div
                            className={`w-full max-w-[8px] rounded-t-sm ${
                              bar.tone === 'blue'
                                ? 'bg-[#5D297D]'
                                : bar.tone === 'red'
                                  ? 'bg-[#BC1823]'
                                  : 'bg-slate-300'
                            }`}
                            style={{ height: `${bar.height}%` }}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-[8px] font-mono text-slate-400 pt-1 tabular-nums">
                      <span>1</span>
                      <span>4</span>
                      <span>7</span>
                      <span>10</span>
                      <span>14</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
  );
}
