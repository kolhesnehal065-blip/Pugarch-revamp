'use client';

import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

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
  gap: number;
}

function computeMetrics(viewportWidth: number): StageMetrics {
  if (viewportWidth < 640) {
    const cardWidth = Math.min(330, Math.max(270, Math.round(viewportWidth - 40)));
    const cardHeight = Math.round(cardWidth * 0.68);
    return { cardWidth, cardHeight, gap: 16 };
  }
  if (viewportWidth < 1024) {
    return { cardWidth: 440, cardHeight: 300, gap: 24 };
  }
  return { cardWidth: 500, cardHeight: 340, gap: 32 };
}

export function Circular3DCarousel({
  items,
  onSelectFront,
  reducedMotion = false,
  autoDrift = false,
  ariaLabel = 'Product Carousel',
}: Circular3DCarouselProps) {
  const count = items.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [metrics, setMetrics] = useState<StageMetrics>(() => computeMetrics(1280));

  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const trackState = useRef({ pos: 0 });
  const dragStartX = useRef(0);
  const dragStartY = useRef(0);
  const dragLock = useRef<'none' | 'pending' | 'horizontal' | 'vertical'>('none');
  const dragStartPos = useRef(0);
  const dragVelocity = useRef(0);
  const lastDragX = useRef(0);
  const lastDragTime = useRef(0);
  const didDrag = useRef(false);
  const isHovered = useRef(false);
  const isTweening = useRef(false);
  const activeIdxRef = useRef(0);
  const wheelSnapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const update = () => {
      const w = stageRef.current?.clientWidth || window.innerWidth;
      setMetrics(computeMetrics(w));
    };
    update();

    if (typeof ResizeObserver === 'undefined' || !stageRef.current) {
      window.addEventListener('resize', update, { passive: true });
      return () => window.removeEventListener('resize', update);
    }

    const ro = new ResizeObserver(update);
    ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, []);

  const computeFrontIndex = useCallback(
    (pos: number) => {
      if (count === 0) return 0;
      const rounded = Math.round(pos);
      return ((rounded % count) + count) % count;
    },
    [count]
  );

  const applyTransform = useCallback(
    (pos: number) => {
      if (count === 0) return;

      const spacing = metrics.cardWidth * 0.94 + metrics.gap;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let delta = (((i - pos) % count) + count) % count;
        if (delta > count / 2) delta -= count;

        const absDelta = Math.abs(delta);
        const x = delta * spacing;
        const scale = reducedMotion ? 1 : Math.max(0.86, 1 - Math.min(absDelta, 1.35) * 0.1);
        const opacity =
          absDelta <= 1.25
            ? Math.max(0.5, 1 - absDelta * 0.35)
            : Math.max(0, 0.5 - (absDelta - 1.25) * 0.9);

        el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, 0px) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round((2 - Math.min(absDelta, 2)) * 20));
        el.style.pointerEvents = absDelta < 1.35 ? 'auto' : 'none';
      }

      const nextFront = computeFrontIndex(pos);
      if (nextFront !== activeIdxRef.current) {
        activeIdxRef.current = nextFront;
        setActiveIndex(nextFront);
      }
    },
    [computeFrontIndex, count, metrics.cardWidth, metrics.gap, reducedMotion]
  );

  useEffect(() => {
    applyTransform(trackState.current.pos);
  }, [applyTransform]);

  const animateToPos = useCallback(
    (targetPos: number, duration = 0.65) => {
      if (count === 0) return;
      const nextIndex = computeFrontIndex(targetPos);
      activeIdxRef.current = nextIndex;
      setActiveIndex(nextIndex);

      if (reducedMotion) {
        trackState.current.pos = targetPos;
        applyTransform(targetPos);
        return;
      }

      isTweening.current = true;
      setIsAnimating(true);
      gsap.to(trackState.current, {
        pos: targetPos,
        duration,
        ease: 'power3.out',
        overwrite: 'auto',
        onUpdate: () => applyTransform(trackState.current.pos),
        onComplete: () => {
          isTweening.current = false;
          setIsAnimating(false);
        },
      });
    },
    [applyTransform, computeFrontIndex, count, reducedMotion]
  );

  const goToIndex = useCallback(
    (targetIdx: number) => {
      if (count === 0) return;
      const currentPos = trackState.current.pos;
      const currentFront = computeFrontIndex(currentPos);
      let delta = targetIdx - currentFront;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      animateToPos(Math.round(currentPos) + delta);
    },
    [animateToPos, computeFrontIndex, count]
  );

  const stepBy = useCallback(
    (dir: -1 | 1) => {
      if (count === 0) return;
      animateToPos(Math.round(trackState.current.pos) + dir);
    },
    [animateToPos, count]
  );

  // Optional gentle auto-drift
  useEffect(() => {
    if (!autoDrift || reducedMotion || count <= 1) return;

    const speedItemsPerSec = 0.14;
    const onTick = (_time: number, deltaMs: number) => {
      if (isHovered.current || isDragging || isTweening.current) return;
      const dt = Math.min(deltaMs / 1000, 0.05);
      trackState.current.pos += speedItemsPerSec * dt;
      applyTransform(trackState.current.pos);
    };

    gsap.ticker.add(onTick);
    return () => {
      gsap.ticker.remove(onTick);
    };
  }, [applyTransform, autoDrift, count, isDragging, reducedMotion]);

  // Horizontal wheel / trackpad swipe scrolling
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || count === 0) return;

    const onWheel = (e: WheelEvent) => {
      const horiz =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;

      if (Math.abs(horiz) < 2) return;

      e.preventDefault();
      gsap.killTweensOf(trackState.current);
      isTweening.current = false;
      setIsAnimating(false);

      const stepPerPx = 1 / (metrics.cardWidth + metrics.gap);
      const nextPos = trackState.current.pos + horiz * stepPerPx * 0.9;
      trackState.current.pos = nextPos;
      applyTransform(nextPos);

      if (wheelSnapTimer.current) clearTimeout(wheelSnapTimer.current);
      wheelSnapTimer.current = setTimeout(() => {
        animateToPos(Math.round(trackState.current.pos), 0.45);
      }, 140);
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
      if (wheelSnapTimer.current) clearTimeout(wheelSnapTimer.current);
    };
  }, [animateToPos, applyTransform, count, metrics.cardWidth, metrics.gap]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    isTweening.current = false;
    didDrag.current = false;
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
    lastDragX.current = e.clientX;
    lastDragTime.current = performance.now();
    dragVelocity.current = 0;
    dragStartPos.current = trackState.current.pos;
    gsap.killTweensOf(trackState.current);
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

    const spacing = metrics.cardWidth * 0.94 + metrics.gap;
    const nextPos = dragStartPos.current - dx / spacing;
    trackState.current.pos = nextPos;
    applyTransform(nextPos);
  };

  const handlePointerUp = () => {
    const wasHorizontal = dragLock.current === 'horizontal';
    dragLock.current = 'none';
    if (!wasHorizontal) return;
    setIsDragging(false);

    const spacing = metrics.cardWidth * 0.94 + metrics.gap;
    const momentumItems = Math.max(-0.85, Math.min(0.85, -(dragVelocity.current * 4) / spacing));
    const targetPos = Math.round(trackState.current.pos + momentumItems);
    animateToPos(targetPos, 0.55);
  };

  const isPaused = isDragging || isAnimating;

  const handleScrollComplete = useCallback(() => {
    if (isDragging || isTweening.current) return;
    stepBy(1);
  }, [isDragging, stepBy]);

  return (
    <div
      ref={wrapperRef}
      tabIndex={0}
      onMouseEnter={() => {
        isHovered.current = true;
      }}
      onMouseLeave={() => {
        isHovered.current = false;
      }}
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
      {/* Flat Linear Showcase Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          minHeight: `${metrics.cardHeight + (metrics.cardWidth < 360 ? 64 : 88)}px`,
        }}
        className={`relative w-full py-6 sm:py-10 flex items-center justify-center touch-pan-y bg-gradient-to-b from-slate-50/40 via-[#F5F3FA]/55 to-slate-100/50 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Subtle Architectural Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.12) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
              maskImage: 'radial-gradient(ellipse 78% 72% at 50% 50%, black 35%, transparent 85%)',
              WebkitMaskImage: 'radial-gradient(ellipse 78% 72% at 50% 50%, black 35%, transparent 85%)',
            }}
          />

          <div
            className="absolute top-1/2 left-1/2 -translate-x-[62%] -translate-y-1/2 w-[540px] h-[380px] rounded-full blur-3xl opacity-70"
            style={{
              background: 'radial-gradient(circle, rgba(93,41,125,0.12) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-[36%] -translate-y-[45%] w-[520px] h-[360px] rounded-full blur-3xl opacity-65"
            style={{
              background: 'radial-gradient(circle, rgba(188,24,35,0.09) 0%, transparent 70%)',
            }}
          />
        </div>

        {/* Soft Edge Vignettes */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-14 z-30 bg-gradient-to-r from-white/90 via-white/30 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-14 z-30 bg-gradient-to-l from-white/90 via-white/30 to-transparent"
          aria-hidden="true"
        />

        {/* Flat Centered Track */}
        <div
          style={{
            width: `${metrics.cardWidth}px`,
            height: `${metrics.cardHeight}px`,
          }}
          className="relative"
        >
          {items.map((item, idx) => {
            const isFront = idx === activeIndex;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (didDrag.current) return;
                  if (isFront) {
                    onSelectFront?.(idx);
                  } else {
                    goToIndex(idx);
                  }
                }}
                style={{
                  width: `${metrics.cardWidth}px`,
                  height: `${metrics.cardHeight}px`,
                }}
                className="absolute inset-0 cursor-pointer will-change-transform"
              >
                {item.renderCard(isFront, {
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
