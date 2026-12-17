'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Building2, Mail, MapPin, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import {
  COMPANY_INFO,
  PrototypeKey,
  ROUTE_META,
  RouteKey,
} from './data/pugarchData';
import { PugArchLogo } from './components/PugArchLogo';
import { PageExportModal } from './components/PageExportModal';
import { MagneticButton } from './components/MagneticButton';
import { SmoothScrollController } from './components/SmoothScrollController';
import { ContextCursorPill } from './components/ContextCursorPill';
import { FooterTelemetryBackground } from './components/backgrounds/FooterTelemetryBackground';
import { FloatingFooterPanel } from './components/FloatingFooterPanel';
import dynamic from 'next/dynamic';
import { HomePage } from './views/HomePage';

const AboutPage = dynamic(() => import('./views/AboutPage').then((m) => m.AboutPage));
const ServicesPage = dynamic(() => import('./views/ServicesPage').then((m) => m.ServicesPage));
const WorkPage = dynamic(() => import('./views/WorkPage').then((m) => m.WorkPage));
const BlogsPage = dynamic(() => import('./views/BlogsPage').then((m) => m.BlogsPage));
const CareersPage = dynamic(() => import('./views/CareersPage').then((m) => m.CareersPage));
const ContactPage = dynamic(() => import('./views/ContactPage').then((m) => m.ContactPage));
const TalkToUsPage = dynamic(() => import('./views/TalkToUsPage').then((m) => m.TalkToUsPage));
const PoliciesPage = dynamic(() => import('./views/PoliciesPage').then((m) => m.PoliciesPage));

function parseHashRoute(): RouteKey {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as RouteKey;
  return ROUTE_META[hash] ? hash : 'home';
}

interface NavLinkItem {
  id: string;
  key: RouteKey;
  label: string;
  sectionId?: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', key: 'home', label: 'Home' },
  { id: 'about', key: 'home', label: 'About Us', sectionId: 'home-about' },
  { id: 'products', key: 'work', label: 'Products' },
  { id: 'services', key: 'home', label: 'Services', sectionId: 'home-services' },
  { id: 'clients', key: 'home', label: 'Clients', sectionId: 'home-clients' },
  { id: 'blog', key: 'blogs', label: 'Blog' },
];

