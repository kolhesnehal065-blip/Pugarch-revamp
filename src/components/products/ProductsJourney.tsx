'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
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

interface Props {
  onNavigate: (route: RouteKey) => void;
}

export function ProductsJourney({ onNavigate }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const anchors = useRef<[number, number][]>([]);
  const [portrait, setPortrait] = useState(false);
  const prefersReduced = useReducedMotion();
  const [cinematic, setCinematic] = useState(false);
  const [sceneMounted, setSceneMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [scale, setScale] = useState(1);
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px) and (min-aspect-ratio: 11/8)');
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
      const pts: [number, number][] = slots.map((slot) => {
        const r = slot.getBoundingClientRect();
        return [
          r.left - stageRect.left + r.width / 2,
          r.top - stageRect.top + r.height * 0.74,
        ];
      });
      if (pts.length === 4) {
        const midY = (pts[0][1] + pts[2][1]) / 2 + 34;
        pts.push([stageRect.width / 2, midY]);
      }
      anchors.current = pts;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.querySelectorAll<HTMLElement>('[data-p-slot]').forEach((s) => ro.observe(s));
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
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: root,
          start: `top top+=${HEADER}`,
          end: 'bottom bottom',
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
        onUpdate: () => void (progress.current = tl.progress()),
      });
      tl.to({}, { duration: 1 }, 0);
      // The heading arrives smoothly as the section enters view, before the stage sticks.
      gsap.fromTo(
        '[data-p-head]',
        { y: portrait ? 24 : 40, opacity: portrait ? 0.25 : 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: { trigger: root, start: 'top 92%', end: `top top+=${HEADER}`, scrub: 0.35, invalidateOnRefresh: true },
        },
      );
      // Settle all 4 cards quickly so every card stays crisp and legible across the hold.
      PRODUCTS.forEach((_, i) => {
        const at = portrait ? i * 0.025 : 0.04 + i * 0.06;
        const dur = portrait ? 0.12 : 0.18;
        tl.fromTo(
          `[data-p-card="${i}"]`,
          { y: portrait ? 20 : 44, autoAlpha: 0 },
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
      <p data-p-head className="flex items-center justify-center gap-4 text-[15px] font-semibold uppercase tracking-[0.14em] text-[#111315]">
        <span className="h-px w-16 sm:w-56 bg-gradient-to-l from-[var(--lav-300)]/70 to-transparent" aria-hidden="true" />
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--lav-700)]" />
          Our Products
        </span>
        <span className="h-px w-16 sm:w-56 bg-gradient-to-r from-[var(--lav-300)]/70 to-transparent" aria-hidden="true" />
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
      {/* Soft top seam blend from CinematicJourney */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 sm:h-36"
        style={{
          background:
            'linear-gradient(180deg, #F1E9EF 0%, rgba(241, 233, 239, 0.65) 45%, rgba(241, 233, 239, 0) 100%)',
        }}
      />
      {/* Soft bottom seam blend into the Clients section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 sm:h-48"
        style={{
          background:
            'linear-gradient(180deg, rgba(244, 238, 242, 0) 0%, rgba(244, 238, 242, 0.38) 38%, rgba(244, 238, 242, 0.78) 68%, rgba(244, 238, 242, 0.96) 88%, #F4EEF2 100%)',
        }}
      />
      {portrait ? (
        <div ref={track} className="relative" style={{ height: '210svh' }}>
          <div ref={stage} className="sticky top-[65px] flex h-[calc(100dvh-65px)] flex-col overflow-hidden sm:top-[73px] sm:h-[calc(100dvh-73px)]">
            {sceneMounted && <ProductsScene progress={progress} active={active} anchors={anchors} />}
            <div className="relative z-10 px-4 pt-4 sm:pt-5 text-center [&_h2]:!mt-2 [&_h2]:!text-[clamp(1.45rem,6.4vw,2.4rem)] [&_h2+p]:!mt-1.5 [&_h2+p]:!text-[12.5px] [&_h2+p]:!leading-[1.4]">
              {heading}
            </div>
            <div className="relative z-10 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-x-2.5 gap-y-2 px-3 pb-18 pt-1 sm:gap-x-4 sm:gap-y-3 sm:px-5 sm:pb-20">
              {PRODUCTS.map((product, i) => (
                <div key={product.key} className="flex min-h-0 flex-col">
                  <div data-p-slot className="min-h-0 flex-1" />
                  <div data-p-card={i} className="will-change-[transform,opacity]">
                    <button
                      type="button"
                      onClick={() => setSelected(product)}
                      aria-label={`${product.title.join(' ')}: view features`}
                      className="relative flex min-h-[104px] w-full flex-col items-center justify-start rounded-2xl border border-[#A574C8]/45 bg-white/94 px-2 py-2.5 text-center shadow-[0_12px_26px_-16px_rgba(80,40,112,0.34)] backdrop-blur-md cursor-pointer transition-transform active:scale-[0.97]"
                    >
                      <span
                        aria-hidden="true"
                        className="mb-1.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#F7F2FC] to-[#ECE1F7] text-[#502870]"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                          <path d={ICONS[product.icon]} />
                        </svg>
                      </span>
                      <span className="block text-[11px] sm:text-[13px] font-bold leading-[1.18] text-[#111315]">
                        {product.title[0]}<br />{product.title[1]}
                      </span>
                      <span className="mt-1 flex min-h-[2.3em] items-start justify-center text-[9.5px] sm:text-[11px] leading-[1.18] text-[#4a4d57]">
                        {product.tagline}
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : cinematic ? (
        <div ref={track} className="relative" style={{ height: `calc(210vh - ${HEADER}px)` }}>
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
        <div data-mobile-stage-host className="relative px-5 py-16 sm:py-20 text-center overflow-x-clip">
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
          <div className="relative mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2 [perspective:900px]">
            {PRODUCTS.map((product, i) => (
              <motion.button
                key={product.key}
                type="button"
                onClick={() => setSelected(product)}
                initial={prefersReduced ? undefined : { opacity: 0, y: 28, rotateX: 10, scale: 0.97 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                whileTap={prefersReduced ? undefined : { scale: 0.975 }}
                transition={{ duration: 0.58, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className={`${glass} ${i % 2 === 0 ? 'p-mob-bob' : 'p-mob-bob-delay'} group relative overflow-hidden flex items-start gap-3 sm:gap-4 rounded-2xl p-4 sm:p-5 text-left cursor-pointer transition-colors hover:bg-white/95`}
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
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => onNavigate('contact')} className="rounded-full bg-black px-5 py-3 text-sm font-semibold text-white cursor-pointer">
                Contact Us
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
