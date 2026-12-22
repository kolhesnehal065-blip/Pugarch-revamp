'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface FeaturedPropertiesProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const PROPERTIES = [
  {
    title: 'KML Territory Mapping',
    location: 'Range & Beat Boundaries',
    specs: 'KML LAYERS • OFFLINE TOPO',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Foot Patrolling & Inspection',
    location: 'Beat-Wise Range Coverage',
    specs: 'BEAT INSPECTION • PATROL LOGS',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
  },
  {
    title: 'Incident & Wildlife Logs',
    location: 'Photo & Video Evidence',
    specs: 'WILDLIFE • PHOTO/VIDEO PROOF',
    image:
      'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2072&auto=format&fit=crop',
  },
];

export function FeaturedProperties({
  scrollContainerRef,
}: FeaturedPropertiesProps) {
  return (
    <section
      id="northline-properties"
      className="w-full bg-[#0B0E14] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#d4af37]">
              Conservation Modules
            </h3>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Forest Operations &amp; Monitoring
            </h2>
          </div>

          <button
            type="button"
            className="self-start md:self-auto rounded-sm border border-gray-700 bg-transparent px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-white hover:border-[#d4af37] hover:text-[#d4af37] transition-colors cursor-pointer"
          >
            View All Modules
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROPERTIES.map((prop, index) => (
            <motion.article
              key={prop.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-50px' }),
              }}
              transition={{ duration: 0.55, delay: index * 0.15 }}
              className="group overflow-hidden rounded-lg bg-[#162032]"
            >
              <div className="relative h-64 md:h-72 overflow-hidden">
                <img
                  src={prop.image}
                  alt={`${prop.title} in ${prop.location}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="p-6">
                <h4 className="text-xl font-bold text-white">{prop.title}</h4>
                <p className="mt-1 text-sm text-gray-400">{prop.location}</p>
                <div className="mt-4 pb-4 border-b border-white/10 text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
                  {prop.specs}
                </div>
                <a
                  href="#northline-cta"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white hover:text-[#d4af37] transition-colors"
                >
                  <span>View Details</span>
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
