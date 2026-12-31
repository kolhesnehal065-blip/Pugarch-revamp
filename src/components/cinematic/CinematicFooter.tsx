
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUp,
  ArrowUpRight,
  Building2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

import type { RouteKey } from '../../data/pugarchData';
import { FloatingFooterPanel } from '../FloatingFooterPanel';
import { FooterBackdrop } from './FooterBackdrop';
import { isCompactScreen, playOnEnter } from '../motion/revealOnEnter';

gsap.registerPlugin(ScrollTrigger);

const PLATFORM: { routeKey: RouteKey; label: string }[] = [
  { routeKey: 'home', label: 'Home' },
  { routeKey: 'services', label: 'Services' },
  { routeKey: 'legal-about', label: 'About Us' },
  { routeKey: 'products', label: 'Products' },
  // { routeKey: 'blogs', label: 'Blog' },
  { routeKey: 'contact', label: 'Contact Us' },
];

const GOVERNANCE: { routeKey: RouteKey; label: string }[] = [
  { routeKey: 'legal-about', label: 'Corporate Profile' },
  { routeKey: 'legal-contact', label: 'Legal Desk' },
  { routeKey: 'privacy', label: 'Privacy Policy' },
  { routeKey: 'terms', label: 'Terms & Conditions' },
  { routeKey: 'whatsapp-policy', label: 'WhatsApp Policy' },
];

export interface CinematicFooterProps {
  routeKey?: RouteKey;
  onNavigate: (route: RouteKey) => void;
  onJoinTeam: () => void;
  onRequestDemo: () => void;
  onExportHtml?: () => void;
  email: string;
  phone: string;
  youtubeUrl?: string;
  sitemapHref?: string;
}

const socialBtn =
  'grid h-9 w-9 md:h-10 md:w-10 md:pointer-coarse:h-11 md:pointer-coarse:w-11 place-items-center rounded-full border border-[var(--lav-100)]/70 bg-white/55 text-[#12141a] backdrop-blur-md';

