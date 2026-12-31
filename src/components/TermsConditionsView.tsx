'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  ArrowUpRight,
  Ban,
  Check,
  Code2,
  Copyright,
  CreditCard,
  FileCheck2,
  FileText,
  Gavel,
  Globe,
  Layers,
  Lock,
  Mail,
  MapPin,
  Phone,
  PowerOff,
  RefreshCw,
  Scale,
  Server,
  Shield,
  ShieldAlert,
  UserCheck,
  X,
} from 'lucide-react';
import type { RouteKey } from '../data/pugarchData';

const NAV_TABS = [
  { id: 'tc-intro', label: 'Intro' },
  { id: 'tc-definitions', label: 'Definitions' },
  { id: 'tc-services', label: 'Services' },
  { id: 'tc-third-party', label: 'Third-Party' },
  { id: 'tc-obligations', label: 'Obligations' },
  { id: 'tc-ip', label: 'IP Rights' },
  { id: 'tc-billing', label: 'Billing' },
  { id: 'tc-availability', label: 'Availability' },
  { id: 'tc-liability', label: 'Liability' },
  { id: 'tc-indemnity', label: 'Indemnity' },
  { id: 'tc-privacy', label: 'Privacy' },
  { id: 'tc-termination', label: 'Termination' },
  { id: 'tc-law', label: 'Law' },
  { id: 'tc-misc', label: 'Misc' },
  { id: 'tc-changes', label: 'Changes' },
  { id: 'tc-contact', label: 'Contact' },
] as const;

const DEFINITIONS = [
  {
    term: 'Services',
    def: 'All technology services, platforms, APIs, software, and communication tools provided by PugArch Technology.',
  },
  {
    term: 'User',
    def: 'Any individual or organization accessing or using our services.',
  },
  {
    term: 'Platform',
    def: 'Our website, web applications, mobile applications, and related infrastructure.',
  },
  {
    term: 'Third-Party Platforms',
    def: 'External services we integrate with, including WhatsApp Business API, SMS gateways, and other communication channels.',
  },
] as const;

const SERVICES_LIST = [
  'WhatsApp Business API integration and messaging services',
  'Custom software development and web applications',
  'Digital communication platforms (SMS, email, push notifications)',
  'API integration and automation solutions',
  'Cloud-based software services',
] as const;

const PROHIBITED_ACTIVITIES = [
  'Send spam, unsolicited messages, or promotional content via WhatsApp without explicit user consent',
  'Violate WhatsApp Business Policy, Commerce Policy, or any third-party platform policies',
  'Impersonate any person, organization, or government authority',
  'Use services for illegal activities, fraud, or malicious purposes',
  "Attempt to gain unauthorized access to our systems or other users' data",
  'Reverse engineer, decompile, or modify our software',
  'Transmit viruses, malware, or harmful code',
  'Violate intellectual property rights',
  'Harass, abuse, or harm others through our platform',
] as const;

const BILLING_TERMS = [
  { label: 'Fees', desc: 'You agree to pay all applicable fees as per the pricing plan selected.' },
  { label: 'Billing Cycle', desc: 'Fees are billed in advance on a monthly, quarterly, or annual basis as specified.' },
  { label: 'Payment Methods', desc: 'Accepted payment methods will be specified during checkout.' },
  { label: 'Late Payments', desc: 'Late payments may result in service suspension or termination.' },
  { label: 'Refunds', desc: 'Refund policies are specified in individual service agreements.' },
  { label: 'Price Changes', desc: "We reserve the right to modify pricing with 30 days' notice." },
] as const;

const LIABILITY_POINTS = [
  'PugArch Technology shall not be liable for any indirect, incidental, special, consequential, or punitive damages',
  'Our total liability for any claim shall not exceed the amount paid by you for services in the 12 months preceding the claim',
  'We are not responsible for data loss, business interruption, or lost profits',
  'We are not liable for third-party platform failures, policy changes, or service interruptions',
  'We do not guarantee specific outcomes or results from using our services',
] as const;

const INDEMNITY_POINTS = [
  'Your use or misuse of our services',
  'Violation of these Terms or applicable laws',
  'Violation of third-party rights (intellectual property, privacy, etc.)',
  'Content you submit or transmit through our platform',
  'Unauthorized use of your account',
] as const;

