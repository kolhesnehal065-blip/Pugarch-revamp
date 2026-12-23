'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type JourneyLoadStage = 'init' | 'canvas' | 'rendering' | 'ready';

interface StageMeta {
  pct: number;
  label: string;
  code: string;
  short: string;
}

const STAGE_ORDER: JourneyLoadStage[] = ['init', 'canvas', 'rendering', 'ready'];

const STAGE_META: Record<JourneyLoadStage, StageMeta> = {
  init: { pct: 26, label: 'Initializing core systems', code: 'SYS_BOOT', short: 'INIT' },
  canvas: { pct: 62, label: 'Mounting 3D WebGL canvas', code: 'GPU_PIPE', short: 'CANVAS' },
  rendering: { pct: 90, label: 'Compiling scene & shaders', code: 'SHDR_SYNC', short: 'RENDER' },
  ready: { pct: 100, label: 'Environment ready', code: 'ONLINE', short: 'READY' },
};

const MAX_WAIT_MS = 9000;
const SHOW_SKIP_AFTER_MS = 4500;

interface PageLoaderProps {
  stage: JourneyLoadStage;
}

export function PageLoader({ stage }: PageLoaderProps) {
  const [displayProgress, setDisplayProgress] = useState(8);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [showSkip, setShowSkip] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const dismissedRef = useRef(false);
  const targetRef = useRef(STAGE_META[stage].pct);
  const currentRef = useRef(8);
  const startTimeRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    targetRef.current = 100;
    currentRef.current = 100;
    setDisplayProgress(100);
    setIsFadingOut(true);
    window.setTimeout(() => setIsDismissed(true), 520);
  }, []);

  // Keep target synced to the real load milestone
  useEffect(() => {
    if (dismissedRef.current) return;
    targetRef.current = STAGE_META[stage].pct;

    if (stage === 'ready') {
      const settle = window.setTimeout(() => dismiss(), 240);
      return () => window.clearTimeout(settle);
    }
  }, [stage, dismiss]);

  // Smooth 60fps exponential damping for progress + live elapsed timer
  useEffect(() => {
    if (isDismissed) return;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTimeRef.current === null) startTimeRef.current = now;
      if (!dismissedRef.current) {
        setElapsedMs(now - startTimeRef.current);
      }

      const target = targetRef.current;
      const current = currentRef.current;
      const delta = target - current;

      if (Math.abs(delta) > 0.05) {
        const next = current + delta * (target === 100 ? 0.16 : 0.045);
        currentRef.current = Math.min(100, next);
        setDisplayProgress(currentRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isDismissed]);

  // Lock page scroll while the loader is active
  useEffect(() => {
    if (isFadingOut || isDismissed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isFadingOut, isDismissed]);

  // Safety timers so a slow load never traps the visitor
  useEffect(() => {
    const skipTimer = window.setTimeout(() => {
      if (!dismissedRef.current) setShowSkip(true);
    }, SHOW_SKIP_AFTER_MS);

    const safetyTimer = window.setTimeout(() => {
      if (!dismissedRef.current) dismiss();
    }, MAX_WAIT_MS);

    return () => {
      window.clearTimeout(skipTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [dismiss]);

  if (isDismissed) return null;

  const pct = Math.min(100, Math.round(displayProgress));
  const activeStage: JourneyLoadStage = isFadingOut ? 'ready' : stage;
  const activeIndex = STAGE_ORDER.indexOf(activeStage);
  const meta = STAGE_META[activeStage];

  // SVG orbital progress ring geometry
  const ringRadius = 52;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - displayProgress / 100);
  const orbitAngleRad = ((displayProgress / 100) * 360 - 90) * (Math.PI / 180);
  const orbitX = 64 + Math.cos(orbitAngleRad) * ringRadius;
  const orbitY = 64 + Math.sin(orbitAngleRad) * ringRadius;

  const elapsedSeconds = (elapsedMs / 1000).toFixed(2).padStart(5, '0');

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 text-[#08080a] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
        isFadingOut ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse 75% 65% at 50% 32%, #f4f5f8 0%, #dfe1e7 58%, #c7cad3 100%)',
      }}
    >
      <style>{`
        @keyframes loader-spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes loader-spin-rev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes loader-shimmer {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(260%); }
        }
        @keyframes loader-pulse {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.25); }
        }
        .loader-orbit-cw { animation: loader-spin-slow 18s linear infinite; transform-origin: 64px 64px; }
        .loader-orbit-ccw { animation: loader-spin-rev 28s linear infinite; transform-origin: 64px 64px; }
        .loader-bar-shimmer { animation: loader-shimmer 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .loader-dot-pulse { animation: loader-pulse 1.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .loader-orbit-cw, .loader-orbit-ccw, .loader-bar-shimmer, .loader-dot-pulse {
            animation: none;
          }
        }
      `}</style>

      {/* Architectural precision dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage: 'radial-gradient(rgba(8, 8, 10, 0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 62% 58% at 50% 50%, #000 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 62% 58% at 50% 50%, #000 30%, transparent 100%)',
        }}
      />

      {/* Ambient glass halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(196,198,207,0.18) 60%, transparent 100%)',
        }}
      />

      {/* Viewport corner calibration brackets */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-6 sm:inset-8">
        <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#08080a]/25" />
        <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[#08080a]/25" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#08080a]/25" />
        <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#08080a]/25" />

        {/* Subtle top telemetry labels */}
        <div className="flex items-center justify-between px-3 pt-1 font-mono text-[10px] tracking-[0.18em] text-[#464852]/80">
          <span>PUGARCH // WEBGL</span>
          <span className="tabular-nums">T+{elapsedSeconds}s</span>
        </div>

        {/* Subtle bottom telemetry labels */}
        <div className="absolute bottom-1 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#464852]/75">
          <span>{meta.code}</span>
          <span>60HZ · RENDER</span>
        </div>
      </div>

      {/* Central loader assembly */}
      <div className="relative z-10 flex w-full max-w-[340px] flex-col items-center text-center">
        {/* Orbital SVG Emblem */}
        <div className="relative mb-6 flex h-[128px] w-[128px] items-center justify-center">
          <svg
            viewBox="0 0 128 128"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {/* Outer slowly rotating tick ring */}
            <circle
              cx="64"
              cy="64"
              r="60"
              fill="none"
              stroke="rgba(8,8,10,0.14)"
              strokeWidth="1"
              strokeDasharray="2 7"
              className="loader-orbit-ccw"
            />
            {/* Secondary hairline guide ring */}
            <circle
              cx="64"
              cy="64"
              r="44"
              fill="none"
              stroke="rgba(8,8,10,0.08)"
              strokeWidth="1"
              strokeDasharray="18 10"
              className="loader-orbit-cw"
            />
            {/* Static progress track */}
            <circle
              cx="64"
              cy="64"
              r={ringRadius}
              fill="none"
              stroke="rgba(8,8,10,0.1)"
              strokeWidth="2"
            />
            {/* Active progress arc */}
            <circle
              cx="64"
              cy="64"
              r={ringRadius}
              fill="none"
              stroke="#08080a"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              transform="rotate(-90 64 64)"
            />
            {/* Orbiting telemetry node */}
            <circle cx={orbitX} cy={orbitY} r="3.2" fill="#08080a" />
            <circle cx={orbitX} cy={orbitY} r="6.5" fill="rgba(8,8,10,0.14)" />
          </svg>

          {/* Center geometric PugArch P mark */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex h-[58px] w-[58px] items-center justify-center rounded-2xl border border-white/70 bg-white/55 shadow-[0_10px_28px_-10px_rgba(8,8,10,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
              <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
                <path
                  d="M11 27V9h9.5c4.1 0 6.5 2.2 6.5 5.6 0 3.5-2.4 5.7-6.5 5.7h-4.2"
                  fill="none"
                  stroke="#08080a"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset={Math.max(0, 100 - displayProgress * 1.15)}
                />
                <circle cx="16.2" cy="14.6" r="1.4" fill="#08080a" opacity={pct > 45 ? 1 : 0.25} />
              </svg>
            </div>
          </div>
        </div>

        {/* Oversized tabular readout + status */}
        <div className="mb-3 flex w-full items-end justify-between px-0.5">
          <div className="flex flex-col items-start text-left">
            <div className="flex items-center gap-2">
              <span className="loader-dot-pulse inline-block h-1.5 w-1.5 rounded-full bg-[#08080a]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#464852]">
                {meta.code}
              </span>
            </div>
            <span className="mt-1 text-[13px] font-medium tracking-[-0.01em] text-[#1c1d22]">
              {meta.label}
            </span>
          </div>

          <div className="flex items-baseline gap-0.5 leading-none">
            <span className="text-[36px] font-semibold tracking-[-0.04em] text-[#08080a] tabular-nums">
              {pct}
            </span>
            <span className="font-mono text-[13px] font-medium text-[#5c5f6b]">%</span>
          </div>
        </div>

        {/* Precision hairline progress bar with shimmer & tick marks */}
        <div className="relative w-full">
          <div className="relative h-[4px] w-full overflow-hidden rounded-full bg-[#08080a]/12">
            <div
              className="relative h-full w-full origin-left overflow-hidden rounded-full bg-[#08080a] will-change-transform"
              style={{
                transform: `scaleX(${Math.max(0.02, displayProgress / 100)})`,
              }}
            >
              <span
                aria-hidden="true"
                className="loader-bar-shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent"
              />
            </div>
          </div>
          {/* Scale tick marks */}
          <div aria-hidden="true" className="mt-1.5 flex w-full justify-between px-[1px]">
            {Array.from({ length: 13 }, (_, i) => (
              <span
                key={i}
                className={`block w-[1px] ${
                  i % 4 === 0 ? 'h-2 bg-[#08080a]/30' : 'h-1 bg-[#08080a]/15'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 4-stage pipeline telemetry */}
        <div className="mt-4 grid w-full grid-cols-4 gap-1.5">
          {STAGE_ORDER.map((key, idx) => {
            const done = idx < activeIndex || activeStage === 'ready';
            const current = idx === activeIndex && activeStage !== 'ready';
            return (
              <div
                key={key}
                className={`flex flex-col items-center gap-1 rounded-md border px-1.5 py-1.5 transition-colors duration-300 ${
                  done
                    ? 'border-[#08080a]/20 bg-[#08080a]/8 text-[#08080a]'
                    : current
                      ? 'border-[#08080a]/35 bg-white/65 text-[#08080a] shadow-sm'
                      : 'border-[#08080a]/8 bg-white/25 text-[#6d707c]'
                }`}
              >
                <span className="font-mono text-[9px] font-semibold tracking-[0.14em]">
                  {STAGE_META[key].short}
                </span>
              </div>
            );
          })}
        </div>

        {showSkip && !isFadingOut && (
          <button
            type="button"
            onClick={dismiss}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#08080a]/15 bg-[#08080a] px-5 py-2 text-[12px] font-medium tracking-[0.02em] text-white shadow-[0_8px_20px_-8px_rgba(8,8,10,0.45)] transition-transform duration-200 hover:scale-[1.02] hover:opacity-95"
          >
            <span>Enter Site</span>
            <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </div>
  );
}
