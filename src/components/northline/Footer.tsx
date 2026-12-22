'use client';

import { Link, Mail, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-[#0B0E14] border-t border-white/10 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column (col-span-2) */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex items-end gap-1" aria-hidden="true">
                <span className="w-1.5 h-5 bg-[#d4af37] rounded-xs" />
                <span className="w-1.5 h-7 bg-[#d4af37] rounded-xs" />
                <span className="w-1.5 h-9 bg-[#d4af37] rounded-xs" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight text-white">
                  VANRAKSHAK
                </span>
                <span className="text-[8px] font-semibold tracking-[0.34em] text-[#d4af37] mt-1">
                  FOREST SUITE
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Smart Conservation Management—a dedicated platform for forest
              departments to manage operations, safety, and environmental
              monitoring.
            </p>

            <div className="flex items-center gap-3">
              {[
                { label: 'Website', Icon: Link },
                { label: 'Direct Chat', Icon: MessageCircle },
                { label: 'Email', Icon: Mail },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#northline-cta"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 bg-white/5 text-gray-400 hover:border-[#d4af37] hover:text-[#d4af37] transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* 3 Link Columns */}
          {[
            {
              heading: 'Operations',
              links: ['Beat Attendance', 'Inspection Logs', 'Foot Patrolling', 'Offline Sync'],
            },
            {
              heading: 'Monitoring',
              links: ['Wildlife Tracking', 'KML Territory Map', 'Incident Proof', 'Command Hub'],
            },
            {
              heading: 'Platform',
              links: ['Forest Suite', 'PugArch Tech', 'info@pugarch.in', 'Request Demo'],
            },
          ].map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#d4af37] mb-4">
                {col.heading}
              </h3>
              <ul className="space-y-2.5 text-sm text-gray-400">
                {col.links.map((item) => (
                  <li key={item}>
                    <a
                      href="#northline-hero"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} PugArch Forest Management Solution. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#northline-cta" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#northline-cta" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