const MISC_PROVISIONS = [
  {
    title: 'Entire Agreement',
    desc: 'These Terms, together with our Privacy Policy and any service-specific agreements, constitute the entire agreement between you and PugArch Technology.',
  },
  {
    title: 'Severability',
    desc: 'If any provision of these Terms is found to be unenforceable, the remaining provisions shall remain in full effect.',
  },
  {
    title: 'Waiver',
    desc: 'Failure to enforce any provision does not constitute a waiver of that provision.',
  },
  {
    title: 'Assignment',
    desc: 'You may not assign or transfer these Terms without our written consent. We may assign our rights and obligations without restriction.',
  },
  {
    title: 'Force Majeure',
    desc: 'We are not liable for delays or failures due to circumstances beyond our reasonable control (natural disasters, government actions, pandemics, third-party service outages, etc.).',
  },
] as const;

const CARD =
  'rounded-[22px] bg-white border border-[#E6DAE9] p-6 sm:p-8 shadow-[0_14px_36px_-22px_rgba(80,40,112,0.2)] scroll-mt-32';

const SOFT_BOX =
  'rounded-2xl bg-gradient-to-br from-[#FAF7FC] via-[#F7F2FA] to-[#F3EBF7] border border-[#E9DCEB] p-5';

function SectionHeader({
  eyebrow,
  title,
  icon: Icon,
  accent = 'text-[#502870]',
}: {
  eyebrow: string;
  title: string;
  icon: typeof Shield;
  accent?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#F1E8F5] pb-5">
      <div className="space-y-2">
        <span className={`inline-flex items-center rounded-full bg-[#F7F1FA] border border-[#E9DCEB] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${accent}`}>
          {eyebrow}
        </span>
        <h2
          style={{ fontFamily: 'var(--font-jakarta), Georgia, serif', textWrap: 'balance' }}
          className="text-2xl sm:text-[1.75rem] font-light tracking-[-0.02em] leading-tight text-[#1b0e28]"
        >
          {title}
        </h2>
      </div>
      <span
        aria-hidden="true"
        className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#502870] to-[#E0506A] text-white shadow-[0_10px_20px_-8px_rgba(80,40,112,0.55)]"
      >
        <Icon className="w-5 h-5" />
      </span>
    </div>
  );
}

interface TermsConditionsViewProps {
  onNavigate: (route: RouteKey) => void;
}

