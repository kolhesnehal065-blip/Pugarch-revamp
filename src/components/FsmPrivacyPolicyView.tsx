'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Cookie,
  Database,
  ExternalLink,
  FileText,
  KeyRound,
  Mail,
  MapPin,
  RefreshCw,
  Server,
  Shield,
  Terminal,
  Users,
} from 'lucide-react';
import { PugArchLogo } from './PugArchLogo';

const NAV_TABS = [
  { id: 'fsm-overview', label: 'Overview' },
  { id: 'fsm-collection', label: 'Data Collected' },
  { id: 'fsm-logs', label: 'Log Data' },
  { id: 'fsm-cookies', label: 'Cookies' },
  { id: 'fsm-providers', label: 'Service Providers' },
  { id: 'fsm-security', label: 'Security' },
  { id: 'fsm-links', label: 'External Links' },
  { id: 'fsm-children', label: 'Children' },
  { id: 'fsm-changes', label: 'Changes' },
  { id: 'fsm-contact', label: 'Contact' },
] as const;

const COLLECTED_FIELDS = [
  'Name',
  'Address',
  'Email Id',
  'Contact No',
  'GPS Location',
  'Image For Facial Recognition',
] as const;

const PROVIDER_REASONS = [
  'To facilitate our Service',
  'To provide the Service on our behalf',
  'To perform Service-related services',
  'To assist us in analyzing how our Service is used',
] as const;

const CARD =
  'rounded-3xl bg-white/95 border border-[#E9DCEB] p-6 sm:p-8 shadow-[0_14px_40px_-20px_rgba(80,40,112,0.13)] transition-all duration-200 hover:border-[#D4B8E4] hover:shadow-[0_22px_50px_-22px_rgba(80,40,112,0.2)] scroll-mt-32';

const SOFT_BOX = 'rounded-2xl bg-[#F8F4FA] border border-[#F0E6F5] p-5';

function SectionHeader({
  eyebrow,
  title,
  icon: Icon,
}: {
  eyebrow: string;
  title: string;
  icon: typeof Shield;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#F1E8F5] pb-5">
      <div className="space-y-1">
        <p className="text-xs font-semibold tracking-[0.06em] text-[#502870]">{eyebrow}</p>
        <h2
          style={{ textWrap: 'balance' }}
          className="font-display text-2xl sm:text-[1.6rem] font-bold tracking-[-0.02em] leading-tight text-[#111315]"
        >
          {title}
        </h2>
      </div>
      <span
        aria-hidden="true"
        className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F8F4FA] border border-[#EFE5F4] text-[#502870]"
      >
        <Icon className="w-5 h-5" />
      </span>
    </div>
  );
}

