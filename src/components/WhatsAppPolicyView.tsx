'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  ArrowUpRight,
  Ban,
  Bell,
  Building2,
  Check,
  CheckSquare,
  ClipboardList,
  Database,
  ExternalLink,
  FileCheck2,
  Globe,
  Landmark,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Megaphone,
  MessageSquare,
  Phone,
  RefreshCw,
  Scale,
  Shield,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';

const NAV_TABS = [
  { id: 'wa-operator', label: 'Operator' },
  { id: 'wa-government', label: 'Gov. Notice' },
  { id: 'wa-purpose', label: 'Purpose' },
  { id: 'wa-opt-in', label: 'Opt-In' },
  { id: 'wa-opt-out', label: 'Opt-Out' },
  { id: 'wa-categories', label: 'Categories' },
  { id: 'wa-data', label: 'Data Handling' },
  { id: 'wa-commerce', label: 'Commerce' },
  { id: 'wa-disclaimer', label: 'Disclaimer' },
  { id: 'wa-rights', label: 'Rights' },
  { id: 'wa-updates', label: 'Updates' },
  { id: 'wa-contact', label: 'Contact' },
  { id: 'wa-summary', label: 'Summary' },
] as const;

const PERMITTED_USES = [
  {
    title: 'Transactional Notifications',
    points: ['Order confirmations', 'Payment receipts', 'Booking confirmations', 'Delivery updates'],
  },
  {
    title: 'Service Updates',
    points: ['Account status changes', 'Application progress', 'Appointment reminders', 'Service alerts'],
  },
  {
    title: 'Customer Support',
    points: ['Query responses', 'Technical assistance', 'Issue resolution', 'Help desk support'],
  },
  {
    title: 'Opt-In Communications',
    points: ['Subscribed updates', 'Requested information', 'Consent-based alerts', 'User-initiated messages'],
  },
] as const;

const PROHIBITED_USES = [
  {
    title: 'Promotional or Marketing Messages',
    desc: 'No unsolicited advertisements, sales promotions, or marketing campaigns.',
  },
  {
    title: 'Spam or Unsolicited Messages',
    desc: 'No bulk messaging without explicit user consent.',
  },
  {
    title: 'Third-Party Marketing',
    desc: 'No sharing of contact information with third parties for marketing.',
  },
  {
    title: 'Prohibited Content',
    desc: 'No illegal, harmful, or policy-violating content.',
  },
] as const;

const OPT_IN_METHODS = [
  { title: 'Website Forms', desc: 'Checking a consent checkbox during registration or service signup' },
  { title: 'Mobile App', desc: 'Enabling WhatsApp notifications in app settings' },
  { title: 'SMS Confirmation', desc: 'Replying "YES" to an SMS opt-in request' },
  { title: 'In-Person Consent', desc: 'Providing written or verbal consent (documented)' },
  { title: 'Service Enrollment', desc: 'Agreeing to WhatsApp communication as part of service terms' },
] as const;

const CONSENT_REQUIREMENTS = [
  { title: 'Explicit', desc: 'Clear, affirmative action required (no pre-checked boxes)' },
  { title: 'Informed', desc: "Users are informed about what they're consenting to" },
  { title: 'Documented', desc: 'Consent records are maintained with timestamps' },
  { title: 'Specific', desc: 'Consent is specific to WhatsApp communication' },
  { title: 'Revocable', desc: 'Users can withdraw consent at any time' },
] as const;

const MESSAGE_CATEGORIES = [
  {
    title: 'Transactional Notifications',
    icon: ClipboardList,
    items: ['Order/booking confirmations', 'Payment receipts', 'Delivery status updates', 'Transaction alerts'],
  },
  {
    title: 'Service Notifications',
    icon: Bell,
    items: ['Account status changes', 'Application updates', 'Appointment reminders', 'Service alerts'],
  },
  {
    title: 'Support Responses',
    icon: MessageSquare,
    items: ['Answers to your queries', 'Technical support', 'Issue resolution updates', 'Help desk responses'],
  },
  {
    title: 'Acknowledgments',
    icon: Megaphone,
    items: ['Request confirmations', 'Submission receipts', 'Feedback acknowledgments', 'Opt-in/opt-out confirmations'],
  },
] as const;

