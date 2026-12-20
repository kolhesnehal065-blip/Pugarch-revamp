'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { FeaturedProperties } from './FeaturedProperties';
import { About } from './About';
import { PropertyShowcase } from './PropertyShowcase';
import { Services } from './Services';
import { Testimonials } from './Testimonials';
import { VideoSection } from './VideoSection';
import { Contact } from './Contact';
import { Footer } from './Footer';

gsap.registerPlugin(ScrollTrigger);

interface LuxonnLaptopSiteProps {
  isActive: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  onComplete?: () => void;
}

const VIRTUAL_WIDTH = 1280;

export function LuxonnLaptopSite({
  isActive,
  isPaused,
  reducedMotion,
  onComplete,
}: LuxonnLaptopSiteProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [viewport, setViewport] = useState({ width: 460, height: 230 });
  const [contentHeight, setContentHeight] = useState(4200);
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
      setContentHeight(contentEl.scrollHeight || 4200);
      ScrollTrigger.refresh();
    };

    updateSizes();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateSizes);
    ro.observe(scrollEl);
    ro.observe(contentEl);
    return () => ro.disconnect();
  }, []);

  // Initialize Lenis smooth scroll on the laptop viewport container
  useEffect(() => {
    const wrapper = scrollRef.current;
    const content = contentRef.current;
    if (!wrapper || !content || reducedMotion) return;

    const lenis = new Lenis({
      wrapper,
      content,
      lerp: 0.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scale = viewport.width / VIRTUAL_WIDTH;
  const virtualViewportHeight = Math.max(
    560,
    Math.round(viewport.height / Math.max(scale, 0.1))
  );
  const scaledHeight = Math.round(contentHeight * scale);

  // Automated tour scroll when this laptop is front & center
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !isActive || isPaused || reducedMotion || isHovered) return;

    let rafId = 0;
    let timeoutId: number | null = null;
    let cancelled = false;
    let startTime: number | null = null;
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);

    if (maxScroll > 0 && el.scrollTop >= maxScroll - 8) {
      el.scrollTop = 0;
    }

    let initialScroll = el.scrollTop;
    let remaining = Math.max(0, maxScroll - initialScroll);
    let totalDurationMs = Math.max(
      7000,
      (remaining / Math.max(maxScroll, 1)) * 18000
    );
    let holdAtTopMs = initialScroll < 10 ? 1100 : 0;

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
      const eased = -(Math.cos(Math.PI * progress) - 1) / 2;
      el.scrollTop = initialScroll + remaining * eased;
      ScrollTrigger.update();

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
          totalDurationMs = 18000;
          holdAtTopMs = 1100;
          rafId = requestAnimationFrame(step);
        }, 1200);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, [isActive, isPaused, reducedMotion, isHovered, scaledHeight]);

  const handleNavigateSection = useCallback((id: string) => {
    const container = scrollRef.current;
    const target = document.getElementById(id);
    if (!container || !target) return;
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const nextTop = container.scrollTop + (targetRect.top - containerRect.top);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(nextTop);
    } else {
      container.scrollTo({ top: nextTop, behavior: 'smooth' });
    }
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
      className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-[#050505] text-white selection:bg-[#D4A95F] selection:text-black [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
          className="min-h-screen bg-[#050505] text-white"
        >
          <Navbar
            scrollContainerRef={scrollRef}
            onNavigateSection={handleNavigateSection}
          />
          <main>
            <Hero
              viewportHeightPx={virtualViewportHeight}
              onNavigateSection={handleNavigateSection}
            />
            <FeaturedProperties scrollContainerRef={scrollRef} />
            <About scrollContainerRef={scrollRef} />
            <PropertyShowcase scrollContainerRef={scrollRef} />
            <Services />
            <Testimonials scrollContainerRef={scrollRef} />
            <VideoSection
              scrollContainerRef={scrollRef}
              viewportHeightPx={virtualViewportHeight}
            />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>

      {/* Gold Top/Bottom Progress Line */}
      <div className="pointer-events-none sticky bottom-0 left-0 right-0 z-40 h-[2px] bg-white/10">
        <div
          className="h-full w-full bg-gradient-to-r from-[#D4A95F] to-[#E7C98B]"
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
