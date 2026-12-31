'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Ban,
  CheckCircle2,
  Clock,
  Cookie,
  Cpu,
  Database,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  Scale,
  Share2,
  Shield,
  UserCheck,
  Users,
} from 'lucide-react';

const TOC_ITEMS = [
  { id: 'privacy-sec-01', num: '01', label: 'Intro' },
  { id: 'privacy-sec-02', num: '02', label: 'Data Collected' },
  { id: 'privacy-sec-03', num: '03', label: 'WhatsApp API' },
  { id: 'privacy-sec-04', num: '04', label: 'Usage' },
  { id: 'privacy-sec-05', num: '05', label: 'Sharing' },
  { id: 'privacy-sec-06', num: '06', label: 'Security' },
  { id: 'privacy-sec-07', num: '07', label: 'Your Rights' },
  { id: 'privacy-sec-08', num: '08', label: 'Cookies' },
  { id: 'privacy-sec-09', num: '09', label: 'Retention' },
  { id: 'privacy-sec-10', num: '10', label: 'Children' },
  { id: 'privacy-sec-11', num: '11', label: 'Compliance' },
  { id: 'privacy-sec-12', num: '12', label: 'Updates' },
  { id: 'privacy-sec-13', num: '13', label: 'Contact' },
] as const;

const AT_A_GLANCE = [
  { label: 'Security Standard', value: 'ISO/IEC 27001:2022' },
  { label: 'Jurisdiction', value: 'India IT Act & Rules' },
  { label: 'WhatsApp Messaging', value: 'Opt-In Only' },
  { label: 'Minimum Age', value: '18+' },
  { label: 'Response SLA', value: '30 Days' },
] as const;

const CARD =
  'rounded-[22px] bg-white border border-[#E6DAE9] p-6 sm:p-8 shadow-[0_14px_36px_-22px_rgba(80,40,112,0.2)] scroll-mt-32';

const SOFT_PANEL =
  'rounded-2xl bg-gradient-to-br from-[#FAF7FC] via-[#F7F2FA] to-[#F3EBF7] border border-[#E9DCEB] p-5 space-y-2.5';

const SECTION_EYEBROW =
  'inline-flex items-center rounded-full bg-[#FDF3F5] border border-[#F3D8DE] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B81020]';

function SectionHeader({
  num,
  eyebrow,
  title,
  description,
  icon: Icon,
}: {
  num: string;
  eyebrow?: string;
  title: string;
  description?: string;
  icon?: typeof Shield;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#F1E8F5] pb-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#502870] to-[#E0506A] text-[11px] font-bold text-white tabular-nums shadow-[0_6px_14px_-6px_rgba(80,40,112,0.55)]">
            {num}
          </span>
          {eyebrow && <span className={SECTION_EYEBROW}>{eyebrow}</span>}
        </div>
        <h2
          style={{ fontFamily: 'var(--font-jakarta), Georgia, serif', textWrap: 'balance' }}
          className="text-2xl sm:text-[1.75rem] font-light tracking-[-0.02em] leading-tight text-[#1b0e28]"
        >
          {title}
        </h2>
        {description && (
          <p className="max-w-[68ch] text-sm leading-relaxed text-[#4A4E5A]">{description}</p>
        )}
      </div>
      {Icon && (
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#502870] to-[#E0506A] text-white shadow-[0_10px_20px_-8px_rgba(80,40,112,0.55)]"
        >
          <Icon className="w-5 h-5" />
        </span>
      )}
    </div>
  );
}

const DATA_CATEGORIES = [
  {
    sub: '2.1',
    title: 'Personal Information',
    icon: Database,
    accent: 'bg-gradient-to-br from-[#502870] to-[#7E2268] text-white shadow-[0_6px_14px_-6px_rgba(80,40,112,0.55)]',
    items: [
      { label: 'Contact Information', desc: 'Name, email address, phone number, postal address' },
      { label: 'Account Information', desc: 'Username, password (encrypted), profile details' },
      { label: 'Communication Data', desc: 'Messages, inquiries, and correspondence with our support team' },
      { label: 'Business Information', desc: 'Company name, designation, business requirements' },
    ],
  },
  {
    sub: '2.2',
    title: 'Technical Information',
    icon: Cpu,
    accent: 'bg-gradient-to-br from-[#B81020] to-[#E0506A] text-white shadow-[0_6px_14px_-6px_rgba(184,16,32,0.55)]',
    items: [
      { desc: 'IP address, browser type, and version' },
      { desc: 'Device information and operating system' },
      { desc: 'Time zone settings and location data (with consent)' },
      { desc: 'Usage data and analytics (pages visited, time spent, click patterns)' },
      { desc: 'Cookies and similar tracking technologies' },
    ],
  },
  {
    sub: '2.3',
    title: 'Service Usage Data',
    icon: Activity,
    accent: 'bg-gradient-to-br from-[#502870] to-[#7E2268] text-white shadow-[0_6px_14px_-6px_rgba(80,40,112,0.55)]',
    items: [
      { desc: 'API usage logs and transaction records' },
      { desc: 'Service performance metrics' },
      { desc: 'Error logs and debugging information' },
    ],
  },
] as const;