export function FsmPrivacyPolicyView() {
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
    const scroller = btn.closest('[data-fsm-tab-scroller]');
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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#FFFFFF] via-[#F7F3F5] to-[#E9DFFF] text-[#111315]">
      {/* Standalone Top Header */}
      <header className="sticky top-0 z-40 glass-nav">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="PugArch Technology Home"
            className="inline-flex items-center hover:scale-[1.02] transition-transform"
          >
            <PugArchLogo variant="header" />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#E9DCEB] bg-white px-4 py-2 text-xs font-semibold text-[#502870] hover:border-[#B81020]/40 hover:text-[#B81020] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Banner matching PoliciesPage */}
        <section
          aria-label="PugArch FSM Privacy Policy Hero"
          className="relative w-full min-h-[260px] sm:min-h-[320px] flex items-center justify-center overflow-hidden bg-[#1b0e28]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 opacity-45"
            style={{ backgroundImage: "url('/assets/projects/fsm-live.jpg')" }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#1f0d30]/92 via-[#502870]/78 to-[#B81020]/58"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(224,80,106,0.22)_0%,transparent_65%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 text-center px-6 py-12 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E9DCEB]">
              Product Policy · Mobile App
            </p>
            <h1
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif', textWrap: 'balance' }}
              className="text-4xl sm:text-5xl md:text-6xl font-light tracking-[-0.02em] leading-tight"
            >
              <span className="text-white">PugArch FSM </span>
              <span className="text-[#E0506A]">Privacy Policy</span>
            </h1>
          </div>
        </section>

        {/* Sticky Single-Row Pill Tabs */}
        <div className="sticky top-[64px] sm:top-[72px] z-20 bg-white/90 backdrop-blur-xl border-b border-[#E9DCEB] shadow-[0_10px_30px_-22px_rgba(80,40,112,0.22)]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="PugArch FSM privacy policy sections"
              data-fsm-tab-scroller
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
                      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B81020]/50 ${
                        isActive
                          ? 'bg-gradient-to-r from-[#502870] to-[#B81020] text-white shadow-[0_8px_18px_-8px_rgba(80,40,112,0.5)]'
                          : 'text-[#3F434D] bg-[#F8F4FA]/90 border border-[#E9DCEB]/80 hover:border-[#C9A8DF] hover:text-[#111315] hover:bg-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>
          <div className="h-[2px] w-full bg-[#F1E8F5]" aria-hidden="true">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#502870] via-[#B81020] to-[#E0506A] transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${(progressPct / 100).toFixed(3)})` }}
            />
          </div>
        </div>

        {/* Main Card Grid */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 pb-20 sm:pb-24 space-y-6 sm:space-y-8">
          {/* Overview */}
          <article
            id="fsm-overview"
            className="rounded-3xl bg-white/95 border border-[#E9DCEB] p-6 sm:p-8 lg:p-10 shadow-[0_16px_44px_-22px_rgba(80,40,112,0.16)] scroll-mt-32"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold tracking-[0.06em] text-[#502870]">
                    Application Privacy Policy
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B81020]/15 bg-[#FDF2F3] px-3.5 py-1 text-xs font-medium text-[#B81020] tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    Effective date: January 1, 2024
                  </span>
                </div>
                <h2
                  style={{ fontFamily: 'var(--font-jakarta), Georgia, serif', textWrap: 'balance' }}
                  className="text-3xl sm:text-4xl font-light tracking-[-0.02em] leading-[1.15] text-[#1b0e28]"
                >
                  PugArch FSM{' '}
                  <span className="bg-gradient-to-r from-[#502870] to-[#B81020] bg-clip-text text-transparent font-normal">
                    App Policy
                  </span>
                </h2>
                <div className="w-16 h-[2.5px] rounded-full bg-gradient-to-r from-[#502870] to-[#B81020]" />
                <div className="space-y-3 max-w-[68ch] text-sm sm:text-[15px] leading-relaxed text-[#3F434D]">
                  <p>
                    <strong className="font-semibold text-[#111315]">PugArch</strong> built the{' '}
                    <strong className="font-semibold text-[#111315]">PugArch FSM</strong> app. This
                    SERVICE is provided by PugArch at no cost and is intended for use as is.
                  </p>
                  <p>
                    This page is used to inform visitors regarding our policies with the collection,
                    use, and disclosure of Personal Information if anyone decided to use our
                    Service.
                  </p>
                  <p>
                    If you choose to use our Service, then you agree to the collection and use of
                    information in relation to this policy. The Personal Information that we collect
                    is used for providing and improving the Service. We will not use or share your
                    information with anyone except as described in this Privacy Policy.
                  </p>
                  <p>
                    The terms used in this Privacy Policy have the same meanings as in our{' '}
                    <Link href="/#terms" className="font-semibold text-[#502870] underline hover:text-[#B81020]">
                      Terms and Conditions
                    </Link>
                    , which is accessible at PugArch FSM unless otherwise defined in this Privacy
                    Policy.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#4a2668] via-[#6e3a94] to-[#b82848] p-6 sm:p-7 text-white shadow-[0_18px_40px_-18px_rgba(80,40,112,0.4)] space-y-4">
                <div className="flex items-center justify-between border-b border-white/20 pb-3.5">
                  <span className="text-xs font-semibold tracking-[0.06em] text-[#F3EAF5]">
                    App Summary
                  </span>
                  <Shield className="w-4 h-4 text-[#F5A3B5]" aria-hidden="true" />
                </div>
                <dl className="divide-y divide-white/15 text-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#E9DCEB]/85 text-xs">Application</dt>
                    <dd className="font-semibold text-right text-xs sm:text-sm">PugArch FSM</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#E9DCEB]/85 text-xs">Provider</dt>
                    <dd className="font-medium text-right text-xs sm:text-sm">
                      PugArch Technology Pvt Ltd
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#E9DCEB]/85 text-xs">Age Requirement</dt>
                    <dd className="font-semibold text-right text-xs sm:text-sm tabular-nums">
                      18 and older
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#E9DCEB]/85 text-xs">Service Cost</dt>
                    <dd className="font-medium text-right text-xs sm:text-sm">
                      No cost · As is
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>

          {/* Information Collection and Use */}
          <article id="fsm-collection" className={`${CARD} space-y-6`}>
            <SectionHeader
              eyebrow="Personal Data"
              title="Information Collection and Use"
              icon={Database}
            />
            <p className="max-w-[75ch] text-sm sm:text-[15px] leading-relaxed text-[#3F434D]">
              For a better experience, while using our Service, we may require you to provide us
              with certain personally identifiable information, including but not limited to:
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {COLLECTED_FIELDS.map((field) => (
                <li
                  key={field}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F8F4FA] border border-[#E9DCEB] px-4 py-2 text-xs sm:text-sm font-medium text-[#111315]"
                >
                  <MapPin
                    className={`w-3.5 h-3.5 ${field === 'GPS Location' ? 'text-[#B81020]' : 'text-[#502870]'}`}
                    aria-hidden="true"
                  />
                  <span>{field}</span>
                </li>
              ))}
            </ul>
            <div className={`${SOFT_BOX} space-y-2 text-xs sm:text-sm leading-relaxed text-[#3F434D]`}>
              <p>
                The information that we request will be retained by us and used as described in this
                privacy policy.
              </p>
              <p>
                The app does use third party services that may collect information used to identify
                you.
              </p>
            </div>
          </article>

          {/* Log Data + Cookies */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            <article id="fsm-logs" className={`${CARD} flex flex-col space-y-4`}>
              <SectionHeader eyebrow="Diagnostics" title="Log Data" icon={Terminal} />
              <p className="text-sm leading-relaxed text-[#3F434D]">
                We want to inform you that whenever you use our Service, in a case of an error in
                the app we collect data and information (through third party products) on your phone
                called Log Data.
              </p>
              <div className={`${SOFT_BOX} mt-auto text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]`}>
                This Log Data may include information such as your device Internet Protocol
                (&ldquo;IP&rdquo;) address, device name, operating system version, the configuration
                of the app when utilizing our Service, the time and date of your use of the Service,
                and other statistics.
              </div>
            </article>

            <article id="fsm-cookies" className={`${CARD} flex flex-col space-y-4`}>
              <SectionHeader eyebrow="Browser Storage" title="Cookies" icon={Cookie} />
              <p className="text-sm leading-relaxed text-[#3F434D]">
                Cookies are files with a small amount of data that are commonly used as anonymous
                unique identifiers. These are sent to your browser from the websites that you visit
                and are stored on your device&apos;s internal memory.
              </p>
              <div className={`${SOFT_BOX} mt-auto text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]`}>
                This Service does not use these &ldquo;cookies&rdquo; explicitly. However, the app
                may use third party code and libraries that use &ldquo;cookies&rdquo; to collect
                information and improve their services. You have the option to either accept or
                refuse these cookies and know when a cookie is being sent to your device. If you
                choose to refuse our cookies, you may not be able to use some portions of this
                Service.
              </div>
            </article>
          </div>

          {/* Service Providers + Security */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            <article id="fsm-providers" className={`${CARD} flex flex-col space-y-5`}>
              <SectionHeader eyebrow="Third Parties" title="Service Providers" icon={Server} />
              <p className="text-sm leading-relaxed text-[#3F434D]">
                We may employ third-party companies and individuals due to the following reasons:
              </p>
              <ul className="space-y-2 text-xs sm:text-[13.5px] text-[#3F434D]">
                {PROVIDER_REASONS.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-2.5 rounded-xl bg-[#F8F4FA] border border-[#F0E6F5] px-4 py-2.5"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#502870] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D] border-t border-[#F1E8F5] pt-4">
                We want to inform users of this Service that these third parties have access to your
                Personal Information. The reason is to perform the tasks assigned to them on our
                behalf. However, they are obligated not to disclose or use the information for any
                other purpose.
              </p>
            </article>

            <article id="fsm-security" className={`${CARD} flex flex-col space-y-4`}>
              <SectionHeader eyebrow="Protection" title="Security" icon={KeyRound} />
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3F434D]">
                We value your trust in providing us your Personal Information, thus we are striving
                to use commercially acceptable means of protecting it.
              </p>
              <div className={`${SOFT_BOX} mt-auto text-xs sm:text-sm leading-relaxed text-[#3F434D]`}>
                But remember that no method of transmission over the internet, or method of
                electronic storage is 100% secure and reliable, and we cannot guarantee its absolute
                security.
              </div>
            </article>
          </div>

          {/* External Links + Children's Privacy + Changes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            <article id="fsm-links" className={`${CARD} flex flex-col space-y-4 !p-6`}>
              <SectionHeader
                eyebrow="External Sites"
                title="Links to Other Sites"
                icon={ExternalLink}
              />
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                This Service may contain links to other sites. If you click on a third-party link,
                you will be directed to that site. Note that these external sites are not operated
                by us. Therefore, we strongly advise you to review the Privacy Policy of these
                websites. We have no control over and assume no responsibility for the content,
                privacy policies, or practices of any third-party sites or services.
              </p>
            </article>

            <article id="fsm-children" className={`${CARD} flex flex-col space-y-4 !p-6`}>
              <SectionHeader
                eyebrow="Age Policy"
                title="Children's Privacy"
                icon={Users}
              />
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                These Services do not address anyone under the age of <strong>18</strong>. We do
                not knowingly collect personally identifiable information from children under 18. In
                the case we discover that a child under 18 has provided us with personal
                information, we immediately delete this from our servers. If you are a parent or
                guardian and you are aware that your child has provided us with personal
                information, please contact us so that we will be able to do necessary actions.
              </p>
            </article>

            <article id="fsm-changes" className={`${CARD} flex flex-col space-y-4 !p-6`}>
              <SectionHeader
                eyebrow="Revisions"
                title="Changes to This Policy"
                icon={RefreshCw}
              />
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#3F434D]">
                We may update our Privacy Policy from time to time. Thus, you are advised to review
                this page periodically for any changes. We will notify you of any changes by posting
                the new Privacy Policy on this page.
              </p>
              <div className="mt-auto rounded-xl bg-[#F8F4FA] border border-[#E9DCEB] px-4 py-3 text-xs font-medium text-[#502870] tabular-nums">
                This policy is effective as of January 1, 2024
              </div>
            </article>
          </div>

          {/* Contact Us */}
          <article
            id="fsm-contact"
            className="rounded-3xl bg-gradient-to-br from-[#4a2668] via-[#6e3a94] to-[#b82848] p-7 sm:p-10 text-white shadow-[0_24px_56px_-22px_rgba(80,40,112,0.45)] grid grid-cols-1 md:grid-cols-12 gap-7 items-center scroll-mt-32"
          >
            <div className="md:col-span-7 space-y-3">
              <span className="text-xs font-semibold tracking-[0.06em] text-[#F3EAF5]">
                Support &amp; Privacy Desk
              </span>
              <h2
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                className="text-3xl sm:text-4xl font-light tracking-[-0.02em]"
              >
                Contact Us
              </h2>
              <p className="max-w-[56ch] text-sm sm:text-[15px] leading-relaxed text-white/90">
                If you have any questions or suggestions about our Privacy Policy, do not hesitate
                to contact us.
              </p>
            </div>
            <div className="md:col-span-5 rounded-2xl bg-white text-[#111315] p-6 shadow-[0_20px_45px_-16px_rgba(0,0,0,0.28)] space-y-4">
              <div className="font-display text-lg font-bold text-[#111315]">
                PugArch FSM Privacy Desk
              </div>
              <a
                href="mailto:info@pugarch.in"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#B81020] hover:underline"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>info@pugarch.in</span>
              </a>
              <div className="pt-3 border-t border-[#F1E8F5] flex flex-wrap gap-3">
                <Link
                  href="/#privacy"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F4FA] border border-[#E9DCEB] px-3.5 py-1.5 text-xs font-semibold text-[#502870] hover:border-[#B81020]/30 hover:text-[#B81020] transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Main Privacy Policy</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#E9DCEB] bg-white/85 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4A4E5A]">
          <span>© 2026 PugArch Technology Pvt. Ltd. · PugArch FSM App</span>
          <div className="flex flex-wrap items-center gap-5 font-medium">
            <Link href="/" className="hover:text-[#B81020] transition-colors">
              Home
            </Link>
            <Link href="/#privacy" className="hover:text-[#B81020] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/#terms" className="hover:text-[#B81020] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
