'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileText,
  Home,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  User,
  Wifi,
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
  const accentText = isRed ? 'text-[#B91C1C]' : 'text-[#1D4ED8]';
  const accentSoft = isRed ? 'bg-red-50/90 border-red-200' : 'bg-blue-50/90 border-blue-200';
  const accentBar = isRed ? 'bg-[#DC2626]' : 'bg-[#2563EB]';

  const screensByKind: Record<
    FeaturedProduct['uiKind'],
    {
      appName: string;
      userInitials: string;
      contextLine: string;
      statusPill: string;
      heroLabel: string;
      heroMetric: string;
      heroBadge: string;
      progressPct: number;
      heroSub: string;
      miniMetrics: { label: string; value: string }[];
      quickActions: { label: string; kind: 'pin' | 'clip' | 'file' | 'shield' }[];
      feedTitle: string;
      items: {
        initials: string;
        title: string;
        meta: string;
        status: string;
        tone: 'emerald' | 'blue' | 'amber' | 'slate';
      }[];
      nextCardTitle: string;
      nextCardHeading: string;
      nextCardMeta: string;
      nextCardCta: string;
    }
  > = {
    fsm: {
      appName: 'FieldPulse',
      userInitials: 'RM',
      contextLine: 'Rohan Mehta · Wardha Beat 04',
      statusPill: 'GPS Live',
      heroLabel: "Today's Beat Progress",
      heroMetric: '18 / 22',
      heroBadge: '82% Done',
      progressPct: 82,
      heroSub: 'Outlets covered · Offline queue synced',
      miniMetrics: [
        { label: 'Sales', value: '₹1.42L' },
        { label: 'Orders', value: '14' },
        { label: 'Claims', value: '₹2.4k' },
      ],
      quickActions: [
        { label: 'Check-In', kind: 'pin' },
        { label: 'New Order', kind: 'clip' },
        { label: 'Expense', kind: 'file' },
        { label: 'SOS Alert', kind: 'shield' },
      ],
      feedTitle: 'Recent Outlet Visits',
      items: [
        {
          initials: 'MD',
          title: 'Mahalaxmi Distributors',
          meta: '10:42 AM · Order #4092 · ₹42,800',
          status: 'Synced',
          tone: 'emerald',
        },
        {
          initials: 'VA',
          title: 'Vidarbha AgroMart',
          meta: '10:15 AM · GPS Check-in (12m)',
          status: 'Verified',
          tone: 'blue',
        },
        {
          initials: 'KK',
          title: 'Kisan Kendra Store',
          meta: '09:38 AM · Stock Audit + Photo',
          status: 'Done',
          tone: 'slate',
        },
      ],
      nextCardTitle: 'Next Scheduled Stop',
      nextCardHeading: 'Shree Ganesh Traders · 1.8 km',
      nextCardMeta: 'Due 11:30 AM · ₹18,500 collection pending',
      nextCardCta: 'Start Route',
    },
    facility: {
      appName: 'FacilityOps',
      userInitials: 'TB',
      contextLine: 'Mumbai Tech Park · Tower B',
      statusPill: 'Shift 1',
      heroLabel: 'Active SLA Compliance',
      heroMetric: '99.1%',
      heroBadge: 'On Track',
      progressPct: 99,
      heroSub: '348 assets monitored · 86 staff on-site',
      miniMetrics: [
        { label: 'On-Site', value: '86' },
        { label: 'Assets OK', value: '348' },
        { label: 'Tickets', value: '3 Open' },
      ],
      quickActions: [
        { label: 'Scan QR', kind: 'shield' },
        { label: 'Ticket', kind: 'clip' },
        { label: 'Audit', kind: 'file' },
        { label: 'Zone Map', kind: 'pin' },
      ],
      feedTitle: 'Live Work Orders',
      items: [
        {
          initials: 'HV',
          title: 'HVAC Chiller Unit #04',
          meta: '10:30 AM · Check OK',
          status: 'Healthy',
          tone: 'emerald',
        },
        {
          initials: 'F7',
          title: 'Floor 7 Restroom Audit',
          meta: '10:05 AM · Checklist 12/12',
          status: 'Passed',
          tone: 'blue',
        },
        {
          initials: 'G2',
          title: 'Gate 2 Card Reader',
          meta: '09:48 AM · Ticket #1904',
          status: 'Assigned',
          tone: 'amber',
        },
      ],
      nextCardTitle: 'Scheduled Maintenance',
      nextCardHeading: 'DG Set #02 Oil & Load Test',
      nextCardMeta: 'Today 02:00 PM · Assigned to Vikram S.',
      nextCardCta: 'View Checklist',
    },
    ems: {
      appName: 'Workforce360',
      userInitials: 'HQ',
      contextLine: 'Nagpur HQ · Shift A Roster',
      statusPill: 'Face-ID On',
      heroLabel: 'Shift Attendance',
      heroMetric: '142 / 144',
      heroBadge: '98.6%',
      progressPct: 98,
      heroSub: 'Verified via Face-ID & Geofence',
      miniMetrics: [
        { label: 'On Time', value: '136' },
        { label: 'Field', value: '24' },
        { label: 'On Leave', value: '2' },
      ],
      quickActions: [
        { label: 'Face-ID', kind: 'shield' },
        { label: 'Leave', kind: 'file' },
        { label: 'Roster', kind: 'clip' },
        { label: 'Check-In', kind: 'pin' },
      ],
      feedTitle: 'Team Activity',
      items: [
        {
          initials: 'AD',
          title: 'Aarav Deshmukh',
          meta: '08:58 AM · HQ Gate · Face-ID',
          status: 'On Duty',
          tone: 'emerald',
        },
        {
          initials: 'PK',
          title: 'Priya Kulkarni',
          meta: '09:01 AM · Client Visit #208',
          status: 'Field',
          tone: 'blue',
        },
        {
          initials: 'SJ',
          title: 'Sneha Joshi',
          meta: '09:14 AM · Casual Leave (1d)',
          status: 'Pending',
          tone: 'amber',
        },
      ],
      nextCardTitle: 'Action Required',
      nextCardHeading: '2 Expense Claims · ₹4,850',
      nextCardMeta: 'Plus 1 leave request awaiting approval',
      nextCardCta: 'Review Now',
    },
    forest: {
      appName: 'VanRakshak GIS',
      userInitials: 'PR',
      contextLine: 'Pench Range · Beat 11',
      statusPill: 'Offline OK',
      heroLabel: 'Patrol Distance',
      heroMetric: '14.6 km',
      heroBadge: '84% Beat',
      progressPct: 84,
      heroSub: 'KML topo cached · 10/12 checkpoints',
      miniMetrics: [
        { label: 'Beats', value: '12 / 12' },
        { label: 'Sightings', value: '4 Logs' },
        { label: 'Alerts', value: '0' },
      ],
      quickActions: [
        { label: 'KML Map', kind: 'pin' },
        { label: 'Sighting', kind: 'clip' },
        { label: 'Incident', kind: 'shield' },
        { label: 'Sync Log', kind: 'file' },
      ],
      feedTitle: 'Patrol & Sensor Logs',
      items: [
        {
          initials: 'C4',
          title: 'Compartment C-42',
          meta: '07:45 AM · Boundary clear',
          status: 'Verified',
          tone: 'emerald',
        },
        {
          initials: 'W7',
          title: 'Waterhole #07 Cam',
          meta: '07:12 AM · Pugmark geo-tagged',
          status: 'Logged',
          tone: 'blue',
        },
        {
          initials: 'WN',
          title: 'Watchtower North',
          meta: '06:30 AM · Guard relief check-in',
          status: 'On Duty',
          tone: 'slate',
        },
      ],
      nextCardTitle: 'Offline Cache & Sync',
      nextCardHeading: '42 MB Topo Map Ready',
      nextCardMeta: '3 geo-tagged photos queued for upload',
      nextCardCta: 'Sync Queue',
    },
  };

  const data = screensByKind[product.uiKind];

  const statusClasses: Record<'emerald' | 'blue' | 'amber' | 'slate', string> = {
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    blue: 'bg-blue-50 text-blue-800 border-blue-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    slate: 'bg-slate-100 text-slate-800 border-slate-200',
  };

  const renderActionIcon = (kind: 'pin' | 'clip' | 'file' | 'shield') => {
    const cls = `w-4 h-4 ${accentText}`;
    if (kind === 'pin') return <MapPin className={cls} aria-hidden="true" />;
    if (kind === 'clip') return <ClipboardList className={cls} aria-hidden="true" />;
    if (kind === 'file') return <FileText className={cls} aria-hidden="true" />;
    return <ShieldCheck className={cls} aria-hidden="true" />;
  };

  return (
    <div className="px-3.5 pt-4 pb-20 space-y-3 bg-[#F8FAFC] text-slate-900 font-sans antialiased tracking-[-0.01em]">
      {/* Realistic App Top Bar */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl ${accentBg} text-white font-jakarta font-bold text-xs flex items-center justify-center shrink-0 shadow-xs`}
          >
            {data.userInitials}
          </div>
          <div className="min-w-0">
            <div className="font-jakarta font-bold text-[14.5px] leading-tight tracking-[-0.015em] text-slate-900 truncate">
              {data.appName}
            </div>
            <div className="text-[11px] font-medium text-slate-500 truncate mt-0.5">
              {data.contextLine}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10.5px] font-semibold text-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {data.statusPill}
          </span>
          <div className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700">
            <Bell className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Primary KPI Card */}
      <div className={`rounded-2xl p-3.5 border ${accentSoft} shadow-2xs`}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-700">{data.heroLabel}</span>
          <span className={`px-2 py-0.5 rounded-md text-white text-[10.5px] font-semibold ${accentBg}`}>
            {data.heroBadge}
          </span>
        </div>

        <div className="text-[26px] leading-none font-jakarta font-extrabold tracking-[-0.025em] text-slate-900 tabular-nums mt-2">
          {data.heroMetric}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 rounded-full bg-white/90 overflow-hidden mt-2.5 border border-slate-200/60">
          <div
            className={`h-full rounded-full ${accentBar}`}
            style={{ width: `${data.progressPct}%` }}
          />
        </div>

        <div className="text-[11.5px] font-medium text-slate-700 mt-2">{data.heroSub}</div>

        <div className="grid grid-cols-3 gap-1.5 mt-3 pt-2.5 border-t border-slate-200/80">
          {data.miniMetrics.map((m) => (
            <div key={m.label} className="rounded-xl bg-white px-2 py-1.5 text-center border border-slate-200/70">
              <div className="text-[10.5px] font-medium text-slate-600">{m.label}</div>
              <div className="text-xs font-bold text-slate-900 tabular-nums mt-0.5">{m.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-1.5">
        {data.quickActions.map((act) => (
          <div
            key={act.label}
            className="rounded-xl bg-white border border-slate-200/90 py-2 px-1 flex flex-col items-center justify-center gap-1 shadow-2xs"
          >
            <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-200/70 flex items-center justify-center">
              {renderActionIcon(act.kind)}
            </div>
            <span className="text-[10.5px] font-semibold text-slate-800 truncate max-w-full">
              {act.label}
            </span>
          </div>
        ))}
      </div>

      {/* Live Activity Feed */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-jakarta text-[12px] font-semibold tracking-[-0.01em] text-slate-900">
            {data.feedTitle}
          </span>
          <span className={`text-[11px] font-semibold ${accentText}`}>View all</span>
        </div>

        {data.items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-white border border-slate-200/90 p-2.5 shadow-2xs flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-jakarta text-[11px] font-semibold flex items-center justify-center shrink-0">
                {item.initials}
              </div>
              <div className="min-w-0">
                <div className="font-jakarta text-[12px] font-semibold leading-[1.3] tracking-[-0.01em] text-slate-900 truncate">
                  {item.title}
                </div>
                <div className="text-[11px] font-normal leading-[1.35] text-slate-500 tabular-nums truncate mt-0.5">
                  {item.meta}
                </div>
              </div>
            </div>
            <span
              className={`px-2 py-0.5 rounded-md border text-[10.5px] font-semibold tracking-[0.01em] shrink-0 ${statusClasses[item.tone]}`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>

      {/* Actionable Bottom Card */}
      <div className="rounded-2xl bg-slate-900 text-white p-3.5 space-y-1.5 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-[0.01em] text-slate-300">
            {data.nextCardTitle}
          </span>
          <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
        </div>
        <div className="font-jakarta text-[13px] font-semibold leading-snug tracking-[-0.01em]">
          {data.nextCardHeading}
        </div>
        <div className="text-[11.5px] font-normal text-slate-300 leading-snug tabular-nums">
          {data.nextCardMeta}
        </div>
        <div className="pt-1">
          <span
            className={`inline-flex items-center px-3 py-1.5 rounded-lg text-[11px] font-semibold text-white ${accentBg}`}
          >
            {data.nextCardCta} →
          </span>
        </div>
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

      tl.timeScale(1.65);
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
    <div ref={viewportRef} className="absolute inset-x-0 top-[44px] bottom-[56px] overflow-hidden bg-[#F8FAFC]">
      <div ref={trackRef} className="relative z-0 flex flex-col w-full will-change-transform">
        <DistinctProductMobileUI product={product} />
      </div>

      {/* Synchronized Virtual Hand Touch Gesture Overlay */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300 ${showVirtualHand ? 'opacity-100' : 'opacity-0'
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
      <div className="relative w-full h-full mx-auto" style={{ transformStyle: 'preserve-3d' }}>
        {/* Dynamic Ambient Ground Contact Shadow */}
        <div
          className={`pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-[84%] h-7 rounded-full blur-md transition-all duration-300 ${isFront ? 'scale-100 opacity-85' : 'scale-75 opacity-45'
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
          className={`relative w-full h-full rounded-[46px] p-[4px] bg-gradient-to-br from-slate-500 via-slate-800 to-slate-950 transition-all duration-300 ${isFront
            ? 'shadow-[0_30px_65px_-16px_rgba(15,23,42,0.34),0_12px_28px_-10px_rgba(37,99,235,0.16)]'
            : 'shadow-[0_18px_40px_-14px_rgba(15,23,42,0.22)] opacity-95'
            }`}
        >
          <div className="relative w-full h-full rounded-[42px] p-[7px] bg-slate-950">
            <div className="relative w-full h-full rounded-[35px] overflow-hidden bg-white font-sans">
              {/* Solid Top Status Bar (44px safe-area) & Dynamic Island */}
              <div className="pointer-events-none absolute top-0 inset-x-0 h-[44px] z-20 px-4 pt-1 bg-white/95 backdrop-blur-md border-b border-slate-100 flex items-center justify-between">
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

              {/* Realistic App Bottom Tab Bar */}
              <div
                className="pointer-events-none absolute bottom-0 inset-x-0 z-20 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-4 pt-2 pb-3.5 grid grid-cols-4 gap-1"
                aria-hidden="true"
              >
                <div className={`flex flex-col items-center gap-0.5 ${product.accentColor === '#DC2626' ? 'text-[#DC2626]' : 'text-[#2563EB]'}`}>
                  <Home className="w-4 h-4" />
                  <span className="text-[10px] font-semibold tracking-[0.01em]">Home</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-slate-500">
                  <ClipboardList className="w-4 h-4" />
                  <span className="text-[10px] font-medium tracking-[0.01em]">Tasks</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-slate-500">
                  <Compass className="w-4 h-4" />
                  <span className="text-[10px] font-medium tracking-[0.01em]">Map</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-slate-500">
                  <User className="w-4 h-4" />
                  <span className="text-[10px] font-medium tracking-[0.01em]">Profile</span>
                </div>
              </div>

              {/* Subtle Diagonal Screen Glass Reflection Sheen */}
              <div
                className="pointer-events-none absolute inset-0 z-30 rounded-[35px]"
                style={{
                  background: 'linear-gradient(125deg, rgba(255,255,255,0.10) 0%, transparent 42%)',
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
            Spin through our 4 core solutions in 3D, or expand any phone to explore its full
            capabilities and interactive sandbox.
          </p>
        </StaggerReveal>

        <button
          type="button"
          onClick={() => onNavigate('work')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#641B34] hover:bg-[#4E1428] text-[#FFFDFA] text-xs font-semibold transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E6D3B3]" aria-hidden="true" />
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
