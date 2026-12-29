'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS, type Product } from './data';

gsap.registerPlugin(ScrollTrigger);

const ICONS: Record<Product['icon'], string> = {
  pin: 'M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z',
  boxes: 'M12 2L4 6.5v9L12 20l8-4.5v-9L12 2zm0 2.3l5.5 3.1L12 10.5 6.5 7.4 12 4.3zM6 9.1l5 2.8v5.6l-5-2.8V9.1zm12 0v5.6l-5 2.8v-5.6l5-2.8z',
  people: 'M9 11a4 4 0 100-8 4 4 0 000 8zm8 0a3 3 0 100-6 3 3 0 000 6zM1 20c0-4 4-7 8-7s8 3 8 7zm17 0c0-3-1-5-3-6.5 4-1 8 2 8 6.5z',
  tree: 'M12 2l6 8h-3l5 7h-6.5v5h-3v-5H4l5-7H6z',
};

/** Shared isometric 3-layer platform plinth matching the desktop 3D aesthetic. */
function IsoPlinth({ id }: { id: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`top-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E6E1EC" />
        </linearGradient>
        <linearGradient id={`plum-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3B1A52" />
          <stop offset="50%" stopColor="#6D3494" />
          <stop offset="100%" stopColor="#3B1A52" />
        </linearGradient>
        <linearGradient id={`base-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#85818E" />
          <stop offset="55%" stopColor="#B8B4C2" />
          <stop offset="100%" stopColor="#6E6A78" />
        </linearGradient>
      </defs>
      {/* Soft ambient shadow */}
      <ellipse cx="110" cy="144" rx="84" ry="20" fill="#502870" opacity="0.14" />
      {/* Bottom silver slab */}
      <polygon points="110,152 24,116 110,80 196,116" fill={`url(#base-${id})`} />
      <polygon points="24,110 110,146 110,152 24,116" fill="#6B6774" />
      <polygon points="196,110 110,146 110,152 196,116" fill="#9A96A4" />
      {/* Middle plum slab */}
      <polygon points="20,104 110,141 110,148 20,111" fill={`url(#plum-${id})`} />
      <polygon points="200,104 110,141 110,148 200,111" fill="#562877" />
      {/* Top crisp white platform */}
      <polygon points="110,139 20,102 110,65 200,102" fill={`url(#top-${id})`} stroke="#FFFFFF" strokeWidth="1.2" />
    </g>
  );
}

function PineTree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x="-2" y="0" width="4" height="9" rx="1" fill="#4B2863" />
      <polygon points="0,-32 -11,-14 11,-14" fill="#6E7B85" />
      <polygon points="0,-32 0,-14 11,-14" fill="#525E68" />
      <polygon points="0,-21 -13,-2 13,-2" fill="#7D8A94" />
      <polygon points="0,-21 0,-2 13,-2" fill="#5A6670" />
    </g>
  );
}

