'use client';

import { RefObject, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FeaturedDishesProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const FEATURED_DISHES = [
  {
    name: 'Face ID & GPS Check-In',
    price: '99.4%',
    description: 'Face recognition attendance tracking with GPS-based check-in/out.',
    image:
      'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Shift & Roster Control',
    price: '24/7',
    description: 'Automated shift & roster management with field visit scheduling & tracking.',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Payroll & Appraisals',
    price: '1-Click',
    description: 'Seamless payroll integration paired with performance & appraisal modules.',
    image:
      'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Self-Service & Docs',
    price: '100%',
    description: 'Employee self-service portal backed by a secure document repository.',
    image:
      'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=800&auto=format&fit=crop',
  },
];

const FULL_MENU = [
  {
    category: 'Starters',
    items: [
      { name: 'Oscietra Caviar Tartlet, Crème Fraîche', price: '$75' },
      { name: 'Heirloom Burrata, Roasted Black Fig & Aged Balsamic', price: '$42' },
      { name: 'Hokkaido Scallop Crudo, Yuzu & White Truffle', price: '$56' },
    ],
  },
  {
    category: 'Mains',
    items: [
      { name: 'A5 Miyazaki Truffle Wagyu Ribeye', price: '$145' },
      { name: 'Butter-Poached Maine Lobster, Saffron Bisque', price: '$118' },
      { name: 'Herb-Crusted Rack of Lamb, Smoked Parsnip Purée', price: '$94' },
    ],
  },
  {
    category: 'Desserts',
    items: [
      { name: 'Valrhona 70% Gold Leaf Soufflé', price: '$34' },
      { name: 'Tahitian Vanilla Mille-Feuille, Espresso Gelato', price: '$28' },
      { name: 'Artisanal Cellar Cheese & Honeycomb Flight', price: '$38' },
    ],
  },
];

export function FeaturedDishes({ scrollContainerRef }: FeaturedDishesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const scroller = scrollContainerRef?.current ?? undefined;
    const ctx = gsap.context(() => {
      const cards = root.querySelectorAll('[data-dish-card]');
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.16,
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

  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (menuOpen) {
      if (container) {
        container.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'hidden';
      }
    } else {
      if (container) {
        container.style.overflow = '';
      } else {
        document.body.style.overflow = '';
      }
    }
    return () => {
      if (container) {
        container.style.overflow = '';
      } else {
        document.body.style.overflow = '';
      }
    };
  }, [menuOpen, scrollContainerRef]);

  return (
    <section
      id="basilico-menu"
      ref={sectionRef}
      className="relative w-full py-24 bg-[#070707]"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-light uppercase tracking-[0.28em] text-[#D9A35F]">
              Workforce Modules
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-white">
              Core EMS Suite
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="self-start sm:self-auto rounded-full border border-[#D9A35F]/70 bg-white/5 px-6 py-2.5 text-xs font-light uppercase tracking-[0.2em] text-[#D9A35F] backdrop-blur-md hover:bg-[#D9A35F] hover:text-[#070707] transition-all duration-300 cursor-pointer"
          >
            View All Features
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_DISHES.map((dish) => (
            <article
              key={dish.name}
              data-dish-card
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-[0_0_30px_rgba(217,163,95,0.1)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg text-white">{dish.name}</h3>
                  <span className="text-sm font-medium text-[#D9A35F]">
                    {dish.price}
                  </span>
                </div>
                <p className="mt-2 text-xs font-light leading-relaxed text-[#BDBDBD]">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-Screen Glassmorphism Menu Modal */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full Tasting & Dinner Menu"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070707]/80 backdrop-blur-xl p-6"
          onClick={() => setMenuOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl border border-white/10 bg-[#070707]/90 p-8 sm:p-10 shadow-[0_0_40px_rgba(217,163,95,0.18)]"
          >
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close full menu"
              className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#D9A35F] hover:text-[#D9A35F] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="text-xs font-light uppercase tracking-[0.28em] text-[#D9A35F]">
              Autumn / Winter Carte
            </span>
            <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-white">
              Basilico Full Menu
            </h3>

            <div className="mt-8 space-y-8">
              {FULL_MENU.map((group) => (
                <div key={group.category}>
                  <h4 className="font-serif text-xl text-[#D9A35F] mb-4">
                    {group.category}
                  </h4>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline gap-3 text-sm font-light text-white"
                      >
                        <span className="shrink-0">{item.name}</span>
                        <span
                          className="flex-1 border-b border-dashed border-white/20"
                          aria-hidden="true"
                        />
                        <span className="shrink-0 font-medium text-[#D9A35F]">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
