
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
  'grid h-10 w-10 place-items-center rounded-full border border-[#12141a]/30 bg-white/25 text-[#12141a] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#12141a] hover:text-white';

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
      className="relative lg:border-l lg:border-[#12141a]/40 lg:pl-8"
    >
      <h4 className="text-[13px] font-bold uppercase tracking-[.16em]">
        {title}
      </h4>

      <ul className="mt-5 space-y-2.5">
        {items.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              onClick={() => onNavigate(item.routeKey)}
              className="group relative text-left text-[14px] text-[#292d37] transition-transform duration-300 hover:translate-x-1"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CinematicFooter({
  onNavigate,
  onJoinTeam,
  onRequestDemo,
  email,
  phone,
  youtubeUrl,
  sitemapHref,
}: CinematicFooterProps) {
  const rootRef = useRef<HTMLElement>(null);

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

        gsap.to('[data-ft="star"]', {
          rotation: 360,
          duration: 20,
          repeat: -1,
          ease: 'none',
        });

        // Scroll-controlled 3D entrance
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(
            '[data-ft="ribbon-a"]',
            { y: -140, x: -70, opacity: 0 },
            { y: 0, x: 0, opacity: 1, duration: 0.8 },
            0
          )
          .fromTo(
            '[data-ft="ribbon-b"]',
            { y: 120, x: 100, opacity: 0 },
            { y: 0, x: 0, opacity: 1, duration: 0.8 },
            0.05
          )
          .fromTo(
            '[data-ft="slab"]',
            { y: 120, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7 },
            0.1
          )
          .fromTo(
            '[data-ft="floor"]',
            { opacity: 0, yPercent: 25 },
            { opacity: 1, yPercent: 0, duration: 0.7 },
            0.2
          )
          .fromTo(
            '[data-ft="pill"]',
            {
              y: 80,
              rotateX: 25,
              opacity: 0,
              transformPerspective: 1200,
            },
            {
              y: 0,
              rotateX: 0,
              opacity: 1,
              duration: 0.6,
            },
            0.32
          )
          .fromTo(
            '[data-ft="panel"]',
            {
              y: 150,
              rotateX: 18,
              scale: 0.94,
              opacity: 0,
              transformPerspective: 1400,
            },
            {
              y: 0,
              rotateX: 0,
              scale: 1,
              opacity: 1,
              duration: 0.7,
            },
            0.42
          )
          .fromTo(
            '[data-ft="col"]',
            { y: 25, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.3,
              stagger: 0.04,
            },
            0.68
          )
          .fromTo(
            '[data-ft="rule"]',
            { scaleX: 0 },
            { scaleX: 1, duration: 0.3 },
            0.88
          )
          .fromTo(
            '[data-ft="bar"]',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.25 },
            0.9
          )
          .fromTo(
            '[data-ft="top"]',
            { scale: 0, rotation: -90 },
            { scale: 1, rotation: 0, duration: 0.25 },
            0.95
          );

        cubes.forEach((cube, index) => {
          timeline.fromTo(
            cube,
            { y: 150 + index * 50, opacity: 0, scale: 0.6 },
            { y: 0, opacity: 1, scale: 1, duration: 0.7 },
            0.12 + index * 0.06
          );
        });

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
          gsap.killTweensOf(spins);
          gsap.killTweensOf('[data-ft="sheen"], [data-ft="star"]');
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

      <div className="relative mx-auto w-[min(94%,92rem)] pb-24 pt-36 md:pt-48">

        {/* Enterprise and careers */}
        <div data-ft="pill" className="will-change-transform">
          <FloatingFooterPanel
            floatAmplitude={3}
            floatDelay={0.4}
            maxTilt={2}
            className="block"
          >
            <div className="relative flex flex-col gap-4 overflow-hidden rounded-2rem border border-white/90 bg-white/35 px-6 py-5 shadow-[0_24px_60px_-30px_rgba(30,34,48,.5)] backdrop-blur-2xl md:flex-row md:items-center md:justify-between md:rounded-full md:px-12">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-5">
                <span className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide">
                  <span className="h-2 w-2 rounded-full bg-[#12141a]" />
                  Enterprise &amp; Careers
                </span>

                <span className="hidden h-5 w-px bg-black/40 md:block" />

                <p className="text-[14px] font-medium">
                  Build mission-critical mobility, GIS, and AI platforms with us.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onJoinTeam}
                  className="inline-flex items-center gap-2 rounded-full bg-[#090a0d] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  Join Our Team <ArrowUpRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={onRequestDemo}
                  className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
                >
                  Request a Demo <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </FloatingFooterPanel>
        </div>

        {/* Main footer glass panel */}
        <div data-ft="panel" className="mt-7 will-change-transform">
          <FloatingFooterPanel
            floatAmplitude={4}
            floatDelay={0.9}
            maxTilt={1.6}
            className="block"
          >
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/90 bg-gradient-to-br from-white/55 via-white/30 to-white/25 px-7 pb-7 pt-10 shadow-[0_50px_100px_-45px_rgba(30,34,48,.55)] backdrop-blur-2xl sm:px-10 lg:px-14">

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

              <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_.7fr_.8fr_1.55fr] lg:gap-8">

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
                      className="h-20 w-auto object-contain"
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
                  className="relative sm:col-span-2 lg:col-span-1 lg:border-l lg:border-[#12141a]/40 lg:pl-8"
                >
                  <h4 className="text-[13px] font-bold uppercase tracking-[.16em]">
                    Offices &amp; Direct Desk
                  </h4>

                  <div className="mt-5 space-y-5 text-[13px] leading-relaxed text-[#292d37]">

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

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center gap-3 transition-opacity hover:opacity-60"
                      >
                        <Mail size={19} />
                        {email}
                      </a>

                      <a
                        href={telHref}
                        className="inline-flex items-center gap-3 transition-opacity hover:opacity-60"
                      >
                        <Phone size={19} />
                        {phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom divider */}
              <div
                data-ft="rule"
                className="relative mt-10 h-px origin-left bg-[#12141a]/25"
              />

              {/* Copyright and legal links */}
              <div
                data-ft="bar"
                className="relative flex flex-col items-center gap-5 pt-6 text-[13px] sm:flex-row sm:justify-between"
              >
                <p>© 2026 PugArch. All rights reserved.</p>

                <div
                  className="hidden flex-1 items-center justify-center gap-6 px-6 md:flex"
                  aria-hidden="true"
                >
                  <span className="h-px w-24 bg-black/50" />

                  <svg
                    data-ft="star"
                    className="h-9 w-9"
                    viewBox="0 0 24 24"
                    fill="#090a0d"
                  >
                    <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
                  </svg>

                  <span className="h-px w-24 bg-black/50" />
                </div>

                <nav
                  aria-label="Legal links"
                  className="flex flex-wrap items-center justify-center gap-3 sm:pr-16"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('privacy')}
                    className="hover:opacity-60"
                  >
                    Privacy Policy
                  </button>

                  <span className="h-4 w-px bg-black/40" />

                  <button
                    type="button"
                    onClick={() => onNavigate('terms')}
                    className="hover:opacity-60"
                  >
                    Terms of Service
                  </button>

                  {sitemapHref && (
                    <>
                      <span className="h-4 w-px bg-black/40" />
                      <a href={sitemapHref} className="hover:opacity-60">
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
                className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-[#090a0d] text-white shadow-xl transition-transform hover:-translate-y-1"
              >
                <ArrowUp size={20} />
              </button>
            </div>
          </FloatingFooterPanel>
        </div>

        {/* Company disclaimer */}
        <p className="mx-auto mt-6 max-w-3xl text-center text-[11px] leading-relaxed text-[#292d37]/80">
          PugArch Technology is a private technology service provider
          and is not a government authority.
        </p>
      </div>
    </footer>
  );
}
