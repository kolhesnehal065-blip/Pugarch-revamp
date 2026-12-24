
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react';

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
import { scrollImmediate } from './components/SmoothScrollController';
import { ContextCursorPill } from './components/ContextCursorPill';
import { HomePage } from './views/HomePage';
import { CinematicFooter } from './components/cinematic/CinematicFooter';

const AboutPage = dynamic(() =>
  import('./views/AboutPage').then((m) => m.AboutPage),
);
const ProductsPage = dynamic(() =>
  import('./views/ProductsPage').then((m) => m.ProductsPage),
);
const ServicesPage = dynamic(() =>
  import('./views/ServicesPage').then((m) => m.ServicesPage),
);
const WorkPage = dynamic(() =>
  import('./views/WorkPage').then((m) => m.WorkPage),
);
const BlogsPage = dynamic(() =>
  import('./views/BlogsPage').then((m) => m.BlogsPage),
);
const CareersPage = dynamic(() =>
  import('./views/CareersPage').then((m) => m.CareersPage),
);
const ContactPage = dynamic(() =>
  import('./views/ContactPage').then((m) => m.ContactPage),
);
const TalkToUsPage = dynamic(() =>
  import('./views/TalkToUsPage').then((m) => m.TalkToUsPage),
);
const PoliciesPage = dynamic(() =>
  import('./views/PoliciesPage').then((m) => m.PoliciesPage),
);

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
  { id: 'about', key: 'legal-about', label: 'About Us' },
  { id: 'products', key: 'products', label: 'Products' },
  { id: 'services', key: 'services', label: 'Services' },
  {
    id: 'clients',
    key: 'home',
    label: 'Clients',
    sectionId: 'home-clients',
  },
  // { id: 'blog', key: 'blogs', label: 'Blog' },
];

