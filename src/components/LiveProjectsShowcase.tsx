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

    const primaryHex = accent === 'red' ? 0xf43f5e : 0xa855f7;
    const secondaryHex = accent === 'red' ? 0xa855f7 : 0x38bdf8;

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

  const modalBackdropRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const manualPauseTimeoutRef = useRef<number | null>(null);

  const scrollProjects = useCallback((direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const halfWidth = container.scrollWidth / 2;
    if (direction === 'left' && container.scrollLeft <= 16 && halfWidth > 0) {
      container.scrollLeft += halfWidth;
    }

    setIsAutoScrollPaused(true);
    if (manualPauseTimeoutRef.current !== null) {
      window.clearTimeout(manualPauseTimeoutRef.current);
    }
    manualPauseTimeoutRef.current = window.setTimeout(() => {
      setIsAutoScrollPaused(false);
    }, 1400);

    container.scrollBy({
      left: direction === 'left' ? -376 : 376,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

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

  // Seamless infinite horizontal auto-scrolling (pauses on hover, focus, modal, or reduced motion)
  useEffect(() => {
    if (reducedMotion || isAutoScrollPaused || selectedProject !== null) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;
    const speedPxPerSec = 38;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const container = scrollContainerRef.current;
      if (container) {
        const halfWidth = container.scrollWidth / 2;
        if (halfWidth > container.clientWidth) {
          carry += speedPxPerSec * dt;
          if (carry >= 1) {
            const step = Math.floor(carry);
            carry -= step;
            container.scrollLeft += step;
            if (container.scrollLeft >= halfWidth) {
              container.scrollLeft -= halfWidth;
            }
          }
        }
      }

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
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-mono font-semibold tracking-wider uppercase shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#be185d] to-[#7e22ce]" />
            <span>Live Client Portals &amp; Deployed Applications</span>
          </div>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0f172a] tracking-tight mt-2.5">
            Projects Engineered{' '}
            <span className="bg-gradient-to-r from-[#be185d] to-[#7e22ce] bg-clip-text text-transparent">
              &amp; Live on the Web
            </span>
          </h3>
          <p className="text-xs sm:text-sm text-[#64748b] mt-1">
            Auto-scrolling live client portals — click any card to inspect in 3D or visit live.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollProjects('left')}
              aria-label="Scroll projects left"
              className="w-9 h-9 rounded-full bg-white border border-[#e2e8f0] text-[#0f172a] hover:border-[#7e22ce] hover:text-[#7e22ce] shadow-2xs flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollProjects('right')}
              aria-label="Scroll projects right"
              className="w-9 h-9 rounded-full bg-white border border-[#e2e8f0] text-[#0f172a] hover:border-[#7e22ce] hover:text-[#7e22ce] shadow-2xs flex items-center justify-center transition-colors cursor-pointer"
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

      {/* Light-Theme Seamless Auto-Scrolling Horizontal Track */}
      <div className="relative -mx-1">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white/90 to-transparent z-20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white/90 to-transparent z-20"
          aria-hidden="true"
        />

        <div
          ref={scrollContainerRef}
          onMouseEnter={() => setIsAutoScrollPaused(true)}
          onMouseLeave={() => setIsAutoScrollPaused(false)}
          onFocusCapture={() => setIsAutoScrollPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsAutoScrollPaused(false);
            }
          }}
          className="flex gap-4 overflow-x-auto py-4 px-1 no-scrollbar"
        >
          {[...LIVE_PROJECTS, ...LIVE_PROJECTS].map((project, idx) => (
            <div
              key={`${project.id}-${idx}`}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${project.name} — inspect project details`}
              className="group flex-none w-[360px] max-w-[86vw] h-[212px] rounded-[16px] overflow-hidden border border-[#e2e8f0] hover:border-[#7e22ce]/40 bg-[#ffffff] flex flex-col justify-between shadow-[0_4px_20px_-4px_rgba(15,23,42,0.08)] hover:shadow-[0_12px_28px_-8px_rgba(126,34,206,0.16)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7e22ce]"
            >
              <div className="h-[3px] w-full bg-gradient-to-r from-[#be185d] to-[#7e22ce] shrink-0" />

              <div className="relative flex-1 p-4 flex flex-col justify-between overflow-hidden">
                <div
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(190,24,93,0.04),transparent_65%)] pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-[radial-gradient(rgba(15,23,42,0.055)_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider truncate font-semibold text-[#9333ea]">
                      {project.category}
                    </div>
                    <h4 className="font-display font-bold text-base text-[#0f172a] truncate mt-0.5">
                      {project.name}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ecfdf5] border border-[#a7f3d0] text-[10px] font-mono font-semibold text-[#059669] uppercase tracking-wider shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                    LIVE
                  </span>
                </div>

                <p className="relative z-10 text-xs text-[#64748b] leading-relaxed line-clamp-2 mt-2">
                  {project.description}
                </p>
              </div>

              <div className="relative z-10 bg-[#f8fafc] px-4 py-2.5 border-t border-[#e2e8f0] flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#e2e8f0] text-[11px] font-mono text-[#0f172a] min-w-0 truncate">
                  <Globe className="w-3.5 h-3.5 shrink-0 text-[#be185d]" aria-hidden="true" />
                  <span className="truncate">{project.domain}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-[#64748b] group-hover:text-[#7e22ce] transition-colors">
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                    <span>3D</span>
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Visit ${project.name}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#be185d] to-[#7e22ce] hover:opacity-90 text-white text-[11px] font-semibold shadow-2xs transition-opacity"
                  >
                    <span>Visit</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ))}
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
            className="relative w-full max-w-xl rounded-3xl bg-slate-950 border border-white/15 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.85)] overflow-hidden text-slate-100"
          >
            {/* Three.js Interactive 3D Header Canvas */}
            <div
              className={`relative h-48 sm:h-52 overflow-hidden border-b border-white/10 ${
                selectedProject.accent === 'red'
                  ? 'bg-gradient-to-br from-rose-950/60 via-slate-950 to-purple-950/50'
                  : 'bg-gradient-to-br from-indigo-950/60 via-slate-950 to-purple-950/50'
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
                  className={`inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-xs font-mono font-semibold bg-slate-900/80 backdrop-blur-md border border-white/15 ${
                    selectedProject.accent === 'red' ? 'text-rose-300' : 'text-purple-300'
                  }`}
                >
                  <span>
                    {selectedProject.index} · {selectedProject.category}
                  </span>
                </div>

                <div data-modal-stagger>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md border border-white/15 text-xs font-mono text-slate-200">
                    <Globe
                      className={`w-3.5 h-3.5 ${
                        selectedProject.accent === 'red' ? 'text-rose-400' : 'text-purple-400'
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
                    className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-white text-xs font-semibold shadow-lg transition-colors whitespace-nowrap ${
                      selectedProject.accent === 'red'
                        ? 'bg-gradient-to-r from-[#BC1823] to-rose-600 hover:from-rose-600 hover:to-rose-500'
                        : 'bg-gradient-to-r from-[#5D297D] to-indigo-600 hover:from-purple-600 hover:to-indigo-500'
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
