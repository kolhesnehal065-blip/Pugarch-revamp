'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronRight, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { RouteKey } from '../../data/pugarchData';
import { quadMatrix } from '../journey/homography';
import type { Quad } from '../journey/design';
import { PRODUCTS, type Product } from './data';
import { ProductsMobileShowcase } from './ProductsMobileShowcase';
import { PORTRAIT_QUERY } from '../journey/portrait';
import { MobileStage } from '../motion/MobileStage';

gsap.registerPlugin(ScrollTrigger);

const ProductsScene = dynamic(() => import('./ProductsScene'), { ssr: false });
const MobileProductsCanvas = dynamic(() => import('./MobileProductsCanvas'), { ssr: false });
const HEADER = 73;
const CARD_W = 328;
const CARD_H = 188;

const ICONS: Record<Product['icon'], string> = {
  pin: 'M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z',
  boxes: 'M8 3h8v8H8zM3 13h8v8H3zM13 13h8v8h-8z',
  people: 'M9 11a4 4 0 100-8 4 4 0 000 8zm8 0a3 3 0 100-6 3 3 0 000 6zM1 20c0-4 4-7 8-7s8 3 8 7zm17 0c0-3-1-5-3-6.500 4-1 8 2 8 6.500z',
  tree: 'M12 2l6 8h-3l5 7h-6.500v5h-3v-5H4l5-7H6z',
};

const focusWithoutScroll = (el: HTMLButtonElement | null) => el?.focus({ preventScroll: true });

function CardBody({ product }: { product: Product }) {
  return (
    <>
      <svg viewBox="0 0 24 24" fill="#502870" aria-hidden="true" className="h-10 w-10 shrink-0">
        <path d={ICONS[product.icon]} />
      </svg>
      <span className="block min-w-0">
        <span className="block text-[20px] font-bold leading-[24px] text-[#0b0b0f]">
          {product.title[0]}<br />{product.title[1]}
        </span>
        <span className="mt-2 block text-[14px] font-medium text-[#22232a]">{product.tagline}</span>
        <span data-p-desc className="mt-2 block text-[13.5px] leading-[18px] text-[#474953]">{product.description}</span>
      </span>
    </>
  );
}

const glass =
  'border border-[#A574C8]/80 bg-gradient-to-br from-white/92 via-[#F7F3F5]/88 to-[#E9DCEB]/78 shadow-[0_20px_40px_-20px_rgba(75,46,131,0.28),inset_0_0_20px_rgba(255,255,255,0.75)]';

interface Props {
  onNavigate: (route: RouteKey) => void;
}