const WHATSAPP_CARDS = [
  {
    sub: '3.1',
    title: 'Communication Principles',
    items: [
      {
        label: 'Opt-In Only',
        desc: 'Messages go only to users who provided explicit consent via web forms, SMS confirmation, or in-person opt-in.',
      },
      {
        label: 'No Unsolicited Messages',
        desc: 'We never send promotional, marketing, or unsolicited broadcasts on WhatsApp.',
      },
      {
        label: 'Transactional Use',
        desc: 'Exclusively for service updates, transactional notifications, and support responses.',
      },
      {
        label: 'Easy Opt-Out',
        desc: 'Reply "STOP" at any time or update your account settings.',
      },
    ],
  },
  {
    sub: '3.2',
    title: 'Data Collection',
    items: [
      { desc: 'Phone number (WhatsApp ID)' },
      { desc: 'Message content (only for service delivery and support)' },
      { desc: 'Message delivery status and timestamps' },
      { desc: 'User profile information (name and profile picture provided by WhatsApp)' },
    ],
  },
  {
    sub: '3.3',
    title: 'Data Usage',
    items: [
      { desc: 'Sending service notifications and updates' },
      { desc: 'Responding to customer support inquiries' },
      { desc: 'Delivering transactional confirmations, alerts, and status updates' },
      { desc: 'Maintaining service quality and compliance records' },
    ],
  },
  {
    sub: '3.4',
    title: 'Data Protection',
    items: [
      {
        label: 'No Cross-Platform Marketing',
        desc: 'WhatsApp contacts are never used for email, SMS, or other promotional channels without separate explicit consent.',
      },
      {
        label: 'No Third-Party Sharing',
        desc: 'Data is never sold, rented, or disclosed to third parties for marketing.',
      },
      {
        label: 'Secure Storage',
        desc: 'Protected with encryption and strict access controls.',
      },
      {
        label: 'Retention Limits',
        desc: 'Kept only as long as needed for service delivery and compliance.',
      },
    ],
  },
] as const;

const USAGE_PURPOSES = [
  { title: 'Service Delivery', desc: 'Provide, maintain, and improve our technology services and platforms.' },
  { title: 'Communication', desc: 'Send service-related notifications, updates, and respond to inquiries.' },
  { title: 'Technical Support', desc: 'Diagnose technical issues and provide customer support.' },
  { title: 'Security', desc: 'Detect, prevent, and address fraud, security issues, and technical problems.' },
  { title: 'Compliance', desc: 'Meet legal obligations and enforce our terms of service.' },
  { title: 'Analytics', desc: 'Understand usage patterns and improve UX (anonymized data only).' },
] as const;

const SECURITY_CONTROLS = [
  { title: 'Encryption', desc: 'Data transmission via SSL/TLS; sensitive data encrypted at rest.' },
  { title: 'Access Controls', desc: 'Role-based access restrictions and authentication mechanisms.' },
  { title: 'Regular Audits', desc: 'Periodic security assessments and vulnerability testing.' },
  { title: 'Secure Infrastructure', desc: 'Hosted on secure, compliant cloud platforms.' },
  { title: 'Data Backups', desc: 'Regular encrypted backups with disaster recovery protocols.' },
] as const;

const USER_RIGHTS = [
  { title: 'Access', desc: 'Request a copy of personal data we hold about you.' },
  { title: 'Correction', desc: 'Update inaccurate or incomplete information.' },
  { title: 'Deletion', desc: 'Request removal (subject to legal retention rules).' },
  { title: 'Opt-Out', desc: 'Unsubscribe from marketing or WhatsApp messages anytime.' },
  { title: 'Data Portability', desc: 'Transfer your data to another provider where feasible.' },
  { title: 'Withdraw Consent', desc: 'Revoke previously granted processing consent.' },
] as const;

