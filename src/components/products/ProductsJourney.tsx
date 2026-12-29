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
      <svg viewBox="0 0 24 24" fill="#502870" aria-hidden="true" className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 mt-0.5 sm:mt-0">
        <path d={ICONS[product.icon]} />
      </svg>
      <span className="block min-w-0">
        <span className="block text-[17px] sm:text-[20px] font-bold leading-[22px] sm:leading-[24px] text-[#0b0b0f]">
          {product.title[0]}<br />{product.title[1]}
        </span>
        <span className="mt-1.5 sm:mt-2 block text-[13px] sm:text-[14px] font-medium text-[#22232a]">{product.tagline}</span>
        <span data-p-desc className="mt-1.5 sm:mt-2 block text-[12.5px] sm:text-[13.5px] leading-[17px] sm:leading-[18px] text-[#474953]">{product.description}</span>
      </span>
    </>
  );
}

const glass =
  'border border-[#A574C8]/80 bg-gradient-to-br from-white/92 via-[#F7F3F5]/88 to-[#E9DCEB]/78 shadow-[0_20px_40px_-20px_rgba(75,46,131,0.28),inset_0_0_20px_rgba(255,255,255,0.75)]';

/** Subtle 3D perspective tilts mirroring the 4 desktop quadMatrix card angles (left tilt inward right, right tilt inward left). */
const CARD_TILTS = [
  'perspective(760px) rotateY(9deg) rotateX(2deg) rotateZ(1.6deg)',
  'perspective(760px) rotateY(-9deg) rotateX(2deg) rotateZ(-1.6deg)',
  'perspective(760px) rotateY(9deg) rotateX(-1.5deg) rotateZ(1.2deg)',
  'perspective(760px) rotateY(-9deg) rotateX(-1.5deg) rotateZ(-1.2deg)',
];

interface Props {
  onNavigate: (route: RouteKey) => void;
}

