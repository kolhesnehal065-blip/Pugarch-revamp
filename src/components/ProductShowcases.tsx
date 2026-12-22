'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Layers,
  MapPin,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Trees,
  X,
} from 'lucide-react';
import { PRODUCT_TILES, ProductTile, PrototypeKey, RouteKey } from '../data/pugarchData';
import {
  Circular3DCarousel,
  Circular3DCarouselCardControls,
  Circular3DCarouselItem,
} from './Circular3DCarousel';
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

interface LaptopProductScreenProps {
  product: FeaturedProduct;
  isActive: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  onComplete: () => void;
}

function LaptopProductScreen({
  product,
  isActive,
  isPaused,
  reducedMotion,
  onComplete,
}: LaptopProductScreenProps) {
  const screenRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const isPausedRef = useRef(isPaused);
  const onCompleteRef = useRef(onComplete);

  isPausedRef.current = isPaused;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const root = screenRef.current;
    if (!root) return;

    timelineRef.current?.kill();
    timelineRef.current = null;

    if (!isActive || reducedMotion || product.uiKind === 'fsm') return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: isPausedRef.current,
        onComplete: () => {
          onCompleteRef.current();
        },
      });

      const progressEl = root.querySelector('[data-demo-progress]');
      const cards = root.querySelectorAll('[data-demo-card]');
      const bars = root.querySelectorAll('[data-demo-bar]');
      const routePath = root.querySelector<SVGPathElement>('[data-demo-route]');
      const nodes = root.querySelectorAll('[data-demo-node]');
      const scanBeam = root.querySelector('[data-demo-scan]');
      const badge = root.querySelector('[data-demo-badge]');

      if (progressEl) {
        gsap.set(progressEl, { scaleX: 0, transformOrigin: 'left center' });
        tl.to(progressEl, { scaleX: 1, duration: 5.2, ease: 'none' }, 0);
      } else {
        tl.to({}, { duration: 5.2 }, 0);
      }

      if (cards.length > 0) {
        tl.fromTo(
          cards,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.12, ease: 'power3.out' },
          0.1
        );
      }

      if (bars.length > 0) {
        tl.fromTo(
          bars,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.9, stagger: 0.14, ease: 'expo.out' },
          0.35
        );
      }

      if (routePath) {
        const len = routePath.getTotalLength?.() || 180;
        gsap.set(routePath, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(routePath, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 0.3);
      }

      if (nodes.length > 0) {
        tl.fromTo(
          nodes,
          { scale: 0, opacity: 0, transformOrigin: 'center center' },
          { scale: 1, opacity: 1, duration: 0.4, stagger: 0.25, ease: 'back.out(2)' },
          0.45
        );
      }

      if (scanBeam) {
        tl.fromTo(
          scanBeam,
          { y: -26, opacity: 0.2 },
          { y: 26, opacity: 0.95, duration: 1.15, repeat: 2, yoyo: true, ease: 'sine.inOut' },
          0.35
        );
      }

      if (badge) {
        tl.fromTo(
          badge,
          { scale: 0.9, opacity: 0.6 },
          { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.8)' },
          1.35
        );
      }

      timelineRef.current = tl;
    }, root);

    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      ctx.revert();
    };
  }, [isActive, reducedMotion, product.uiKind]);

  useEffect(() => {
    if (!timelineRef.current) return;
    if (isPaused) {
      timelineRef.current.pause();
    } else {
      timelineRef.current.play();
    }
  }, [isPaused]);

  const isRed = product.accentColor === '#DC2626';
  const accentText = isRed ? 'text-[#DC2626]' : 'text-[#2563EB]';
  const accentBg = isRed ? 'bg-[#DC2626]' : 'bg-[#2563EB]';
  const accentSoft = isRed ? 'bg-red-50/80 border-red-200/70' : 'bg-blue-50/80 border-blue-200/70';

  return (
    <div
      ref={screenRef}
      className="relative w-full h-full bg-[#FFFDFA] flex flex-col overflow-hidden select-none"
    >
      {/* Minimal Workspace Grid */}
      <div className="flex-1 grid grid-cols-12 min-h-0">
        {/* Compact Left Navigation Rail */}
        <div className="col-span-3 border-r border-slate-200/80 bg-[#F8FAFC] p-2.5 sm:p-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${accentBg}`} />
              <span className="font-jakarta text-[10px] sm:text-[11px] font-bold text-slate-900 truncate">
                {product.uiKind === 'fsm'
                  ? 'FieldPulse'
                  : product.uiKind === 'facility'
                    ? 'FacilityOps'
                    : product.uiKind === 'ems'
                      ? 'PugArch EMS'
                      : 'VanRakshak'}
              </span>
            </div>
            <div className="text-[8.5px] font-mono text-slate-400 mt-0.5 uppercase tracking-wider truncate">
              {product.badge}
            </div>

            <div className="mt-3 space-y-1">
              {product.tags.slice(0, 3).map((tag, i) => (
                <div
                  key={tag}
                  className={`px-2 py-1 rounded-md text-[9px] font-medium truncate ${i === 0
                    ? 'bg-white text-slate-900 border border-slate-200/90 shadow-2xs'
                    : 'text-slate-500'
                    }`}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200/70">
            <div className="inline-flex items-center gap-1 text-[8.5px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-full px-2 py-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Synced</span>
            </div>
          </div>
        </div>

        {/* Main Animated Product Canvas */}
        <div className="col-span-9 p-2.5 sm:p-3.5 flex flex-col justify-between gap-2 bg-[#FFFDFA] min-h-0">
          {product.uiKind === 'fsm' && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                    Live Beat Telemetry
                  </div>
                  <div className="font-jakarta text-xs sm:text-sm font-bold text-slate-900">
                    Wardha Beat 04 · 18 / 22 Outlets
                  </div>
                </div>
                <span
                  data-demo-badge
                  className={`px-2 py-0.5 rounded-full text-[9px] font-semibold text-white ${accentBg}`}
                >
                  82% Done
                </span>
              </div>

              <div className="grid grid-cols-12 gap-2 flex-1 min-h-0">
                {/* Animated SVG Route Map */}
                <div
                  data-demo-card
                  className="col-span-7 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-2 relative overflow-hidden flex items-center justify-center"
                >
                  <svg viewBox="0 0 200 105" className="w-full h-full">
                    <path
                      d="M 18 82 Q 62 20, 102 55 T 182 24"
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    <path
                      data-demo-route
                      d="M 18 82 Q 62 20, 102 55 T 182 24"
                      fill="none"
                      stroke="#DC2626"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle data-demo-node cx="18" cy="82" r="4.5" fill="#1A1115" />
                    <circle data-demo-node cx="102" cy="55" r="4.5" fill="#DC2626" />
                    <circle data-demo-node cx="182" cy="24" r="5" fill="#10B981" />
                  </svg>
                  <span className="absolute bottom-1.5 left-2 text-[8.5px] font-mono text-slate-500">
                    GPS Route · 1.8 km next
                  </span>
                </div>

                {/* Live Feed Cards */}
                <div className="col-span-5 flex flex-col justify-between gap-1.5">
                  <div
                    data-demo-card
                    className={`rounded-xl border p-2 ${accentSoft}`}
                  >
                    <div className="text-[8.5px] font-medium text-slate-600">Today&apos;s Sales</div>
                    <div className="font-jakarta text-sm font-extrabold text-slate-900 tabular-nums">
                      ₹1.42L
                    </div>
                    <div className="w-full h-1 rounded-full bg-white mt-1.5 overflow-hidden">
                      <div data-demo-bar className={`h-full w-[82%] rounded-full ${accentBg}`} />
                    </div>
                  </div>
                  <div
                    data-demo-card
                    className="rounded-xl border border-slate-200/80 bg-white p-2 flex items-center justify-between"
                  >
                    <div className="min-w-0">
                      <div className="text-[9.5px] font-semibold text-slate-900 truncate">
                        Vidarbha AgroMart
                      </div>
                      <div className="text-[8px] text-slate-500">GPS Check-in · 12m</div>
                    </div>
                    <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                  </div>
                </div>
              </div>
            </>
          )}

          {product.uiKind === 'facility' && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                    Mumbai Tech Park · Tower B
                  </div>
                  <div className="font-jakarta text-xs sm:text-sm font-bold text-slate-900">
                    Active SLA Compliance · 99.1%
                  </div>
                </div>
                <span
                  data-demo-badge
                  className="px-2 py-0.5 rounded-full text-[9px] font-semibold text-white bg-[#2563EB]"
                >
                  On Track
                </span>
              </div>

              <div data-demo-card className={`rounded-xl border p-2.5 ${accentSoft}`}>
                <div className="flex items-center justify-between text-[9px] font-medium text-slate-700">
                  <span>348 Assets Monitored · 86 Staff On-Site</span>
                  <span className="font-bold tabular-nums text-slate-900">99%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white mt-1.5 overflow-hidden">
                  <div data-demo-bar className="h-full w-[99%] rounded-full bg-[#2563EB]" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
                <div
                  data-demo-card
                  className="rounded-xl border border-slate-200/80 bg-white p-2 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9.5px] font-semibold text-slate-900">HVAC Chiller #04</span>
                    <span className="text-[8px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">
                      Healthy
                    </span>
                  </div>
                  <div className="text-[8.5px] text-slate-500">10:30 AM · Auto-Audit OK</div>
                </div>
                <div
                  data-demo-card
                  className="rounded-xl border border-slate-200/80 bg-white p-2 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9.5px] font-semibold text-slate-900">DG Set #02</span>
                    <span className="text-[8px] px-1.5 py-0.5 rounded bg-blue-50 text-[#2563EB] font-semibold">
                      3 Open
                    </span>
                  </div>
                  <div className="text-[8.5px] text-slate-500">Preventive Schedule Ready</div>
                </div>
              </div>
            </>
          )}

          {product.uiKind === 'ems' && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                    Biometric Attendance &amp; Roster
                  </div>
                  <div className="font-jakarta text-xs sm:text-sm font-bold text-slate-900">
                    AI Face-ID · 99.4% Match
                  </div>
                </div>
                <span
                  data-demo-badge
                  className="px-2 py-0.5 rounded-full text-[9px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200"
                >
                  Verified
                </span>
              </div>

              <div className="grid grid-cols-12 gap-2 flex-1 min-h-0">
                {/* Animated Face-ID Scanner */}
                <div
                  data-demo-card
                  className="col-span-5 rounded-xl border border-slate-200/80 bg-slate-950 p-2 relative overflow-hidden flex flex-col items-center justify-center"
                >
                  <ScanFace className="w-9 h-9 text-slate-200 stroke-[1.5]" />
                  <div
                    data-demo-scan
                    className="absolute inset-x-3 h-[2px] bg-gradient-to-r from-transparent via-[#DC2626] to-transparent shadow-[0_0_8px_#DC2626]"
                  />
                  <span className="mt-1.5 text-[8px] font-mono text-slate-300">
                    100m Geofence OK
                  </span>
                </div>

                {/* Shift Bars */}
                <div className="col-span-7 flex flex-col justify-between gap-1.5">
                  <div
                    data-demo-card
                    className="rounded-xl border border-slate-200/80 bg-white p-2 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[9px]">
                      <span className="font-semibold text-slate-800">On Time</span>
                      <span className="font-bold tabular-nums text-slate-900">136 / 162</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div data-demo-bar className="h-full w-[84%] rounded-full bg-[#DC2626]" />
                    </div>
                  </div>
                  <div
                    data-demo-card
                    className="rounded-xl border border-slate-200/80 bg-white p-2 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-1.5">
                      <Activity className={`w-3.5 h-3.5 ${accentText}`} />
                      <span className="text-[9px] font-semibold text-slate-800">
                        Payroll Export Ready
                      </span>
                    </div>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              </div>
            </>
          )}

          {product.uiKind === 'forest' && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                    Pench Range · Beat 04
                  </div>
                  <div className="font-jakarta text-xs sm:text-sm font-bold text-slate-900">
                    Patrol Distance · 14.6 km
                  </div>
                </div>
                <span
                  data-demo-badge
                  className="px-2 py-0.5 rounded-full text-[9px] font-semibold text-white bg-[#2563EB]"
                >
                  Offline OK
                </span>
              </div>

              <div className="grid grid-cols-12 gap-2 flex-1 min-h-0">
                <div
                  data-demo-card
                  className="col-span-7 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-2 relative overflow-hidden flex items-center justify-center"
                >
                  <svg viewBox="0 0 200 100" className="w-full h-full">
                    <path
                      d="M 22 75 C 55 25, 110 85, 145 35 S 178 45, 184 22"
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    <path
                      data-demo-route
                      d="M 22 75 C 55 25, 110 85, 145 35 S 178 45, 184 22"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle data-demo-node cx="22" cy="75" r="4" fill="#2563EB" />
                    <circle data-demo-node cx="105" cy="60" r="4" fill="#2563EB" />
                    <circle data-demo-node cx="184" cy="22" r="4.5" fill="#10B981" />
                  </svg>
                  <span className="absolute bottom-1.5 left-2 text-[8.5px] font-mono text-slate-500">
                    KML Topo Cached
                  </span>
                </div>

                <div className="col-span-5 flex flex-col justify-between gap-1.5">
                  <div data-demo-card className={`rounded-xl border p-2 ${accentSoft}`}>
                    <div className="text-[8.5px] font-medium text-slate-600">Checkpoints</div>
                    <div className="font-jakarta text-sm font-extrabold text-slate-900 tabular-nums">
                      10 / 12
                    </div>
                    <div className="w-full h-1 rounded-full bg-white mt-1.5 overflow-hidden">
                      <div data-demo-bar className="h-full w-[84%] rounded-full bg-[#2563EB]" />
                    </div>
                  </div>
                  <div
                    data-demo-card
                    className="rounded-xl border border-slate-200/80 bg-white p-2 flex items-center justify-between"
                  >
                    <span className="text-[9px] font-semibold text-slate-800 truncate">
                      4 Sighting Logs
                    </span>
                    <Trees className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Minimal Video Playback Timeline Bar */}
      <div className="h-[2.5px] w-full bg-slate-200/80 shrink-0">
        <div
          data-demo-progress
          className={`h-full w-full ${accentBg}`}
          style={{ transform: isActive && !reducedMotion ? 'scaleX(0)' : 'scaleX(1)' }}
        />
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
  const [isInView, setIsInView] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEnteredView(true);
        }
      },
      { rootMargin: '350px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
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
      <div
        className="relative w-full h-full mx-auto flex flex-col justify-end transition-transform duration-500"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Soft Floating Ground Shadow */}
        <div
          className={`pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 w-[90%] h-7 rounded-full blur-xl transition-all duration-500 ${isFront ? 'scale-100 opacity-85' : 'scale-75 opacity-40'
            }`}
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(10,12,18,0.45) 0%, rgba(10,12,18,0.16) 52%, transparent 78%)',
          }}
          aria-hidden="true"
        />

        {/* Sleek Floating Tablet Frame (Uniform Rounded Aluminum Rim + Glass Bezel) */}
        <div
          className={`product-tablet-card group/tablet relative w-full flex-1 min-h-0 rounded-[22px] sm:rounded-[28px] p-[2.5px] bg-gradient-to-b from-[#646B7A] via-[#2F3542] to-[#1A1D24] transition-all duration-500 ${isFront
            ? '-translate-y-2 shadow-[0_32px_68px_-14px_rgba(10,12,18,0.55),0_12px_28px_-8px_rgba(100,27,52,0.14)]'
            : 'shadow-[0_18px_38px_-12px_rgba(10,12,18,0.32)] opacity-95'
            }`}
        >
          {/* Tablet Inner Glass Bezel */}
          <div className="relative w-full h-full rounded-[20px] sm:rounded-[26px] p-[7px] sm:p-[9px] bg-[#0B0C10] flex flex-col ring-1 ring-white/10">
            {/* Subtle Top Bezel Front Camera Sensor */}
            <div
              className="pointer-events-none absolute top-[3px] sm:top-[4px] left-1/2 -translate-x-1/2 z-30 flex items-center gap-1"
              aria-hidden="true"
            >
              <span className="w-1 h-1 rounded-full bg-[#1F2430] ring-1 ring-white/10" />
            </div>

            {/* Full-Bleed Tablet Screen Viewport */}
            <div className="relative flex-1 rounded-[13px] sm:rounded-[17px] overflow-hidden bg-[#050505] flex flex-col ring-1 ring-white/10">
              {/* Animated Website / Product Demo */}
              <div className="relative flex-1 min-h-0">
                {!hasEnteredView ? (
                  <div className="w-full h-full bg-[#070912]" />
                ) : product.uiKind === 'fsm' ? (
                  <AgencyLaptopSite
                    isActive={isFront}
                    isPaused={controls.isPaused || !isInView}
                    reducedMotion={reducedMotion}
                    onComplete={controls.onScrollComplete}
                  />
                ) : product.uiKind === 'facility' ? (
                  <LuxonnLaptopSite
                    isActive={isFront}
                    isPaused={controls.isPaused || !isInView}
                    reducedMotion={reducedMotion}
                    onComplete={controls.onScrollComplete}
                  />
                ) : product.uiKind === 'ems' ? (
                  <BasilicoLaptopSite
                    isActive={isFront}
                    isPaused={controls.isPaused || !isInView}
                    reducedMotion={reducedMotion}
                    onComplete={controls.onScrollComplete}
                  />
                ) : product.uiKind === 'forest' ? (
                  <NorthlineLaptopSite
                    isActive={isFront}
                    isPaused={controls.isPaused || !isInView}
                    reducedMotion={reducedMotion}
                    onComplete={controls.onScrollComplete}
                  />
                ) : (
                  <LaptopProductScreen
                    product={product}
                    isActive={isFront}
                    isPaused={controls.isPaused || !isInView}
                    reducedMotion={reducedMotion}
                    onComplete={controls.onScrollComplete}
                  />
                )}
              </div>

              {/* Subtle Diagonal Glass Screen Reflection */}
              <div
                className="pointer-events-none absolute inset-0 z-20"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(255,255,255,0.08) 0%, transparent 38%)',
                }}
                aria-hidden="true"
              />
            </div>

            {/* Subtle Bottom Tablet Home Indicator Bar */}
            <div
              className="pointer-events-none absolute bottom-[2.5px] sm:bottom-[3.5px] left-1/2 -translate-x-1/2 w-12 sm:w-16 h-[2.5px] rounded-full bg-white/25"
              aria-hidden="true"
            />
          </div>

          {/* Hover Side-by-Side Detail Panel (only when tablet is centered) */}
          {isFront && (() => {
            const SOLUTION_DETAILS: Record<string, { title: string; subtitle: string; bullets: string[] }> = {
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
            const detail = SOLUTION_DETAILS[product.uiKind];
            const isLeftPanel = product.uiKind === 'fsm';
            return (
              <div
                className={`hidden lg:flex items-stretch absolute -inset-y-4 z-40 pointer-events-none opacity-0 group-hover/tablet:pointer-events-auto group-hover/tablet:opacity-100 group-hover/tablet:translate-x-0 transition-all duration-300 ease-out ${
                  isLeftPanel
                    ? 'right-full pr-4 -translate-x-2'
                    : 'left-full pl-4 translate-x-2'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-[460px] xl:w-[560px] rounded-2xl bg-[#141115]/96 backdrop-blur-xl border border-[#D8B48A]/35 shadow-[0_32px_80px_-16px_rgba(10,12,18,0.65)] flex flex-col justify-between overflow-hidden text-[#FFFDFA]">
                  {/* Top Accent Bar */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#D8B48A] via-[#9E7D56] to-[#641B34] shrink-0" />

                  <div className="p-5 xl:p-6 flex-1 flex flex-col justify-between min-h-0">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-[#D8B48A]/40 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#D8B48A]">
                          {product.badge}
                        </span>
                        <span className="text-[10px] font-mono text-[#D8B48A]/75 uppercase tracking-[0.2em]">
                          Capabilities
                        </span>
                      </div>

                      <div>
                        <h3 className="font-jakarta text-xl xl:text-2xl font-bold text-[#FFFDFA] leading-snug tracking-tight">
                          {detail ? detail.title : product.title}
                        </h3>
                        <p className="text-xs xl:text-sm text-[#C8BEB8] leading-relaxed mt-2">
                          {detail ? detail.subtitle : product.description}
                        </p>
                      </div>

                      <div className="w-12 h-[1px] bg-[#D8B48A]/40" />

                      {detail ? (
                        <ul className="space-y-2">
                          {detail.bullets.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-xs xl:text-[13px] text-[#EDE6E0] leading-snug">
                              <span className="mt-0.5 w-4 h-4 rounded-full bg-[#D8B48A]/20 text-[#D8B48A] flex items-center justify-center text-[10px] font-bold shrink-0">
                                ✓
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {product.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-md bg-white/10 border border-white/15 text-[10px] font-medium text-[#EDE6E0]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold text-[#D8B48A] shrink-0">
                      <span>Click tablet to inspect full demo</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    ),
  }));

  return (
    <div ref={rootRef} className="min-h-[540px] sm:min-h-[600px] pt-4 sm:pt-8 pb-10 sm:pb-16 space-y-6 sm:space-y-8 relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <StaggerReveal className="max-w-2xl" stagger={0.12}>
          <div data-reveal className="text-xs font-mono font-semibold text-[#641B34] tracking-wider uppercase">
            {sectionLabel}
          </div>
          <SplitHeadline
            as="h2"
            mode="words"
            className="font-display font-extrabold text-3xl sm:text-5xl text-[#1A1115] mt-2 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Our{' '}
            <span ref={headlineLineRef} className="font-script font-bold text-[#641B34] text-[1.16em] leading-[0.88] inline-block pr-1">
              Products.
            </span>
          </SplitHeadline>
          <p data-reveal className="text-sm sm:text-base text-[#5B4E53] mt-3 leading-relaxed">
            Explore our 4 core solutions, or click any tablet to inspect its full
            capabilities and interactive sandbox.
          </p>
        </StaggerReveal>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#641B34]/8 border border-[#641B34]/20 text-[#641B34] text-xs font-mono font-semibold self-start md:self-auto whitespace-nowrap shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-[#641B34]" aria-hidden="true" />
          <span>4 Interactive Product Demos</span>
        </div>
      </div>

      {/* 3D Circular Cylinder Carousel */}
      <div className="[&:has(.group\/tablet:hover)_.product-tablet-card:not(:hover)]:blur-[10px] [&:has(.group\/tablet:hover)_.product-tablet-card:not(:hover)]:opacity-35">
        <Circular3DCarousel
          items={carouselItems}
          onSelectFront={(idx) => setSelectedProduct(FEATURED_PRODUCTS[idx])}
          reducedMotion={reducedMotion}
          ariaLabel="Our Products 3D Circular Carousel"
        />
      </div>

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
