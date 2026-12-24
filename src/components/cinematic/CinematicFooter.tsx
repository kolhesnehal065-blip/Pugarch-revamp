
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
  'grid h-8 w-8 md:h-10 md:w-10 md:pointer-coarse:h-11 md:pointer-coarse:w-11 place-items-center rounded-full border border-[var(--lav-100)]/70 bg-white/55 text-[#12141a] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--lav-700)] hover:bg-[var(--lav-900)] hover:text-white';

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
      className="relative lg:border-l lg:border-[var(--lav-100)]/65 lg:pl-8"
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
              className="group relative text-left text-xs leading-snug text-[#292d37] transition-transform duration-300 hover:translate-x-1 hover:text-[var(--lav-700)] md:text-[14px] md:pointer-coarse:min-h-11"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--lav-700)] transition-all duration-300 group-hover:w-full" />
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

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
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
            duration: 38 + index * 10,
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
            repeatDelay: 4,
          }
        );

        // The stacked phone footer is several screens tall, so its lower items get
        // their own triggers; otherwise they finish animating before they are seen.
        const compact = isCompactScreen();
        const stopWatching: (() => void)[] = [];
        const stacked = window.matchMedia('(max-width: 767px)').matches;
        if (stacked) {
          gsap.utils
            .toArray<HTMLElement>('[data-ft="col"], [data-ft="bar"]', root)
            .forEach((element) => {
              const item = gsap.fromTo(
                element,
                { x: -22, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.5,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                  paused: true,
                }
              );
              stopWatching.push(playOnEnter(item, element));
            });
        }

        // Scroll-triggered entrance that completes reliably on every page height & mobile viewport
        const timeline = gsap.timeline({
          paused: compact,
          scrollTrigger: compact ? undefined : {
            trigger: root,
            start: 'top 92%',
            once: true,
            invalidateOnRefresh: true,
          },
          defaults: { ease: 'power3.out' },
        });

        timeline
          .fromTo(
            '[data-ft="ribbon-a"]',
            { y: -40, x: -30, opacity: 0 },
            { y: 0, x: 0, opacity: 1, duration: 0.7 },
            0
          )
          .fromTo(
            '[data-ft="ribbon-b"]',
            { y: 40, x: 30, opacity: 0 },
            { y: 0, x: 0, opacity: 1, duration: 0.7 },
            0.04
          )
          .fromTo(
            '[data-ft="slab"]',
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6 },
            0.06
          )
          .fromTo(
            '[data-ft="floor"]',
            { opacity: 0, yPercent: 12 },
            { opacity: 1, yPercent: 0, duration: 0.6 },
            0.08
          )
          .fromTo(
            '[data-ft="pill"]',
            {
              y: 36,
              opacity: 0,
              transformPerspective: 1200,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              clearProps: 'transform,opacity',
            },
            0.08
          )
          .fromTo(
            '[data-ft="panel"]',
            {
              y: 48,
              scale: 0.97,
              opacity: 0,
              transformPerspective: 1400,
            },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.6,
              clearProps: 'transform,opacity',
            },
            0.14
          )
          .fromTo(
            '[data-ft="rule"]',
            { scaleX: 0 },
            { scaleX: 1, duration: 0.4 },
            0.3
          );

        if (!stacked) {
          timeline
            .fromTo(
              '[data-ft="col"]',
              { y: 18, opacity: 0 },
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
              { y: 14, opacity: 0 },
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
            { y: 50 + index * 18, opacity: 0, scale: 0.8 },
            { y: 0, opacity: 1, scale: 1, duration: 0.6 },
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
      },
      root
    );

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

      {/* Soft top seam blend from preceding section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-24 sm:h-32"
        style={{
          background:
            'linear-gradient(180deg, #E9DFFF 0%, rgba(233, 223, 255, 0.65) 45%, rgba(233, 223, 255, 0) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-[min(94%,92rem)] pb-4 pt-6 md:pb-8 md:pt-20">

        {/* Enterprise and careers */}
        <div data-ft="pill" className="will-change-transform">
          <FloatingFooterPanel
            floatAmplitude={3}
            floatDelay={0.4}
            maxTilt={2}
            className="block"
          >
            <div className="relative flex flex-col gap-2.5 overflow-hidden rounded-2xl border border-black/[0.06] bg-white/75 px-4 py-3.5 shadow-[0_24px_60px_-30px_rgba(75,46,131,0.2)] backdrop-blur-2xl md:flex-row md:items-center md:justify-between md:gap-4 md:rounded-full md:border-[var(--lav-100)]/60 md:bg-white/62 md:px-10 md:py-4">
              <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-5">
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#111315] md:gap-2 md:text-[13px] md:tracking-wide">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--lav-700)] md:h-2 md:w-2" />
                  Enterprise &amp; Careers
                </span>

                <span className="hidden h-5 w-px bg-[var(--lav-100)] md:block" />

                <p className="text-[12.5px] font-medium leading-snug text-[#292d37] md:text-[14px] md:text-[#12141a]">
                  Build mission-critical mobility, GIS, and AI platforms with us.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 md:gap-5">
                <button
                  type="button"
                  onClick={onJoinTeam}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[var(--lav-900)] to-[var(--lav-700)] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-[var(--lav-900)]/25 transition-all hover:-translate-y-0.5 hover:shadow-xl md:gap-2 md:px-6 md:py-2.5 md:text-sm md:pointer-coarse:min-h-11"
                >
                  Join Our Team <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
                </button>

                <button
                  type="button"
                  onClick={onRequestDemo}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#12141a] transition-opacity hover:opacity-60 md:gap-2 md:text-sm md:font-medium md:pointer-coarse:min-h-11"
                >
                  Request a Demo <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
                </button>
              </div>
            </div>
          </FloatingFooterPanel>
        </div>

        {/* Main footer glass panel */}
        <div data-ft="panel" className="mt-2.5 md:mt-4 will-change-transform">
          <FloatingFooterPanel
            floatAmplitude={4}
            floatDelay={0.9}
            maxTilt={1.6}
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

              <div className="relative grid gap-0 md:grid-cols-2 md:gap-8 lg:grid-cols-[1fr_.65fr_.75fr_1.45fr] lg:gap-6">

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
                  className="relative mt-3.5 border-t border-black/[0.06] pt-3.5 md:col-span-2 md:mt-0 md:border-t-0 md:pt-0 lg:col-span-1 lg:border-l lg:border-[var(--lav-100)]/65 lg:pl-8"
                >
                  <h4 className="mb-2 text-[10.5px] font-bold uppercase tracking-[.16em] text-[var(--lav-900)] md:mb-0 md:text-[13px]">
                    Offices &amp; Direct Desk
                  </h4>

                  <div className="space-y-2 text-[11.5px] leading-snug text-[#292d37] md:mt-4 md:space-y-4 md:text-[13px] md:leading-relaxed">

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

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] font-medium text-[#12141a] md:mt-0 md:gap-x-6 md:gap-y-2.5 md:pt-1 md:text-[13px] md:font-normal md:text-current">
                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-60 md:gap-2.5 md:pointer-coarse:min-h-11"
                      >
                        <Mail className="h-3.5 w-3.5 text-[var(--lav-900)]/75 md:h-[18px] md:w-[18px] md:text-current" />
                        {email}
                      </a>

                      <a
                        href={telHref}
                        className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-60 md:gap-2.5 md:pointer-coarse:min-h-11"
                      >
                        <Phone className="h-3.5 w-3.5 text-[var(--lav-900)]/75 md:h-[18px] md:w-[18px] md:text-current" />
                        {phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom divider */}
              <div
                data-ft="rule"
                className="relative my-3 h-px origin-left bg-black/[0.06] md:my-0 md:mt-7 md:bg-[var(--lav-100)]/75"
              />

              {/* Copyright, legal links, and back-to-top */}
              <div
                data-ft="bar"
                className="relative flex flex-col items-center justify-between space-y-1 text-center text-[11px] md:flex-row md:gap-4 md:space-y-0 md:pt-5 md:text-left md:text-[13px]"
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
                      className="transition-opacity hover:opacity-60 md:pointer-coarse:min-h-11"
                    >
                      Privacy Policy
                    </button>

                    <span className="h-3 w-px bg-black/25 md:h-3.5" aria-hidden="true" />

                    <button
                      type="button"
                      onClick={() => onNavigate('terms')}
                      className="transition-opacity hover:opacity-60 md:pointer-coarse:min-h-11"
                    >
                      Terms of Service
                    </button>

                    {sitemapHref && (
                      <>
                        <span className="h-3 w-px bg-black/25 md:h-3.5" aria-hidden="true" />
                        <a href={sitemapHref} className="transition-opacity hover:opacity-60">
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
                  className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[var(--lav-900)] to-[var(--lav-700)] text-white shadow-lg shadow-[var(--lav-900)]/25 transition-transform hover:-translate-y-0.5 md:flex md:pointer-coarse:h-11 md:pointer-coarse:w-11"
                >
                  <ArrowUp size={18} />
                </button>
              </div>
            </div>
          </FloatingFooterPanel>
        </div>

        {/* Company disclaimer */}
        <p className="mx-auto mt-2.5 max-w-3xl px-10 text-center text-[10px] leading-snug text-[#292d37]/70 md:mt-4 md:px-0 md:text-xs md:leading-relaxed md:text-[#292d37]/80">
          PugArch Technology is a private technology service provider
          and is not a government authority.
        </p>
      </div>
    </footer>
  );
}
