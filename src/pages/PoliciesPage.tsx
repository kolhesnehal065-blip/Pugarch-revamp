import { useEffect, useRef, useState } from 'react';
import { COMPANY_INFO, RouteKey } from '../data/pugarchData';

interface PoliciesPageProps {
  policyType: 'terms' | 'privacy' | 'whatsapp-policy';
  onNavigate: (route: RouteKey) => void;
}

interface TocItem {
  id: string;
  label: string;
}

export function PoliciesPage({ policyType, onNavigate }: PoliciesPageProps) {
  const articleRef = useRef<HTMLDivElement>(null);
  const [tocItems, setTocItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const root = articleRef.current;
    if (!root) return;

    const sections = Array.from(root.querySelectorAll('.policy-doc > section'));
    const items: TocItem[] = sections.map((sec, idx) => {
      const id = `policy-sec-${policyType}-${idx}`;
      sec.id = id;
      const heading = sec.querySelector('h2')?.textContent?.trim() || `Section ${idx + 1}`;
      return { id, label: heading };
    });

    setTocItems(items);
    setActiveId(items[0]?.id ?? '');

    if (typeof IntersectionObserver === 'undefined' || items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [policyType]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveId(id);
  };

  return (
    <main className="relative z-10 pt-10 sm:pt-12 pb-24 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Policy Quick Switcher */}
        <div
          className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100/90 border border-slate-200/80 rounded-2xl mb-8 w-fit"
          role="tablist"
          aria-label="Policy documents"
        >
          {(
            [
              { id: 'terms', label: 'Terms & Conditions' },
              { id: 'privacy', label: 'Privacy Policy' },
              { id: 'whatsapp-policy', label: 'WhatsApp Usage Policy' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={policyType === item.id}
              onClick={() => onNavigate(item.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                policyType === item.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-8 items-start">
          {/* Sticky Table of Contents Sidebar */}
          <aside className="hidden lg:block sticky top-24 space-y-4">
            <div className="p-5 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-(--shadow-soft)">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
                On This Page
              </div>
              <nav className="space-y-1 max-h-[58vh] overflow-y-auto pr-1" aria-label="Section navigation">
                {tocItems.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs leading-snug transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#F5F0F9] text-[#5D297D] font-semibold border-l-2 border-[#5D297D]'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50/95 border border-slate-200/80 text-xs space-y-1.5">
              <div className="font-semibold text-slate-900">Need Clarification?</div>
              <p className="text-slate-600 leading-relaxed">
                Contact our compliance &amp; privacy team directly.
              </p>
              <a
                href="mailto:info@pugarch.in"
                className="inline-block text-[#5D297D] font-semibold hover:underline pt-0.5"
              >
                info@pugarch.in →
              </a>
            </div>
          </aside>

          {/* Main Readable Policy Column */}
          <div ref={articleRef} className="min-w-0">

        {policyType === 'terms' && (
          <article className="space-y-5">
            <header className="rounded-3xl bg-white border border-slate-200/90 shadow-(--shadow-soft) overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#BC1823] to-[#5D297D]" />
              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#F5F0F9] text-xs font-semibold text-[#5D297D] tracking-wide">
                  Legal Governance · Effective 2026
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 tracking-tight">
                  Terms &amp; Conditions
                </h1>
                <p className="text-xs font-sans text-slate-500 mt-2 tabular-nums">
                  {COMPANY_INFO.name} · CIN: {COMPANY_INFO.cin}
                </p>
              </div>
            </header>

            <div className="policy-doc">
              <section>
                <h2 className="font-display font-bold text-lg text-slate-900 mb-1.5">
                  1. Acceptance of Terms &amp; Private Entity Clarification
                </h2>
                <p>
                  By accessing <strong className="text-slate-900">pugarch.in</strong> or utilizing any
                  software platform, mobile application, or API operated by{' '}
                  <strong className="text-slate-900">{COMPANY_INFO.name}</strong>, you agree to be bound
                  by these Terms &amp; Conditions and all applicable laws of India.{' '}
                  {COMPANY_INFO.disclaimer}
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-lg text-slate-900 mb-1.5">
                  2. Intellectual Property &amp; Software Licensing
                </h2>
                <p>
                  All source code, UI architectures, proprietary platforms (including PugArch EMS, PugArch FSM,
                  Forest Management Solution, Facility Management Solution, and jsgSmile), trademarks, and
                  logos are the exclusive intellectual property of {COMPANY_INFO.name}. Enterprise SaaS access
                  is granted strictly under executed Master Service Agreements (MSAs) or project work orders.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-lg text-slate-900 mb-1.5">
                  3. Third-Party Platform &amp; Gateway Disclaimers
                </h2>
                <p>
                  Where PugArch integrates third-party communication infrastructure—including the WhatsApp
                  Business API, telecom SMS gateways, email relays, or cloud hosting providers—PugArch
                  supplies the integration software and configuration but does not control external platform
                  uptime, carrier routing, or third-party policy enforcement.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-lg text-slate-900 mb-1.5">
                  4. Acceptable Use &amp; Security Integrity
                </h2>
                <p>
                  Users and client organizations shall not reverse-engineer, scrape, perform unauthorized
                  penetration testing, bypass geofencing or biometric controls, or upload malicious payloads
                  to any PugArch-hosted environment.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-lg text-slate-900 mb-1.5">
                  5. Limitation of Liability &amp; Jurisdiction
                </h2>
                <p>
                  To the maximum extent permitted under Indian law, PugArch&apos;s aggregate liability shall
                  not exceed the fees paid under the applicable Statement of Work during the preceding twelve
                  (12) months. These Terms are governed by the laws of India with exclusive jurisdiction of
                  competent courts in <strong className="text-slate-900">Nagpur, Maharashtra</strong>.
                </p>
              </section>
            </div>
          </article>
        )}

        {policyType === 'privacy' && (
          <article className="space-y-5">
            <header className="rounded-3xl bg-white border border-slate-200/90 shadow-(--shadow-soft) overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#BC1823] to-[#5D297D]" />
              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#FDF2F3] text-xs font-semibold text-[#BC1823] tracking-wide">
                  ISO/IEC 27001:2022 &amp; India IT Act Compliance
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 tracking-tight">
                  Privacy Policy
                </h1>
                <p className="text-xs font-sans text-slate-500 mt-2 tabular-nums">
                  {COMPANY_INFO.name} · CIN: {COMPANY_INFO.cin} · Last Modified: 2026
                </p>
              </div>
            </header>

            <div className="policy-doc">
              {/* 1. Introduction */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  1. Introduction
                </h2>
                <p>
                  This Privacy Policy describes how{' '}
                  <strong className="text-slate-900">PugArch Technology Pvt Ltd</strong>{' '}
                  (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects, uses, stores,
                  and protects your personal information when you use our website, services, and
                  communication platforms.
                </p>
                <p>
                  By accessing our services, you agree to the collection and use of information in
                  accordance with this policy. If you do not agree with our policies and practices,
                  please do not use our services.
                </p>
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 text-xs space-y-1">
                  <div className="font-mono font-semibold text-slate-900">Company Information</div>
                  <div className="text-slate-700 font-medium">PugArch Technology Pvt Ltd</div>
                  <div className="text-slate-600">
                    L-18 LIG Mahada Colony, Laxman Nagar, Manewada, Nagpur, Maharashtra - 440027, India
                  </div>
                  <div>
                    Email:{' '}
                    <a href="mailto:info@pugarch.in" className="text-[#5D297D] font-semibold underline">
                      info@pugarch.in
                    </a>
                  </div>
                </div>
              </section>

              {/* 2. Information We Collect */}
              <section className="space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  2. Information We Collect
                </h2>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    2.1 Personal Information
                  </h3>
                  <p>We may collect the following types of personal information:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong className="text-slate-800">Contact Information:</strong> Name, email
                      address, phone number, postal address
                    </li>
                    <li>
                      <strong className="text-slate-800">Account Information:</strong> Username, password
                      (encrypted), profile details
                    </li>
                    <li>
                      <strong className="text-slate-800">Communication Data:</strong> Messages, inquiries,
                      and correspondence with our support team
                    </li>
                    <li>
                      <strong className="text-slate-800">Business Information:</strong> Company name,
                      designation, business requirements
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    2.2 Technical Information
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>IP address, browser type, and version</li>
                    <li>Device information and operating system</li>
                    <li>Time zone settings and location data (with consent)</li>
                    <li>Usage data and analytics (pages visited, time spent, click patterns)</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    2.3 Service Usage Data
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>API usage logs and transaction records</li>
                    <li>Service performance metrics</li>
                    <li>Error logs and debugging information</li>
                  </ul>
                </div>
              </section>

              {/* 3. WhatsApp Business API Usage */}
              <section className="space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  3. WhatsApp Business API Usage
                </h2>

                <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 space-y-1">
                  <div className="text-xs font-mono font-semibold text-emerald-800">
                    WhatsApp Data Protection Commitment
                  </div>
                  <p className="text-xs text-emerald-950 leading-relaxed">
                    We use WhatsApp Business APIs only to communicate with users who have explicitly opted
                    in. WhatsApp user data is not shared, sold, or used for marketing purposes.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    3.1 WhatsApp Communication Principles
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong className="text-slate-800">Opt-In Only:</strong> We send WhatsApp messages
                      only to users who have explicitly provided consent through documented opt-in
                      mechanisms (web forms, SMS confirmation, or in-person consent)
                    </li>
                    <li>
                      <strong className="text-slate-800">No Unsolicited Messages:</strong> We do not send
                      promotional, marketing, or unsolicited messages via WhatsApp
                    </li>
                    <li>
                      <strong className="text-slate-800">Transactional Use:</strong> WhatsApp is used
                      exclusively for transactional notifications, service updates, customer support
                      responses, and opt-in based communication
                    </li>
                    <li>
                      <strong className="text-slate-800">Easy Opt-Out:</strong> Users can opt out at any
                      time by replying &ldquo;STOP&rdquo; or through account settings
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    3.2 WhatsApp Data Collection
                  </h3>
                  <p>When you interact with us via WhatsApp, we may collect:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Phone number (WhatsApp ID)</li>
                    <li>Message content (only for service delivery and support)</li>
                    <li>Message delivery status and timestamps</li>
                    <li>User profile information (name, profile picture - as provided by WhatsApp)</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    3.3 WhatsApp Data Usage
                  </h3>
                  <p>WhatsApp data is used strictly for:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Sending service notifications and updates</li>
                    <li>Responding to customer support inquiries</li>
                    <li>Delivering transactional information (confirmations, alerts, status updates)</li>
                    <li>Maintaining service quality and compliance records</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    3.4 WhatsApp Data Protection
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong className="text-slate-800">No Third-Party Sharing:</strong> WhatsApp user
                      data is never sold, rented, or shared with third parties for marketing purposes
                    </li>
                    <li>
                      <strong className="text-slate-800">No Cross-Platform Marketing:</strong> WhatsApp
                      contact information is not used for email marketing, SMS campaigns, or other
                      promotional channels without separate explicit consent
                    </li>
                    <li>
                      <strong className="text-slate-800">Secure Storage:</strong> All WhatsApp-related data
                      is stored securely with encryption and access controls
                    </li>
                    <li>
                      <strong className="text-slate-800">Retention Limits:</strong> Message data is
                      retained only as long as necessary for service delivery and compliance requirements
                    </li>
                  </ul>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/75 space-y-1">
                  <div className="text-xs font-mono font-semibold text-amber-900">
                    Important Clarification
                  </div>
                  <p className="text-xs text-amber-950 leading-relaxed">
                    WhatsApp is a service provided by Meta Platforms, Inc. We use WhatsApp Business APIs as
                    authorized by Meta. We are not affiliated with, endorsed by, or representing Meta or
                    WhatsApp. All WhatsApp communications are subject to WhatsApp&apos;s Terms of Service
                    and Privacy Policy.
                  </p>
                </div>
              </section>

              {/* 4. How We Use Your Information */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  4. How We Use Your Information
                </h2>
                <p>We use collected information for the following purposes:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong className="text-slate-800">Service Delivery:</strong> To provide, maintain, and
                    improve our technology services and platforms
                  </li>
                  <li>
                    <strong className="text-slate-800">Communication:</strong> To send service-related
                    notifications, updates, and respond to inquiries
                  </li>
                  <li>
                    <strong className="text-slate-800">Technical Support:</strong> To diagnose technical
                    issues and provide customer support
                  </li>
                  <li>
                    <strong className="text-slate-800">Security:</strong> To detect, prevent, and address
                    fraud, security issues, and technical problems
                  </li>
                  <li>
                    <strong className="text-slate-800">Compliance:</strong> To comply with legal obligations
                    and enforce our terms of service
                  </li>
                  <li>
                    <strong className="text-slate-800">Analytics:</strong> To understand usage patterns and
                    improve user experience (anonymized data only)
                  </li>
                </ul>
                <p className="font-medium text-slate-800">
                  We do NOT use your personal information for: Unsolicited marketing, selling to third
                  parties, or any purpose not explicitly stated in this policy.
                </p>
              </section>

              {/* 5. Data Sharing and Disclosure */}
              <section className="space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  5. Data Sharing and Disclosure
                </h2>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    5.1 Third-Party Service Providers
                  </h3>
                  <p>
                    We may share limited information with trusted third-party service providers who assist
                    us in operating our services, such as:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Cloud hosting providers (for secure data storage)</li>
                    <li>API platform providers (WhatsApp Business API, SMS gateways)</li>
                    <li>Analytics services (anonymized data only)</li>
                    <li>Payment processors (for billing purposes)</li>
                  </ul>
                  <p>
                    All third-party providers are contractually bound to protect your data and use it only
                    for specified purposes.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    5.2 Legal Requirements
                  </h3>
                  <p>
                    We may disclose your information if required by law, court order, or governmental
                    authority, or to protect our rights, property, or safety.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    5.3 Business Transfers
                  </h3>
                  <p>
                    In the event of a merger, acquisition, or sale of assets, user information may be
                    transferred. We will notify users of any such change.
                  </p>
                </div>
              </section>

              {/* 6. Data Security */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  6. Data Security
                </h2>
                <p>We implement industry-standard security measures to protect your personal information:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong className="text-slate-800">Encryption:</strong> Data transmission via SSL/TLS
                    encryption; sensitive data encrypted at rest
                  </li>
                  <li>
                    <strong className="text-slate-800">Access Controls:</strong> Role-based access
                    restrictions and authentication mechanisms
                  </li>
                  <li>
                    <strong className="text-slate-800">Regular Audits:</strong> Periodic security
                    assessments and vulnerability testing
                  </li>
                  <li>
                    <strong className="text-slate-800">Secure Infrastructure:</strong> Hosting on secure,
                    compliant cloud platforms
                  </li>
                  <li>
                    <strong className="text-slate-800">Data Backups:</strong> Regular encrypted backups with
                    disaster recovery protocols
                  </li>
                </ul>
                <p>
                  While we strive to protect your information, no method of transmission over the internet
                  is 100% secure. We cannot guarantee absolute security but continuously work to enhance our
                  security measures.
                </p>
              </section>

              {/* 7. Your Rights and Choices */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  7. Your Rights and Choices
                </h2>
                <p>You have the following rights regarding your personal information:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong className="text-slate-800">Access:</strong> Request a copy of the personal
                    information we hold about you
                  </li>
                  <li>
                    <strong className="text-slate-800">Correction:</strong> Request correction of inaccurate
                    or incomplete information
                  </li>
                  <li>
                    <strong className="text-slate-800">Deletion:</strong> Request deletion of your personal
                    information (subject to legal retention requirements)
                  </li>
                  <li>
                    <strong className="text-slate-800">Opt-Out:</strong> Unsubscribe from marketing
                    communications or WhatsApp messages at any time
                  </li>
                  <li>
                    <strong className="text-slate-800">Data Portability:</strong> Request transfer of your
                    data to another service provider (where technically feasible)
                  </li>
                  <li>
                    <strong className="text-slate-800">Withdraw Consent:</strong> Withdraw previously given
                    consent for data processing
                  </li>
                </ul>
                <p>
                  <strong className="text-slate-800">To exercise your rights:</strong> Email us at{' '}
                  <a href="mailto:info@pugarch.in" className="text-[#5D297D] font-semibold underline">
                    info@pugarch.in
                  </a>{' '}
                  with your request. We will respond within 30 days.
                </p>
              </section>

              {/* 8. Cookies and Tracking Technologies */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  8. Cookies and Tracking Technologies
                </h2>
                <p>
                  We use cookies and similar technologies to enhance user experience, analyze usage, and
                  improve our services.
                </p>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    Types of Cookies We Use:
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong className="text-slate-800">Essential Cookies:</strong> Required for website
                      functionality
                    </li>
                    <li>
                      <strong className="text-slate-800">Analytics Cookies:</strong> Help us understand user
                      behavior (anonymized)
                    </li>
                    <li>
                      <strong className="text-slate-800">Preference Cookies:</strong> Remember your settings
                      and preferences
                    </li>
                  </ul>
                </div>
                <p>
                  You can control cookies through your browser settings. Disabling cookies may affect
                  website functionality.
                </p>
              </section>

              {/* 9. Data Retention */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  9. Data Retention
                </h2>
                <p>
                  We retain personal information only as long as necessary for the purposes stated in this
                  policy or as required by law:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong className="text-slate-800">Active Accounts:</strong> Data retained while account
                    is active
                  </li>
                  <li>
                    <strong className="text-slate-800">Inactive Accounts:</strong> Data may be deleted after
                    2 years of inactivity (with prior notice)
                  </li>
                  <li>
                    <strong className="text-slate-800">Transaction Records:</strong> Retained for 7 years
                    for compliance and audit purposes
                  </li>
                  <li>
                    <strong className="text-slate-800">Communication Logs:</strong> Retained for 1 year
                    unless legally required otherwise
                  </li>
                </ul>
                <p>
                  Upon deletion request, we will remove your data within 30 days, except where retention is
                  legally required.
                </p>
              </section>

              {/* 10. Children's Privacy */}
              <section className="space-y-2 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  10. Children&apos;s Privacy
                </h2>
                <p>
                  Our services are not directed to individuals under the age of 18. We do not knowingly
                  collect personal information from children. If we become aware that we have collected
                  information from a child without parental consent, we will take steps to delete such
                  information.
                </p>
              </section>

              {/* 11. Legal Compliance */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  11. Legal Compliance
                </h2>
                <p>This Privacy Policy is designed to comply with:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Information Technology Act, 2000 and IT (Amendment) Act, 2008</li>
                  <li>
                    Information Technology (Reasonable Security Practices and Procedures and Sensitive
                    Personal Data or Information) Rules, 2011
                  </li>
                  <li>WhatsApp Business Policy and Commerce Policy</li>
                  <li>Meta Business Platform Policies</li>
                  <li>Applicable data protection and privacy regulations in India</li>
                </ul>
              </section>

              {/* 12. Changes to This Privacy Policy */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  12. Changes to This Privacy Policy
                </h2>
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our practices,
                  technology, legal requirements, or other factors. We will notify users of significant
                  changes via:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Email notification to registered users</li>
                  <li>Prominent notice on our website</li>
                  <li>Updated &ldquo;Last Modified&rdquo; date at the top of this policy</li>
                </ul>
                <p>
                  Continued use of our services after changes constitutes acceptance of the updated policy.
                </p>
              </section>

              {/* 13. Contact Us */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  13. Contact Us
                </h2>
                <p>
                  If you have questions, concerns, or requests regarding this Privacy Policy or our data
                  practices, please contact us:
                </p>
                <div className="p-5 rounded-2xl bg-slate-50/90 space-y-1.5 text-xs">
                  <div className="font-display font-bold text-sm text-slate-900">
                    PugArch Technology Pvt Ltd
                  </div>
                  <div className="text-slate-700">
                    L-18 LIG Mahada Colony, Laxman Nagar, Manewada
                    <br />
                    Nagpur, Maharashtra - 440027, India
                  </div>
                  <div className="pt-1 flex flex-wrap gap-x-5 gap-y-1">
                    <span>
                      Email:{' '}
                      <a href="mailto:info@pugarch.in" className="text-[#5D297D] font-semibold underline">
                        info@pugarch.in
                      </a>
                    </span>
                    <span>
                      Phone:{' '}
                      <a
                        href="tel:+918180006916"
                        className="text-slate-900 font-mono font-semibold hover:underline tabular-nums"
                      >
                        +91 8180006916
                      </a>
                    </span>
                  </div>
                </div>
              </section>
            </div>
          </article>
        )}

        {policyType === 'whatsapp-policy' && (
          <article className="space-y-5">
            <header className="rounded-3xl bg-white border border-slate-200/90 shadow-(--shadow-soft) overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-emerald-600 to-teal-600" />
              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-50 text-xs font-semibold text-emerald-700 tracking-wide">
                  WhatsApp Business Platform Compliance
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 tracking-tight">
                  WhatsApp Usage Policy
                </h1>
                <p className="text-sm text-slate-600 mt-2 max-w-[65ch]">
                  Transparent information about how we use WhatsApp Business API to communicate with you
                </p>
                <p className="text-xs font-sans text-slate-500 mt-2 tabular-nums">
                  Last Updated: February 5, 2026 · {COMPANY_INFO.name}
                </p>
              </div>
            </header>

            <div className="policy-doc">
              {/* 1. Service Operator Identity */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  1. Service Operator Identity
                </h2>
                <div className="p-5 rounded-2xl bg-slate-50/90 space-y-2 text-xs">
                  <div className="font-mono font-semibold text-[#5D297D]">
                    WhatsApp Service Operated By
                  </div>
                  <p className="text-sm text-slate-700">
                    This WhatsApp service is operated by{' '}
                    <strong className="text-slate-900">PugArch Technology Pvt Ltd</strong>, a private
                    technology service provider.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-200/80 text-slate-700">
                    <div>
                      <span className="text-slate-500">Company Name:</span>{' '}
                      <strong className="text-slate-900">PugArch Technology Pvt Ltd</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Type:</span> Private Limited Company (Technology
                      Service Provider)
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-slate-500">Registered Office:</span> L-18 LIG Mahada Colony,
                      Laxman Nagar, Manewada, Nagpur, Maharashtra - 440027, India
                    </div>
                    <div>
                      <span className="text-slate-500">Email:</span>{' '}
                      <a href="mailto:info@pugarch.in" className="text-[#5D297D] font-semibold underline">
                        info@pugarch.in
                      </a>
                    </div>
                    <div>
                      <span className="text-slate-500">Phone:</span>{' '}
                      <a href="tel:+918180006916" className="font-mono font-semibold text-slate-900 tabular-nums">
                        +91 8180006916
                      </a>
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. Government Relationship Clarification */}
              <section className="space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  2. Government Relationship Clarification
                </h2>

                <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/75 space-y-1">
                  <div className="text-xs font-mono font-semibold text-amber-900">
                    Important Notice
                  </div>
                  <p className="text-sm text-amber-950 font-semibold">
                    PugArch Technology Pvt Ltd is NOT a government authority and does not issue official
                    government decisions.
                  </p>
                </div>

                <p>
                  We are a private technology service provider that develops and operates digital
                  communication platforms. Our services may be utilized by various organizations,
                  including government departments and public authorities, for stakeholder communication
                  purposes.
                </p>

                <div className="space-y-1.5">
                  <div className="font-semibold text-slate-900">What this means:</div>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>We provide the technology platform and infrastructure</li>
                    <li>We do not represent or impersonate any government body</li>
                    <li>We do not issue licenses, certificates, or official government documents</li>
                    <li>We do not make governmental decisions or policy determinations</li>
                    <li>Our role is strictly limited to technology service provision</li>
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    2.1 Platform Usage by Government Departments
                  </h3>
                  <p>
                    The platform may be used by government departments for citizen communication,
                    including:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Service notifications and updates</li>
                    <li>Application status tracking</li>
                    <li>Appointment confirmations</li>
                    <li>Public information dissemination</li>
                    <li>Citizen grievance acknowledgments</li>
                  </ul>
                  <p className="text-slate-700">
                    <strong className="text-slate-900">Clarification:</strong> When government departments
                    use our platform, they are the message senders and decision-makers. We merely provide
                    the communication infrastructure. All official government communications, decisions, and
                    services remain the responsibility of the respective government department.
                  </p>
                </div>
              </section>

              {/* 3. Purpose of WhatsApp Communication */}
              <section className="space-y-5 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  3. Purpose of WhatsApp Communication
                </h2>

                <div className="space-y-3">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    3.1 Permitted Use Cases
                  </h3>
                  <p>We use WhatsApp Business API exclusively for the following purposes:</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs items-stretch">
                    <div className="p-4 rounded-2xl bg-emerald-50/60 space-y-1.5 h-full">
                      <div className="font-mono font-bold text-emerald-800">
                        Permitted · Transactional Notifications
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-slate-700">
                        <li>Order confirmations</li>
                        <li>Payment receipts</li>
                        <li>Booking confirmations</li>
                        <li>Delivery updates</li>
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-50/60 space-y-1.5 h-full">
                      <div className="font-mono font-bold text-emerald-800">
                        Permitted · Service Updates
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-slate-700">
                        <li>Account status changes</li>
                        <li>Application progress</li>
                        <li>Appointment reminders</li>
                        <li>Service alerts</li>
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-50/60 space-y-1.5 h-full">
                      <div className="font-mono font-bold text-emerald-800">
                        Permitted · Customer Support
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-slate-700">
                        <li>Query responses</li>
                        <li>Technical assistance</li>
                        <li>Issue resolution</li>
                        <li>Help desk support</li>
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-50/60 space-y-1.5 h-full">
                      <div className="font-mono font-bold text-emerald-800">
                        Permitted · Opt-In Communications
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-slate-700">
                        <li>Subscribed updates</li>
                        <li>Requested information</li>
                        <li>Consent-based alerts</li>
                        <li>User-initiated messages</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    3.2 Prohibited Use Cases
                  </h3>
                  <p>We do NOT use WhatsApp for:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs items-stretch">
                    <div className="p-4 rounded-2xl bg-red-50/60 space-y-1 h-full">
                      <div className="font-mono font-bold text-[#BC1823]">
                        Prohibited · Promotional or Marketing Messages
                      </div>
                      <p className="text-slate-700">
                        No unsolicited advertisements, sales promotions, or marketing campaigns
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/60 space-y-1 h-full">
                      <div className="font-mono font-bold text-[#BC1823]">
                        Prohibited · Spam or Unsolicited Messages
                      </div>
                      <p className="text-slate-700">
                        No bulk messaging without explicit user consent
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/60 space-y-1 h-full">
                      <div className="font-mono font-bold text-[#BC1823]">
                        Prohibited · Third-Party Marketing
                      </div>
                      <p className="text-slate-700">
                        No sharing of contact information with third parties for marketing
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/60 space-y-1 h-full">
                      <div className="font-mono font-bold text-[#BC1823]">
                        Prohibited · Prohibited Content
                      </div>
                      <p className="text-slate-700">
                        No illegal, harmful, or policy-violating content
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4. Opt-In Mechanism */}
              <section className="space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  4. Opt-In Mechanism
                </h2>

                <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/70 space-y-1">
                  <div className="text-xs font-mono font-semibold text-[#5D297D]">
                    Consent-Based Communication Only
                  </div>
                  <p className="text-sm text-slate-800">
                    We send WhatsApp messages ONLY to users who have explicitly opted in through documented
                    consent mechanisms.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    4.1 How Opt-In Works
                  </h3>
                  <p>You may opt in to receive WhatsApp messages through:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong className="text-slate-800">Website Forms:</strong> Checking a consent checkbox
                      during registration or service signup
                    </li>
                    <li>
                      <strong className="text-slate-800">Mobile App:</strong> Enabling WhatsApp
                      notifications in app settings
                    </li>
                    <li>
                      <strong className="text-slate-800">SMS Confirmation:</strong> Replying
                      &ldquo;YES&rdquo; to an SMS opt-in request
                    </li>
                    <li>
                      <strong className="text-slate-800">In-Person Consent:</strong> Providing written or
                      verbal consent (documented)
                    </li>
                    <li>
                      <strong className="text-slate-800">Service Enrollment:</strong> Agreeing to WhatsApp
                      communication as part of service terms
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    4.2 Consent Requirements
                  </h3>
                  <p>All opt-ins must meet the following criteria:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong className="text-slate-800">Explicit:</strong> Clear, affirmative action
                      required (no pre-checked boxes)
                    </li>
                    <li>
                      <strong className="text-slate-800">Informed:</strong> Users are informed about what
                      they&apos;re consenting to
                    </li>
                    <li>
                      <strong className="text-slate-800">Documented:</strong> Consent records are maintained
                      with timestamps
                    </li>
                    <li>
                      <strong className="text-slate-800">Specific:</strong> Consent is specific to WhatsApp
                      communication
                    </li>
                    <li>
                      <strong className="text-slate-800">Revocable:</strong> Users can withdraw consent at
                      any time
                    </li>
                  </ul>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 space-y-1 text-xs">
                  <div className="font-mono font-semibold text-slate-900">Example Opt-In Language</div>
                  <p className="text-slate-700 italic">
                    &ldquo;I agree to receive transactional notifications and service updates via WhatsApp
                    from [Service Name] operated by PugArch Technology Pvt Ltd. I understand I can opt out
                    at any time by replying STOP.&rdquo;
                  </p>
                </div>
              </section>

              {/* 5. Opt-Out Mechanism */}
              <section className="space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  5. Opt-Out Mechanism
                </h2>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 space-y-1">
                  <div className="text-xs font-mono font-semibold text-slate-900">
                    Easy Opt-Out Anytime
                  </div>
                  <p className="text-sm text-slate-700">
                    Users may opt out at any time by replying{' '}
                    <code className="px-1.5 py-0.5 rounded bg-slate-200/80 font-mono text-xs font-bold text-slate-900">
                      STOP
                    </code>
                    . Opt-out requests are processed immediately.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    5.1 How to Opt Out
                  </h3>
                  <p>You can stop receiving WhatsApp messages through any of these methods:</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs items-stretch">
                    <div className="p-4 rounded-2xl bg-slate-50/90 space-y-2 h-full">
                      <div className="font-mono font-bold text-slate-900">Method 1: Reply STOP</div>
                      <p className="text-slate-600">
                        Simply reply with the word <strong>STOP</strong> to any WhatsApp message you receive
                        from us.
                      </p>
                      <div className="font-mono text-[11px] text-slate-700 bg-white p-2.5 rounded-xl">
                        <div>You: STOP</div>
                        <div className="text-emerald-700 mt-0.5">
                          System: You have been unsubscribed from WhatsApp notifications.
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1.5 h-full">
                      <div className="font-mono font-bold text-slate-900">Method 2: Account Settings</div>
                      <p className="text-slate-600">
                        Log in to your account and disable WhatsApp notifications in communication
                        preferences.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1.5 h-full">
                      <div className="font-mono font-bold text-slate-900">Method 3: Email Request</div>
                      <p className="text-slate-600">
                        Send an email to{' '}
                        <a href="mailto:info@pugarch.in" className="text-[#5D297D] font-semibold underline">
                          info@pugarch.in
                        </a>{' '}
                        with your phone number and opt-out request.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1.5 h-full">
                      <div className="font-mono font-bold text-slate-900">Method 4: Contact Support</div>
                      <p className="text-slate-600">
                        Call{' '}
                        <a href="tel:+918180006916" className="font-mono font-semibold text-slate-900 tabular-nums">
                          +91 8180006916
                        </a>{' '}
                        and request to be removed from WhatsApp communications.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    5.2 Opt-Out Processing
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong className="text-slate-800">Immediate Effect:</strong> Opt-out requests are
                      processed within minutes
                    </li>
                    <li>
                      <strong className="text-slate-800">Confirmation:</strong> You will receive a
                      confirmation message acknowledging your opt-out
                    </li>
                    <li>
                      <strong className="text-slate-800">No Further Messages:</strong> You will not receive
                      any further WhatsApp messages (except opt-out confirmation)
                    </li>
                    <li>
                      <strong className="text-slate-800">Re-Opt-In Available:</strong> You can opt back in
                      at any time through the same channels
                    </li>
                  </ul>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/75 space-y-1 text-xs">
                  <div className="font-mono font-semibold text-amber-900">Important Note</div>
                  <p className="text-amber-950 leading-relaxed">
                    Opting out of WhatsApp messages does not affect other communication channels (email, SMS)
                    unless you separately opt out of those. Critical service-related messages (e.g., security
                    alerts, account verification) may still be sent via other channels as required for
                    service delivery.
                  </p>
                </div>
              </section>

              {/* 6. Message Categories */}
              <section className="space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  6. Message Categories
                </h2>
                <p>WhatsApp messages you receive from us fall into the following categories:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs items-stretch">
                  <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1.5 h-full">
                    <div className="font-display font-bold text-sm text-slate-900">
                      Transactional Notifications
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-600">
                      <li>Order/booking confirmations</li>
                      <li>Payment receipts</li>
                      <li>Delivery status updates</li>
                      <li>Transaction alerts</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1.5 h-full">
                    <div className="font-display font-bold text-sm text-slate-900">
                      Service Notifications
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-600">
                      <li>Account status changes</li>
                      <li>Application updates</li>
                      <li>Appointment reminders</li>
                      <li>Service alerts</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1.5 h-full">
                    <div className="font-display font-bold text-sm text-slate-900">
                      Support Responses
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-600">
                      <li>Answers to your queries</li>
                      <li>Technical support</li>
                      <li>Issue resolution updates</li>
                      <li>Help desk responses</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1.5 h-full">
                    <div className="font-display font-bold text-sm text-slate-900">
                      Acknowledgments
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-600">
                      <li>Request confirmations</li>
                      <li>Submission receipts</li>
                      <li>Feedback acknowledgments</li>
                      <li>Opt-in/opt-out confirmations</li>
                    </ul>
                  </div>
                </div>
                <p className="text-slate-700 font-medium">
                  Note: All messages are service-related and non-promotional. We do not send marketing,
                  advertising, or sales messages via WhatsApp.
                </p>
              </section>

              {/* 7. Data Handling Principles */}
              <section className="space-y-4 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  7. Data Handling Principles
                </h2>

                <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 space-y-1">
                  <div className="text-xs font-mono font-semibold text-emerald-800">
                    Your WhatsApp Data is Protected
                  </div>
                  <p className="text-xs text-emerald-950 leading-relaxed">
                    We collect and use WhatsApp data solely for service delivery. Your data is never sold,
                    shared for marketing, or used for purposes beyond what you consented to.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    7.1 Data We Collect
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong className="text-slate-800">Phone Number:</strong> Your WhatsApp-registered
                      phone number
                    </li>
                    <li>
                      <strong className="text-slate-800">Message Content:</strong> Messages you send to us
                      (for support purposes only)
                    </li>
                    <li>
                      <strong className="text-slate-800">Delivery Status:</strong> Whether messages were
                      delivered, read, or failed
                    </li>
                    <li>
                      <strong className="text-slate-800">Timestamps:</strong> When messages were sent and
                      received
                    </li>
                    <li>
                      <strong className="text-slate-800">Profile Information:</strong> Name and profile
                      picture (as provided by WhatsApp API)
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    7.2 How We Use WhatsApp Data
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Sending service notifications and transactional messages</li>
                    <li>Responding to customer support inquiries</li>
                    <li>Maintaining message delivery logs for compliance</li>
                    <li>Improving service quality and user experience</li>
                    <li>Complying with legal and regulatory requirements</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    7.3 Data Protection Commitments
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs items-stretch">
                    <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1 h-full">
                      <div className="font-semibold text-slate-900">No Selling or Sharing</div>
                      <p className="text-slate-600">
                        WhatsApp data is never sold, rented, or shared with third parties for marketing
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1 h-full">
                      <div className="font-semibold text-slate-900">No Cross-Platform Marketing</div>
                      <p className="text-slate-600">
                        WhatsApp contacts are not used for email or SMS marketing without separate consent
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1 h-full">
                      <div className="font-semibold text-slate-900">Secure Storage</div>
                      <p className="text-slate-600">
                        All data is encrypted and stored on secure, compliant infrastructure
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50/90 space-y-1 h-full">
                      <div className="font-semibold text-slate-900">Limited Retention</div>
                      <p className="text-slate-600">
                        Data is retained only as long as necessary for service delivery and compliance
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 8. WhatsApp Commerce Policy Compliance */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  8. WhatsApp Commerce Policy Compliance
                </h2>
                <p>Our use of WhatsApp Business API strictly complies with WhatsApp Commerce Policy:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong className="text-slate-800">No Prohibited Content:</strong> We do not send
                    messages containing illegal, harmful, or policy-violating content
                  </li>
                  <li>
                    <strong className="text-slate-800">No Spam:</strong> All messages are opt-in based and
                    relevant to the user
                  </li>
                  <li>
                    <strong className="text-slate-800">Accurate Information:</strong> All information
                    shared is truthful and not misleading
                  </li>
                  <li>
                    <strong className="text-slate-800">Respect User Privacy:</strong> User data is handled
                    in accordance with privacy regulations
                  </li>
                  <li>
                    <strong className="text-slate-800">Quality Messaging:</strong> Messages are
                    well-formatted, clear, and provide value to recipients
                  </li>
                  <li>
                    <strong className="text-slate-800">Timely Responses:</strong> Customer inquiries are
                    responded to promptly
                  </li>
                </ul>
              </section>

              {/* 9. WhatsApp Platform Disclaimer */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  9. WhatsApp Platform Disclaimer
                </h2>
                <p>
                  WhatsApp is a messaging platform owned and operated by{' '}
                  <strong className="text-slate-900">Meta Platforms, Inc.</strong>
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>We are an authorized user of WhatsApp Business APIs</li>
                  <li>We are not affiliated with, endorsed by, or representing Meta Platforms, Inc.</li>
                  <li>WhatsApp service availability and features are controlled by Meta</li>
                  <li>
                    All WhatsApp communications are subject to WhatsApp&apos;s Terms of Service and Privacy
                    Policy
                  </li>
                  <li>
                    We are not responsible for WhatsApp platform changes, outages, or policy modifications
                  </li>
                </ul>
                <p>For WhatsApp platform issues, please refer to WhatsApp Legal Information.</p>
              </section>

              {/* 10. Your Rights */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  10. Your Rights
                </h2>
                <p>Regarding WhatsApp communications, you have the right to:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong className="text-slate-800">Opt Out:</strong> Stop receiving WhatsApp messages
                    at any time (reply STOP)
                  </li>
                  <li>
                    <strong className="text-slate-800">Access Data:</strong> Request a copy of WhatsApp
                    data we hold about you
                  </li>
                  <li>
                    <strong className="text-slate-800">Delete Data:</strong> Request deletion of your
                    WhatsApp conversation history
                  </li>
                  <li>
                    <strong className="text-slate-800">Correct Information:</strong> Update your phone
                    number or profile information
                  </li>
                  <li>
                    <strong className="text-slate-800">File Complaints:</strong> Report policy violations
                    or inappropriate messages
                  </li>
                </ul>
                <p>
                  To exercise your rights, contact us at{' '}
                  <a href="mailto:info@pugarch.in" className="text-[#5D297D] font-semibold underline">
                    info@pugarch.in
                  </a>{' '}
                  or call{' '}
                  <a href="tel:+918180006916" className="font-mono font-semibold text-slate-900 tabular-nums">
                    +91 8180006916
                  </a>
                  .
                </p>
              </section>

              {/* 11. Policy Updates */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  11. Policy Updates
                </h2>
                <p>
                  We may update this WhatsApp Usage Policy to reflect changes in our practices, WhatsApp
                  policies, or legal requirements. Significant changes will be communicated via:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>WhatsApp notification to opted-in users</li>
                  <li>Email notification</li>
                  <li>Website announcement</li>
                </ul>
                <p>
                  Continued use of WhatsApp services after changes constitutes acceptance of the updated
                  policy.
                </p>
              </section>

              {/* 12. Contact Us */}
              <section className="space-y-3 pt-6 border-t border-slate-100">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  12. Contact Us
                </h2>
                <p>For questions, concerns, or requests regarding WhatsApp communications:</p>
                <div className="p-5 rounded-2xl bg-slate-50/90 space-y-1.5 text-xs">
                  <div className="font-display font-bold text-sm text-slate-900">
                    PugArch Technology Pvt Ltd
                  </div>
                  <div className="text-slate-700">
                    L-18 LIG Mahada Colony, Laxman Nagar, Manewada
                    <br />
                    Nagpur, Maharashtra - 440027, India
                  </div>
                  <div className="pt-1 flex flex-wrap gap-x-5 gap-y-1">
                    <span>
                      Email:{' '}
                      <a href="mailto:info@pugarch.in" className="text-[#5D297D] font-semibold underline">
                        info@pugarch.in
                      </a>
                    </span>
                    <span>
                      Phone:{' '}
                      <a href="tel:+918180006916" className="font-mono font-semibold text-slate-900 tabular-nums">
                        +91 8180006916
                      </a>
                    </span>
                    <span>
                      Website:{' '}
                      <a
                        href="https://www.pugarch.in"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#5D297D] font-semibold underline"
                      >
                        www.pugarch.in
                      </a>
                    </span>
                  </div>
                </div>
              </section>

              {/* Summary */}
              <section className="p-6 rounded-2xl bg-slate-50/90 space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">Summary</h2>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {[
                    'WhatsApp service operated by PugArch Technology Pvt Ltd (private technology provider)',
                    'We are NOT a government authority',
                    'Platform may be used by government departments for citizen communication',
                    'Messages sent only after explicit opt-in',
                    'No promotional or unsolicited messages',
                    'Easy opt-out: Reply STOP anytime',
                    'WhatsApp data not sold or shared for marketing',
                    'Full compliance with WhatsApp Business and Commerce Policies',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="font-mono font-bold text-emerald-700 shrink-0" aria-hidden="true">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </article>
        )}
          </div>
        </div>
      </div>
    </main>
  );
}
