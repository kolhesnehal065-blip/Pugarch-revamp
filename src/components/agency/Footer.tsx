'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Globe, Sparkles } from 'lucide-react';

const Instagram = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Twitter = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Linkedin = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface FooterProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const NAV_LINKS = ['Capabilities', 'Modules', 'Platform', 'Demo'];
const CAPABILITY_LINKS = [
  'Face Recognition Attendance',
  'Route Planning & Mapping',
  'Expense Claim Submission',
  'SOS Alerts & Offline Mode',
];

const SOCIALS = [
  { label: 'Instagram', Icon: Instagram },
  { label: 'Twitter', Icon: Twitter },
  { label: 'LinkedIn', Icon: Linkedin },
  { label: 'Website', Icon: Globe },
];

export function Footer({ scrollContainerRef }: FooterProps) {
  return (
    <footer
      id="agency-footer"
      className="relative w-full pt-24 pb-12 border-t border-white/10 bg-[#0c1128]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Massive Bold CTA Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-100px' }),
          }}
          transition={{ duration: 0.8 }}
          className="pb-20 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div className="max-w-2xl">
            <span className="inline-block mb-4 text-xs font-bold uppercase tracking-widest text-[#00f0ff]">
              Deploy Field Management
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.05] text-white">
              Revolutionize your{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                field ops.
              </span>
            </h2>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-2.5 self-start md:self-auto rounded-full bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>Launch Sandbox</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>

        {/* 4-Column Links Area */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-white font-black tracking-tighter text-xl">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-purple-500">
                <Sparkles className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              </span>
              <span>
                FIELD<span className="text-[#00f0ff]">OPS</span>
              </span>
            </div>
            <p className="text-sm font-light leading-relaxed text-[#9ca3af]">
              Real-time coordination and tracking for sales, service, and
              inspection teams.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href={`#agency-${link.toLowerCase()}`}
                    className="text-sm font-light text-[#9ca3af] hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Capabilities */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Capabilities
            </h3>
            <ul className="space-y-2.5">
              {CAPABILITY_LINKS.map((item) => (
                <li key={item}>
                  <span className="text-sm font-light text-[#9ca3af]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Socials */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#agency-footer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#d1d5db] hover:border-[#00f0ff]/50 hover:text-white hover:scale-105 transition-all"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4b5563]">
          <p>© {new Date().getFullYear()} PugArch Field Management Solution. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#agency-footer" className="hover:text-[#9ca3af] transition-colors">
              Privacy Policy
            </a>
            <a href="#agency-footer" className="hover:text-[#9ca3af] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