function PlatformIllustration({ type }: { type: Product['key'] }) {
  if (type === 'fsm') {
    return (
      <svg viewBox="0 0 220 165" className="w-full h-auto drop-shadow-[0_10px_20px_rgba(80,40,112,0.16)]" aria-hidden="true">
        <IsoPlinth id="fsm" />
        {/* Mountains */}
        <polygon points="56,96 82,42 108,96" fill="#DCE0EC" />
        <polygon points="82,42 108,96 90,96" fill="#B6BCD0" />
        <polygon points="82,42 74,58 83,54 90,59" fill="#FFFFFF" />
        <polygon points="34,102 58,56 82,102" fill="#ECEFF7" />
        <polygon points="58,56 82,102 66,102" fill="#C4C9DB" />
        <polygon points="58,56 51,70 59,67 65,71" fill="#FFFFFF" />
        {/* Curved white road */}
        <path d="M56,114 C78,94 112,118 148,100" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.95" />
        {/* Location pin */}
        <g transform="translate(106,36)">
          <circle cx="0" cy="0" r="14" fill="#EAEAF2" stroke="#C6C3D4" strokeWidth="1" />
          <circle cx="0" cy="0" r="6" fill="#B0AEC0" />
          <polygon points="-9,10 9,10 0,24" fill="#D2D0DE" />
        </g>
        {/* Trees */}
        <PineTree x={156} y={96} s={0.95} />
        <PineTree x={176} y={102} s={0.78} />
        {/* Small office building */}
        <g transform="translate(114,82)">
          <polygon points="0,12 18,4 36,12 36,34 18,42 0,34" fill="#FFFFFF" stroke="#D5D2E0" strokeWidth="0.8" />
          <polygon points="18,12 36,4 36,34 18,42" fill="#C8C4D6" />
          <rect x="6" y="18" width="6" height="6" rx="1" fill="#502870" opacity="0.7" />
          <rect x="24" y="16" width="6" height="8" rx="1" fill="#3B1A52" opacity="0.8" />
          <rect x="15" y="29" width="6" height="10" rx="1" fill="#3B1A52" />
        </g>
        {/* Field vehicle */}
        <g transform="translate(66,104)">
          <rect x="0" y="6" width="26" height="9" rx="3" fill="#6F6B7B" />
          <rect x="5" y="0" width="14" height="7" rx="2.5" fill="#4B2863" />
          <circle cx="7" cy="16" r="3.5" fill="#1F1B26" />
          <circle cx="19" cy="16" r="3.5" fill="#1F1B26" />
        </g>
        {/* Field worker */}
        <g transform="translate(103,95)">
          <circle cx="0" cy="-2" r="3.5" fill="#A8A4B8" />
          <rect x="-3" y="2" width="6" height="10" rx="3" fill="#502870" />
          <line x1="-1.5" y1="12" x2="-2" y2="19" stroke="#3B1A52" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="1.5" y1="12" x2="2" y2="19" stroke="#3B1A52" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (type === 'facility') {
    return (
      <svg viewBox="0 0 220 165" className="w-full h-auto drop-shadow-[0_10px_20px_rgba(80,40,112,0.16)]" aria-hidden="true">
        <IsoPlinth id="fac" />
        {/* Back trees */}
        <PineTree x={44} y={99} s={0.78} />
        <PineTree x={60} y={92} s={0.68} />
        {/* Main multi-story building */}
        <g transform="translate(68,26)">
          {/* Building left face */}
          <polygon points="0,24 38,8 38,84 0,100" fill="#B2B5C6" />
          {/* Building right face */}
          <polygon points="38,8 84,26 84,96 38,84" fill="#E6E7F0" />
          {/* Roof */}
          <polygon points="0,24 38,8 84,26 46,42" fill="#FFFFFF" stroke="#D5D2E0" strokeWidth="0.8" />
          {/* Dark purple vertical core tower */}
          <polygon points="22,6 42,-2 42,88 22,96" fill="#3D1C57" />
          <polygon points="42,-2 54,4 54,92 42,88" fill="#5D2D82" />
          {/* Windows grid on right face */}
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={46 + col * 11}
                y={30 + row * 14 + col * 2.5}
                width="7.5"
                height="9"
                rx="1"
                fill="#525565"
                opacity="0.8"
              />
            )),
          )}
          {/* Entrance awning */}
          <polygon points="50,82 72,88 68,94 46,88" fill="#4B2863" />
        </g>
        {/* Front trees */}
        <PineTree x={166} y={100} s={0.74} />
        <PineTree x={182} y={108} s={0.65} />
      </svg>
    );
  }

  if (type === 'ems') {
    return (
      <svg viewBox="0 0 220 165" className="w-full h-auto drop-shadow-[0_10px_20px_rgba(80,40,112,0.16)]" aria-hidden="true">
        <defs>
          <linearGradient id="chrome-person" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#9396A5" />
            <stop offset="100%" stopColor="#3B3D4A" />
          </linearGradient>
        </defs>
        <IsoPlinth id="ems" />
        {/* Concentric glowing orbital ring */}
        <ellipse cx="110" cy="96" rx="64" ry="25" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.9" />
        <ellipse cx="110" cy="96" rx="52" ry="20" fill="none" stroke="#A574C8" strokeWidth="1.5" opacity="0.55" />
        {/* Circular inner dais */}
        <ellipse cx="110" cy="100" rx="40" ry="15" fill="#7D7B8A" />
        <ellipse cx="110" cy="96" rx="40" ry="15" fill="#E9E7F0" stroke="#FFFFFF" strokeWidth="1" />
        {/* Left chrome figure */}
        <g transform="translate(82,60)">
          <circle cx="0" cy="0" r="9" fill="url(#chrome-person)" />
          <path d="M-12,34 C-12,16 12,16 12,34 Z" fill="url(#chrome-person)" />
        </g>
        {/* Right chrome figure */}
        <g transform="translate(138,60)">
          <circle cx="0" cy="0" r="9" fill="url(#chrome-person)" />
          <path d="M-12,34 C-12,16 12,16 12,34 Z" fill="url(#chrome-person)" />
        </g>
        {/* Center foreground chrome figure */}
        <g transform="translate(110,48)">
          <circle cx="0" cy="0" r="11.5" fill="url(#chrome-person)" />
          <path d="M-16,44 C-16,20 16,20 16,44 Z" fill="url(#chrome-person)" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 165" className="w-full h-auto drop-shadow-[0_10px_20px_rgba(80,40,112,0.16)]" aria-hidden="true">
      <IsoPlinth id="forest" />
      <PineTree x={74} y={84} s={0.85} />
      <PineTree x={100} y={78} s={0.9} />
      <PineTree x={126} y={84} s={0.95} />
      <PineTree x={150} y={88} s={0.8} />
      <PineTree x={58} y={98} s={0.92} />
      <PineTree x={88} y={94} s={1.08} />
      <PineTree x={116} y={96} s={1.02} />
      <PineTree x={142} y={98} s={0.96} />
      <PineTree x={166} y={102} s={0.82} />
      <PineTree x={72} y={110} s={0.88} />
      <PineTree x={104} y={112} s={1.04} />
      <PineTree x={134} y={112} s={0.9} />
    </svg>
  );
}

