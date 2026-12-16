'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers, Sparkles, Wifi, X } from 'lucide-react';
import { PRODUCT_TILES, ProductTile, PrototypeKey, RouteKey } from '../data/pugarchData';
import {
  Circular3DCarousel,
  Circular3DCarouselCardControls,
  Circular3DCarouselItem,
} from './Circular3DCarousel';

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

function DistinctProductMobileUI({ product }: { product: FeaturedProduct }) {
  const isRed = product.accentColor === '#DC2626';
  const accentBg = isRed ? 'bg-[#DC2626]' : 'bg-[#2563EB]';
  const accentText = isRed ? 'text-[#DC2626]' : 'text-[#2563EB]';
  const accentSoft = isRed ? 'bg-red-50 border-red-200/70' : 'bg-blue-50 border-blue-200/70';

  const cardsByKind: Record<
    FeaturedProduct['uiKind'],
    {
      headerTag: string;
      heroTitle: string;
      heroMetric: string;
      heroSub: string;
      miniMetrics: { label: string; value: string }[];
      items: { title: string; meta: string; status: string }[];
    }
  > = {
    fsm: {
      headerTag: 'FIELD OPS TELEMETRY',
      heroTitle: 'Wardha Territory · Route 04',
      heroMetric: '18 / 22',
      heroSub: 'Outlets Covered · Offline Queue Synced',
      miniMetrics: [
        { label: 'Visits', value: '94%' },
        { label: 'Claims', value: '₹12.4k' },
        { label: 'SOS', value: '0 Alerts' },
      ],
      items: [
        { title: 'Mahalaxmi Distributors', meta: 'Order #FSM-4092 · ₹42,800', status: 'SYNCED' },
        { title: 'Vidarbha AgroMart', meta: 'GPS Check-in · 14 mins ago', status: 'VISITED' },
        { title: 'Kisan Kendra Store', meta: 'Custom Form + Photo Proof', status: 'SYNCED' },
      ],
    },
    facility: {
      headerTag: 'FACILITY COMMAND',
      heroTitle: 'Mumbai Tech Park · Tower B',
      heroMetric: '99.1%',
      heroSub: 'SLA Compliance · 348 Assets Active',
      miniMetrics: [
        { label: 'Staff', value: '86 On-Site' },
        { label: 'Assets', value: '348 OK' },
        { label: 'Tickets', value: '3 Open' },
      ],
      items: [
        { title: 'HVAC Chiller Unit #04', meta: 'Preventive Check · Verified OK', status: 'HEALTHY' },
        { title: 'Floor 7 Restroom Audit', meta: 'Housekeeping · 10 mins ago', status: 'PASSED' },
        { title: 'Ticket #SLA-1904', meta: 'Access Card Reader · 18m SLA', status: 'ASSIGNED' },
      ],
    },
    ems: {
      headerTag: 'UNIFIED WORKFORCE',
      heroTitle: 'HQ Nagpur · Shift A Roster',
      heroMetric: '98.4%',
      heroSub: '142 / 144 Checked In via Face-ID',
      miniMetrics: [
        { label: 'GPS In', value: '142' },
        { label: 'Field Visits', value: '24' },
        { label: 'Payroll', value: 'Synced' },
      ],
      items: [
        { title: 'Aarav Deshmukh', meta: '08:58 AM · GPS + Face-ID Verified', status: 'ON DUTY' },
        { title: 'Priya Kulkarni', meta: '09:01 AM · Field Visit #FV-208', status: 'VERIFIED' },
        { title: 'Q4 Appraisal Cycle', meta: 'Self-Service & Docs Updated', status: 'ACTIVE' },
      ],
    },
    forest: {
      headerTag: 'GIS PATROL & KML',
      heroTitle: 'Pench Range · Beat 11',
      heroMetric: '14.6 km',
      heroSub: 'KML Foot Patrol · Offline Topo Cached',
      miniMetrics: [
        { label: 'Beats', value: '12 / 12' },
        { label: 'Wildlife', value: '6 Logs' },
        { label: 'Sync', value: 'Offline OK' },
      ],
      items: [
        { title: 'Compartment C-42 Boundary', meta: 'KML Polygon · No Encroachment', status: 'CLEAR' },
        { title: 'Waterhole #07 Sensor', meta: 'Wildlife Sighting · Geo-tagged', status: 'LOGGED' },
        { title: 'Watchtower North', meta: 'Beat Guard Face-ID Check-in', status: 'ON PATROL' },
      ],
    },
  };

  const data = cardsByKind[product.uiKind];

  return (
    <div className="p-3.5 space-y-3 bg-[#FAFAFC] text-slate-900">
      {/* Aesthetic Product App Header */}
      <div className="rounded-2xl bg-white border border-slate-200/90 p-3 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-[9px] font-mono font-bold tracking-wider uppercase ${accentText}`}>
            {product.badge}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9px] font-mono font-semibold text-emerald-700 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            LIVE
          </span>
        </div>
        <div className="font-display font-extrabold text-[15px] leading-tight text-slate-900 tracking-tight mt-1">
          {product.title}
        </div>
        <div className="text-[10px] text-slate-500 mt-0.5 truncate">{data.headerTag}</div>
      </div>

      {/* Hero Metric Widget */}
      <div className={`rounded-2xl p-3.5 border ${accentSoft}`}>
        <div className="text-[11px] font-semibold text-slate-600">{data.heroTitle}</div>
        <div className="flex items-baseline justify-between mt-1">
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">{data.heroMetric}</span>
          <span className={`px-2 py-0.5 rounded-md text-white text-[9px] font-mono font-semibold ${accentBg}`}>
            ACTIVE
          </span>
        </div>
        <div className="text-[10px] text-slate-600 mt-1">{data.heroSub}</div>
        <div className="grid grid-cols-3 gap-1.5 mt-2.5 pt-2.5 border-t border-slate-200/60">
          {data.miniMetrics.map((m) => (
            <div key={m.label} className="rounded-lg bg-white/85 px-2 py-1 text-center">
              <div className="text-[8px] font-mono text-slate-500 uppercase">{m.label}</div>
              <div className="text-[10px] font-bold text-slate-900">{m.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Status Cards */}
      <div className="space-y-1.5">
        <div className="text-[9px] font-mono font-semibold text-slate-500 uppercase tracking-wider">
          Live Activity Feed
        </div>
        {data.items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-white border border-slate-200/80 p-2.5 shadow-2xs flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-slate-900 truncate">{item.title}</div>
              <div className="text-[9px] text-slate-500 truncate mt-0.5">{item.meta}</div>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[9px] font-mono font-semibold text-slate-700 shrink-0">
              {item.status}
            </span>
          </div>
        ))}
      </div>

      {/* Complete Capabilities List */}
      <div className="rounded-2xl bg-white border border-slate-200/90 p-3 space-y-2 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-mono font-bold text-slate-800 uppercase tracking-wider">
            Core Capabilities
          </span>
          <span className="text-[9px] font-mono text-slate-400">{product.features.length} Modules</span>
        </div>
        <ul className="space-y-1.5">
          {product.features.map((feat) => (
            <li key={feat} className="flex items-center gap-2 text-[10.5px] text-slate-700 leading-snug">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${accentBg}`} />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl bg-slate-900 text-white p-3 flex items-center justify-between">
        <div>
          <div className="text-[9px] font-mono text-slate-400 uppercase">PugArch Cloud</div>
          <div className="text-[11px] font-semibold">ISO 27001 Encrypted Sync</div>
        </div>
        <span className={`w-2.5 h-2.5 rounded-full ${accentBg}`} />
      </div>
    </div>
  );
}

interface PhoneScreenScrollerProps {
  product: FeaturedProduct;
  isActive: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  onComplete: () => void;
}

function PhoneScreenScroller({
  product,
  isActive,
  isPaused,
  reducedMotion,
  onComplete,
}: PhoneScreenScrollerProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const rippleOuterRef = useRef<HTMLDivElement>(null);
  const rippleInnerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const isPausedRef = useRef(isPaused);
  const onCompleteRef = useRef(onComplete);

  isPausedRef.current = isPaused;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const hand = handRef.current;
    const rippleOuter = rippleOuterRef.current;
    const rippleInner = rippleInnerRef.current;
    if (!viewport || !track) return;

    timelineRef.current?.kill();
    timelineRef.current = null;
    gsap.set(track, { y: 0 });
    if (hand) {
      gsap.set(hand, { x: 34, y: 110, scale: 1, rotation: 0, opacity: 0 });
    }
    if (rippleOuter) gsap.set(rippleOuter, { scale: 0.5, opacity: 0 });
    if (rippleInner) gsap.set(rippleInner, { scale: 0.4, opacity: 0 });

    if (!isActive || reducedMotion) return;

    const rafId = requestAnimationFrame(() => {
      const maxScroll = Math.max(0, track.scrollHeight - viewport.clientHeight);
      if (maxScroll <= 0) return;

      const tl = gsap.timeline({
        paused: isPausedRef.current,
        onComplete: () => {
          onCompleteRef.current();
        },
      });

      if (hand && rippleOuter && rippleInner) {
        const flick1Scroll = -maxScroll * 0.54;

        // Smooth, unhurried Flick-and-Coast Stroke 1 (~2.0s)
        tl.set(hand, { x: 34, y: 110, scale: 1, rotation: -3, opacity: 0 })
          .set([rippleOuter, rippleInner], { scale: 0.55, opacity: 0 })
          .to(hand, { opacity: 0.9, duration: 0.22, ease: 'sine.out' })
          .to(rippleOuter, { scale: 1.3, opacity: 0.48, duration: 0.3, ease: 'sine.out' }, '<')
          .to(rippleInner, { scale: 1.0, opacity: 0.68, duration: 0.26, ease: 'sine.out' }, '<')
          .to(hand, { y: -74, rotation: -8, duration: 0.72, ease: 'power2.out' })
          .to(track, { y: flick1Scroll, duration: 1.65, ease: 'power2.out' }, '<')
          .to([hand, rippleOuter, rippleInner], { opacity: 0, duration: 0.3, ease: 'sine.in' }, '-=0.95')
          .to({}, { duration: 0.4 });

        // Smooth, unhurried Flick-and-Coast Stroke 2 (~2.0s)
        tl.set(hand, { x: 34, y: 110, scale: 1, rotation: -3, opacity: 0 })
          .set([rippleOuter, rippleInner], { scale: 0.55, opacity: 0 })
          .to(hand, { opacity: 0.9, duration: 0.22, ease: 'sine.out' })
          .to(rippleOuter, { scale: 1.3, opacity: 0.48, duration: 0.3, ease: 'sine.out' }, '<')
          .to(rippleInner, { scale: 1.0, opacity: 0.68, duration: 0.26, ease: 'sine.out' }, '<')
          .to(hand, { y: -74, rotation: -8, duration: 0.72, ease: 'power2.out' })
          .to(track, { y: -maxScroll, duration: 1.65, ease: 'power2.out' }, '<')
          .to([hand, rippleOuter, rippleInner], { opacity: 0, duration: 0.3, ease: 'sine.in' }, '-=0.95')
          .to({}, { duration: 0.4 });

        // Smooth Horizontal Left-Swipe Gesture (~0.75s) synced with 3D carousel rotation
        tl.set(hand, { x: 82, y: 136, scale: 1, rotation: -3, opacity: 0 })
          .set([rippleOuter, rippleInner], { scale: 0.55, opacity: 0 })
          .to(hand, { opacity: 0.9, duration: 0.18, ease: 'sine.out' })
          .to(rippleOuter, { scale: 1.25, opacity: 0.48, duration: 0.24, ease: 'sine.out' }, '<')
          .to(rippleInner, { scale: 1.0, opacity: 0.68, duration: 0.2, ease: 'sine.out' }, '<')
          .to(hand, { x: -82, rotation: -10, duration: 0.52, ease: 'sine.inOut' })
          .to([hand, rippleOuter, rippleInner], { opacity: 0, duration: 0.2, ease: 'sine.in' });
      } else {
        tl.to(track, {
          y: -maxScroll,
          duration: 4.6,
          ease: 'sine.inOut',
        });
      }

      timelineRef.current = tl;
    });

    return () => {
      cancelAnimationFrame(rafId);
      timelineRef.current?.kill();
      timelineRef.current = null;
    };
  }, [isActive, reducedMotion]);

  useEffect(() => {
    if (!timelineRef.current) return;
    if (isPaused) {
      timelineRef.current.pause();
    } else {
      timelineRef.current.play();
    }
  }, [isPaused]);

  const showVirtualHand = isActive && !isPaused && !reducedMotion;

  return (
    <div ref={viewportRef} className="absolute inset-x-0 top-[36px] bottom-0 overflow-hidden bg-white">
      <div ref={trackRef} className="relative z-0 flex flex-col w-full will-change-transform">
        <DistinctProductMobileUI product={product} />
      </div>

      {/* Synchronized Virtual Hand Touch Gesture Overlay */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300 ${
          showVirtualHand ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        <div ref={handRef} className="relative will-change-transform">
          {/* Concentric Touch-Ripple Rings at Contact Point */}
          <div
            ref={rippleOuterRef}
            className="absolute -top-4 -left-4 w-8 h-8 rounded-full border border-[#DC2626]/70 bg-[#DC2626]/10 will-change-transform"
          />
          <div
            ref={rippleInnerRef}
            className="absolute -top-2.5 -left-2.5 w-5 h-5 rounded-full border border-[#2563EB]/80 bg-[#2563EB]/15 will-change-transform"
          />
          {/* Minimalist Touch Pointer Hand SVG with Soft Drop Shadow */}
          <svg
            width="36"
            height="42"
            viewBox="0 0 36 42"
            fill="none"
            className="-translate-x-2 -translate-y-1 drop-shadow-[0_8px_16px_rgba(15,23,42,0.28)]"
          >
            <path
              d="M11.5 3.5C11.5 2.12 12.62 1 14 1C15.38 1 16.5 2.12 16.5 3.5V16.2C17.2 15.65 18.08 15.35 19 15.35C20.22 15.35 21.3 15.95 21.95 16.88C22.65 16.38 23.5 16.1 24.4 16.1C25.7 16.1 26.85 16.75 27.52 17.75C28.18 17.4 28.94 17.2 29.75 17.2C32.1 17.2 34 19.1 34 21.45V27.5C34 34.4 28.4 40 21.5 40H17.5C13.4 40 9.65 37.75 7.7 34.15L3.35 26.1C2.68 24.86 3.12 23.31 4.35 22.62C5.52 21.97 7 22.34 7.73 23.46L11.5 29.2V3.5Z"
              fill="rgba(255, 255, 255, 0.94)"
              stroke="rgba(15, 23, 42, 0.72)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="4.5" r="1.6" fill="#2563EB" fillOpacity="0.9" />
          </svg>
        </div>
      </div>
    </div>
  );
}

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

  const carouselItems: Circular3DCarouselItem[] = FEATURED_PRODUCTS.map((product) => ({
    id: product.key,
    title: product.title,
    accentColor: product.accentColor,
    renderCard: (isFront: boolean, controls: Circular3DCarouselCardControls) => (
      <div className="relative w-[290px] sm:w-[320px] h-[465px] sm:h-[495px] mx-auto" style={{ transformStyle: 'preserve-3d' }}>
        {/* Dynamic Ambient Ground Contact Shadow */}
        <div
          className={`pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-[84%] h-7 rounded-full blur-md transition-all duration-300 ${
            isFront ? 'scale-100 opacity-85' : 'scale-75 opacity-45'
          }`}
          style={{
            background: 'radial-gradient(ellipse at center, rgba(15,23,42,0.34) 0%, rgba(15,23,42,0.12) 48%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        {/* 3D Extruded Titanium / Slate-Navy Side Depth Layers (visible on angled phones) */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[46px] bg-slate-900 border border-slate-700/80"
          style={{ transform: 'translateZ(-10px)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-[46px] bg-slate-800 border border-slate-600/70"
          style={{ transform: 'translateZ(-5px)' }}
          aria-hidden="true"
        />

        {/* Hardware Side Buttons: Mute + Volume (Left) & Power (Right) */}
        <div
          className="pointer-events-none absolute -left-[6px] top-[96px] w-[3px] h-[20px] rounded-l-sm bg-gradient-to-b from-slate-400 to-slate-700"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-[6px] top-[132px] w-[3px] h-[38px] rounded-l-sm bg-gradient-to-b from-slate-400 to-slate-700"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-[6px] top-[180px] w-[3px] h-[38px] rounded-l-sm bg-gradient-to-b from-slate-400 to-slate-700"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-[6px] top-[146px] w-[3px] h-[54px] rounded-r-sm bg-gradient-to-b from-slate-400 to-slate-700"
          aria-hidden="true"
        />

        {/* 4px Metallic Outer Rim + Crisp Inner Black Screen Bezel */}
        <div
          className={`relative w-full h-full rounded-[46px] p-[4px] bg-gradient-to-br from-slate-500 via-slate-800 to-slate-950 transition-all duration-300 ${
            isFront
              ? 'shadow-[0_30px_65px_-16px_rgba(15,23,42,0.34),0_12px_28px_-10px_rgba(37,99,235,0.16)]'
              : 'shadow-[0_18px_40px_-14px_rgba(15,23,42,0.22)] opacity-95'
          }`}
        >
          <div className="relative w-full h-full rounded-[42px] p-[7px] bg-slate-950">
            <div className="relative w-full h-full rounded-[35px] overflow-hidden bg-white font-sans">
              {/* Solid Top Status Bar (36px safe-area) & Dynamic Island */}
              <div className="pointer-events-none absolute top-0 inset-x-0 h-[36px] z-20 px-4 bg-white/95 backdrop-blur-md border-b border-slate-100 flex items-center justify-between">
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

              {/* Scrolling App UI starting cleanly below the 36px Status Bar */}
              <PhoneScreenScroller
                product={product}
                isActive={isFront}
                isPaused={controls.isPaused}
                reducedMotion={reducedMotion}
                onComplete={controls.onScrollComplete}
              />

              {/* Diagonal Screen Glass Reflection Sheen */}
              <div
                className="pointer-events-none absolute inset-0 z-30 rounded-[35px]"
                style={{
                  background: 'linear-gradient(125deg, rgba(255,255,255,0.22) 0%, transparent 45%)',
                }}
                aria-hidden="true"
              />

              {/* Bottom Home Indicator */}
              <div
                className="pointer-events-none absolute bottom-1.5 inset-x-0 z-20 flex justify-center"
                aria-hidden="true"
              >
                <div className="w-24 h-1 rounded-full bg-slate-900/35 backdrop-blur-xs" />
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  }));

  return (
    <div ref={rootRef} className="min-h-[540px] sm:min-h-[600px] pt-4 sm:pt-8 pb-10 sm:pb-16 space-y-6 sm:space-y-8 relative">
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
            Spin through our 4 core solutions in 3D, or expand any phone to explore its full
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
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl"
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
