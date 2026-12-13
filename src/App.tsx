'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Mail, Menu, X } from 'lucide-react';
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
import { HomePage } from './views/HomePage';
import { AboutPage } from './views/AboutPage';
import { ServicesPage } from './views/ServicesPage';
import { WorkPage } from './views/WorkPage';
import { BlogsPage } from './views/BlogsPage';
import { CareersPage } from './views/CareersPage';
import { ContactPage } from './views/ContactPage';
import { TalkToUsPage } from './views/TalkToUsPage';
import { PoliciesPage } from './views/PoliciesPage';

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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [focusJoinFormSignal, setFocusJoinFormSignal] = useState(0);
  const pageContainerRef = useRef<HTMLDivElement>(null);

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
    const handleScroll = () => {
      const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      setScrollProgress(Math.min(100, (window.scrollY / maxScroll) * 100));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
        document.documentElement.style.setProperty('--cursor-x', `${x}px`);
        document.documentElement.style.setProperty('--cursor-y', `${y}px`);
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
        className="fixed inset-0 pointer-events-none z-[5] ambient-cursor-glow transition-opacity duration-500"
        aria-hidden="true"
      />

      {/* Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-[#BC1823] via-[#E51922] to-[#5D297D] z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Sticky 3-Zone Top Navigation Header */}
      <header
        className={`sticky top-0 z-40 glass-nav ${
          scrollProgress > 1.5 ? 'shadow-[0_8px_30px_rgba(24,26,32,0.06)]' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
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
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-slate-600" aria-label="Main navigation">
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
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl btn-brand-primary text-xs font-semibold cursor-pointer whitespace-nowrap"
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

      {/* Global Corporate Footer — Deep Plum (#3F1A57) */}
      <footer className="bg-[#3F1A57] text-white/80 pt-7 pb-6 border-t border-[#5D297D] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Call-to-Action Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-white/15">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-200">
                Careers &amp; Delivery
              </span>
              <span className="hidden sm:inline text-white/25" aria-hidden="true">·</span>
              <span className="font-display font-semibold text-sm text-white">
                Build enterprise mobility, GIS, and digital communication platforms with us.
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                navigate('careers', true, false);
                setFocusJoinFormSignal((prev) => prev + 1);
              }}
              className="px-4 py-2 rounded-lg bg-[#BC1823] hover:bg-[#E51922] hover:-translate-y-0.5 hover:shadow-lg text-white text-xs font-semibold shadow-xs transition-all cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              Join Our Team!
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 pb-6 border-b border-white/15">
            {/* Brand, Tagline & Follow Us On */}
            <div className="lg:col-span-3 space-y-3">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="text-left cursor-pointer inline-flex px-2.5 py-1 rounded-lg bg-white shadow-sm"
                aria-label="PugArch Home"
              >
                <PugArchLogo variant="footer" />
              </button>
              <p className="text-xs text-white/75 leading-relaxed">
                PugArch — Shaping Tomorrow&apos;s Tech Landscape
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://www.linkedin.com/company/pugarch-technology-pvt-ltd/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="PugArch LinkedIn"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#BC1823] hover:-translate-y-0.5 hover:scale-105 border border-white/15 flex items-center justify-center text-white transition-all"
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
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#BC1823] hover:-translate-y-0.5 hover:scale-105 border border-white/15 flex items-center justify-center text-white transition-all"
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
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#BC1823] hover:-translate-y-0.5 hover:scale-105 border border-white/15 flex items-center justify-center text-white transition-all"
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
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#BC1823] hover:-translate-y-0.5 hover:scale-105 border border-white/15 flex items-center justify-center text-white transition-all"
                >
                  <Mail className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setExportModalOpen(true)}
                  className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-sans text-white/90 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Export .HTML
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-2.5">
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white/90">
                Quick Links
              </h4>
              <ul className="space-y-1.5 text-xs text-white/75">
                {(
                  [
                    { routeKey: 'home', label: 'Home' },
                    { routeKey: 'services', label: 'Services' },
                    { routeKey: 'about', label: 'About Us' },
                    { routeKey: 'blogs', label: 'Blog' },
                    { routeKey: 'work', label: 'Products' },
                    { routeKey: 'contact', label: 'Contact Us' },
                  ] as { routeKey: RouteKey; label: string }[]
                ).map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => navigate(item.routeKey)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Compliance */}
            <div className="lg:col-span-2 space-y-2.5">
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white/90">
                Legal &amp; Compliance
              </h4>
              <ul className="space-y-1.5 text-xs text-white/75">
                {(
                  [
                    { routeKey: 'legal-about', label: 'About Us' },
                    { routeKey: 'legal-contact', label: 'Contact' },
                    { routeKey: 'privacy', label: 'Privacy Policy' },
                    { routeKey: 'terms', label: 'Terms & Conditions' },
                    { routeKey: 'whatsapp-policy', label: 'WhatsApp Policy' },
                  ] as { routeKey: RouteKey; label: string }[]
                ).map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => navigate(item.routeKey)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div className="lg:col-span-5 space-y-2 text-xs">
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white/90">
                Contact Us
              </h4>
              <p className="text-white/75 leading-relaxed">
                <strong className="text-white">Registered (Nagpur):</strong> L-18 LIG Mahada
                Colony, Laxman Nagar, Manewada, Nagpur - 440027
              </p>
              <p className="text-white/75 leading-relaxed">
                <strong className="text-white">Branch (Mumbai):</strong> W-31/2403, Lodha Amara,
                Thane-400607 &amp; Off 128, Raghuleela Mega Mall, Kandivali (W), Mumbai-400067
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-0.5 text-white/85">
                <span>
                  <strong className="text-white">Mail:</strong>{' '}
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#F5F0F9] font-medium hover:underline">
                    {COMPANY_INFO.email}
                  </a>
                </span>
                <span>
                  <strong className="text-white">Phone:</strong>{' '}
                  <a href="tel:+918180006916" className="font-semibold text-white hover:text-[#F5F0F9] tabular-nums">
                    8180006916
                  </a>
                </span>
              </div>
            </div>
          </div>

          {/* Certifications & Standards Row */}
          <div className="py-4 border-b border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-white/70 shrink-0">
              Certifications
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 flex-1 lg:max-w-4xl">
              {[
                { code: 'ISO 9001:2015', subtitle: 'Quality Management', shortCode: '9001:2015' },
                { code: 'ISO/IEC 20000-1:2018', subtitle: 'IT Service Management', shortCode: '20000-1:2018' },
                { code: 'ISO/IEC 27001:2022', subtitle: 'Information Security', shortCode: '27001:2022' },
              ].map((iso) => (
                <div
                  key={iso.code}
                  className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 flex items-center gap-2.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F5F0F9] flex flex-col items-center justify-center shrink-0 px-0.5">
                    <span className="font-display font-extrabold text-[9.5px] text-[#5D297D] leading-none">
                      ISO
                    </span>
                    <span className="font-mono font-bold text-[6.5px] text-[#181A20] tabular-nums leading-tight mt-0.5">
                      {iso.shortCode}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-xs text-white truncate tabular-nums">
                      {iso.code}
                    </div>
                    <div className="text-[11px] text-white/70 truncate">{iso.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Copyright & Non-Government Authority Disclosure */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-center sm:text-left">
            <div className="text-white/85 font-medium">
              © 2026 PugArch Technology Pvt Ltd. All rights reserved.
            </div>
            <div className="text-white/60">
              PugArch Technology is a private technology service provider and is not a government authority.
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      {scrollProgress > 18 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-[#5D297D] hover:text-white hover:bg-gradient-to-br hover:from-[#BC1823] hover:to-[#5D297D] hover:border-transparent shadow-[0_10px_28px_-6px_rgba(93,41,125,0.28)] flex items-center justify-center transition-all cursor-pointer animate-fade-slide-up"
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
