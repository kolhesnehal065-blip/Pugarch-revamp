'use client';

import { Home, Paintbrush, Search, TrendingUp } from 'lucide-react';

const SERVICES = [
  {
    title: 'Incident Reporting',
    description:
      'Instant incident reporting & tracking with photo evidence, severity tags, and SLA resolution timers.',
    Icon: Search,
  },
  {
    title: 'Compliance & Vendors',
    description:
      'Centralized compliance & vendor management keeping safety audits, contracts, and renewals on track.',
    Icon: Home,
  },
  {
    title: 'Multi-Location View',
    description:
      'Unified multi-location dashboards comparing site uptime, asset health, and shift coverage in real time.',
    Icon: TrendingUp,
  },
  {
    title: 'Maintenance Alerts',
    description:
      'Automated maintenance scheduling & alerts before equipment downtime disrupts your facility operations.',
    Icon: Paintbrush,
  },
];

export function Services() {
  return (
    <section id="luxonn-services" className="relative w-full py-24 bg-[#111111]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-14">
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4A95F]">
            Smart Operations
          </span>
          <h2 className="mt-2 font-bebas text-5xl sm:text-6xl uppercase tracking-[0.1em] text-white leading-none">
            Platform Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl glass p-7 transition-all duration-500 border-t-2 border-t-transparent hover:border-t-[#D4A95F]"
            >
              {/* Radial gold blur behind card on hover */}
              <div
                className="pointer-events-none absolute -top-12 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-[#D4A95F]/20 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#D4A95F] transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-bebas text-2xl tracking-[0.08em] text-white">
                  {title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm font-light leading-relaxed text-[#A0A0A0]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
