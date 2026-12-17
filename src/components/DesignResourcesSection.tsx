'use client';

import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SplitHeadline } from './SplitHeadline';
import { TiltCard } from './TiltCard';

interface DesignResourceItem {
  name: string;
  url: string;
  category: string;
  description: string;
  accent: 'blue' | 'purple' | 'crimson';
}

const DESIGN_RESOURCES: DesignResourceItem[] = [
  {
    name: 'motion-sites.ai',
    url: 'https://motion-sites.ai',
    category: 'Motion & Interaction',
    description:
      'Curated gallery of high-craft motion websites, scroll choreography, and interactive web experiences.',
    accent: 'blue',
  },
  {
    name: 'land-book.com',
    url: 'https://land-book.com',
    category: 'Landing Page Gallery',
    description:
      'Hand-picked landing pages, SaaS marketing sites, and editorial layouts for visual reference.',
    accent: 'purple',
  },
  {
    name: 'fontinlogo.com',
    url: 'https://fontinlogo.com',
    category: 'Brand Typography',
    description:
      'Directory of typefaces used in recognizable brand logos and modern identity systems.',
    accent: 'crimson',
  },
  {
    name: 'landdding.com',
    url: 'https://landdding.com',
    category: 'Web & UI Showcase',
    description:
      'Curated web design inspiration highlighting layout structure, color systems, and product pages.',
    accent: 'blue',
  },
  {
    name: 'tiiny.host',
    url: 'https://tiiny.host',
    category: 'Static Hosting',
    description:
      'Instant static site hosting for rapid web prototypes, previews, and shareable client demos.',
    accent: 'purple',
  },
  {
    name: '60fps.design',
    url: 'https://60fps.design',
    category: 'Fluid UI Motion',
    description:
      'Archive of 60fps micro-interactions, smooth transitions, and tactile interface details.',
    accent: 'crimson',
  },
];

const ACCENT_STYLES: Record<
  DesignResourceItem['accent'],
  { badge: string; link: string }
> = {
  blue: {
    badge: 'bg-blue-50 text-[#2563EB] border-blue-200/80',
    link: 'text-[#2563EB] group-hover:text-[#1D4ED8]',
  },
  purple: {
    badge: 'bg-purple-50 text-[#5D297D] border-purple-200/80',
    link: 'text-[#5D297D] group-hover:text-[#3F1A57]',
  },
  crimson: {
    badge: 'bg-rose-50 text-[#BC1823] border-rose-200/80',
    link: 'text-[#BC1823] group-hover:text-[#9F1239]',
  },
};

export function DesignResourcesSection() {
  return (
    <section
      className="mt-20 pt-16 border-t border-slate-200/80 space-y-8"
      aria-labelledby="design-resources-heading"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#5D297D]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Curated Inspiration &amp; Tooling</span>
          </div>
          <SplitHeadline
            as="h2"
            className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1"
            style={{ textWrap: 'balance' }}
          >
            Design &amp; Web Resources
          </SplitHeadline>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md">
          Reference galleries, typography directories, motion archives, and rapid hosting tools we bookmark for modern web engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {DESIGN_RESOURCES.map((item) => {
          const styles = ACCENT_STYLES[item.accent];
          return (
            <TiltCard
              key={item.name}
              className="group rounded-2xl bg-white border border-slate-200/90 shadow-(--shadow-soft) hover:border-slate-300 transition-colors"
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between h-full p-5 sm:p-6 gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border ${styles.badge}`}
                    >
                      {item.category}
                    </span>
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${styles.link}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>{item.url.replace('https://', '')}</span>
                  <span className={`font-semibold ${styles.link}`}>Visit Site →</span>
                </div>
              </a>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
