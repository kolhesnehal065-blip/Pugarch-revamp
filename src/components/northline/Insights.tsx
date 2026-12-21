'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface InsightsProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const INSIGHTS = [
  {
    date: 'BEAT OPERATIONS',
    title: 'Beat-Wise Attendance with Face Recognition & Patrol Logs',
    excerpt:
      'Verify ranger shifts at remote beat checkpoints and capture continuous foot patrolling logs.',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2070&auto=format&fit=crop',
  },
  {
    date: 'CONSERVATION GIS',
    title: 'KML-Based Territory Mapping & Wildlife Monitoring',
    excerpt:
      'Overlay beat boundaries, sensitive habitats, and wildlife sightings across one offline-ready map.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop',
  },
  {
    date: 'FIELD EVIDENCE',
    title: 'Incident Reporting with Photo/Video Proof & Offline Sync',
    excerpt:
      'Capture geo-tagged evidence in zero-network forest zones and sync automatically to command dashboards.',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
  },
];

export function Insights({ scrollContainerRef }: InsightsProps) {
  return (
    <section
      id="northline-insights"
      className="w-full bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#d4af37]">
              Conservation Telemetry
            </h3>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
              Field Logs &amp; Monitoring
            </h2>
          </div>

          <button
            type="button"
            className="self-start md:self-auto rounded-sm border border-gray-300 bg-transparent px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-gray-900 hover:border-[#d4af37] hover:text-[#d4af37] transition-colors cursor-pointer"
          >
            View All Insights
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INSIGHTS.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-50px' }),
              }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              className="group flex flex-col h-full overflow-hidden rounded-lg"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col flex-grow justify-between bg-gray-50 border border-t-0 border-gray-100 p-6">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
                    {post.date}
                  </div>
                  <h4 className="mt-2 text-lg font-bold text-gray-900 group-hover:text-[#d4af37] transition-colors leading-snug">
                    {post.title}
                  </h4>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <a
                  href="#northline-cta"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-900 group-hover:text-[#d4af37] transition-colors"
                >
                  <span>Read More</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
