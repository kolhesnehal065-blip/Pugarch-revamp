'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Building2,
  CalendarClock,
  Check,
  ClipboardCheck,
  FileText,
  Layers,
  MapPin,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Trees,
  Users,
  Wrench,
} from 'lucide-react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type ProductId = 'FSM' | 'Facility' | 'EMS' | 'Forest';

interface ProductModule {
  title: string;
  metric: string;
  status: string;
  icon: React.ComponentType<{ className?: string }>;
  bars: number[];
}

interface ProductData {
  id: ProductId;
  tabLabel: string;
  suiteBadge: string;
  title: string;
  tagline: string;
  summary: string;
  liveLabel: string;
  liveDetail: string;
  modulesEyebrow: string;
  modulesTitle: string;
  modules: ProductModule[];
  capabilities: string[];
}

const PRODUCTS: ProductData[] = [
  {
    id: 'FSM',
    tabLabel: 'FSM',
    suiteBadge: 'FIELD OPERATIONS',
    title: 'Field Management Solution',
    tagline: 'Real-Time Field Operations & Route Intelligence',
    summary:
      '"Real-Time Field Operations & Route Intelligence" - A unified field platform for live attendance, route mapping, custom data forms, and offline-first sync.',
    liveLabel: 'LIVE FIELD SYNC',
    liveDetail: 'Route Mapping & Offline Telemetry',
    modulesEyebrow: 'FIELD MODULES',
    modulesTitle: 'Core FSM Suite',
    modules: [
      {
        title: 'Face ID & Geo-Fence',
        metric: '99.4% Match',
        status: 'Verified',
        icon: ScanFace,
        bars: [65, 82, 74, 95, 88],
      },
      {
        title: 'Route & Beat Mapping',
        metric: '142 Active',
        status: 'Live GPS',
        icon: MapPin,
        bars: [50, 70, 90, 80, 92],
      },
      {
        title: 'Custom Field Forms',
        metric: '1.8k Today',
        status: 'Synced',
        icon: ClipboardCheck,
        bars: [60, 75, 68, 86, 94],
      },
      {
        title: 'SOS & Offline Queue',
        metric: '0ms Loss',
        status: 'Encrypted',
        icon: ShieldCheck,
        bars: [80, 85, 90, 88, 96],
      },
    ],
    capabilities: [
      'Attendance with face recognition',
      'Route planning & mapping',
      'Tour & marketing activity logging',
      'Expense claim submission',
      'Custom data collection forms',
      'SOS emergency alerts',
      'Offline mode functionality',
      'Real-time supervisor dashboard',
    ],
  },
  {
    id: 'Facility',
    tabLabel: 'Facility',
    suiteBadge: 'FACILITY SUITE',
    title: 'Facility Management System',
    tagline: 'Smart Asset & Preventive Maintenance Control',
    summary:
      '"Smart Asset & Preventive Maintenance Control" - Centralize work orders, vendor SLAs, asset lifecycles, and multi-site compliance.',
    liveLabel: 'LIVE ASSET TELEMETRY',
    liveDetail: 'Preventive SLA & Work Order Engine',
    modulesEyebrow: 'FACILITY MODULES',
    modulesTitle: 'Core Facility Suite',
    modules: [
      {
        title: 'Work Order Dispatch',
        metric: '98.2% SLA',
        status: 'Active',
        icon: Wrench,
        bars: [72, 84, 79, 91, 95],
      },
      {
        title: 'Multi-Site Assets',
        metric: '4,210 Units',
        status: 'Tracked',
        icon: Building2,
        bars: [60, 68, 85, 89, 92],
      },
      {
        title: 'Preventive Schedules',
        metric: '24/7 Auto',
        status: 'On Time',
        icon: CalendarClock,
        bars: [78, 82, 86, 90, 94],
      },
      {
        title: 'Compliance & Audits',
        metric: '100% Ready',
        status: 'ISO',
        icon: FileText,
        bars: [85, 88, 92, 95, 98],
      },
    ],
    capabilities: [
      'Automated work order routing',
      'QR/RFID asset lifecycle tracking',
      'Preventive maintenance scheduling',
      'Vendor & SLA performance scoring',
      'Inventory & spare parts control',
      'Energy & utility monitoring',
      'Digital inspection checklists',
      'Multi-site compliance reporting',
    ],
  },
  {
    id: 'EMS',
    tabLabel: 'EMS',
    suiteBadge: 'WORKFORCE SUITE',
    title: 'Employee Management Solution',
    tagline: 'Smarter Employee Management in One Dashboard',
    summary:
      '"Smarter Employee Management in One Dashboard" - A complete workforce platform to manage attendance, schedules, performance, and documentation with ease.',
    liveLabel: 'LIVE WORKFORCE SYNC',
    liveDetail: 'Face Recognition & GPS Check-in',
    modulesEyebrow: 'WORKFORCE MODULES',
    modulesTitle: 'Core EMS Suite',
    modules: [
      {
        title: 'Attendance & Face Scan',
        metric: '99.4% Sync',
        status: 'Verified',
        icon: ScanFace,
        bars: [74, 86, 82, 94, 98],
      },
      {
        title: 'GPS Field Tracking',
        metric: '24/7 Live',
        status: 'Active',
        icon: MapPin,
        bars: [62, 78, 85, 88, 93],
      },
      {
        title: 'Shift Roster & Payroll',
        metric: '1-Click',
        status: 'Ready',
        icon: CalendarClock,
        bars: [70, 80, 88, 91, 96],
      },
      {
        title: 'Documents & Appraisals',
        metric: '100% Secure',
        status: 'Vault',
        icon: FileText,
        bars: [82, 86, 90, 93, 97],
      },
    ],
    capabilities: [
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
    id: 'Forest',
    tabLabel: 'Forest',
    suiteBadge: 'GOVTECH & GIS',
    title: 'Forest & Wildlife Monitoring',
    tagline: 'Geospatial Patrol & Ecological Intelligence',
    summary:
      '"Geospatial Patrol & Ecological Intelligence" - Empower range officers with offline GIS beat patrolling, incident alerts, and biodiversity analytics.',
    liveLabel: 'LIVE PATROL TELEMETRY',
    liveDetail: 'GIS Beat Tracking & Incident Alerts',
    modulesEyebrow: 'FORESTRY MODULES',
    modulesTitle: 'Core Forest Suite',
    modules: [
      {
        title: 'GIS Beat Patrolling',
        metric: '18 Ranges',
        status: 'Mapped',
        icon: Trees,
        bars: [68, 76, 84, 90, 95],
      },
      {
        title: 'Incident & Fire Alerts',
        metric: '< 2s Alert',
        status: 'Active',
        icon: Activity,
        bars: [80, 86, 92, 89, 97],
      },
      {
        title: 'Wildlife Sighting Log',
        metric: '3.4k Logs',
        status: 'Verified',
        icon: Layers,
        bars: [60, 74, 81, 88, 92],
      },
      {
        title: 'Range Analytics',
        metric: 'Real-Time',
        status: 'Synced',
        icon: BarChart3,
        bars: [72, 79, 86, 92, 95],
      },
    ],
    capabilities: [
      'Offline GIS beat & range mapping',
      'Real-time patrol route verification',
      'Wildlife sighting & census logging',
      'Instant fire & encroachment alerts',
      'Checkpoint QR & GPS validation',
      'Ranger shift & deployment logs',
      'Ecological trend dashboards',
      'Encrypted government cloud sync',
    ],
  },
];

const FLOATING_CUBES = [
  { id: 'c1', top: '12%', left: '4%', size: 22, rotate: 18, opacity: 0.72 },
  { id: 'c2', top: '34%', right: '3.5%', size: 28, rotate: -24, opacity: 0.78 },
  { id: 'c3', bottom: '18%', left: '3%', size: 16, rotate: 32, opacity: 0.6 },
  { id: 'c4', bottom: '14%', right: '5%', size: 20, rotate: -14, opacity: 0.68 },
];

interface ProductsSectionProps {
  onInspectDemo?: (productId: string) => void;
}

function TabletDashboardPreview({
  product,
  onInspectDemo,
}: {
  product: ProductData;
  onInspectDemo?: (productId: string) => void;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[18px] bg-gradient-to-br from-[#0E1013] via-[#13161B] to-[#181B20] p-4 sm:p-6 text-white select-none">
      {/* Subtle silver hairline architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255,0.5) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Top mini chrome bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white/80" />
          <span className="text-[10px] font-semibold tracking-[0.2em] text-white/70 uppercase">
            PugArch · {product.id}
          </span>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-white/70">
          <Users className="h-3 w-3 text-white/75" />
          <span>Enterprise v4.2</span>
        </div>
      </div>

      {/* Hero + Live Status Row */}
      <div className="relative z-10 mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-stretch">
        <div className="sm:col-span-7 flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-white/85 uppercase">
              {product.suiteBadge}
            </span>
            <h3 className="mt-2.5 text-lg sm:text-xl font-semibold tracking-[-0.02em] text-white">
              {product.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
              {product.id === 'EMS'
                ? 'A complete workforce platform to manage attendance, schedules, performance, and documentation with ease.'
                : product.tagline}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onInspectDemo?.(product.id);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#111315] transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
            >
              Explore Modules
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onInspectDemo?.(product.id);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-transparent px-3.5 py-1.5 text-[11px] font-medium text-white transition-colors duration-200 hover:bg-white/10 cursor-pointer"
            >
              Request Demo
            </button>
          </div>
        </div>

        {/* Live Status Tile (right upper) */}
        <div className="sm:col-span-5 flex flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.16em] text-white/60 uppercase">
              {product.liveLabel}
            </span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
          </div>

          <div className="my-3">
            <p className="text-xs font-medium text-white/95">
              {product.liveDetail}
            </p>
            <div className="mt-2.5 flex items-end gap-1.5 h-10">
              {[42, 68, 55, 84, 72, 92, 88].map((h, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-sm bg-white/20"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-white/60">
            <span>Latency: 18ms</span>
            <span className="text-white/85 font-medium">99.98% Uptime</span>
          </div>
        </div>
      </div>

      {/* Lower Strip: Core Suite */}
      <div className="relative z-10 mt-4">
        <div className="mb-2.5 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-white/50 uppercase">
              {product.modulesEyebrow}
            </p>
            <p className="text-xs sm:text-sm font-semibold text-white/95">
              {product.modulesTitle}
            </p>
          </div>
          <span className="text-[10px] text-white/50">4 Active Modules</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {product.modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white/90">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-1.5 py-0.5 text-[9px] text-white/75">
                    {mod.status}
                  </span>
                </div>

                <div className="mt-2.5">
                  <p className="text-[11px] font-medium leading-snug text-white/90 line-clamp-1">
                    {mod.title}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#9CA3AF]">{mod.metric}</p>
                </div>

                <div className="mt-2 flex items-end gap-1 h-4">
                  {mod.bars.map((val, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-[2px] bg-white/25"
                      style={{ height: `${val}%` }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CapabilitiesCard({
  product,
  onInspectDemo,
}: {
  product: ProductData;
  onInspectDemo?: (productId: string) => void;
}) {
  return (
    <div
      className="w-full rounded-2xl border border-white/[0.14] p-5 sm:p-6 text-white shadow-[0_28px_60px_-15px_rgba(0, 0, 0,0.55)] backdrop-blur-[18px]"
      style={{
        background:
          'linear-gradient(155deg, rgba(28, 31, 37,0.94), rgba(12, 14, 17,0.96))',
      }}
    >
      {/* Top Meta Row */}
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-white/90 uppercase">
          {product.suiteBadge}
        </span>
        <span className="text-[10px] font-medium tracking-[0.18em] text-white/50 uppercase">
          CAPABILITIES
        </span>
      </div>

      {/* Title & Summary */}
      <h3 className="mt-3.5 text-lg sm:text-xl font-semibold tracking-[-0.02em] text-white">
        {product.title}
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-[#D1D5DB]">
        {product.summary}
      </p>

      {/* 8-Item Checklist */}
      <ul className="mt-4 flex flex-col gap-2.5">
        {product.capabilities.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-xs text-white/90">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white">
              <Check className="h-2.5 w-2.5" />
            </span>
            <span className="leading-snug">{item}</span>
          </li>
        ))}
      </ul>

      {/* Bottom Action Bar */}
      <button
        type="button"
        onClick={() => onInspectDemo?.(product.id)}
        className="mt-5 flex w-full items-center justify-between border-t border-white/10 pt-4 text-left transition-opacity duration-200 hover:opacity-90 cursor-pointer group"
      >
        <span className="text-xs font-medium text-white/85">
          Click tablet to inspect full demo
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111315] transition-transform duration-200 group-hover:translate-x-0.5">
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </button>
    </div>
  );
}

export default function ProductsSection({ onInspectDemo }: ProductsSectionProps) {
  const [activeId, setActiveId] = useState<ProductId>('EMS');
  const [isCardExpanded, setIsCardExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const disableMotion = mounted ? Boolean(prefersReducedMotion) : false;

  // Scroll parallax attached to non-sticky section ref
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const ribbonY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const cubesY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  // Subtle 3D cursor tilt for tablet frame (±4deg)
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24 });

  const handleTabletPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disableMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 8); // ±4 deg
    rawRotateX.set(-py * 8); // ±4 deg
  };

  const handleTabletPointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    setIsCardExpanded(false);
  };

  const activeProduct =
    PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[2];

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative overflow-x-clip py-24 md:py-32"
      style={{
        background:
          'radial-gradient(circle at 50% 30%, #F5F3F4 0%, #DFE2E7 58%, #CFD3DA 100%)',
      }}
    >
      {/* Sweeping translucent frosted-white S-curve ribbon */}
      <motion.div
        aria-hidden="true"
        style={disableMotion ? undefined : { y: ribbonY }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 flex justify-center"
      >
        <svg
          viewBox="0 0 1440 420"
          fill="none"
          className="w-[120%] max-w-none opacity-65"
        >
          <path
            d="M-80 280 C 260 60, 560 390, 920 190 C 1180 45, 1340 160, 1520 90"
            stroke="rgba(255, 255, 255,0.75)"
            strokeWidth="72"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Deterministic matte-charcoal floating 3D cubes in far margins */}
      <motion.div
        aria-hidden="true"
        style={disableMotion ? undefined : { y: cubesY }}
        className="pointer-events-none absolute inset-0 z-0 hidden md:block"
      >
        {FLOATING_CUBES.map((cube) => (
          <div
            key={cube.id}
            className="absolute rounded-[5px] border border-white/15 bg-gradient-to-br from-[#2B303A] to-[#111315] shadow-[0_14px_28px_rgba(17, 19, 21,0.22)]"
            style={{
              top: cube.top,
              left: cube.left,
              right: cube.right,
              bottom: cube.bottom,
              width: cube.size,
              height: cube.size,
              opacity: cube.opacity,
              transform: `rotate(${cube.rotate}deg)`,
            }}
          />
        ))}
      </motion.div>

      {/* Low-profile angled charcoal/slate corner wedges for grounding continuity */}
      <motion.div
        aria-hidden="true"
        initial={disableMotion ? false : { opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-20 w-44 bg-gradient-to-tr from-[#1A1D23]/15 to-transparent"
        style={{ clipPath: 'polygon(0 100%, 0 35%, 100% 100%)' }}
      />
      <motion.div
        aria-hidden="true"
        initial={disableMotion ? false : { opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="pointer-events-none absolute bottom-0 right-0 z-0 h-20 w-44 bg-gradient-to-tl from-[#1A1D23]/15 to-transparent"
        style={{ clipPath: 'polygon(100% 100%, 100% 35%, 0 100%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Product Tab Switcher */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Top Meta Row */}
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs sm:text-sm font-medium text-[#555B66]">
              Hover over the tablet to discover its capabilities.
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#111315]/[0.12] bg-white/75 px-3.5 py-1.5 text-xs font-medium text-[#111315] backdrop-blur-md shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#111315]" />
              4 Interactive Product Demos
            </span>
          </div>

          {/* Dual-tone architectural heading */}
          <h2 className="mt-6 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111315]">
            Our <span className="font-medium text-[#6B7280]">Products</span>
          </h2>

          {/* Animated Pill Switcher */}
          <motion.div
            initial={disableMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#111315]/10 bg-white/60 p-1.5 backdrop-blur-md shadow-sm"
            role="tablist"
            aria-label="Product Suite Switcher"
          >
            {PRODUCTS.map((product) => {
              const isActive = product.id === activeId;
              return (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(product.id)}
                  className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#4B5563] hover:text-[#111315]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-product-tab"
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-full bg-[#111315] shadow-sm"
                    />
                  )}
                  <span
                    className={`relative z-10 h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive ? 'bg-white' : 'bg-[#6B7280]/50'
                    }`}
                  />
                  <span className="relative z-10">{product.tabLabel}</span>
                </button>
              );
            })}
          </motion.div>

          {/* Touch/keyboard toggle for mobile & tablet users */}
          <div className="mt-4 lg:hidden">
            <button
              type="button"
              onClick={() => setIsCardExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#111315]/15 bg-white/75 px-3.5 py-1.5 text-xs font-medium text-[#111315] backdrop-blur-md cursor-pointer"
            >
              <span>
                {isCardExpanded ? 'Hide Capabilities' : 'Inspect Capabilities'}
              </span>
            </button>
          </div>
        </div>

        {/* Interactive 3D Tablet Stage & Anti-Overlap Layout */}
        <motion.div
          initial={
            disableMotion
              ? false
              : { opacity: 0, y: 24, rotateX: 8, transformPerspective: 1200 }
          }
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          className="relative mt-12 flex flex-col items-center gap-6 lg:block"
          onPointerEnter={() => setIsCardExpanded(true)}
          onPointerLeave={handleTabletPointerLeave}
        >
          {/* Tablet Container — shifts slightly left on desktop when capabilities card is active */}
          <motion.div
            animate={
              disableMotion
                ? undefined
                : { x: isCardExpanded ? '-10%' : '0%' }
            }
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="relative mx-auto w-full max-w-[820px]"
            style={{ perspective: 1200 }}
          >
            {/* Faint receding soft shadow/grid beneath the tablet frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 left-1/2 h-12 w-[88%] -translate-x-1/2 rounded-full bg-[#0E1013]/25 blur-2xl"
            />

            <motion.div
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${activeProduct.title} full demo`}
              onClick={() => onInspectDemo?.(activeProduct.id)}
              onFocus={() => setIsCardExpanded(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspectDemo?.(activeProduct.id);
                }
              }}
              onPointerMove={handleTabletPointerMove}
              style={disableMotion ? undefined : { rotateX, rotateY }}
              className="relative rounded-[28px] p-[3px] shadow-[0_32px_70px_-16px_rgba(14, 16, 19,0.38)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111315]"
            >
              {/* Brushed silver-aluminum outer chamfered rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[28px]"
                style={{
                  background:
                    'linear-gradient(145deg, #E5E7EB 0%, #6B7280 50%, #1F2329 100%)',
                }}
              />

              {/* Matte-black inner bezel */}
              <div className="relative rounded-[25px] bg-[#0B0C0E] p-2.5 sm:p-3.5">
                {/* Subtle top glass reflection sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.id}
                    initial={
                      disableMotion
                        ? false
                        : { opacity: 0, y: 12, scale: 0.99 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      disableMotion
                        ? undefined
                        : { opacity: 0, y: -8, scale: 0.99 }
                    }
                    transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                  >
                    <TabletDashboardPreview
                      product={activeProduct}
                      onInspectDemo={onInspectDemo}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>

          {/* Floating Obsidian Capabilities Glass Card */}
          {/* Desktop: positioned cleanly to the right, overlapping <= 16% of tablet edge */}
          {/* Mobile/Tablet (< lg): stacked cleanly below the tablet */}
          <div className="w-full max-w-[380px] lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:z-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={
                  disableMotion ? false : { opacity: 0, y: 10, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  disableMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }
                }
                transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
              >
                <CapabilitiesCard
                  product={activeProduct}
                  onInspectDemo={onInspectDemo}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
