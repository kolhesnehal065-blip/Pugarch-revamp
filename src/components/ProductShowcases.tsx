'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  PRODUCT_TILES,
  ProductTile,
  PrototypeKey,
  RouteKey,
} from '../data/pugarchData';
import { SplitHeadline } from './SplitHeadline';
import { StaggerReveal } from './StaggerReveal';

interface ProductShowcasesProps {
  onOpenSandbox: (proto: PrototypeKey) => void;
  onNavigate: (route: RouteKey) => void;
  sectionLabel?: string;
}

interface FeaturedProduct extends ProductTile {
  features: string[];
  accentColor: string;
  uiKind: 'fsm' | 'facility' | 'ems' | 'forest';
  shortTab: string;
}

const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    ...(PRODUCT_TILES.find((p) => p.key === 'fsm') ?? PRODUCT_TILES[1]),
    index: '01 / 04',
    badge: 'Field Operations',
    shortTab: 'FSM',
    title: 'Field Management Solution',
    subtitle: 'Revolutionizing On-Field Operations',
    description:
      'Perfect for sales, service, and inspection teams needing real-time coordination and tracking.',
    metricsLabel: 'Real-Time Field Suite',
    tags: ['Face Recognition', 'Route Mapping', 'Offline Mode'],
    accentColor: '#B81020',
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
    shortTab: 'Facility',
    title: 'Facility Management Solution',
    subtitle: 'Effortless Facility Oversight',
    description:
      'Manage workforce, assets, and maintenance schedules with one smart system.',
    metricsLabel: 'Smart Asset Control',
    tags: ['Workforce Tracking', 'Asset & Inventory', 'Multi-Location'],
    accentColor: '#502870',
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
    shortTab: 'EMS',
    title: 'Employee Management Solution',
    subtitle: 'Smarter Employee Management in One Dashboard',
    description:
      'A complete workforce platform to manage attendance, schedules, performance, and documentation with ease.',
    metricsLabel: 'Unified HR & Payroll',
    tags: ['Face Recognition', 'GPS Check-In', 'Payroll & Roster'],
    accentColor: '#B81020',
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
    shortTab: 'Forest',
    title: 'Forest Management Solution',
    subtitle: 'Smart Conservation Management',
    description:
      'A dedicated platform for forest departments to manage operations, safety, and environmental monitoring.',
    metricsLabel: 'Offline Sync & KML',
    tags: ['Beat Attendance', 'KML Mapping', 'Wildlife Logs'],
    accentColor: '#502870',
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

export function ProductShowcases({
  onOpenSandbox,
  onNavigate,
  sectionLabel = 'Featured Company Products',
}: ProductShowcasesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProduct = FEATURED_PRODUCTS[activeIndex] ?? FEATURED_PRODUCTS[0];

  return (
    <div className="relative pt-4 sm:pt-8 pb-10 sm:pb-16 space-y-8 sm:space-y-10">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <StaggerReveal className="max-w-2xl" stagger={0.1}>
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
            <span className="font-script font-bold text-[#B81020] text-[1.16em] leading-[0.88] inline-block pr-1">
              Products.
            </span>
          </SplitHeadline>

          <p
            data-reveal
            className="text-sm sm:text-base text-[#3F434D] mt-3 leading-relaxed"
          >
            Explore our 4 core enterprise and public-sector platforms designed for real-time field, workforce, facility, and conservation operations.
          </p>
        </StaggerReveal>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B81020]/8 border border-[#B81020]/20 text-[#B81020] text-xs font-mono font-semibold self-start md:self-auto whitespace-nowrap shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-[#B81020]" aria-hidden="true" />
          <span>4 Core Platforms</span>
        </div>
      </div>

      {/* Product Selector Tabs */}
      <div className="flex flex-wrap gap-2 sm:gap-3" role="tablist" aria-label="Core products">
        {FEATURED_PRODUCTS.map((product, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={product.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              className={`group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[#B81020] border-[#B81020] text-white shadow-[0_8px_22px_-8px_rgba(100,27,52,0.5)]'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-[#B81020]/50 hover:text-[#B81020]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full transition-colors ${
                  isActive ? 'bg-white' : 'bg-slate-300 group-hover:bg-[#B81020]'
                }`}
              />
              {product.shortTab}
            </button>
          );
        })}
      </div>

      {/* Active Product Card */}
      <div
        key={activeProduct.key}
        className="rounded-3xl border border-[#502870]/15 bg-white/90 backdrop-blur-md shadow-[0_24px_60px_-20px_rgba(80,40,112,0.16)] overflow-hidden"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#502870] via-[#8F2A56] to-[#B81020]" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10">
          {/* Left: Overview & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#502870]/8 border border-[#502870]/15 text-xs font-mono font-semibold uppercase tracking-wider text-[#502870]">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  {activeProduct.badge}
                </span>
                <span className="text-xs font-mono font-semibold text-slate-400">
                  {activeProduct.index}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight">
                  {activeProduct.title}
                </h3>
                <p className="text-sm sm:text-base font-medium text-[#B81020] mt-1">
                  {activeProduct.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#3F434D] leading-relaxed">
                {activeProduct.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeProduct.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#F7F3F5] border border-[#502870]/12 text-xs font-medium text-[#3A2352]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenSandbox(activeProduct.key)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-brand-primary text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#502870]/20 bg-white text-[#502870] hover:bg-[#F7F3F5] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Explore Products</span>
              </button>
            </div>
          </div>

          {/* Right: Capabilities Grid */}
          <div className="lg:col-span-7 rounded-2xl bg-[#F7F3F5]/80 border border-[#502870]/10 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#502870]">
                Key Capabilities
              </span>
              <span className="text-xs font-medium text-slate-500">
                {activeProduct.metricsLabel}
              </span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeProduct.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-xl bg-white border border-slate-200/80 px-3.5 py-3 text-xs sm:text-sm text-[#1F2430] shadow-xs"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5 text-[#B81020]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURED_PRODUCTS.map((product, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={product.key}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`text-left rounded-2xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'border-[#B81020]/50 bg-[#B81020]/[0.04] shadow-sm'
                  : 'border-slate-200/90 bg-white/80 hover:border-[#502870]/35 hover:bg-white'
              }`}
            >
              <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#502870]">
                {product.index}
              </div>
              <div className="mt-1.5 font-display font-bold text-sm sm:text-base text-[#111315]">
                {product.title}
              </div>
              <div className="mt-1 text-xs text-[#3F434D] line-clamp-2">
                {product.subtitle}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
