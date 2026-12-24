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

gsap.registerPlugin(ScrollTrigger);

const ProductsScene = dynamic(() => import('./ProductsScene'), { ssr: false });
const MobileProductsCanvas = dynamic(() => import('./MobileProductsCanvas'), { ssr: false });

const HEADER = 73;
const CARD_W = 300;
const CARD_H = 170;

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
      <svg width="40" height="40" viewBox="0 0 24 24" fill="#4B2E83" aria-hidden="true" className="shrink-0">
        <path d={ICONS[product.icon]} />
      </svg>
      <span className="block min-w-0">
        <span className="block text-[18px] font-bold leading-[21px] text-[#0b0b0f]">
          {product.title[0]}<br />{product.title[1]}
        </span>
        <span className="mt-2 block text-[12.5px] text-[#22232a]">{product.tagline}</span>
        <span data-p-desc className="mt-2 block text-[11.5px] leading-[15px] text-[#474953]">{product.description}</span>
      </span>
    </>
  );
}

const glass =
  'border border-[#BCA6FF]/80 bg-gradient-to-br from-white/80 via-[#F5F2FF]/72 to-[#DDD0FF]/45 backdrop-blur-md shadow-[0_20px_40px_-20px_rgba(75,46,131,0.28),inset_0_0_20px_rgba(255,255,255,0.75)]';

interface Props {
  onNavigate: (route: RouteKey) => void;
}

