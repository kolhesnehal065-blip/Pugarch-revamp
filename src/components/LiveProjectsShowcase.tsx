'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe, Layers, Maximize2, X } from 'lucide-react';
import { LIVE_PROJECTS, LiveProject, PrototypeKey, RouteKey } from '../data/pugarchData';
import { StaggerReveal } from './StaggerReveal';

gsap.registerPlugin(ScrollTrigger);

interface LiveProjectsShowcaseProps {
  onNavigate: (route: RouteKey) => void;
  onOpenSandbox: (proto: PrototypeKey) => void;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_/#';

function ScrambleTitle({
  text,
  isHovered,
  reducedMotion,
}: {
  text: string;
  isHovered: boolean;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!isHovered || reducedMotion) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = 14;
    let timer = 0;

    const step = () => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < revealCount) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setDisplay(next);

      if (frame < totalFrames) {
        timer = window.setTimeout(step, 24);
      } else {
        setDisplay(text);
      }
    };

    step();
    return () => {
      window.clearTimeout(timer);
      setDisplay(text);
    };
  }, [isHovered, text, reducedMotion]);

  return <>{display}</>;
}

function ProjectThreeCanvas({
  accent,
  reducedMotion,
}: {
  accent: 'red' | 'blue';
  reducedMotion: boolean;
}) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 200;

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0, 8.5);

    const primaryHex = accent === 'red' ? 0xdc2626 : 0x2563eb;
    const secondaryHex = accent === 'red' ? 0x2563eb : 0xdc2626;

    const group = new THREE.Group();
    scene.add(group);

    const globeGeom = new THREE.IcosahedronGeometry(2.1, 1);
    const globeMat = new THREE.MeshBasicMaterial({
      color: primaryHex,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const globeMesh = new THREE.Mesh(globeGeom, globeMat);
    group.add(globeMesh);

    const ringGeom = new THREE.TorusGeometry(2.75, 0.025, 12, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: secondaryHex,
      transparent: true,
      opacity: 0.5,
    });
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 6;
    group.add(ringMesh);

    const count = 72;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2 * 3.1;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const r = 2.4 + (i % 4) * 0.45;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.65;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const ptsGeom = new THREE.BufferGeometry();
    ptsGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: primaryHex,
      size: 0.11,
      transparent: true,
      opacity: 0.75,
    });
    const points = new THREE.Points(ptsGeom, ptsMat);
    group.add(points);

    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.6;
    };
    container.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let disposed = false;
    let rafId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      if (disposed) return;
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        globeMesh.rotation.y = t * 0.25;
        globeMesh.rotation.x = Math.sin(t * 0.35) * 0.15;
        ringMesh.rotation.z = t * 0.18;
        points.rotation.y = -t * 0.16;

        group.rotation.y += (targetX - group.rotation.y) * 0.08;
        group.rotation.x += (targetY - group.rotation.x) * 0.08;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      globeGeom.dispose();
      globeMat.dispose();
      ringGeom.dispose();
      ringMat.dispose();
      ptsGeom.dispose();
      ptsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [accent, reducedMotion]);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}

const ORBIT_TIER_OFFSETS = [
  -1.0, 1.0, -0.78, 0.78, -0.92, 0.92, -0.68, 0.68, -0.85, 0.85, -0.72, 0.72,
];

