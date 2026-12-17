'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe, Layers, Maximize2, X } from 'lucide-react';
import { LIVE_PROJECTS, LiveProject, PrototypeKey, RouteKey } from '../data/pugarchData';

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

export function LiveProjectsShowcase({
  onNavigate,
  onOpenSandbox,
}: LiveProjectsShowcaseProps) {
  const [selectedProject, setSelectedProject] = useState<LiveProject | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isAutoScrollPaused, setIsAutoScrollPaused] = useState(false);
  const [hoveredFacetIdx, setHoveredFacetIdx] = useState<number | null>(null);

  const modalBackdropRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const waveProgressRef = useRef(0);
  const waveTargetOffsetRef = useRef(0);
  const waveDirectionRef = useRef<1 | -1>(-1);
  const waveSpeedRef = useRef(0.045);
  const hoveredIdxRef = useRef<number | null>(null);
  const manualPauseTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    hoveredIdxRef.current = hoveredFacetIdx;
  }, [hoveredFacetIdx]);

  const scrollProjects = useCallback((direction: 'left' | 'right') => {
    const step = (direction === 'left' ? 1 : -1) / LIVE_PROJECTS.length;
    waveDirectionRef.current = direction === 'left' ? 1 : -1;
    waveTargetOffsetRef.current += step;

    setIsAutoScrollPaused(true);
    if (manualPauseTimeoutRef.current !== null) {
      window.clearTimeout(manualPauseTimeoutRef.current);
    }
    manualPauseTimeoutRef.current = window.setTimeout(() => {
      setIsAutoScrollPaused(false);
    }, 1100);
  }, []);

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

  // Continuous horizontal Figure-8 / S-curve wave motion with smooth hover pause
  useEffect(() => {
    const count = LIVE_PROJECTS.length;

    const layoutCards = () => {
      const stage = stageRef.current;
      const stageW = stage ? stage.clientWidth : window.innerWidth;
      const cardW = Math.min(340, stageW * 0.84);
      const minStep = cardW + 44;
      const trackSpan = Math.max(stageW + cardW + 88, count * minStep);
      const amplitude = stageW < 640 ? 38 : 55;
      const maxVisibleX = Math.max(0, stageW / 2 - cardW / 2 - 20);

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const rawT = (i / count + waveProgressRef.current) % 1;
        const t = rawT < 0 ? rawT + 1 : rawT;
        let x = (t - 0.5) * trackSpan;
        const theta = t * Math.PI * 2;
        const y = Math.sin(theta) * amplitude;
        const depthNorm = (Math.cos(theta) + 1) * 0.5;
        const baseScale = 0.92 + depthNorm * 0.1;
        const isHovered = hoveredIdxRef.current === i;
        if (isHovered && maxVisibleX > 0) {
          x = Math.max(-maxVisibleX, Math.min(maxVisibleX, x));
        }
        const scale = isHovered ? 1.04 : baseScale;
        const zIndex = isHovered ? 50 : Math.round(10 + depthNorm * 20);

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) scale(${scale.toFixed(4)})`;
        el.style.zIndex = String(zIndex);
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

      const shouldPause = isAutoScrollPaused || selectedProject !== null;
      const targetSpeed = shouldPause ? 0 : 0.045 * waveDirectionRef.current;
      waveSpeedRef.current += (targetSpeed - waveSpeedRef.current) * (1 - Math.exp(-6.5 * dt));

      waveProgressRef.current += waveSpeedRef.current * dt;

      if (Math.abs(waveTargetOffsetRef.current) > 0.0002) {
        const stepDelta = waveTargetOffsetRef.current * (1 - Math.exp(-9 * dt));
        waveProgressRef.current += stepDelta;
        waveTargetOffsetRef.current -= stepDelta;
      }

      layoutCards();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, isAutoScrollPaused, selectedProject]);

  // GSAP Open Animation when selectedProject mounts
  useEffect(() => {
    if (!selectedProject || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (modalBackdropRef.current) {
        gsap.fromTo(
          modalBackdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: 'power2.out' }
        );
      }
      if (modalCardRef.current) {
        gsap.fromTo(
          modalCardRef.current,
          { opacity: 0, scale: 0.9, y: 28, rotateX: 6 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            rotateX: 0,
            duration: 0.42,
            ease: 'power3.out',
          }
        );
        const items = modalCardRef.current.querySelectorAll('[data-modal-stagger]');
        gsap.fromTo(
          items,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, stagger: 0.05, delay: 0.12, ease: 'power2.out' }
        );
      }
    });

    return () => ctx.revert();
  }, [selectedProject, reducedMotion]);

  // GSAP Close Animation before unmounting
  const handleCloseModal = useCallback(() => {
    if (!selectedProject || isClosing) return;

    if (reducedMotion || !modalCardRef.current) {
      setSelectedProject(null);
      return;
    }

    setIsClosing(true);
    const tl = gsap.timeline({
      onComplete: () => {
        setIsClosing(false);
        setSelectedProject(null);
      },
    });

    tl.to(modalCardRef.current, {
      opacity: 0,
      scale: 0.92,
      y: 18,
      duration: 0.24,
      ease: 'power2.in',
    });

    if (modalBackdropRef.current) {
      tl.to(modalBackdropRef.current, { opacity: 0, duration: 0.2, ease: 'power2.in' }, '<');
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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-mono font-semibold tracking-wider uppercase shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#DC2626] to-[#2563EB]" />
            <span>Live Client Portals &amp; Deployed Applications</span>
          </div>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0f172a] tracking-tight mt-2.5">
            Projects Engineered{' '}
            <span className="bg-gradient-to-r from-[#DC2626] to-[#2563EB] bg-clip-text text-transparent">
              &amp; Live on the Web
            </span>
          </h3>
          <p className="text-xs sm:text-sm text-[#64748b] mt-1">
            Auto-scrolling live client portals — click any card to inspect in 3D or visit live.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto relative z-30">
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

      {/* Light-Theme Full-Width (100vw) Horizontal Figure-8 / S-Curve Wave Carousel */}
      <div
        ref={stageRef}
        className="relative w-screen left-1/2 -translate-x-1/2 overflow-x-clip py-6 sm:py-8 bg-[#FAFAFC]"
        onMouseLeave={() => {
          setIsAutoScrollPaused(false);
          setHoveredFacetIdx(null);
        }}
        onFocusCapture={() => setIsAutoScrollPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsAutoScrollPaused(false);
          }
        }}
      >
        {/* Glowing PugArch Red-to-Blue SVG S-Curve Guide Track */}
        <svg
          viewBox="0 0 1200 340"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pugarch-scurve-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#DC2626" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
            <filter id="pugarch-scurve-glow" x="-10%" y="-30%" width="120%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Soft glowing under-rail */}
          <path
            d="M -40 170 C 180 40, 420 40, 600 170 C 780 300, 1020 300, 1240 170"
            fill="none"
            stroke="url(#pugarch-scurve-grad)"
            strokeWidth="4"
            strokeOpacity="0.22"
            filter="url(#pugarch-scurve-glow)"
          />
          {/* Crisp primary S-curve telemetry rail */}
          <path
            d="M -40 170 C 180 40, 420 40, 600 170 C 780 300, 1020 300, 1240 170"
            fill="none"
            stroke="url(#pugarch-scurve-grad)"
            strokeWidth="1.75"
            strokeOpacity="0.45"
          />
          {/* Secondary dashed counter-loop forming the Figure-8 infinity rail */}
          <path
            d="M -40 170 C 180 300, 420 300, 600 170 C 780 40, 1020 40, 1240 170"
            fill="none"
            stroke="url(#pugarch-scurve-grad)"
            strokeWidth="1.25"
            strokeOpacity="0.2"
            strokeDasharray="6 8"
          />
        </svg>

        <div className="relative min-h-[440px] h-[440px] sm:h-[460px] w-full">
          {LIVE_PROJECTS.map((project, idx) => {
            const sysTag = `SYS_0${idx + 1} // LIVE`;
            const isFacetHovered = hoveredFacetIdx === idx;
            const isNeighborDimmed = hoveredFacetIdx !== null && !isFacetHovered;
            const isRed = idx % 2 === 0;

            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => setSelectedProject(project)}
                onMouseEnter={() => {
                  setIsAutoScrollPaused(true);
                  setHoveredFacetIdx(idx);
                }}
                onMouseLeave={() => {
                  setIsAutoScrollPaused(false);
                  setHoveredFacetIdx((prev) => (prev === idx ? null : prev));
                }}
                onKeyDown={(e) => {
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
                  opacity: isNeighborDimmed ? 0.75 : 1,
                  pointerEvents: 'auto',
                  willChange: 'transform, opacity',
                }}
                className={`group pointer-events-auto absolute w-[340px] max-w-[84vw] h-[222px] rounded-[20px] overflow-hidden border bg-white/95 backdrop-blur-md ring-1 ring-inset ring-white flex flex-col justify-between transition-[border-color,box-shadow,opacity] duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${isFacetHovered
                  ? isRed
                    ? 'border-[#DC2626]/45 shadow-[0_24px_48px_-12px_rgba(220,38,38,0.20),0_8px_20px_-6px_rgba(37,99,235,0.10)]'
                    : 'border-[#2563EB]/45 shadow-[0_24px_48px_-12px_rgba(37,99,235,0.24),0_8px_20px_-6px_rgba(220,38,38,0.08)]'
                  : 'border-slate-200/85 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.10),0_2px_6px_-1px_rgba(15,23,42,0.04)]'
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
                        setSelectedProject(project);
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

      {/* GSAP + Three.js Open/Close Project Inspector Modal */}
      {selectedProject && (
        <div
          ref={modalBackdropRef}
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 perspective-[1200px]"
        >
          <div
            ref={modalCardRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-950 border border-white/15 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.85)] text-slate-100"
          >
            {/* Three.js Interactive 3D Header Canvas */}
            <div
              className={`relative h-48 sm:h-52 overflow-hidden border-b border-white/10 ${selectedProject.accent === 'red'
                ? 'bg-gradient-to-br from-red-950/60 via-slate-950 to-blue-950/50'
                : 'bg-gradient-to-br from-blue-950/60 via-slate-950 to-red-950/40'
                }`}
            >
              <ProjectThreeCanvas
                accent={selectedProject.accent}
                reducedMotion={reducedMotion}
              />

              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-slate-200 hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="relative z-10 h-full p-6 flex flex-col justify-between pointer-events-none">
                <div
                  data-modal-stagger
                  className={`inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-xs font-mono font-semibold bg-slate-900/80 backdrop-blur-md border border-white/15 ${selectedProject.accent === 'red' ? 'text-red-300' : 'text-blue-300'
                    }`}
                >
                  <span>
                    {selectedProject.index} · {selectedProject.category}
                  </span>
                </div>

                <div data-modal-stagger>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md border border-white/15 text-xs font-mono text-slate-200">
                    <Globe
                      className={`w-3.5 h-3.5 ${selectedProject.accent === 'red' ? 'text-red-400' : 'text-blue-400'
                        }`}
                      aria-hidden="true"
                    />
                    <span>{selectedProject.domain}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5 bg-slate-950">
              <div data-modal-stagger>
                <h4
                  id="project-modal-title"
                  className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight"
                >
                  {selectedProject.name}
                </h4>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-2.5">
                  {selectedProject.description}
                </p>
              </div>

              <div
                data-modal-stagger
                className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-white text-xs font-semibold shadow-lg transition-colors whitespace-nowrap ${selectedProject.accent === 'red'
                      ? 'bg-gradient-to-r from-[#DC2626] to-red-600 hover:from-red-600 hover:to-red-500'
                      : 'bg-gradient-to-r from-[#2563EB] to-blue-600 hover:from-blue-600 hover:to-blue-500'
                      }`}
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
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Layers className="w-3.5 h-3.5 text-purple-300" aria-hidden="true" />
                      <span>Launch Sandbox</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2.5 rounded-xl bg-transparent hover:bg-white/10 border border-white/15 text-slate-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
