'use client';

import { RefObject, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TastingMenuProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const TASTING_ACTS = [
  {
    act: 'Act I · Prelude',
    courses: [
      '01. Smoked Sea Trout Roe & Buckwheat Blini',
      '02. Roasted Jerusalem Artichoke Velouté',
    ],
  },
  {
    act: 'Act II · Hearth & Sea',
    courses: [
      '03. Hokkaido Scallop, Champagne & Saffron',
      '04. Hand-Rolled Agnolotti, White Alba Truffle',
      '05. A5 Miyazaki Wagyu Ribeye, Black Garlic Jus',
    ],
  },
  {
    act: 'Act III · Finale',
    courses: [
      '06. Blood Orange & Verbena Palate Cleanser',
      '07. Valrhona 70% Gold Leaf Soufflé',
    ],
  },
];

export function TastingMenu({ scrollContainerRef }: TastingMenuProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const scroller = scrollContainerRef?.current ?? undefined;
    const ctx = gsap.context(() => {
      const cols = root.querySelectorAll('[data-tasting-col]');
      if (cols.length === 0) return;

      gsap.fromTo(
        cols,
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.25,
          stagger: 0.22,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            scroller,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [scrollContainerRef]);

  return (
    <section
      id="basilico-tasting"
      ref={sectionRef}
      className="relative w-full py-24 bg-[#070707] border-y border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <span className="text-xs font-light uppercase tracking-[0.28em] text-[#D9A35F]">
              Seven-Course Degustation
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-white">
              Special Tasting Menu
            </h2>
          </div>
          <div className="text-sm font-light text-[#BDBDBD]">
            $245 per guest · $395 with Grand Cru Wine Pairing
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TASTING_ACTS.map((group) => (
            <div
              key={group.act}
              data-tasting-col
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md shadow-[0_0_30px_rgba(217,163,95,0.1)]"
            >
              <h3 className="font-serif text-2xl text-[#D9A35F] mb-5">
                {group.act}
              </h3>
              <ul className="space-y-3.5 text-sm font-light text-[#BDBDBD]">
                {group.courses.map((course) => (
                  <li key={course} className="leading-relaxed">
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