export function TermsConditionsView({ onNavigate }: TermsConditionsViewProps) {
  const [activeId, setActiveId] = useState<string>(NAV_TABS[0].id);
  const reduced = useReducedMotion();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeIdx = Math.max(
    0,
    NAV_TABS.findIndex((t) => t.id === activeId),
  );
  const progressPct = ((activeIdx + 1) / NAV_TABS.length) * 100;

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = NAV_TABS.map((t) => document.getElementById(t.id)).filter(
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

  useEffect(() => {
    const btn = tabRefs.current[activeId];
    if (!btn) return;
    const scroller = btn.closest('[data-tc-tab-scroller]');
    if (!(scroller instanceof HTMLElement)) return;
    if (scroller.scrollWidth <= scroller.clientWidth) return;
    scroller.scrollTo({
      left: Math.max(0, btn.offsetLeft - scroller.clientWidth / 2 + btn.offsetWidth / 2),
      behavior: 'smooth',
    });
  }, [activeId]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveId(id);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="animate-fade-slide-up">
      {/* Sticky Single-Row Rounded Pill Tabs */}
      <div className="sticky top-[64px] sm:top-[72px] z-20 -mt-10 sm:-mt-12 mb-8 sm:mb-10 bg-gradient-to-r from-[#1f0d30]/95 via-[#3d1b5c]/95 to-[#2b1240]/95 backdrop-blur-xl border-y border-white/10 shadow-[0_14px_32px_-18px_rgba(31,13,48,0.65)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Terms and conditions sections"
            data-tc-tab-scroller
            className="overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex flex-nowrap items-center justify-start xl:justify-center gap-1.5 w-max min-w-full">
              {NAV_TABS.map((tab) => {
                const isActive = activeId === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    type="button"
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => jumpTo(tab.id)}
                    className={`relative inline-flex shrink-0 items-center rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0506A]/60 ${
                      isActive
                        ? 'text-white'
                        : 'text-[#E9DCEB]/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="terms-toc-pill"
                        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B81020] to-[#E0506A] shadow-[0_6px_18px_-6px_rgba(224,80,106,0.65)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
        <div className="h-[2px] w-full bg-white/10" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#A574C8] via-[#E0506A] to-[#FF7B93] transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${(progressPct / 100).toFixed(3)})` }}
          />
        </div>
      </div>

      {/* Main Soft Rounded Card Layout */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24 space-y-6 sm:space-y-8">
        {/* 1. Introduction and Acceptance */}
        <article
          id="tc-intro"
          className="rounded-3xl bg-white/95 border border-[#E9DCEB] p-6 sm:p-8 lg:p-10 shadow-[0_16px_44px_-22px_rgba(80,40,112,0.16)] scroll-mt-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-[0.06em] text-[#502870]">
                  Introduction and Acceptance
                </span>
                <span className="inline-flex items-center rounded-full border border-[#B81020]/15 bg-[#FDF2F3] px-3.5 py-1 text-xs font-medium text-[#B81020] tabular-nums">
                  Last Updated: February 5, 2026
                </span>
              </div>
              <h2
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif', textWrap: 'balance' }}
                className="text-3xl sm:text-4xl font-light tracking-[-0.02em] leading-[1.15] text-[#1b0e28]"
              >
                Terms &amp;{' '}
                <span className="bg-gradient-to-r from-[#502870] to-[#B81020] bg-clip-text text-transparent font-normal">
                  Conditions
                </span>
              </h2>
              <div className="w-16 h-[2.5px] rounded-full bg-gradient-to-r from-[#502870] to-[#B81020]" />
              <div className="space-y-3 max-w-[65ch] text-sm sm:text-[15px] leading-relaxed text-[#3F434D]">
                <p>
                  Please read these terms carefully before using our services. These Terms and
                  Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the services,
                  website, and platforms provided by{' '}
                  <strong className="font-semibold text-[#111315]">
                    PugArch Technology Pvt Ltd
                  </strong>{' '}
                  (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;).
                </p>
                <p>
                  By accessing or using our services, you agree to be bound by these Terms. If you
                  do not agree with any part of these Terms, you must not use our services.
                </p>
              </div>
              <button
                type="button"
                onClick={() => jumpTo('tc-contact')}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_22px_-10px_rgba(80,40,112,0.5)] hover:brightness-105 transition cursor-pointer"
              >
                <span>Company Contact Information</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#1f0d30] via-[#462066] to-[#7d183b] p-6 sm:p-7 text-white shadow-[0_18px_40px_-18px_rgba(80,40,112,0.4)] space-y-5">
              <div className="flex items-center justify-between border-b border-white/20 pb-3.5">
                <span className="text-xs font-semibold tracking-[0.06em] text-[#F3EAF5]">
                  Legal Framework
                </span>
                <Scale className="w-4 h-4 text-[#F5A3B5]" aria-hidden="true" />
              </div>
              <dl className="divide-y divide-white/15 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E9DCEB]/85 text-xs">Entity</dt>
                  <dd className="font-semibold text-right text-xs sm:text-sm">
                    Private Limited Company
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E9DCEB]/85 text-xs">Governing Law</dt>
                  <dd className="font-medium text-right text-xs sm:text-sm">Laws of India</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E9DCEB]/85 text-xs">Jurisdiction</dt>
                  <dd className="font-medium text-right text-xs sm:text-sm">
                    Nagpur, Maharashtra
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E9DCEB]/85 text-xs">Resolution Window</dt>
                  <dd className="font-semibold text-right text-xs sm:text-sm tabular-nums">
                    30 Days Negotiation
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </article>

        {/* 2. Definitions */}
        <article id="tc-definitions" className={`${CARD} space-y-5`}>
          <SectionHeader eyebrow="Key Terms" title="Definitions" icon={FileText} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {DEFINITIONS.map((d) => (
              <div key={d.term} className={`${SOFT_BOX} space-y-1.5`}>
                <h3 className="font-display text-sm font-bold text-[#502870]">{d.term}</h3>
                <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#4A4E5A]">{d.def}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 3. Service Description */}
        <article id="tc-services" className={`${CARD} space-y-6`}>
          <SectionHeader eyebrow="Platform Scope" title="Service Description" icon={Code2} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-sm text-[#3F434D]">
                PugArch Technology provides technology services including but not limited to:
              </p>
              <ul className="space-y-2.5 text-sm text-[#111315]">
                {SERVICES_LIST.map((svc) => (
                  <li
                    key={svc}
                    className="flex items-start gap-2.5 rounded-xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] px-4 py-3"
                  >
                    <Check className="w-4 h-4 text-[#502870] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{svc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 rounded-2xl border border-[#B81020]/15 bg-[#FDF2F3] p-6 flex flex-col justify-center gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B81020]">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Important Clarification</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#111315]">
                PugArch Technology is a private technology service provider and is{' '}
                <strong>
                  NOT a government authority, government department, or public sector organization
                </strong>
                . We provide technology platforms that may be used by various organizations,
                including government departments, but we do not represent or act on behalf of any
                government body unless explicitly authorized.
              </p>
            </div>
          </div>
        </article>

        {/* 4. Third-Party Platform Disclaimer */}
        <article id="tc-third-party" className={`${CARD} space-y-6`}>
          <SectionHeader
            eyebrow="Mandatory Third-Party Platform Clause"
            title="Third-Party Platform Disclaimer"
            icon={Layers}
          />
          <div className="rounded-2xl bg-gradient-to-r from-[#1f0d30] via-[#462066] to-[#7d183b] text-white px-5 py-4 text-xs sm:text-sm leading-relaxed">
            Our platform facilitates communication using third-party messaging platforms and does not
            control their policies or availability.
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            <div className={`${SOFT_BOX} space-y-3`}>
              <h3 className="font-display text-base font-bold text-[#502870]">
                WhatsApp Business API
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                <li>
                  <strong className="text-[#111315]">Ownership:</strong> WhatsApp is owned and
                  operated by Meta Platforms, Inc. We are an authorized user of WhatsApp Business
                  APIs.
                </li>
                <li>
                  <strong className="text-[#111315]">Governing Policies:</strong> All WhatsApp
                  communications are subject to WhatsApp&apos;s Terms of Service, Business Policy,
                  and Commerce Policy.
                </li>
                <li>
                  <strong className="text-[#111315]">No Affiliation:</strong> We are not affiliated
                  with, endorsed by, or representing Meta Platforms, Inc. or WhatsApp.
                </li>
                <li>
                  <strong className="text-[#111315]">Service Availability:</strong> WhatsApp service
                  availability, features, and policies are controlled by Meta. We are not
                  responsible for changes, interruptions, or discontinuation of WhatsApp services.
                </li>
              </ul>
            </div>

            <div className={`${SOFT_BOX} space-y-3`}>
              <h3 className="font-display text-base font-bold text-[#111315]">
                Other Third-Party Services
              </h3>
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                We integrate with various third-party services (SMS gateways, email providers, cloud
                platforms). We are not responsible for:
              </p>
              <ul className="space-y-2 text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                {[
                  'Third-party service outages, policy changes, or discontinuation',
                  'Data handling practices of third-party platforms (governed by their privacy policies)',
                  'Pricing changes or service modifications by third-party providers',
                  'Compliance violations by third-party platforms',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#502870] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* 5. User Obligations and Acceptable Use */}
        <article id="tc-obligations" className={`${CARD} space-y-6`}>
          <SectionHeader
            eyebrow="Acceptable Use"
            title="User Obligations and Acceptable Use"
            icon={UserCheck}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="space-y-5">
              <div className={`${SOFT_BOX} space-y-3`}>
                <h3 className="font-display text-base font-bold text-[#502870]">
                  Account Responsibilities
                </h3>
                <ul className="space-y-2 text-xs sm:text-[13.5px] text-[#3F434D]">
                  {[
                    'Maintaining the confidentiality of account credentials',
                    'All activities conducted under their account',
                    'Ensuring authorized use of services',
                    'Promptly notifying us of any unauthorized access',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#065F46] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F2FBF7] border border-emerald-200/70 p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-[#065F46]">
                  WhatsApp-Specific Obligations
                </h3>
                <ul className="space-y-2 text-xs sm:text-[13.5px] text-[#1f3d32]">
                  {[
                    'Obtain explicit opt-in consent before sending WhatsApp messages',
                    'Provide clear opt-out mechanisms (e.g., "Reply STOP to unsubscribe")',
                    'Use WhatsApp only for transactional, service-related, or opt-in based communication',
                    'Not send promotional or marketing messages unless explicitly permitted by WhatsApp policies',
                    'Comply with all WhatsApp Business Policy requirements',
                    'Respect user privacy and data protection regulations',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#065F46] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-[#B81020]/15 bg-[#FDF2F3]/75 p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#B81020]">
                <Ban className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Prohibited Activities — Users Must NOT</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                {PROHIBITED_ACTIVITIES.map((act) => (
                  <li key={act} className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-[#B81020] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* 6 & 7: Intellectual Property + Payment & Billing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <article id="tc-ip" className={`${CARD} flex flex-col space-y-5`}>
            <SectionHeader eyebrow="Ownership" title="Intellectual Property Rights" icon={Copyright} />
            <p className="text-sm leading-relaxed text-[#3F434D]">
              All content, software, code, designs, logos, trademarks, and materials on our platform
              are the intellectual property of PugArch Technology Pvt Ltd or our licensors,
              protected by copyright, trademark, and other intellectual property laws.
            </p>
            <div className={`${SOFT_BOX} space-y-2.5`}>
              <h3 className="font-display text-sm font-bold text-[#502870]">License Grant</h3>
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                We grant you a limited, non-exclusive, non-transferable, revocable license to use
                our services for their intended purpose. This license does not include rights to:
              </p>
              <ul className="space-y-1.5 text-xs sm:text-[13.5px] text-[#3F434D]">
                {[
                  'Reproduce, distribute, or create derivative works',
                  'Sell, rent, lease, or sublicense our services',
                  'Remove or modify proprietary notices',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B81020] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto border-t border-[#F1E8F5] pt-4 space-y-1">
              <h3 className="font-display text-sm font-bold text-[#111315]">User Content</h3>
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                You retain ownership of content you submit through our platform. By submitting
                content, you grant us a license to use, store, and process it solely for service
                delivery purposes.
              </p>
            </div>
          </article>

          <article id="tc-billing" className={`${CARD} flex flex-col space-y-5`}>
            <SectionHeader eyebrow="Subscriptions" title="Payment and Billing" icon={CreditCard} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              {BILLING_TERMS.map((b) => (
                <div key={b.label} className="rounded-2xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] p-4 space-y-1">
                  <div className="text-sm font-semibold text-[#111315]">{b.label}</div>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#4A4E5A]">{b.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#525663] border-t border-[#F1E8F5] pt-3">
              Applies when subscribing to paid PugArch Technology services.
            </p>
          </article>
        </div>

        {/* 8. Service Availability and Modifications */}
        <article id="tc-availability" className={`${CARD} space-y-5`}>
          <SectionHeader
            eyebrow="Operations"
            title="Service Availability and Modifications"
            icon={Server}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {[
              {
                title: 'Availability',
                desc: 'We strive to maintain high service availability but do not guarantee uninterrupted or error-free service. Scheduled maintenance will be communicated in advance when possible.',
              },
              {
                title: 'Modifications',
                desc: 'We reserve the right to modify, suspend, or discontinue any aspect of our services at any time, with or without notice. We will make reasonable efforts to notify users of significant changes.',
              },
              {
                title: 'Third-Party Dependencies',
                desc: 'Service availability may be affected by third-party platform changes (WhatsApp, SMS providers, cloud services). We are not liable for disruptions caused by third-party services.',
              },
            ].map((col) => (
              <div key={col.title} className={`${SOFT_BOX} space-y-1.5`}>
                <h3 className="font-display text-sm sm:text-base font-bold text-[#111315]">
                  {col.title}
                </h3>
                <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#4A4E5A]">
                  {col.desc}
                </p>
              </div>
            ))}
          </div>
        </article>

        {/* 9 & 10: Limitation of Liability + Indemnification */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <article id="tc-liability" className={`${CARD} flex flex-col space-y-5`}>
            <SectionHeader
              eyebrow="To the maximum extent permitted by law"
              title="Limitation of Liability"
              icon={ShieldAlert}
              accent="text-[#B81020]"
            />
            <ul className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
              {LIABILITY_POINTS.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 rounded-xl bg-[#FDF2F3]/60 border border-[#F5DCE0] px-4 py-3"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B81020] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto text-xs leading-relaxed text-[#525663] border-t border-[#F1E8F5] pt-4">
              Some jurisdictions do not allow limitation of liability for certain damages. In such
              cases, our liability shall be limited to the maximum extent permitted by law.
            </p>
          </article>

          <article id="tc-indemnity" className={`${CARD} flex flex-col space-y-5`}>
            <SectionHeader eyebrow="Hold Harmless" title="Indemnification" icon={Shield} />
            <p className="text-sm leading-relaxed text-[#3F434D]">
              You agree to indemnify, defend, and hold harmless PugArch Technology, its officers,
              directors, employees, and agents from any claims, damages, losses, liabilities, and
              expenses (including legal fees) arising from:
            </p>
            <ul className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
              {INDEMNITY_POINTS.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 rounded-xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] px-4 py-3"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#502870] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* 11 & 12: Data Protection/Privacy + Termination */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <article id="tc-privacy" className={`lg:col-span-5 ${CARD} flex flex-col space-y-5`}>
            <SectionHeader eyebrow="Data Practices" title="Data Protection and Privacy" icon={Lock} />
            <p className="text-sm leading-relaxed text-[#3F434D]">
              Your use of our services is also governed by our Privacy Policy, which describes how
              we collect, use, and protect your personal information.
            </p>
            <p className="text-sm leading-relaxed text-[#3F434D]">
              By using our services, you consent to our data practices as described in the Privacy
              Policy.
            </p>
            <div className="mt-auto">
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_22px_-10px_rgba(80,40,112,0.45)] hover:brightness-105 transition cursor-pointer"
              >
                <span>Read Privacy Policy</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          <article id="tc-termination" className={`lg:col-span-7 ${CARD} flex flex-col space-y-5`}>
            <SectionHeader
              eyebrow="Account Closure"
              title="Termination"
              icon={PowerOff}
              accent="text-[#B81020]"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              <div className="space-y-4">
                <div className={`${SOFT_BOX} space-y-1.5`}>
                  <h3 className="font-display text-sm font-bold text-[#502870]">By User</h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                    You may terminate your account at any time by contacting us at{' '}
                    <a
                      href="mailto:info@pugarch.in"
                      className="font-semibold text-[#B81020] underline"
                    >
                      info@pugarch.in
                    </a>
                    . Paid subscriptions may be subject to refund policies specified in your service
                    agreement.
                  </p>
                </div>
                <div className={`${SOFT_BOX} space-y-1.5`}>
                  <h3 className="font-display text-sm font-bold text-[#111315]">
                    Effect of Termination
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                    Upon termination, your right to use services ceases immediately. We may delete
                    your data after a reasonable retention period, subject to legal requirements.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#B81020]/15 bg-[#FDF2F3]/75 p-5 space-y-3">
                <h3 className="font-display text-sm font-bold text-[#B81020]">By Company</h3>
                <p className="text-xs sm:text-[13px] text-[#3F434D]">
                  We reserve the right to suspend or terminate access immediately, without notice,
                  for:
                </p>
                <ul className="space-y-2 text-xs sm:text-[13px] text-[#3F434D]">
                  {[
                    'Violation of these Terms',
                    'Fraudulent or illegal activities',
                    'Non-payment of fees',
                    'Abuse of services or harm to other users',
                    'Violation of third-party platform policies (WhatsApp, etc.)',
                  ].map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <X className="w-3.5 h-3.5 text-[#B81020] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>

        {/* 13. Governing Law and Dispute Resolution */}
        <article id="tc-law" className={`${CARD} space-y-5`}>
          <SectionHeader
            eyebrow="Dispute Framework"
            title="Governing Law and Dispute Resolution"
            icon={Gavel}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {[
              {
                title: 'Governing Law',
                desc: 'These Terms shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles.',
              },
              {
                title: 'Jurisdiction',
                desc: 'Any disputes arising from these Terms or use of services shall be subject to the exclusive jurisdiction of courts in Nagpur, Maharashtra, India.',
              },
              {
                title: 'Dispute Resolution',
                desc: 'Before initiating legal proceedings, parties agree to attempt good-faith resolution through negotiation. If unresolved within 30 days, either party may pursue legal remedies.',
              },
            ].map((item) => (
              <div key={item.title} className={`${SOFT_BOX} space-y-1.5`}>
                <h3 className="font-display text-sm font-bold text-[#502870]">{item.title}</h3>
                <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </article>

        {/* 14. Miscellaneous Provisions */}
        <article id="tc-misc" className={`${CARD} space-y-5`}>
          <SectionHeader
            eyebrow="General Clauses"
            title="Miscellaneous Provisions"
            icon={FileText}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {MISC_PROVISIONS.map((m) => (
              <div key={m.title} className={`${SOFT_BOX} space-y-1.5`}>
                <h3 className="font-display text-sm font-bold text-[#111315]">{m.title}</h3>
                <p className="text-xs leading-relaxed text-[#4A4E5A]">{m.desc}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 15. Changes to Terms */}
        <article id="tc-changes" className={`${CARD} space-y-5`}>
          <SectionHeader eyebrow="Revisions" title="Changes to Terms" icon={RefreshCw} />
          <p className="max-w-[78ch] text-sm leading-relaxed text-[#3F434D]">
            We reserve the right to modify these Terms at any time. Changes will be effective upon
            posting to our website with an updated &ldquo;Last Modified&rdquo; date. Significant
            changes will be communicated via:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              'Email notification to registered users',
              'Prominent notice on our website',
              'In-app notifications (where applicable)',
            ].map((channel) => (
              <div
                key={channel}
                className="rounded-2xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] px-5 py-4 text-sm font-medium text-[#111315] flex items-center gap-2.5"
              >
                <Check className="w-4 h-4 text-[#502870] shrink-0" aria-hidden="true" />
                <span>{channel}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#525663]">
            Continued use of services after changes constitutes acceptance of the modified Terms. If
            you do not agree with changes, you must discontinue use of services.
          </p>
        </article>

        {/* 16. Contact Information */}
        <article
          id="tc-contact"
          className="rounded-3xl bg-gradient-to-br from-[#1f0d30] via-[#462066] to-[#7d183b] p-7 sm:p-10 text-white shadow-[0_24px_56px_-22px_rgba(80,40,112,0.45)] grid grid-cols-1 md:grid-cols-12 gap-7 items-center scroll-mt-32"
        >
          <div className="md:col-span-6 space-y-3">
            <span className="text-xs font-semibold tracking-[0.06em] text-[#F3EAF5]">
              Legal Desk
            </span>
            <h2
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-3xl sm:text-4xl font-light tracking-[-0.02em]"
            >
              Contact Information
            </h2>
            <p className="max-w-[52ch] text-sm sm:text-[15px] leading-relaxed text-white/90">
              For questions, concerns, or clarifications regarding these Terms, please contact us:
            </p>
          </div>
          <div className="md:col-span-6 rounded-2xl bg-white text-[#111315] p-6 sm:p-7 shadow-[0_20px_45px_-16px_rgba(0,0,0,0.28)] space-y-4">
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
              <a
                href="https://www.pugarch.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-[#502870] hover:underline"
              >
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>www.pugarch.in</span>
              </a>
            </div>
          </div>
        </article>

        {/* Acknowledgment */}
        <article className="rounded-3xl border border-emerald-200/80 bg-[#F2FBF7] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-[#065F46]">
            <FileCheck2 className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <div className="text-xs font-semibold tracking-[0.06em] text-[#065F46]">
              Acknowledgment
            </div>
            <p className="text-xs sm:text-sm font-medium leading-relaxed text-[#143026]">
              By using our services, you acknowledge that you have read, understood, and agree to be
              bound by these Terms and Conditions.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