/** Small isometric red 3D cube accent. */
function RedCube({ className }: { className: string }) {
  return (
    <svg
      data-mob-cube
      viewBox="0 0 36 36"
      className={`pointer-events-none select-none absolute ${className}`}
      aria-hidden="true"
    >
      <polygon points="18,3 32,11 18,19 4,11" fill="#E8627A" />
      <polygon points="4,11 18,19 18,33 4,25" fill="#B81020" />
      <polygon points="32,11 18,19 18,33 32,25" fill="#8C0D26" />
    </svg>
  );
}

interface ProductsMobileShowcaseProps {
  onSelect: (product: Product) => void;
}

export function ProductsMobileShowcase({ onSelect }: ProductsMobileShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      // 0. Header staggered landing reveal
      const headEls = gsap.utils.toArray<HTMLElement>('[data-mob-head]', root);
      if (headEls.length > 0) {
        gsap.fromTo(
          headEls,
          { y: 18, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: root,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          },
        );
      }

      // 1. S-curve lavender-purple ribbon SVG path draw on scroll
      const ribbon = ribbonRef.current;
      if (ribbon) {
        const len = ribbon.getTotalLength();
        gsap.set(ribbon, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(ribbon, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      }

      // 2. Four alternating rows (smooth power3.out reveals that settle permanently)
      const rows = gsap.utils.toArray<HTMLElement>('[data-mob-row]', root);
      rows.forEach((row, idx) => {
        const card = row.querySelector<HTMLElement>('[data-mob-card]');
        const plat = row.querySelector<HTMLElement>('[data-mob-plat]');
        const isLeft = idx % 2 === 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });

        if (card) {
          tl.fromTo(
            card,
            { y: 22, x: isLeft ? -14 : 14, scale: 0.96, opacity: 0 },
            { y: 0, x: 0, scale: 1, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
            0,
          );
        }
        if (plat) {
          tl.fromTo(
            plat,
            { y: 18, scale: 0.93, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.72, ease: 'power3.out', clearProps: 'transform,opacity' },
            0.08,
          );
        }
      });

      // 3. Red cubes landing fade/scale + subtle scroll parallax
      const cubes = gsap.utils.toArray<HTMLElement>('[data-mob-cube]', root);
      cubes.forEach((cube, i) => {
        gsap.fromTo(
          cube,
          { scale: 0.65, opacity: 0 },
          {
            scale: 1,
            opacity: 0.9,
            duration: 0.6,
            delay: 0.1 + i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: root,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          },
        );
        gsap.fromTo(
          cube,
          { y: i % 2 === 0 ? -25 : 25 },
          {
            y: i % 2 === 0 ? 25 : -25,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // 4. Center PugArch logo dramatic 3D landing + continuous float & radiating ripple rings
      const badge = root.querySelector<HTMLElement>('[data-mob-logo-badge]');
      const logoImg = root.querySelector<HTMLElement>('[data-mob-logo-img]');
      if (badge && logoImg) {
        gsap.fromTo(
          badge,
          { scale: 0.78, y: 18, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: badge,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          },
        );

        gsap.fromTo(
          logoImg,
          { rotateY: -28, scale: 0.88, transformPerspective: 600 },
          {
            rotateY: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: badge,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
            onComplete: () => {
              gsap.to(logoImg, {
                y: -4,
                scale: 1.04,
                duration: 2.2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
              });
            },
          },
        );
      }

      const rings = gsap.utils.toArray<HTMLElement>('[data-mob-ripple]', root);
      rings.forEach((ring, i) => {
        gsap.fromTo(
          ring,
          { scale: 0.86, opacity: 0.75 },
          {
            scale: 1.18,
            opacity: 0.14,
            duration: 2.4,
            repeat: -1,
            ease: 'sine.out',
            delay: i * 0.55,
          },
        );
      });

      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
      return () => {
        window.clearTimeout(refreshTimer);
      };
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative h-auto min-h-0 w-full overflow-hidden px-4 pt-10 pb-8 md:hidden"
      style={{
        fontFamily: 'var(--font-poppins), Poppins, sans-serif',
        background:
          'linear-gradient(180deg, #F6EFFA 0%, #FBF8FE 45%, #F2E8F8 85%, #F4EEF2 100%)',
      }}
    >
      {/* Centered Header */}
      <div className="relative z-10 text-center mb-7">
        <p data-mob-head className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111315] will-change-[transform,opacity]">
          <span className="h-px w-8 bg-gradient-to-l from-[#A574C8]/70 to-transparent" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 border border-[#E9DCEB]/80 shadow-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#B81020]" />
            Our Products
          </span>
          <span className="h-px w-8 bg-gradient-to-r from-[#A574C8]/70 to-transparent" aria-hidden="true" />
        </p>
        <h2 data-mob-head className="mt-3 text-[clamp(1.6rem,6.8vw,2.1rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#0b0b0f] text-balance will-change-[transform,opacity]">
          Innovative Solutions for a <span className="text-[#8B1E4B]">Smarter</span> Tomorrow.
        </h2>
        <p data-mob-head className="mx-auto mt-2.5 max-w-xs text-[13.5px] leading-snug text-[#3A3D47] text-balance will-change-[transform,opacity]">
          Powering efficiency, productivity and sustainability across diverse industries.
        </p>
      </div>

      {/* Interactive Alternating 4-Row Scene with Vertical S-Curve Ribbon */}
      <div className="relative mx-auto flex max-w-[400px] flex-col gap-8">
        {/* Vertical lavender-purple S-curve SVG ribbon weaving cleanly behind all 4 spaced rows */}
        <svg
          viewBox="0 0 360 920"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mobRibbonGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B89BD8" stopOpacity="0.85" />
              <stop offset="35%" stopColor="#D7C3EE" stopOpacity="0.72" />
              <stop offset="68%" stopColor="#9B6AC2" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#C8A8E4" stopOpacity="0.75" />
            </linearGradient>
          </defs>
          <path
            ref={ribbonRef}
            d="M 272 28 C 350 96, 342 250, 232 332 C 118 416, 22 456, 48 548 C 72 630, 240 606, 276 688 C 312 770, 294 848, 250 902"
            stroke="url(#mobRibbonGrad)"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </svg>

        {/* Floating red 3D cubes positioned in clean empty margin space clear of platforms */}
        <RedCube className="right-0.5 -top-3 w-5 h-5 z-0 opacity-90" />
        <RedCube className="left-0.5 top-[34%] w-6 h-6 z-0 opacity-90" />
        <RedCube className="right-0.5 top-[63%] w-6 h-6 z-0 opacity-90" />
        <RedCube className="left-2 bottom-1 w-5 h-5 z-0 opacity-85" />

        {/* Row 1: Field Management (Card LEFT | Platform RIGHT) */}
        <div data-mob-row className="relative z-10 flex items-center justify-between gap-2">
          <button
            data-mob-card
            type="button"
            onClick={() => onSelect(PRODUCTS[0])}
            className="relative z-20 w-[56%] max-w-[215px] will-change-[transform,opacity] rounded-2xl border border-purple-200/70 bg-white/85 p-3 text-left shadow-sm backdrop-blur-md active:scale-[0.98] transition-transform cursor-pointer"
          >
            <div className="flex items-start gap-2">
              <svg viewBox="0 0 24 24" fill="#502870" className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true">
                <path d={ICONS[PRODUCTS[0].icon]} />
              </svg>
              <span className="block text-[12px] font-bold leading-tight text-[#0b0b0f]">
                {PRODUCTS[0].title[0]}<br />{PRODUCTS[0].title[1]}
              </span>
            </div>
            <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#22232a]">{PRODUCTS[0].tagline}</p>
            <p className="mt-1 text-[10px] leading-[1.35] text-[#474953]">{PRODUCTS[0].description}</p>
          </button>
          <div data-mob-plat className="relative z-10 w-[45%] -ml-3 shrink-0 will-change-[transform,opacity]">
            <PlatformIllustration type="fsm" />
          </div>
        </div>

        {/* Row 2: Facility Management (Platform LEFT | Card RIGHT) */}
        <div data-mob-row className="relative z-10 flex items-center justify-between gap-2">
          <div data-mob-plat className="relative z-10 w-[45%] -mr-3 shrink-0 will-change-[transform,opacity]">
            <PlatformIllustration type="facility" />
          </div>
          <button
            data-mob-card
            type="button"
            onClick={() => onSelect(PRODUCTS[1])}
            className="relative z-20 w-[56%] max-w-[215px] will-change-[transform,opacity] rounded-2xl border border-purple-200/70 bg-white/85 p-3 text-left shadow-sm backdrop-blur-md active:scale-[0.98] transition-transform cursor-pointer"
          >
            <div className="flex items-start gap-2">
              <svg viewBox="0 0 24 24" fill="#502870" className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true">
                <path d={ICONS[PRODUCTS[1].icon]} />
              </svg>
              <span className="block text-[12px] font-bold leading-tight text-[#0b0b0f]">
                {PRODUCTS[1].title[0]}<br />{PRODUCTS[1].title[1]}
              </span>
            </div>
            <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#22232a]">{PRODUCTS[1].tagline}</p>
            <p className="mt-1 text-[10px] leading-[1.35] text-[#474953]">{PRODUCTS[1].description}</p>
          </button>
        </div>

        {/* Center PugArch Logo & Concentric Pink Ripple Rings between Row 2 & Row 3 */}
        <div className="relative z-10 flex items-center justify-center py-5">
          <div data-mob-logo-badge className="relative flex items-center justify-center will-change-[transform,opacity]">
            <span
              data-mob-ripple
              aria-hidden="true"
              className="pointer-events-none absolute h-14 w-28 rounded-[50%] border border-[#E0506A]/55"
            />
            <span
              data-mob-ripple
              aria-hidden="true"
              className="pointer-events-none absolute h-20 w-40 rounded-[50%] border border-[#E0506A]/35"
            />
            <span
              data-mob-ripple
              aria-hidden="true"
              className="pointer-events-none absolute h-24 w-52 rounded-[50%] border border-[#E0506A]/20"
            />
            <img
              data-mob-logo-img
              src="/assets/aistudio/image_1b6b2826.png"
              alt="PugArch"
              className="relative z-10 h-9 w-auto object-contain will-change-[transform] drop-shadow-[0_6px_14px_rgba(80,40,112,0.2)]"
            />
          </div>
        </div>

        {/* Row 3: Employee Management (Card LEFT | Platform RIGHT) */}
        <div data-mob-row className="relative z-10 flex items-center justify-between gap-2">
          <button
            data-mob-card
            type="button"
            onClick={() => onSelect(PRODUCTS[2])}
            className="relative z-20 w-[56%] max-w-[215px] will-change-[transform,opacity] rounded-2xl border border-purple-200/70 bg-white/85 p-3 text-left shadow-sm backdrop-blur-md active:scale-[0.98] transition-transform cursor-pointer"
          >
            <div className="flex items-start gap-2">
              <svg viewBox="0 0 24 24" fill="#502870" className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true">
                <path d={ICONS[PRODUCTS[2].icon]} />
              </svg>
              <span className="block text-[12px] font-bold leading-tight text-[#0b0b0f]">
                {PRODUCTS[2].title[0]}<br />{PRODUCTS[2].title[1]}
              </span>
            </div>
            <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#22232a]">{PRODUCTS[2].tagline}</p>
            <p className="mt-1 text-[10px] leading-[1.35] text-[#474953]">{PRODUCTS[2].description}</p>
          </button>
          <div data-mob-plat className="relative z-10 w-[45%] -ml-3 shrink-0 will-change-[transform,opacity]">
            <PlatformIllustration type="ems" />
          </div>
        </div>

        {/* Row 4: Forest Management (Platform LEFT | Card RIGHT) */}
        <div data-mob-row className="relative z-10 flex items-center justify-between gap-2">
          <div data-mob-plat className="relative z-10 w-[45%] -mr-3 shrink-0 will-change-[transform,opacity]">
            <PlatformIllustration type="forest" />
          </div>
          <button
            data-mob-card
            type="button"
            onClick={() => onSelect(PRODUCTS[3])}
            className="relative z-20 w-[56%] max-w-[215px] will-change-[transform,opacity] rounded-2xl border border-purple-200/70 bg-white/85 p-3 text-left shadow-sm backdrop-blur-md active:scale-[0.98] transition-transform cursor-pointer"
          >
            <div className="flex items-start gap-2">
              <svg viewBox="0 0 24 24" fill="#502870" className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true">
                <path d={ICONS[PRODUCTS[3].icon]} />
              </svg>
              <span className="block text-[12px] font-bold leading-tight text-[#0b0b0f]">
                {PRODUCTS[3].title[0]}<br />{PRODUCTS[3].title[1]}
              </span>
            </div>
            <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-[#22232a]">{PRODUCTS[3].tagline}</p>
            <p className="mt-1 text-[10px] leading-[1.35] text-[#474953]">{PRODUCTS[3].description}</p>
          </button>
        </div>
      </div>
    </div>
  );
}
