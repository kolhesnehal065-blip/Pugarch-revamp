'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CRITIC_QUOTES = [
  {
    quote:
      'Basilico achieves the rare alchemy of theatre and restraint. The Truffle Wagyu Ribeye alone justifies a pilgrimage.',
    critic: 'The New York Culinary Review',
    rating: '★★★★★',
  },
  {
    quote:
      'Chef Alexander Thorne conducts the evening like a chamber symphony—quietly luminous, deeply assured, and unforgettable.',
    critic: 'Gastronome International',
    rating: '★★★★★',
  },
  {
    quote:
      'From the subterranean Grand Cru cellar to the final Valrhona soufflé, Basilico sets the benchmark for nocturnal fine dining.',
    critic: 'Michelin Table Dispatch',
    rating: '★★★★★',
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = CRITIC_QUOTES[index];

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + CRITIC_QUOTES.length) % CRITIC_QUOTES.length);
  const handleNext = () =>
    setIndex((prev) => (prev + 1) % CRITIC_QUOTES.length);

  return (
    <section
      aria-label="Food Critic Acclaim"
      className="w-full py-24 bg-[#070707]"
    >
      <div className="mx-auto max-w-[1280px] px-6 text-center">
        <span className="text-xs font-light uppercase tracking-[0.28em] text-[#D9A35F]">
          Critical Acclaim
        </span>

        <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-md shadow-[0_0_30px_rgba(217,163,95,0.1)]">
          <div className="text-sm tracking-[0.3em] text-[#D9A35F] mb-5">
            {current.rating}
          </div>

          <blockquote className="font-serif italic text-xl sm:text-3xl leading-relaxed text-white">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-6 text-xs font-light uppercase tracking-[0.24em] text-[#BDBDBD]">
            — {current.critic}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous critic quote"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#D9A35F] hover:text-[#D9A35F] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next critic quote"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#D9A35F] hover:text-[#D9A35F] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
