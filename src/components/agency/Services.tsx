'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';
import { Compass, Layers, Palette, TrendingUp } from 'lucide-react';

interface ServicesProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const SERVICES = [
  {
    title: 'Face Recognition Attendance',
    tag: '01 · Verified Check-In',
    description:
      'Attendance with face recognition and geo-tagged timestamps ensures authentic field check-ins across every territory.',
    Icon: Layers,
    accent: 'from-blue-400/20 to-purple-500/20',
    iconColor: 'text-[#00f0ff]',
  },
  {
    title: 'Route Planning & Mapping',
    tag: '02 · Live Territory',
    description:
      'Optimize daily beat plans, live route mapping, and tour & marketing activity logging for sales and inspection crews.',
    Icon: Compass,
    accent: 'from-purple-500/20 to-blue-400/20',
    iconColor: 'text-[#b026ff]',
  },
  {
    title: 'Forms & Expense Claims',
    tag: '03 · Field Reporting',
    description:
      'Custom data collection forms paired with instant expense claim submission and receipt verification from the field.',
    Icon: Palette,
    accent: 'from-blue-400/20 to-purple-500/20',
    iconColor: 'text-[#00f0ff]',
  },
  {
    title: 'SOS Alerts & Offline Mode',
    tag: '04 · Zero-Drop Reliability',
    description:
      'One-tap SOS emergency alerts and full offline mode functionality that auto-syncs once connectivity returns.',
    Icon: TrendingUp,
    accent: 'from-purple-500/20 to-blue-400/20',
    iconColor: 'text-[#b026ff]',
  },
];

export function Services({ scrollContainerRef }: ServicesProps) {
  return (
    <section
      id="agency-services"
      className="relative w-full py-24 sm:py-32 bg-[#0c1128]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-100px' }),
          }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-14"
        >
          <span className="inline-block mb-4 text-xs font-bold uppercase tracking-widest text-[#00f0ff]">
            Core Field Capabilities
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tighter leading-tight text-white">
            Built for Real-Time{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              On-Field Operations
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map(({ title, tag, description, Icon, accent, iconColor }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-100px' }),
              }}
              transition={{ duration: 0.8, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10 backdrop-blur-md transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.08]"
            >
              {/* Quarter-circle corner icon background */}
              <div
                className={`absolute top-0 right-0 flex h-24 w-24 items-start justify-end rounded-bl-full bg-gradient-to-bl ${accent} border-b border-l border-white/10 p-5 transition-transform duration-500 group-hover:scale-110`}
              >
                <Icon className={`h-6 w-6 ${iconColor}`} aria-hidden="true" />
              </div>

              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#9ca3af] mb-4">
                {tag}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tighter text-white mb-3 pr-16">
                {title}
              </h3>
              <p className="text-sm sm:text-base font-light leading-relaxed text-[#d1d5db] max-w-md">
                {description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
