'use client';

import { RefObject } from 'react';
import { motion } from 'motion/react';
import { Building2, Gem, TrendingUp, User } from 'lucide-react';

interface FeaturesGridProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const FEATURES = [
  {
    title: 'Trophy Assets',
    description: 'LEED-certified Class-A towers in Tier-1 financial districts.',
    Icon: Building2,
  },
  {
    title: 'Bespoke Advisory',
    description: 'Tailored acquisition & leasing strategies for global enterprises.',
    Icon: Gem,
  },
  {
    title: 'Dedicated Partners',
    description: 'Senior principal oversight from site selection to occupancy.',
    Icon: User,
  },
  {
    title: 'Proven Returns',
    description: 'Data-backed yield optimization across 5M+ sq. ft. managed.',
    Icon: TrendingUp,
  },
];

export function FeaturesGrid({ scrollContainerRef }: FeaturesGridProps) {
  return (
    <section
      aria-label="Core Advantages"
      className="relative z-20 mx-auto max-w-7xl px-6 md:px-8 lg:-mt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          ...(scrollContainerRef ? { root: scrollContainerRef } : { margin: '-50px' }),
        }}
        transition={{ duration: 0.65 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border border-white/10 border-t-white/25 bg-[#0B0E14]/80 backdrop-blur-md shadow-2xl"
      >
        {FEATURES.map(({ title, description, Icon }) => (
          <div
            key={title}
            className="group p-7 transition-colors hover:bg-white/[0.04]"
          >
            <Icon
              className="h-7 w-7 text-[#d4af37] transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            />
            <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
            <p className="mt-1.5 text-sm text-gray-400 leading-relaxed">
              {description}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