export function LiveProjectsShowcase({
  onNavigate,
  onOpenSandbox,
}: LiveProjectsShowcaseProps) {
  const [selectedProject, setSelectedProject] = useState<LiveProject | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isAutoScrollPaused, setIsAutoScrollPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredFacetIdx, setHoveredFacetIdx] = useState<number | null>(null);

  // Build 12 orbital slots (2 passes of LIVE_PROJECTS) for a full 360° 3D cloud around the center text
  const orbitalItems = useMemo(
    () =>
      Array.from({ length: 2 }, (_, passIdx) =>
        LIVE_PROJECTS.map((project, projIdx) => ({
          project,
          projIdx,
          slotKey: `${project.id}-orbit-${passIdx}`,
        }))
      ).flat(),
    []
  );

  const modalBackdropRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);
  const originRectRef = useRef<DOMRect | null>(null);
  const centerHeadingRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const orbitAngleRef = useRef(0.35);
  const orbitTargetOffsetRef = useRef(0);
  const dragTargetDeltaRef = useRef(0);
  const orbitDirectionRef = useRef<1 | -1>(1);
  const orbitSpeedRef = useRef(0.34);
  const orbitMomentumRef = useRef(0);
  const smoothedDtRef = useRef(1 / 60);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const dragStartXRef = useRef(0);
  const lastDragXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragLockRef = useRef<'none' | 'pending' | 'horizontal' | 'vertical'>('none');
  const lastDragTimeRef = useRef(0);
  const dragVelocityRef = useRef(0);
  const parallaxRef = useRef({ targetX: 0, targetY: 0, currentX: 0, currentY: 0 });
  const hoveredIdxRef = useRef<number | null>(null);
  const hoverBoostsRef = useRef<number[]>([]);
  const frontHalfRef = useRef<boolean[]>([]);
  const stageSizeRef = useRef({ width: 1280, height: 680 });
  const isAutoScrollPausedRef = useRef(false);
  const selectedProjectRef = useRef<LiveProject | null>(null);
  const lastCardStateRef = useRef<
    Array<{ zIndex: number; pointerEvents: string }>
  >([]);
  const manualPauseTimeoutRef = useRef<number | null>(null);

  const openProjectLightbox = useCallback((project: LiveProject, sourceEl?: HTMLElement | null) => {
    originRectRef.current = sourceEl ? sourceEl.getBoundingClientRect() : null;
    setSelectedProject(project);
  }, []);

  useEffect(() => {
    hoveredIdxRef.current = hoveredFacetIdx;
  }, [hoveredFacetIdx]);

  useEffect(() => {
    isAutoScrollPausedRef.current = isAutoScrollPaused;
  }, [isAutoScrollPaused]);

  useEffect(() => {
    selectedProjectRef.current = selectedProject;
  }, [selectedProject]);

  const scrollProjects = useCallback((direction: 'left' | 'right') => {
    const step = ((direction === 'left' ? -1 : 1) * (Math.PI * 2)) / orbitalItems.length;
    orbitDirectionRef.current = direction === 'left' ? -1 : 1;
    orbitTargetOffsetRef.current += step;

    setIsAutoScrollPaused(true);
    if (manualPauseTimeoutRef.current !== null) {
      window.clearTimeout(manualPauseTimeoutRef.current);
    }
    manualPauseTimeoutRef.current = window.setTimeout(() => {
      setIsAutoScrollPaused(false);
    }, 1100);
  }, [orbitalItems.length]);

  useEffect(() => {
    return () => {
      if (manualPauseTimeoutRef.current !== null) {
        window.clearTimeout(manualPauseTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Multi-directional word arrival animation for centered heading + subtext
  useEffect(() => {
    const container = centerHeadingRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 84%',
          once: true,
        },
        defaults: {
          duration: 0.75,
          ease: 'power3.out',
        },
      });

      tl.fromTo(
        '[data-hero-projects]',
        { x: -60, opacity: 0, filter: 'blur(6px)' },
        { x: 0, opacity: 1, filter: 'blur(0px)', clearProps: 'filter,transform' },
        0
      )
        .fromTo(
          '[data-hero-engineered]',
          { x: 35, y: -35, opacity: 0 },
          { x: 0, y: 0, opacity: 1, clearProps: 'transform' },
          0.08
        )
        .fromTo(
          '[data-hero-amp]',
          { scale: 0.4, rotation: -18, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, clearProps: 'transform' },
          0.16
        )
        .fromTo(
          '[data-hero-live]',
          { x: -35, y: 35, opacity: 0 },
          { x: 0, y: 0, opacity: 1, clearProps: 'transform' },
          0.24
        )
        .fromTo(
          '[data-hero-on-the]',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, clearProps: 'transform' },
          0.32
        )
        .fromTo(
          '[data-hero-web]',
          { x: 60, opacity: 0 },
          { x: 0, opacity: 1, clearProps: 'transform' },
          0.4
        )
        .fromTo(
          '[data-hero-subtext]',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform' },
          '>+0.45'
        );
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Continuous 3D orbital cloud around centered headline with smooth depth-of-field & z-layering
  useEffect(() => {
    const count = orbitalItems.length;
    const stageEl = stageRef.current;

    const updateStageSize = () => {
      if (!stageEl) return;
      stageSizeRef.current = {
        width: stageEl.clientWidth || window.innerWidth,
        height: stageEl.clientHeight || 680,
      };
    };
    updateStageSize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && stageEl) {
      ro = new ResizeObserver(updateStageSize);
      ro.observe(stageEl);
    } else {
      window.addEventListener('resize', updateStageSize, { passive: true });
    }

    const layoutCards = (dt = 0.016) => {
      const stageW = stageSizeRef.current.width;
      const stageH = stageSizeRef.current.height;
      const isMobile = stageW < 640;
      const rx = isMobile ? stageW * 0.43 : Math.min(stageW * 0.45, 620);
      const ry = isMobile ? stageH * 0.36 : stageH * 0.37;
      const safeRx = isMobile ? Math.min(stageW * 0.42, 230) : 390;
      const safeRy = isMobile ? 145 : 175;
      const px = parallaxRef.current.currentX;
      const py = parallaxRef.current.currentY;
      const hoverEase = 1 - Math.exp(-11 * dt);

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const theta = (i / count) * Math.PI * 2 + orbitAngleRef.current;
        const zNorm = Math.cos(theta); // -1 (far back) .. +1 (front)
        const depth01 = (zNorm + 1) * 0.5; // 0 .. 1

        const tier = ORBIT_TIER_OFFSETS[i % ORBIT_TIER_OFFSETS.length];
        const x = Math.sin(theta) * rx + px * (10 + depth01 * 18);
        let y =
          tier * ry +
          Math.sin(theta * 2 + i * 1.15) * (isMobile ? 10 : 16) +
          py * (6 + depth01 * 12);

        // Smooth C1-continuous elliptical safe-zone push around the center heading (blended cleanly with smoothstep)
        const normX = x / safeRx;
        const normY = y / safeRy;
        const radialSq = normX * normX + normY * normY;
        if (radialSq < 1.45) {
          const minY = safeRy * Math.sqrt(Math.max(0, 1 - normX * normX));
          const signY = y >= 0 ? 1 : -1;
          const absY = Math.abs(y);
          const softness = 32;
          const diff = absY - minY;
          const smoothMaxY = 0.5 * (absY + minY + Math.sqrt(diff * diff + softness * softness));
          const t = Math.max(0, Math.min(1, (1.45 - radialSq) / 0.55));
          const blend = t * t * (3 - 2 * t);
          y = y * (1 - blend) + signY * smoothMaxY * blend;
        }

        const baseScale = (isMobile ? 0.56 : 0.58) + depth01 * 0.48;
        const isFrontHalf = zNorm >= 0 && baseScale >= 0.82;
        frontHalfRef.current[i] = isFrontHalf;

        const isHovered = hoveredIdxRef.current === i;
        if (isHovered && !isFrontHalf) {
          hoveredIdxRef.current = null;
          setHoveredFacetIdx((prev) => (prev === i ? null : prev));
        }
        const allowHover = isFrontHalf && isHovered;
        const prevBoost = hoverBoostsRef.current[i] ?? 0;
        const targetBoost = allowHover ? 1 : 0;
        const hoverBoost = reducedMotion
          ? targetBoost
          : prevBoost + (targetBoost - prevBoost) * hoverEase;
        hoverBoostsRef.current[i] = hoverBoost;

        const scale = baseScale * (1 + hoverBoost * 0.14);

        const baseOpacity = 0.34 + depth01 * 0.66;
        const opacity = baseOpacity + (1 - baseOpacity) * hoverBoost;

        // Strict depth-sorted layering: back half (0..49) behind center heading (50), front half (51..100) in front, hovered card on top (110)
        const zIndex =
          allowHover || hoverBoost > 0.05
            ? 110
            : isFrontHalf
              ? Math.max(51, Math.round(depth01 * 100))
              : Math.min(49, Math.round(depth01 * 100));

        const nextPointerEvents = isFrontHalf ? 'auto' : 'none';

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);

        const prev = lastCardStateRef.current[i];
        if (!prev || prev.zIndex !== zIndex) {
          el.style.zIndex = String(zIndex);
        }
        if (!prev || prev.pointerEvents !== nextPointerEvents) {
          el.style.pointerEvents = nextPointerEvents;
          el.tabIndex = isFrontHalf ? 0 : -1;
        }
        lastCardStateRef.current[i] = {
          zIndex,
          pointerEvents: nextPointerEvents,
        };
      }
    };

    if (reducedMotion) {
      layoutCards();
      return () => {
        ro?.disconnect();
        window.removeEventListener('resize', updateStageSize);
      };
    }

    let rafId = 0;
    let lastTime = 0;
    let isStageVisible = true;

    const onWheelNative = (e: WheelEvent) => {
      const horizontalDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (Math.abs(horizontalDelta) < 1.5) return;
      e.preventDefault();
      orbitTargetOffsetRef.current -= horizontalDelta * 0.0024;
    };

    stageEl?.addEventListener('wheel', onWheelNative, { passive: false });

    const tick = (now: number) => {
      if (!isStageVisible) {
        rafId = 0;
        return;
      }
      if (lastTime === 0) lastTime = now;
      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Damped frame delta eliminates micro-jitter from vsync variance
      smoothedDtRef.current += (rawDt - smoothedDtRef.current) * 0.22;
      const dt = smoothedDtRef.current;

      const shouldPause =
        isAutoScrollPausedRef.current ||
        isDraggingRef.current ||
        selectedProjectRef.current !== null;
      const targetSpeed = shouldPause ? 0 : 0.28 * orbitDirectionRef.current;
      orbitSpeedRef.current += (targetSpeed - orbitSpeedRef.current) * (1 - Math.exp(-4.0 * dt));

      if (!isDraggingRef.current && selectedProjectRef.current === null) {
        orbitAngleRef.current += orbitSpeedRef.current * dt;
      }

      if (Math.abs(dragTargetDeltaRef.current) > 0.0001) {
        const dragStep = dragTargetDeltaRef.current * (1 - Math.exp(-28 * dt));
        orbitAngleRef.current += dragStep;
        dragTargetDeltaRef.current -= dragStep;
      }

      if (Math.abs(orbitMomentumRef.current) > 0.001) {
        orbitAngleRef.current += orbitMomentumRef.current * dt;
        orbitMomentumRef.current *= Math.exp(-3.2 * dt);
      } else {
        orbitMomentumRef.current = 0;
      }

      if (Math.abs(orbitTargetOffsetRef.current) > 0.0003) {
        const stepDelta = orbitTargetOffsetRef.current * (1 - Math.exp(-7.0 * dt));
        orbitAngleRef.current += stepDelta;
        orbitTargetOffsetRef.current -= stepDelta;
      }

      const parallaxEase = 1 - Math.exp(-6.5 * dt);
      parallaxRef.current.currentX +=
        (parallaxRef.current.targetX - parallaxRef.current.currentX) * parallaxEase;
      parallaxRef.current.currentY +=
        (parallaxRef.current.targetY - parallaxRef.current.currentY) * parallaxEase;

      layoutCards(dt);
      rafId = requestAnimationFrame(tick);
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && stageEl) {
      io = new IntersectionObserver(
        ([entry]) => {
          isStageVisible = entry.isIntersecting;
          if (isStageVisible && !rafId) {
            lastTime = 0;
            rafId = requestAnimationFrame(tick);
          }
        },
        { threshold: 0.01 }
      );
      io.observe(stageEl);
    }

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      stageEl?.removeEventListener('wheel', onWheelNative);
      ro?.disconnect();
      window.removeEventListener('resize', updateStageSize);
    };
  }, [orbitalItems.length, reducedMotion]);

  // GSAP FLIP-style Zoom-In Animation when selectedProject mounts (00:05-00:06 in reference)
  useEffect(() => {
    if (!selectedProject || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (modalBackdropRef.current) {
        gsap.fromTo(
          modalBackdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.32, ease: 'power2.out' }
        );
      }
      if (modalCardRef.current) {
        const originRect = originRectRef.current;
        const targetRect = modalCardRef.current.getBoundingClientRect();

        if (originRect && targetRect.width > 0 && targetRect.height > 0) {
          const dx =
            originRect.left +
            originRect.width / 2 -
            (targetRect.left + targetRect.width / 2);
          const dy =
            originRect.top +
            originRect.height / 2 -
            (targetRect.top + targetRect.height / 2);
          const fromScale = Math.max(0.32, Math.min(0.85, originRect.width / targetRect.width));

          gsap.fromTo(
            modalCardRef.current,
            { x: dx, y: dy, scale: fromScale, opacity: 0.72 },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.48,
              ease: 'power3.out',
              clearProps: 'transform',
            }
          );
        } else {
          gsap.fromTo(
            modalCardRef.current,
            { opacity: 0, scale: 0.86, y: 24 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.42,
              ease: 'power3.out',
            }
          );
        }

        const items = modalCardRef.current.querySelectorAll('[data-modal-stagger]');
        gsap.fromTo(
          items,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32, stagger: 0.04, delay: 0.14, ease: 'power2.out' }
        );
      }
    });

    return () => ctx.revert();
  }, [selectedProject, reducedMotion]);

  // GSAP FLIP-style Zoom-Out Animation before unmounting
  const handleCloseModal = useCallback(() => {
    if (!selectedProject || isClosing) return;

    if (reducedMotion || !modalCardRef.current) {
      originRectRef.current = null;
      setSelectedProject(null);
      return;
    }

    setIsClosing(true);
    const tl = gsap.timeline({
      onComplete: () => {
        originRectRef.current = null;
        setIsClosing(false);
        setSelectedProject(null);
      },
    });

    const originRect = originRectRef.current;
    const targetRect = modalCardRef.current.getBoundingClientRect();

    if (originRect && targetRect.width > 0) {
      const dx =
        originRect.left +
        originRect.width / 2 -
        (targetRect.left + targetRect.width / 2);
      const dy =
        originRect.top +
        originRect.height / 2 -
        (targetRect.top + targetRect.height / 2);
      const toScale = Math.max(0.32, Math.min(0.85, originRect.width / targetRect.width));

      tl.to(modalCardRef.current, {
        x: dx,
        y: dy,
        scale: toScale,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.inOut',
      });
    } else {
      tl.to(modalCardRef.current, {
        opacity: 0,
        scale: 0.88,
        y: 14,
        duration: 0.24,
        ease: 'power2.in',
      });
    }

    if (modalBackdropRef.current) {
      tl.to(modalBackdropRef.current, { opacity: 0, duration: 0.24, ease: 'power2.in' }, '<');
    }
  }, [selectedProject, isClosing, reducedMotion]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, handleCloseModal]);

  return (
    <div className="bg-[#FAFAFC] rounded-2xl p-1 sm:p-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2 relative z-40">
        <StaggerReveal stagger={0.08}>
          <div
            data-reveal
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-mono font-semibold tracking-wider uppercase shadow-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#DC2626] to-[#2563EB]" />
            <span>Live Client Portals &amp; Deployed Applications</span>
          </div>
        </StaggerReveal>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollProjects('left')}
              aria-label="Scroll projects left"
              className="w-9 h-9 rounded-full bg-white border border-[#e2e8f0] text-[#0f172a] hover:border-[#2563EB] hover:text-[#2563EB] shadow-2xs flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollProjects('right')}
              aria-label="Scroll projects right"
              className="w-9 h-9 rounded-full bg-white border border-[#e2e8f0] text-[#0f172a] hover:border-[#2563EB] hover:text-[#2563EB] shadow-2xs flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <span>View All Work &amp; Sandboxes</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Light-Theme Full-Width (100vw) 3D Orbital Depth-of-Field Cloud */}
      <div
        ref={stageRef}
        className={`relative w-screen left-1/2 -translate-x-1/2 overflow-x-clip overflow-y-visible bg-[#FAFAFC] touch-pan-y select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button, a')) return;
          didDragRef.current = false;
          dragStartXRef.current = e.clientX;
          dragStartYRef.current = e.clientY;
          lastDragXRef.current = e.clientX;
          lastDragTimeRef.current = performance.now();
          dragVelocityRef.current = 0;
          orbitMomentumRef.current = 0;
          if (e.pointerType === 'mouse') {
            dragLockRef.current = 'horizontal';
            isDraggingRef.current = true;
            setIsDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
          } else {
            dragLockRef.current = 'pending';
          }
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== 'touch') {
            const rect = e.currentTarget.getBoundingClientRect();
            if (rect.width && rect.height) {
              parallaxRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
              parallaxRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            }
          }

          if (dragLockRef.current === 'none' || dragLockRef.current === 'vertical') return;

          const totalDx = e.clientX - dragStartXRef.current;
          const totalDy = e.clientY - dragStartYRef.current;

          if (dragLockRef.current === 'pending') {
            if (Math.abs(totalDy) > 8 && Math.abs(totalDy) > Math.abs(totalDx)) {
              dragLockRef.current = 'vertical';
              return;
            }
            if (Math.abs(totalDx) > 8 && Math.abs(totalDx) >= Math.abs(totalDy)) {
              dragLockRef.current = 'horizontal';
              isDraggingRef.current = true;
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

          if (!isDraggingRef.current) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const now = performance.now();
          const dt = Math.max(now - lastDragTimeRef.current, 1);
          const stepDx = e.clientX - lastDragXRef.current;
          if (Math.abs(totalDx) > 6) {
            didDragRef.current = true;
          }

          const rx = rect.width < 640 ? rect.width * 0.36 : Math.min(rect.width * 0.4, 540);
          const angleStep = (stepDx / Math.max(rx, 200)) * 1.35;
          dragTargetDeltaRef.current += angleStep;
          const instVel = (angleStep / Math.max(dt, 4)) * 1000;
          dragVelocityRef.current = dragVelocityRef.current * 0.65 + instVel * 0.35;
          lastDragXRef.current = e.clientX;
          lastDragTimeRef.current = now;
        }}
        onPointerUp={() => {
          const wasHorizontal = dragLockRef.current === 'horizontal';
          dragLockRef.current = 'none';
          if (!wasHorizontal && !isDraggingRef.current) return;
          isDraggingRef.current = false;
          setIsDragging(false);
          orbitMomentumRef.current = Math.max(-2.6, Math.min(2.6, dragVelocityRef.current * 0.65));
        }}
        onPointerCancel={() => {
          dragLockRef.current = 'none';
          isDraggingRef.current = false;
          setIsDragging(false);
        }}
        onMouseLeave={() => {
          setIsAutoScrollPaused(false);
          setHoveredFacetIdx(null);
          parallaxRef.current.targetX = 0;
          parallaxRef.current.targetY = 0;
        }}
        onFocusCapture={() => setIsAutoScrollPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsAutoScrollPaused(false);
          }
        }}
      >
        {/* Subtle ambient center glow */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(37,99,235,0.05),rgba(220,38,38,0.03)_45%,transparent_75%)]"
          aria-hidden="true"
        />

        <div className="relative h-[600px] sm:h-[680px] lg:h-[740px] w-full">
          {/* Centered Hero Typography (unobstructed safe zone at z-50: above rear cards 0..49, below front cards 51..100) */}
          <div className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-center px-6 text-center">
            <div
              ref={centerHeadingRef}
              className="flex flex-col items-center overflow-visible"
            >
              <h3 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.4rem] text-[#0f172a] tracking-[-0.025em] leading-[1.18] max-w-2xl overflow-visible [text-wrap:balance]">
                <span className="block sm:inline">
                  <span data-hero-projects className="inline-block will-change-transform">
                    Projects
                  </span>{' '}
                  <span data-hero-engineered className="inline-block will-change-transform">
                    Engineered
                  </span>
                </span>{' '}
                <span className="block">
                  <span
                    data-hero-amp
                    className="inline-block font-serif italic font-bold text-[#DC2626] pr-0.5 will-change-transform"
                  >
                    &amp;
                  </span>{' '}
                  <span
                    data-hero-live
                    className="inline-block bg-gradient-to-r from-[#DC2626] via-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent live-gradient-shimmer pb-0.5 will-change-transform"
                  >
                    Live
                  </span>{' '}
                  <span
                    data-hero-on-the
                    className="inline-block bg-gradient-to-r from-[#DC2626] via-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent live-gradient-shimmer pb-0.5 will-change-transform"
                  >
                    on the
                  </span>{' '}
                  <span
                    data-hero-web
                    className="inline-block bg-gradient-to-r from-[#DC2626] via-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent live-gradient-shimmer pb-0.5 will-change-transform"
                  >
                    Web
                  </span>
                </span>
              </h3>
              <p
                data-hero-subtext
                className="text-xs sm:text-sm font-medium text-slate-600 mt-3.5 max-w-lg leading-relaxed [text-wrap:balance]"
              >
                Auto-scrolling live client portals — click any card to inspect in 3D or visit live.
              </p>
            </div>
          </div>

          {orbitalItems.map(({ project, slotKey }, idx) => {
            const isFacetHovered = hoveredFacetIdx === idx;

            return (
              <div
                key={slotKey}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={(e) => {
                  if (!frontHalfRef.current[idx]) return;
                  if (didDragRef.current) {
                    didDragRef.current = false;
                    return;
                  }
                  openProjectLightbox(project, e.currentTarget);
                }}
                onMouseEnter={() => {
                  if (!frontHalfRef.current[idx]) return;
                  hoveredIdxRef.current = idx;
                  setIsAutoScrollPaused(true);
                  setHoveredFacetIdx(idx);
                }}
                onMouseLeave={() => {
                  if (hoveredIdxRef.current === idx) {
                    hoveredIdxRef.current = null;
                  }
                  setIsAutoScrollPaused(false);
                  setHoveredFacetIdx((prev) => (prev === idx ? null : prev));
                }}
                onKeyDown={(e) => {
                  if (!frontHalfRef.current[idx]) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`${project.name} — inspect project details`}
                style={{
                  left: '50%',
                  top: '50%',
                  willChange: 'transform, opacity',
                  backfaceVisibility: 'hidden',
                  contain: 'layout style paint',
                }}
                className={`group absolute w-[285px] sm:w-[320px] h-[190px] sm:h-[210px] rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-900 flex flex-col justify-end transition-[border-color,box-shadow] duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isFacetHovered
                    ? 'shadow-[0_24px_50px_-12px_rgba(37,99,235,0.24),0_12px_28px_-8px_rgba(220,38,38,0.18)]'
                    : 'shadow-[0_18px_40px_-14px_rgba(15,23,42,0.18),0_4px_10px_-2px_rgba(15,23,42,0.06)]'
                }`}
              >
                {/* Full-bleed Project Image */}
                {project.image && (
                  <img
                    src={project.image}
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    decoding="async"
                    className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center scale-[1.12] group-hover:scale-[1.18] transition-transform duration-500"
                  />
                )}

                {/* Soft red-to-blue gradient accent only on hover (front-facing cards) */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] z-20 bg-gradient-to-r from-[#DC2626] via-[#7C3AED] to-[#2563EB] transition-opacity duration-300 ${
                    isFacetHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />

                {/* Subtle hover sheen */}
                <div
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent z-20"
                  aria-hidden="true"
                />

                {/* Top-Left Frosted Category Pill */}
                <span className="absolute top-3 left-3 z-10 inline-flex items-center bg-white/92 text-[10px] font-medium text-slate-800 border border-white/70 rounded-full px-2.5 py-0.5 shadow-2xs">
                  {project.category}
                </span>

                {/* Bottom Dark/Transparent Gradient Scrim */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent z-[5]"
                  aria-hidden="true"
                />

                {/* Slim Floating Glass Bottom Bar */}
                <div className="relative z-10 px-3.5 py-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="font-display font-semibold text-sm tracking-tight text-white leading-tight truncate">
                      <ScrambleTitle
                        text={project.name}
                        isHovered={isFacetHovered}
                        reducedMotion={reducedMotion}
                      />
                    </h4>
                    <div className="text-[10px] font-mono text-white/75 leading-tight truncate mt-0.5">
                      {project.domain}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openProjectLightbox(project, e.currentTarget.closest('[role="button"]') as HTMLElement | null);
                      }}
                      aria-label={`Inspect ${project.name} in 3D`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/55 hover:bg-slate-900/75 text-white border border-white/30 text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      <span>3D</span>
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Visit ${project.name}`}
                      className="group/visit inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-[#DC2626] to-[#2563EB] hover:opacity-95 text-white text-[11px] font-semibold shadow-[0_4px_12px_-2px_rgba(37,99,235,0.4)] transition-all"
                    >
                      <span>Visit</span>
                      <ArrowUpRight
                        className="w-3 h-3 transition-transform duration-200 group-hover/visit:translate-x-0.5 group-hover/visit:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ramp-Style Light Frosted Zoom Lightbox + Three.js 3D Preview */}
      {selectedProject && (
        <div
          ref={modalBackdropRef}
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#FAFAFC]/82 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
        >
          <div
            ref={modalCardRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl flex flex-col gap-3"
          >
            {/* Top-left caption + close button (matching 00:06 in reference video) */}
            <div data-modal-stagger className="flex items-center justify-between gap-4 px-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-sm sm:text-base font-display font-semibold text-slate-900 truncate">
                  {selectedProject.name}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-mono font-semibold text-slate-600 uppercase tracking-wider shrink-0">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      selectedProject.accent === 'red' ? 'bg-[#DC2626]' : 'bg-[#2563EB]'
                    }`}
                  />
                  {selectedProject.category}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close project preview"
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-slate-200/90 text-slate-700 hover:text-slate-950 flex items-center justify-center shadow-xs transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Zoomed Rounded Card Surface */}
            <div className="relative w-full overflow-hidden rounded-[24px] bg-white border border-slate-200/90 shadow-[0_32px_90px_-20px_rgba(15,23,42,0.22)]">
              {/* Visual Header: Project Image + Subtle Three.js 3D Overlay */}
              <div
                className={`relative h-64 sm:h-80 overflow-hidden ${
                  selectedProject.accent === 'red'
                    ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-red-950/80'
                    : 'bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950/80'
                }`}
              >
                {selectedProject.image && (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-90"
                  />
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-slate-950/20"
                  aria-hidden="true"
                />
                <div className="pointer-events-none absolute inset-0 opacity-45 mix-blend-screen">
                  <ProjectThreeCanvas
                    accent={selectedProject.accent}
                    reducedMotion={reducedMotion}
                  />
                </div>

                <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between pointer-events-none">
                  <div
                    data-modal-stagger
                    className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-white/90 backdrop-blur-md border border-white/60 text-slate-800 shadow-xs"
                  >
                    <span>
                      SYS_{selectedProject.index} // LIVE
                    </span>
                  </div>

                  <div data-modal-stagger>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-white/60 text-xs font-mono text-slate-800 shadow-xs">
                      <Globe
                        className={`w-3.5 h-3.5 ${
                          selectedProject.accent === 'red' ? 'text-[#DC2626]' : 'text-[#2563EB]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{selectedProject.domain}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Body & Actions */}
              <div className="p-5 sm:p-7 space-y-5 bg-white">
                <div data-modal-stagger>
                  <h4
                    id="project-modal-title"
                    className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight"
                  >
                    {selectedProject.name}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-2">
                    {selectedProject.description}
                  </p>
                </div>

                <div
                  data-modal-stagger
                  className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#DC2626] to-[#2563EB] hover:opacity-95 text-white text-xs font-semibold shadow-md transition-opacity whitespace-nowrap"
                    >
                      <span>Open Live Website</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    {selectedProject.protoKey && (
                      <button
                        type="button"
                        onClick={() => {
                          const key = selectedProject.protoKey!;
                          handleCloseModal();
                          onOpenSandbox(key);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-800 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#5D297D]" aria-hidden="true" />
                        <span>Launch Sandbox</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2.5 rounded-full bg-transparent hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
