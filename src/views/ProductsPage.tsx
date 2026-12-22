'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { RouteKey } from '../data/pugarchData';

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
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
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
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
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
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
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
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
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
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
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
    image:
      'https://images.unsplash.com/photo-1578319439584-104c94d37305?auto=format&fit=crop&w=1200&q=80',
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
    image:
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80',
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
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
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
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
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

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCT_CARDS
      : PRODUCT_CARDS.filter((item) => item.category === activeCategory);

  return (
    <main className="relative z-10 pb-24 font-sans bg-[#FAF6F0]">
      {/* Full-Bleed Editorial Hero Banner */}
      <section
        aria-label="Our Products Hero"
        className="relative w-full min-h-[280px] sm:min-h-[340px] flex items-center justify-center overflow-hidden bg-[#1A1115]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 opacity-55"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=80')",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#1A1115]/70 via-[#3B1723]/60 to-[#1A1115]/85"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(216,180,138,0.22)_0%,transparent_65%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 text-center px-6 py-14">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#D8B48A] mb-3">
            Company Product Suite
          </p>
          <h1
            style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
            className="text-5xl sm:text-6xl md:text-7xl font-light tracking-[-0.02em] leading-none"
          >
            <span className="text-[#FFFDFA]">Our </span>
            <span className="text-[#D8B48A] opacity-90">Products</span>
          </h1>
        </div>
      </section>

      {/* Centered Editorial Intro */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <p className="text-[#5B4E53] text-sm sm:text-base leading-relaxed">
          At PugArch Technology, we specialize in delivering comprehensive, enterprise-grade software platforms
          across mission-critical sectors. Our product suite powers Forest Conservation, On-Field Operations,
          Workforce &amp; Employee Management, and Multi-Location Facility Oversight.
        </p>
      </section>

      {/* Warm Gold/Taupe Filter Bar */}
      <section className="w-full bg-[#B19169] py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center gap-3">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1A1115] text-[#FFFDFA] shadow-md'
                    : category === 'All'
                      ? 'text-[#FFFDFA] hover:bg-black/15'
                      : 'bg-[#2C2420] text-[#FAF6F0] hover:bg-[#1A1115]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3-Column Visual Product Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedProduct(item)}
              className="group relative h-[340px] sm:h-[360px] rounded-2xl overflow-hidden bg-[#1A1115] shadow-[0_18px_45px_-15px_rgba(26,17,21,0.22)] cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#141012]/95 via-[#141012]/45 to-transparent"
                aria-hidden="true"
              />

              <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-end">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D8B48A] mb-1.5">
                  {item.eyebrow}
                </span>
                <h2
                  style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                  className="text-2xl font-light text-[#FFFDFA] tracking-tight leading-snug"
                >
                  {item.title}
                </h2>
                <p className="text-xs text-[#E8DFD5] mt-1.5 line-clamp-2">
                  {item.tagline}
                </p>

                <ul className="mt-3 pt-3 border-t border-white/15 space-y-1 text-[11px] text-[#D8B48A] hidden group-hover:block">
                  {item.bullets.map((b) => (
                    <li key={b} className="truncate">
                      • {b}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Demo CTA */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="rounded-3xl bg-gradient-to-br from-[#1A1115] via-[#2A161E] to-[#4A1728] p-8 sm:p-12 text-[#FFFDFA] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#D8B48A]/30 shadow-[0_24px_60px_-15px_rgba(26,17,21,0.35)]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#D8B48A]">
              Enterprise Deployment
            </p>
            <h2 className="font-jakarta text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to see our platforms in action?
            </h2>
            <p className="text-sm text-[#E8DFD5] leading-relaxed">
              Schedule a tailored walkthrough of VanRakshak, FieldPulse, PugArch EMS, or FacilityOps with our
              engineering team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('talk-to-us')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D8B48A] hover:bg-[#E5C59E] text-[#1A1115] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Request a Demo</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
      {/* Product Information Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-fade-slide-up"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.title}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-[#141115] border border-[#D8B48A]/40 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.75)] overflow-hidden text-[#FFFDFA]"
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
                className="absolute inset-0 bg-gradient-to-t from-[#141115] via-[#141115]/45 to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-[#D8B48A] mb-1">
                  {selectedProduct.eyebrow}
                </span>
                <h2
                  style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                  className="text-2xl sm:text-3xl font-light text-[#FFFDFA] tracking-tight"
                >
                  {selectedProduct.title}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm sm:text-base text-[#E8DFD5] leading-relaxed">
                {selectedProduct.tagline}
              </p>

              <div className="space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D8B48A]">
                  Key Capabilities
                </div>
                <ul className="space-y-2">
                  {selectedProduct.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#EDE6E0]">
                      <CheckCircle2 className="w-4 h-4 text-[#D8B48A] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProduct(null);
                    onNavigate('talk-to-us');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D8B48A] hover:bg-[#E5C59E] text-[#1A1115] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>Request a Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-[#E8DFD5] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