export default function App() {
  const [route, setRoute] = useState<RouteKey>('home');
  const [activeProto, setActiveProto] = useState<PrototypeKey>('ems');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [focusJoinFormSignal, setFocusJoinFormSignal] = useState(0);
  const pageContainerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const navigate = useCallback((nextRoute: RouteKey, pushState = true, scrollTop = true) => {
    const validRoute = ROUTE_META[nextRoute] ? nextRoute : 'home';
    setRoute(validRoute);
    setMobileMenuOpen(false);
    document.title = ROUTE_META[validRoute].title;

    if (pushState && window.location.hash !== `#${validRoute}`) {
      window.history.pushState({ route: validRoute }, ROUTE_META[validRoute].title, `#${validRoute}`);
    }

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const initialRoute = parseHashRoute();
    if (initialRoute !== 'home') {
      setRoute(initialRoute);
    }
  }, []);

  useEffect(() => {
    document.title = ROUTE_META[route].title;
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = parseHashRoute();
      navigate(nextRoute, false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [navigate]);

  useEffect(() => {
    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const pct = Math.min(100, (window.scrollY / maxScroll) * 100);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${pct / 100})`;
        }
        setIsScrolled((prev) => (prev === (pct > 1.5) ? prev : pct > 1.5));
        setShowBackToTop((prev) => (prev === (pct > 18) ? prev : pct > 18));
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId: number | null = null;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const x = e.clientX;
      const y = e.clientY;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = glowRef.current;
        if (!el) return;
        el.style.setProperty('--cursor-x', `${x}px`);
        el.style.setProperty('--cursor-y', `${y}px`);
      });
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleDownloadStandalonePage = (targetRoute: RouteKey) => {
    const meta = ROUTE_META[targetRoute];
    if (!meta) return;

    const currentHtml = pageContainerRef.current?.innerHTML ?? '';
    const noteIfDifferent =
      targetRoute !== route
        ? `<div style="max-width:1120px;margin:16px auto;padding:12px 16px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;font-size:12px;color:#475569;">Exported view snapshot for <strong>${meta.label}</strong> (${meta.filename}). Open the live portal to switch interactive routes dynamically.</div>`
        : '';

    const standaloneHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${meta.title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"><\/script>
  <style>
    body { font-family: 'DM Sans', sans-serif; background: #FFFFFF; color: #0F172A; }
    h1, h2, h3, .font-display { font-family: 'Plus Jakarta Sans', sans-serif; }
    .font-mono { font-family: 'JetBrains Mono', monospace; }
  </style>
</head>
<body class="antialiased selection:bg-blue-600 selection:text-white">
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between">
      <a href="index.html" class="flex items-center gap-3">
        <img src="/assets/aistudio/image_1b6b2826.png" alt="PugArch Technology Pvt. Ltd." class="h-10 w-auto object-contain" />
      </a>
      <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="services.html">Services</a>
        <a href="work.html">Our Work</a>
        <a href="blogs.html">Blogs</a>
        <a href="careers.html">Careers</a>
        <a href="contact.html">Contact</a>
      </nav>
    </div>
  </header>
  ${noteIfDifferent}
  ${currentHtml}
  <footer class="bg-slate-50 text-slate-600 py-10 mt-12 border-t border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
      <div>© 2026 ${COMPANY_INFO.name} · Nagpur &amp; Mumbai · ${COMPANY_INFO.phone}</div>
      <div class="flex flex-wrap gap-4">
        <a href="terms.html">Terms &amp; Conditions</a>
        <a href="privacy-policy.html">Privacy Policy</a>
        <a href="whatsapp-policy.html">WhatsApp Policy</a>
      </div>
    </div>
  </footer>
</body>
</html>`;

    const blob = new Blob([standaloneHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = meta.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 relative">
      {/* Inertial Desktop Smooth Wheel Scrolling */}
      <SmoothScrollController />

      {/* Global Whole-Website Background Image */}
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/site-background.jpg')" }}
        aria-hidden="true"
      />

      {/* Context-Aware Cursor Pill for Interactive Solution & Portfolio Cards */}
      <ContextCursorPill />

      {/* Global Fluid Cursor Spotlight */}
      <div
        ref={glowRef}
        className="fixed inset-0 pointer-events-none z-[5] ambient-cursor-glow transition-opacity duration-500"
        aria-hidden="true"
      />

      {/* Top Scroll Progress Bar */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 w-full h-[2.5px] origin-left bg-gradient-to-r from-[#BC1823] via-[#E51922] to-[#5D297D] z-50 will-change-transform"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />

      {/* Sticky 3-Zone Top Navigation Header */}
      <header
        className={`sticky top-0 z-40 glass-nav ${
          isScrolled ? 'shadow-[0_8px_30px_rgba(24,26,32,0.06)]' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Clean Brand Lockup */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-left cursor-pointer whitespace-nowrap shrink-0 rounded-lg hover:scale-[1.03] transition-transform duration-300"
            aria-label="PugArch Technology Home"
          >
            <PugArchLogo variant="header" />
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-slate-600" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const active = !item.sectionId && route === item.key;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.sectionId) {
                      navigate(item.key, true, false);
                      window.setTimeout(() => {
                        document.getElementById(item.sectionId!)?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        });
                      }, 60);
                    } else {
                      navigate(item.key);
                    }
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-link py-1 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${active ? 'nav-active' : ''
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton
              onClick={() => navigate('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full btn-brand-primary text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 magnetic-arrow" aria-hidden="true" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/98 backdrop-blur-md border-b border-slate-200 px-4 py-4 space-y-1.5 text-sm font-medium text-slate-700 shadow-lg animate-drawer-down">
            {NAV_LINKS.map((item) => {
              const active = !item.sectionId && route === item.key;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.sectionId) {
                      navigate(item.key, true, false);
                      window.setTimeout(() => {
                        document.getElementById(item.sectionId!)?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        });
                      }, 60);
                    } else {
                      navigate(item.key);
                    }
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`block w-full text-left px-3.5 py-2.5 rounded-xl cursor-pointer transition-colors ${active ? 'bg-[#FDF2F3] text-[#BC1823] font-semibold' : 'hover:bg-[#F8F9FC]'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="sm:hidden pt-2">
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl btn-brand-primary text-xs font-semibold cursor-pointer"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="border-t border-slate-100 pt-2.5 mt-2 grid grid-cols-3 gap-2 text-xs">
              <button
                type="button"
                onClick={() => navigate('terms')}
                className="px-2.5 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-center font-semibold cursor-pointer"
              >
                Terms
              </button>
              <button
                type="button"
                onClick={() => navigate('privacy')}
                className="px-2.5 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-center font-semibold cursor-pointer"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => navigate('whatsapp-policy')}
                className="px-2.5 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-center font-semibold cursor-pointer"
              >
                WhatsApp
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Active Page Content with Smooth CSS Route Transitions */}
      <div ref={pageContainerRef} className="flex-1 relative z-10">
        <div key={route} className="animate-fade-slide-up">
          {route === 'home' && (
            <HomePage
              onNavigate={navigate}
              onSelectPrototype={(proto) => setActiveProto(proto)}
            />
          )}
          {route === 'about' && <AboutPage onNavigate={navigate} />}
          {route === 'services' && <ServicesPage onNavigate={navigate} />}
          {route === 'work' && (
            <WorkPage
              activeProto={activeProto}
              onSelectPrototype={(proto) => setActiveProto(proto)}
              onNavigate={navigate}
            />
          )}
          {route === 'blogs' && <BlogsPage onNavigate={navigate} />}
          {route === 'careers' && (
            <CareersPage onNavigate={navigate} focusJoinFormSignal={focusJoinFormSignal} />
          )}
          {route === 'contact' && <ContactPage onNavigate={navigate} />}
          {route === 'talk-to-us' && <TalkToUsPage />}
          {(route === 'legal-about' ||
            route === 'legal-contact' ||
            route === 'terms' ||
            route === 'privacy' ||
            route === 'whatsapp-policy') && (
            <PoliciesPage policyType={route} onNavigate={navigate} />
          )}
        </div>
      </div>

      {/* Global Corporate Footer — Brand-Matched Light Architectural Surface */}
      <footer className="relative z-20 bg-[#FAFBFD]/95 backdrop-blur-md text-slate-600 border-t border-slate-200/90 overflow-hidden">
        {/* Interactive Three.js GIS Topographic Telemetry Background */}
        <FooterTelemetryBackground />

        {/* Subtle Brand-Colored Top Accent Line & Ambient Tints */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#BC1823]/75 via-[#5D297D]/80 to-[#BC1823]/75 z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-[#5D297D]/[0.04] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-[#BC1823]/[0.04] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-8 pb-5">
          {/* Compact Top Enterprise & Careers Strip */}
          <FloatingFooterPanel
            floatAmplitude={3.5}
            floatDuration={4.2}
            floatDelay={0}
            maxTilt={2}
            className="rounded-xl bg-gradient-to-r from-[#FDF2F3]/80 via-white/90 to-[#F5F0F9]/80 border border-slate-200/90 px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 min-w-0">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-[0.12em] text-[#5D297D] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#BC1823]" aria-hidden="true" />
                Enterprise &amp; Careers
              </span>
              <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                Build mission-critical mobility, GIS, and AI platforms with us.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  navigate('careers', true, false);
                  setFocusJoinFormSignal((prev) => prev + 1);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#BC1823] hover:bg-[#E51922] text-white text-xs font-semibold shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Join Our Team</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('talk-to-us')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-[#F5F0F9] border border-[#5D297D]/25 text-[#5D297D] text-xs font-semibold hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Request a Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </FloatingFooterPanel>

          {/* Compact 12-Column Floating Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 pb-6 border-b border-slate-200/80">
            {/* Brand & Socials */}
            <FloatingFooterPanel
              floatAmplitude={4.5}
              floatDuration={3.8}
              floatDelay={0.25}
              maxTilt={3.5}
              className="lg:col-span-4 space-y-3"
            >
              <button
                type="button"
                onClick={() => navigate('home')}
                className="text-left cursor-pointer inline-flex items-center rounded-xl transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D297D]/40"
                aria-label="PugArch Home"
              >
                <PugArchLogo variant="footer" />
              </button>
              <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
                PugArch Technology Pvt. Ltd. architects enterprise software, offline-first field systems, and GIS intelligence for public and private sector leaders.
              </p>

              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <a
                  href="https://www.linkedin.com/company/pugarch-technology-pvt-ltd/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="PugArch LinkedIn"
                  className="w-8 h-8 rounded-lg bg-white hover:bg-[#5D297D] border border-slate-200 hover:border-[#5D297D] flex items-center justify-center text-slate-600 hover:text-white transition-all"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/pugarch"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="PugArch Facebook"
                  className="w-8 h-8 rounded-lg bg-white hover:bg-[#5D297D] border border-slate-200 hover:border-[#5D297D] flex items-center justify-center text-slate-600 hover:text-white transition-all"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/pugarch"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="PugArch Instagram"
                  className="w-8 h-8 rounded-lg bg-white hover:bg-[#BC1823] border border-slate-200 hover:border-[#BC1823] flex items-center justify-center text-slate-600 hover:text-white transition-all"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  aria-label="Email PugArch"
                  className="w-8 h-8 rounded-lg bg-white hover:bg-[#BC1823] border border-slate-200 hover:border-[#BC1823] flex items-center justify-center text-slate-600 hover:text-white transition-all"
                >
                  <Mail className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setExportModalOpen(true)}
                  className="h-8 px-2.5 rounded-lg bg-white hover:bg-[#F5F0F9] border border-slate-200 hover:border-[#5D297D]/30 text-[11px] font-mono text-slate-600 hover:text-[#5D297D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Export .HTML
                </button>
              </div>
            </FloatingFooterPanel>

            {/* Quick Links */}
            <FloatingFooterPanel
              floatAmplitude={4}
              floatDuration={3.5}
              floatDelay={0.65}
              maxTilt={4}
              className="lg:col-span-2 space-y-2.5"
            >
              <h4 className="font-mono font-semibold text-[11px] uppercase tracking-[0.14em] text-[#5D297D]">
                Platform
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-600">
                {(
                  [
                    { routeKey: 'home', label: 'Home' },
                    { routeKey: 'services', label: 'Services' },
                    { routeKey: 'about', label: 'About Us' },
                    { routeKey: 'work', label: 'Products' },
                    { routeKey: 'blogs', label: 'Blog' },
                    { routeKey: 'contact', label: 'Contact Us' },
                  ] as { routeKey: RouteKey; label: string }[]
                ).map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => navigate(item.routeKey)}
                      className="hover:text-[#BC1823] hover:translate-x-0.5 transition-all cursor-pointer inline-flex items-center gap-1"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </FloatingFooterPanel>

            {/* Legal & Compliance */}
            <FloatingFooterPanel
              floatAmplitude={4.2}
              floatDuration={3.9}
              floatDelay={1.05}
              maxTilt={4}
              className="lg:col-span-2 space-y-2.5"
            >
              <h4 className="font-mono font-semibold text-[11px] uppercase tracking-[0.14em] text-[#5D297D]">
                Governance
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-600">
                {(
                  [
                    { routeKey: 'legal-about', label: 'Corporate Profile' },
                    { routeKey: 'legal-contact', label: 'Legal Desk' },
                    { routeKey: 'privacy', label: 'Privacy Policy' },
                    { routeKey: 'terms', label: 'Terms & Conditions' },
                    { routeKey: 'whatsapp-policy', label: 'WhatsApp Policy' },
                  ] as { routeKey: RouteKey; label: string }[]
                ).map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => navigate(item.routeKey)}
                      className="hover:text-[#BC1823] hover:translate-x-0.5 transition-all cursor-pointer inline-flex items-center gap-1"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </FloatingFooterPanel>

            {/* Offices & Direct Contact */}
            <FloatingFooterPanel
              floatAmplitude={4.5}
              floatDuration={4.1}
              floatDelay={1.45}
              maxTilt={3.5}
              className="lg:col-span-4 space-y-2.5"
            >
              <h4 className="font-mono font-semibold text-[11px] uppercase tracking-[0.14em] text-[#5D297D]">
                Offices &amp; Direct Desk
              </h4>
              <div className="space-y-2">
                <div className="rounded-lg bg-white/90 border border-slate-200/90 px-3 py-2 flex items-start gap-2.5">
                  <Building2 className="w-3.5 h-3.5 text-[#5D297D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-[11px] leading-snug">
                    <span className="font-semibold text-slate-900">Nagpur (HQ): </span>
                    <span className="text-slate-600">
                      L-18 LIG Mahada Colony, Laxman Nagar, Manewada, Nagpur - 440027
                    </span>
                  </div>
                </div>
                <div className="rounded-lg bg-white/90 border border-slate-200/90 px-3 py-2 flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-[#BC1823] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-[11px] leading-snug">
                    <span className="font-semibold text-slate-900">Mumbai: </span>
                    <span className="text-slate-600">
                      W-31/2403, Lodha Amara, Thane-400607 &amp; Off 128, Raghuleela Mega Mall, Kandivali (W), Mumbai-400067
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 hover:bg-[#F5F0F9] border border-slate-200 hover:border-[#5D297D]/30 text-xs text-slate-700 hover:text-[#5D297D] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#5D297D]" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <a
                  href="tel:+918180006916"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 hover:bg-[#FDF2F3] border border-slate-200 hover:border-[#BC1823]/30 text-xs font-mono text-slate-700 hover:text-[#BC1823] tabular-nums transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#BC1823]" aria-hidden="true" />
                  <span>+91 8180006916</span>
                </a>
              </div>
            </FloatingFooterPanel>
          </div>

          {/* Compact ISO Compliance & Trust Strip */}
          <FloatingFooterPanel
            floatAmplitude={3}
            floatDuration={4.4}
            floatDelay={0.45}
            maxTilt={1.5}
            className="py-3.5 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2.5"
          >
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-slate-500">
              Certified Compliance
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { code: 'ISO 9001:2015', label: 'QMS' },
                { code: 'ISO/IEC 20000-1:2018', label: 'ITSM' },
                { code: 'ISO/IEC 27001:2022', label: 'ISMS' },
              ].map((iso) => (
                <div
                  key={iso.code}
                  className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/90 border border-slate-200/90 text-[11px]"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#5D297D] shrink-0" aria-hidden="true" />
                  <span className="font-mono font-semibold text-slate-800 tabular-nums">{iso.code}</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#F5F0F9] text-[#5D297D] text-[10px] font-mono font-semibold">
                    {iso.label}
                  </span>
                </div>
              ))}
            </div>
          </FloatingFooterPanel>

          {/* Bottom Copyright & Non-Government Authority Disclosure */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-center sm:text-left pr-0 sm:pr-12">
            <div className="text-slate-700 font-medium">
              © 2026 PugArch Technology Pvt. Ltd. All rights reserved.
            </div>
            <div className="text-slate-500">
              PugArch Technology is a private technology service provider and is not a government authority.
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-[#5D297D] hover:text-white hover:bg-gradient-to-br hover:from-[#BC1823] hover:to-[#5D297D] hover:border-transparent shadow-[0_10px_28px_-6px_rgba(93,41,125,0.28)] flex items-center justify-center transition-all cursor-pointer animate-fade-slide-up"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      {/* Standalone .HTML Page Exporter Modal */}
      <PageExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        onDownloadPage={handleDownloadStandalonePage}
      />
    </div>
  );
}