const COMMERCE_RULES = [
  { title: 'No Prohibited Content', desc: 'We do not send messages containing illegal, harmful, or policy-violating content.' },
  { title: 'No Spam', desc: 'All messages are opt-in based and relevant to the user.' },
  { title: 'Accurate Information', desc: 'All information shared is truthful and not misleading.' },
  { title: 'Respect User Privacy', desc: 'User data is handled in accordance with privacy regulations.' },
  { title: 'Quality Messaging', desc: 'Messages are well-formatted, clear, and provide value to recipients.' },
  { title: 'Timely Responses', desc: 'Customer inquiries are responded to promptly.' },
] as const;

const USER_RIGHTS = [
  { title: 'Opt Out', desc: 'Stop receiving WhatsApp messages at any time (reply STOP).' },
  { title: 'Access Data', desc: 'Request a copy of WhatsApp data we hold about you.' },
  { title: 'Delete Data', desc: 'Request deletion of your WhatsApp conversation history.' },
  { title: 'Correct Information', desc: 'Update your phone number or profile information.' },
  { title: 'File Complaints', desc: 'Report policy violations or inappropriate messages.' },
] as const;

const SUMMARY_POINTS = [
  'WhatsApp service operated by PugArch Technology Pvt Ltd (private technology provider)',
  'We are NOT a government authority',
  'Platform may be used by government departments for citizen communication',
  'Messages sent only after explicit opt-in',
  'No promotional or unsolicited messages',
  'Easy opt-out: Reply STOP anytime',
  'WhatsApp data not sold or shared for marketing',
  'Full compliance with WhatsApp Business and Commerce Policies',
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

export function WhatsAppPolicyView() {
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
    const scroller = btn.closest('[data-wa-tab-scroller]');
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
            aria-label="WhatsApp usage policy sections"
            data-wa-tab-scroller
            className="overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex flex-nowrap items-center justify-start lg:justify-center gap-1.5 w-max min-w-full">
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
                        layoutId="whatsapp-toc-pill"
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
        {/* Service Operator Identity */}
        <article
          id="wa-operator"
          className="rounded-3xl bg-white/95 border border-[#E9DCEB] p-6 sm:p-8 lg:p-10 shadow-[0_16px_44px_-22px_rgba(80,40,112,0.16)] scroll-mt-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-[0.06em] text-[#502870]">
                  Service Operator Identity
                </span>
                <span className="inline-flex items-center rounded-full border border-[#B81020]/15 bg-[#FDF2F3] px-3.5 py-1 text-xs font-medium text-[#B81020] tabular-nums">
                  Last Updated: February 5, 2026
                </span>
              </div>
              <h2
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif', textWrap: 'balance' }}
                className="text-3xl sm:text-4xl font-light tracking-[-0.02em] leading-[1.15] text-[#1b0e28]"
              >
                WhatsApp Usage{' '}
                <span className="bg-gradient-to-r from-[#502870] to-[#B81020] bg-clip-text text-transparent font-normal">
                  Policy
                </span>
              </h2>
              <div className="w-16 h-[2.5px] rounded-full bg-gradient-to-r from-[#502870] to-[#B81020]" />
              <p className="max-w-[65ch] text-sm sm:text-[15px] leading-relaxed text-[#3F434D]">
                Transparent information about how we use WhatsApp Business API to communicate with
                you. This WhatsApp service is operated by{' '}
                <strong className="font-semibold text-[#111315]">
                  PugArch Technology Pvt Ltd
                </strong>
                , a private technology service provider.
              </p>
              <button
                type="button"
                onClick={() => jumpTo('wa-contact')}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_22px_-10px_rgba(80,40,112,0.5)] hover:brightness-105 transition cursor-pointer"
              >
                <span>Registered Office &amp; Contacts</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#1f0d30] via-[#462066] to-[#7d183b] p-6 sm:p-7 text-white shadow-[0_18px_40px_-18px_rgba(80,40,112,0.4)] space-y-5">
              <div className="flex items-center justify-between border-b border-white/20 pb-3.5">
                <span className="text-xs font-semibold tracking-[0.06em] text-[#F3EAF5]">
                  WhatsApp Service Operated By
                </span>
                <Building2 className="w-4 h-4 text-[#F5A3B5]" aria-hidden="true" />
              </div>
              <dl className="divide-y divide-white/15 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E9DCEB]/85 text-xs">Entity</dt>
                  <dd className="font-semibold text-right text-xs sm:text-sm">
                    PugArch Technology Pvt Ltd
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E9DCEB]/85 text-xs">Type</dt>
                  <dd className="font-medium text-right text-xs sm:text-sm">
                    Private Limited Company (Technology Service Provider)
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E9DCEB]/85 text-xs">API Status</dt>
                  <dd className="font-medium text-right text-xs sm:text-sm text-emerald-200">
                    Authorized WhatsApp Business API
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E9DCEB]/85 text-xs">Consent Mode</dt>
                  <dd className="font-semibold text-right text-xs sm:text-sm">
                    Explicit Opt-In Only
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </article>

        {/* Government Relationship Clarification */}
        <article id="wa-government" className={`${CARD} space-y-6`}>
          <SectionHeader
            eyebrow="Important Notice"
            title="Government Relationship Clarification"
            icon={Landmark}
            accent="text-[#B81020]"
          />
          <div className="rounded-2xl border border-[#B81020]/15 bg-[#FDF2F3] p-5 flex items-start gap-3.5">
            <AlertTriangle className="w-5 h-5 text-[#B81020] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-sm sm:text-base font-bold text-[#111315]">
                PugArch Technology Pvt Ltd is NOT a government authority and does not issue official
                government decisions.
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#3F434D] max-w-[78ch]">
                We are a private technology service provider that develops and operates digital
                communication platforms. Our services may be utilized by various organizations,
                including government departments and public authorities, for stakeholder
                communication purposes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className={`${SOFT_BOX} space-y-3`}>
              <h3 className="font-display text-base font-bold text-[#111315]">What This Means</h3>
              <ul className="space-y-2 text-xs sm:text-[13.5px] text-[#3F434D]">
                {[
                  'We provide the technology platform and infrastructure',
                  'We do not represent or impersonate any government body',
                  'We do not issue licenses, certificates, or official government documents',
                  'We do not make governmental decisions or policy determinations',
                  'Our role is strictly limited to technology service provision',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B81020] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${SOFT_BOX} space-y-4`}>
              <h3 className="font-display text-base font-bold text-[#502870]">
                Platform Usage by Government Departments
              </h3>
              <p className="text-xs sm:text-[13.5px] text-[#3F434D] leading-relaxed">
                The platform may be used by government departments for citizen communication,
                including:
              </p>
              <ul className="flex flex-wrap gap-2">
                {[
                  'Service notifications and updates',
                  'Application status tracking',
                  'Appointment confirmations',
                  'Public information dissemination',
                  'Citizen grievance acknowledgments',
                ].map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-white border border-[#E9DCEB] px-3.5 py-1.5 text-xs font-medium text-[#111315]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="rounded-xl bg-white border border-[#E9DCEB] px-4 py-3 text-xs leading-relaxed text-[#3F434D]">
                <strong className="text-[#111315]">Clarification:</strong> When government
                departments use our platform, they are the message senders and decision-makers. We
                merely provide the communication infrastructure. All official government
                communications, decisions, and services remain the responsibility of the respective
                government department.
              </p>
            </div>
          </div>
        </article>

        {/* Purpose of WhatsApp Communication */}
        <article id="wa-purpose" className={`${CARD} space-y-6`}>
          <SectionHeader
            eyebrow="Communication Scope"
            title="Purpose of WhatsApp Communication"
            icon={MessageSquare}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F2FBF7] border border-emerald-200 px-3.5 py-1 text-xs font-semibold text-[#065F46]">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Permitted Use Cases</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PERMITTED_USES.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-2xl bg-[#F2FBF7]/75 border border-emerald-200/70 p-5 space-y-2.5"
                  >
                    <h3 className="font-display text-sm font-bold text-[#111315]">{group.title}</h3>
                    <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#28473c]">
                      {group.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#065F46] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FDF2F3] border border-[#B81020]/20 px-3.5 py-1 text-xs font-semibold text-[#B81020]">
                <Ban className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Prohibited Use Cases</span>
              </div>
              <div className="space-y-3">
                {PROHIBITED_USES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#FDF2F3]/75 border border-[#F2D6DA] p-4 flex items-start gap-3"
                  >
                    <X className="w-4 h-4 text-[#B81020] mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="space-y-0.5">
                      <h3 className="text-sm font-bold text-[#111315]">{item.title}</h3>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[#4A4E5A]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Opt-In Mechanism */}
        <article id="wa-opt-in" className={`${CARD} space-y-6`}>
          <SectionHeader
            eyebrow="Consent-Based Communication Only"
            title="Opt-In Mechanism"
            icon={Lock}
            accent="text-[#065F46]"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className={`${SOFT_BOX} space-y-3`}>
              <h3 className="font-display text-base font-bold text-[#111315]">How Opt-In Works</h3>
              <ul className="space-y-2.5 text-sm">
                {OPT_IN_METHODS.map((m) => (
                  <li key={m.title} className="rounded-xl bg-white border border-[#EFE5F4] p-3.5">
                    <span className="font-semibold text-[#111315]">{m.title}: </span>
                    <span className="text-xs sm:text-[13px] text-[#4A4E5A]">{m.desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${SOFT_BOX} space-y-3`}>
              <h3 className="font-display text-base font-bold text-[#065F46]">
                Consent Requirements
              </h3>
              <ul className="space-y-2.5 text-sm">
                {CONSENT_REQUIREMENTS.map((r) => (
                  <li key={r.title} className="rounded-xl bg-white border border-[#EFE5F4] p-3.5">
                    <span className="font-semibold text-[#065F46]">{r.title}: </span>
                    <span className="text-xs sm:text-[13px] text-[#3F434D]">{r.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-2xl bg-[#F2FBF7] border border-emerald-200/80 p-5 flex items-start gap-3">
            <CheckSquare className="w-4 h-4 text-[#065F46] shrink-0 mt-1" aria-hidden="true" />
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#065F46]">Example Opt-In Language</div>
              <p className="text-xs sm:text-sm italic leading-relaxed text-[#143026]">
                &ldquo;I agree to receive transactional notifications and service updates via
                WhatsApp from [Service Name] operated by PugArch Technology Pvt Ltd. I understand I
                can opt out at any time by replying STOP.&rdquo;
              </p>
            </div>
          </div>
        </article>

        {/* Opt-Out Mechanism */}
        <article id="wa-opt-out" className={`${CARD} space-y-6`}>
          <SectionHeader
            eyebrow="Easy Opt-Out Anytime"
            title="Opt-Out Mechanism"
            icon={LogOut}
            accent="text-[#B81020]"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            <div className={`${SOFT_BOX} space-y-3`}>
              <div className="text-xs font-semibold text-[#B81020]">Method 1 · Reply STOP</div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                Simply reply with the word <strong>STOP</strong> to any WhatsApp message you receive
                from us.
              </p>
              <div className="rounded-xl bg-[#20132f] text-white p-3.5 text-xs space-y-1">
                <div>
                  <span className="text-[#D8C7E8]">You:</span> STOP
                </div>
                <div>
                  <span className="text-emerald-300">System:</span> You have been unsubscribed from
                  WhatsApp notifications.
                </div>
              </div>
            </div>
            <div className={`${SOFT_BOX} space-y-2`}>
              <div className="text-xs font-semibold text-[#502870]">Method 2 · Account Settings</div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                Log in to your account and disable WhatsApp notifications in communication
                preferences.
              </p>
            </div>
            <div className={`${SOFT_BOX} space-y-2`}>
              <div className="text-xs font-semibold text-[#502870]">Method 3 · Email Request</div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                Send an email to{' '}
                <a href="mailto:info@pugarch.in" className="font-semibold text-[#B81020] underline">
                  info@pugarch.in
                </a>{' '}
                with your phone number and opt-out request.
              </p>
            </div>
            <div className={`${SOFT_BOX} space-y-2`}>
              <div className="text-xs font-semibold text-[#502870]">Method 4 · Contact Support</div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                Call{' '}
                <a
                  href="tel:+918180006916"
                  className="font-semibold text-[#111315] hover:text-[#B81020] tabular-nums"
                >
                  +91 8180006916
                </a>{' '}
                and request to be removed from WhatsApp communications.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { title: 'Immediate Effect', desc: 'Opt-out requests are processed within minutes' },
              { title: 'Confirmation', desc: 'You will receive a message acknowledging your opt-out' },
              { title: 'No Further Messages', desc: 'No further WhatsApp messages (except confirmation)' },
              { title: 'Re-Opt-In Available', desc: 'You can opt back in anytime via the same channels' },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-xl bg-white border border-[#E9DCEB] px-4 py-3.5 space-y-0.5"
              >
                <div className="text-xs font-bold text-[#111315]">{step.title}</div>
                <p className="text-xs text-[#4A4E5A] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-[13px] leading-relaxed text-amber-950">
              <strong>Important Note:</strong> Opting out of WhatsApp messages does not affect other
              communication channels (email, SMS) unless you separately opt out of those. Critical
              service-related messages (e.g., security alerts, account verification) may still be
              sent via other channels as required for service delivery.
            </p>
          </div>
        </article>

        {/* Message Categories */}
        <article id="wa-categories" className={`${CARD} space-y-5`}>
          <SectionHeader
            eyebrow="Message Taxonomy"
            title="Message Categories"
            icon={ClipboardList}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {MESSAGE_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div key={cat.title} className={`${SOFT_BOX} space-y-3`}>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#502870] to-[#E0506A] text-white shadow-[0_8px_16px_-6px_rgba(80,40,112,0.5)]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-sm font-bold text-[#111315]">{cat.title}</h3>
                  <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#3F434D]">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#502870] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-[#525663] border-t border-[#F1E8F5] pt-3">
            <strong className="text-[#111315]">Note:</strong> All messages are service-related and
            non-promotional. We do not send marketing, advertising, or sales messages via WhatsApp.
          </p>
        </article>

        {/* Data Handling Principles */}
        <article id="wa-data" className={`${CARD} space-y-6`}>
          <SectionHeader
            eyebrow="Your WhatsApp Data is Protected"
            title="Data Handling Principles"
            icon={Database}
            accent="text-[#065F46]"
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            <div className={`${SOFT_BOX} space-y-3`}>
              <h3 className="font-display text-base font-bold text-[#502870]">Data We Collect</h3>
              <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                <li><strong className="text-[#111315]">Phone Number:</strong> Your WhatsApp-registered phone number</li>
                <li><strong className="text-[#111315]">Message Content:</strong> Messages you send to us (for support purposes only)</li>
                <li><strong className="text-[#111315]">Delivery Status:</strong> Whether messages were delivered, read, or failed</li>
                <li><strong className="text-[#111315]">Timestamps:</strong> When messages were sent and received</li>
                <li><strong className="text-[#111315]">Profile Information:</strong> Name and profile picture (as provided by WhatsApp API)</li>
              </ul>
            </div>

            <div className={`${SOFT_BOX} space-y-3`}>
              <h3 className="font-display text-base font-bold text-[#502870]">
                How We Use WhatsApp Data
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#3F434D]">
                {[
                  'Sending service notifications and transactional messages',
                  'Responding to customer support inquiries',
                  'Maintaining message delivery logs for compliance',
                  'Improving service quality and user experience',
                  'Complying with legal and regulatory requirements',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <Check
                      className="w-3.5 h-3.5 text-[#502870] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#F2FBF7]/80 border border-emerald-200/70 p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-[#065F46]">
                Data Protection Commitments
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#28473c]">
                {[
                  { title: 'No Selling or Sharing', desc: 'Never sold, rented, or shared with third parties for marketing' },
                  { title: 'No Cross-Platform Marketing', desc: 'Not used for email or SMS marketing without separate consent' },
                  { title: 'Secure Storage', desc: 'Encrypted and stored on secure, compliant infrastructure' },
                  { title: 'Limited Retention', desc: 'Retained only as long as necessary for delivery and compliance' },
                ].map((c) => (
                  <li key={c.title}>
                    <strong className="block text-[#143026]">{c.title}</strong>
                    <span>{c.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* Commerce Policy Compliance */}
        <article id="wa-commerce" className={`${CARD} space-y-5`}>
          <SectionHeader
            eyebrow="Policy Compliance"
            title="WhatsApp Commerce Policy Compliance"
            icon={ShieldCheck}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
            {COMMERCE_RULES.map((rule) => (
              <div key={rule.title} className={`${SOFT_BOX} space-y-1.5`}>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#065F46] shrink-0" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-[#111315]">{rule.title}</h3>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#4A4E5A]">
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </article>

        {/* Disclaimer + User Rights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <article id="wa-disclaimer" className={`${CARD} flex flex-col space-y-5`}>
            <SectionHeader
              eyebrow="Platform Notice"
              title="WhatsApp Platform Disclaimer"
              icon={Scale}
            />
            <p className="text-sm font-semibold text-[#111315]">
              WhatsApp is a messaging platform owned and operated by Meta Platforms, Inc.
            </p>
            <ul className="space-y-2 text-xs sm:text-[13.5px] text-[#3F434D]">
              {[
                'We are an authorized user of WhatsApp Business APIs',
                'We are not affiliated with, endorsed by, or representing Meta Platforms, Inc.',
                'WhatsApp service availability and features are controlled by Meta',
                "All WhatsApp communications are subject to WhatsApp's Terms of Service and Privacy Policy",
                'We are not responsible for WhatsApp platform changes, outages, or policy modifications',
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 rounded-xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] px-4 py-2.5"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#502870] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-2">
              <a
                href="https://www.whatsapp.com/legal"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#502870]/40 bg-[#F8F4FA] px-4 py-2 text-xs font-semibold text-[#502870] hover:bg-[#502870] hover:text-white transition-colors"
              >
                <span>WhatsApp Legal Information</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article id="wa-rights" className={`${CARD} flex flex-col space-y-5`}>
            <SectionHeader eyebrow="User Controls" title="Your Rights" icon={UserCheck} />
            <div className="space-y-2.5 flex-1">
              {USER_RIGHTS.map((r) => (
                <div
                  key={r.title}
                  className="rounded-xl bg-gradient-to-br from-[#FAF7FC] to-[#F3EBF7] border border-[#E9DCEB] px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3"
                >
                  <span className="sm:col-span-4 text-sm font-semibold text-[#502870]">
                    {r.title}
                  </span>
                  <span className="sm:col-span-8 text-xs sm:text-[13px] leading-relaxed text-[#4A4E5A]">
                    {r.desc}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-[13px] text-[#3F434D] border-t border-[#F1E8F5] pt-3">
              To exercise your rights, contact us via{' '}
              <button
                type="button"
                onClick={() => jumpTo('wa-contact')}
                className="font-semibold text-[#B81020] underline cursor-pointer"
              >
                the contact desk below
              </button>
              .
            </p>
          </article>
        </div>

        {/* Policy Updates */}
        <article id="wa-updates" className={`${CARD} space-y-5`}>
          <SectionHeader eyebrow="Revisions" title="Policy Updates" icon={RefreshCw} />
          <p className="max-w-[75ch] text-sm leading-relaxed text-[#3F434D]">
            We may update this WhatsApp Usage Policy to reflect changes in our practices, WhatsApp
            policies, or legal requirements. Significant changes will be communicated via:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              'WhatsApp notification to opted-in users',
              'Email notification',
              'Website announcement',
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
            Continued use of WhatsApp services after changes constitutes acceptance of the updated
            policy.
          </p>
        </article>

        {/* Contact Us */}
        <article
          id="wa-contact"
          className="rounded-3xl bg-gradient-to-br from-[#1f0d30] via-[#462066] to-[#7d183b] p-7 sm:p-10 text-white shadow-[0_24px_56px_-22px_rgba(80,40,112,0.45)] grid grid-cols-1 md:grid-cols-12 gap-7 items-center scroll-mt-32"
        >
          <div className="md:col-span-6 space-y-3">
            <span className="text-xs font-semibold tracking-[0.06em] text-[#F3EAF5]">
              Compliance Desk
            </span>
            <h2
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-3xl sm:text-4xl font-light tracking-[-0.02em]"
            >
              Contact Us
            </h2>
            <p className="max-w-[52ch] text-sm sm:text-[15px] leading-relaxed text-white/90">
              For questions, concerns, or requests regarding WhatsApp communications, reach our
              registered office directly.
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

        {/* Summary Checklist */}
        <article id="wa-summary" className={`${CARD} space-y-5`}>
          <SectionHeader
            eyebrow="Compliance Verification"
            title="Summary"
            icon={FileCheck2}
            accent="text-[#065F46]"
          />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SUMMARY_POINTS.map((point) => (
              <li
                key={point}
                className="rounded-2xl bg-[#F2FBF7]/80 border border-emerald-200/70 p-4 flex items-start gap-2.5 text-xs sm:text-[13px] font-medium leading-relaxed text-[#143026]"
              >
                <Check className="w-4 h-4 text-[#065F46] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}