function SocialLinks({
  email,
  youtubeUrl,
}: {
  email: string;
  youtubeUrl?: string;
}) {
  return (
    <div data-ft="col" className="flex flex-nowrap gap-2 md:mt-7 md:flex-wrap md:gap-3">
      <a
        href="https://www.linkedin.com/company/pugarch-technology-pvt-ltd/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className={socialBtn}
      >
        <span className="text-xs font-bold md:text-sm">in</span>
      </a>

      <a
        href="https://www.facebook.com/pugarch"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className={socialBtn}
      >
        <span className="text-sm font-bold md:text-lg">f</span>
      </a>

      <a
        href="https://www.instagram.com/pugarch"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className={socialBtn}
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 md:h-4 md:w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      </a>

      <a href={`mailto:${email}`} aria-label="Email" className={socialBtn}>
        <Mail className="h-3.5 w-3.5 md:h-[17px] md:w-[17px]" />
      </a>

      {youtubeUrl && (
        <a
          href={youtubeUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="YouTube"
          className={socialBtn}
        >
          <span className="text-[10px] font-bold md:text-xs">▶</span>
        </a>
      )}
    </div>
  );
}

function LinkColumn({
  title,
  items,
  onNavigate,
}: {
  title: string;
  items: { routeKey: RouteKey; label: string }[];
  onNavigate: (route: RouteKey) => void;
}) {
  return (
    <div
      data-ft="col"
      className="relative md:border-l md:border-[var(--lav-100)]/65 md:pl-7 lg:pl-8"
    >
      <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[.16em] text-[var(--lav-900)] md:mb-0 md:text-[13px]">
        {title}
      </h4>

      <ul className="space-y-1.5 md:mt-5 md:space-y-2.5 md:pointer-coarse:mt-3 md:pointer-coarse:space-y-0">
        {items.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              onClick={() => onNavigate(item.routeKey)}
              className="relative inline-flex items-center py-1 text-left text-xs leading-snug text-[#292d37] md:py-0 md:text-[14px] md:pointer-coarse:min-h-11"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CinematicFooter({
  routeKey,
  onNavigate,
  onJoinTeam,
  onRequestDemo,
  email,
  phone,
  youtubeUrl,
  sitemapHref,
}: CinematicFooterProps) {
  const rootRef = useRef<HTMLElement>(null);

  // Recalculate ScrollTrigger whenever the active route changes so the footer
  // never gets stuck off-screen or invisible on shorter/dynamically loaded pages.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const t1 = window.setTimeout(refresh, 80);
    const t2 = window.setTimeout(refresh, 420);
    const t3 = window.setTimeout(refresh, 900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [routeKey]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    const setupFooter = (tier: 'desktop' | 'tablet' | 'mobile') => {
      const isMobile = tier === 'mobile';
      const isTablet = tier === 'tablet';
      const scaleDist = isMobile ? 0.45 : isTablet ? 0.7 : 1;

      const cubes = gsap.utils.toArray<HTMLElement>(
        '[data-ft="cube"]',
        root
      );

      const spins = gsap.utils.toArray<HTMLElement>(
        '[data-ft="cube-spin"]',
        root
      );

      // Continuous cube rotation
      spins.forEach((element, index) => {
        gsap.to(element, {
          rotationX: index % 2 ? '-=360' : '+=360',
          rotationY: '+=360',
          duration: (38 + index * 10) * (isMobile ? 1.25 : 1),
          repeat: -1,
          ease: 'none',
        });
      });

      // Light reflection across glass
      gsap.fromTo(
        '[data-ft="sheen"]',
        { xPercent: -140 },
        {
          xPercent: 360,
          duration: 4,
          ease: 'power1.inOut',
          repeat: -1,
          repeatDelay: isMobile ? 5.5 : 4,
        }
      );

      // The stacked phone footer is several screens tall, so its lower items get
      // their own triggers; otherwise they finish animating before they are seen.
      const compact = isCompactScreen();
      const stopWatching: (() => void)[] = [];
      if (isMobile) {
        gsap.utils
          .toArray<HTMLElement>('[data-ft="col"], [data-ft="bar"]', root)
          .forEach((element) => {
            const item = gsap.fromTo(
              element,
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.42,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                paused: true,
              }
            );
            stopWatching.push(playOnEnter(item, element));
          });
      }

      // Scroll-triggered one-shot entrance that completes reliably on every page height & viewport
      const timeline = gsap.timeline({
        paused: compact,
        scrollTrigger: compact ? undefined : {
          trigger: root,
          start: 'top 80%',
          toggleActions: 'play none none none',
          invalidateOnRefresh: true,
        },
        defaults: { ease: 'power3.out' },
      });

      timeline
        .fromTo(
          '[data-ft="ribbon-a"]',
          { y: -40 * scaleDist, x: -30 * scaleDist, opacity: 0 },
          { y: 0, x: 0, opacity: 1, duration: isMobile ? 0.5 : 0.7 },
          0
        )
        .fromTo(
          '[data-ft="ribbon-b"]',
          { y: 40 * scaleDist, x: 30 * scaleDist, opacity: 0 },
          { y: 0, x: 0, opacity: 1, duration: isMobile ? 0.5 : 0.7 },
          0.04
        )
        .fromTo(
          '[data-ft="slab"]',
          { y: 40 * scaleDist, opacity: 0 },
          { y: 0, opacity: 1, duration: isMobile ? 0.45 : 0.6 },
          0.06
        )
        .fromTo(
          '[data-ft="floor"]',
          { opacity: 0, yPercent: isMobile ? 6 : 12 },
          { opacity: 1, yPercent: 0, duration: isMobile ? 0.45 : 0.6 },
          0.08
        );

        const pillEl = root.querySelector('[data-ft="pill"]');
        if (pillEl) {
          timeline.fromTo(
            pillEl,
            {
              y: 36 * scaleDist,
              opacity: 0,
              ...(isMobile ? {} : { transformPerspective: 1200 }),
            },
            {
              y: 0,
              opacity: 1,
              duration: isMobile ? 0.42 : 0.55,
              clearProps: 'transform,opacity',
            },
            0.08
          );
        }

        timeline.fromTo(
          '[data-ft="panel"]',
          {
            y: 48 * scaleDist,
            scale: isMobile ? 0.99 : 0.97,
            opacity: 0,
            ...(isMobile ? {} : { transformPerspective: 1400 }),
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: isMobile ? 0.45 : 0.6,
            clearProps: 'transform,opacity',
          },
          isMobile ? 0.08 : 0.14
        );

      if (!isMobile) {
        timeline
          .fromTo(
            '[data-ft="col"]',
            { y: 18 * scaleDist, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              stagger: 0.05,
              clearProps: 'transform,opacity',
            },
            0.22
          )
          .fromTo(
            '[data-ft="bar"]',
            { y: 14 * scaleDist, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, clearProps: 'transform,opacity' },
            0.34
          )
          .fromTo(
            '[data-ft="top"]',
            { scale: 0.7, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.3, clearProps: 'transform,opacity' },
            0.38
          );
      }

      cubes.forEach((cube, index) => {
        timeline.fromTo(
          cube,
          { y: (50 + index * 18) * scaleDist, opacity: 0, scale: isMobile ? 0.9 : 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: isMobile ? 0.45 : 0.6 },
          0.1 + index * 0.05
        );
      });

      if (compact) stopWatching.push(playOnEnter(timeline, root));

      return () => {
        stopWatching.forEach((stop) => stop());
        timeline.scrollTrigger?.kill();
        timeline.kill();
        gsap.killTweensOf(spins);
        gsap.killTweensOf('[data-ft="sheen"]');
      };
    };

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => setupFooter('desktop'));
    mm.add('(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => setupFooter('tablet'));
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => setupFooter('mobile'));

    return () => mm.revert();
  }, []);

  const telHref = `tel:${phone.replace(/[^\d+]/g, '')}`;

  return (
    <footer
      ref={rootRef}
      aria-label="PugArch footer"
      className="relative z-20 overflow-hidden text-[#12141a]"
    >
      <FooterBackdrop />

      <div className="relative z-10 mx-auto w-[min(94%,92rem)] pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 md:pb-8 md:pt-6">

        {/* Main footer glass panel */}
        <div data-ft="panel" className="will-change-transform">
          <FloatingFooterPanel
            floatAmplitude={4}
            floatDelay={0.9}
            className="block"
          >
            <div className="relative overflow-hidden rounded-2xl border border-black/[0.06] bg-gradient-to-br from-white/85 via-white/70 to-[var(--lav-50)]/70 px-4 pb-3.5 pt-4 shadow-[0_50px_100px_-45px_rgba(75,46,131,0.22)] backdrop-blur-2xl sm:rounded-[2.25rem] md:border-[var(--lav-100)]/60 md:from-white/75 md:via-white/55 md:to-[var(--lav-50)]/60 md:px-10 md:pb-6 md:pt-8 lg:px-12">

              {/* Moving light reflection */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                <div
                  data-ft="sheen"
                  className="absolute inset-y-0 left-0 w-1/4 -skew-x-12"
                  style={{
                    background:
                      'linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)',
                  }}
                />
              </div>

              <div className="relative grid gap-0 md:grid-cols-[1.2fr_.9fr_.9fr] md:gap-x-6 md:gap-y-7 lg:grid-cols-[1fr_.65fr_.75fr_1.45fr] lg:gap-6">

                {/* PugArch logo and social links */}
                <div className="mb-3.5 flex items-center justify-between gap-3 border-b border-black/[0.06] pb-3.5 md:mb-0 md:block md:border-b-0 md:pb-0">
                  <button
                    data-ft="col"
                    type="button"
                    onClick={() => onNavigate('home')}
                    aria-label="PugArch Home"
                  >
                    <img
                      src="/assets/aistudio/image_1b6b2826.png"
                      alt="PugArch"
                      className="h-7 w-auto object-contain md:h-18 [filter:brightness(0)_opacity(0.92)] md:[filter:brightness(0)_invert(1)_drop-shadow(0_2px_2px_rgba(60,65,80,.7))_drop-shadow(0_8px_14px_rgba(40,44,58,.4))]"
                    />
                  </button>

                  <SocialLinks
                    email={email}
                    youtubeUrl={youtubeUrl}
                  />
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-1 md:contents">
                  <LinkColumn
                    title="Platform"
                    items={PLATFORM}
                    onNavigate={onNavigate}
                  />

                  <LinkColumn
                    title="Governance"
                    items={GOVERNANCE}
                    onNavigate={onNavigate}
                  />
                </div>

                {/* Office information */}
                <div
                  data-ft="col"
                  className="relative mt-3.5 border-t border-black/[0.06] pt-3.5 md:col-span-3 md:mt-0 md:border-t md:border-[var(--lav-100)]/70 md:pt-6 lg:col-span-1 lg:border-t-0 lg:border-l lg:border-[var(--lav-100)]/65 lg:pt-0 lg:pl-8"
                >
                  <h4 className="mb-2 text-[10.5px] font-bold uppercase tracking-[.16em] text-[var(--lav-900)] md:mb-0 md:text-[13px]">
                    Offices &amp; Direct Desk
                  </h4>

                  <div className="space-y-2 text-[11.5px] leading-snug text-[#292d37] md:mt-4 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-4 md:space-y-0 md:text-[13px] md:leading-relaxed lg:block lg:space-y-4">

                    <div className="flex items-start gap-2 md:gap-3">
                      <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--lav-900)]/75 md:h-5 md:w-5 md:text-current" />

                      <p>
                        <strong className="font-semibold text-[#12141a]">
                          Nagpur (HQ):
                        </strong>{' '}
                        L-18 LIG Mahada Colony, Laxman Nagar, Manewada,
                        Nagpur - 440027
                      </p>
                    </div>

                    <div className="flex items-start gap-2 md:gap-3">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--lav-900)]/75 md:h-5 md:w-5 md:text-current" />

                      <p>
                        <strong className="font-semibold text-[#12141a]">
                          Mumbai:
                        </strong>{' '}
                        W-31/2403, Lodha Amara, Thane-400607 &amp;
                        Off 128, Raghuleela Mega Mall, Kandivali (W),
                        Mumbai-400067
                      </p>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] font-medium text-[#12141a] md:col-span-2 md:mt-0 md:gap-x-6 md:gap-y-2.5 md:pt-1 md:text-[13px] md:font-normal md:text-current">
                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center gap-1.5 md:gap-2.5 md:pointer-coarse:min-h-11"
                      >
                        <Mail className="h-3.5 w-3.5 text-[var(--lav-900)]/75 md:h-[18px] md:w-[18px] md:text-current" />
                        {email}
                      </a>

                      <a
                        href={telHref}
                        className="inline-flex items-center gap-1.5 md:gap-2.5 md:pointer-coarse:min-h-11"
                      >
                        <Phone className="h-3.5 w-3.5 text-[var(--lav-900)]/75 md:h-[18px] md:w-[18px] md:text-current" />
                        {phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Copyright, legal links, and back-to-top */}
              <div
                data-ft="bar"
                className="relative mt-6 flex flex-col items-center justify-between space-y-1 text-center text-[11px] md:mt-7 md:flex-row md:gap-4 md:space-y-0 md:pt-5 md:text-left md:text-[13px]"
              >
                <div className="flex flex-col items-center gap-1 md:flex-row md:gap-5">
                  <p className="text-[#292d37]">© 2026 PugArch. All rights reserved.</p>

                  <span className="hidden h-3.5 w-px bg-black/25 md:block" aria-hidden="true" />

                  <nav
                    aria-label="Legal links"
                    className="flex flex-wrap items-center justify-center gap-2.5 text-[#292d37] md:gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate('privacy')}
                      className="md:pointer-coarse:min-h-11"
                    >
                      Privacy Policy
                    </button>

                    <span className="h-3 w-px bg-black/25 md:h-3.5" aria-hidden="true" />

                    <button
                      type="button"
                      onClick={() => onNavigate('terms')}
                      className="md:pointer-coarse:min-h-11"
                    >
                      Terms of Service
                    </button>

                    {sitemapHref && (
                      <>
                        <span className="h-3 w-px bg-black/25 md:h-3.5" aria-hidden="true" />
                        <a href={sitemapHref}>
                          Sitemap
                        </a>
                      </>
                    )}
                  </nav>
                </div>

                {/* Back to top */}
                <button
                  data-ft="top"
                  type="button"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: 'smooth',
                    })
                  }
                  aria-label="Scroll back to top"
                  className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[var(--lav-900)] to-[var(--lav-700)] text-white shadow-lg shadow-[var(--lav-900)]/25 md:flex md:pointer-coarse:h-11 md:pointer-coarse:w-11"
                >
                  <ArrowUp size={18} />
                </button>
              </div>
            </div>
          </FloatingFooterPanel>
        </div>

        {/* Company disclaimer */}
        <p className="mx-auto mt-2.5 max-w-3xl px-14 text-center text-[10.5px] leading-snug text-[#292d37]/70 md:mt-4 md:px-0 md:text-xs md:leading-relaxed md:text-[#292d37]/80">
          PugArch Technology is a private technology service provider
          and is not a government authority.
        </p>
      </div>
    </footer>
  );
}
