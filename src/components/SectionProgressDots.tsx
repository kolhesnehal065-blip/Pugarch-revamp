'use client';

import { useEffect, useState } from 'react';
import type { RouteKey } from '../data/pugarchData';
import { STOPS } from './journey/useJourneyTimeline';

interface SectionItem {
  id: string;
  label: string;
  getScrollTop: () => number;
}

interface SectionProgressDotsProps {
  route: RouteKey;
}

function getHeaderHeight() {
  const header = document.querySelector('header');
  return header ? Math.ceil(header.getBoundingClientRect().height) : 72;
}

function buildSections(route: RouteKey): SectionItem[] {
  const header = getHeaderHeight();

  if (route === 'home') {
    const items: SectionItem[] = [];
    const aboutMarker = document.getElementById('home-about');
    const workMarker = document.getElementById('home-work');
    const trackParent = aboutMarker?.parentElement;

    if (trackParent && aboutMarker && workMarker && trackParent.offsetHeight > window.innerHeight * 2) {
      // Wide / portrait sticky 3D journey track (Hero, About, Foundation, Work)
      const trackTop = () => trackParent.getBoundingClientRect().top + window.scrollY - header;
      const trackRange = () => Math.max(0, trackParent.offsetHeight - (window.innerHeight - header));

      items.push(
        { id: 'hero', label: 'Hero', getScrollTop: () => Math.max(0, trackTop()) },
        { id: 'about', label: 'About', getScrollTop: () => Math.max(0, trackTop() + trackRange() * STOPS[1]) },
        { id: 'foundation', label: 'Foundation', getScrollTop: () => Math.max(0, trackTop() + trackRange() * STOPS[2]) },
        { id: 'work', label: 'Industries', getScrollTop: () => Math.max(0, trackTop() + trackRange() * STOPS[3]) },
      );
    } else {
      // Stacked fallback layout
      items.push({ id: 'hero', label: 'Hero', getScrollTop: () => 0 });
      if (aboutMarker) {
        items.push({
          id: 'home-about',
          label: 'About',
          getScrollTop: () => Math.max(0, aboutMarker.getBoundingClientRect().top + window.scrollY - header),
        });
      }
      if (workMarker) {
        items.push({
          id: 'home-work',
          label: 'Industries',
          getScrollTop: () => Math.max(0, workMarker.getBoundingClientRect().top + window.scrollY - header),
        });
      }
    }

    const products = document.getElementById('home-products');
    if (products) {
      items.push({
        id: 'home-products',
        label: 'Products',
        getScrollTop: () => Math.max(0, products.getBoundingClientRect().top + window.scrollY - header),
      });
    }

    const clients = document.getElementById('home-clients');
    if (clients) {
      items.push({
        id: 'home-clients',
        label: 'Clients',
        getScrollTop: () => Math.max(0, clients.getBoundingClientRect().top + window.scrollY - header),
      });
    }

    return items;
  }

  // Inner pages: automatically discover major top-level sections inside <main>.
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
  return sections.map((sec, idx) => {
    const headingText = sec.querySelector('h1, h2')?.textContent?.trim();
    const label = headingText
      ? headingText.replace(/\s+/g, ' ').slice(0, 22)
      : `Section ${idx + 1}`;
    return {
      id: sec.id || `sec-${route}-${idx}`,
      label,
      getScrollTop: () => Math.max(0, sec.getBoundingClientRect().top + window.scrollY - header),
    };
  });
}

/**
 * Subtle, minimal vertical section dot & progress indicator fixed on the right edge
 * (desktop and tablet only). Helps visitors see total sections and jump cleanly.
 */
export function SectionProgressDots({ route }: SectionProgressDotsProps) {
  const [sections, setSections] = useState<SectionItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const refreshSections = () => {
      setSections(buildSections(route));
    };

    const t1 = window.setTimeout(refreshSections, 120);
    const t2 = window.setTimeout(refreshSections, 550);
    window.addEventListener('resize', refreshSections, { passive: true });
    window.addEventListener('load', refreshSections);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('resize', refreshSections);
      window.removeEventListener('load', refreshSections);
    };
  }, [route]);

  useEffect(() => {
    if (sections.length === 0) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      setProgress(Math.min(1, Math.max(0, y / maxScroll)));

      let best = 0;
      const threshold = y + window.innerHeight * 0.35;
      for (let i = 0; i < sections.length; i++) {
        if (threshold >= sections[i].getScrollTop()) {
          best = i;
        }
      }
      setActiveIndex(best);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sections]);

  if (sections.length < 2) return null;

  const jumpTo = (item: SectionItem) => {
    const targetTop = item.getScrollTop();
    const detail = { top: targetTop, handled: false };
    window.dispatchEvent(new CustomEvent('pugarch:scroll-to-y', { detail }));
    if (!detail.handled) {
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Section progress navigation"
      className="hidden md:flex fixed right-3.5 lg:right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2.5 py-2.5 px-1.5 rounded-full bg-white/55 backdrop-blur-md border border-[#502870]/12 shadow-[0_8px_24px_-12px_rgba(80,40,112,0.2)]"
    >
      {/* Hairline vertical progress track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 bottom-3.5 left-1/2 -translate-x-1/2 w-[1.5px] rounded-full bg-[#502870]/12 overflow-hidden"
      >
        <div
          className="w-full h-full origin-top bg-gradient-to-b from-[#502870] to-[#B81020] transition-transform duration-150"
          style={{ transform: `scaleY(${progress.toFixed(4)})` }}
        />
      </div>

      {sections.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => jumpTo(item)}
            aria-label={`Jump to ${item.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative z-10 grid h-5 w-5 place-items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B81020]/50 rounded-full"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-2.5 w-2.5 bg-gradient-to-br from-[#502870] to-[#B81020] ring-4 ring-[#B81020]/15 shadow-sm'
                  : 'h-1.5 w-1.5 bg-[#502870]/35 group-hover:h-2 group-hover:w-2 group-hover:bg-[#B81020]/75'
              }`}
            />
            <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-[#502870]/15 bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#1b0e28] shadow-sm opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
