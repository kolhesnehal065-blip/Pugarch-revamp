'use client';

import { useEffect, useRef, useState } from 'react';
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
    term: '"Services"',
    def: 'Refers to all technology services, platforms, APIs, software, and communication tools provided by PugArch Technology.',
  },
  {
    term: '"User"',
    def: 'Refers to any individual or organization accessing or using our services.',
  },
  {
    term: '"Platform"',
    def: 'Refers to our website, web applications, mobile applications, and related infrastructure.',
  },
  {
    term: '"Third-Party Platforms"',
    def: 'Refers to external services we integrate with, including WhatsApp Business API, SMS gateways, and other communication channels.',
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

function SectionBar({
  label,
  title,
  icon: Icon,
  accent = 'border-[#502870]',
}: {
  label: string;
  title: string;
  icon: typeof Shield;
  accent?: string;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 border-b border-[#D5CADB] border-l-[4px] ${accent} bg-[#FAF8FB] px-6 py-4`}
    >
      <div className="space-y-0.5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#502870]">
          {label}
        </p>
        <h2
          style={{ textWrap: 'balance' }}
          className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0B0C0E]"
        >
          {title}
        </h2>
      </div>
      <Icon className="w-5 h-5 text-[#502870] shrink-0 hidden sm:block" aria-hidden="true" />
    </div>
  );
}

interface TermsConditionsViewProps {
  onNavigate: (route: RouteKey) => void;
}

export function TermsConditionsView({ onNavigate }: TermsConditionsViewProps) {
  const [activeId, setActiveId] = useState<string>(NAV_TABS[0].id);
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
      {/* Sticky Single-Row Sharp Horizontal Tabs (No Numbering) */}
      <div className="sticky top-[64px] sm:top-[72px] z-20 -mt-10 sm:-mt-12 mb-8 sm:mb-10 bg-white border-b border-[#D5CADB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Terms and conditions sections"
            data-tc-tab-scroller
            className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex flex-nowrap items-center justify-start xl:justify-center w-max min-w-full">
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
                    className={`relative shrink-0 rounded-t-lg px-2.5 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#502870] ${
                      isActive
                        ? 'text-[#0B0C0E] bg-[#FAF8FB]'
                        : 'text-[#525663] hover:text-[#0B0C0E] hover:bg-[#FAF8FB]/60'
                    }`}
                  >
                    {tab.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors ${
                        isActive ? 'bg-[#B81020]' : 'bg-transparent'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
        <div className="h-[2px] w-full bg-[#EFE9F3]" aria-hidden="true">
          <div
            className="h-full origin-left bg-[#0B0C0E] transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${(progressPct / 100).toFixed(3)})` }}
          />
        </div>
      </div>

      {/* Main Swiss Architectural Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24 space-y-8">
        {/* 1. Introduction and Acceptance */}
        <article id="tc-intro" className="rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-5 border-b lg:border-b-0 lg:border-r border-[#D5CADB]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#502870]">
                  Introduction and Acceptance
                </span>
                <span className="rounded-full border border-[#D5CADB] bg-[#FAF8FB] px-3 py-1 font-mono text-[11px] font-semibold text-[#0B0C0E] tabular-nums">
                  Last Updated: February 5, 2026
                </span>
              </div>
              <h2
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif', textWrap: 'balance' }}
                className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#0B0C0E]"
              >
                Terms &amp; Conditions
              </h2>
              <div className="w-14 h-[2px] bg-[#B81020]" />
              <div className="space-y-3 max-w-[65ch] text-sm sm:text-base leading-relaxed text-[#3F434D]">
                <p>
                  Please read these terms carefully before using our services. These Terms and
                  Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the services,
                  website, and platforms provided by{' '}
                  <strong className="font-semibold text-[#0B0C0E]">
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B0C0E] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#0B0C0E] hover:bg-[#0B0C0E] hover:text-white transition-colors cursor-pointer"
              >
                <span>Company Contact Information</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-5 bg-[#120A1E] text-white p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E9DCEB]">
                  Legal Framework
                </span>
                <Scale className="w-4 h-4 text-[#E0506A]" aria-hidden="true" />
              </div>
              <dl className="divide-y divide-white/12 text-xs sm:text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#C7B6D6] uppercase font-mono text-[11px] tracking-[0.1em]">
                    Entity
                  </dt>
                  <dd className="font-semibold text-right">Private Limited Company</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#C7B6D6] uppercase font-mono text-[11px] tracking-[0.1em]">
                    Governing Law
                  </dt>
                  <dd className="font-medium text-right">Laws of India</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#C7B6D6] uppercase font-mono text-[11px] tracking-[0.1em]">
                    Jurisdiction
                  </dt>
                  <dd className="font-medium text-right">Nagpur, Maharashtra</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#C7B6D6] uppercase font-mono text-[11px] tracking-[0.1em]">
                    Resolution Window
                  </dt>
                  <dd className="font-semibold text-right tabular-nums">30 Days Negotiation</dd>
                </div>
              </dl>
            </div>
          </div>
        </article>

        {/* 2. Definitions */}
        <article id="tc-definitions" className="rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] scroll-mt-32">
          <SectionBar label="Key Terms" title="Definitions" icon={FileText} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D5CADB]">
            {DEFINITIONS.map((d) => (
              <div key={d.term} className="bg-white p-6 space-y-2">
                <h3 className="font-mono text-sm font-bold text-[#0B0C0E]">{d.term}</h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#4A4E5A]">{d.def}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 3. Service Description */}
        <article id="tc-services" className="rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] scroll-mt-32">
          <SectionBar label="Platform Scope" title="Service Description" icon={Code2} />
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#D5CADB]">
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
              <p className="text-sm text-[#3F434D]">
                PugArch Technology provides technology services including but not limited to:
              </p>
              <ul className="divide-y divide-[#EFE9F3] text-sm text-[#111315]">
                {SERVICES_LIST.map((svc) => (
                  <li key={svc} className="py-2.5 flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#502870] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{svc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 bg-[#FDF2F3] p-6 sm:p-8 flex flex-col justify-center gap-3 border-l-[3px] border-l-[#B81020] lg:border-l-0">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B81020]">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Important Clarification</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#0B0C0E]">
                PugArch Technology is a private technology service provider and is{' '}
                <strong>NOT a government authority, government department, or public sector organization</strong>.
                We provide technology platforms that may be used by various organizations, including
                government departments, but we do not represent or act on behalf of any government
                body unless explicitly authorized.
              </p>
            </div>
          </div>
        </article>

        {/* 4. Third-Party Platform Disclaimer */}
        <article id="tc-third-party" className="rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] scroll-mt-32">
          <SectionBar
            label="Mandatory Third-Party Platform Clause"
            title="Third-Party Platform Disclaimer"
            icon={Layers}
            accent="border-[#0B0C0E]"
          />
          <div className="border-b border-[#D5CADB] bg-[#120A1E] text-white px-6 py-4 text-xs sm:text-sm">
            Our platform facilitates communication using third-party messaging platforms and does not
            control their policies or availability.
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#D5CADB]">
            <div className="p-6 sm:p-8 space-y-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#502870]">
                WhatsApp Business API
              </h3>
              <ul className="divide-y divide-[#EFE9F3] text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                <li className="py-2.5">
                  <strong className="text-[#0B0C0E]">Ownership:</strong> WhatsApp is owned and
                  operated by Meta Platforms, Inc. We are an authorized user of WhatsApp Business
                  APIs.
                </li>
                <li className="py-2.5">
                  <strong className="text-[#0B0C0E]">Governing Policies:</strong> All WhatsApp
                  communications are subject to WhatsApp&apos;s Terms of Service, Business Policy,
                  and Commerce Policy.
                </li>
                <li className="py-2.5">
                  <strong className="text-[#0B0C0E]">No Affiliation:</strong> We are not affiliated
                  with, endorsed by, or representing Meta Platforms, Inc. or WhatsApp.
                </li>
                <li className="py-2.5">
                  <strong className="text-[#0B0C0E]">Service Availability:</strong> WhatsApp service
                  availability, features, and policies are controlled by Meta. We are not
                  responsible for changes, interruptions, or discontinuation of WhatsApp services.
                </li>
              </ul>
            </div>

            <div className="p-6 sm:p-8 space-y-4 bg-[#FAF8FB]/60">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0C0E]">
                Other Third-Party Services
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                We integrate with various third-party services (SMS gateways, email providers, cloud
                platforms). We are not responsible for:
              </p>
              <ul className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                {[
                  'Third-party service outages, policy changes, or discontinuation',
                  'Data handling practices of third-party platforms (governed by their privacy policies)',
                  'Pricing changes or service modifications by third-party providers',
                  'Compliance violations by third-party platforms',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0B0C0E] shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* 5. User Obligations and Acceptable Use */}
        <article id="tc-obligations" className="rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] scroll-mt-32">
          <SectionBar
            label="Acceptable Use"
            title="User Obligations and Acceptable Use"
            icon={UserCheck}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#D5CADB]">
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-6">
              <div className="space-y-3">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#502870]">
                  Account Responsibilities
                </h3>
                <ul className="space-y-2 text-xs sm:text-[13px] text-[#3F434D]">
                  {[
                    'Maintaining the confidentiality of account credentials',
                    'All activities conducted under their account',
                    'Ensuring authorized use of services',
                    'Promptly notifying us of any unauthorized access',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#065F46] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#D5CADB] pt-6 space-y-3">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#065F46]">
                  WhatsApp-Specific Obligations
                </h3>
                <ul className="space-y-2 text-xs sm:text-[13px] text-[#3F434D]">
                  {[
                    'Obtain explicit opt-in consent before sending WhatsApp messages',
                    'Provide clear opt-out mechanisms (e.g., "Reply STOP to unsubscribe")',
                    'Use WhatsApp only for transactional, service-related, or opt-in based communication',
                    'Not send promotional or marketing messages unless explicitly permitted by WhatsApp policies',
                    'Comply with all WhatsApp Business Policy requirements',
                    'Respect user privacy and data protection regulations',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#065F46] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#FDF2F3]/50">
              <div className="border-b border-[#D5CADB] border-t-[3px] border-t-[#B81020] bg-[#FDF2F3] px-6 py-3 flex items-center gap-2">
                <Ban className="w-4 h-4 text-[#B81020]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B81020]">
                  Prohibited Activities — Users Must NOT
                </span>
              </div>
              <ul className="divide-y divide-[#EBD5D7] text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                {PROHIBITED_ACTIVITIES.map((act) => (
                  <li key={act} className="px-6 py-3.5 flex items-start gap-2.5">
                    <X className="w-4 h-4 text-[#B81020] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* 6 & 7: Intellectual Property + Payment & Billing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article id="tc-ip" className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] flex flex-col scroll-mt-32">
            <SectionBar label="Ownership" title="Intellectual Property Rights" icon={Copyright} />
            <div className="p-6 sm:p-8 space-y-5 flex-1">
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                All content, software, code, designs, logos, trademarks, and materials on our
                platform are the intellectual property of PugArch Technology Pvt Ltd or our
                licensors, protected by copyright, trademark, and other intellectual property laws.
              </p>
              <div className="rounded-xl border border-[#D5CADB] bg-[#FAF8FB] p-5 space-y-2.5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#502870]">
                  License Grant
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                  We grant you a limited, non-exclusive, non-transferable, revocable license to use
                  our services for their intended purpose. This license does not include rights to:
                </p>
                <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#3F434D]">
                  {[
                    'Reproduce, distribute, or create derivative works',
                    'Sell, rent, lease, or sublicense our services',
                    'Remove or modify proprietary notices',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 rounded-full bg-[#B81020] shrink-0" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-[#D5CADB] pt-4 space-y-1.5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0C0E]">
                  User Content
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                  You retain ownership of content you submit through our platform. By submitting
                  content, you grant us a license to use, store, and process it solely for service
                  delivery purposes.
                </p>
              </div>
            </div>
          </article>

          <article id="tc-billing" className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] flex flex-col scroll-mt-32">
            <SectionBar label="Subscriptions" title="Payment and Billing" icon={CreditCard} />
            <div className="divide-y divide-[#D5CADB] flex-1">
              {BILLING_TERMS.map((b) => (
                <div key={b.label} className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <span className="sm:col-span-4 text-sm font-bold text-[#0B0C0E]">{b.label}</span>
                  <span className="sm:col-span-8 text-xs sm:text-[13px] leading-relaxed text-[#4A4E5A]">
                    {b.desc}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-[#D5CADB] bg-[#FAF8FB] px-6 py-3.5 text-xs text-[#525663]">
              Applies when subscribing to paid PugArch Technology services.
            </div>
          </article>
        </div>

        {/* 8. Service Availability and Modifications */}
        <article id="tc-availability" className="rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] scroll-mt-32">
          <SectionBar
            label="Operations"
            title="Service Availability and Modifications"
            icon={Server}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#D5CADB]">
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
              <div key={col.title} className="bg-white p-6 space-y-2">
                <h3 className="text-sm font-bold text-[#0B0C0E]">{col.title}</h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#4A4E5A]">{col.desc}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 9 & 10: Limitation of Liability + Indemnification */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article id="tc-liability" className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#0B0C0E] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] flex flex-col scroll-mt-32">
            <SectionBar
              label="To the Maximum Extent Permitted by Law"
              title="Limitation of Liability"
              icon={ShieldAlert}
              accent="border-[#B81020]"
            />
            <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col">
              <ul className="divide-y divide-[#EFE9F3] text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                {LIABILITY_POINTS.map((pt) => (
                  <li key={pt} className="py-2.5 flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B81020] shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto rounded-r-xl border-l-[3px] border-[#0B0C0E] bg-[#FAF8FB] px-4 py-3 text-xs leading-relaxed text-[#3F434D]">
                Some jurisdictions do not allow limitation of liability for certain damages. In such
                cases, our liability shall be limited to the maximum extent permitted by law.
              </p>
            </div>
          </article>

          <article id="tc-indemnity" className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] flex flex-col scroll-mt-32">
            <SectionBar label="Hold Harmless" title="Indemnification" icon={Shield} />
            <div className="p-6 sm:p-8 space-y-4 flex-1">
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                You agree to indemnify, defend, and hold harmless PugArch Technology, its officers,
                directors, employees, and agents from any claims, damages, losses, liabilities, and
                expenses (including legal fees) arising from:
              </p>
              <ul className="divide-y divide-[#EFE9F3] text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                {INDEMNITY_POINTS.map((pt) => (
                  <li key={pt} className="py-2.5 flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#502870] shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        {/* 11 & 12: Data Protection/Privacy + Termination */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article id="tc-privacy" className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] flex flex-col scroll-mt-32">
            <SectionBar label="Data Practices" title="Data Protection and Privacy" icon={Lock} />
            <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col">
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
                  className="inline-flex items-center gap-2 rounded-lg border border-[#502870] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#502870] hover:bg-[#502870] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Read Privacy Policy</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          <article id="tc-termination" className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] flex flex-col scroll-mt-32">
            <SectionBar
              label="Account Closure"
              title="Termination"
              icon={PowerOff}
              accent="border-[#B81020]"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#D5CADB] flex-1">
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#502870] mb-1.5">
                    By User
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                    You may terminate your account at any time by contacting us at{' '}
                    <a href="mailto:info@pugarch.in" className="font-semibold text-[#B81020] underline">
                      info@pugarch.in
                    </a>
                    . Paid subscriptions may be subject to refund policies specified in your service
                    agreement.
                  </p>
                </div>
                <div className="border-t border-[#EFE9F3] pt-4">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0C0E] mb-1.5">
                    Effect of Termination
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                    Upon termination, your right to use services ceases immediately. We may delete
                    your data after a reasonable retention period, subject to legal requirements.
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-3 bg-[#FAF8FB]/60">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B81020]">
                  By Company
                </h3>
                <p className="text-xs sm:text-[13px] text-[#3F434D]">
                  We reserve the right to suspend or terminate access immediately, without notice,
                  for:
                </p>
                <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#3F434D]">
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
        <article id="tc-law" className="rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] scroll-mt-32">
          <SectionBar
            label="Dispute Framework"
            title="Governing Law and Dispute Resolution"
            icon={Gavel}
            accent="border-[#0B0C0E]"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#D5CADB]">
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
              <div key={item.title} className="bg-white p-6 space-y-2">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#502870]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">{item.desc}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 14 & 15: Miscellaneous + Changes to Terms */}
        <article id="tc-misc" className="rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] scroll-mt-32">
          <SectionBar label="General Clauses" title="Miscellaneous Provisions" icon={FileText} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#D5CADB]">
            {MISC_PROVISIONS.map((m) => (
              <div key={m.title} className="bg-white p-5 sm:p-6 space-y-2">
                <h3 className="text-sm font-bold text-[#0B0C0E]">{m.title}</h3>
                <p className="text-xs leading-relaxed text-[#4A4E5A]">{m.desc}</p>
              </div>
            ))}
          </div>
        </article>

        <article id="tc-changes" className="rounded-2xl overflow-hidden border border-[#D5CADB] bg-white shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)] scroll-mt-32">
          <SectionBar label="Revisions" title="Changes to Terms" icon={RefreshCw} />
          <div className="p-6 sm:p-8 space-y-5">
            <p className="max-w-[78ch] text-sm leading-relaxed text-[#3F434D]">
              We reserve the right to modify these Terms at any time. Changes will be effective upon
              posting to our website with an updated &ldquo;Last Modified&rdquo; date. Significant
              changes will be communicated via:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px rounded-xl overflow-hidden bg-[#D5CADB] border border-[#D5CADB]">
              {[
                'Email notification to registered users',
                'Prominent notice on our website',
                'In-app notifications (where applicable)',
              ].map((channel) => (
                <div
                  key={channel}
                  className="bg-[#FAF8FB] px-5 py-4 text-sm font-semibold text-[#0B0C0E] flex items-center gap-2.5"
                >
                  <Check className="w-4 h-4 text-[#502870] shrink-0" aria-hidden="true" />
                  <span>{channel}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#525663]">
              Continued use of services after changes constitutes acceptance of the modified Terms.
              If you do not agree with changes, you must discontinue use of services.
            </p>
          </div>
        </article>

        {/* 16. Contact Information (Single Authoritative Block) */}
        <article id="tc-contact" className="rounded-2xl overflow-hidden border border-[#0B0C0E] bg-[#120A1E] text-white shadow-[0_14px_38px_-18px_rgba(18,10,30,0.45)] scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-7 sm:p-10 space-y-3 border-b lg:border-b-0 lg:border-r border-white/15">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E0506A]">
                Legal Desk
              </div>
              <h2
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                className="text-3xl font-semibold tracking-[-0.02em]"
              >
                Contact Information
              </h2>
              <p className="max-w-[52ch] text-sm leading-relaxed text-[#E9DCEB]/90">
                For questions, concerns, or clarifications regarding these Terms, please contact us:
              </p>
            </div>
            <div className="lg:col-span-6 bg-white text-[#0B0C0E] p-7 sm:p-10 space-y-4">
              <div className="text-lg font-bold text-[#0B0C0E]">PugArch Technology Pvt Ltd</div>
              <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3F434D]">
                <MapPin className="w-4 h-4 text-[#B81020] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  L-18 LIG Mahada Colony, Laxman Nagar, Manewada
                  <br />
                  Nagpur, Maharashtra - 440027, India
                </span>
              </div>
              <div className="pt-3 border-t border-[#D5CADB] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <a
                  href="mailto:info@pugarch.in"
                  className="inline-flex items-center gap-2 font-semibold text-[#B81020] hover:underline"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>info@pugarch.in</span>
                </a>
                <a
                  href="tel:+918180006916"
                  className="inline-flex items-center gap-2 font-mono font-semibold text-[#0B0C0E] hover:text-[#B81020] tabular-nums"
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
          </div>
        </article>

        {/* Acknowledgment */}
        <article className="rounded-2xl overflow-hidden border-2 border-[#0B0C0E] bg-[#FAF8FB] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4 shadow-[0_8px_28px_-16px_rgba(80,40,112,0.14)]">
          <FileCheck2 className="w-6 h-6 text-[#065F46] shrink-0" aria-hidden="true" />
          <div className="space-y-1">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#065F46]">
              Acknowledgment
            </div>
            <p className="text-xs sm:text-sm font-bold tracking-[0.02em] text-[#0B0C0E] leading-relaxed">
              BY USING OUR SERVICES, YOU ACKNOWLEDGE THAT YOU HAVE READ, UNDERSTOOD, AND AGREE TO BE
              BOUND BY THESE TERMS AND CONDITIONS.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
