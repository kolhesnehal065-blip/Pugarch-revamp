'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type JourneyLoadStage = 'init' | 'canvas' | 'rendering' | 'ready';

const STAGE_TARGET: Record<JourneyLoadStage, { pct: number; label: string }> = {
  init: { pct: 28, label: 'Loading' },
  canvas: { pct: 64, label: 'Loading' },
  rendering: { pct: 90, label: 'Almost ready' },
  ready: { pct: 100, label: 'Ready' },
};

const MAX_WAIT_MS = 9000;
const SHOW_SKIP_AFTER_MS = 4500;

interface PageLoaderProps {
  stage: JourneyLoadStage;
}

export function PageLoader({ stage }: PageLoaderProps) {
  const [displayProgress, setDisplayProgress] = useState(10);
  const [showSkip, setShowSkip] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const dismissedRef = useRef(false);
  const targetRef = useRef(STAGE_TARGET[stage].pct);
  const currentRef = useRef(10);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    targetRef.current = 100;
    currentRef.current = 100;
    setDisplayProgress(100);
    setIsFadingOut(true);
    window.setTimeout(() => setIsDismissed(true), 480);
  }, []);

  useEffect(() => {
    if (dismissedRef.current) return;
    targetRef.current = STAGE_TARGET[stage].pct;

    if (stage === 'ready') {
      const settle = window.setTimeout(() => dismiss(), 200);
      return () => window.clearTimeout(settle);
    }
  }, [stage, dismiss]);

  // Smooth 60fps progress interpolation
  useEffect(() => {
    if (isDismissed) return;
    let rafId = 0;

    const tick = () => {
      const target = targetRef.current;
      const current = currentRef.current;
      const delta = target - current;

      if (Math.abs(delta) > 0.05) {
        currentRef.current = Math.min(100, current + delta * (target === 100 ? 0.16 : 0.055));
        setDisplayProgress(currentRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isDismissed]);

  // Lock page scroll while loader is visible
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
  const statusLabel = isFadingOut ? 'Ready' : STAGE_TARGET[stage].label;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading PugArch"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 text-[#0B0709] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
        isFadingOut ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse 72% 62% at 50% 35%, #FFFFFF 0%, #F9F8F9 62%, #F2EFF1 100%)',
      }}
    >
      <style>{`
        @keyframes loader-shimmer {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(260%); }
        }
        @keyframes loader-breathe {
          0%, 100% { opacity: 0.92; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.025); }
        }
        .loader-shimmer { animation: loader-shimmer 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .loader-logo-breathe { animation: loader-breathe 2.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .loader-shimmer, .loader-logo-breathe { animation: none; }
        }
      `}</style>

      {/* Soft ambient light behind logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[320px] w-[320px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 255, 255,0.95) 0%, rgba(215, 208, 211,0.12) 65%, transparent 100%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-[260px] flex-col items-center text-center">
        {/* PugArch Logo with crisp frosted presence */}
        <div className="loader-logo-breathe mb-7 flex items-center justify-center">
          <img
            src="/assets/aistudio/image_1b6b2826.png"
            alt="PugArch Technology"
            className="h-auto w-[142px] sm:w-[156px] object-contain select-none drop-shadow-[0_10px_22px_rgba(28, 18, 22,0.12)]"
          />
        </div>

        {/* Sleek monochrome progress bar with subtle lavender shimmer */}
        <div className="relative h-[2.5px] w-full overflow-hidden rounded-full bg-[#0B0709]/10">
          <div
            className="relative h-full w-full origin-left overflow-hidden rounded-full bg-[#0B0709] will-change-transform"
            style={{
              transform: `scaleX(${Math.max(0.04, displayProgress / 100)})`,
            }}
          >
            <span
              aria-hidden="true"
              className="loader-shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[var(--lav-500)]/70 to-transparent"
            />
          </div>
        </div>

        {/* Minimal status row */}
        <div className="mt-3 flex w-full items-center justify-between text-[12px] tracking-[0.02em] text-[#61404E]">
          <span className="font-medium">{statusLabel}</span>
          <span className="font-mono text-[11.5px] font-semibold tabular-nums text-[#0B0709]">
            {pct}%
          </span>
        </div>

        {showSkip && !isFadingOut && (
          <button
            type="button"
            onClick={dismiss}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B0709] px-5 py-2 text-[12px] font-medium text-white shadow-[0_8px_20px_-8px_rgba(11, 7, 9,0.4)] transition-transform duration-200 hover:scale-[1.02] hover:opacity-95"
          >
            <span>Enter Site</span>
            <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </div>
  );
}
