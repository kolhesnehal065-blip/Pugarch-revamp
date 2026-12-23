'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface DeviceMockup3DProps {
  title: string;
  url?: string;
  accent?: 'purple' | 'crimson';
  children: React.ReactNode;
  className?: string;
}

/**
 * 3D Interactive Device & Portal Mockup frame.
 * Starts angled at rotateY(-12deg) and smoothly straightens to rotateY(0deg)
 * as it scrolls into view via GSAP ScrollTrigger.
 */
export function DeviceMockup3D({
  title,
  url = 'portal.pugarch.in',
  accent = 'purple',
  children,
  className = '',
}: DeviceMockup3DProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          rotateY: -12,
          rotateX: 4,
          y: 18,
        },
        {
          rotateY: 0,
          rotateX: 0,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 40%',
            scrub: 0.6,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div className={`device-mockup-perspective ${className}`}>
      <div
        ref={frameRef}
        className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_24px_54px_-16px_rgba(34, 22, 27,0.14),0_8px_22px_-6px_rgba(100, 66, 80,0.12)] overflow-hidden will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Minimal Browser Top Chrome */}
        <div className="px-4 py-2.5 bg-[#FAFAFA] border-b border-slate-200/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A61E2A]/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#A61E2A]/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          </div>
          <div className="px-3 py-0.5 rounded-md bg-white border border-slate-200/80 text-[10px] font-mono text-slate-500 truncate max-w-[200px]">
            {url}
          </div>
          <span
            className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${
              accent === 'crimson'
                ? 'bg-[#FDF2F3] text-[#A61E2A]'
                : 'bg-[#F5F4F5] text-[#A61E2A]'
            }`}
          >
            {title}
          </span>
        </div>

        {/* Portal Screen Content */}
        <div className="p-4 sm:p-5 bg-white">{children}</div>
      </div>
    </div>
  );
}
