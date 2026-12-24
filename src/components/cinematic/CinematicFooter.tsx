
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
  { routeKey: 'about', label: 'About Us' },
  { routeKey: 'work', label: 'Products' },
  { routeKey: 'blogs', label: 'Blog' },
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
  'grid h-10 w-10 pointer-coarse:h-11 pointer-coarse:w-11 place-items-center rounded-full border border-[var(--lav-100)]/70 bg-white/55 text-[#12141a] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--lav-700)] hover:bg-[var(--lav-900)] hover:text-white';

function SocialLinks({
  email,
  youtubeUrl,
}: {
  email: string;
  youtubeUrl?: string;
}) {
  return (
    <div data-ft="col" className="mt-7 flex flex-wrap gap-3">
      <a
        href="https://www.linkedin.com/company/pugarch-technology-pvt-ltd/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className={socialBtn}
      >
        <span className="text-sm font-bold">in</span>
      </a>

      <a
        href="https://www.facebook.com/pugarch"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className={socialBtn}
      >
        <span className="text-lg font-bold">f</span>
      </a>

      <a
        href="https://www.instagram.com/pugarch"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className={socialBtn}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      </a>

      <a href={`mailto:${email}`} aria-label="Email" className={socialBtn}>
        <Mail size={17} />
      </a>

      {youtubeUrl && (
        <a
          href={youtubeUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="YouTube"
          className={socialBtn}
        >
          <span className="text-xs font-bold">▶</span>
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
      <h4 className="text-[13px] font-bold uppercase tracking-[.16em] text-[var(--lav-900)]">
        {title}
      </h4>

      <ul className="mt-5 space-y-2.5 pointer-coarse:mt-3 pointer-coarse:space-y-0">
        {items.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              onClick={() => onNavigate(item.routeKey)}
              className="group relative text-left pointer-coarse:min-h-11 text-[14px] text-[#292d37] transition-transform duration-300 hover:translate-x-1 hover:text-[var(--lav-700)]"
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

      <div className="relative z-10 mx-auto w-[min(94%,92rem)] pb-8 pt-14 md:pt-20">

        {/* Enterprise and careers */}
        <div data-ft="pill" className="will-change-transform">
          <FloatingFooterPanel
            floatAmplitude={3}
            floatDelay={0.4}
            maxTilt={2}
            className="block"
          >
            <div className="relative flex flex-col gap-4 overflow-hidden rounded-[2rem] border border-[var(--lav-100)]/60 bg-white/62 px-6 py-4 shadow-[0_24px_60px_-30px_rgba(75,46,131,0.2)] backdrop-blur-2xl md:flex-row md:items-center md:justify-between md:rounded-full md:px-10">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-5">
                <span className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-[#111315]">
                  <span className="h-2 w-2 rounded-full bg-[var(--lav-700)]" />
                  Enterprise &amp; Careers
                </span>

                <span className="hidden h-5 w-px bg-[var(--lav-100)] md:block" />

                <p className="text-[14px] font-medium">
                  Build mission-critical mobility, GIS, and AI platforms with us.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onJoinTeam}
                  className="inline-flex items-center gap-2 rounded-full pointer-coarse:min-h-11 bg-gradient-to-r from-[var(--lav-900)] to-[var(--lav-700)] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[var(--lav-900)]/25 transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Join Our Team <ArrowUpRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={onRequestDemo}
                  className="inline-flex items-center gap-2 pointer-coarse:min-h-11 text-sm font-medium transition-opacity hover:opacity-60"
                >
                  Request a Demo <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </FloatingFooterPanel>
        </div>

        {/* Main footer glass panel */}
        <div data-ft="panel" className="mt-4 will-change-transform">
          <FloatingFooterPanel
            floatAmplitude={4}
            floatDelay={0.9}
            maxTilt={1.6}
            className="block"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-[var(--lav-100)]/60 bg-gradient-to-br from-white/75 via-white/55 to-[var(--lav-50)]/60 px-5 pb-5 pt-7 shadow-[0_50px_100px_-45px_rgba(75,46,131,0.22)] backdrop-blur-2xl sm:rounded-[2.25rem] sm:px-10 sm:pb-6 sm:pt-8 lg:px-12">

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

              <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_.65fr_.75fr_1.45fr] lg:gap-6">

                {/* PugArch logo and social links */}
                <div>
                  <button
                    data-ft="col"
                    type="button"
                    onClick={() => onNavigate('home')}
                    aria-label="PugArch Home"
                  >
                    <img
                      src="/assets/aistudio/image_1b6b2826.png"
                      alt="PugArch"
                      className="h-18 w-auto object-contain"
                      style={{
                        filter:
                          'brightness(0) invert(1) drop-shadow(0 2px 2px rgba(60,65,80,.7)) drop-shadow(0 8px 14px rgba(40,44,58,.4))',
                      }}
                    />
                  </button>

                  <SocialLinks
                    email={email}
                    youtubeUrl={youtubeUrl}
                  />
                </div>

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

                {/* Office information */}
                <div
                  data-ft="col"
                  className="relative sm:col-span-2 lg:col-span-1 lg:border-l lg:border-[var(--lav-100)]/65 lg:pl-8"
                >
                  <h4 className="text-[13px] font-bold uppercase tracking-[.16em] text-[var(--lav-900)]">
                    Offices &amp; Direct Desk
                  </h4>

                  <div className="mt-4 space-y-4 text-[13px] leading-relaxed text-[#292d37]">

                    <div className="flex items-start gap-3">
                      <Building2 size={20} className="mt-0.5 shrink-0" />

                      <p>
                        <strong className="text-[#12141a]">
                          Nagpur (HQ):
                        </strong>{' '}
                        L-18 LIG Mahada Colony, Laxman Nagar, Manewada,
                        Nagpur - 440027
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin size={20} className="mt-0.5 shrink-0" />

                      <p>
                        <strong className="text-[#12141a]">
                          Mumbai:
                        </strong>{' '}
                        W-31/2403, Lodha Amara, Thane-400607 &amp;
                        Off 128, Raghuleela Mega Mall, Kandivali (W),
                        Mumbai-400067
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1">
                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center gap-2.5 pointer-coarse:min-h-11 transition-opacity hover:opacity-60"
                      >
                        <Mail size={18} />
                        {email}
                      </a>

                      <a
                        href={telHref}
                        className="inline-flex items-center gap-2.5 pointer-coarse:min-h-11 transition-opacity hover:opacity-60"
                      >
                        <Phone size={18} />
                        {phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom divider */}
              <div
                data-ft="rule"
                className="relative mt-7 h-px origin-left bg-[var(--lav-100)]/75"
              />

              {/* Copyright, legal links, and back-to-top */}
              <div
                data-ft="bar"
                className="relative flex flex-col items-center justify-between gap-4 pt-5 text-[13px] sm:flex-row"
              >
                <div className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-5">
                  <p className="text-[#292d37]">© 2026 PugArch. All rights reserved.</p>

                  <span className="hidden h-3.5 w-px bg-black/25 sm:block" aria-hidden="true" />

                  <nav
                    aria-label="Legal links"
                    className="flex flex-wrap items-center justify-center gap-3 text-[#292d37]"
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate('privacy')}
                      className="pointer-coarse:min-h-11 transition-opacity hover:opacity-60"
                    >
                      Privacy Policy
                    </button>

                    <span className="h-3.5 w-px bg-black/25" aria-hidden="true" />

                    <button
                      type="button"
                      onClick={() => onNavigate('terms')}
                      className="pointer-coarse:min-h-11 transition-opacity hover:opacity-60"
                    >
                      Terms of Service
                    </button>

                    {sitemapHref && (
                      <>
                        <span className="h-3.5 w-px bg-black/25" aria-hidden="true" />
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
                  className="grid h-10 w-10 pointer-coarse:h-11 pointer-coarse:w-11 shrink-0 place-items-center rounded-full bg-gradient-to-r from-[var(--lav-900)] to-[var(--lav-700)] text-white shadow-lg shadow-[var(--lav-900)]/25 transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <ArrowUp size={18} />
                </button>
              </div>
            </div>
          </FloatingFooterPanel>
        </div>

        {/* Company disclaimer */}
        <p className="mx-auto mt-4 max-w-3xl text-center text-[11px] leading-relaxed text-[#292d37]/80">
          PugArch Technology is a private technology service provider
          and is not a government authority.
        </p>
      </div>
    </footer>
  );
}
