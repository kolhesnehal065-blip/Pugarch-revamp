'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Briefcase, FileSignature, HardHat, Key } from 'lucide-react';

interface ServicesProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const SERVICES = [
  {
    title: 'Beat-Wise Attendance',
    description:
      'Beat-wise attendance with face recognition for verified ranger check-ins.',
    Icon: Key,
  },
  {
    title: 'Inspection & Patrol Logs',
    description:
      'Structured beat inspection logs and foot patrolling logs with GPS tracks.',
    Icon: FileSignature,
  },
  {
    title: 'Wildlife & KML Mapping',
    description:
      'Real-time wildlife monitoring paired with KML-based territory mapping.',
    Icon: Briefcase,
  },
  {
    title: 'Incident Proof & Offline Sync',
    description:
      'Incident reporting with photo/video proof and an offline sync-enabled dashboard.',
    Icon: HardHat,
  },
];

export function Services({ scrollContainerRef }: ServicesProps) {
  return (
    <section
      id="northline-services"
      className="w-full bg-gray-50 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-50px' }),
          }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-2xl text-center mb-14"
        >
          <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#d4af37]">
            Platform Capabilities
          </h3>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            Dedicated Forest Department Tools
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map(({ title, description, Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-50px' }),
              }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="group rounded-lg border border-gray-100 bg-white p-8 transition-all duration-300 hover:border-[#d4af37] hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37]/15 text-[#d4af37]">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </div>

              <h4 className="mt-6 text-lg font-bold text-gray-900">{title}</h4>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {description}
              </p>

              <a
                href="#northline-cta"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-900 group-hover:text-[#d4af37] transition-colors"
              >
                <span>Learn More</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
