import { ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface Circular3DCarouselItem {
  id: string;
  renderCard: (isFront: boolean) => ReactNode;
}

interface Circular3DCarouselProps {
  items: Circular3DCarouselItem[];
  onSelectFront?: (index: number) => void;
  reducedMotion?: boolean;
  ariaLabel?: string;
}

interface StageMetrics {
  cardWidth: number;
  cardHeight: number;
  radius: number;
  perspective: number;
}

function computeMetrics(viewportWidth: number, ringCount: number): StageMetrics {
  const safeCount = Math.max(ringCount, 10);
  if (viewportWidth < 640) {
    const cardWidth = Math.min(285, Math.max(240, viewportWidth - 64));
    const cardHeight = Math.round(cardWidth * 1.15);
    const minRadius = cardWidth / 2 / Math.tan(Math.PI / safeCount);
    const radius = Math.round(Math.max(minRadius + 40, viewportWidth * 0.68));
    return { cardWidth, cardHeight, radius, perspective: 920 };
  }
  if (viewportWidth < 1024) {
    const cardWidth = Math.round(Math.min(350, Math.max(295, viewportWidth * 0.36)));
    const cardHeight = Math.round(cardWidth * 1.08);
    const minRadius = cardWidth / 2 / Math.tan(Math.PI / safeCount);
    const radius = Math.round(Math.max(minRadius + 64, viewportWidth * 0.64));
    return { cardWidth, cardHeight, radius, perspective: Math.round(viewportWidth * 1.25) };
  }
  const cardWidth = Math.round(Math.min(430, Math.max(335, viewportWidth * 0.265)));
  const cardHeight = Math.round(cardWidth * 1.06);
  const minRadius = cardWidth / 2 / Math.tan(Math.PI / safeCount);
  const radius = Math.round(Math.max(minRadius + 95, viewportWidth * 0.66));
  const perspective = Math.round(Math.max(1350, viewportWidth * 1.25));
  return { cardWidth, cardHeight, radius, perspective };
}

export function Circular3DCarousel({
  items,
  onSelectFront,
  reducedMotion = false,
  ariaLabel = '3D Circular Carousel',
}: Circular3DCarouselProps) {
  const sourceCount = items.length;

  // Repeat items around the drum when fewer than 10 so the 3D cylinder forms a full continuous ring
  const ringEntries = useMemo(() => {
    if (sourceCount === 0) return [];
    const base =
      sourceCount < 10
        ? [...items, ...items].map((item, ringIdx) => ({
            item,
            sourceIndex: ringIdx % sourceCount,
            ringKey: `${item.id}-ring-${ringIdx}`,
          }))
        : items.map((item, ringIdx) => ({
            item,
            sourceIndex: ringIdx,
            ringKey: `${item.id}-ring-${ringIdx}`,
          }));
    return base;
  }, [items, sourceCount]);

  const ringCount = ringEntries.length;
  const stepAngle = 360 / Math.max(ringCount, 1);

  const [activeRingIndex, setActiveRingIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [metrics, setMetrics] = useState<StageMetrics>(() =>
    computeMetrics(typeof window !== 'undefined' ? window.innerWidth : 1280, ringCount)
  );

  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const rotState = useRef({ angle: 0 });
  const prevAngleRef = useRef(0);
  const smoothVelRef = useRef(0);
  const parallaxRef = useRef({ targetX: 0, targetY: 0, currentX: 0, currentY: 0 });
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);
  const dragVelocity = useRef(0);
  const lastDragX = useRef(0);
  const lastDragTime = useRef(0);
  const didDrag = useRef(false);
  const isHovered = useRef(false);
  const isTweening = useRef(false);
  const activeRingIdxRef = useRef(0);

  // Responsive ResizeObserver
  useEffect(() => {
    const update = () => {
      const w = stageRef.current?.clientWidth || window.innerWidth;
      setMetrics(computeMetrics(w, ringCount));
    };
    update();

    if (typeof ResizeObserver === 'undefined' || !stageRef.current) {
      window.addEventListener('resize', update, { passive: true });
      return () => window.removeEventListener('resize', update);
    }

    const ro = new ResizeObserver(update);
    ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, [ringCount]);

  const computeFrontRingIndex = useCallback(
    (totalAngle: number) => {
      const normalized = (((-totalAngle / stepAngle) % ringCount) + ringCount) % ringCount;
      return Math.round(normalized) % ringCount;
    },
    [ringCount, stepAngle]
  );

  const applyTransform = useCallback(
    (baseAngle: number) => {
      if (!ringRef.current) return;
      const totalAngle = baseAngle;
      const { currentX, currentY } = parallaxRef.current;
      const vel = smoothVelRef.current;

      // Dynamic 3D camera tilt + pointer parallax
      const tiltX = -2.2 + currentY * 3.5;
      const camYaw = currentX * 2.2;
      const camLiftY = currentY * -6;
      ringRef.current.style.transform = `translate3d(0, ${camLiftY.toFixed(1)}px, -${Math.round(
        metrics.radius * 0.88
      )}px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${(totalAngle + camYaw).toFixed(3)}deg)`;

      // Per-plate 3D depth pop, scale, velocity banking, and horizon pitch
      const bankZ = reducedMotion ? 0 : Math.max(-3.2, Math.min(3.2, -vel * 0.035));
      for (let i = 0; i < ringCount; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const itemAngle = i * stepAngle;
        const deg = itemAngle + totalAngle;
        const rad = (deg * Math.PI) / 180;
        const facing = Math.cos(rad); // 1 = dead front, 0 = side edge, -1 = back

        const liftZ = reducedMotion ? 0 : Math.max(0, facing - 0.55) * 64;
        const scale = reducedMotion ? 1 : 0.93 + Math.max(0, facing) * 0.09;
        const pitchX = reducedMotion ? 0 : (1 - Math.max(0, facing)) * -3.5;

        el.style.transform = `rotateY(${itemAngle}deg) translateZ(${(
          metrics.radius + liftZ
        ).toFixed(1)}px) scale(${scale.toFixed(4)}) rotateZ(${bankZ.toFixed(
          2
        )}deg) rotateX(${pitchX.toFixed(2)}deg)`;

        const opacity =
          facing >= 0.15 ? 0.5 + facing * 0.5 : Math.max(0, (facing + 0.15) * 1.6);
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round((facing + 1) * 50));
        el.style.pointerEvents = facing > 0 ? 'auto' : 'none';
      }

      const nextFront = computeFrontRingIndex(totalAngle);
      if (nextFront !== activeRingIdxRef.current) {
        activeRingIdxRef.current = nextFront;
        setActiveRingIndex(nextFront);
      }
    },
    [computeFrontRingIndex, metrics.radius, reducedMotion, ringCount, stepAngle]
  );

  useEffect(() => {
    applyTransform(rotState.current.angle);
  }, [applyTransform]);

  const spinToRingIndex = useCallback(
    (targetRingIdx: number) => {
      const currentFront = computeFrontRingIndex(rotState.current.angle);
      let delta = targetRingIdx - currentFront;
      if (delta > ringCount / 2) delta -= ringCount;
      if (delta < -ringCount / 2) delta += ringCount;

      const targetBaseAngle = rotState.current.angle - delta * stepAngle;
      const nextIndex = ((targetRingIdx % ringCount) + ringCount) % ringCount;
      activeRingIdxRef.current = nextIndex;
      setActiveRingIndex(nextIndex);

      if (reducedMotion) {
        rotState.current.angle = targetBaseAngle;
        applyTransform(targetBaseAngle);
        return;
      }

      isTweening.current = true;
      gsap.to(rotState.current, {
        angle: targetBaseAngle,
        duration: 0.72,
        ease: 'power3.out',
        overwrite: 'auto',
        onUpdate: () => applyTransform(rotState.current.angle),
        onComplete: () => {
          isTweening.current = false;
        },
      });
    },
    [applyTransform, computeFrontRingIndex, reducedMotion, ringCount, stepAngle]
  );

  const stepBy = useCallback(
    (dir: -1 | 1) => {
      const next = (activeRingIdxRef.current + dir + ringCount) % ringCount;
      spinToRingIndex(next);
    },
    [ringCount, spinToRingIndex]
  );

  // Continuous 60fps GSAP ticker: orbital drift + smooth 3D parallax & velocity banking
  useEffect(() => {
    if (reducedMotion || ringCount <= 1) return;

    const speedDegPerSec = -8.5;
    const onTick = (_time: number, deltaMs: number) => {
      const dt = Math.min(deltaMs / 1000, 0.05);

      if (!isHovered.current && !isDragging && !isTweening.current) {
        rotState.current.angle += speedDegPerSec * dt;
      }

      // Compute instantaneous angular velocity (deg/s) and smooth it for 3D banking
      const rawVel = dt > 0 ? (rotState.current.angle - prevAngleRef.current) / dt : 0;
      prevAngleRef.current = rotState.current.angle;
      smoothVelRef.current += (rawVel - smoothVelRef.current) * 0.14;

      // Smoothly lerp pointer 3D camera parallax
      const p = parallaxRef.current;
      p.currentX += (p.targetX - p.currentX) * 0.08;
      p.currentY += (p.targetY - p.currentY) * 0.08;

      applyTransform(rotState.current.angle);
    };

    gsap.ticker.add(onTick);
    return () => {
      gsap.ticker.remove(onTick);
    };
  }, [applyTransform, isDragging, reducedMotion, ringCount]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    setIsDragging(true);
    isTweening.current = false;
    didDrag.current = false;
    dragStartX.current = e.clientX;
    lastDragX.current = e.clientX;
    lastDragTime.current = performance.now();
    dragVelocity.current = 0;
    dragStartAngle.current = rotState.current.angle;
    gsap.killTweensOf(rotState.current);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stageRef.current && !reducedMotion) {
      const rect = stageRef.current.getBoundingClientRect();
      if (rect.width && rect.height) {
        parallaxRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        parallaxRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
    }

    if (!isDragging) return;
    const now = performance.now();
    const dt = Math.max(now - lastDragTime.current, 1);
    const stepDx = e.clientX - lastDragX.current;
    dragVelocity.current = (stepDx / dt) * 16;
    lastDragX.current = e.clientX;
    lastDragTime.current = now;

    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 6) {
      didDrag.current = true;
    }
    const nextAngle = dragStartAngle.current + dx * 0.25;
    rotState.current.angle = nextAngle;
    applyTransform(nextAngle);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const momentum = Math.max(-28, Math.min(28, dragVelocity.current * 1.1));
    const targetBase = rotState.current.angle + momentum;

    if (reducedMotion) {
      rotState.current.angle = targetBase;
      applyTransform(targetBase);
      return;
    }

    isTweening.current = true;
    gsap.to(rotState.current, {
      angle: targetBase,
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
      onUpdate: () => applyTransform(rotState.current.angle),
      onComplete: () => {
        isTweening.current = false;
      },
    });
  };

  const activeSourceIndex = ringEntries[activeRingIndex]?.sourceIndex ?? 0;

  return (
    <div
      ref={wrapperRef}
      className="relative select-none w-screen left-1/2 -translate-x-1/2"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => {
        isHovered.current = true;
      }}
      onMouseLeave={() => {
        isHovered.current = false;
        parallaxRef.current.targetX = 0;
        parallaxRef.current.targetY = 0;
      }}
    >
      {/* 3D Drum Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          height: `${metrics.cardHeight + 80}px`,
          perspective: `${metrics.perspective}px`,
        }}
        className={`relative w-full overflow-hidden flex items-center justify-center touch-pan-y bg-[radial-gradient(ellipse_75%_60%_at_50%_50%,rgba(93,41,125,0.055),rgba(188,24,35,0.025)_55%,transparent_80%)] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Soft Edge Vignettes for Seamless Full-Bleed Entry/Exit */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-30 bg-gradient-to-r from-white/90 via-white/35 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-30 bg-gradient-to-l from-white/90 via-white/35 to-transparent"
          aria-hidden="true"
        />

        {/* Grounded 3D Orbital Floor Shadow */}
        <div
          className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-[min(520px,70vw)] h-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(93,41,125,0.16),rgba(188,24,35,0.06)_50%,transparent_75%)] blur-md"
          aria-hidden="true"
        />

        <div
          ref={ringRef}
          style={{
            width: `${metrics.cardWidth}px`,
            height: `${metrics.cardHeight}px`,
            transformStyle: 'preserve-3d',
          }}
          className="relative will-change-transform"
        >
          {ringEntries.map((entry, idx) => {
            const isFront = idx === activeRingIndex;
            return (
              <div
                key={entry.ringKey}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (didDrag.current) return;
                  if (isFront) {
                    onSelectFront?.(entry.sourceIndex);
                  } else {
                    spinToRingIndex(idx);
                  }
                }}
                style={{
                  width: `${metrics.cardWidth}px`,
                  height: `${metrics.cardHeight}px`,
                  backfaceVisibility: 'hidden',
                }}
                className="group absolute inset-0 rounded-2xl cursor-pointer will-change-transform"
              >
                {entry.item.renderCard(isFront)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls & Plate Indicators */}
      <div className="mt-5 flex justify-center px-4">
        <div className="inline-flex items-center gap-3 px-2.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-sm">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous item"
            className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 active:scale-95 border border-slate-200/90 text-slate-700 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5 px-1">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => spinToRingIndex(idx)}
                aria-label={`Focus item ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeSourceIndex
                    ? 'w-7 bg-gradient-to-r from-[#BC1823] to-[#5D297D]'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next item"
            className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 active:scale-95 border border-slate-200/90 text-slate-700 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