export function ProductsJourney({ onNavigate }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const mobileRoot = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const mobileProgress = useRef(0);
  const prefersReduced = useReducedMotion();
  const [cinematic, setCinematic] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [canRenderMobile3D, setCanRenderMobile3D] = useState(false);
  const [mobileCanvasReady, setMobileCanvasReady] = useState(false);
  const [mobileMounted, setMobileMounted] = useState(false);
  const [mobileActive, setMobileActive] = useState(false);
  const [active, setActive] = useState(false);
  const [scale, setScale] = useState(1);
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px) and (min-aspect-ratio: 6/5)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let webgl = false;
    try {
      webgl = !!document.createElement('canvas').getContext('webgl2');
    } catch {
      webgl = false;
    }
    const decide = () => {
      const isDesktopCinematic = webgl && desktop.matches && !reduced.matches;
      setCinematic(isDesktopCinematic);
      setCanRenderMobile3D(webgl && !reduced.matches && !isDesktopCinematic);
      if (isDesktopCinematic) {
        setMobileCanvasReady(false);
        setMobileMounted(false);
      }
    };
    decide();
    desktop.addEventListener('change', decide);
    reduced.addEventListener('change', decide);
    return () => {
      desktop.removeEventListener('change', decide);
      reduced.removeEventListener('change', decide);
    };
  }, []);

  useEffect(() => {
    const el = mobileRoot.current;
    if (cinematic || !canRenderMobile3D || !el) return;

    const near = new IntersectionObserver(
      ([entry]) => {
        setMobileActive(entry.isIntersecting);
        if (entry.isIntersecting) setMobileMounted(true);
      },
      { rootMargin: '250px' },
    );
    near.observe(el);

    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height + window.innerHeight);
      const raw = (window.innerHeight - rect.top) / total;
      mobileProgress.current = Math.min(1, Math.max(0, raw));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      near.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [cinematic, canRenderMobile3D]);

  useEffect(() => {
    const el = stage.current;
    const root = track.current;
    if (!cinematic || !el || !root) return;
    const resize = new ResizeObserver(() => setScale(Math.min(el.clientWidth / 1672, el.clientHeight / 875)));
    resize.observe(el);
    // Pre-mount WebGL once during idle time (well before scrolling down) so there is zero
    // shader-compile / PMREM hitch when entering Products; only toggle frameloop on scroll.
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const idleId = win.requestIdleCallback
      ? win.requestIdleCallback(() => setMounted(true), { timeout: 1800 })
      : window.setTimeout(() => setMounted(true), 1200);

    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setMounted(true);
        setActive(e.isIntersecting);
      },
      { rootMargin: '120px 0px' },
    );
    near.observe(root);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: root,
          start: `top top+=${HEADER}`,
          end: 'bottom bottom',
          scrub: true,
        },
        onUpdate: () => void (progress.current = tl.progress()),
      });
      tl.to({}, { duration: 1 }, 0);
      // The heading arrives smoothly as the section scrolls into view, before the stage sticks.
      gsap.fromTo(
        '[data-p-head]',
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 86%',
            end: `top top+=${HEADER}`,
            scrub: true,
          },
        },
      );
      PRODUCTS.forEach((_, i) => {
        const at = 0.18 + i * 0.13;
        tl.fromTo(`[data-p-card="${i}"]`, { y: 70, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.14 }, at);
      });
    }, root);

    return () => {
      if (win.cancelIdleCallback) win.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      resize.disconnect();
      near.disconnect();
      ctx.revert();
      progress.current = 0;
    };
  }, [cinematic]);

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
    <div className="relative" style={{ background: 'radial-gradient(ellipse 76% 66% at 50% 30%, #FFFFFF 0%, #F5F2FF 40%, #E7DCFF 76%, #D7C6FF 100%)' }}>
      {/* Soft top seam blend from CinematicJourney */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 sm:h-36"
        style={{
          background:
            'linear-gradient(180deg, #EBE2FF 0%, rgba(235, 226, 255, 0.65) 45%, rgba(235, 226, 255, 0) 100%)',
        }}
      />
      {/* Soft bottom seam blend into the Clients section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 sm:h-48"
        style={{
          background:
            'linear-gradient(180deg, rgba(235, 226, 255, 0) 0%, rgba(235, 226, 255, 0.55) 52%, rgba(238, 232, 255, 0.96) 88%, #EFE9FF 100%)',
        }}
      />
      {cinematic ? (
        <div ref={track} className="relative" style={{ height: `calc(350vh - ${HEADER}px)` }}>
          <div
            ref={stage}
            className="sticky overflow-hidden will-change-transform"
            style={{ top: HEADER, height: `calc(100svh - ${HEADER}px)`, contain: 'layout style paint' }}
          >
            {mounted && <ProductsScene progress={progress} active={active} />}
            <div
              className="absolute left-1/2 top-1/2 pointer-events-none"
              style={{ width: 1672, height: 875, transform: `translate(-50%,-50%) scale(${scale})` }}
            >
              <div className="absolute inset-x-0 text-center" style={{ top: 27 }}>{heading}</div>
              {PRODUCTS.map((product, i) => {
                const quad = product.card.map(([x, y]) => [x, y - 33]) as Quad;
                return (
                  <div key={product.key} data-p-card={i} className="absolute inset-0">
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
        <div ref={mobileRoot} className="relative px-5 py-16 sm:py-20 text-center overflow-x-clip">
          {/* Sticky lightweight Three.js backdrop (chrome ribbons, orbital rings, metallic cubes) */}
          {canRenderMobile3D && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
              <div
                className="sticky top-16 sm:top-[72px] h-[calc(100svh-4rem)] sm:h-[calc(100svh-72px)] w-full overflow-hidden transition-opacity duration-700"
                style={{ opacity: mobileCanvasReady ? 1 : 0 }}
              >
                {mobileMounted && (
                  <MobileProductsCanvas
                    scrollProgress={mobileProgress}
                    active={mobileActive}
                    onReady={() => setMobileCanvasReady(true)}
                  />
                )}
              </div>
            </div>
          )}

          <div className="relative z-10">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {heading}
            </motion.div>
            <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
              {PRODUCTS.map((product, i) => (
                <motion.button
                  key={product.key}
                  type="button"
                  onClick={() => setSelected(product)}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
                  whileInView={prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`${glass} group relative flex items-start gap-4 rounded-2xl p-5 text-left cursor-pointer transition-colors hover:bg-white/70`}
                >
                  <CardBody product={product} />
                  <ChevronRight
                    aria-hidden="true"
                    className="ml-auto mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-slate-900"
                  />
                </motion.button>
              ))}
            </div>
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
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-[#f3f4f7] p-5 sm:p-7 shadow-2xl animate-fade-slide-up"
          >
            <button type="button" ref={focusWithoutScroll} onClick={() => setSelected(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 hover:bg-black/10 cursor-pointer">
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
