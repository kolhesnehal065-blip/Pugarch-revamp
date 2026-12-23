'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { RouteKey } from '../data/pugarchData';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ProductsPageProps {
  onNavigate: (route: RouteKey) => void;
}

type ProductCategory =
  | 'All'
  | 'Government'
  | 'School'
  | 'Mining'
  | 'FMCG'
  | 'Security Guard'
  | 'Facility Management'
  | 'Agriculture'
  | 'Logistics';

interface ProductCardItem {
  id: string;
  category: Exclude<ProductCategory, 'All'>;
  eyebrow: string;
  title: string;
  tagline: string;
  image: string;
  bullets: string[];
}

const PRODUCT_CARDS: ProductCardItem[] = [
  {
    id: 'forest',
    category: 'Government',
    eyebrow: 'GOVERNMENT · FOREST',
    title: 'VanRakshak Forest Suite',
    tagline: 'Smart Conservation Management for forest departments.',
    image: '/assets/projects/forest-live.jpg',
    bullets: [
      'Beat-wise attendance with face recognition',
      'KML-based territory mapping & wildlife monitoring',
      'Offline sync-enabled dashboard & incident proof',
    ],
  },
  {
    id: 'pugarch-fsm',
    category: 'FMCG',
    eyebrow: 'FIELD SERVICE SUITE · fsm.pugarch.in',
    title: 'PugArch FSM',
    tagline: 'Real-time field force coordination, beat tracking & order telemetry.',
    image: '/assets/projects/fsm-live.jpg',
    bullets: [
      'Attendance with face recognition & route mapping',
      'Expense claim submission & custom data forms',
      'SOS emergency alerts & offline mode',
    ],
  },
  {
    id: 'sahaj-portal',
    category: 'Government',
    eyebrow: 'DIGITAL OPERATIONS · sahaj.pugarch.in',
    title: 'Sahaj Portal',
    tagline: 'Unified citizen & departmental operations portal for transparent governance.',
    image: '/assets/projects/sahaj.jpg',
    bullets: [
      'Role-based workflows & real-time case tracking',
      'Automated notifications & document verification',
      'Audit-ready reporting & analytics dashboards',
    ],
  },
  {
    id: 'facility',
    category: 'Facility Management',
    eyebrow: 'FACILITY MANAGEMENT',
    title: 'FacilityOps',
    tagline: 'Effortless facility oversight across workforce, assets & maintenance.',
    image: '/assets/projects/facility-management.jpg',
    bullets: [
      'Real-time workforce & asset inventory tracking',
      'Maintenance scheduling, alerts & incident logs',
      'Compliance, vendor & multi-location dashboards',
    ],
  },
  {
    id: 'ems-school',
    category: 'School',
    eyebrow: 'SCHOOL & CAMPUS',
    title: 'PugArch EMS',
    tagline: 'Smarter staff attendance, rosters, payroll & campus administration.',
    image: '/assets/projects/school.jpg',
    bullets: [
      'Face recognition & GPS-based check-in/out',
      'Payroll integration & shift roster management',
      'Performance appraisals & self-service portal',
    ],
  },
  {
    id: 'mining-ops',
    category: 'Mining',
    eyebrow: 'MINING OPERATIONS',
    title: 'Mining Fleet & Safety',
    tagline: 'Geo-fenced shift tracking, compliance & site safety telemetry.',
    image: '/assets/projects/mining.jpg',
    bullets: [
      'Geo-fenced zone attendance & shift logs',
      'Incident reporting with photo/video proof',
      'Offline-first sync for remote mining sites',
    ],
  },
  {
    id: 'security-guard',
    category: 'Security Guard',
    eyebrow: 'SECURITY GUARD',
    title: 'Guard Patrol & SOS',
    tagline: 'Live checkpoint patrolling, QR/NFC scans & instant SOS alerts.',
    image: '/assets/projects/security-guard.jpg',
    bullets: [
      'Night-patrol checkpoint verification',
      'Instant SOS emergency alerts & live GPS',
      'Shift handover & incident logbooks',
    ],
  },
  {
    id: 'agriculture-ops',
    category: 'Agriculture',
    eyebrow: 'AGRICULTURE',
    title: 'AgriField & Supply',
    tagline: 'Field officer visits, crop inspection forms & farmer outreach.',
    image: '/assets/projects/agriculture.jpg',
    bullets: [
      'Custom crop & soil data collection forms',
      'Offline field visit logging in rural zones',
      'Route planning & expense claim submission',
    ],
  },
  {
    id: 'logistics-ops',
    category: 'Logistics',
    eyebrow: 'LOGISTICS & FLEET',
    title: 'JSG Smile & Dispatch',
    tagline: 'End-to-end fleet dispatch, delivery verification & route telemetry.',
    image: '/assets/projects/jsgsmile-live.jpg',
    bullets: [
      'Real-time route tracking & proof of delivery',
      'Multi-hub inventory & dispatch coordination',
      'Automated WhatsApp & SMS status updates',
    ],
  },
];

