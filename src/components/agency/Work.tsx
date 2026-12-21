'use client';

import { RefObject, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface WorkProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
  autoCycle?: boolean;
}

const PROJECTS = [
  {
    name: 'Face ID Check-In',
    category: 'Attendance with Face Recognition',
    description:
      'Instant biometric attendance verification with live geo-coordinates for distributed field teams.',
    image:
      'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionitems/1781522720269-Pixzen.webp',
  },
  {
    name: 'Route Mapping',
    category: 'Route Planning & Mapping',
    description:
      'Smart territory beat planning, live GPS tracking, and tour & marketing activity logging.',
    image:
      'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionitems/1781631791578-Wander_Hero.webp',
  },
  {
    name: 'Custom Forms',
    category: 'Custom Data Collection Forms',
    description:
      'Configurable inspection checklists, photo capture, and instant expense claim submission.',
    image:
      'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionitems/1781671943344-Agentify_Hero.webp',
  },
  {
    name: 'SOS Emergency',
    category: 'SOS Emergency Alerts',
    description:
      'One-tap distress beacons that broadcast exact field coordinates to command dispatchers.',
    image:
      'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionitems/1781679053418-Future_Carousel.webp',
  },
  {
    name: 'Offline Mode',
    category: 'Offline Mode Functionality',
    description:
      'Continue capturing visits, forms, and expenses in zero-network zones with automatic sync.',
    image:
      'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionitems/1781670271708-Genova_Hero.webp',
  },
];

export function Work({ scrollContainerRef, autoCycle = false }: WorkProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!autoCycle || isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [autoCycle, isHovered]);

  return (
    <section
      id="agency-work"
      className="relative w-full py-24 sm:py-32 bg-[#0c1128]"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-100px' }),
          }}
          transition={{ duration: 0.8 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-block mb-3 text-xs font-bold uppercase tracking-widest text-[#b026ff]">
              Field Suite Modules
            </span>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tighter leading-[1.1] text-white">
              Core Workflows
            </h2>
          </div>

          <a
            href="#agency-footer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#d1d5db] hover:text-white transition-colors"
          >
            <span className="relative py-1">
              View All Modules
              <span
                className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#00f0ff] to-[#b026ff] transition-all duration-300 group-hover:w-full"
                aria-hidden="true"
              />
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-[#00f0ff] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>

        {/* Expanding Flex Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-100px' }),
          }}
          transition={{ duration: 0.8, delay: 0.1 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="flex flex-col md:flex-row gap-3 h-[560px] md:h-[400px] w-full"
        >
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.article
                key={project.name}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                animate={{ flex: isActive ? 4 : 0.8 }}
                transition={{ ease: [0.25, 1, 0.5, 1], duration: 0.6 }}
                tabIndex={0}
                className="group relative min-w-0 min-h-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0c1128] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f0ff]"
              >
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.category}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                {/* Dark gradient scrim for contrast */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-100'
                      : 'bg-black/60 opacity-90'
                  }`}
                  aria-hidden="true"
                />

                {/* Content Overlay */}
                <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                  {isActive ? (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      className="max-w-md"
                    >
                      <span className="inline-block mb-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#00f0ff] backdrop-blur-md">
                        {project.category}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tighter text-white">
                        {project.name}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm font-light leading-relaxed text-[#d1d5db] line-clamp-2">
                        {project.description}
                      </p>
                      <button
                        type="button"
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-bold uppercase tracking-widest text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <span>Explore Module</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </motion.div>
                  ) : (
                    <div className="flex items-center md:justify-center">
                      <span className="text-sm sm:text-base font-bold tracking-tight text-white/85 md:-rotate-90 md:whitespace-nowrap">
                        {project.name}
                      </span>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
