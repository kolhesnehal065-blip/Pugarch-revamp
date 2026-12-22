'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type JourneyLoadStage = 'init' | 'canvas' | 'rendering' | 'ready';

const STAGE_TARGET: Record<JourneyLoadStage, { pct: number; label: string }> = {
  init: { pct: 24, label: 'Initializing 3D Studio' },
  canvas: { pct: 58, label: 'Compiling Chrome Shaders' },
  rendering: { pct: 88, label: 'Rendering First Frame' },
  ready: { pct: 100, label: 'Ready' },
};

const MAX_WAIT_MS = 9000;
const SHOW_SKIP_AFTER_MS = 4500;

interface PageLoaderProps {
  stage: JourneyLoadStage;
}

export function PageLoader({ stage }: PageLoaderProps) {
  const [progress, setProgress] = useState(12);
  const [showSkip, setShowSkip] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const dismissedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setProgress(100);
    setIsFadingOut(true);
    window.setTimeout(() => setIsDismissed(true), 420);
  }, []);

  // Lock page scroll while the studio loader curtain is active
  useEffect(() => {
    if (isFadingOut || isDismissed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isFadingOut, isDismissed]);

  // Safety timers so a slow/unsupported GPU never traps the visitor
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

  // Advance progress smoothly toward the active real milestone; dismiss only when ready
  useEffect(() => {
    if (dismissedRef.current) return;
    const ceiling = STAGE_TARGET[stage].pct;

    if (stage === 'ready') {
      setProgress(100);
      const settle = window.setTimeout(() => dismiss(), 180);
      return () => window.clearTimeout(settle);
    }

    setProgress((prev) => Math.max(prev, Math.max(12, ceiling - 16)));
    const tick = window.setInterval(() => {
      setProgress((prev) => (prev < ceiling ? prev + 1 : prev));
    }, 110);

    return () => window.clearInterval(tick);
  }, [stage, dismiss]);

  if (isDismissed) return null;

  const statusLabel = isFadingOut ? 'Ready' : STAGE_TARGET[stage].label;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Initializing 3D studio experience"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-[#08080a] transition-opacity duration-400 ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'radial-gradient(ellipse 70% 60% at 50% 35%, #f1f1f4, #dcdde3 60%, #c6c8d0)',
      }}
    >
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        {/* Eyebrow pill with flanking hairline rules matching Hero */}
        <div className="flex items-center justify-center gap-4 w-full max-w-md">
          <span className="h-px flex-1 bg-[#5a5c65]/75" aria-hidden="true" />
          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#33343a] px-4 py-1 text-[12px] font-medium tracking-[0.04em] text-[#08080a]">
            <span aria-hidden="true">✦</span>
            <span>Studio • 3D Experience</span>
          </div>
          <span className="h-px flex-1 bg-[#5a5c65]/75" aria-hidden="true" />
        </div>

        {/* Stretched Archivo Display Wordmark matching Hero */}
        <div
          className="mt-6 text-5xl sm:text-6xl leading-none text-[#08080a]"
          style={{
            fontFamily: 'var(--font-journey-display), "Archivo", sans-serif',
            fontWeight: 700,
            fontStretch: '125%',
            fontVariationSettings: '"wdth" 125, "wght" 700',
            letterSpacing: '-0.025em',
          }}
        >
          PugArch<span className="text-[#55565d]">.</span>
        </div>
        <span className="mt-3 text-[11.5px] font-medium uppercase tracking-[0.22em] text-[#55565d]">
          THINK. CREATE. TRANSFORM.
        </span>

        {/* Compositor-Only Progress Track */}
        <div className="mt-9 w-full max-w-xs h-[2.5px] rounded-full bg-[#08080a]/12 overflow-hidden">
          <div
            className="h-full w-full origin-left transition-transform duration-200 ease-out will-change-transform"
            style={{
              background: 'linear-gradient(90deg, #08080a 0%, #3a3c44 65%, #727582 100%)',
              transform: `scaleX(${Math.max(0.08, progress / 100)})`,
            }}
          />
        </div>

        <div className="mt-3 w-full max-w-xs flex items-center justify-between text-[12px] font-medium tracking-[0.03em] text-[#464852]">
          <span>{statusLabel}</span>
          <span className="tabular-nums font-semibold text-[#08080a]">{progress}%</span>
        </div>

        {showSkip && !isFadingOut && (
          <button
            type="button"
            onClick={dismiss}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#050506] px-5 py-2 text-[12px] font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
          >
            <span>Enter Site</span>
            <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </div>
  );
}