const CATEGORIES: ProductCategory[] = [
  'All',
  'Government',
  'School',
  'Mining',
  'FMCG',
  'Security Guard',
  'Facility Management',
  'Agriculture',
  'Logistics',
];

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductCardItem | null>(null);
  const reduced = useReducedMotion();

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCT_CARDS
      : PRODUCT_CARDS.filter((item) => item.category === activeCategory);

  return (
    <main className="relative z-10 pb-20 font-sans overflow-x-clip bg-gradient-to-b from-[#f4f5f8] via-[#eaedf2] to-[#d9dde6]">
      {/* Full-Bleed Studio Hero Banner */}
      <section
        aria-label="Our Products Hero"
        className="relative w-full min-h-[280px] sm:min-h-[340px] flex items-center justify-center overflow-hidden bg-[#0c0e12]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 opacity-40"
          style={{
            backgroundImage: "url('/assets/projects/fsm-live.jpg')",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#08080a]/82 via-[#08080a]/72 to-[#08080a]/92"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_65%)]"
          aria-hidden="true"
        />

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="relative z-10 text-center px-6 py-14"
        >
          <p className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.3em] text-zinc-400 mb-3">
            Company Product Suite
          </p>
          <h1
            style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
            className="text-5xl sm:text-6xl md:text-7xl font-light tracking-[-0.02em] leading-none"
          >
            <span className="text-white">Our </span>
            <span className="text-zinc-400">Products</span>
          </h1>
        </motion.div>
      </section>

      {/* Centered Editorial Intro */}
      <motion.section
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center"
      >
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          At PugArch Technology, we specialize in delivering comprehensive, enterprise-grade software platforms
          across mission-critical sectors. Our product suite powers Forest Conservation, On-Field Operations,
          Workforce &amp; Employee Management, and Multi-Location Facility Oversight.
        </p>
      </motion.section>

      {/* Monochrome Animated Filter Bar */}
      <section className="w-full bg-[#08080a] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus:outline-none ${
                  isActive
                    ? 'text-[#08080a]'
                    : 'text-zinc-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="products-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-md"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3-Column Visual Product Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((item, i) => (
              <motion.article
                key={item.id}
                layout
                initial={reduced ? undefined : { opacity: 0, y: 20, scale: 0.97 }}
                animate={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.95 }}
                whileTap={reduced ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.24), ease: EASE_OUT }}
                onClick={() => setSelectedProduct(item)}
                className="group relative h-[330px] sm:h-[360px] rounded-2xl overflow-hidden bg-[#08080a] border border-white/15 shadow-[0_18px_45px_-15px_rgba(9,9,11,0.24)] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#08080a]/95 via-[#08080a]/50 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-end">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-zinc-300 mb-1.5">
                    {item.eyebrow}
                  </span>
                  <h2
                    style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                    className="text-2xl font-light text-white tracking-tight leading-snug"
                  >
                    {item.title}
                  </h2>
                  <p className="text-xs text-zinc-300 mt-1.5 line-clamp-2">
                    {item.tagline}
                  </p>

                  <ul className="mt-3 pt-3 border-t border-white/15 space-y-1 text-[11px] text-zinc-300 hidden sm:group-hover:block">
                    {item.bullets.map((b) => (
                      <li key={b} className="truncate">
                        • {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Bottom Demo CTA */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="rounded-3xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-8 sm:p-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-zinc-800 shadow-[0_24px_60px_-15px_rgba(9,9,11,0.35)]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-zinc-400">
              Enterprise Deployment
            </p>
            <h2 className="font-jakarta text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to see our platforms in action?
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Schedule a tailored walkthrough of VanRakshak, FieldPulse, PugArch EMS, or FacilityOps with our
              engineering team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('talk-to-us')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Request a Demo</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
      {/* Product Information Modal — portaled to <body> so transformed route wrappers never offset fixed positioning */}
      {selectedProduct && typeof document !== 'undefined' && createPortal(
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onRequestDemo={() => {
            setSelectedProduct(null);
            onNavigate('talk-to-us');
          }}
        />,
        document.body,
      )}
    </main>
  );
}

function ProductDetailModal({
  product,
  onClose,
  onRequestDemo,
}: {
  product: ProductCardItem;
  onClose: () => void;
  onRequestDemo: () => void;
}) {
  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm overscroll-contain"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
    >
      <div
        className="relative w-full max-w-xl max-h-[90svh] flex flex-col rounded-3xl bg-zinc-950 border border-zinc-800 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.75)] overflow-hidden text-white animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Image */}
        <div className="relative h-40 sm:h-48 w-full shrink-0 overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/45 to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-3.5 left-5 right-5 sm:left-6 sm:right-6">
            <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-zinc-300 mb-1">
              {product.eyebrow}
            </span>
            <h2
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-2xl sm:text-[28px] font-light text-white tracking-tight leading-tight"
            >
              {product.title}
            </h2>
          </div>
        </div>

        {/* Modal Body — fits completely inside the centered viewport card without scrolling */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          <p className="text-sm sm:text-[15px] text-zinc-200 leading-relaxed">
            {product.tagline}
          </p>

          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
              Key Capabilities
            </div>
            <ul className="space-y-1.5">
              {product.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[13.5px] text-zinc-200 leading-snug">
                  <CheckCircle2 className="w-4 h-4 text-zinc-300 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onRequestDemo}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-[#08080a] text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Request a Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-zinc-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
