import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers, Maximize2, Sparkles, X } from 'lucide-react';
import { PRODUCT_TILES, ProductTile, PrototypeKey, RouteKey } from '../data/pugarchData';
import { Circular3DCarousel, Circular3DCarouselItem } from './Circular3DCarousel';

gsap.registerPlugin(ScrollTrigger);

interface ProductShowcasesProps {
  onOpenSandbox: (proto: PrototypeKey) => void;
  onNavigate: (route: RouteKey) => void;
  sectionLabel?: string;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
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
          className={`[container-type:inline-size] relative w-full h-full rounded-2xl overflow-hidden border flex flex-col justify-between shadow-xl transition-all duration-300 font-sans ${
            isFront
              ? `${theme.borderFront} shadow-(--shadow-elevated) ring-1 ring-inset ring-white/80`
              : `${theme.borderIdle} opacity-95`
          }`}
        >
          {/* Top Color Accent Strip */}
          <div className={`h-1.5 w-full bg-gradient-to-r ${theme.topBar} shrink-0`} />

          {/* Upper Visual Canvas */}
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
            {/* Subtle Architectural Circles */}
            <div
              className="absolute -right-12 -top-12 w-44 h-44 rounded-full border border-[#5D297D]/10 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -left-10 -bottom-10 w-36 h-36 rounded-full bg-white/60 blur-xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Top-Left Plate Tag */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className={`px-2.5 py-1 rounded-md bg-white/95 border border-slate-200/80 text-[clamp(10px,3cqi,11.5px)] font-sans font-semibold tracking-wider uppercase tabular-nums shadow-2xs ${product.badgeClasses}`}
              >
                PLATE 0{i + 1}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/95 border border-slate-200/70 text-[clamp(10px,3cqi,11.5px)] font-sans font-medium text-slate-700 truncate">
                {product.metricsLabel}
              </span>
            </div>

            {/* Center Product Summary & Feature Bullets */}
            <div className="relative z-10 space-y-[clamp(8px,2.8cqi,12px)] my-auto pt-2">
              <div className="font-display font-semibold text-[clamp(12.5px,4.1cqi,15px)] text-slate-900 leading-snug">
                {product.subtitle}
              </div>
              <p className="font-sans text-[clamp(11px,3.5cqi,13px)] text-slate-700 leading-relaxed line-clamp-2">
                {product.description}
              </p>
              <ul className="space-y-1 pt-0.5">
                {product.features.slice(0, 4).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2 text-[clamp(10.5px,3.2cqi,12px)] font-sans text-slate-700 truncate"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5D297D] shrink-0" aria-hidden="true" />
                    <span className="truncate">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Light Plate Footer */}
          <div className="bg-white px-[clamp(14px,5.2cqi,22px)] py-[clamp(12px,4cqi,18px)] border-t border-slate-200/80 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div
                className={`text-[clamp(10px,3cqi,11.5px)] font-sans uppercase tracking-wider font-semibold truncate ${theme.category}`}
              >
                {product.badge}
              </div>
              <div className="font-display font-bold text-[clamp(15px,5.2cqi,19px)] text-slate-900 truncate mt-0.5">
                {product.title}
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProduct(product);
              }}
              aria-label={`Inspect ${product.title}`}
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
    <div ref={rootRef} className="space-y-8 relative">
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
