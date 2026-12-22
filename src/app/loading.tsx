export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-950 text-white px-6"
    >
      <div className="flex flex-col items-center text-center max-w-sm w-full">
        <span className="font-script text-5xl sm:text-6xl leading-none text-white tracking-tight">
          PugArch
        </span>
        <span className="mt-2.5 text-[10px] font-mono uppercase tracking-[0.28em] text-zinc-400">
          THINK. CREATE. TRANSFORM.
        </span>

        <div className="mt-8 w-full h-[2px] rounded-full bg-zinc-800 overflow-hidden">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-white via-zinc-300 to-zinc-500 animate-pulse" />
        </div>

        <p className="mt-3 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">
          Initializing Experience...
        </p>
      </div>
    </div>
  );
}
