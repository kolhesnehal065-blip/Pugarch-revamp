'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Globe, Monitor, Smartphone, X } from 'lucide-react';
import { RouteKey } from '../data/pugarchData';
import { useMobileCenterFocus } from '../components/motion/useMobileCenterFocus';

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
  | 'Facility Management';

interface ProductCardItem {
  id: string;
  category: Exclude<ProductCategory, 'All'>;
  eyebrow: string;
  title: string;
  tagline: string;
  image: string;
  bullets: string[];
  benefits?: string[];
}

const PRODUCT_CARDS: ProductCardItem[] = [
  {
    id: 'msme-procurement',
    category: 'Government',
    eyebrow: '01 · DIGITAL PROCUREMENT',
    title: 'MSME Procurement Portal',
    tagline: 'Empowering Local Businesses Through Digital Procurement.',
    image: '/assets/projects/msme-procurement.jpg',
    bullets: [
      'Vendor Registration & E-Tender Management',
      'Product Catalog & Quotation Comparison',
      'Approval Workflows & Procurement Analytics',
    ],
    benefits: [
      'Transparent Procurement',
      'Increased MSME Participation',
      'Faster Purchasing Process',
      'Complete Audit Trail',
    ],
  },
  {
    id: 'whatsapp-grievance',
    category: 'Government',
    eyebrow: '02 · CITIZEN SERVICES',
    title: 'WhatsApp Chatbot Grievance Portal',
    tagline: 'Citizen Services Through WhatsApp.',
    image: '/assets/projects/whatsapp-grievance.jpg',
    bullets: [
      'Complaint Registration & Auto Ticket Generation',
      'Status Notifications & Multilingual Support',
      'Escalation Matrix & Monitoring Dashboard',
    ],
    benefits: [
      '24×7 Citizen Access',
      'Faster Resolution',
      'Reduced Manual Work',
      'Higher Citizen Satisfaction',
    ],
  },
  {
    id: 'tour-diary',
    category: 'Government',
    eyebrow: '03 · FIELD MONITORING',
    title: 'Tour Diary Management System',
    tagline: 'Digital Monitoring of Field Officers.',
    image: '/assets/projects/tour-diary.jpg',
    bullets: [
      'GPS-Based Tracking & Tour Planning',
      'Geo-tagged Photos & Auto Tour Diary Generation',
      'Performance Reports & Offline Functionality',
    ],
    benefits: [
      'No Manual Tour Diaries',
      'Real-Time Monitoring',
      'Better Field Accountability',
      'Improved Productivity',
    ],
  },
  {
    id: 'tapaal-management',
    category: 'Government',
    eyebrow: '04 · PAPERLESS CORRESPONDENCE',
    title: 'Tapaal Management System',
    tagline: 'Paperless Office Correspondence.',
    image: '/assets/projects/tapaal-management.jpg',
    bullets: [
      'Inward Register & Outward Register',
      'Digital File Tracking & Smart Search',
      'Document Archive & Pending Alerts',
    ],
    benefits: [
      'Faster File Movement',
      'Paperless Operations',
      'Complete Traceability',
      'Better Governance',
    ],
  },
  {
    id: 'forest',
    category: 'Government',
    eyebrow: '05 · GOVERNMENT · FOREST',
    title: 'Forest Management System',
    tagline: 'GIS-Powered Forest Governance Platform.',
    image: '/assets/projects/forest-live.jpg',
    bullets: [
      'Forest Asset Mapping & GPS Patrolling',
      'Wildlife Monitoring & Geo-tagged Inspections',
      'Division Dashboard & Offline Mobile App',
    ],
    benefits: [
      'Improved Forest Protection',
      'Real-Time Monitoring',
      'Better Resource Management',
      'Data-Driven Decisions',
    ],
  },
  {
    id: 'pugarch-fsm',
    category: 'FMCG',
    eyebrow: '06 · SMART WORKFORCE · fsm.pugarch.in',
    title: 'Field Service Management System',
    tagline: 'Smart Workforce Management.',
    image: '/assets/projects/fsm-live.jpg',
    bullets: [
      'Work Order Management & Live GPS Tracking',
      'Mobile Workforce App & Attendance Tracking',
      'Photo Verification & SLA Monitoring',
    ],
    benefits: [
      'Increased Productivity',
      'Faster Service Delivery',
      'Reduced Operational Costs',
      'Improved Customer Satisfaction',
    ],
  },
  {
    id: 'land-governance',
    category: 'Government',
    eyebrow: '07 · REVENUE & LAND RECORDS',
    title: 'Land Governance Portal',
    tagline: 'Digital Revenue & Land Records Management.',
    image: '/assets/projects/land-governance.jpg',
    bullets: [
      'Backward Title Linkage & Quasi-Judicial Enforcement',
      'Physical-to-Digital DMS Vault & Statutory Prapatra-3 Exports',
      'Cadastral GIS, Parcel Explorer & Hearing Lifecycle',
    ],
    benefits: [
      'Faster Quasi-Judicial Disposals',
      'Reduced Title Fraud',
      'Smart DMS: No File Misplacement',
      'MLRC 1966 Statutory Compliance',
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
];

const CATEGORIES: ProductCategory[] = [
  'All',
  'Government',
  'School',
  'Mining',
  'FMCG',
  'Security Guard',
  'Facility Management',
];

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductCardItem | null>(null);
  const reduced = useReducedMotion();
  const productsGridRef = useRef<HTMLDivElement>(null);

  useMobileCenterFocus(productsGridRef, '[data-product-card]');

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overscrollBehavior = 'none';
    window.dispatchEvent(new Event('pugarch:scroll-lock'));

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overscrollBehavior = prevBodyOverscroll;
      window.dispatchEvent(new Event('pugarch:scroll-unlock'));
    };
  }, [selectedProduct]);

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCT_CARDS
      : PRODUCT_CARDS.filter((item) => item.category === activeCategory);

  const modalHighlights = selectedProduct
    ? (selectedProduct.benefits && selectedProduct.benefits.length > 0
        ? selectedProduct.benefits
        : selectedProduct.bullets
      ).slice(0, 4)
    : [];

  return (
    <main className="relative z-10 pb-12 sm:pb-16 lg:pb-20 font-sans overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#F7F3F5] to-[#E9DCEB]/45">
      {/* Full-Bleed Studio Hero Banner */}
      <section
        aria-label="Our Products Hero"
        className="relative w-full min-h-[220px] sm:min-h-[280px] lg:min-h-[340px] flex items-center justify-center overflow-hidden bg-[#1b0e28]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 opacity-40"
          style={{
            backgroundImage: "url('/assets/projects/fsm-live.jpg')",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#1f0d30]/90 via-[#502870]/75 to-[#B81020]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(224,80,106,0.22)_0%,transparent_65%)]"
          aria-hidden="true"
        />

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="relative z-10 text-center px-4 sm:px-6 py-10 lg:py-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] sm:tracking-[0.3em] text-[#E9DCEB] mb-2.5 lg:mb-3">
            Company Product Suite
          </p>
          <h1
            style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[-0.02em] leading-none"
          >
            <span className="text-white">Our </span>
            <span className="text-[#E0506A]">Work</span>
          </h1>
        </motion.div>
      </section>

      {/* Centered Editorial Intro */}
      <motion.section
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center"
      >
        <p className="text-[#3F434D] text-sm sm:text-base leading-relaxed">
          At PugArch Technology, we specialize in delivering comprehensive, enterprise-grade software platforms
          across mission-critical sectors. Our product suite powers Forest Conservation, On-Field Operations,
          Workforce &amp; Employee Management, and Multi-Location Facility Oversight.
        </p>
      </motion.section>

      {/* Brand Animated Filter Bar */}
      <section className="w-full bg-gradient-to-r from-[#1f0d30] via-[#502870] to-[#3a164d] py-3 lg:py-4 px-4 sm:px-6 lg:px-8 border-y border-[#E0506A]/20">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 lg:gap-2.5">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-3.5 sm:px-4 lg:px-5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus:outline-none ${
                  isActive
                    ? 'text-white'
                    : 'text-[#E9DCEB] hover:text-white hover:bg-white/10'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="products-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B81020] to-[#E0506A] shadow-[0_6px_18px_-6px_rgba(184,16,32,0.6)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3-Column Visual Product Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16">
        <motion.div
          ref={productsGridRef}
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((item, i) => (
              <motion.article
                key={item.id}
                data-product-card
                layout
                initial={reduced ? undefined : { opacity: 0, y: 20, scale: 0.97 }}
                animate={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.95 }}
                whileTap={reduced ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.24), ease: EASE_OUT }}
                onClick={() => setSelectedProduct(item)}
                className="group relative h-[310px] sm:h-[340px] lg:h-[365px] rounded-[22px] overflow-hidden bg-[#1b0e28] border border-white/15 shadow-[0_16px_40px_-16px_rgba(27,14,40,0.34)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#E0506A]/55 hover:shadow-[0_24px_54px_-16px_rgba(80,40,112,0.45),0_10px_24px_-8px_rgba(184,16,32,0.28)] data-[mobile-focus=true]:-translate-y-1.5 data-[mobile-focus=true]:border-[#E0506A]/55 data-[mobile-focus=true]:shadow-[0_24px_54px_-16px_rgba(80,40,112,0.45),0_10px_24px_-8px_rgba(184,16,32,0.28)] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-data-[mobile-focus=true]:scale-105 opacity-90"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#160824]/95 via-[#2b1042]/55 to-[#160824]/15 transition-opacity duration-500"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#160824]/98 via-[#26103b]/78 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-data-[mobile-focus=true]:opacity-100"
                  aria-hidden="true"
                />

                {/* Top Category Pill & Explore Arrow */}
                <div className="relative z-10 flex items-center justify-between gap-2 px-5 pt-5 sm:px-6 sm:pt-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1b0e28]/55 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#F3EAF5] backdrop-blur-md">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#E0506A]" />
                    <span>{item.category}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#B81020] group-hover:to-[#E0506A] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_18px_-4px_rgba(184,16,32,0.55)] group-data-[mobile-focus=true]:border-transparent group-data-[mobile-focus=true]:bg-gradient-to-br group-data-[mobile-focus=true]:from-[#B81020] group-data-[mobile-focus=true]:to-[#E0506A] group-data-[mobile-focus=true]:text-white group-data-[mobile-focus=true]:translate-x-0.5 group-data-[mobile-focus=true]:-translate-y-0.5"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Bottom Animated Text Stack */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col justify-end">
                  <div className="transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-data-[mobile-focus=true]:-translate-y-0.5">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0506A] tabular-nums mb-1.5">
                      {item.eyebrow}
                    </span>
                    <h2
                      style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                      className="text-xl sm:text-2xl font-light text-white tracking-[-0.02em] leading-snug"
                    >
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#E9DCEB]/90 mt-1.5 line-clamp-2 leading-relaxed">
                      {item.tagline}
                    </p>
                  </div>

                  {/* Smooth CSS Grid expand + slide/fade reveal on hover & mobile focus */}
                  <div className="grid grid-rows-[0fr] opacity-0 translate-y-2 transition-[grid-template-rows,opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:translate-y-0 group-data-[mobile-focus=true]:grid-rows-[1fr] group-data-[mobile-focus=true]:opacity-100 group-data-[mobile-focus=true]:translate-y-0">
                    <div className="overflow-hidden">
                      <ul className="mt-3 pt-3 border-t border-white/15 space-y-1.5 text-xs text-[#E9DCEB]/90">
                        {item.bullets.map((b) => (
                          <li key={b} className="flex items-center gap-2 truncate">
                            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#E0506A] shrink-0" />
                            <span className="truncate">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Product Detail Modal — Services-style 12-column split card portaled to body */}
      {selectedProduct && typeof document !== 'undefined' && createPortal(
        <div
          data-lenis-prevent
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overscroll-contain touch-none font-sans animate-fade-slide-up"
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y rounded-3xl bg-white border border-slate-200 shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-slate-100 border border-slate-200 shadow-sm text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Left Visual Preview & Dim-by-Default Highlight Tiles */}
            <div className="md:col-span-5 bg-gradient-to-br from-[#140A24] via-[#261147] to-[#3F1A57] p-6 sm:p-7 text-white flex flex-col justify-between relative overflow-hidden">
              <div
                className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#B81020]/40 blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pr-12 md:pr-0 text-xs text-purple-200/90">
                <span className="inline-flex items-center gap-1.5 font-semibold min-w-0">
                  <Monitor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{selectedProduct.category} Suite</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-white/10 border border-white/15 shrink-0">
                  <Smartphone className="w-3 h-3" aria-hidden="true" />
                  <span>Responsive</span>
                </span>
              </div>

              {/* Compact Product Visual Thumbnail */}
              <div className="relative z-10 mt-5 h-32 sm:h-36 w-full overflow-hidden rounded-2xl border border-white/15 bg-[#1b0e28]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="h-full w-full object-cover opacity-90"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#140A24]/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* 4-Square Highlights Grid (dim by default, highlighted on hover) */}
              <div className="relative z-10 my-5 grid grid-cols-2 gap-2.5">
                {modalHighlights.map((highlight, idx) => (
                  <div
                    key={highlight}
                    className="group relative overflow-hidden p-3 rounded-xl border bg-white/5 border-white/10 hover:border-purple-400/50 transition-colors duration-300"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#B81020]/70 to-indigo-600/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div className="relative z-10 text-xs text-purple-200/80 font-medium tabular-nums group-hover:text-white/90 transition-colors duration-300">
                      Highlight 0{idx + 1}
                    </div>
                    <div className="relative z-10 text-xs font-semibold text-white mt-1 line-clamp-2">
                      {highlight}
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative z-10 flex flex-wrap gap-1.5">
                <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-xs font-medium text-purple-100">
                  {selectedProduct.category}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-xs font-medium text-purple-100">
                  Enterprise Ready
                </span>
              </div>
            </div>

            {/* Right Text Data Panel */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="md:pr-12">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold tabular-nums bg-[#FDF2F3] text-[#B81020]">
                    <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{selectedProduct.eyebrow}</span>
                  </div>
                </div>

                <h3
                  id="product-modal-title"
                  style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                  className="font-light text-2xl sm:text-3xl text-slate-900 mt-3 tracking-[-0.02em]"
                >
                  {selectedProduct.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                  {selectedProduct.tagline}
                </p>

                <div className="mt-5">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A6B82] mb-2.5">
                    Key Capabilities
                  </div>
                  <ul className="space-y-2.5">
                    {selectedProduct.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#B81020] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProduct(null);
                      onNavigate('contact');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#B81020] to-[#B81020] hover:opacity-95 text-white text-xs font-semibold transition-all cursor-pointer"
                  >
                    <span>Request a Demo</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  {selectedProduct.id === 'pugarch-fsm' && (
                    <Link
                      href="/fsm-privacy-policy"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F0F9] hover:bg-[#EAE0F4] border border-[#502870]/20 text-[#502870] text-xs font-semibold transition-colors"
                    >
                      <span>App Privacy Policy</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )}

      {/* Smooth bottom blend into the footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 sm:h-36"
        style={{
          background:
            'linear-gradient(180deg, rgba(233, 223, 255, 0) 0%, rgba(233, 223, 255, 0.55) 55%, #E9DFFF 100%)',
        }}
      />
    </main>
  );
}
