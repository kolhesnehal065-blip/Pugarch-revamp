'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Building2, Mail, MapPin, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import {
  COMPANY_INFO,
  PrototypeKey,
  ROUTE_META,
  RouteKey,
} from './data/pugarchData';
import { PugArchLogo } from './components/PugArchLogo';
import { PageExportModal } from './components/PageExportModal';
import { PageLoader, type JourneyLoadStage } from './components/PageLoader';
import { MagneticButton } from './components/MagneticButton';
import { SmoothScrollController } from './components/SmoothScrollController';
import { ContextCursorPill } from './components/ContextCursorPill';
import { SectionProgressDots } from './components/SectionProgressDots';
import { TouchGlow } from './components/motion/TouchGlow';
import { HomePage } from './views/HomePage';

const AboutPage = dynamic(() => import('./views/AboutPage').then((m) => m.AboutPage));
const ProductsPage = dynamic(() => import('./views/ProductsPage').then((m) => m.ProductsPage));
const ServicesPage = dynamic(() => import('./views/ServicesPage').then((m) => m.ServicesPage));
const BlogsPage = dynamic(() => import('./views/BlogsPage').then((m) => m.BlogsPage));
const ContactPage = dynamic(() => import('./views/ContactPage').then((m) => m.ContactPage));
const PoliciesPage = dynamic(() => import('./views/PoliciesPage').then((m) => m.PoliciesPage));
import { CinematicFooter } from './components/cinematic/CinematicFooter';

gsap.registerPlugin(ScrollTrigger);

function parseHashRoute(): RouteKey {
  if (typeof window === 'undefined') return 'home';
  const rawHash = window.location.hash.replace('#', '');
  if (rawHash === 'talk-to-us' || rawHash === 'careers') return 'contact';
  if (rawHash === 'home-clients' || rawHash === 'clients') return 'home';
  const hash = rawHash as RouteKey;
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
  { id: 'about', key: 'legal-about', label: 'About Us' },
  { id: 'products', key: 'products', label: 'Products' },
  { id: 'services', key: 'services', label: 'Services' },
  { id: 'clients', key: 'home', label: 'Clients', sectionId: 'home-clients' }
  // { id: 'blog', key: 'blogs', label: 'Blog' },
];

