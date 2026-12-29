'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { isCompactScreen, playOnEnter } from './motion/revealOnEnter';

gsap.registerPlugin(ScrollTrigger);

interface ClientsParallaxBgProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

export default function ClientsParallaxBg({ sectionRef }: ClientsParallaxBgProps) {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    const mm = gsap.matchMedia();

    const setup = (opts: {
      parallaxAmp: number;
      rotScale: number;
      tiltScale: number;
      landY: number;
      duration: number;
      floatScale: number;
      toggleActions: string;
    }) => {
      const compact = isCompactScreen();
      let stopWatching: (() => void) | undefined;

      const ctx = gsap.context(() => {
        // 0. Dedicated landing entrance animation (one-shot auto-completing reveal)
        const landEls = bg.querySelectorAll<HTMLElement>('[data-land]');
        if (landEls.length > 0) {
          const landing = gsap.fromTo(
            landEls,
            { opacity: 0, y: opts.landY, scale: opts.tiltScale === 0 ? 0.96 : 0.92 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: opts.duration,
              stagger: opts.tiltScale === 0 ? 0.05 : 0.07,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              paused: compact,
              scrollTrigger: compact ? undefined : {
                trigger: section,
                start: 'top 80%',
                toggleActions: opts.toggleActions,
              },
            },
          );
          if (compact) stopWatching = playOnEnter(landing, section);
        }

        // 1. One-shot smooth reveal by data-speed (no scrub, completes even if user stops scrolling)
        const parallaxEls = bg.querySelectorAll<HTMLElement>('[data-speed]');
        parallaxEls.forEach((el, idx) => {
          const speed = parseFloat(el.dataset.speed || '0');
          const tilt = parseFloat(el.dataset.tilt || '0') * opts.tiltScale;
          const rot = parseFloat(el.dataset.rot || '0') * opts.rotScale;

          const tween = gsap.fromTo(
            el,
            {
              y: speed * opts.parallaxAmp,
              opacity: 0.35,
              ...(opts.rotScale > 0 ? { rotate: -rot * 0.5 } : {}),
              ...(opts.tiltScale > 0 ? { rotateX: -tilt * 0.5 } : {}),
            },
            {
              y: 0,
              opacity: 1,
              ...(opts.rotScale > 0 ? { rotate: 0 } : {}),
              ...(opts.tiltScale > 0 ? { rotateX: 0 } : {}),
              duration: opts.duration,
              delay: Math.min(idx * 0.03, 0.18),
              ease: 'power3.out',
              paused: compact,
              scrollTrigger: compact ? undefined : {
                trigger: section,
                start: 'top 80%',
                toggleActions: opts.toggleActions,
              },
            },
          );
          if (compact) {
            const stop = playOnEnter(tween, section);
            const prev = stopWatching;
            stopWatching = () => {
              prev?.();
              stop();
            };
          }
        });

        // 2. Orbital Arc SVG stroke-dashoffset one-shot draw (finishes cleanly on enter)
        const arc = bg.querySelector<SVGPathElement>('[data-orbital-arc]');
        if (arc) {
          const length = arc.getTotalLength();
          gsap.set(arc, { strokeDasharray: length, strokeDashoffset: length * 0.4 });
          const arcTween = gsap.to(arc, {
            strokeDashoffset: 0,
            duration: 0.8,
            ease: 'power2.out',
            paused: compact,
            scrollTrigger: compact ? undefined : {
              trigger: section,
              start: 'top 80%',
              toggleActions: opts.toggleActions,
            },
          });
          if (compact) {
            const stop = playOnEnter(arcTween, section);
            const prev = stopWatching;
            stopWatching = () => {
              prev?.();
              stop();
            };
          }
        }

        // 3. Idle ambient continuous float on cubes/panels/nodes
        const floatEls = bg.querySelectorAll<HTMLElement>('[data-float]');
        floatEls.forEach((el, idx) => {
          const amp = parseFloat(el.dataset.float || '8') * opts.floatScale;
          if (amp <= 0) return;
          gsap.to(el, {
            yPercent: idx % 2 === 0 ? -amp : amp,
            duration: 3.6 + (idx % 3) * 0.9,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });
      }, bg);

      return () => {
        stopWatching?.();
        ctx.revert();
      };
    };

    // Desktop (>=1024px): smooth fast one-shot reveal on enter, reverses cleanly on scroll back.
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () =>
      setup({ parallaxAmp: 32, rotScale: 1, tiltScale: 1, landY: -36, duration: 0.72, floatScale: 1, toggleActions: 'play none none reverse' }),
    );

    // Tablet (768px–1023px): proportionally scaled one-shot reveal.
    mm.add('(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)', () =>
      setup({ parallaxAmp: 22, rotScale: 0.6, tiltScale: 0.5, landY: -24, duration: 0.65, floatScale: 0.7, toggleActions: 'play none none none' }),
    );

    // Mobile (<768px): quick auto-completing vertical entrance, no 3D tilt/rotation.
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () =>
      setup({ parallaxAmp: 14, rotScale: 0, tiltScale: 0, landY: -16, duration: 0.6, floatScale: 0.5, toggleActions: 'play none none none' }),
    );

    return () => mm.revert();
  }, [sectionRef]);

  return (
    <div
      ref={bgRef}
      aria-hidden="true"
      className="hidden md:block pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none"
    >
      {/* Orbital Arc SVG: stroke-dashoffset tied to scroll + soft #E0506A glow */}
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <path
          data-orbital-arc
          d="M -60 360 C 260 110, 1180 110, 1500 340"
          stroke="rgba(150,113,246,0.34)"
          strokeWidth="2"
          style={{ filter: 'drop-shadow(0 0 8px rgba(150,113,246,0.28))' }}
          className="animate-pulse"
        />
      </svg>

      {/* Far BG (slow): Binary streams & Wireframe polyhedra */}
      <div
        data-speed="0.35"
        className="hidden md:block absolute left-[7%] top-8 font-mono text-xs leading-tight tracking-[0.35em] text-slate-400/75 will-change-transform"
      >
        <div>1 0 1 1 0</div>
        <div>0 1 1 1 0 1</div>
        <div>1 1 0 1 0 1</div>
        <div>1 1 0 1 0</div>
      </div>

      {/* Far-left binary block */}
      <div
        data-speed="0.3"
        className="hidden md:block absolute left-[2%] top-[52%] font-mono text-xs leading-tight tracking-[0.2em] text-slate-400/65 will-change-transform"
      >
        <div>01011</div>
        <div>011010101</div>
        <div>001111101</div>
        <div>101110101</div>
        <div>1100</div>
      </div>

      {/* Telemetry bars next to left wireframe sphere */}
      <div
        data-speed="0.4"
        className="hidden md:flex flex-col gap-1 absolute left-[26%] top-16 will-change-transform"
      >
        <span className="h-1 w-8 bg-slate-400/50" />
        <span className="h-1 w-5 bg-slate-400/40" />
        <span className="h-1 w-10 bg-slate-400/50" />
        <span className="h-1 w-6 bg-slate-400/35" />
      </div>

      <svg
        data-speed="0.3"
        data-float="6"
        viewBox="0 0 100 100"
        className="block absolute left-[4%] top-28 w-12 h-12 opacity-40 md:w-16 md:h-16 md:opacity-90 lg:left-[19%] lg:top-12 lg:w-20 lg:h-20 lg:opacity-100 text-[var(--lav-300)]/45 will-change-transform"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <polygon points="50,12 83,31 83,69 50,88 17,69 17,31" />
        <polygon points="50,24 72,37 72,63 50,76 28,63 28,37" />
        <line x1="50" y1="12" x2="50" y2="88" />
        <line x1="17" y1="31" x2="83" y2="69" />
        <line x1="83" y1="31" x2="17" y2="69" />
        <circle cx="50" cy="12" r="2.2" fill="currentColor" />
        <circle cx="83" cy="31" r="2.2" fill="currentColor" />
        <circle cx="83" cy="69" r="2.2" fill="currentColor" />
        <circle cx="50" cy="88" r="2.2" fill="currentColor" />
        <circle cx="17" cy="69" r="2.2" fill="currentColor" />
        <circle cx="17" cy="31" r="2.2" fill="currentColor" />
        <circle cx="50" cy="50" r="2.5" fill="currentColor" />
      </svg>

      <svg
        data-speed="0.3"
        data-float="6"
        viewBox="0 0 100 100"
        className="block absolute right-[4%] top-24 w-12 h-12 opacity-40 md:w-16 md:h-16 md:opacity-90 lg:right-[6%] lg:top-10 lg:w-20 lg:h-20 lg:opacity-100 text-[var(--lav-300)]/45 will-change-transform"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <polygon points="50,12 83,31 83,69 50,88 17,69 17,31" />
        <polygon points="50,24 72,37 72,63 50,76 28,63 28,37" />
        <line x1="50" y1="12" x2="50" y2="88" />
        <line x1="17" y1="31" x2="83" y2="69" />
        <line x1="83" y1="31" x2="17" y2="69" />
        <circle cx="50" cy="12" r="2" fill="currentColor" />
        <circle cx="83" cy="31" r="2" fill="currentColor" />
        <circle cx="50" cy="88" r="2" fill="currentColor" />
        <circle cx="17" cy="31" r="2" fill="currentColor" />
        <circle cx="50" cy="50" r="2.2" fill="currentColor" />
      </svg>

      {/* Orbital Arc SVG: stroke-dashoffset tied to scroll + soft #E0506A highlight */}
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <path
          data-orbital-arc
          d="M -60 360 C 260 110, 1180 110, 1500 340"
          stroke="rgba(221,208,255,0.72)"
          strokeWidth="1.75"
          style={{ filter: 'drop-shadow(0 0 6px rgba(150,113,246,0.2))' }}
          className="animate-pulse"
        />
        <path
          d="M 0 430 Q 720 470 1440 430"
          stroke="rgba(221,208,255,0.4)"
          strokeWidth="1"
        />
      </svg>

      {/* Mid BG (medium + subtle tilt): Light Frosted Glass Code Panels (Left) */}
      <div
        data-speed="0.65"
        data-tilt="4"
        data-float="4"
        className="absolute left-[3%] lg:left-[5%] top-14 lg:top-20 w-56 lg:w-64 will-change-transform"
      >
        <div className="max-lg:scale-[0.82] max-md:scale-[0.55] max-lg:origin-top-left">
        <div data-land className="will-change-transform">
          <div className="[transform:perspective(900px)_rotateY(16deg)] border border-[var(--lav-100)]/40 bg-[#FFFFFF]/70 backdrop-blur-md shadow-[0_16px_34px_-12px_rgba(75,46,131,0.08)] p-3.5 rounded-sm">
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="w-2 h-2 bg-slate-300/90 rounded-[1px]" />
              <span className="w-2 h-2 bg-slate-300/75 rounded-[1px]" />
              <span className="w-2 h-2 bg-slate-300/60 rounded-[1px]" />
            </div>
            <div className="font-mono text-xs text-slate-400 space-y-1.5">
              <div className="flex gap-2">
                <span className="text-slate-400/75">1</span>
                <span>
                  <span className="text-slate-600/85">import</span> {'{ deploy }'}
                </span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-slate-400/75">2</span>
                <span className="h-1.5 w-24 bg-slate-400/40 rounded-[1px]" />
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-slate-400/75">3</span>
                <span className="h-1.5 w-16 bg-slate-500/40 ml-3 rounded-[1px]" />
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-slate-400/75">4</span>
                <span className="h-1.5 w-28 bg-slate-400/35 ml-3 rounded-[1px]" />
              </div>
              <div className="flex gap-2">
                <span className="text-slate-400/75">5</span>
                <span>{'}'}</span>
              </div>
            </div>
          </div>

          <div
            data-land
            className="-mt-4 ml-24 w-28 border border-[var(--lav-100)]/40 bg-[var(--lav-50)]/80 backdrop-blur-md shadow-[0_14px_28px_-10px_rgba(75,46,131,0.1)] p-2.5 rounded-sm will-change-transform"
          >
            <div className="space-y-1.5">
              <div className="h-1.5 w-14 bg-slate-400/55 rounded-[1px]" />
              <div className="h-1.5 w-20 bg-slate-400/40 rounded-[1px]" />
              <div className="h-1.5 w-12 bg-slate-300/75 rounded-[1px]" />
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Mid BG (medium + subtle tilt): Light Frosted Server Stack & Code Panels (Right) */}
      <div
        data-speed="0.65"
        data-tilt="-4"
        data-float="4"
        className="flex flex-col items-end absolute right-[3%] lg:right-[4%] top-14 lg:top-10 will-change-transform"
      >
        <div className="flex flex-col items-end max-lg:scale-[0.82] max-md:scale-[0.55] max-lg:origin-top-right">
        {/* Top-right small glass window */}
        <div
          data-land
          className="mr-36 mb-3 w-32 border border-white/85 bg-white/55 backdrop-blur-md shadow-[0_12px_26px_-10px_rgba(30,41,59,0.1)] p-2.5 rounded-sm will-change-transform"
        >
          <div className="flex gap-1 mb-1.5">
            <span className="w-1.5 h-1.5 bg-slate-300/90 rounded-[1px]" />
            <span className="w-1.5 h-1.5 bg-slate-300/70 rounded-[1px]" />
          </div>
          <div className="space-y-1">
            <div className="h-1 w-16 bg-slate-400/45 rounded-[1px]" />
            <div className="h-1 w-20 bg-slate-300/70 rounded-[1px]" />
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div
            data-land
            className="[transform:perspective(800px)_rotateY(-18deg)] flex flex-col gap-1.5 mt-2 will-change-transform"
          >
            {[0, 1, 2, 3].map((unit) => (
              <div
                key={unit}
                className="w-20 h-6 border border-[var(--lav-100)]/40 bg-gradient-to-r from-white/80 via-[var(--lav-50)]/75 to-white/70 backdrop-blur-md shadow-[0_8px_18px_-8px_rgba(75,46,131,0.1)] flex items-center justify-between px-2.5 rounded-[2px]"
              >
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--lav-500)] shadow-[0_0_6px_rgba(150,113,246,0.75)] animate-pulse" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--lav-300)]/65" />
                </div>
                <span className="h-1 w-6 bg-slate-400/50 rounded-[1px]" />
              </div>
            ))}
          </div>

          <div
            data-land
            className="[transform:perspective(900px)_rotateY(-16deg)] w-44 lg:w-48 border border-[var(--lav-100)]/40 bg-[#FFFFFF]/70 backdrop-blur-md shadow-[0_16px_34px_-12px_rgba(75,46,131,0.08)] p-3.5 rounded-sm will-change-transform"
          >
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="w-2 h-2 bg-slate-300/90 rounded-[1px]" />
              <span className="w-2 h-2 bg-slate-300/75 rounded-[1px]" />
              <span className="w-2 h-2 bg-slate-300/60 rounded-[1px]" />
            </div>
            <div className="font-mono text-xs text-slate-400 space-y-1.5">
              <div>{'{'}</div>
              <div className="h-1.5 w-24 bg-slate-400/40 ml-3 rounded-[1px]" />
              <div className="h-1.5 w-28 bg-slate-500/40 ml-3 rounded-[1px]" />
              <div className="h-1.5 w-20 bg-slate-400/35 ml-3 rounded-[1px]" />
              <div>{'}'}</div>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Foreground (fast + gentle rotate): Soft Silver Micro-Cubes with faint #E0506A rim */}
      <div
        data-speed="1.15"
        data-rot="18"
        data-float="10"
        className="absolute left-[5%] top-12 w-5 h-5 bg-gradient-to-br from-white/95 to-[var(--lav-100)]/55 border border-[var(--lav-300)]/45 rounded-[2px] shadow-[0_8px_18px_-6px_rgba(150,113,246,0.22)] opacity-85 will-change-transform"
      />
      <div
        data-speed="1.2"
        data-rot="-22"
        data-float="12"
        className="absolute left-[6%] bottom-24 w-4 h-4 bg-gradient-to-br from-[var(--lav-50)] to-[var(--lav-300)]/40 border border-[var(--lav-300)]/40 rounded-[2px] shadow-[0_8px_16px_-6px_rgba(150,113,246,0.18)] opacity-80 will-change-transform"
      />
      <div
        data-speed="1.1"
        data-rot="-16"
        data-float="9"
        className="absolute right-[18%] bottom-24 w-7 h-7 bg-gradient-to-br from-white/90 to-[var(--lav-100)]/55 border border-[var(--lav-300)]/45 rounded-[2px] shadow-[0_10px_22px_-8px_rgba(150,113,246,0.2)] opacity-85 will-change-transform"
      />
      <div
        data-speed="1.25"
        data-rot="20"
        data-float="11"
        className="absolute right-[8%] bottom-24 w-6 h-6 bg-gradient-to-br from-white to-[var(--lav-50)] border border-[var(--lav-300)]/45 rounded-[2px] shadow-[0_8px_18px_-6px_rgba(150,113,246,0.18)] opacity-90 will-change-transform"
      />
    </div>
  );
}
