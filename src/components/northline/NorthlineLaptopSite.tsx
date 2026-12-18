'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { FeaturesGrid } from './FeaturesGrid';
import { TrustedCompanies } from './TrustedCompanies';
import { About } from './About';
import { Services } from './Services';
import { FeaturedProperties } from './FeaturedProperties';
import { Insights } from './Insights';
import { CTA } from './CTA';
import { Footer } from './Footer';

interface NorthlineLaptopSiteProps {
  isActive: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  onComplete?: () => void;
}

const VIRTUAL_WIDTH = 1280;

export function NorthlineLaptopSite({
  isActive,
  isPaused,
  reducedMotion,
  onComplete,
}: NorthlineLaptopSiteProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({ width: 460, height: 230 });
  const [contentHeight, setContentHeight] = useState(4600);
  const [isHovered, setIsHovered] = useState(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const scrollEl = scrollRef.current;
    const contentEl = contentRef.current;
    if (!scrollEl || !contentEl) return;

    const updateSizes = () => {
      const w = scrollEl.clientWidth || 460;
      const h = scrollEl.clientHeight || 230;
      setViewport({ width: w, height: h });
      setContentHeight(contentEl.scrollHeight || 4600);
    };

    updateSizes();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateSizes);
    ro.observe(scrollEl);
    ro.observe(contentEl);
    return () => ro.disconnect();
  }, []);

  const scale = viewport.width / VIRTUAL_WIDTH;
  const virtualViewportHeight = Math.max(
    560,
    Math.round(viewport.height / Math.max(scale, 0.1))
  );
  const scaledHeight = Math.round(contentHeight * scale);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !isActive || isPaused || reducedMotion || isHovered) return;

    let rafId = 0;
    let startTime: number | null = null;
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);

    if (maxScroll > 0 && el.scrollTop >= maxScroll - 8) {
      el.scrollTop = 0;
    }

    const initialScroll = el.scrollTop;
    const remaining = Math.max(0, maxScroll - initialScroll);
    const totalDurationMs = Math.max(
      7000,
      (remaining / Math.max(maxScroll, 1)) * 18000
    );
    const holdAtTopMs = initialScroll < 10 ? 1100 : 0;

    const step = (ts: number) => {
      if (startTime === null) startTime = ts;
      const elapsed = ts - startTime;

      if (elapsed < holdAtTopMs) {
        rafId = requestAnimationFrame(step);
        return;
      }

      const activeElapsed = elapsed - holdAtTopMs;
      const progress = Math.min(1, activeElapsed / totalDurationMs);
      const eased = -(Math.cos(Math.PI * progress) - 1) / 2;
      el.scrollTop = initialScroll + remaining * eased;

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        window.setTimeout(() => {
          if (scrollRef.current) {
            scrollRef.current.scrollTop = 0;
          }
          onCompleteRef.current?.();
        }, 1200);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isActive, isPaused, reducedMotion, isHovered, scaledHeight]);

  const handleNavigateSection = useCallback((id: string) => {
    const container = scrollRef.current;
    const target = document.getElementById(id);
    if (!container || !target) return;
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    container.scrollTo({
      top: container.scrollTop + (targetRect.top - containerRect.top),
      behavior: 'smooth',
    });
  }, []);

  return (
    <div
      ref={scrollRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onWheel={(e) => {
        if (Math.abs(e.deltaY) >= Math.abs(e.deltaX) && !e.shiftKey) {
          e.stopPropagation();
        }
      }}
      className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-[#0B0E14] text-white font-sans [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <div
        style={{
          width: '100%',
          height: `${scaledHeight}px`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          ref={contentRef}
          style={{
            width: `${VIRTUAL_WIDTH}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className="relative min-h-screen bg-[#0B0E14]"
        >
          <Navbar onNavigateSection={handleNavigateSection} />
          <main>
            <Hero
              viewportHeightPx={virtualViewportHeight}
              onNavigateSection={handleNavigateSection}
            />
            <FeaturesGrid scrollContainerRef={scrollRef} />
            <TrustedCompanies scrollContainerRef={scrollRef} />
            <About scrollContainerRef={scrollRef} />
            <Services scrollContainerRef={scrollRef} />
            <FeaturedProperties scrollContainerRef={scrollRef} />
            <Insights scrollContainerRef={scrollRef} />
            <CTA scrollContainerRef={scrollRef} />
          </main>
          <Footer />
        </div>
      </div>

      {/* Subtle Gold Progress Line */}
      <div className="pointer-events-none sticky bottom-0 left-0 right-0 z-40 h-[2px] bg-white/10">
        <div
          className="h-full w-full bg-[#d4af37]"
          style={{
            transformOrigin: 'left center',
            transform: isActive ? 'scaleX(1)' : 'scaleX(0.2)',
            transition: 'transform 0.5s ease',
          }}
        />
      </div>
    </div>
  );
}