export default function App() {
  const [route, setRoute] = useState<RouteKey>('home');
  const [activeProto, setActiveProto] = useState<PrototypeKey>('ems');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [loadStage, setLoadStage] = useState<JourneyLoadStage>('init');
  const pageContainerRef = useRef<HTMLDivElement>(null);
  const scrollBarRef = useRef<HTMLDivElement>(null);
  const shouldScrollTopRef = useRef(false);
  const pendingSectionRef = useRef<string | null>(null);

  const resetScrollToTop = useCallback(() => {
    window.dispatchEvent(new Event('pugarch:scroll-top'));
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const scrollToSection = useCallback((sectionId: string, immediate = false) => {
    const el = document.getElementById(sectionId);
    if (!el) return false;

    const header = document.querySelector('header');
    const headerHeight = header ? Math.ceil(header.getBoundingClientRect().height) : 72;

    const detail = {
      id: sectionId,
      offset: -headerHeight,
      immediate,
      handled: false,
    };
    window.dispatchEvent(new CustomEvent('pugarch:scroll-to-section', { detail }));

    if (!detail.handled) {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerHeight);
      window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
    }
    return true;
  }, []);

  // Prevent browser from restoring mid-page or bottom scroll offsets on reload or navigation
  useEffect(() => {
    if (typeof window === 'undefined' || !('scrollRestoration' in window.history)) return;
    const prev = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    resetScrollToTop();
    return () => {
      window.history.scrollRestoration = prev;
    };
  }, [resetScrollToTop]);

  const navigate = useCallback((nextRoute: RouteKey, pushState = true, scrollTop = true) => {
    const validRoute = ROUTE_META[nextRoute] ? nextRoute : 'home';
    shouldScrollTopRef.current = scrollTop;
    if (scrollTop) {
      pendingSectionRef.current = null;
    }
    setRoute(validRoute);
    setMobileMenuOpen(false);
    document.title = ROUTE_META[validRoute].title;

    if (pushState && window.location.hash !== `#${validRoute}`) {
      window.history.pushState({ route: validRoute }, ROUTE_META[validRoute].title, `#${validRoute}`);
    }

    if (scrollTop) {
      resetScrollToTop();
    }
  }, [resetScrollToTop]);

  const navigateToSection = useCallback((nextRoute: RouteKey, sectionId: string) => {
    const validRoute = ROUTE_META[nextRoute] ? nextRoute : 'home';
    const isSameRoute = route === validRoute;
    const wasMobileMenuOpen = mobileMenuOpen;

    shouldScrollTopRef.current = false;
    setMobileMenuOpen(false);
    document.title = ROUTE_META[validRoute].title;

    if (window.location.hash !== `#${sectionId}`) {
      window.history.pushState({ route: validRoute, sectionId }, ROUTE_META[validRoute].title, `#${sectionId}`);
    }

    if (isSameRoute && !wasMobileMenuOpen) {
      pendingSectionRef.current = null;
      scrollToSection(sectionId);
      return;
    }

    pendingSectionRef.current = sectionId;
    if (!isSameRoute) {
      setRoute(validRoute);
    }
  }, [mobileMenuOpen, route, scrollToSection]);

  useEffect(() => {
    const rawHash = window.location.hash.replace('#', '');
    if (rawHash === 'home-clients' || rawHash === 'clients') {
      pendingSectionRef.current = 'home-clients';
    }
    const initialRoute = parseHashRoute();
    if (initialRoute !== 'home') {
      setRoute(initialRoute);
      const waitFonts =
        typeof document !== 'undefined' && 'fonts' in document
          ? Promise.race([
              document.fonts.ready,
              new Promise((resolve) => window.setTimeout(resolve, 1000)),
            ])
          : Promise.resolve();
      void waitFonts.then(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setLoadStage('ready'));
        });
      });
    }
  }, []);

  useEffect(() => {
    document.title = ROUTE_META[route].title;
  }, [route]);

  // Lock body scroll & close on Escape while mobile side drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  // Ensure new routes open at the very top (or scroll to a requested section) after body scroll lock
  // is released and layout paints, and refresh GSAP ScrollTrigger positions across all screen sizes.
  useEffect(() => {
    if (mobileMenuOpen) return;

    const pendingSection = pendingSectionRef.current;
    if (pendingSection) {
      pendingSectionRef.current = null;
      let cancelled = false;
      let attempts = 0;
      let rafId = 0;
      let settleTimer = 0;

      const tryScroll = () => {
        if (cancelled) return;
        const found = scrollToSection(pendingSection);
        if (found) {
          settleTimer = window.setTimeout(() => {
            ScrollTrigger.refresh(true);
          }, 320);
          return;
        }
        if (attempts < 20) {
          attempts += 1;
          rafId = requestAnimationFrame(tryScroll);
        }
      };

      rafId = requestAnimationFrame(tryScroll);
      return () => {
        cancelled = true;
        cancelAnimationFrame(rafId);
        window.clearTimeout(settleTimer);
      };
    }

    if (shouldScrollTopRef.current) {
      shouldScrollTopRef.current = false;
      resetScrollToTop();
      const rafId = requestAnimationFrame(() => {
        resetScrollToTop();
      });
      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh(true);
      }, 320);
      return () => {
        cancelAnimationFrame(rafId);
        window.clearTimeout(refreshTimer);
      };
    }
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh(true);
    }, 320);
    return () => window.clearTimeout(refreshTimer);
  }, [route, mobileMenuOpen, resetScrollToTop, scrollToSection]);

  useEffect(() => {
    const handlePopState = () => {
      const rawHash = window.location.hash.replace('#', '');
      if (rawHash === 'home-clients' || rawHash === 'clients') {
        navigateToSection('home', 'home-clients');
        return;
      }
      const nextRoute = parseHashRoute();
      navigate(nextRoute, false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [navigate, navigateToSection]);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (scrollBarRef.current) {
        scrollBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      const nextScrolled = window.scrollY > 24;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      const nextShowTop = ratio > 0.18;
      setShowScrollTop((prev) => (prev === nextShowTop ? prev : nextShowTop));
    };
    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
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
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111315] relative overflow-x-clip">
      <SmoothScrollController />

      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/site-background.jpg')" }}
        aria-hidden="true"
      />

      <ContextCursorPill />
      <SectionProgressDots route={route} />
      <TouchGlow />

      <div
        className="hidden md:block fixed inset-0 pointer-events-none z-[5] ambient-cursor-glow transition-opacity duration-500"
        aria-hidden="true"
      />

      {/* Consistent Studio Page Loader (stays visible until CinematicJourney is ready) */}
      <PageLoader stage={loadStage} />

      {/* Top Scroll Progress Bar */}
      <div
        ref={scrollBarRef}
        className="fixed top-0 left-0 w-full origin-left h-[2px] bg-gradient-to-r from-[var(--lav-900)] via-[var(--lav-700)] to-[var(--lav-500)] z-50 will-change-transform"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />

      <header
        className={`sticky top-0 z-40 glass-nav ${
          isScrolled ? 'shadow-[0_10px_30px_-10px_rgba(80,40,112,0.14)]' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-8">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-left cursor-pointer whitespace-nowrap shrink-0 rounded-lg hover:scale-[1.03] transition-transform duration-300"
            aria-label="PugArch Technology Home"
          >
            <PugArchLogo variant="header" />
          </button>

          <nav className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-[#3A2352]" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const active = !item.sectionId && route === item.key;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.sectionId) {
                      navigateToSection(item.key, item.sectionId);
                    } else {
                      navigate(item.key);
                    }
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-link py-1 hover:text-[#B81020] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${active ? 'nav-active' : ''
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton
              onClick={() => navigate('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full pointer-coarse:min-h-11 btn-brand-primary text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 magnetic-arrow" aria-hidden="true" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 pointer-coarse:p-3 rounded-xl bg-[#F7F3F5] border border-[#502870]/15 hover:bg-[#E9DCEB]/80 text-[#502870] hover:text-[#B81020] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Side Drawer (rendered via Portal to avoid sticky/backdrop clipping) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <div
                className="fixed inset-0 z-[90] lg:hidden"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation menu"
              >
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
                />

                {/* Right Slide-In Sidebar */}
                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', stiffness: 360, damping: 34, mass: 0.9 }}
                  className="absolute right-0 top-0 flex h-[100dvh] w-[min(84vw,320px)] flex-col bg-white/98 shadow-[-20px_0_50px_-15px_rgba(8,8,10,0.3)] backdrop-blur-xl"
                >
                  {/* Drawer Header */}
                  <div className="flex items-center justify-between border-b border-slate-200/80 px-5 h-16 shrink-0">
                    <button
                      type="button"
                      onClick={() => navigate('home')}
                      aria-label="PugArch Technology Home"
                      className="cursor-pointer"
                    >
                      <PugArchLogo variant="header" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(false)}
                      aria-label="Close menu"
                      className="grid h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11 place-items-center rounded-full border border-slate-200 bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  {/* Navigation Links */}
                  <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5" aria-label="Mobile navigation">
                    {NAV_LINKS.map((item, idx) => {
                      const active = !item.sectionId && route === item.key;
                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.04 + idx * 0.035, duration: 0.28 }}
                          onClick={() => {
                            if (item.sectionId) {
                              navigateToSection(item.key, item.sectionId);
                            } else {
                              navigate(item.key);
                            }
                          }}
                          aria-current={active ? 'page' : undefined}
                          className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[15px] font-medium transition-all cursor-pointer ${
                            active
                              ? 'bg-gradient-to-r from-[#502870] to-[#B81020] text-white font-semibold shadow-[0_10px_22px_-8px_rgba(80,40,112,0.45)]'
                              : 'text-[#502870] hover:bg-[#502870]/10 hover:text-[#B81020]'
                          }`}
                        >
                          <span>{item.label}</span>
                          {active && <span className="h-1.5 w-1.5 rounded-full bg-white/90" />}
                        </motion.button>
                      );
                    })}
                  </nav>

                  {/* Drawer Footer CTA & Legal Links */}
                  <div className="border-t border-slate-200/80 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-3 shrink-0 bg-slate-50/70">
                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] px-5 py-3 text-xs font-semibold text-white shadow-[0_10px_22px_-8px_rgba(80,40,112,0.45)] transition-transform active:scale-[0.98] cursor-pointer"
                    >
                      <span>Get in Touch</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <div className="grid grid-cols-3 gap-1.5 text-xs">
                      <button
                        type="button"
                        onClick={() => navigate('terms')}
                        className="rounded-lg bg-white border border-slate-200/80 px-2 py-2 pointer-coarse:min-h-11 text-center font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        Terms
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('privacy')}
                        className="rounded-lg bg-white border border-slate-200/80 px-2 py-2 pointer-coarse:min-h-11 text-center font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        Privacy
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('whatsapp-policy')}
                        className="rounded-lg bg-white border border-slate-200/80 px-2 py-2 pointer-coarse:min-h-11 text-center font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        WhatsApp
                      </button>
                    </div>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}

      <div ref={pageContainerRef} className="flex-1 relative z-10">
        <div key={route} className="animate-fade-slide-up">
          {route === 'home' && (
            <HomePage
              onNavigate={navigate}
              onSelectPrototype={(proto) => setActiveProto(proto)}
              onJourneyStage={setLoadStage}
            />
          )}
          {route === 'about' && <AboutPage onNavigate={navigate} />}
          {route === 'products' && <ProductsPage onNavigate={navigate} />}
          {route === 'services' && <ServicesPage onNavigate={navigate} />}
          
          {route === 'blogs' && <BlogsPage onNavigate={navigate} />}
          {route === 'contact' && <ContactPage onNavigate={navigate} />}
          {(route === 'legal-about' ||
            route === 'legal-contact' ||
            route === 'terms' ||
            route === 'privacy' ||
            route === 'whatsapp-policy') && (
            <PoliciesPage policyType={route} onNavigate={navigate} />
          )}
        </div>
      </div>

      <CinematicFooter
        routeKey={route}
        onNavigate={navigate}
        onJoinTeam={() => navigate('contact')}
        onRequestDemo={() => navigate('contact')}
        onExportHtml={() => setExportModalOpen(true)}
        email={COMPANY_INFO.email}
        phone={COMPANY_INFO.phone}
      />

      {/* Floating Back-to-Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-6 sm:right-6 z-40 w-11 h-11 rounded-full bg-white/95 backdrop-blur-md border border-[var(--lav-100)] text-[#111315] hover:text-white hover:bg-[var(--lav-900)] hover:border-[var(--lav-700)] shadow-[0_10px_28px_-6px_rgba(17,19,21,0.18)] flex items-center justify-center transition-all cursor-pointer animate-fade-slide-up"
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
