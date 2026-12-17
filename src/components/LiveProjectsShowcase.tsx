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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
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
  const orbitDirectionRef = useRef<1 | -1>(1);
  const orbitSpeedRef = useRef(0.34);
  const orbitMomentumRef = useRef(0);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const dragStartXRef = useRef(0);
  const lastDragXRef = useRef(0);
  const lastDragTimeRef = useRef(0);
  const dragVelocityRef = useRef(0);
  const parallaxRef = useRef({ targetX: 0, targetY: 0, currentX: 0, currentY: 0 });
  const hoveredIdxRef = useRef<number | null>(null);
  const hoverBoostsRef = useRef<number[]>([]);
  const frontHalfRef = useRef<boolean[]>([]);
  const manualPauseTimeoutRef = useRef<number | null>(null);

  const openProjectLightbox = useCallback((project: LiveProject, sourceEl?: HTMLElement | null) => {
    originRectRef.current = sourceEl ? sourceEl.getBoundingClientRect() : null;
    setSelectedProject(project);
  }, []);

  useEffect(() => {
    hoveredIdxRef.current = hoveredFacetIdx;
  }, [hoveredFacetIdx]);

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

  // Continuous 3D orbital cloud around centered headline with depth-of-field blur & z-layering
  useEffect(() => {
    const count = orbitalItems.length;

    const layoutCards = (dt = 0.016) => {
      const stage = stageRef.current;
      const stageW = stage ? stage.clientWidth : window.innerWidth;
      const stageH = stage ? stage.clientHeight : 680;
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

        // Keep a clear elliptical safe zone around the center heading
        const normX = x / safeRx;
        const normY = y / safeRy;
        const radialSq = normX * normX + normY * normY;
        if (radialSq < 1) {
          const minY = safeRy * Math.sqrt(Math.max(0, 1 - normX * normX));
          const signY = y >= 0 ? 1 : -1;
          y = signY * Math.max(Math.abs(y), minY);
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

        // Stronger 3D depth-of-field blur: crisp in foreground, softly blurred behind the centered text
        const blurPx = reducedMotion || isFrontHalf ? 0 : Math.max(0, (0.62 - depth01) / 0.62) * 6.5;
        const baseOpacity = 0.36 + depth01 * 0.64;
        const opacity = baseOpacity + (1 - baseOpacity) * hoverBoost;

        // Strict depth-sorted layering: back half (0..49) behind center heading (50), front half (51..100) in front, hovered card on top (110)
        const zIndex =
          allowHover || hoverBoost > 0.05
            ? 110
            : isFrontHalf
              ? Math.max(51, Math.round(depth01 * 100))
              : Math.min(49, Math.round(depth01 * 100));

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) scale(${scale.toFixed(4)})`;
        el.style.filter = blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = isFrontHalf ? 'auto' : 'none';
        el.tabIndex = isFrontHalf ? 0 : -1;
      }
    };

    if (reducedMotion) {
      layoutCards();
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const shouldPause = isAutoScrollPaused || isDraggingRef.current || selectedProject !== null;
      const targetSpeed = shouldPause ? 0 : 0.34 * orbitDirectionRef.current;
      orbitSpeedRef.current += (targetSpeed - orbitSpeedRef.current) * (1 - Math.exp(-5.5 * dt));

      if (!isDraggingRef.current && selectedProject === null) {
        orbitAngleRef.current += orbitSpeedRef.current * dt;
      }

      if (Math.abs(orbitMomentumRef.current) > 0.001) {
        orbitAngleRef.current += orbitMomentumRef.current * dt;
        orbitMomentumRef.current *= Math.exp(-4.5 * dt);
      } else {
        orbitMomentumRef.current = 0;
      }

      if (Math.abs(orbitTargetOffsetRef.current) > 0.0005) {
        const stepDelta = orbitTargetOffsetRef.current * (1 - Math.exp(-8 * dt));
        orbitAngleRef.current += stepDelta;
        orbitTargetOffsetRef.current -= stepDelta;
      }

      const parallaxEase = 1 - Math.exp(-6 * dt);
      parallaxRef.current.currentX +=
        (parallaxRef.current.targetX - parallaxRef.current.currentX) * parallaxEase;
      parallaxRef.current.currentY +=
        (parallaxRef.current.targetY - parallaxRef.current.currentY) * parallaxEase;

      layoutCards(dt);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [orbitalItems.length, reducedMotion, isAutoScrollPaused, selectedProject]);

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
          isDraggingRef.current = true;
          didDragRef.current = false;
          setIsDragging(true);
          dragStartXRef.current = e.clientX;
          lastDragXRef.current = e.clientX;
          lastDragTimeRef.current = performance.now();
          dragVelocityRef.current = 0;
          orbitMomentumRef.current = 0;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          if (rect.width && rect.height) {
            parallaxRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            parallaxRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          }

          if (!isDraggingRef.current) return;
          const now = performance.now();
          const dt = Math.max(now - lastDragTimeRef.current, 1);
          const stepDx = e.clientX - lastDragXRef.current;
          const totalDx = e.clientX - dragStartXRef.current;
          if (Math.abs(totalDx) > 6) {
            didDragRef.current = true;
          }

          const rx = rect.width < 640 ? rect.width * 0.36 : Math.min(rect.width * 0.4, 540);
          const angleStep = (stepDx / Math.max(rx, 200)) * 1.35;
          orbitAngleRef.current += angleStep;
          dragVelocityRef.current = (angleStep / dt) * 1000;
          lastDragXRef.current = e.clientX;
          lastDragTimeRef.current = now;
        }}
        onPointerUp={() => {
          if (!isDraggingRef.current) return;
          isDraggingRef.current = false;
          setIsDragging(false);
          orbitMomentumRef.current = Math.max(-2.6, Math.min(2.6, dragVelocityRef.current * 0.65));
        }}
        onPointerCancel={() => {
          isDraggingRef.current = false;
          setIsDragging(false);
        }}
        onWheel={(e) => {
          const horizontalDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
          if (Math.abs(horizontalDelta) < 2) return;
          e.preventDefault();
          orbitTargetOffsetRef.current -= horizontalDelta * 0.0022;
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

          {orbitalItems.map(({ project, projIdx, slotKey }, idx) => {
            const sysTag = `SYS_0${projIdx + 1} // LIVE`;
            const isFacetHovered = hoveredFacetIdx === idx;
            const isRed = projIdx % 2 === 0;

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
                  willChange: 'transform, opacity, filter',
                }}
                className={`group absolute w-[285px] sm:w-[320px] h-[196px] sm:h-[210px] rounded-[20px] overflow-hidden border bg-white/95 backdrop-blur-md ring-1 ring-inset ring-white flex flex-col justify-between transition-[border-color,box-shadow] duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${isFacetHovered
                  ? isRed
                    ? 'border-[#DC2626]/50 shadow-[0_28px_56px_-12px_rgba(220,38,38,0.24),0_10px_24px_-6px_rgba(37,99,235,0.12)]'
                    : 'border-[#2563EB]/50 shadow-[0_28px_56px_-12px_rgba(37,99,235,0.26),0_10px_24px_-6px_rgba(220,38,38,0.10)]'
                  : 'border-slate-200/85 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.14),0_4px_10px_-2px_rgba(15,23,42,0.05)]'
                  }`}
              >
                {/* Sleek top accent hairline */}
                <div
                  className={`h-[2.5px] w-full shrink-0 transition-opacity duration-300 ${isRed
                    ? 'bg-gradient-to-r from-[#DC2626] via-[#9333EA] to-[#2563EB]'
                    : 'bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#DC2626]'
                    } ${isFacetHovered ? 'opacity-100' : 'opacity-85'}`}
                />

                {/* Subtle hover sheen */}
                <div
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/45 to-transparent z-20"
                  aria-hidden="true"
                />

                <div className="relative flex-1 px-4 pt-3.5 pb-3 flex flex-col justify-between overflow-hidden">
                  {/* Ambient accent corner glow */}
                  <div
                    className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${isRed
                      ? 'bg-[radial-gradient(ellipse_85%_65%_at_90%_-10%,rgba(220,38,38,0.08),transparent_65%)]'
                      : 'bg-[radial-gradient(ellipse_85%_65%_at_90%_-10%,rgba(37,99,235,0.09),transparent_65%)]'
                      } ${isFacetHovered ? 'opacity-100' : 'opacity-70'}`}
                    aria-hidden="true"
                  />
                  {/* Soft masked micro-dot texture */}
                  <div
                    className="absolute inset-0 bg-[radial-gradient(rgba(15,23,42,0.045)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)] pointer-events-none"
                    aria-hidden="true"
                  />
                  {/* Full-bleed AI-generated aesthetic glassmorphism background */}
                  {project.image && (
                    <>
                      <img
                        src={project.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-right opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-transparent"
                        aria-hidden="true"
                      />
                    </>
                  )}

                  <div className="relative z-10 flex items-start justify-between gap-2.5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`w-2.5 h-[2px] rounded-full shrink-0 ${isRed ? 'bg-[#DC2626]' : 'bg-[#2563EB]'}`}
                          aria-hidden="true"
                        />
                        <span
                          className={`text-[10px] font-mono uppercase tracking-[0.14em] truncate font-semibold ${isRed ? 'text-[#DC2626]' : 'text-[#2563EB]'
                            }`}
                        >
                          {project.category}
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-[17px] leading-snug tracking-tight text-slate-900 truncate mt-1">
                        <ScrambleTitle
                          text={project.name}
                          isHovered={isFacetHovered}
                          reducedMotion={reducedMotion}
                        />
                      </h4>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/[0.035] border border-slate-200/90 text-[9.5px] font-mono font-semibold text-slate-700 uppercase tracking-[0.1em] shrink-0">
                      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                        {!reducedMotion && (
                          <span
                            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isRed ? 'bg-[#DC2626]' : 'bg-[#2563EB]'
                              }`}
                          />
                        )}
                        <span
                          className={`relative inline-flex rounded-full h-1.5 w-1.5 ${isRed ? 'bg-[#DC2626]' : 'bg-[#2563EB]'
                            }`}
                        />
                      </span>
                      {sysTag}
                    </span>
                  </div>

                  <p className="relative z-10 text-[12.5px] text-slate-500 leading-[1.55] line-clamp-2 mt-2.5">
                    {project.description}
                  </p>
                </div>

                <div className="relative z-10 bg-slate-50/80 backdrop-blur-sm px-4 py-2.5 border-t border-slate-200/70 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.03)] text-[11px] font-mono text-slate-700 min-w-0 truncate">
                    <Globe
                      className={`w-3 h-3 shrink-0 ${isRed ? 'text-[#DC2626]' : 'text-[#2563EB]'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{project.domain}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openProjectLightbox(project, e.currentTarget.closest('[role="button"]') as HTMLElement | null);
                      }}
                      aria-label={`Inspect ${project.name} in 3D`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.03)] text-[11px] font-semibold text-slate-600 hover:border-[#2563EB]/40 hover:bg-blue-50/70 hover:text-[#2563EB] group-hover:text-[#2563EB] transition-colors cursor-pointer"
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
                      className="group/visit inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-[#DC2626] to-[#2563EB] hover:opacity-95 text-white text-[11px] font-semibold shadow-[0_4px_12px_-2px_rgba(37,99,235,0.32)] hover:shadow-[0_6px_16px_-2px_rgba(37,99,235,0.42)] transition-all"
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
