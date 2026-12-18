'use client';

import { ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface Circular3DCarouselCardControls {
  isPaused: boolean;
  onScrollComplete: () => void;
}

export interface Circular3DCarouselItem {
  id: string;
  title?: string;
  accentColor?: string;
  renderCard: (isFront: boolean, controls: Circular3DCarouselCardControls) => ReactNode;
}

interface Circular3DCarouselProps {
  items: Circular3DCarouselItem[];
  onSelectFront?: (index: number) => void;
  reducedMotion?: boolean;
  autoDrift?: boolean;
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
    const cardWidth = Math.min(330, Math.max(270, Math.round(viewportWidth - 40)));
    const cardHeight = Math.round(cardWidth * 0.68);
    const minRadius = cardWidth / 2 / Math.tan(Math.PI / safeCount);
    const radius = Math.round(Math.max(minRadius + 30, viewportWidth * 0.72));
    return { cardWidth, cardHeight, radius, perspective: 1200 };
  }
  if (viewportWidth < 1024) {
    const cardWidth = 440;
    const cardHeight = 300;
    const minRadius = cardWidth / 2 / Math.tan(Math.PI / safeCount);
    const radius = Math.round(Math.max(minRadius + 90, viewportWidth * 0.68));
    return { cardWidth, cardHeight, radius, perspective: 1550 };
  }
  const cardWidth = 500;
  const cardHeight = 340;
  const minRadius = cardWidth / 2 / Math.tan(Math.PI / safeCount);
  const radius = Math.round(Math.max(minRadius + 130, viewportWidth * 0.64));
  return { cardWidth, cardHeight, radius, perspective: 1800 };
}

