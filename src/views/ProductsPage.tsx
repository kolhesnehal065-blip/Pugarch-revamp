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

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [selectedProduct]);

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCT_CARDS
      : PRODUCT_CARDS.filter((item) => item.category === activeCategory);

  return (
    <main className="relative z-10 pb-20 font-sans overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#F7F3F5] to-[#E9DCEB]/45">
      {/* Full-Bleed Studio Hero Banner */}
      <section
        aria-label="Our Products Hero"
        className="relative w-full min-h-[280px] sm:min-h-[340px] flex items-center justify-center overflow-hidden bg-[#1b0e28]"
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
          className="relative z-10 text-center px-6 py-14"
        >
          <p className="text-xs sm:text-xs font-mono font-semibold uppercase tracking-[0.3em] text-[#E9DCEB] mb-3">
            Company Product Suite
          </p>
          <h1
            style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
            className="text-5xl sm:text-6xl md:text-7xl font-light tracking-[-0.02em] leading-none"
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
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center"
      >
        <p className="text-[#3F434D] text-sm sm:text-base leading-relaxed">
          At PugArch Technology, we specialize in delivering comprehensive, enterprise-grade software platforms
          across mission-critical sectors. Our product suite powers Forest Conservation, On-Field Operations,
          Workforce &amp; Employee Management, and Multi-Location Facility Oversight.
        </p>
      </motion.section>

      {/* Brand Animated Filter Bar */}
      <section className="w-full bg-gradient-to-r from-[#1f0d30] via-[#502870] to-[#3a164d] py-4 px-4 sm:px-6 lg:px-8 border-y border-[#E0506A]/20">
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
                className="group relative h-[330px] sm:h-[360px] rounded-2xl overflow-hidden bg-[#1b0e28] border border-[#E9DCEB]/30 shadow-[0_18px_45px_-15px_rgba(80,40,112,0.28)] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1f0d30]/95 via-[#2e1244]/55 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-end">
                  <span className="text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#E0506A] mb-1.5">
                    {item.eyebrow}
                  </span>
                  <h2
                    style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                    className="text-2xl font-light text-white tracking-tight leading-snug"
                  >
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#E9DCEB]/90 mt-1.5 line-clamp-2">
                    {item.tagline}
                  </p>

                  <ul className="mt-3 pt-3 border-t border-white/15 space-y-1 text-xs text-[#E9DCEB]/90 hidden sm:group-hover:block">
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
      <section className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="rounded-3xl bg-gradient-to-br from-white/95 via-[#F6F0FC]/95 to-[#EDE2F7]/95 p-8 sm:p-12 text-[#1b0e28] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#A574C8]/45 shadow-[0_24px_60px_-20px_rgba(80,40,112,0.18)] backdrop-blur-md">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.24em] text-[#B81020]">
              Enterprise Deployment
            </p>
            <h2 className="font-jakarta text-2xl sm:text-3xl font-bold tracking-tight text-[#1b0e28]">
              Ready to see our platforms in action?
            </h2>
            <p className="text-sm text-[#4a4158] leading-relaxed">
              Schedule a tailored walkthrough of VanRakshak, FieldPulse, PugArch EMS, or FacilityOps with our
              engineering team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] hover:brightness-110 text-white text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-[0_14px_28px_-10px_rgba(80,40,112,0.45)]"
          >
            <span>Request a Demo</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
      {/* Product Information Modal (portaled to body so transforms never offset fixed centering) */}
      {selectedProduct && typeof document !== 'undefined' && createPortal(
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#1b0e28]/75 backdrop-blur-sm overscroll-contain"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.title}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#1b0e28] border border-[#E0506A]/30 shadow-[0_32px_90px_-15px_rgba(27,14,40,0.85)] text-white animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Image */}
            <div className="relative h-52 sm:h-60 w-full overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                className="w-full h-full object-cover opacity-80"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1b0e28] via-[#1b0e28]/50 to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#E0506A] mb-1">
                  {selectedProduct.eyebrow}
                </span>
                <h2
                  style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                  className="text-2xl sm:text-3xl font-light text-white tracking-tight"
                >
                  {selectedProduct.title}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm sm:text-base text-[#E9DCEB] leading-relaxed">
                {selectedProduct.tagline}
              </p>

              <div className="space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#E0506A]">
                  Key Capabilities
                </div>
                <ul className="space-y-2">
                  {selectedProduct.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#E9DCEB]">
                      <CheckCircle2 className="w-4 h-4 text-[#E0506A] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProduct.benefits && selectedProduct.benefits.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#E0506A]">
                    Key Benefits
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.benefits.map((benefit) => (
                      <span
                        key={benefit}
                        className="px-3 py-1.5 rounded-full bg-white/10 border border-[#E0506A]/35 text-xs text-[#E9DCEB]"
                      >
                        ✓ {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProduct(null);
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] hover:brightness-110 text-white text-xs font-semibold transition-all cursor-pointer shadow-lg"
                >
                  <span>Request a Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-[#E9DCEB] text-xs font-semibold transition-colors cursor-pointer"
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