export function ProductsJourney({ onNavigate }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const anchors = useRef<number[][]>([]);
  const [portrait, setPortrait] = useState(false);
  const prefersReduced = useReducedMotion();
  const [cinematic, setCinematic] = useState(false);
  const [sceneMounted, setSceneMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [scale, setScale] = useState(1);
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px) and (min-aspect-ratio: 5/4)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const webgl = !!document.createElement('canvas').getContext('webgl2');
    const upright = window.matchMedia(PORTRAIT_QUERY);
    const decide = () => {
      const tall = webgl && !reduced.matches && !desktop.matches && upright.matches;
      setPortrait(tall);
      setCinematic(webgl && !reduced.matches && (desktop.matches || tall));
    };
    decide();
    upright.addEventListener('change', decide);
    desktop.addEventListener('change', decide);
    reduced.addEventListener('change', decide);
    return () => {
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

  // Portrait: measure every [data-p-slot] so each 3D island stands cleanly right above its own card.
  useEffect(() => {
    const el = stage.current;
    if (!portrait || !el) {
      anchors.current = [];
      return;
    }
    const measure = () => {
      const stageRect = el.getBoundingClientRect();
      if (!stageRect.width || !stageRect.height) return;
      const slots = Array.from(el.querySelectorAll<HTMLElement>('[data-p-slot]'));
      const pts: number[][] = slots.map((slot) => {
        const r = slot.getBoundingClientRect();
        // Lift the platform slightly higher inside compact tablet slots so its tilted base clears the card top edge.
        const anchorY = r.height < 130 ? 0.46 : 0.68;
        return [
          r.left - stageRect.left + r.width / 2,
          r.top - stageRect.top + r.height * anchorY,
          r.width,
          r.height,
        ];
      });
      const logoSlot = el.querySelector<HTMLElement>('[data-p-logo-slot]');
      if (pts.length === 4) {
        if (logoSlot) {
          const lr = logoSlot.getBoundingClientRect();
          pts.push([
            lr.left - stageRect.left + lr.width / 2,
            lr.top - stageRect.top + lr.height / 2,
            lr.width,
            lr.height,
          ]);
        } else {
          const midY = (pts[0][1] + pts[2][1]) / 2 + 26;
          pts.push([stageRect.width / 2, midY]);
        }
      }
      anchors.current = pts;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.querySelectorAll<HTMLElement>('[data-p-slot], [data-p-logo-slot]').forEach((s) => ro.observe(s));
    const raf = requestAnimationFrame(measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [portrait, cinematic]);

  useEffect(() => {
    const el = stage.current;
    const root = track.current;
    if (!cinematic || !el || !root) return;
    const resize = new ResizeObserver(() => setScale(Math.min(el.clientWidth / 1672, el.clientHeight / 875)));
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

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power1.out' },
        scrollTrigger: {
          trigger: root,
          start: `top top+=${HEADER}`,
          end: 'bottom bottom',
          scrub: 0.15,
          invalidateOnRefresh: true,
        },
        onUpdate: () => void (progress.current = tl.progress()),
      });
      tl.to({}, { duration: 1 }, 0);
      // Keep heading text crisp (full opacity, no scaled GPU layer promotion) while gliding into place.
      gsap.fromTo(
        '[data-p-head]',
        { y: portrait ? 18 : 28 },
        {
          y: 0,
          stagger: portrait ? 0 : 0.04,
          force3D: false,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top 92%', end: `top top+=${HEADER}`, scrub: 0.15, invalidateOnRefresh: true },
        },
      );
      // Spread all 4 cards continuously across the full sticky track so scrolling never stalls.
      PRODUCTS.forEach((_, i) => {
        const at = 0.04 + i * 0.12;
        const dur = 0.46;
        tl.fromTo(
          `[data-p-card="${i}"]`,
          { y: portrait ? 32 : 44, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: dur },
          at,
        );
      });
      progress.current = tl.progress();
    }, root);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshTimer);
      resize.disconnect();
      near.disconnect();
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
      <h2 data-p-head className="mt-4 font-bold leading-[1.18] tracking-[-0.02em] text-[#0b0b0f]" style={{ fontSize: cinematic ? 46 : 'clamp(1.8rem,7vw,2.9rem)', fontFamily: 'var(--font-inter)' }}>
        Innovative Solutions<br />for a <span className="text-[var(--lav-700)]">Smarter</span> Tomorrow.
      </h2>
      <p data-p-head className="mt-4 text-[17px] leading-6 text-[#2b2d35]">
        Powering efficiency, productivity and sustainability<br className="hidden sm:block" /> across diverse industries.
      </p>
    </>
  );

  return (
    <div className="relative" style={{ background: 'radial-gradient(ellipse 76% 66% at 50% 30%, #FFFFFF 0%, #F7F3F5 40%, #E9DCEB 76%, #E3D4E5 100%)' }}>
      {/* Soft top seam blend from CinematicJourney (kept behind content so it never washes out text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-28 sm:h-36"
        style={{
          background:
            'linear-gradient(180deg, #F1E9EF 0%, rgba(241, 233, 239, 0.65) 45%, rgba(241, 233, 239, 0) 100%)',
        }}
      />
      {/* Soft bottom seam blend into the Clients section (above the 3D canvas so the platform and grid lines dissolve smoothly) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-48 sm:h-56"
        style={{
          background:
            'linear-gradient(180deg, rgba(244, 238, 242, 0) 0%, rgba(244, 238, 242, 0.14) 24%, rgba(244, 238, 242, 0.42) 48%, rgba(244, 238, 242, 0.76) 72%, rgba(244, 238, 242, 0.95) 88%, #F4EEF2 100%)',
        }}
      />
      {portrait ? (
        <div ref={track} className="relative z-10" style={{ height: '165svh' }}>
          <div ref={stage} className="sticky top-[65px] flex h-[calc(100dvh-65px)] flex-col overflow-hidden sm:top-[73px] sm:h-[calc(100dvh-73px)]">
            {sceneMounted && <ProductsScene progress={progress} active={active} anchors={anchors} />}
            <div className="relative z-10 px-4 pt-3 sm:pt-3 text-center [&_h2]:!mt-1.5 [&_h2]:!text-[clamp(1.4rem,5.2vw,2.35rem)] [&_h2+p]:!mt-1 [&_h2+p]:!text-[12.5px] [&_h2+p]:!leading-[1.35]">
              {heading}
            </div>
            <div className="relative z-10 mx-auto grid min-h-0 w-full max-w-[820px] flex-1 grid-cols-2 grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-x-3 gap-y-1 px-3 pb-12 pt-1 sm:gap-x-7 sm:gap-y-2 sm:px-6 sm:pb-16">
              {PRODUCTS.slice(0, 2).map((product, i) => (
                <div key={product.key} className="flex min-h-0 flex-col items-center">
                  <div data-p-slot className="min-h-0 w-full flex-1" />
                  <div
                    data-p-card={i}
                    className="w-full max-w-[328px] will-change-[transform,opacity]"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelected(product)}
                      aria-label={`${product.title.join(' ')}: view features`}
                      style={{ transform: CARD_TILTS[i] }}
                      className={`${glass} group relative flex h-full min-h-[90px] sm:min-h-[120px] w-full items-center gap-2 sm:gap-3.5 rounded-xl px-2.5 py-2.5 sm:px-4 sm:py-3.5 text-left backdrop-blur-md cursor-pointer transition-all duration-300 hover:bg-white/95 active:scale-[0.97]`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="#502870"
                        aria-hidden="true"
                        className="h-5 w-5 sm:h-8 sm:w-8 shrink-0"
                      >
                        <path d={ICONS[product.icon]} />
                      </svg>
                      <span className="block min-w-0">
                        <span className="block text-[10.5px] sm:text-[14.5px] font-bold leading-[1.18] text-[#0b0b0f]">
                          {product.title[0]}<br />{product.title[1]}
                        </span>
                        <span className="mt-0.5 sm:mt-1 block text-[9px] sm:text-[11px] font-medium leading-[1.2] text-[#22232a]">
                          {product.tagline}
                        </span>
                        <span className="hidden sm:block mt-1 text-[10px] leading-[1.3] text-[#474953] line-clamp-3">
                          {product.description}
                        </span>
                      </span>
                    </button>
                  </div>
                </div>
              ))}

              {/* Dedicated centre breathing room for the floating 3D PugArch logo & orbital rings */}
              <div data-p-logo-slot aria-hidden="true" className="col-span-2 h-14 sm:h-24 w-full pointer-events-none" />

              {PRODUCTS.slice(2, 4).map((product, j) => {
                const i = j + 2;
                return (
                  <div key={product.key} className="flex min-h-0 flex-col items-center">
                    <div data-p-slot className="min-h-0 w-full flex-1" />
                    <div
                      data-p-card={i}
                      className="w-full max-w-[328px] will-change-[transform,opacity]"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(product)}
                        aria-label={`${product.title.join(' ')}: view features`}
                        style={{ transform: CARD_TILTS[i] }}
                        className={`${glass} group relative flex h-full min-h-[90px] sm:min-h-[120px] w-full items-center gap-2 sm:gap-3.5 rounded-xl px-2.5 py-2.5 sm:px-4 sm:py-3.5 text-left backdrop-blur-md cursor-pointer transition-all duration-300 hover:bg-white/95 active:scale-[0.97]`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="#502870"
                          aria-hidden="true"
                          className="h-5 w-5 sm:h-8 sm:w-8 shrink-0"
                        >
                          <path d={ICONS[product.icon]} />
                        </svg>
                        <span className="block min-w-0">
                          <span className="block text-[10.5px] sm:text-[14.5px] font-bold leading-[1.18] text-[#0b0b0f]">
                            {product.title[0]}<br />{product.title[1]}
                          </span>
                          <span className="mt-0.5 sm:mt-1 block text-[9px] sm:text-[11px] font-medium leading-[1.2] text-[#22232a]">
                            {product.tagline}
                          </span>
                          <span className="hidden sm:block mt-1 text-[10px] leading-[1.3] text-[#474953] line-clamp-3">
                            {product.description}
                          </span>
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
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
