'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Layers, Maximize2, Sparkles, Wifi, X } from 'lucide-react';
import { PRODUCT_TILES, ProductTile, PrototypeKey, RouteKey } from '../data/pugarchData';
import { Circular3DCarousel, Circular3DCarouselItem } from './Circular3DCarousel';

gsap.registerPlugin(ScrollTrigger);

interface ProductShowcasesProps {
  onOpenSandbox: (proto: PrototypeKey) => void;
  onNavigate: (route: RouteKey) => void;
  sectionLabel?: string;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

interface FeaturedProduct extends ProductTile {
  features: string[];
}

const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    ...(PRODUCT_TILES.find((p) => p.key === 'fsm') ?? PRODUCT_TILES[1]),
    index: '01 / 03',
    badge: 'Field Operations',
    title: 'Field Management Solution',
    subtitle: '"Revolutionizing On-Field Operations"',
    description:
      'Perfect for sales, service, and inspection teams needing real-time coordination and tracking.',
    metricsLabel: 'Real-Time Field Suite',
    tags: ['Face Recognition', 'Route Mapping', 'Offline Mode'],
    features: [
      'Attendance with face recognition',
      'Route planning & mapping',
      'Tour & marketing activity logging',
      'Expense claim submission',
      'Custom data collection forms',
      'SOS emergency alerts',
      'Offline mode functionality',
    ],
  },
  {
    ...(PRODUCT_TILES.find((p) => p.key === 'facility') ?? PRODUCT_TILES[3]),
    index: '02 / 03',
    badge: 'Facility Oversight',
    title: 'Facility Management Solution',
    subtitle: '"Effortless Facility Oversight"',
    description:
      'Manage workforce, assets, and maintenance schedules with one smart system.',
    metricsLabel: 'Smart Asset Control',
    tags: ['Workforce Tracking', 'Asset & Inventory', 'Multi-Location'],
    features: [
      'Real-time workforce tracking',
      'Asset & inventory management',
      'Maintenance scheduling & alerts',
      'Incident reporting & tracking',
      'Compliance & vendor management',
      'Multi-location dashboards',
    ],
  },
  {
    ...(PRODUCT_TILES.find((p) => p.key === 'forest') ?? PRODUCT_TILES[2]),
    index: '03 / 03',
    badge: 'Conservation GIS',
    title: 'Forest Management Solution',
    subtitle: '"Smart Conservation Management"',
    description:
      'A dedicated platform for forest departments to manage operations, safety, and environmental monitoring.',
    metricsLabel: 'Offline Sync & KML',
    tags: ['Beat Attendance', 'KML Mapping', 'Wildlife Logs'],
    features: [
      'Beat-wise attendance with face recognition',
      'Beat inspection logs',
      'Wildlife monitoring',
      'KML-based territory mapping',
      'Foot patrolling logs',
      'Incident reporting with photo/video proof',
      'Offline sync-enabled dashboard',
    ],
  },
];