const RETENTION_SCHEDULE = [
  { label: 'Active Accounts', period: 'While active', desc: 'Retained for the life of the active account.' },
  { label: 'Inactive Accounts', period: '2 years', desc: 'May be deleted after inactivity, with prior notice.' },
  { label: 'Transaction Records', period: '7 years', desc: 'Retained for compliance and audit obligations.' },
  { label: 'Communication Logs', period: '1 year', desc: 'Unless a longer period is legally required.' },
] as const;

export function PrivacyPolicyView() {
  const [activeId, setActiveId] = useState<string>(TOC_ITEMS[0].id);
  const reduced = useReducedMotion();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeIndex = Math.max(
    0,
    TOC_ITEMS.findIndex((item) => item.id === activeId),
  );
  const progressPct = ((activeIndex + 1) / TOC_ITEMS.length) * 100;

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = TOC_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Keep the active horizontal tab centered in view on narrow screens
  useEffect(() => {
    const btn = tabRefs.current[activeId];
    if (!btn) return;
    const container = btn.closest('[data-tab-scroller]');
    if (!(container instanceof HTMLElement)) return;
    if (container.scrollWidth <= container.clientWidth) return;
    const targetLeft = btn.offsetLeft - container.clientWidth / 2 + btn.offsetWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeId]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveId(id);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="animate-fade-slide-up">
      {/* Sticky Horizontal Tabs Bar */}
      <div className="sticky top-[64px] sm:top-[72px] z-20 -mt-10 sm:-mt-12 mb-8 sm:mb-10 bg-gradient-to-r from-[#1f0d30]/95 via-[#3d1b5c]/95 to-[#2b1240]/95 backdrop-blur-xl border-y border-white/10 shadow-[0_14px_32px_-18px_rgba(31,13,48,0.65)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Privacy policy sections"
            data-tab-scroller
            className="overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex flex-nowrap items-center justify-start lg:justify-center gap-1.5 w-max min-w-full">
              {TOC_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[item.id] = el;
                    }}
                    type="button"
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => jumpTo(item.id)}
                    className={`relative inline-flex shrink-0 items-center rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0506A]/60 ${
                      isActive
                        ? 'text-white'
                        : 'text-[#E9DCEB]/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="privacy-toc-pill"
                        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B81020] to-[#E0506A] shadow-[0_6px_18px_-6px_rgba(224,80,106,0.65)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
        {/* Subtle reading progress indicator synced to active section */}
        <div className="h-[2px] w-full bg-white/10" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#A574C8] via-[#E0506A] to-[#FF7B93] transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${(progressPct / 100).toFixed(3)})` }}
          />
        </div>
      </div>

      {/* Main Balanced Card Layout */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24 space-y-6 sm:space-y-8">
        {/* 01. Introduction + Horizontal At-a-Glance Strip */}
        <article id="privacy-sec-01" className="rounded-3xl bg-white/95 border border-[#E9DCEB] overflow-hidden shadow-[0_16px_44px_-22px_rgba(80,40,112,0.16)] scroll-mt-32">
          <div className="p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#502870]">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#502870] to-[#B81020] text-[11px] font-bold text-white tabular-nums">
                  01
                </span>
                Introduction
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B81020]/15 bg-[#FDF2F3] px-3.5 py-1.5 text-xs font-semibold text-[#B81020] tabular-nums">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                Last Updated: February 5, 2026
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
              <div className="lg:col-span-6 space-y-3">
                <h2
                  style={{
                    fontFamily: 'var(--font-jakarta), Georgia, serif',
                    textWrap: 'balance',
                  }}
                  className="text-3xl sm:text-4xl font-light tracking-[-0.02em] leading-[1.15] text-[#1b0e28]"
                >
                  Your privacy and data security are our{' '}
                  <span className="bg-gradient-to-r from-[#502870] to-[#B81020] bg-clip-text text-transparent font-normal">
                    top priorities
                  </span>
                </h2>
                <div className="w-16 h-[2px] rounded-full bg-gradient-to-r from-[#502870] to-[#B81020]" />
              </div>

              <div className="lg:col-span-6 space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#3F434D]">
                <p>
                  This Privacy Policy describes how{' '}
                  <strong className="font-semibold text-[#111315]">
                    PugArch Technology Pvt Ltd
                  </strong>{' '}
                  (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects, uses, stores,
                  and protects your personal information when you use our website, services, and
                  communication platforms.
                </p>
                <p>
                  By accessing our services, you agree to the collection and use of information in
                  accordance with this policy. If you do not agree, please do not use our services.
                </p>
              </div>
            </div>
          </div>

          {/* Horizontal Gradient Compliance Strip */}
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 bg-gradient-to-r from-[#1f0d30] via-[#462066] to-[#7d183b] text-white divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {AT_A_GLANCE.map((item) => (
              <div key={item.label} className="px-5 py-4 flex flex-col gap-0.5">
                <dt className="text-[10.5px] uppercase tracking-[0.14em] text-[#F3EAF5]/85">
                  {item.label}
                </dt>
                <dd className="text-sm font-semibold tabular-nums">{item.value}</dd>
              </div>
            ))}
          </dl>
        </article>

        {/* 02. Information We Collect */}
        <article id="privacy-sec-02" className={CARD}>
          <div className="space-y-6">
            <SectionHeader
              num="02"
              eyebrow="Data Categories"
              title="Information We Collect"
              description="Limited to the data needed to deliver, secure, and support our platforms."
              icon={Database}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
              {DATA_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                return (
                  <div key={cat.sub} className={SOFT_PANEL}>
                    <div className="flex items-center gap-3 pb-1">
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${cat.accent}`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </span>
                      <div>
                        <div className="text-[11px] font-semibold text-[#6B707D] tabular-nums">
                          {cat.sub}
                        </div>
                        <h3 className="font-display text-sm sm:text-base font-bold text-[#111315] leading-snug">
                          {cat.title}
                        </h3>
                      </div>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                      {cat.items.map((item) => (
                        <li key={item.desc} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B81020]/80 shrink-0"
                          />
                          <span>
                            {'label' in item && item.label && (
                              <strong className="text-[#111315]">{item.label}: </strong>
                            )}
                            {item.desc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </article>

        {/* 03. WhatsApp Business API Usage (Signature Dark Feature Card) */}
        <article
          id="privacy-sec-03"
          className="rounded-3xl bg-gradient-to-br from-[#1f0d30] via-[#3c1a59] to-[#261038] p-6 sm:p-8 lg:p-10 text-white shadow-[0_24px_56px_-22px_rgba(31,13,48,0.55)] space-y-6 scroll-mt-32"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/15 pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 border border-white/25 text-[11px] font-bold text-white tabular-nums">
                  03
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5A3B5]">
                  Messaging Privacy
                </span>
              </div>
              <h2
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                className="text-2xl sm:text-3xl font-light tracking-[-0.02em]"
              >
                WhatsApp Business{' '}
                <span className="font-normal text-[#F5A3B5]">API Usage</span>
              </h2>
            </div>

            <div className="rounded-2xl border border-emerald-300/30 bg-emerald-950/50 px-4 py-3.5 max-w-md flex items-start gap-3">
              <Lock className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
                  Data Protection Commitment
                </div>
                <p className="text-xs leading-relaxed text-emerald-50">
                  Used strictly for opted-in users. Never shared, sold, or used for marketing.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
            {WHATSAPP_CARDS.map((card) => (
              <div
                key={card.sub}
                className="rounded-2xl bg-white text-[#111315] overflow-hidden flex flex-col justify-between shadow-[0_14px_32px_-16px_rgba(0,0,0,0.35)]"
              >
                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#B81020] shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#111315]">
                      <span className="text-xs text-[#502870] mr-1.5 tabular-nums">
                        {card.sub}
                      </span>
                      {card.title}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                    {card.items.map((item) => (
                      <li key={item.desc} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#502870] mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {'label' in item && item.label && (
                            <strong className="text-[#111315]">{item.label}: </strong>
                          )}
                          {item.desc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="h-1.5 w-full bg-gradient-to-r from-[#502870] via-[#B81020] to-[#E0506A]" />
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200/80 p-4 sm:p-5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm leading-relaxed text-amber-950">
              <strong className="font-semibold">Important Clarification:</strong> WhatsApp is a
              service provided by Meta Platforms, Inc. We use WhatsApp Business APIs as authorized
              by Meta and are not affiliated with, endorsed by, or representing Meta or WhatsApp.
              All communications are subject to WhatsApp&apos;s Terms of Service and Privacy
              Policy.
            </p>
          </div>
        </article>

        {/* 04 & 05: Usage + Sharing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <article id="privacy-sec-04" className={`${CARD} flex flex-col space-y-5`}>
            <SectionHeader num="04" title="How We Use Your Information" />
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {USAGE_PURPOSES.map((item) => (
                <li
                  key={item.title}
                  className="rounded-2xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] p-4 space-y-1"
                >
                  <div className="text-sm font-semibold text-[#111315]">{item.title}</div>
                  <p className="text-xs leading-relaxed text-[#4A4E5A]">{item.desc}</p>
                </li>
              ))}
            </ul>
            <div className="mt-auto rounded-2xl border border-[#B81020]/15 bg-[#FDF2F3] p-4 flex items-start gap-2.5">
              <Ban className="w-4 h-4 text-[#B81020] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#111315]">
                <strong>Never used for:</strong> Unsolicited marketing, selling to third parties, or
                any purpose not explicitly stated in this policy.
              </p>
            </div>
          </article>

          <article id="privacy-sec-05" className={`${CARD} flex flex-col space-y-5`}>
            <SectionHeader num="05" title="Data Sharing and Disclosure" icon={Share2} />
            <div className={SOFT_PANEL}>
              <h3 className="font-display text-sm font-bold text-[#111315]">
                <span className="text-xs text-[#502870] mr-1.5 tabular-nums">5.1</span>
                Third-Party Service Providers
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#4A4E5A]">
                Limited information may be shared with contractually bound providers assisting our
                operations:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs leading-relaxed text-[#3F434D]">
                {[
                  'Cloud hosting (secure storage)',
                  'API platforms (WhatsApp, SMS)',
                  'Analytics (anonymized only)',
                  'Payment processors (billing)',
                ].map((provider) => (
                  <li key={provider} className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#502870] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{provider}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
              <div className="rounded-2xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] p-4 space-y-1.5">
                <h3 className="font-display text-sm font-bold text-[#111315]">
                  <span className="text-xs text-[#502870] mr-1.5 tabular-nums">5.2</span>
                  Legal Requirements
                </h3>
                <p className="text-xs leading-relaxed text-[#4A4E5A]">
                  Disclosed if required by law, court order, or governmental authority, or to
                  protect rights, property, or safety.
                </p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] p-4 space-y-1.5">
                <h3 className="font-display text-sm font-bold text-[#111315]">
                  <span className="text-xs text-[#502870] mr-1.5 tabular-nums">5.3</span>
                  Business Transfers
                </h3>
                <p className="text-xs leading-relaxed text-[#4A4E5A]">
                  May transfer during a merger, acquisition, or asset sale; affected users will be
                  notified.
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* 06 & 07: Security + User Rights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <article id="privacy-sec-06" className={`${CARD} flex flex-col space-y-5`}>
            <SectionHeader num="06" title="Data Security" icon={KeyRound} />
            <ul className="space-y-2.5">
              {SECURITY_CONTROLS.map((ctrl) => (
                <li
                  key={ctrl.title}
                  className="flex items-start gap-3 rounded-2xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] px-4 py-3 text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#502870] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#111315]">{ctrl.title}:</strong> {ctrl.desc}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-auto text-xs leading-relaxed text-[#525663] border-t border-[#F1E8F5] pt-4">
              No internet transmission is 100% secure. While absolute security cannot be guaranteed,
              we continuously strengthen our safeguards.
            </p>
          </article>

          <article id="privacy-sec-07" className={`${CARD} flex flex-col space-y-5`}>
            <SectionHeader num="07" title="Your Rights and Choices" icon={UserCheck} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {USER_RIGHTS.map((right) => (
                <div
                  key={right.title}
                  className="rounded-2xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] p-4 space-y-1"
                >
                  <div className="text-sm font-semibold text-[#502870]">{right.title}</div>
                  <p className="text-xs leading-relaxed text-[#4A4E5A]">{right.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-auto rounded-2xl bg-gradient-to-r from-[#F8F4FA] to-[#EFE7FC] border border-[#E5D7F8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#111315]">
                <strong>Exercise your rights:</strong> Email our privacy desk — we respond within{' '}
                <strong className="tabular-nums">30 days</strong>.
              </p>
              <a
                href="mailto:info@pugarch.in"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-105 transition"
              >
                <span>info@pugarch.in</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        {/* 08, 09 & 10: Cookies, Retention, Children */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          <article id="privacy-sec-08" className={`${CARD} flex flex-col space-y-4 !p-6`}>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#502870] to-[#B81020] text-[11px] font-bold text-white tabular-nums">
                08
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#502870] to-[#E0506A] text-white shadow-[0_8px_16px_-6px_rgba(80,40,112,0.5)]"><Cookie className="w-4 h-4" aria-hidden="true" /></span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }} className="text-xl font-light tracking-[-0.02em] text-[#1b0e28]">
              Cookies &amp; Tracking
            </h2>
            <div className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
              {[
                { title: 'Essential', desc: 'Required for core website functionality.' },
                { title: 'Analytics', desc: 'Understand usage patterns (anonymized).' },
                { title: 'Preference', desc: 'Remember your settings and choices.' },
              ].map((cookie) => (
                <div
                  key={cookie.title}
                  className="rounded-xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] px-3.5 py-2.5"
                >
                  <strong className="text-[#111315]">{cookie.title}:</strong> {cookie.desc}
                </div>
              ))}
            </div>
            <p className="mt-auto text-xs leading-relaxed text-[#525663] border-t border-[#F1E8F5] pt-3">
              Manage cookies in your browser settings. Disabling them may affect functionality.
            </p>
          </article>

          <article id="privacy-sec-09" className={`${CARD} flex flex-col space-y-4 !p-6`}>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#502870] to-[#B81020] text-[11px] font-bold text-white tabular-nums">
                09
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#502870] to-[#E0506A] text-white shadow-[0_8px_16px_-6px_rgba(80,40,112,0.5)]"><Clock className="w-4 h-4" aria-hidden="true" /></span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }} className="text-xl font-light tracking-[-0.02em] text-[#1b0e28]">Data Retention</h2>
            <div className="space-y-2">
              {RETENTION_SCHEDULE.map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] px-3.5 py-2.5 space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#111315]">{row.label}</span>
                    <span className="rounded-full bg-white border border-[#E9DCEB] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#502870] tabular-nums shrink-0">
                      {row.period}
                    </span>
                  </div>
                  <p className="text-[11.5px] leading-snug text-[#4A4E5A]">{row.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-auto text-xs leading-relaxed text-[#525663] border-t border-[#F1E8F5] pt-3">
              Deletion requests are completed within{' '}
              <strong className="tabular-nums">30 days</strong>, unless retention is legally
              required.
            </p>
          </article>

          <article id="privacy-sec-10" className={`${CARD} flex flex-col space-y-4 !p-6`}>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#502870] to-[#B81020] text-[11px] font-bold text-white tabular-nums">
                10
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#502870] to-[#E0506A] text-white shadow-[0_8px_16px_-6px_rgba(80,40,112,0.5)]"><Users className="w-4 h-4" aria-hidden="true" /></span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }} className="text-xl font-light tracking-[-0.02em] text-[#1b0e28]">
              Children&apos;s Privacy
            </h2>
            <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
              Our services are not directed to individuals under 18. We do not knowingly collect
              personal data from children. If informed of data submitted without parental consent,
              we will promptly delete it.
            </p>
            <div className="mt-auto rounded-2xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.14em] text-[#502870]">
                  Age Policy
                </div>
                <div className="font-display text-2xl font-bold text-[#111315] tabular-nums">
                  18+ Only
                </div>
              </div>
              <button
                type="button"
                onClick={() => jumpTo('privacy-sec-13')}
                className="inline-flex items-center gap-1 rounded-full bg-white border border-[#E9DCEB] px-3 py-1.5 text-xs font-semibold text-[#B81020] hover:border-[#B81020]/40 transition-colors cursor-pointer"
              >
                <span>Report</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>

        {/* 11 & 12: Legal Compliance + Policy Changes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <article id="privacy-sec-11" className={`${CARD} space-y-4`}>
            <SectionHeader num="11" title="Legal Compliance" icon={Scale} />
            <ul className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
              {[
                'Information Technology Act, 2000 and IT (Amendment) Act, 2008',
                'Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011',
                'WhatsApp Business Policy and Commerce Policy',
                'Meta Business Platform Policies',
                'Applicable data protection and privacy regulations in India',
              ].map((law) => (
                <li
                  key={law}
                  className="flex items-start gap-2.5 rounded-xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] px-4 py-3"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#B81020] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{law}</span>
                </li>
              ))}
            </ul>
          </article>

          <article id="privacy-sec-12" className={`${CARD} flex flex-col space-y-4`}>
            <SectionHeader
              num="12"
              title="Changes to This Policy"
              icon={RefreshCw}
              description="Significant updates for legal, technical, or operational reasons are communicated via:"
            />
            <ul className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
              {[
                'Email notification to registered users',
                'Prominent notice on our website',
                'Updated "Last Modified" date at the top of this policy',
              ].map((notice) => (
                <li
                  key={notice}
                  className="flex items-start gap-2.5 rounded-xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] px-4 py-3"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#502870] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{notice}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto text-xs leading-relaxed text-[#525663] border-t border-[#F1E8F5] pt-4">
              Continued use of our services after updates constitutes acceptance of the revised
              policy.
            </p>
          </article>
        </div>

        {/* 13. Contact Us (Single authoritative address/contact card) */}
        <article
          id="privacy-sec-13"
          className="rounded-3xl bg-gradient-to-br from-[#1f0d30] via-[#462066] to-[#7d183b] p-7 sm:p-10 text-white shadow-[0_24px_56px_-22px_rgba(80,40,112,0.45)] grid grid-cols-1 md:grid-cols-12 gap-7 items-center scroll-mt-32"
        >
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 border border-white/25 text-[11px] font-bold text-white tabular-nums">
                13
              </span>
              <span className="text-xs uppercase tracking-[0.18em] text-[#F3EAF5]">
                Privacy Desk
              </span>
            </div>
            <h2
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-3xl sm:text-4xl font-light tracking-[-0.02em]"
            >
              Contact Us
            </h2>
            <p className="max-w-[52ch] text-sm sm:text-[15px] leading-relaxed text-white/90">
              Have questions, concerns, or requests regarding this Privacy Policy or our data
              practices? Reach our team directly.
            </p>
          </div>

          <div className="md:col-span-6 rounded-2xl bg-white text-[#111315] p-6 sm:p-7 shadow-[0_20px_45px_-16px_rgba(0,0,0,0.3)] space-y-4">
            <div className="font-display text-lg font-bold text-[#111315]">
              PugArch Technology Pvt Ltd
            </div>
            <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3F434D]">
              <MapPin className="w-4 h-4 text-[#B81020] shrink-0 mt-1" aria-hidden="true" />
              <span>
                L-18 LIG Mahada Colony, Laxman Nagar, Manewada
                <br />
                Nagpur, Maharashtra - 440027, India
              </span>
            </div>
            <div className="pt-3 border-t border-[#F1E8F5] flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a
                href="mailto:info@pugarch.in"
                className="inline-flex items-center gap-2 font-semibold text-[#B81020] hover:underline"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>info@pugarch.in</span>
              </a>
              <a
                href="tel:+918180006916"
                className="inline-flex items-center gap-2 font-semibold text-[#111315] hover:text-[#B81020] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#502870] shrink-0" aria-hidden="true" />
                <span>+91 8180006916</span>
              </a>
            </div>
          </div>
        </article>

        {/* Product-Specific Policies */}
        <article className="rounded-3xl bg-white/95 border border-[#E9DCEB] p-6 sm:p-8 shadow-[0_14px_40px_-20px_rgba(80,40,112,0.13)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <span className="text-xs font-semibold tracking-[0.06em] text-[#502870]">
              Product-Specific Policy
            </span>
            <h3 className="font-display text-lg font-bold text-[#111315]">
              PugArch FSM Mobile App Privacy Policy
            </h3>
            <p className="text-xs sm:text-sm text-[#4A4E5A]">
              Dedicated privacy terms covering GPS location, facial recognition images, and app
              diagnostics.
            </p>
          </div>
          <Link
            href="/fsm-privacy-policy"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#502870]/35 bg-[#F8F4FA] px-5 py-2.5 text-xs font-semibold text-[#502870] hover:bg-[#502870] hover:text-white transition-colors"
          >
            <span>View FSM App Policy</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </article>
      </div>
    </div>
  );
}
