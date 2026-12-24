'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PRODUCT_TILES,
  ProductTile,
  PrototypeKey,
  RouteKey,
} from '../data/pugarchData';
import { SplitHeadline } from './SplitHeadline';
import { StaggerReveal } from './StaggerReveal';
import dynamic from 'next/dynamic';

const AgencyLaptopSite = dynamic(
  () => import('./agency/AgencyLaptopSite').then((m) => m.AgencyLaptopSite),
  { ssr: false }
);

const LuxonnLaptopSite = dynamic(
  () => import('./luxonn/LuxonnLaptopSite').then((m) => m.LuxonnLaptopSite),
  { ssr: false }
);

const BasilicoLaptopSite = dynamic(
  () => import('./basilico/BasilicoLaptopSite').then((m) => m.BasilicoLaptopSite),
  { ssr: false }
);

const NorthlineLaptopSite = dynamic(
  () => import('./northline/NorthlineLaptopSite').then((m) => m.NorthlineLaptopSite),
  { ssr: false }
);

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

    const onChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
    };

    mq.addEventListener('change', onChange);

    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

interface FeaturedProduct extends ProductTile {
  features: string[];
  accentColor: string;
  uiKind: 'fsm' | 'facility' | 'ems' | 'forest';
}

const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    ...(PRODUCT_TILES.find((p) => p.key === 'fsm') ?? PRODUCT_TILES[1]),
    index: '01 / 04',
    badge: 'Field Operations',
    title: 'Field Management Solution',
    subtitle: '"Revolutionizing On-Field Operations"',
    description:
      'Perfect for sales, service, and inspection teams needing real-time coordination and tracking.',
    metricsLabel: 'Real-Time Field Suite',
    tags: ['Face Recognition', 'Route Mapping', 'Offline Mode'],
    accentColor: '#DC2626',
    uiKind: 'fsm',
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
    index: '02 / 04',
    badge: 'Facility Oversight',
    title: 'Facility Management Solution',
    subtitle: '"Effortless Facility Oversight"',
    description:
      'Manage workforce, assets, and maintenance schedules with one smart system.',
    metricsLabel: 'Smart Asset Control',
    tags: ['Workforce Tracking', 'Asset & Inventory', 'Multi-Location'],
    accentColor: '#2563EB',
    uiKind: 'facility',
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
    ...(PRODUCT_TILES.find((p) => p.key === 'ems') ?? PRODUCT_TILES[0]),
    index: '03 / 04',
    badge: 'Workforce Suite',
    title: 'Employee Management Solution',
    subtitle: '"Smarter Employee Management in One Dashboard"',
    description:
      'A complete workforce platform to manage attendance, schedules, performance, and documentation with ease.',
    metricsLabel: 'Unified HR & Payroll',
    tags: ['Face Recognition', 'GPS Check-In', 'Payroll & Roster'],
    accentColor: '#DC2626',
    uiKind: 'ems',
    features: [
      'Face recognition attendance tracking',
      'GPS-based check-in/out',
      'Field visit scheduling & tracking',
      'Payroll integration',
      'Shift & roster management',
      'Performance & appraisal modules',
      'Employee self-service portal',
      'Document repository',
    ],
  },
  {
    ...(PRODUCT_TILES.find((p) => p.key === 'forest') ?? PRODUCT_TILES[2]),
    index: '04 / 04',
    badge: 'Conservation GIS',
    title: 'Forest Management Solution',
    subtitle: '"Smart Conservation Management"',
    description:
      'A dedicated platform for forest departments to manage operations, safety, and environmental monitoring.',
    metricsLabel: 'Offline Sync & KML',
    tags: ['Beat Attendance', 'KML Mapping', 'Wildlife Logs'],
    accentColor: '#2563EB',
    uiKind: 'forest',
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

/*
 * Existing hover information content.
 * The descriptions and feature lists are retained from the original carousel.
 */
const SOLUTION_DETAILS: Record<
  FeaturedProduct['uiKind'],
  {
    title: string;
    subtitle: string;
    bullets: string[];
  }
> = {
  forest: {
    title: 'Forest Management Solution',
    subtitle:
      '"Smart Conservation Management" – A dedicated platform for forest departments to manage operations, safety, and environmental monitoring.',
    bullets: [
      'Beat-wise attendance with face recognition',
      'Beat inspection logs',
      'Wildlife monitoring',
      'KML-based territory mapping',
      'Foot patrolling logs',
      'Incident reporting with photo/video proof',
      'Offline sync-enabled dashboard',
    ],
  },

  fsm: {
    title: 'Field Management Solution',
    subtitle:
      '"Revolutionizing On-Field Operations" – Perfect for sales, service, and inspection teams needing real-time coordination and tracking.',
    bullets: [
      'Attendance with face recognition',
      'Route planning & mapping',
      'Tour & marketing activity logging',
      'Expense claim submission',
      'Custom data collection forms',
      'SOS emergency alerts',
      'Offline mode functionality',
    ],
  },

  ems: {
    title: 'Employee Management Solution',
    subtitle:
      '"Smarter Employee Management in One Dashboard" – A complete workforce platform to manage attendance, schedules, performance, and documentation with ease.',
    bullets: [
      'Face recognition attendance tracking',
      'GPS-based check-in/out',
      'Field visit scheduling & tracking',
      'Payroll integration',
      'Shift & roster management',
      'Performance & appraisal modules',
      'Employee self-service portal',
      'Document repository',
    ],
  },

  facility: {
    title: 'Facility Management Solution',
    subtitle:
      '"Effortless Facility Oversight" – Manage workforce, assets, and maintenance schedules with one smart system.',
    bullets: [
      'Real-time workforce tracking',
      'Asset & inventory management',
      'Maintenance scheduling & alerts',
      'Incident reporting & tracking',
      'Compliance & vendor management',
      'Multi-location dashboards',
    ],
  },
};

export function ProductShowcases({
  onOpenSandbox,
  onNavigate,
  sectionLabel = '03. Company Product Suite',
}: ProductShowcasesProps) {
  const [selectedProduct, setSelectedProduct] =
    useState<FeaturedProduct | null>(null);

  const [isClosing, setIsClosing] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [activeDemoIndex, setActiveDemoIndex] = useState(0);

  const reducedMotion = usePrefersReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const headlineLineRef = useRef<HTMLSpanElement>(null);
  const modalBackdropRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);

  const activeDemoProduct = FEATURED_PRODUCTS[activeDemoIndex];

  const activeDetail = SOLUTION_DETAILS[activeDemoProduct.uiKind];

  const isLeftPanel = activeDemoProduct.uiKind === 'fsm';

  /*
   * Detect when the section enters the viewport.
   * Product website previews remain paused when the section is away from view.
   */
  useEffect(() => {
    const element = rootRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);

        if (entry.isIntersecting) {
          setHasEnteredView(true);
        }
      },
      { rootMargin: '350px 0px' }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  /*
   * Animate the heading.
   */
  useEffect(() => {
    if (
      reducedMotion ||
      !rootRef.current ||
      !headlineLineRef.current
    ) {
      return;
    }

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

  /*
   * Smoothly fade the tablet website when another product is selected.
   */
  useEffect(() => {
    const preview = previewRef.current;

    if (!preview || reducedMotion) return;

    gsap.fromTo(
      preview,
      {
        opacity: 0,
        y: 8,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: true,
      }
    );
  }, [activeDemoIndex, reducedMotion]);

  /*
   * Animate the product modal when it opens.
   */
  useEffect(() => {
    if (!selectedProduct || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (modalBackdropRef.current) {
        gsap.fromTo(
          modalBackdropRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.25,
            ease: 'power2.out',
          }
        );
      }

      if (modalCardRef.current) {
        gsap.fromTo(
          modalCardRef.current,
          {
            opacity: 0,
            scale: 0.9,
            y: 28,
            rotateX: 6,
          },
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

  /*
   * Close the product modal.
   */
  const handleCloseModal = useCallback(() => {
    if (!selectedProduct || isClosing) return;

    if (reducedMotion || !modalCardRef.current) {
      setSelectedProduct(null);
      return;
    }

    setIsClosing(true);

    const timeline = gsap.timeline({
      onComplete: () => {
        setIsClosing(false);
        setSelectedProduct(null);
      },
    });

    timeline.to(modalCardRef.current, {
      opacity: 0,
      scale: 0.92,
      y: 18,
      duration: 0.24,
      ease: 'power2.in',
    });

    if (modalBackdropRef.current) {
      timeline.to(
        modalBackdropRef.current,
        {
          opacity: 0,
          duration: 0.2,
          ease: 'power2.in',
        },
        '<'
      );
    }
  }, [selectedProduct, isClosing, reducedMotion]);

  /*
   * Escape key closes the modal.
   */
  useEffect(() => {
    if (!selectedProduct) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCloseModal();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProduct, handleCloseModal]);

  /*
   * Render the selected website inside the fixed tablet.
   */
  const renderActiveProduct = () => {
    const commonProps = {
      isActive: true,
      isPaused: !isInView,
      reducedMotion,
      onComplete: () => {},
    };

    switch (activeDemoProduct.uiKind) {
      case 'fsm':
        return <AgencyLaptopSite {...commonProps} />;

      case 'facility':
        return <LuxonnLaptopSite {...commonProps} />;

      case 'ems':
        return <BasilicoLaptopSite {...commonProps} />;

      case 'forest':
        return <NorthlineLaptopSite {...commonProps} />;

      default:
        return null;
    }
  };

  
return (
  <div
    ref={rootRef}
    className="relative min-h-[540px] sm:min-h-[600px] pt-4 sm:pt-8 pb-10 sm:pb-16 space-y-6 sm:space-y-8"
  >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <StaggerReveal className="max-w-2xl" stagger={0.12}>
          <div
            data-reveal
            className="text-xs font-mono font-semibold text-[#B81020] tracking-wider uppercase"
          >
            {sectionLabel}
          </div>

          <SplitHeadline
            as="h2"
            mode="words"
            className="font-display font-extrabold text-3xl sm:text-5xl text-[#111315] mt-2 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Our{' '}
            <span
              ref={headlineLineRef}
              className="font-script font-bold text-[#B81020] text-[1.16em] leading-[0.88] inline-block pr-1"
            >
              Products.
            </span>
          </SplitHeadline>

          <p
            data-reveal
            className="text-sm sm:text-base text-[#3F434D] mt-3 leading-relaxed"
          >
            Explore our 4 core solutions. Select a product to preview its
            interactive website, or <span className="[@media(hover:none)]:hidden">hover over</span><span className="hidden [@media(hover:none)]:inline">tap</span> the tablet to discover its
            capabilities.
          </p>
        </StaggerReveal>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B81020]/8 border border-[#B81020]/20 text-[#B81020] text-xs font-mono font-semibold self-start md:self-auto whitespace-nowrap shrink-0">
          <Sparkles
            className="w-3.5 h-3.5 text-[#B81020]"
            aria-hidden="true"
          />
          <span>4 Interactive Product Demos</span>
        </div>
      </div>

      {/* Product Selectors */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {FEATURED_PRODUCTS.map((product, index) => {
          const isActive = activeDemoIndex === index;

          return (
            <button
              key={product.key}
              type="button"
              onClick={() => setActiveDemoIndex(index)}
              aria-pressed={isActive}
              className={`group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[#B81020] border-[#B81020] text-white shadow-[0_8px_22px_-8px_rgba(100,27,52,0.5)]'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-[#B81020]/50 hover:text-[#B81020]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full transition-colors ${
                  isActive
                    ? 'bg-white'
                    : 'bg-slate-300 group-hover:bg-[#B81020]'
                }`}
              />

              {product.uiKind === 'fsm'
                ? 'FSM'
                : product.uiKind === 'facility'
                  ? 'Facility'
                  : product.uiKind === 'ems'
                    ? 'EMS'
                    : 'Forest'}
            </button>
          );
        })}
      </div>

      {/* Fixed Tablet Showcase */}
      <div className="relative w-full max-w-[1480px] mx-auto px-2 sm:px-5 xl:px-0">
        <div className="relative min-h-[300px] sm:min-h-[460px] xl:min-h-[600px] flex items-center justify-center group/stage">

          {/* Tablet Ground Shadow */}
          <div
            className="pointer-events-none absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[65%] h-8 sm:h-12 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(10,12,18,0.48) 0%, rgba(10,12,18,0.16) 52%, transparent 78%)',
            }}
            aria-hidden="true"
          />

          {/* Tablet Frame */}
          <div
            className="product-tablet-card group/tablet relative z-10 w-full max-w-[980px] aspect-[16/10] max-h-[620px] rounded-[22px] sm:rounded-[30px] p-[3px] sm:p-1 bg-gradient-to-b from-[#8A909D] via-[#353B47] to-[#171A21] shadow-[0_35px_85px_-18px_rgba(10,12,18,0.65),0_12px_28px_-10px_rgba(100,27,52,0.2)] transition-shadow duration-500 cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Open ${activeDemoProduct.title} details`}
            onClick={() => setSelectedProduct(activeDemoProduct)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setSelectedProduct(activeDemoProduct);
              }
            }}
          >
            {/* Outer Metallic Rim */}
            <div className="relative w-full h-full rounded-[19px] sm:rounded-[27px] p-[7px] sm:p-[10px] bg-[#0B0C10] flex flex-col ring-1 ring-white/15">

              {/* Front Camera */}
              <div
                className="pointer-events-none absolute top-[3px] sm:top-[4px] left-1/2 -translate-x-1/2 z-30 flex items-center gap-1"
                aria-hidden="true"
              >
                <span className="w-1 h-1 rounded-full bg-[#1F2430] ring-1 ring-white/15" />
              </div>

              {/* Tablet Screen */}
              <div className="relative flex-1 min-h-0 rounded-[13px] sm:rounded-[18px] overflow-hidden bg-[#050505] ring-1 ring-white/10">

                {/* Product Website Preview */}
                <div
                  key={activeDemoProduct.key}
                  ref={previewRef}
                  className="relative w-full h-full overflow-hidden"
                >
                  {hasEnteredView ? renderActiveProduct() : (
                    <div className="w-full h-full bg-[#070912]" />
                  )}
                </div>

                {/* Glass Reflection */}
                <div
                  className="pointer-events-none absolute inset-0 z-20"
                  style={{
                    background:
                      'linear-gradient(125deg, rgba(255,255,255,0.09) 0%, transparent 38%, rgba(255,255,255,0.015) 100%)',
                  }}
                  aria-hidden="true"
                />

                {/* Screen Edge Reflection */}
                <div
                  className="pointer-events-none absolute inset-0 z-20 rounded-[13px] sm:rounded-[18px] ring-1 ring-inset ring-white/10"
                  aria-hidden="true"
                />
              </div>

              {/* Bottom Home Indicator */}
              <div
                className="pointer-events-none absolute bottom-[2.5px] sm:bottom-[3.5px] left-1/2 -translate-x-1/2 w-12 sm:w-16 h-[2.5px] rounded-full bg-white/25"
                aria-hidden="true"
              />
            </div>

            {/* Tablet Hover Hint */}
            <div className="pointer-events-none absolute bottom-[-30px] left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] sm:text-xs font-mono tracking-wider text-slate-500 opacity-100 xl:opacity-0 xl:group-hover/stage:opacity-100 transition-opacity duration-300">
              <span className="[@media(hover:none)]:hidden">HOVER TO EXPLORE CAPABILITIES</span>
              <span className="hidden [@media(hover:none)]:inline">TAP TO EXPLORE CAPABILITIES</span>
            </div>
          </div>

          {/* Existing Hover Information Panel */}
          <div
            className={`hidden xl:flex absolute top-1/2 -translate-y-1/2 z-30 w-[260px] 2xl:w-[285px] max-h-[90%] pointer-events-none opacity-0 group-hover/stage:pointer-events-auto group-hover/stage:opacity-100 transition-all duration-300 ease-out ${
              isLeftPanel
                ? 'left-0 -translate-x-2 group-hover/stage:translate-x-0'
                : 'right-0 translate-x-2 group-hover/stage:translate-x-0'
            }`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="w-full h-full rounded-2xl bg-[#141115]/96 backdrop-blur-xl border border-[#D8B48A]/35 shadow-[0_32px_80px_-16px_rgba(10,12,18,0.65)] flex flex-col overflow-hidden text-[#FFFFFF]">

              {/* Top Accent Bar */}
              <div className="h-1 w-full bg-gradient-to-r from-[#D8B48A] via-[#9E7D56] to-[#B81020] shrink-0" />

              <div className="p-4 2xl:p-5 flex-1 flex flex-col justify-between min-h-0 overflow-y-auto">

                <div className="space-y-3">

                  {/* Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-[#D8B48A]/40 text-[9px] font-mono font-semibold uppercase tracking-wider text-[#D8B48A]">
                      {activeDemoProduct.badge}
                    </span>

                    <span className="text-[9px] font-mono text-[#D8B48A]/75 uppercase tracking-[0.15em]">
                      Capabilities
                    </span>
                  </div>

                  {/* Title and Description */}
                  <div>
                    <h3 className="font-jakarta text-lg 2xl:text-xl font-bold text-[#FFFFFF] leading-snug tracking-tight">
                      {activeDetail.title}
                    </h3>

                    <p className="text-[11px] 2xl:text-xs text-[#C8BEB8] leading-relaxed mt-2">
                      {activeDetail.subtitle}
                    </p>
                  </div>

                  <div className="w-12 h-[1px] bg-[#D8B48A]/40" />

                  {/* Existing Product Features */}
                  <ul className="space-y-2">
                    {activeDetail.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[10px] 2xl:text-[11px] text-[#EDE6E0] leading-snug"
                      >
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#D8B48A]/20 text-[#D8B48A] flex items-center justify-center text-[10px] font-bold shrink-0">
                          ✓
                        </span>

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer */}
                <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-semibold text-[#D8B48A] shrink-0">
                  <span>Click tablet to inspect full demo</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Modal */}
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
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl"
          >
            {/* Modal Header */}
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

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedProduct.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedProduct.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#B81020] mt-1.5 shrink-0"
                      aria-hidden="true"
                    />

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Modal Actions */}
              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-2.5">

                  {/* Live Sandbox */}
                  <button
                    type="button"
                    onClick={() => {
                      const key = selectedProduct.key;

                      handleCloseModal();
                      onOpenSandbox(key);
                    }}
                    className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap ${selectedProduct.buttonClasses}`}
                  >
                    <Layers
                      className="w-3.5 h-3.5"
                      aria-hidden="true"
                    />

                    <span>Launch Live Sandbox</span>
                  </button>

                  {/* Live Portal or Request Demo */}
                  {selectedProduct.liveUrl ? (
                    <a
                      href={selectedProduct.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Visit Live Portal</span>

                      <ArrowUpRight
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      />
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

                {/* Close */}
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
