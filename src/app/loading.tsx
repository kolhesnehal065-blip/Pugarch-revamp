export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Initializing 3D studio experience"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-[#08080a]"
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

        <div className="mt-9 w-full max-w-xs h-[2.5px] rounded-full bg-[#08080a]/12 overflow-hidden">
          <div
            className="h-full w-1/2 rounded-full animate-pulse"
            style={{
              background: 'linear-gradient(90deg, #08080a 0%, #3a3c44 65%, #727582 100%)',
            }}
          />
        </div>

        <p className="mt-3 text-[12px] font-medium tracking-[0.04em] text-[#464852]">
          Initializing 3D Studio...
        </p>
      </div>
    </div>
  );
}