export function ProductsJourney({ onNavigate }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const sceneBox = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [portrait, setPortrait] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReduced = useReducedMotion();
  const [cinematic, setCinematic] = useState(false);
  const [sceneMounted, setSceneMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [scale, setScale] = useState(1);
  const [portraitScale, setPortraitScale] = useState(1);
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)');
    const desktop = window.matchMedia('(min-width: 768px) and (min-aspect-ratio: 5/4)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const webgl = !!document.createElement('canvas').getContext('webgl2');
    const upright = window.matchMedia(PORTRAIT_QUERY);
    const decide = () => {
      const mob = mobile.matches;
      const tall = webgl && !reduced.matches && !desktop.matches && !mob && (upright.matches || !desktop.matches);
      setIsMobile(mob);
      setIsDesktop(desktop.matches);
      setPortrait(tall);
      setCinematic(webgl && !reduced.matches && (desktop.matches || tall));
    };
    decide();
    mobile.addEventListener('change', decide);
    upright.addEventListener('change', decide);
    desktop.addEventListener('change', decide);
    reduced.addEventListener('change', decide);
    return () => {
      mobile.removeEventListener('change', decide);
      desktop.removeEventListener('change', decide);
      upright.removeEventListener('change', decide);
      reduced.removeEventListener('change', decide);
    };
  }, []);

  // Pre-warm the WebGL scene once during idle time so first scroll never stalls
  // on context creation, RoomEnvironment PMREM generation, or shader compilation.
  useEffect(() => {
    if (!cinematic) {
      setSceneMounted(false);
      return;
    }
    if (sceneMounted) return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setSceneMounted(true), { timeout: 1500 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setSceneMounted(true), 600);
    return () => window.clearTimeout(timer);
  }, [cinematic, sceneMounted]);

  // Portrait/mobile: scale the fixed 1672x875 desktop coordinate canvas proportionally to fit viewport width.
  useEffect(() => {
    const el = sceneBox.current;
    if (!portrait || !el) return;
    const measure = () => {
      if (el.clientWidth > 0) {
        setPortraitScale(el.clientWidth / 1672);
      }
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [portrait, cinematic]);

  useEffect(() => {
    const el = portrait ? sceneBox.current : stage.current;
    const root = track.current;
    if (!cinematic || !el || !root) return;
    const resize = new ResizeObserver(() => {
      if (portrait) {
        if (el.clientWidth > 0) setPortraitScale(el.clientWidth / 1672);
      } else {
        setScale(Math.min(el.clientWidth / 1672, el.clientHeight / 875));
      }
    });
    resize.observe(el);
    // Keep WebGL mounted once warmed up; toggle frameloop when near/in view so scrolling never re-creates the context.
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setSceneMounted(true);
        setActive(e.isIntersecting);
      },
      { rootMargin: '600px' },
    );
    near.observe(root);

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (portrait) {
        // Mobile (<768px): compact zero-dead-space section with full live 0 -> 1 scroll choreography
        // (islands fly in & spin, ribbons draw, red cubes glide, center logo spins, cards glide up).
        mm.add('(max-width: 767px)', () => {
          const tl = gsap.timeline({
            defaults: { ease: 'power1.out' },
            scrollTrigger: {
              trigger: root,
              start: 'top 95%',
              end: 'center 40%',
              scrub: 0.15,
              invalidateOnRefresh: true,
            },
            onUpdate: () => void (progress.current = tl.progress()),
          });

          tl.to({}, { duration: 1 }, 0);
          PRODUCTS.forEach((_, i) => {
            tl.fromTo(
              `[data-p-card="${i}"]`,
              { y: 40, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.45 },
              0.04 + i * 0.12,
            );
          });
          progress.current = tl.progress();

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        });

        // Tablet portrait (>=768px): scrubbed sticky 3D reveal with directional snap to labels.
        mm.add('(min-width: 768px)', () => {
          const tl = gsap.timeline({
            defaults: { ease: 'power1.out' },
            scrollTrigger: {
              trigger: root,
              start: 'top top+=72',
              end: 'bottom bottom',
              scrub: 0.18,
              invalidateOnRefresh: true,
              snap: {
                snapTo: 'labelsDirectional',
                duration: { min: 0.25, max: 0.5 },
                delay: 0.08,
                ease: 'power2.inOut',
              },
            },
            onUpdate: () => void (progress.current = Math.min(1, tl.progress() / 0.88)),
          });
          tl.addLabel('start', 0)
            .to({}, { duration: 0.88 }, 0);
          PRODUCTS.forEach((_, i) => {
            tl.fromTo(
              `[data-p-card="${i}"]`,
              { y: 44, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.42 },
              0.04 + i * 0.1,
            );
          });
          tl.addLabel('revealed', 0.88)
            .to({}, { duration: 0.12 })
            .addLabel('end');
          progress.current = Math.min(1, tl.progress() / 0.88);
          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        });
        return;
      }

      // Desktop pinned 3D showcase: keep scrub with labels, short end hold pause, and directional snap.
      const tl = gsap.timeline({
        defaults: { ease: 'power1.out' },
        scrollTrigger: {
          trigger: root,
          start: `top top+=${HEADER}`,
          end: 'bottom bottom',
          scrub: 0.15,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 'labelsDirectional',
            duration: { min: 0.25, max: 0.5 },
            delay: 0.08,
            ease: 'power2.inOut',
          },
        },
        onUpdate: () => void (progress.current = tl.progress()),
      });
      tl.addLabel('start', 0)
        .to({}, { duration: 1 }, 0);
      // Convert heading to a fast one-shot reveal so it never freezes mid-glide.
      gsap.fromTo(
        '[data-p-head]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          force3D: false,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            toggleActions: 'play none none none',
            invalidateOnRefresh: true,
          },
        },
      );
      // Spread all 4 cards continuously across the sticky track, then hold briefly at the end.
      PRODUCTS.forEach((_, i) => {
        const at = 0.04 + i * 0.12;
        const dur = 0.46;
        tl.fromTo(
          `[data-p-card="${i}"]`,
          { y: 44, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: dur },
          at,
        );
      });
      tl.addLabel('revealed', 0.96)
        .to({}, { duration: 0.08 })
        .addLabel('end');
      progress.current = tl.progress();
    }, root);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshTimer);
      resize.disconnect();
      near.disconnect();
      mm.revert();
      ctx.revert();
      progress.current = 0;
    };
  }, [cinematic, portrait]);

  useEffect(() => {
    if (!selected) return;
    const opener = document.activeElement as HTMLElement | null;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', close);
    // Hold the page still behind the popup.
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', close);
      document.documentElement.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, [selected]);

  const heading = (
    <>
      <p data-p-head className="flex items-center justify-center gap-3 sm:gap-4 text-[11px] sm:text-[13px] md:text-[15px] font-semibold uppercase tracking-[0.14em] text-[#111315]">
        <span className="h-px w-10 sm:w-32 md:w-56 bg-gradient-to-l from-[var(--lav-300)]/70 to-transparent" aria-hidden="true" />
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--lav-700)]" />
          Our Products
        </span>
        <span className="h-px w-10 sm:w-32 md:w-56 bg-gradient-to-r from-[var(--lav-300)]/70 to-transparent" aria-hidden="true" />
      </p>
      <h2 data-p-head className="mt-4 font-bold leading-[1.18] tracking-[-0.02em] text-[#0b0b0f]" style={{ fontSize: isDesktop ? 46 : 'clamp(1.65rem,6vw,2.6rem)', fontFamily: 'var(--font-inter)' }}>
        Innovative Solutions<br />for a <span className="text-[var(--lav-700)]">Smarter</span> Tomorrow.
      </h2>
      <p data-p-head className="mt-2.5 sm:mt-4 text-[13.5px] sm:text-[15.5px] lg:text-[17px] leading-snug sm:leading-6 text-[#2b2d35]">
        Powering efficiency, productivity and sustainability<br className="hidden sm:block" /> across diverse industries.
      </p>
    </>
  );

  return (
    <div className="relative" style={{ background: 'radial-gradient(ellipse 76% 66% at 50% 30%, #FFFFFF 0%, #F7F3F5 40%, #E9DCEB 76%, #E3D4E5 100%)' }}>
      {/* Soft top seam blend from CinematicJourney (kept behind content so it never washes out text) */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-x-0 top-0 z-0 h-28 sm:h-36"
        style={{
          background:
            'linear-gradient(180deg, #F1E9EF 0%, rgba(241, 233, 239, 0.65) 45%, rgba(241, 233, 239, 0) 100%)',
        }}
      />
      {/* Soft bottom seam blend into the Clients section (above the 3D canvas so the platform and grid lines dissolve smoothly) */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 z-20 md:h-48 lg:h-56"
        style={{
          background:
            'linear-gradient(180deg, rgba(244, 238, 242, 0) 0%, rgba(244, 238, 242, 0.14) 24%, rgba(244, 238, 242, 0.42) 48%, rgba(244, 238, 242, 0.76) 72%, rgba(244, 238, 242, 0.95) 88%, #F4EEF2 100%)',
        }}
      />
      {isMobile ? (
        <ProductsMobileShowcase onSelect={setSelected} />
      ) : portrait ? (
        <div ref={track} className="relative z-10 w-full h-auto min-h-0 py-8 pb-4 md:h-[150svh] md:py-0">
          <div className="flex flex-col justify-center overflow-hidden md:sticky md:top-[72px] md:min-h-[calc(100dvh-72px)] md:py-4">
          {/* Heading kept outside the scaled canvas so it remains naturally readable on mobile & tablet */}
          <div className="relative z-10 px-4 pb-2 sm:pb-4 text-center">
            {heading}
          </div>

          {/* Fixed-aspect-ratio viewport container matching the exact desktop coordinate system (1672 x 875) */}
          <div
            ref={sceneBox}
            className="relative w-full overflow-hidden"
            style={{ aspectRatio: '1672 / 875' }}
          >
            {/* 3D WebGL scene without anchors prop: renders exact desktop islands, ribbons, cubes & centered logo */}
            {sceneMounted && <ProductsScene progress={progress} active={active} />}

            {/* Fixed desktop coordinate overlay scaled proportionally to fit viewport width */}
            <div
              className="pointer-events-none"
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                width: 1672,
                height: 875,
                transformOrigin: 'top center',
                transform: `translateX(-50%) scale(${portraitScale})`,
              }}
            >
              {PRODUCTS.map((product, i) => {
                const quad = product.card.map(([x, y]) => [x, y - 33]) as Quad;
                return (
                  <div key={product.key} data-p-card={i} className="absolute inset-0 will-change-[transform,opacity]">
                    <button
                      type="button"
                      onClick={() => setSelected(product)}
                      aria-label={`${product.title.join(' ')}: view features`}
                      className={`${glass} pointer-events-auto absolute left-0 top-0 flex items-center gap-4 rounded-xl px-5 text-left cursor-pointer hover:bg-white/75`}
                      style={{
                        width: CARD_W,
                        height: CARD_H,
                        transformOrigin: '0 0',
                        transform: quadMatrix(CARD_W, CARD_H, quad),
                        transition: 'background-color .25s',
                      }}
                    >
                      <CardBody product={product} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          </div>
        </div>
      ) : cinematic ? (
        <div ref={track} className="relative z-10" style={{ height: `calc(165vh - ${HEADER}px)` }}>
          <div ref={stage} className="sticky overflow-hidden" style={{ top: HEADER, height: `calc(100dvh - ${HEADER}px)` }}>
            {sceneMounted && <ProductsScene progress={progress} active={active} />}
            <div
              className="absolute left-1/2 top-1/2 pointer-events-none"
              style={{ width: 1672, height: 875, transform: `translate(-50%,-50%) scale(${scale})` }}
            >
              <div className="absolute inset-x-0 text-center" style={{ top: 27 }}>{heading}</div>
              {PRODUCTS.map((product, i) => {
                const quad = product.card.map(([x, y]) => [x, y - 33]) as Quad;
                return (
                  <div key={product.key} data-p-card={i} className="absolute inset-0 will-change-[transform,opacity]">
                    <button
                      type="button"
                      onClick={() => setSelected(product)}
                      aria-label={`${product.title.join(' ')}: view features`}
                      className={`${glass} pointer-events-auto absolute left-0 top-0 flex items-center gap-4 rounded-xl px-5 text-left cursor-pointer hover:bg-white/75`}
                      style={{ width: CARD_W, height: CARD_H, transformOrigin: '0 0', transform: quadMatrix(CARD_W, CARD_H, quad), transition: 'background-color .25s' }}
                    >
                      <CardBody product={product} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div data-mobile-stage-host className="relative z-10 px-5 py-16 sm:py-20 text-center overflow-x-clip">
          <style>{`
            @keyframes p-mob-sheen {
              0% { transform: translateX(-140%) skewX(-18deg); }
              42%, 100% { transform: translateX(340%) skewX(-18deg); }
            }
            @keyframes p-mob-bob {
              0%, 100% { transform: translate3d(0, 0, 0); }
              50% { transform: translate3d(0, -5px, 0); }
            }
            .p-mob-sheen { animation: p-mob-sheen 7s ease-in-out infinite; }
            .p-mob-bob { animation: p-mob-bob 6s ease-in-out infinite; }
            .p-mob-bob-delay { animation: p-mob-bob 6.6s ease-in-out infinite; animation-delay: 1.4s; }
            @media (prefers-reduced-motion: reduce) {
              .p-mob-sheen, .p-mob-bob, .p-mob-bob-delay { animation: none; }
            }
          `}</style>
          {/* Orbital rings, chrome ribbons and cubes, driven by scroll */}
          <MobileStage Canvas={MobileProductsCanvas} />
          <motion.div
            className="relative"
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {heading}
          </motion.div>
          <div className="relative mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2 [perspective:900px]">
            {PRODUCTS.map((product, i) => (
              <motion.button
                key={product.key}
                type="button"
                onClick={() => setSelected(product)}
                initial={prefersReduced ? undefined : { opacity: 0, y: 28, rotateX: 10, scale: 0.97 }}
                whileInView={
                  prefersReduced
                    ? undefined
                    : {
                      opacity: 1,
                      y: 0,
                      rotateX: i < 2 ? 1.5 : -1,
                      rotateY: i % 2 === 0 ? 7 : -7,
                      rotateZ: i % 2 === 0 ? 1.2 : -1.2,
                      scale: 1,
                    }
                }
                viewport={{ once: true, amount: 0.12 }}
                whileTap={prefersReduced ? undefined : { scale: 0.975 }}
                transition={{ duration: 0.58, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className={`${glass} ${i % 2 === 0 ? 'p-mob-bob' : 'p-mob-bob-delay'} group relative overflow-hidden flex items-center gap-3.5 sm:gap-4 rounded-xl px-4 py-4 sm:px-5 sm:py-5 text-left cursor-pointer transition-colors hover:bg-white/95`}
              >
                <span aria-hidden="true" className="p-mob-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
                <CardBody product={product} />
                <ChevronRight
                  aria-hidden="true"
                  className="ml-auto mt-1 h-4 w-4 shrink-0 text-[#502870]/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#B81020]"
                />
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Rendered on <body>: the page wrapper is transformed, which would otherwise
          position this "fixed" popup against the whole page and scroll away. */}
      {selected && createPortal(
        <div data-lenis-prevent className="fixed inset-0 z-[60] grid place-items-center overscroll-contain bg-black/50 p-4" onClick={() => setSelected(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title.join(' ')}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-3xl bg-[#f3f4f7] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-7 shadow-2xl animate-fade-slide-up"
          >
            <button type="button" ref={focusWithoutScroll} onClick={() => setSelected(null)} aria-label="Close" className="absolute right-3.5 top-3.5 grid h-11 w-11 place-items-center rounded-full bg-white/80 hover:bg-black/10 cursor-pointer">
              <X className="h-5 w-5" />
            </button>
            <h3 className="pr-10 text-2xl font-bold">{selected.title.join(' ')}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#3d3f49]">{selected.description}</p>
            <ul className="mt-4 space-y-1.5 text-sm">
              {selected.features.map((f) => <li key={f} className="flex gap-2"><span aria-hidden="true" className="text-[var(--lav-700)]">✦</span>{f}</li>)}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => onNavigate('contact')} className="rounded-full bg-black px-5 py-3 text-sm font-semibold text-white cursor-pointer">
                Contact Us
              </button>
              {selected.key === 'fsm' && (
                <Link
                  href="/fsm-privacy-policy"
                  className="rounded-full border border-[#502870]/30 bg-white px-5 py-3 text-sm font-semibold text-[#502870] hover:border-[#B81020]/50 hover:text-[#B81020] transition-colors"
                >
                  App Privacy Policy
                </Link>
              )}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
