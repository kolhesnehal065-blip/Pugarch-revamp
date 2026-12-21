'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { Clients } from './Clients';
import { Services } from './Services';
import { Work } from './Work';
import { About } from './About';
import { Footer } from './Footer';

interface AgencyLaptopSiteProps {
  isActive: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  onComplete?: () => void;
}

const VIRTUAL_WIDTH = 1200;

export function AgencyLaptopSite({
  isActive,
  isPaused,
  reducedMotion,
  onComplete,
}: AgencyLaptopSiteProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({ width: 460, height: 230 });
  const [contentHeight, setContentHeight] = useState(3200);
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
      setContentHeight(contentEl.scrollHeight || 3200);
    };

    updateSizes();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateSizes);
    ro.observe(scrollEl);
    ro.observe(contentEl);
    return () => ro.disconnect();
  }, []);

  const scale = viewport.width / VIRTUAL_WIDTH;
  const virtualViewportHeight = Math.max(520, Math.round(viewport.height / Math.max(scale, 0.1)));
  const scaledHeight = Math.round(contentHeight * scale);

  // Smooth automated scroll-through showcasing all sections & animations when active
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !isActive || isPaused || reducedMotion || isHovered) return;

    let rafId = 0;
    let timeoutId: number | null = null;
    let cancelled = false;
    let startTime: number | null = null;
    const startScroll = el.scrollTop;
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);

    // If already near bottom, reset to top before starting tour
    if (maxScroll > 0 && startScroll >= maxScroll - 8) {
      el.scrollTop = 0;
    }

    let initialScroll = el.scrollTop;
    let remaining = Math.max(0, maxScroll - initialScroll);
    let totalDurationMs = Math.max(6000, (remaining / Math.max(maxScroll, 1)) * 15000);
    let holdAtTopMs = initialScroll < 10 ? 900 : 0;

    const step = (ts: number) => {
      if (cancelled) return;
      if (startTime === null) startTime = ts;
      const elapsed = ts - startTime;

      if (elapsed < holdAtTopMs) {
        rafId = requestAnimationFrame(step);
        return;
      }

      const activeElapsed = elapsed - holdAtTopMs;
      const progress = Math.min(1, activeElapsed / totalDurationMs);
      // Smooth easeInOutSine-like progression
      const eased = -(Math.cos(Math.PI * progress) - 1) / 2;
      el.scrollTop = initialScroll + remaining * eased;

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        timeoutId = window.setTimeout(() => {
          if (cancelled) return;
          if (scrollRef.current) {
            scrollRef.current.scrollTop = 0;
          }
          onCompleteRef.current?.();
          startTime = null;
          initialScroll = 0;
          remaining = Math.max(0, el.scrollHeight - el.clientHeight);
          totalDurationMs = Math.max(6000, 15000);
          holdAtTopMs = 900;
          rafId = requestAnimationFrame(step);
        }, 1100);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, [isActive, isPaused, reducedMotion, isHovered, scaledHeight]);

  const handleNavigateSection = useCallback(
    (id: string) => {
      const container = scrollRef.current;
      const target = document.getElementById(id);
      if (!container || !target) return;
      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const delta = targetRect.top - containerRect.top;
      container.scrollTo({
        top: container.scrollTop + delta,
        behavior: 'smooth',
      });
    },
    []
  );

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
      style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
      className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-[#0c1128] text-white selection:bg-blue-500/30 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
          className="min-h-screen bg-[#0c1128] text-white"
        >
          <Navbar
            scrollContainerRef={scrollRef}
            onNavigateSection={handleNavigateSection}
          />
          <main>
            <Hero
              scrollContainerRef={scrollRef}
              viewportHeightPx={virtualViewportHeight}
            />
            <Clients scrollContainerRef={scrollRef} />
            <Services scrollContainerRef={scrollRef} />
            <Work scrollContainerRef={scrollRef} autoCycle={isActive && !isPaused} />
            <About scrollContainerRef={scrollRef} />
          </main>
          <Footer scrollContainerRef={scrollRef} />
        </div>
      </div>

      {/* Subtle Bottom Progress Indicator */}
      <div className="pointer-events-none sticky bottom-0 left-0 right-0 z-40 h-[2px] bg-white/10">
        <div
          className="h-full w-full bg-gradient-to-r from-[#00f0ff] to-[#b026ff] opacity-80"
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