export function ProductShowcases({
  onOpenSandbox,
  onNavigate,
  sectionLabel = '03. Company Product Suite',
}: ProductShowcasesProps) {
  const [selectedProduct, setSelectedProduct] = useState<FeaturedProduct | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const headlineLineRef = useRef<HTMLSpanElement>(null);
  const modalBackdropRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);

  // Masked Line-by-Line Headline Reveal
  useEffect(() => {
    if (reducedMotion || !rootRef.current || !headlineLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineLineRef.current,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headlineLineRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // GSAP Open Animation for Product Modal
  useEffect(() => {
    if (!selectedProduct || reducedMotion) return;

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
      }
    });

    return () => ctx.revert();
  }, [selectedProduct, reducedMotion]);

  // GSAP Close Animation
  const handleCloseModal = useCallback(() => {
    if (!selectedProduct || isClosing) return;

    if (reducedMotion || !modalCardRef.current) {
      setSelectedProduct(null);
      return;
    }

    setIsClosing(true);
    const tl = gsap.timeline({
      onComplete: () => {
        setIsClosing(false);
        setSelectedProduct(null);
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
  }, [selectedProduct, isClosing, reducedMotion]);

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct, handleCloseModal]);

  const lightPlateThemes: Record<
    PrototypeKey,
    { topBar: string; surface: string; borderFront: string; borderIdle: string; category: string; btnHover: string }
  > = {
    ems: {
      topBar: 'from-blue-600 to-cyan-600',
      surface: 'from-sky-50 via-blue-100/80 to-cyan-100/85',
      borderFront: 'border-blue-600/50',
      borderIdle: 'border-blue-200/90',
      category: 'text-blue-700',
      btnHover: 'hover:bg-blue-600 hover:border-blue-600',
    },
    fsm: {
      topBar: 'from-[#BC1823] to-rose-600',
      surface: 'from-[#FDF2F3] via-rose-100/85 to-red-100/85',
      borderFront: 'border-[#BC1823]/50',
      borderIdle: 'border-rose-200/90',
      category: 'text-[#BC1823]',
      btnHover: 'hover:bg-[#BC1823] hover:border-[#BC1823]',
    },
    forest: {
      topBar: 'from-emerald-600 to-teal-600',
      surface: 'from-emerald-50 via-emerald-100/85 to-teal-100/85',
      borderFront: 'border-emerald-600/50',
      borderIdle: 'border-emerald-200/90',
      category: 'text-emerald-700',
      btnHover: 'hover:bg-emerald-600 hover:border-emerald-600',
    },
    facility: {
      topBar: 'from-amber-600 to-orange-600',
      surface: 'from-amber-50 via-amber-100/80 to-orange-100/85',
      borderFront: 'border-amber-600/50',
      borderIdle: 'border-amber-200/90',
      category: 'text-amber-700',
      btnHover: 'hover:bg-amber-600 hover:border-amber-600',
    },
    jsgsmile: {
      topBar: 'from-[#5D297D] to-indigo-600',
      surface: 'from-[#F5F0F9] via-purple-100/80 to-indigo-100/90',
      borderFront: 'border-[#5D297D]/55',
      borderIdle: 'border-purple-200/90',
      category: 'text-[#5D297D]',
      btnHover: 'hover:bg-[#5D297D] hover:border-[#5D297D]',
    },
  };

  const carouselItems: Circular3DCarouselItem[] = FEATURED_PRODUCTS.map((product, i) => {
    const theme = lightPlateThemes[product.key];
    return {
      id: product.key,
      renderCard: (isFront) => (
        <div
          className={`relative w-[290px] sm:w-[320px] h-[465px] sm:h-[495px] mx-auto rounded-[46px] border-[6px] border-slate-800/95 bg-[#FAFAFC] overflow-hidden flex flex-col font-sans transition-all duration-300 ${
            isFront
              ? 'shadow-[0_28px_64px_-18px_rgba(15,23,42,0.22),0_12px_30px_-10px_rgba(93,41,125,0.16)] ring-1 ring-white/60'
              : 'shadow-[0_18px_42px_-16px_rgba(15,23,42,0.14)] opacity-95'
          }`}
        >
          {/* Inner Glass Bezel Highlight */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[40px] ring-1 ring-inset ring-black/5 z-30"
            aria-hidden="true"
          />

          {/* Top Status Bar & Dynamic Island */}
          <div className="relative z-20 px-5 pt-2.5 pb-1.5 flex items-center justify-between bg-[#FAFAFC] shrink-0">
            <span className="text-[10px] font-semibold text-slate-900 tabular-nums tracking-tight">
              9:41
            </span>

            {/* Dynamic Island Pill */}
            <div
              className="w-[82px] h-[20px] rounded-full bg-slate-950 flex items-center justify-end px-2 shadow-inner"
              aria-hidden="true"
            >
              <span className="w-2 h-2 rounded-full bg-slate-800 ring-1 ring-slate-700/80" />
            </div>

            <div className="flex items-center gap-1 text-slate-900" aria-hidden="true">
              <Wifi className="w-3 h-3" />
              <div className="w-4 h-2 rounded-[3px] border border-slate-900/70 p-[1px] flex items-center">
                <div className="w-full h-full bg-slate-900 rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* App Top Bar */}
          <div className="relative z-10 px-4 pt-2 pb-2.5 bg-[#FAFAFC] border-b border-slate-200/70 flex items-center justify-between gap-2 shrink-0">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${theme.topBar}`} />
                <span
                  className={`text-[9.5px] font-mono uppercase tracking-wider font-semibold truncate ${theme.category}`}
                >
                  {product.badge}
                </span>
              </div>
              <h3 className="font-display font-bold text-[15px] text-slate-900 truncate leading-tight mt-0.5">
                {product.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProduct(product);
              }}
              aria-label={`Inspect ${product.title}`}
              className={`w-7 h-7 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-white flex items-center justify-center shrink-0 shadow-2xs transition-colors cursor-pointer ${theme.btnHover}`}
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile App Screen Content */}
          <div className="relative flex-1 px-3.5 py-3 flex flex-col gap-2.5 overflow-hidden bg-[#FAFAFC]">
            {/* Hero Metric / Status Widget */}
            <div
              className={`relative rounded-3xl p-3.5 border border-slate-200/60 bg-gradient-to-br ${theme.surface} overflow-hidden shadow-2xs`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span
                  className={`px-2 py-0.5 rounded-md bg-white/95 border border-slate-200/80 text-[9px] font-mono font-semibold uppercase tracking-wider tabular-nums ${product.badgeClasses}`}
                >
                  MODULE 0{i + 1}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 text-[9px] font-mono font-medium text-emerald-700 border border-emerald-200/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  LIVE
                </span>
              </div>

              <div className="font-display font-semibold text-[12px] text-slate-900 leading-snug">
                {product.subtitle}
              </div>

              <div className="mt-2 pt-2 border-t border-slate-900/10 flex items-center justify-between text-[10px] font-medium text-slate-700">
                <span className="truncate">{product.metricsLabel}</span>
                <span className="font-mono text-[9.5px] text-slate-500">99.9% SLA</span>
              </div>
            </div>

            {/* App Overview & Feature Widgets */}
            <div className="rounded-3xl bg-white/95 border border-slate-200/60 p-3.5 shadow-[0_6px_20px_-8px_rgba(15,23,42,0.06)] flex-1 flex flex-col justify-center gap-2.5">
              <p className="text-[11.5px] text-slate-600 leading-relaxed line-clamp-3">
                {product.description}
              </p>

              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                <div className="text-[9.5px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  Active Capabilities
                </div>
                {product.features.slice(0, 4).map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-1.5 text-[11px] text-slate-700 font-medium truncate"
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${theme.category}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom App Action Bar & Home Indicator */}
          <div className="relative z-10 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-4 pt-2 pb-2 shrink-0">
            <div className="flex items-center justify-between text-[10px] font-semibold text-slate-700 mb-2">
              <span className="text-slate-500 font-normal">Interactive Preview</span>
              <span className={`inline-flex items-center gap-0.5 ${theme.category}`}>
                Open Sandbox <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </div>
            <div className="flex justify-center">
              <div className="w-24 h-1 rounded-full bg-slate-900/20" aria-hidden="true" />
            </div>
          </div>
        </div>
      ),
    };
  });

  return (
    <div ref={rootRef} className="min-h-[600px] pt-8 pb-16 space-y-8 relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="text-xs font-mono font-semibold text-[#BC1823]">{sectionLabel}</div>
          <h2
            className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 mt-2 tracking-tight overflow-hidden"
            style={{ textWrap: 'balance' }}
          >
            <span ref={headlineLineRef} className="inline-block">
              Our{' '}
              <span className="bg-gradient-to-r from-[#BC1823] to-[#5D297D] bg-clip-text text-transparent">
                Products
              </span>
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Spin through our 3 flagship solutions in 3D, or expand any plate to explore its full
            capabilities and interactive sandbox.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('work')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5 text-red-300" aria-hidden="true" />
          <span>Explore Sandboxes →</span>
        </button>
      </div>

      {/* 3D Circular Cylinder Carousel */}
      <Circular3DCarousel
        items={carouselItems}
        onSelectFront={(idx) => setSelectedProduct(FEATURED_PRODUCTS[idx])}
        reducedMotion={reducedMotion}
        ariaLabel="Our Products 3D Circular Carousel"
      />

      {/* GSAP Product Inspector Modal */}
      {selectedProduct && (
        <div
          ref={modalBackdropRef}
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4 perspective-[1200px]"
        >
          <div
            ref={modalCardRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
          >
            {/* Gradient Header */}
            <div
              className={`relative p-6 sm:p-7 text-white bg-gradient-to-br ${selectedProduct.accentGradient}`}
            >
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close product preview"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/25 hover:bg-black/40 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/25 border border-white/20 text-xs font-mono font-semibold">
                <span>
                  {selectedProduct.index} · {selectedProduct.badge}
                </span>
              </div>

              <h4
                id="product-modal-title"
                className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight mt-3"
              >
                {selectedProduct.title}
              </h4>
              <div className="text-xs font-mono text-white/90 mt-1">
                {selectedProduct.subtitle} · {selectedProduct.metricsLabel}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedProduct.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedProduct.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#5D297D] mt-1.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const key = selectedProduct.key;
                      handleCloseModal();
                      onOpenSandbox(key);
                    }}
                    className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap ${selectedProduct.buttonClasses}`}
                  >
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Launch Live Sandbox</span>
                  </button>

                  {selectedProduct.liveUrl ? (
                    <a
                      href={selectedProduct.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Visit Live Portal</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        handleCloseModal();
                        onNavigate('contact');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Request Demo</span>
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
