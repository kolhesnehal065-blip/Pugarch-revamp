import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';
import { ArrowUpRight, Globe, Layers, Maximize2, X } from 'lucide-react';
import { LIVE_PROJECTS, LiveProject, PrototypeKey, RouteKey } from '../data/pugarchData';
import { Circular3DCarousel, Circular3DCarouselItem } from './Circular3DCarousel';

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

    const primaryHex = accent === 'red' ? 0xbc1823 : 0x5d297d;
    const secondaryHex = accent === 'red' ? 0x5d297d : 0x3b82f6;

    const group = new THREE.Group();
    scene.add(group);

    const globeGeom = new THREE.IcosahedronGeometry(2.1, 1);
    const globeMat = new THREE.MeshBasicMaterial({
      color: primaryHex,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const globeMesh = new THREE.Mesh(globeGeom, globeMat);
    group.add(globeMesh);

    const ringGeom = new THREE.TorusGeometry(2.75, 0.025, 12, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: secondaryHex,
      transparent: true,
      opacity: 0.35,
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
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const modalBackdropRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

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

interface ProjectTheme {
  topBar: string;
  surface: string;
  borderFront: string;
  borderIdle: string;
  ring: string;
  pill: string;
  category: string;
  btnHover: string;
}

const PROJECT_THEMES: Record<string, ProjectTheme> = {
  'website-development': {
    topBar: 'from-[#5D297D] to-indigo-600',
    surface: 'from-[#F5F0F9] via-purple-100/80 to-indigo-100/90',
    borderFront: 'border-[#5D297D]/55',
    borderIdle: 'border-purple-200/90',
    ring: 'border-[#5D297D]/18',
    pill: 'border-purple-200 text-[#5D297D]',
    category: 'text-[#5D297D]',
    btnHover: 'hover:bg-[#5D297D] hover:border-[#5D297D]',
  },
  bhulekh: {
    topBar: 'from-amber-600 to-orange-600',
    surface: 'from-amber-50 via-amber-100/80 to-orange-100/85',
    borderFront: 'border-amber-600/50',
    borderIdle: 'border-amber-200/90',
    ring: 'border-amber-600/18',
    pill: 'border-amber-200 text-amber-800',
    category: 'text-amber-700',
    btnHover: 'hover:bg-amber-600 hover:border-amber-600',
  },
  'fsm-live': {
    topBar: 'from-blue-600 to-cyan-600',
    surface: 'from-sky-50 via-blue-100/80 to-cyan-100/85',
    borderFront: 'border-blue-600/50',
    borderIdle: 'border-blue-200/90',
    ring: 'border-blue-600/18',
    pill: 'border-blue-200 text-blue-700',
    category: 'text-blue-700',
    btnHover: 'hover:bg-blue-600 hover:border-blue-600',
  },
  sahaj: {
    topBar: 'from-[#BC1823] to-rose-600',
    surface: 'from-[#FDF2F3] via-rose-100/85 to-red-100/85',
    borderFront: 'border-[#BC1823]/50',
    borderIdle: 'border-rose-200/90',
    ring: 'border-[#BC1823]/18',
    pill: 'border-rose-200 text-[#BC1823]',
    category: 'text-[#BC1823]',
    btnHover: 'hover:bg-[#BC1823] hover:border-[#BC1823]',
  },
  'jsgsmile-live': {
    topBar: 'from-violet-600 to-fuchsia-600',
    surface: 'from-violet-50 via-fuchsia-50/90 to-purple-100/90',
    borderFront: 'border-violet-600/50',
    borderIdle: 'border-violet-200/90',
    ring: 'border-violet-600/18',
    pill: 'border-violet-200 text-violet-700',
    category: 'text-violet-700',
    btnHover: 'hover:bg-violet-600 hover:border-violet-600',
  },
  'forest-live': {
    topBar: 'from-emerald-600 to-teal-600',
    surface: 'from-emerald-50 via-emerald-100/85 to-teal-100/85',
    borderFront: 'border-emerald-600/50',
    borderIdle: 'border-emerald-200/90',
    ring: 'border-emerald-600/18',
    pill: 'border-emerald-200 text-emerald-800',
    category: 'text-emerald-700',
    btnHover: 'hover:bg-emerald-600 hover:border-emerald-600',
  },
};

  const carouselItems: Circular3DCarouselItem[] = LIVE_PROJECTS.map((project) => {
    const theme = PROJECT_THEMES[project.id] ?? PROJECT_THEMES['website-development'];
    return {
      id: project.id,
      renderCard: (isFront) => (
        <div
          className={`[container-type:inline-size] relative w-full h-full rounded-2xl overflow-hidden border flex flex-col justify-between shadow-xl transition-all duration-300 font-sans ${
            isFront
              ? `${theme.borderFront} shadow-(--shadow-elevated) ring-1 ring-inset ring-white/80`
              : `${theme.borderIdle} opacity-95`
          }`}
        >
          {/* Top Color Accent Strip */}
          <div className={`h-1.5 w-full bg-gradient-to-r ${theme.topBar} shrink-0`} />

          {/* Upper Visual Plate */}
          <div
            className={`relative flex-1 p-[clamp(14px,5.2cqi,22px)] flex flex-col justify-between overflow-hidden bg-gradient-to-br ${theme.surface}`}
          >
            {/* Fine Architectural Dot Matrix & Glossy Sheen */}
            <div
              className="absolute inset-0 bg-[radial-gradient(rgba(15,23,42,0.055)_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none"
              aria-hidden="true"
            />
            <div
              className={`absolute -inset-x-10 -top-16 h-40 rotate-[-14deg] bg-gradient-to-b from-white/55 to-transparent pointer-events-none transition-opacity duration-500 ${
                isFront ? 'opacity-80' : 'opacity-30 group-hover:opacity-70'
              }`}
              aria-hidden="true"
            />
            {/* Architectural Ring Accent */}
            <div
              className={`absolute -right-10 -bottom-10 w-44 h-44 rounded-full border pointer-events-none ${theme.ring}`}
              aria-hidden="true"
            />
            <div
              className={`absolute -right-2 -bottom-2 w-28 h-28 rounded-full border pointer-events-none ${theme.ring}`}
              aria-hidden="true"
            />

            {/* Top-Left Plate Pill */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className={`px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-xs border text-[clamp(10px,3cqi,11.5px)] font-sans font-semibold tracking-wider uppercase tabular-nums shadow-2xs ${theme.pill}`}
              >
                PLATE {project.index}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.55)]" />
            </div>

            {/* Center Portal Domain & Summary */}
            <div className="relative z-10 space-y-[clamp(8px,3cqi,14px)] my-auto pt-4">
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 border text-[clamp(11px,3.4cqi,12.5px)] font-sans font-medium max-w-full truncate shadow-2xs ${theme.pill}`}
              >
                <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{project.domain}</span>
              </div>
              <p className="font-sans text-[clamp(11.5px,3.8cqi,13.5px)] text-slate-700 leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </div>
          </div>

          {/* Bottom Light Plate Footer */}
          <div className="bg-white px-[clamp(14px,5.2cqi,22px)] py-[clamp(12px,4cqi,18px)] border-t border-slate-200/80 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div
                className={`text-[clamp(10px,3cqi,11.5px)] font-sans uppercase tracking-wider truncate font-semibold ${theme.category}`}
              >
                {project.category}
              </div>
              <div className="font-display font-bold text-[clamp(15px,5.2cqi,19px)] text-slate-900 truncate mt-0.5">
                {project.name}
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProject(project);
              }}
              aria-label={`Inspect ${project.name}`}
              className={`w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer ${theme.btnHover}`}
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ),
    };
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <div className="text-xs font-mono font-semibold text-[#5D297D]">
            Live Client Portals &amp; Deployed Applications
          </div>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
            Projects Engineered &amp; Live on the Web
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Drag or click any plate in the 3D ring to rotate, then expand to inspect in 3D.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('work')}
          className="text-xs font-semibold text-[#5D297D] hover:underline cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          View All Work &amp; Sandboxes →
        </button>
      </div>

      {/* 3D Circular Cylinder Carousel */}
      <Circular3DCarousel
        items={carouselItems}
        onSelectFront={(idx) => setSelectedProject(LIVE_PROJECTS[idx])}
        reducedMotion={reducedMotion}
        ariaLabel="Projects Engineered and Live on the Web 3D Carousel"
      />

      {/* GSAP + Three.js Open/Close Project Inspector Modal */}
      {selectedProject && (
        <div
          ref={modalBackdropRef}
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4 perspective-[1200px]"
        >
          <div
            ref={modalCardRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
          >
            {/* Three.js Interactive 3D Header Canvas */}
            <div
              className={`relative h-48 sm:h-52 overflow-hidden border-b border-slate-200/80 ${
                selectedProject.accent === 'red'
                  ? 'bg-gradient-to-br from-[#FDF2F3] via-white to-[#F5F0F9]'
                  : 'bg-gradient-to-br from-[#F5F0F9] via-white to-blue-50/70'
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
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-slate-700 hover:text-slate-900 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="relative z-10 h-full p-6 flex flex-col justify-between pointer-events-none">
                <div
                  data-modal-stagger
                  className={`inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-xs font-mono font-semibold bg-white/90 border border-slate-200/80 ${
                    selectedProject.accent === 'red' ? 'text-[#BC1823]' : 'text-[#5D297D]'
                  }`}
                >
                  <span>
                    {selectedProject.index} · {selectedProject.category}
                  </span>
                </div>

                <div data-modal-stagger>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 border border-slate-200/80 text-xs font-mono text-slate-700">
                    <Globe className="w-3.5 h-3.5 text-[#5D297D]" aria-hidden="true" />
                    <span>{selectedProject.domain}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <div data-modal-stagger>
                <h4
                  id="project-modal-title"
                  className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight"
                >
                  {selectedProject.name}
                </h4>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-2.5">
                  {selectedProject.description}
                </p>
              </div>

              <div
                data-modal-stagger
                className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-white text-xs font-semibold shadow-xs transition-colors whitespace-nowrap ${
                      selectedProject.accent === 'red'
                        ? 'bg-[#BC1823] hover:bg-[#E51922]'
                        : 'bg-[#5D297D] hover:bg-[#3F1A57]'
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
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#5D297D]" aria-hidden="true" />
                      <span>Launch Sandbox</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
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