export function Circular3DCarousel({
  items,
  onSelectFront,
  reducedMotion = false,
  autoDrift = false,
  ariaLabel = '3D Circular Carousel',
}: Circular3DCarouselProps) {
  const sourceCount = items.length;

  // Repeat items around the drum when fewer than 10 so the 3D cylinder forms a full continuous ring
  const ringEntries = useMemo(() => {
    if (sourceCount === 0) return [];
    const repeatCount = sourceCount < 10 ? Math.ceil(10 / sourceCount) : 1;
    const expanded = Array.from({ length: repeatCount }, () => items).flat();
    return expanded.map((item, ringIdx) => ({
      item,
      sourceIndex: ringIdx % sourceCount,
      ringKey: `${item.id}-ring-${ringIdx}`,
    }));
  }, [items, sourceCount]);

  const ringCount = ringEntries.length;
  const stepAngle = 360 / Math.max(ringCount, 1);

  const [activeRingIndex, setActiveRingIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [metrics, setMetrics] = useState<StageMetrics>(() =>
    computeMetrics(1280, ringCount)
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
  const dragStartY = useRef(0);
  const dragLock = useRef<'none' | 'pending' | 'horizontal' | 'vertical'>('none');
  const dragStartAngle = useRef(0);
  const dragVelocity = useRef(0);
  const lastDragX = useRef(0);
  const lastDragTime = useRef(0);
  const didDrag = useRef(false);
  const isHovered = useRef(false);
  const isTweening = useRef(false);
  const activeRingIdxRef = useRef(0);
  const isMobileRef = useRef(false);

  // Responsive ResizeObserver
  useEffect(() => {
    const update = () => {
      const w = stageRef.current?.clientWidth || window.innerWidth;
      isMobileRef.current = w < 640 || window.matchMedia('(pointer: coarse)').matches;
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
        const scale = reducedMotion ? 1 : 0.85 + Math.max(0, facing) * 0.15;
        const pitchX = reducedMotion ? 0 : (1 - Math.max(0, facing)) * -3.5;

        el.style.transform = `rotateY(${itemAngle}deg) translateZ(${(
          metrics.radius + liftZ
        ).toFixed(1)}px) scale(${scale.toFixed(4)}) rotateZ(${bankZ.toFixed(
          2
        )}deg) rotateX(${pitchX.toFixed(2)}deg)`;

        const opacity =
          facing >= 0.15 ? 0.42 + facing * 0.58 : Math.max(0, (facing + 0.15) * 1.5);
        const blurPx =
          reducedMotion || isMobileRef.current || facing > 0.88
            ? 0
            : (1 - Math.max(0, facing)) * 1.5;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = blurPx > 0.1 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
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
      setIsSpinning(true);
      gsap.to(rotState.current, {
        angle: targetBaseAngle,
        duration: 0.95,
        ease: 'power2.inOut',
        overwrite: 'auto',
        onUpdate: () => applyTransform(rotState.current.angle),
        onComplete: () => {
          isTweening.current = false;
          setIsSpinning(false);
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

      const p = parallaxRef.current;
      const shouldDrift = autoDrift && !isHovered.current && !isDragging && !isTweening.current;
      const hasParallaxDelta =
        Math.abs(p.targetX - p.currentX) > 0.002 || Math.abs(p.targetY - p.currentY) > 0.002;
      const hasVelocity = Math.abs(smoothVelRef.current) > 0.05;

      if (!shouldDrift && !isDragging && !isTweening.current && !hasParallaxDelta && !hasVelocity) {
        return;
      }

      if (shouldDrift) {
        rotState.current.angle += speedDegPerSec * dt;
      }

      // Compute instantaneous angular velocity (deg/s) and smooth it for 3D banking
      const rawVel = dt > 0 ? (rotState.current.angle - prevAngleRef.current) / dt : 0;
      prevAngleRef.current = rotState.current.angle;
      smoothVelRef.current += (rawVel - smoothVelRef.current) * 0.14;
      if (Math.abs(smoothVelRef.current) < 0.01 && !shouldDrift && !isDragging && !isTweening.current) {
        smoothVelRef.current = 0;
      }

      // Smoothly lerp pointer 3D camera parallax
      p.currentX += (p.targetX - p.currentX) * 0.08;
      p.currentY += (p.targetY - p.currentY) * 0.08;

      applyTransform(rotState.current.angle);
    };

    gsap.ticker.add(onTick);
    return () => {
      gsap.ticker.remove(onTick);
    };
  }, [applyTransform, autoDrift, isDragging, reducedMotion, ringCount]);

  // Horizontal wheel / trackpad swipe scrolling on the 3D carousel stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (e: WheelEvent) => {
      const horiz =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;

      if (Math.abs(horiz) < 2) return;

      e.preventDefault();
      gsap.killTweensOf(rotState.current);
      isTweening.current = false;
      setIsSpinning(false);

      const nextAngle = rotState.current.angle - horiz * 0.18;
      rotState.current.angle = nextAngle;
      applyTransform(nextAngle);
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [applyTransform]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    isTweening.current = false;
    didDrag.current = false;
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
    lastDragX.current = e.clientX;
    lastDragTime.current = performance.now();
    dragVelocity.current = 0;
    dragStartAngle.current = rotState.current.angle;
    gsap.killTweensOf(rotState.current);
    if (e.pointerType === 'mouse') {
      dragLock.current = 'horizontal';
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    } else {
      dragLock.current = 'pending';
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragLock.current === 'none' || dragLock.current === 'vertical') return;

    const dx = e.clientX - dragStartX.current;
    const dy = e.clientY - dragStartY.current;

    if (dragLock.current === 'pending') {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
        dragLock.current = 'vertical';
        return;
      }
      if (Math.abs(dx) > 8 && Math.abs(dx) >= Math.abs(dy)) {
        dragLock.current = 'horizontal';
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if pointer already released
        }
      } else {
        return;
      }
    }

    const now = performance.now();
    const dt = Math.max(now - lastDragTime.current, 1);
    const stepDx = e.clientX - lastDragX.current;
    dragVelocity.current = (stepDx / dt) * 16;
    lastDragX.current = e.clientX;
    lastDragTime.current = now;

    if (Math.abs(dx) > 6) {
      didDrag.current = true;
    }
    const nextAngle = dragStartAngle.current + dx * 0.25;
    rotState.current.angle = nextAngle;
    applyTransform(nextAngle);
  };

  const handlePointerUp = () => {
    const wasHorizontal = dragLock.current === 'horizontal';
    dragLock.current = 'none';
    if (!wasHorizontal) return;
    setIsDragging(false);

    const momentum = Math.max(-28, Math.min(28, dragVelocity.current * 1.1));
    const targetBase = rotState.current.angle + momentum;

    if (reducedMotion) {
      rotState.current.angle = targetBase;
      applyTransform(targetBase);
      return;
    }

    isTweening.current = true;
    setIsSpinning(true);
    gsap.to(rotState.current, {
      angle: targetBase,
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
      onUpdate: () => applyTransform(rotState.current.angle),
      onComplete: () => {
        isTweening.current = false;
        setIsSpinning(false);
      },
    });
  };

  const activeSourceIndex = ringEntries[activeRingIndex]?.sourceIndex ?? 0;
  const isPaused = isDragging || isSpinning;

  const handleScrollComplete = useCallback(() => {
    if (isDragging || isTweening.current) return;
    stepBy(1);
  }, [isDragging, stepBy]);

  return (
    <div
      ref={wrapperRef}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepBy(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepBy(1);
        }
      }}
      className="relative select-none w-screen left-1/2 -translate-x-1/2 overflow-x-clip focus-visible:outline-none"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      {/* 3D Drum Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          minHeight: `${metrics.cardHeight + (metrics.cardWidth < 360 ? 110 : 150)}px`,
          perspective: `${metrics.perspective}px`,
        }}
        className={`relative w-full py-8 sm:py-12 flex items-center justify-center touch-pan-y bg-gradient-to-b from-slate-50/40 via-[#F5F3FA]/60 to-slate-100/50 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Clipped Background Stage Layers (keeps glows/grid contained without clipping 3D phones) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* Architectural Dot-Matrix Grid (fades out toward edges) */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.14) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
              maskImage: 'radial-gradient(ellipse 78% 72% at 50% 50%, black 35%, transparent 85%)',
              WebkitMaskImage: 'radial-gradient(ellipse 78% 72% at 50% 50%, black 35%, transparent 85%)',
            }}
          />

          {/* Dual-Tone Brand Ambient Glows (Royal Purple & Crimson) */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-[62%] -translate-y-1/2 w-[540px] h-[420px] rounded-full blur-3xl opacity-75"
            style={{
              background: 'radial-gradient(circle, rgba(93,41,125,0.14) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-[36%] -translate-y-[45%] w-[520px] h-[400px] rounded-full blur-3xl opacity-70"
            style={{
              background: 'radial-gradient(circle, rgba(188,24,35,0.11) 0%, transparent 70%)',
            }}
          />

          {/* Concentric Orbital Halo Rings Echoing the 3D Drum */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(780px,90vw)] aspect-square rounded-full border border-[#5D297D]/12" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(560px,68vw)] aspect-square rounded-full border border-dashed border-slate-400/30" />

          {/* Subtle Perspective Studio Floor Grid & Horizon */}
          <div className="absolute inset-x-0 bottom-0 h-[150px] overflow-hidden">
            <div
              className="w-full h-[260px] origin-bottom opacity-45"
              style={{
                transform: 'perspective(520px) rotateX(68deg)',
                backgroundImage:
                  'linear-gradient(to right, rgba(93,41,125,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(93,41,125,0.12) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
                maskImage: 'radial-gradient(ellipse 75% 85% at 50% 85%, black 25%, transparent 80%)',
                WebkitMaskImage: 'radial-gradient(ellipse 75% 85% at 50% 85%, black 25%, transparent 80%)',
              }}
            />
          </div>
        </div>

        {/* Soft Edge Vignettes for Seamless Full-Bleed Entry/Exit */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-14 z-30 bg-gradient-to-r from-white/90 via-white/30 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-14 z-30 bg-gradient-to-l from-white/90 via-white/30 to-transparent"
          aria-hidden="true"
        />

        {/* Grounded 3D Orbital Floor Shadow */}
        <div
          className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-[min(560px,74vw)] h-12 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(93,41,125,0.20),rgba(188,24,35,0.08)_50%,transparent_75%)] blur-md"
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
                  transformStyle: 'preserve-3d',
                }}
                className="absolute inset-0 rounded-[46px] cursor-pointer will-change-transform"
              >
                {entry.item.renderCard(isFront, {
                  isPaused,
                  onScrollComplete: handleScrollComplete,
                })}
              </div>
            );
          })}
        </div>
      </div>

     
    </div>
  );
}