export default function App() {
  const [route, setRoute] = useState<RouteKey>('home');
  const [activeProto, setActiveProto] = useState<PrototypeKey>('ems');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [focusJoinFormSignal, setFocusJoinFormSignal] = useState(0);
  const [sectionScrollSignal, setSectionScrollSignal] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [loadStage, setLoadStage] = useState<JourneyLoadStage>('init');

  const pageContainerRef = useRef<HTMLDivElement>(null);
  const scrollBarRef = useRef<HTMLDivElement>(null);
  const pendingSectionRef = useRef<string | null>(null);
  const skipAutoTopRef = useRef(false);

  const navigate = useCallback(
    (nextRoute: RouteKey, pushState = true, scrollTop = true) => {
      const validRoute = ROUTE_META[nextRoute] ? nextRoute : 'home';

      skipAutoTopRef.current = !scrollTop;

      if (scrollTop) {
        pendingSectionRef.current = null;
        setActiveSection(null);
        scrollImmediate(0);

        window.requestAnimationFrame(() => scrollImmediate(0));
      }

      setRoute(validRoute);
      setMobileMenuOpen(false);
      document.title = ROUTE_META[validRoute].title;

      if (
        pushState &&
        window.location.hash !== `#${validRoute}`
      ) {
        window.history.pushState(
          { route: validRoute },
          ROUTE_META[validRoute].title,
          `#${validRoute}`,
        );
      }
    },
    [],
  );

  const navigateToSection = useCallback(
    (targetRoute: RouteKey, sectionId: string) => {
      pendingSectionRef.current = sectionId;
      setActiveSection(sectionId);

      navigate(targetRoute, false, false);

      if (window.location.hash !== `#${sectionId}`) {
        window.history.pushState(
          { route: targetRoute, sectionId },
          ROUTE_META[targetRoute].title,
          `#${sectionId}`,
        );
      }

      setSectionScrollSignal((prev) => prev + 1);
    },
    [navigate],
  );

  // Handle route changes and section navigation.
  useEffect(() => {
    const targetSection = pendingSectionRef.current;

    if (targetSection) {
      let cancelled = false;

      const cancel = () => {
        cancelled = true;
        pendingSectionRef.current = null;
      };

      const jumpToTarget = () => {
        if (cancelled) return;

        const el = document.getElementById(targetSection);
        if (!el) return;

        const headerHeight =
          document.querySelector('header')?.getBoundingClientRect().height ??
          73;

        const targetY =
          el.getBoundingClientRect().top +
          window.scrollY -
          headerHeight;

        scrollImmediate(targetY);
      };

      const raf1 = window.requestAnimationFrame(() => {
        jumpToTarget();
        window.requestAnimationFrame(jumpToTarget);
      });

      const t1 = window.setTimeout(jumpToTarget, 140);

      const t2 = window.setTimeout(() => {
        jumpToTarget();
        pendingSectionRef.current = null;
      }, 340);

      window.addEventListener('wheel', cancel, {
        passive: true,
        once: true,
      });

      window.addEventListener('touchstart', cancel, {
        passive: true,
        once: true,
      });

      window.addEventListener('keydown', cancel, {
        passive: true,
        once: true,
      });

      return () => {
        cancelled = true;

        window.cancelAnimationFrame(raf1);
        window.clearTimeout(t1);
        window.clearTimeout(t2);

        window.removeEventListener('wheel', cancel);
        window.removeEventListener('touchstart', cancel);
        window.removeEventListener('keydown', cancel);
      };
    }

    if (skipAutoTopRef.current) {
      skipAutoTopRef.current = false;
      return;
    }

    scrollImmediate(0);

    const raf = window.requestAnimationFrame(() => scrollImmediate(0));

    return () => window.cancelAnimationFrame(raf);
  }, [route, sectionScrollSignal]);

  // Handle initial URL hash.
  useEffect(() => {
    const rawHash = window.location.hash.replace('#', '');

    if (rawHash === 'home-clients') {
      pendingSectionRef.current = 'home-clients';
      setSectionScrollSignal((prev) => prev + 1);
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

  // Highlight Clients navigation while its section is visible.
  useEffect(() => {
    if (route !== 'home') {
      setActiveSection(null);
      return;
    }

    const el = document.getElementById('home-clients');

    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActiveSection(
          entry.isIntersecting ? 'home-clients' : null,
        );
      },
      {
        rootMargin: '-15% 0px -25% 0px',
        threshold: 0,
      },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [route]);

  // Lock body scrolling while mobile navigation is open.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  // Handle browser back and forward navigation.
  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = parseHashRoute();
      navigate(nextRoute, false);
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [navigate]);

  // Scroll progress bar and back-to-top visibility.
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;

      const maxScroll = Math.max(
        document.body.scrollHeight - window.innerHeight,
        1,
      );

      const ratio = Math.min(
        1,
        Math.max(0, window.scrollY / maxScroll),
      );

      if (scrollBarRef.current) {
        scrollBarRef.current.style.transform =
          `scaleX(${ratio.toFixed(4)})`;
      }

      const nextScrolled = window.scrollY > 24;

      setIsScrolled((prev) =>
        prev === nextScrolled ? prev : nextScrolled,
      );

      const nextShowTop = ratio > 0.18;

      setShowScrollTop((prev) =>
        prev === nextShowTop ? prev : nextShowTop,
      );
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);

      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // Update cursor position without running work on every pointer event.
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId: number | null = null;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;

      const x = e.clientX;
      const y = e.clientY;

      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty(
          '--cursor-x',
          `${x}px`,
        );

        document.documentElement.style.setProperty(
          '--cursor-y',
          `${y}px`,
        );
      });
    };

    window.addEventListener('pointermove', onPointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);

      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleDownloadStandalonePage = (targetRoute: RouteKey) => {
    const meta = ROUTE_META[targetRoute];

    if (!meta) return;

    const currentHtml =
      pageContainerRef.current?.innerHTML ?? '';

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

    const blob = new Blob([standaloneHtml], {
      type: 'text/html;charset=utf-8',
    });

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
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/site-background.jpg')",
        }}
        aria-hidden="true"
      />

      <ContextCursorPill />

      <div
        className="hidden md:block fixed inset-0 pointer-events-none z-[5] ambient-cursor-glow transition-opacity duration-500"
        aria-hidden="true"
      />

      <PageLoader stage={loadStage} />

      {/* Top Scroll Progress Bar */}
      <div
        ref={scrollBarRef}
        className="fixed top-0 left-0 w-full origin-left h-[2px] bg-gradient-to-r from-[var(--lav-900)] via-[var(--lav-700)] to-[var(--lav-500)] z-50 will-change-transform"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />

      <header
        className={`sticky top-0 z-40 glass-nav nav-dark ${
          isScrolled
            ? 'shadow-[0_8px_30px_rgba(24,26,32,0.06)]'
            : ''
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

          <nav
            className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-slate-600"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = item.sectionId
                ? route === item.key &&
                  activeSection === item.sectionId
                : route === item.key &&
                  !(
                    item.key === 'home' &&
                    activeSection === 'home-clients'
                  );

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
                  className={`nav-link py-1 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? 'nav-active' : ''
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
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full btn-brand-primary text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 magnetic-arrow"
                aria-hidden="true"
              />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Side Drawer */}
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
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
                />

                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{
                    type: 'spring',
                    stiffness: 360,
                    damping: 34,
                    mass: 0.9,
                  }}
                  className="absolute right-0 top-0 flex h-[100dvh] w-[min(84vw,320px)] flex-col bg-white/98 shadow-[-20px_0_50px_-15px_rgba(8,8,10,0.3)] backdrop-blur-xl"
                >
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
                      className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <nav
                    className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5"
                    aria-label="Mobile navigation"
                  >
                    {NAV_LINKS.map((item, idx) => {
                      const active = item.sectionId
                        ? route === item.key &&
                          activeSection === item.sectionId
                        : route === item.key &&
                          !(
                            item.key === 'home' &&
                            activeSection === 'home-clients'
                          );

                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.04 + idx * 0.035,
                            duration: 0.28,
                          }}
                          onClick={() => {
                            if (item.sectionId) {
                              navigateToSection(item.key, item.sectionId);
                            } else {
                              navigate(item.key);
                            }
                          }}
                          aria-current={active ? 'page' : undefined}
                          className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[15px] font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#08080a] text-white font-semibold shadow-sm'
                              : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                          }`}
                        >
                          <span>{item.label}</span>

                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          )}
                        </motion.button>
                      );
                    })}
                  </nav>

                  <div className="border-t border-slate-200/80 px-4 py-4 space-y-3 shrink-0 bg-slate-50/70">
                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#08080a] px-5 py-3 text-xs font-semibold text-white shadow-[0_10px_22px_-8px_rgba(8,8,10,0.45)] transition-transform active:scale-[0.98] cursor-pointer"
                    >
                      <span>Get in Touch</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      />
                    </button>

                    <div className="grid grid-cols-3 gap-1.5 text-[11.5px]">
                      <button
                        type="button"
                        onClick={() => navigate('terms')}
                        className="rounded-lg bg-white border border-slate-200/80 px-2 py-2 text-center font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        Terms
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('privacy')}
                        className="rounded-lg bg-white border border-slate-200/80 px-2 py-2 text-center font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        Privacy
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('whatsapp-policy')}
                        className="rounded-lg bg-white border border-slate-200/80 px-2 py-2 text-center font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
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

      <div
        ref={pageContainerRef}
        className="flex-1 relative z-10"
      >
        <div key={route} className="animate-fade-slide-up">
          {route === 'home' && (
            <HomePage
              onNavigate={navigate}
              onSelectPrototype={(proto) => setActiveProto(proto)}
              onJourneyStage={setLoadStage}
            />
          )}

          {route === 'about' && (
            <AboutPage onNavigate={navigate} />
          )}

          {route === 'products' && (
            <ProductsPage onNavigate={navigate} />
          )}

          {route === 'services' && (
            <ServicesPage onNavigate={navigate} />
          )}

          {route === 'work' && (
            <WorkPage
              activeProto={activeProto}
              onSelectPrototype={(proto) => setActiveProto(proto)}
              onNavigate={navigate}
            />
          )}

          {route === 'blogs' && (
            <BlogsPage onNavigate={navigate} />
          )}

          {route === 'careers' && (
            <CareersPage
              onNavigate={navigate}
              focusJoinFormSignal={focusJoinFormSignal}
            />
          )}

          {route === 'contact' && (
            <ContactPage onNavigate={navigate} />
          )}

          {route === 'talk-to-us' && <TalkToUsPage />}

          {(route === 'legal-about' ||
            route === 'legal-contact' ||
            route === 'terms' ||
            route === 'privacy' ||
            route === 'whatsapp-policy') && (
            <PoliciesPage
              policyType={route}
              onNavigate={navigate}
            />
          )}
        </div>
      </div>

      <CinematicFooter
        routeKey={route}
        onNavigate={navigate}
        onJoinTeam={() => {
          navigate('careers', true, false);
          setFocusJoinFormSignal((prev) => prev + 1);
        }}
        onRequestDemo={() => navigate('talk-to-us')}
        onExportHtml={() => setExportModalOpen(true)}
        email={COMPANY_INFO.email}
        phone={COMPANY_INFO.phone}
      />

      {/* Floating Back-to-Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => scrollImmediate(0)}
          aria-label="Scroll back to top"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 backdrop-blur-md border border-[var(--lav-100)] text-[#111315] hover:text-white hover:bg-[var(--lav-900)] hover:border-[var(--lav-700)] shadow-[0_10px_28px_-6px_rgba(17,19,21,0.18)] flex items-center justify-center transition-all cursor-pointer animate-fade-slide-up"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      <PageExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        onDownloadPage={handleDownloadStandalonePage}
      />
    </div>
  );
}
