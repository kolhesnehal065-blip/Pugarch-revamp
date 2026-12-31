'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Eye,
  Globe,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Scale,
  Send,
  Shield,
  Target,
} from 'lucide-react';
import { COMPANY_INFO, RouteKey } from '../data/pugarchData';
import { PrivacyPolicyView } from '../components/PrivacyPolicyView';
import { WhatsAppPolicyView } from '../components/WhatsAppPolicyView';
import { TermsConditionsView } from '../components/TermsConditionsView';
import { useMobileCenterFocus } from '../components/motion/useMobileCenterFocus';

interface PoliciesPageProps {
  policyType: 'legal-about' | 'legal-contact' | 'terms' | 'privacy' | 'whatsapp-policy';
  onNavigate: (route: RouteKey) => void;
}

interface TocItem {
  id: string;
  label: string;
}

export function PoliciesPage({ policyType, onNavigate }: PoliciesPageProps) {
  const articleRef = useRef<HTMLDivElement>(null);
  const asideCardsRef = useRef<HTMLDivElement>(null);
  const visionMissionGridRef = useRef<HTMLDivElement>(null);
  useMobileCenterFocus(asideCardsRef, '[data-editorial-card]');
  useMobileCenterFocus(visionMissionGridRef, '[data-vision-card]');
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
      <main className="relative z-10 font-sans overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#F7F3F5] to-[#E9DFFF]">
      {(() => {
        const heroMeta: Record<
          PoliciesPageProps['policyType'],
          { eyebrow: string; lead: string; accent: string; image: string }
        > = {
          'legal-about': {
            eyebrow: 'About Us',
            lead: 'Our',
            accent: 'Story',
            image: '/assets/projects/sahaj.jpg',
          },
          'legal-contact': {
            eyebrow: 'Legal & Compliance',
            lead: 'Legal',
            accent: 'Desk',
            image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80',
          },
          privacy: {
            eyebrow: 'Legal & Compliance',
            lead: 'Privacy',
            accent: 'Policy',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=80',
          },
          terms: {
            eyebrow: 'Legal & Compliance',
            lead: 'Terms &',
            accent: 'Conditions',
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=2000&q=80',
          },
          'whatsapp-policy': {
            eyebrow: 'Legal & Compliance',
            lead: 'WhatsApp',
            accent: 'Policy',
            image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=2000&q=80',
          },
        };
        const currentHero = heroMeta[policyType];
        return (
          <section
            aria-label={`${currentHero.lead} ${currentHero.accent} Hero`}
            className="relative w-full min-h-[210px] sm:min-h-[270px] lg:min-h-[340px] flex items-center justify-center overflow-hidden bg-[#1b0e28] mb-6 sm:mb-9 lg:mb-12"
          >
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 opacity-45"
              style={{
                backgroundImage: `url('${currentHero.image}')`,
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#1f0d30]/90 via-[#502870]/75 to-[#B81020]/55"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(224,80,106,0.22)_0%,transparent_65%)]"
              aria-hidden="true"
            />

            <div className="relative z-10 text-center px-4 sm:px-6 py-10 lg:py-14">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[#E9DCEB] mb-2.5 lg:mb-3">
                {currentHero.eyebrow}
              </p>
              <h1
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[-0.02em] leading-none"
              >
                <span className="text-white">{currentHero.lead} </span>
                <span className="text-[#E0506A]">{currentHero.accent}</span>
              </h1>
            </div>
          </section>
        );
      })()}
      {(() => {
        const EDITORIAL_PAGES: Record<
          PoliciesPageProps['policyType'],
          {
            sec1Eyebrow: string;
            sec1Lead: string;
            sec1Accent: string;
            sec1Paragraphs: string[];
            darkCardLabel: string;
            darkCardTitle: string;
            darkCardSubtitle: string;
            darkCardRows: { label: string; value: string }[];
            lightCardLabel: string;
            lightCardBullets: string[];
            card1Title: string;
            card1Body: string;
            card2Title: string;
            card2Body: string;
            sec3Eyebrow: string;
            sec3Lead: string;
            sec3Accent: string;
            sec3Paragraphs: string[];
            sec3Quote: string;
          }
        > = {
          'legal-about': {
            sec1Eyebrow: 'Our Purpose',
            sec1Lead: 'Empowering Organizations,',
            sec1Accent: 'Curating Digital Communication',
            sec1Paragraphs: [
              'PugArch Technology Pvt Ltd is a registered technology services and software platform provider incorporated under the Companies Act, 2013. We specialize in developing and deploying advanced digital communication platforms that enable seamless, secure, and efficient communication for organizations across various sectors.',
              'Our expertise lies in integrating modern messaging technologies, including WhatsApp Business APIs, SMS gateways, email automation, and custom communication solutions. We serve as a technology enabler, providing the infrastructure and tools that organizations need to connect with their stakeholders effectively.',
              'With a strong foundation in software development, cloud computing, and API integration, we deliver scalable, compliant, and enterprise-grade solutions tailored to the evolving needs of businesses, government bodies, and institutions.',
            ],
            darkCardLabel: 'Corporate Profile',
            darkCardTitle: 'PugArch Technology Pvt Ltd',
            darkCardSubtitle: 'Incorporated under Companies Act, 2013',
            darkCardRows: [
              { label: 'Headquarters', value: 'Nagpur, Maharashtra' },
              { label: 'Branch Office', value: 'Mumbai, Maharashtra' },
              { label: 'Certifications', value: 'ISO 9001 · 20000-1 · 27001' },
              { label: 'Contact', value: 'info@pugarch.in' },
            ],
            lightCardLabel: 'Core Capabilities',
            lightCardBullets: [
              '• WhatsApp Business API & Messaging Automation',
              '• Enterprise Software & Cloud Platforms',
              '• Government & Institutional Digital Systems',
              '• Secure API Integrations & Compliance Tooling',
            ],
            card1Title: 'Our Vision',
            card1Body:
              'To be a trusted leader in digital communication and enterprise software—transforming how organizations connect with citizens, customers, and stakeholders through reliable, compliant, and purpose-built technology.',
            card2Title: 'Our Mission',
            card2Body:
              'We aim to deliver secure, scalable, and user-centric communication platforms by integrating modern messaging APIs, cloud engineering, and strict compliance standards—ensuring every deployment creates lasting operational value.',
            sec3Eyebrow: 'Compliance & Standards',
            sec3Lead: 'The Fusion of',
            sec3Accent: 'Trust & Engineering',
            sec3Paragraphs: [
              'PugArch Technology Pvt Ltd operates strictly as a technology service provider and platform enabler. All communication workflows, WhatsApp Business API integrations, and enterprise software deployments are engineered with data privacy, opt-in consent, and regulatory compliance at the core.',
              'Certified under ISO 9001, ISO 20000-1, and ISO 27001, our engineering and compliance teams work together to ensure every solution is structurally robust, auditable, and delivered with professionalism.',
            ],
            sec3Quote:
              '"Two commitments, one shared purpose — building digital infrastructure with security, clarity, and lasting impact."',
          },
          'legal-contact': {
            sec1Eyebrow: 'Support & Offices',
            sec1Lead: 'Connect With',
            sec1Accent: 'Our Engineering & Support Team',
            sec1Paragraphs: [
              'We are here to help with any inquiries regarding our technology services, enterprise deployments, WhatsApp Business API integrations, or compliance documentation.',
              'Our registered headquarters in Nagpur and branch office in Mumbai coordinate closely to support government departments, institutions, and enterprise clients across India.',
              'For technical support, onboarding, or compliance clarifications, reach out to our team directly via email or phone during business hours.',
            ],
            darkCardLabel: 'Registered Office',
            darkCardTitle: 'PugArch Technology Pvt Ltd',
            darkCardSubtitle: 'Nagpur, Maharashtra · HQ',
            darkCardRows: [
              { label: 'Address', value: 'L-18 LIG Mahada Colony, Laxman Nagar, Manewada, Nagpur - 440027' },
              { label: 'Email', value: 'info@pugarch.in' },
              { label: 'Phone', value: '+91 8180006916' },
              { label: 'Hours', value: 'Mon – Sat, 10:00 AM – 6:30 PM' },
            ],
            lightCardLabel: 'Mumbai Branch Office',
            lightCardBullets: [
              '• Off No. 128, 1st Floor, Raghuleela Mega Mall',
              '• Boraspada Road, Behind Poisar Bus Depot',
              '• Kandivali (W), Mumbai - 400067, Maharashtra',
              '• Direct Support: info@pugarch.in',
            ],
            card1Title: 'Direct Communication',
            card1Body:
              'Reach our compliance, privacy, and enterprise support desk directly at info@pugarch.in or +91 8180006916 for prompt assistance with your deployment or account.',
            card2Title: 'Response Commitment',
            card2Body:
              'We value your time. All official inquiries, technical support tickets, and compliance requests are acknowledged within one business day by our dedicated operations team.',
            sec3Eyebrow: 'Important Notice',
            sec3Lead: 'Transparent',
            sec3Accent: 'Support & Accountability',
            sec3Paragraphs: [
              'PugArch Technology Pvt Ltd provides direct, accountable support for all software platforms and communication infrastructure we operate.',
              'Please include your organization name and relevant reference details when contacting our compliance or technical teams so we can assist you efficiently.',
            ],
            sec3Quote:
              '"Clear communication and responsive support — the foundation of every long-term partnership."',
          },
          privacy: {
            sec1Eyebrow: 'ISO/IEC 27001:2022 & India IT Act',
            sec1Lead: 'Your Privacy &',
            sec1Accent: 'Data Security First',
            sec1Paragraphs: [
              'This Privacy Policy describes how PugArch Technology Pvt Ltd ("we," "us," or "our") collects, uses, stores, and protects your personal information when you use our website, services, and communication platforms.',
              'We collect only the information necessary to deliver our services—such as contact details, organization metadata, and opt-in communication records—and never sell or rent personal data to third parties.',
              'All data processing follows strict ISO/IEC 27001:2022 security controls and applicable Indian data protection regulations.',
            ],
            darkCardLabel: 'Data Controller',
            darkCardTitle: 'PugArch Technology Pvt Ltd',
            darkCardSubtitle: 'Last Updated: February 5, 2026',
            darkCardRows: [
              { label: 'Standard', value: 'ISO/IEC 27001:2022' },
              { label: 'Jurisdiction', value: 'India IT Act & Rules' },
              { label: 'Privacy Desk', value: 'info@pugarch.in' },
              { label: 'Location', value: 'Nagpur, Maharashtra' },
            ],
            lightCardLabel: 'Your Rights & Controls',
            lightCardBullets: [
              '• Access, review, or update your personal data',
              '• Request deletion or opt-out of communications',
              '• End-to-end encrypted data transmission',
              '• Strict purpose-limited data retention',
            ],
            card1Title: 'Data Security',
            card1Body:
              'We implement industry-standard encryption, role-based access controls, and continuous security monitoring to safeguard all user and institutional data against unauthorized access.',
            card2Title: 'WhatsApp & API Privacy',
            card2Body:
              'When interacting via WhatsApp Business API, messages are processed solely for service delivery and support, with full respect for user opt-in consent and Meta platform policies.',
            sec3Eyebrow: 'Governance & Retention',
            sec3Lead: 'Accountable',
            sec3Accent: 'Data Stewardship',
            sec3Paragraphs: [
              'We retain personal information only for as long as necessary to fulfill the purposes outlined in this policy or as required by applicable law.',
              'For any privacy-related requests, data access inquiries, or grievance redressal, please contact our Data Protection Officer at info@pugarch.in.',
            ],
            sec3Quote:
              '"Privacy is not an afterthought — it is engineered into every layer of our platforms."',
          },
          terms: {
            sec1Eyebrow: 'Service Agreement',
            sec1Lead: 'Clear Terms,',
            sec1Accent: 'Reliable Partnerships',
            sec1Paragraphs: [
              'These Terms and Conditions govern your access to and use of the websites, software platforms, APIs, and digital communication services provided by PugArch Technology Pvt Ltd.',
              'By accessing or using our platforms, you agree to comply with these terms, applicable laws, and acceptable use standards.',
              'Our services are designed for authorized organizational, institutional, and enterprise use with clear service-level commitments.',
            ],
            darkCardLabel: 'Legal Framework',
            darkCardTitle: 'PugArch Technology Pvt Ltd',
            darkCardSubtitle: 'Governing Terms of Service',
            darkCardRows: [
              { label: 'Entity', value: 'Private Limited Company' },
              { label: 'Governing Law', value: 'Laws of India' },
              { label: 'Jurisdiction', value: 'Nagpur, Maharashtra' },
              { label: 'Inquiries', value: 'info@pugarch.in' },
            ],
            lightCardLabel: 'Acceptable Use',
            lightCardBullets: [
              '• Authorized organizational & enterprise access only',
              '• Compliance with anti-spam & messaging laws',
              '• Protection of intellectual property & trademarks',
              '• Respect for platform security & rate limits',
            ],
            card1Title: 'Intellectual Property',
            card1Body:
              'All software, architectures, interfaces, and brand assets on our platforms remain the intellectual property of PugArch Technology Pvt Ltd unless explicitly licensed otherwise.',
            card2Title: 'Service Availability',
            card2Body:
              'We strive for high availability and continuous reliability across all hosted platforms, with scheduled maintenance communicated in advance to enterprise clients.',
            sec3Eyebrow: 'Dispute Resolution',
            sec3Lead: 'Fairness &',
            sec3Accent: 'Legal Clarity',
            sec3Paragraphs: [
              'Any disputes arising under these Terms and Conditions shall be governed by the laws of India, with exclusive jurisdiction in the courts of Nagpur, Maharashtra.',
              'We reserve the right to update these terms periodically to reflect service enhancements or regulatory updates.',
            ],
            sec3Quote:
              '"Transparent terms build the confidence required for mission-critical digital operations."',
          },
          'whatsapp-policy': {
            sec1Eyebrow: 'WhatsApp Business Platform Compliance',
            sec1Lead: 'Transparent',
            sec1Accent: 'WhatsApp Communication',
            sec1Paragraphs: [
              'This WhatsApp service is operated by PugArch Technology Pvt Ltd, a private technology service provider, using the official WhatsApp Business Platform API.',
              'We use WhatsApp strictly to deliver service notifications, transactional updates, and authorized support communications to users who have explicitly opted in.',
              'We never send unsolicited promotional broadcasts, and users can opt out at any time by replying STOP or contacting our support team.',
            ],
            darkCardLabel: 'Service Operator',
            darkCardTitle: 'PugArch Technology Pvt Ltd',
            darkCardSubtitle: 'Last Updated: February 5, 2026',
            darkCardRows: [
              { label: 'Type', value: 'Technology Service Provider' },
              { label: 'Office', value: 'Nagpur, Maharashtra - 440027' },
              { label: 'Email', value: 'info@pugarch.in' },
              { label: 'Phone', value: '+91 8180006916' },
            ],
            lightCardLabel: 'User Controls',
            lightCardBullets: [
              '• Explicit opt-in consent required before messaging',
              '• Instant opt-out anytime via STOP or support',
              '• WhatsApp data never sold or shared for marketing',
              '• Full compliance with WhatsApp Business Policies',
            ],
            card1Title: 'Opt-In & Consent',
            card1Body:
              'Messages are sent only after verifiable user consent. Every communication template is pre-approved and purpose-bound to service delivery or support.',
            card2Title: 'Data & Policy Compliance',
            card2Body:
              'All WhatsApp Business API traffic is encrypted in transit and handled in full compliance with Meta WhatsApp Business & Commerce Policies and Indian IT regulations.',
            sec3Eyebrow: 'Support & Opt-Out',
            sec3Lead: 'User-First',
            sec3Accent: 'Messaging Standards',
            sec3Paragraphs: [
              'You retain full control over your messaging preferences. To opt out, report an issue, or request data deletion, reply STOP or email info@pugarch.in.',
              'Our compliance team reviews all messaging workflows regularly to ensure zero-spam, high-trust communication.',
            ],
            sec3Quote:
              '"Respecting user consent is the cornerstone of every message we deliver."',
          },
        };
        const page = EDITORIAL_PAGES[policyType];
        if (policyType === 'privacy') {
          return <PrivacyPolicyView />;
        }
        if (policyType === 'whatsapp-policy') {
          return <WhatsAppPolicyView />;
        }
        if (policyType === 'terms') {
          return <TermsConditionsView onNavigate={onNavigate} />;
        }
        const darkEditorialCard = (
          <article
            data-editorial-card
            className="group relative overflow-hidden h-full rounded-[22px] bg-gradient-to-br from-[#1f0d30] via-[#462066] to-[#7d183b] border border-[#E0506A]/30 p-6 sm:p-7 text-white shadow-[0_16px_40px_-16px_rgba(27,14,40,0.45)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#E0506A]/60 hover:shadow-[0_24px_54px_-16px_rgba(80,40,112,0.5),0_10px_24px_-8px_rgba(184,16,32,0.3)] data-[mobile-focus=true]:-translate-y-1.5 data-[mobile-focus=true]:border-[#E0506A]/60 data-[mobile-focus=true]:shadow-[0_24px_54px_-16px_rgba(80,40,112,0.5),0_10px_24px_-8px_rgba(184,16,32,0.3)]"
          >
            {/* Ambient radial orb */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#E0506A]/25 blur-3xl transition-opacity duration-500 opacity-70 group-hover:opacity-100 group-data-[mobile-focus=true]:opacity-100"
            />

            <div className="relative z-10 h-full flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F3EAF5] backdrop-blur-sm">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#E0506A]" />
                    {page.darkCardLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#F5A3B5] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-[#B81020] group-hover:to-[#E0506A] group-hover:text-white group-hover:border-transparent group-data-[mobile-focus=true]:scale-105 group-data-[mobile-focus=true]:bg-gradient-to-br group-data-[mobile-focus=true]:from-[#B81020] group-data-[mobile-focus=true]:to-[#E0506A] group-data-[mobile-focus=true]:text-white group-data-[mobile-focus=true]:border-transparent"
                  >
                    <Building2 className="w-4.5 h-4.5" />
                  </span>
                </div>

                <div>
                  <h3
                    style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                    className="text-xl sm:text-[1.35rem] font-light tracking-[-0.02em] text-white"
                  >
                    {page.darkCardTitle}
                  </h3>
                  <p className="text-xs text-[#E9DCEB]/80 mt-1">{page.darkCardSubtitle}</p>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                {page.darkCardRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-4 rounded-xl border border-white/12 bg-white/[0.07] px-3.5 py-2.5 text-xs transition-colors duration-200 hover:bg-white/[0.12] hover:border-[#E0506A]/45"
                  >
                    <span className="text-[#E9DCEB]/75 shrink-0">{row.label}</span>
                    <span className="font-medium text-white text-right leading-snug">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        );

        const lightEditorialCard = (
          <article
            data-editorial-card
            className="group relative overflow-hidden h-full rounded-[22px] bg-white border border-[#E6DAE9] p-6 sm:p-7 shadow-[0_1px_2px_rgba(27,14,40,0.03),0_12px_32px_-16px_rgba(80,40,112,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#A574C8]/75 hover:shadow-[0_6px_16px_-4px_rgba(27,14,40,0.06),0_26px_48px_-18px_rgba(80,40,112,0.24)] data-[mobile-focus=true]:-translate-y-1.5 data-[mobile-focus=true]:border-[#A574C8]/75 data-[mobile-focus=true]:shadow-[0_6px_16px_-4px_rgba(27,14,40,0.06),0_26px_48px_-18px_rgba(80,40,112,0.24)]"
          >
            {/* Soft corner ambient hover wash */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 group-data-[mobile-focus=true]:opacity-100 bg-gradient-to-br from-[#A574C8]/25 to-[#502870]/12"
            />

            <div className="relative z-10 h-full flex flex-col space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#E5D7EE] bg-gradient-to-br from-[#F4EEF9] to-[#FBF5F9] text-[#502870] ring-4 ring-[#FBF8FC] transition-all duration-300 group-hover:scale-[1.04] group-hover:border-transparent group-hover:ring-transparent group-hover:from-[#502870] group-hover:via-[#7E1B55] group-hover:to-[#B81020] group-hover:text-white group-hover:shadow-[0_10px_22px_-8px_rgba(80,40,112,0.5)] group-data-[mobile-focus=true]:scale-[1.04] group-data-[mobile-focus=true]:border-transparent group-data-[mobile-focus=true]:ring-transparent group-data-[mobile-focus=true]:from-[#502870] group-data-[mobile-focus=true]:via-[#7E1B55] group-data-[mobile-focus=true]:to-[#B81020] group-data-[mobile-focus=true]:text-white group-data-[mobile-focus=true]:shadow-[0_10px_22px_-8px_rgba(80,40,112,0.5)]"
                  >
                    <Layers className="w-4.5 h-4.5" />
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#F2D9DF] bg-[#FDF4F6] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9E1426]">
                    {page.lightCardLabel}
                  </span>
                </div>
                <span className="text-[10.5px] font-medium text-[#9B8DA4] tabular-nums shrink-0">
                  {String(page.lightCardBullets.length).padStart(2, '0')} items
                </span>
              </div>

              <ul className="space-y-2.5 border-t border-[#F0E8F3] pt-4 text-[13.5px] text-[#2F2138]">
                {page.lightCardBullets.map((b) => {
                  const cleanText = b.replace(/^[•·\-]\s*/, '');
                  return (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 rounded-xl px-2 py-1.5 -mx-2 leading-snug transition-colors duration-200 hover:bg-[#FAF7FC]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md border border-[#E4D6EE] bg-[#F4EEF8] text-[#502870] transition-colors duration-300 group-hover:bg-[#502870]/12 group-hover:border-[#502870]/30 group-data-[mobile-focus=true]:bg-[#502870]/12 group-data-[mobile-focus=true]:border-[#502870]/30"
                      >
                        <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                      </span>
                      <span className="font-medium text-[#2F2138]">{cleanText}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        );

        return (
        <div className="animate-fade-slide-up">
          {/* Section 1: Editorial Layout */}
          <section className="py-8 sm:py-14 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
            {policyType === 'legal-contact' ? (
              <div className="space-y-10 sm:space-y-12">
                {/* Balanced 2-Column Editorial Intro */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-5 space-y-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B81020]">
                      {page.sec1Eyebrow}
                    </p>
                    <h2
                      style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                      className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.02em] leading-[1.15] text-[#1b0e28]"
                    >
                      {page.sec1Lead}{' '}
                      <span className="bg-gradient-to-r from-[#502870] to-[#B81020] bg-clip-text text-transparent font-normal">
                        {page.sec1Accent}
                      </span>
                    </h2>
                    <div className="w-16 h-[2px] rounded-full bg-gradient-to-r from-[#502870] to-[#B81020]" />
                  </div>

                  <div className="lg:col-span-7 space-y-4 text-[#3F434D] text-base leading-relaxed lg:pt-6">
                    {page.sec1Paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>

                {/* Side-by-Side Equal-Width & Equal-Height Office Cards */}
                <div
                  ref={asideCardsRef}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 items-stretch"
                >
                  {darkEditorialCard}
                  {lightEditorialCard}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
                {/* Left Column: Narrative */}
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B81020]">
                    {page.sec1Eyebrow}
                  </p>
                  <h2
                    style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.02em] leading-[1.15] text-[#1b0e28]"
                  >
                    {page.sec1Lead}{' '}
                    <span className="bg-gradient-to-r from-[#502870] to-[#B81020] bg-clip-text text-transparent font-normal">{page.sec1Accent}</span>
                  </h2>
                  <div className="w-16 h-[2px] rounded-full bg-gradient-to-r from-[#502870] to-[#B81020]" />

                  <div className="space-y-5 text-[#3F434D] text-base leading-relaxed pt-2">
                    {page.sec1Paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>

                {/* Right Column: Editorial Profile & Capabilities Cards */}
                <div ref={asideCardsRef} className="lg:col-span-5 space-y-6">
                  {darkEditorialCard}
                  {lightEditorialCard}
                </div>
              </div>
            )}
          </section>

          {/* Section 2: PugArch Brand Dark Band with 2 Side-by-Side Cards */}
          <section className="w-full bg-gradient-to-br from-[#1f0d30] via-[#3c1a59] to-[#261038] py-10 sm:py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
            <div
              ref={visionMissionGridRef}
              className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8"
            >
              <article
                data-vision-card
                className="group relative rounded-[22px] bg-white border border-[#E9DCEB]/80 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.35)] overflow-hidden flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#A574C8]/85 hover:shadow-[0_12px_28px_-6px_rgba(12,6,20,0.45),0_28px_56px_-16px_rgba(165,116,200,0.32)] data-[mobile-focus=true]:-translate-y-1.5 data-[mobile-focus=true]:border-[#A574C8]/85 data-[mobile-focus=true]:shadow-[0_12px_28px_-6px_rgba(12,6,20,0.45),0_28px_56px_-16px_rgba(165,116,200,0.32)]"
              >
                {/* Precision top accent hairline revealed on hover or mobile focus */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 z-20 h-[3px] origin-left scale-x-[0.22] opacity-80 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-hover:opacity-100 group-data-[mobile-focus=true]:scale-x-100 group-data-[mobile-focus=true]:opacity-100 bg-gradient-to-r from-[#502870] via-[#A574C8] to-[#B81020]"
                />
                {/* Soft corner ambient hover wash */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 group-data-[mobile-focus=true]:opacity-100 bg-gradient-to-br from-[#A574C8]/25 to-[#502870]/12"
                />
                <div className="relative z-10 p-8 sm:p-10 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#502870] transition-colors duration-200 group-hover:text-[#7E1B55] group-data-[mobile-focus=true]:text-[#7E1B55]">
                    {page.card1Title}
                  </p>
                  <div className="w-12 group-hover:w-20 group-data-[mobile-focus=true]:w-20 h-[2px] rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                  <p className="text-[#3F434D] text-base leading-relaxed pt-1">
                    {page.card1Body}
                  </p>
                </div>
                <div className="relative z-10 h-3 w-full bg-gradient-to-r from-[#502870] via-[#B81020] to-[#E0506A]" />
              </article>

              <article
                data-vision-card
                className="group relative rounded-[22px] bg-white border border-[#E9DCEB]/80 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.35)] overflow-hidden flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#E0506A]/75 hover:shadow-[0_12px_28px_-6px_rgba(12,6,20,0.45),0_28px_56px_-16px_rgba(224,80,106,0.3)] data-[mobile-focus=true]:-translate-y-1.5 data-[mobile-focus=true]:border-[#E0506A]/75 data-[mobile-focus=true]:shadow-[0_12px_28px_-6px_rgba(12,6,20,0.45),0_28px_56px_-16px_rgba(224,80,106,0.3)]"
              >
                {/* Precision top accent hairline revealed on hover or mobile focus */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 z-20 h-[3px] origin-left scale-x-[0.22] opacity-80 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-hover:opacity-100 group-data-[mobile-focus=true]:scale-x-100 group-data-[mobile-focus=true]:opacity-100 bg-gradient-to-r from-[#B81020] via-[#E0506A] to-[#502870]"
                />
                {/* Soft corner ambient hover wash */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 group-data-[mobile-focus=true]:opacity-100 bg-gradient-to-br from-[#E0506A]/22 to-[#B81020]/10"
                />
                <div className="relative z-10 p-8 sm:p-10 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#502870] transition-colors duration-200 group-hover:text-[#B81020] group-data-[mobile-focus=true]:text-[#B81020]">
                    {page.card2Title}
                  </p>
                  <div className="w-12 group-hover:w-20 group-data-[mobile-focus=true]:w-20 h-[2px] rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                  <p className="text-[#3F434D] text-base leading-relaxed pt-1">
                    {page.card2Body}
                  </p>
                </div>
                <div className="relative z-10 h-3 w-full bg-gradient-to-r from-[#502870] via-[#B81020] to-[#E0506A]" />
              </article>
            </div>
          </section>

          {/* Section 3: Centered Editorial Section */}
          <section className="py-10 sm:py-14 lg:py-20 pb-14 sm:pb-20 lg:pb-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center space-y-5 lg:space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B81020]">
              {page.sec3Eyebrow}
            </p>
            <h2
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-3xl sm:text-4xl font-light tracking-[-0.02em] text-[#1b0e28]"
            >
              {page.sec3Lead} <span className="bg-gradient-to-r from-[#502870] to-[#B81020] bg-clip-text text-transparent font-normal">{page.sec3Accent}</span>
            </h2>
            <div className="space-y-4 text-[#3F434D] text-sm sm:text-base leading-relaxed pt-2">
              {page.sec3Paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <blockquote className="pt-4 inline-flex items-center gap-3 text-left border-l-2 border-[#B81020] pl-4 text-sm italic text-[#3F434D]">
              {page.sec3Quote}
            </blockquote>
          </section>
        </div>
        );
      })()}
      {false && (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Legal & Compliance Quick Switcher */}
        <div
          className="flex flex-wrap gap-1.5 p-1.5 bg-[#FFFFFF]/90 backdrop-blur-md border border-[#E9DCEB] rounded-2xl mb-8 w-full sm:w-fit shadow-(--shadow-soft)"
          role="tablist"
          aria-label="Legal and compliance documents"
        >
          {(
            [
              { id: 'legal-about', label: 'About Us' },
              { id: 'legal-contact', label: 'Contact' },
              { id: 'privacy', label: 'Privacy Policy' },
              { id: 'terms', label: 'Terms & Conditions' },
              { id: 'whatsapp-policy', label: 'WhatsApp Policy' },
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
                  ? 'bg-[#B81020] text-[#FFFFFF] shadow-sm'
                  : 'text-[#3F434D] hover:text-[#111315] hover:bg-[#F7F3F5]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="w-full">
          {/* Main Readable Policy Column */}
          <div ref={articleRef} className="min-w-0">

      {false && (
          <article className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch animate-fade-slide-up [&>.legal-hero-card]:lg:col-span-2">
            <header className="legal-hero-card">
              <div className="legal-hero-bar" />
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3F5] border border-[#E9DCEB] text-xs font-mono font-semibold text-[#B81020] tracking-wide">
                    <Building2 className="w-3.5 h-3.5" />
                    Legal &amp; Compliance · Corporate Profile
                  </span>
                  <h1
                    style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
                    className="font-extrabold text-3xl sm:text-4xl text-[#111315] mt-3.5 tracking-[-0.03em]"
                  >
                    About PugArch{' '}
                    <span className="font-script font-bold text-[#B81020] text-[1.14em] leading-[0.88] inline-block pr-1">
                      Technology.
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base text-[#3F434D] mt-2 max-w-[65ch]">
                    Empowering Organizations with Cutting-Edge Digital Communication Solutions
                  </p>
                </div>

                {/* Executive Credentials Strip */}
                <div className="pt-4 border-t border-[#E9DCEB] flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3F5] border border-[#E9DCEB] text-xs font-mono font-semibold text-[#111315]">
                    <Scale className="w-3.5 h-3.5 text-[#B81020]" />
                    Companies Act, 2013 Registered
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3F5] border border-[#E9DCEB] text-xs font-mono font-semibold text-[#111315]">
                    <Shield className="w-3.5 h-3.5 text-[#B81020]" />
                    ISO 9001 · 20000-1 · 27001
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3F5] border border-[#E9DCEB] text-xs font-mono font-semibold text-[#3F434D]">
                    <MapPin className="w-3.5 h-3.5 text-[#B81020]" />
                    Nagpur HQ · Mumbai
                  </span>
                </div>
              </div>
            </header>

            <div className="policy-doc">
              {/* Who We Are */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-[#111315]">
                  Who We Are
                </h2>
                <p>
                  <strong className="text-[#111315]">PugArch Technology Pvt Ltd</strong> is a registered
                  technology services and software platform provider incorporated under the Companies Act,
                  2013. We specialize in developing and deploying advanced digital communication platforms
                  that enable seamless, secure, and efficient communication for organizations across various
                  sectors.
                </p>
                <p>
                  Our expertise lies in integrating modern messaging technologies, including WhatsApp Business
                  APIs, SMS gateways, email automation, and custom communication solutions. We serve as a
                  technology enabler, providing the infrastructure and tools that organizations need to
                  connect with their stakeholders effectively.
                </p>
                <p>
                  With a strong foundation in software development, cloud computing, and API integration,
                  PugArch Technology has established itself as a trusted partner for businesses, educational
                  institutions, and public sector organizations seeking reliable communication solutions.
                </p>
              </section>

              {/* Our Core Services */}
              <section className="space-y-4">
                <h2 className="font-display font-bold text-lg text-[#111315]">
                  Our Core Services
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="legal-subcard p-5 space-y-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#B81020]/10 text-[#B81020] border border-[#B81020]/15 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-[#111315] !mt-1 !mb-0">
                      WhatsApp Business API Integration
                    </h3>
                    <p className="text-xs text-[#3F434D] leading-relaxed">
                      Official WhatsApp Cloud API integration for transactional notifications, customer
                      support, and opt-in based communication.
                    </p>
                  </div>

                  <div className="legal-subcard p-5 space-y-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F7F3F5] text-[#7C5C3E] border border-[#E9DCEB] flex items-center justify-center">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-[#111315] !mt-1 !mb-0">
                      Custom Software Development
                    </h3>
                    <p className="text-xs text-[#3F434D] leading-relaxed">
                      Tailored software solutions including web applications, mobile apps, and enterprise
                      platforms designed to meet specific organizational needs.
                    </p>
                  </div>

                  <div className="legal-subcard p-5 space-y-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#B81020]/10 text-[#B81020] border border-[#B81020]/15 flex items-center justify-center">
                      <Layers className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-[#111315] !mt-1 !mb-0">
                      Digital Communication Platforms
                    </h3>
                    <p className="text-xs text-[#3F434D] leading-relaxed">
                      Multi-channel communication systems integrating SMS, email, push notifications, and
                      messaging APIs for unified stakeholder engagement.
                    </p>
                  </div>
                </div>
              </section>

              {/* Important Clarification */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-[#111315] flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#9A6B3B] shrink-0" />
                  Important Clarification
                </h2>
                <p className="font-semibold text-[#111315]">
                  PugArch Technology Pvt Ltd is a private technology service provider and is NOT a government
                  authority, government department, or public sector undertaking.
                </p>
                <p>
                  We provide technology platforms and communication services that may be utilized by
                  government departments, public authorities, educational institutions, and private
                  organizations. However, we do not represent, impersonate, or act on behalf of any
                  government body unless explicitly authorized through formal agreements.
                </p>
                <p>
                  Our role is strictly limited to providing technology infrastructure and software services.
                  We do not issue official government decisions, certificates, licenses, or any form of
                  governmental authorization.
                </p>
                <div className="rounded-2xl border border-[#DFD1C0] border-l-4 border-l-[#A574C8] bg-[#F7F3F5] p-4 text-xs sm:text-sm font-semibold text-[#111315]">
                  Disclaimer: We are a technology service provider and do not represent any government
                  authority unless explicitly authorized through documented legal agreements.
                </div>
              </section>

              {/* Company Information */}
              <section className="space-y-4">
                <h2 className="font-display font-bold text-lg text-[#111315]">
                  Company Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="legal-subcard p-5 space-y-2.5">
                    <div className="flex items-center gap-2 font-display font-bold text-[#111315]">
                      <Building2 className="w-4 h-4 text-[#B81020]" />
                      Legal Entity
                    </div>
                    <div className="space-y-1.5 text-[#3F434D] text-xs">
                      <div><strong className="text-[#111315]">Company Name:</strong> PugArch Technology Pvt Ltd</div>
                      <div><strong className="text-[#111315]">Type:</strong> Private Limited Company</div>
                      <div><strong className="text-[#111315]">Incorporation:</strong> Registered under the Companies Act, 2013</div>
                      <div><strong className="text-[#111315]">Industry:</strong> Information Technology &amp; Software Services</div>
                    </div>
                  </div>

                  <div className="legal-subcard p-5 space-y-2.5">
                    <div className="flex items-center gap-2 font-display font-bold text-[#111315]">
                      <MapPin className="w-4 h-4 text-[#B81020]" />
                      Registered Office
                    </div>
                    <p className="text-xs text-[#3F434D] leading-relaxed">
                      L-18 LIG Mahada Colony,<br />
                      Laxman Nagar, Manewada,<br />
                      Nagpur, Maharashtra - 440027<br />
                      India
                    </p>
                  </div>

                  <div className="legal-subcard p-5 space-y-2.5">
                    <div className="flex items-center gap-2 font-display font-bold text-[#111315]">
                      <MapPin className="w-4 h-4 text-[#7C5C3E]" />
                      Branch Office
                    </div>
                    <p className="text-xs text-[#3F434D] leading-relaxed">
                      Off No. 128, 1st Floor,<br />
                      Raghuleela Mega Mall,<br />
                      Boraspada Road, Behind Poisar Bus Depot,<br />
                      Kandivali (W), Mumbai - 400067,<br />
                      Maharashtra, India
                    </p>
                  </div>

                  <div className="legal-subcard p-5 space-y-2.5">
                    <div className="flex items-center gap-2 font-display font-bold text-[#111315]">
                      <Mail className="w-4 h-4 text-[#B81020]" />
                      Contact Information
                    </div>
                    <div className="space-y-1.5 text-xs text-[#3F434D]">
                      <div>
                        <strong className="text-[#111315]">Email:</strong>{' '}
                        <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold hover:underline">
                          info@pugarch.in
                        </a>
                      </div>
                      <div>
                        <strong className="text-[#111315]">Phone:</strong>{' '}
                        <a href="tel:+918180006916" className="font-mono font-semibold text-[#111315] hover:text-[#B81020]">
                          +91 8180006916
                        </a>
                      </div>
                      <div>
                        <strong className="text-[#111315]">Website:</strong>{' '}
                        <a href="https://www.pugarch.in" target="_blank" rel="noreferrer" className="text-[#B81020] font-semibold hover:underline">
                          www.pugarch.in
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Our Mission & Our Vision */}
              <section className="space-y-4">
                <h2 className="font-display font-bold text-lg text-[#111315]">
                  Our Mission &amp; Vision
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="legal-callout-purple p-5 space-y-2">
                    <div className="flex items-center gap-2 font-display font-bold text-base text-[#B81020]">
                      <Target className="w-4 h-4" />
                      Our Mission
                    </div>
                    <p className="text-xs sm:text-sm text-[#3F434D] leading-relaxed">
                      To empower organizations with innovative, secure, and scalable digital communication
                      solutions that enhance stakeholder engagement, improve operational efficiency, and drive
                      digital transformation across sectors.
                    </p>
                  </div>

                  <div className="legal-subcard p-5 space-y-2 border-l-4 border-l-[#A574C8]">
                    <div className="flex items-center gap-2 font-display font-bold text-base text-[#7C5C3E]">
                      <Eye className="w-4 h-4" />
                      Our Vision
                    </div>
                    <p className="text-xs sm:text-sm text-[#3F434D] leading-relaxed">
                      To be India&apos;s most trusted technology partner for digital communication platforms,
                      recognized for our commitment to innovation, compliance, data security, and customer
                      success.
                    </p>
                  </div>
                </div>
              </section>

              {/* Compliance & Standards */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-[#111315]">
                  Compliance &amp; Standards
                </h2>
                <p>
                  PugArch Technology is committed to maintaining the highest standards of compliance, data
                  protection, and ethical business practices. Our operations adhere to:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Information Technology Act, 2000 and IT (Amendment) Act, 2008</li>
                  <li>WhatsApp Business Policy and Commerce Policy</li>
                  <li>Meta Business Platform Terms and Policies</li>
                  <li>Data Protection and Privacy Regulations</li>
                  <li>Industry best practices for software development and API integration</li>
                </ul>
                <p className="pt-3 border-t border-[#E9DCEB] text-[#3F434D] text-sm">
                  We maintain transparent operations, clear communication with our clients, and strict
                  adherence to platform policies to ensure sustainable and compliant service delivery.
                </p>
              </section>
            </div>
          </article>
        )}

        {policyType === 'legal-contact' && (
          <article className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch animate-fade-slide-up [&>.legal-hero-card]:lg:col-span-2">
            <header className="legal-hero-card">
              <div className="legal-hero-bar" />
              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF2F3] border border-[#B81020]/15 text-xs font-semibold text-[#B81020] tracking-wide">
                  <Mail className="w-3.5 h-3.5" />
                  Legal &amp; Compliance · Support &amp; Offices
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 tracking-tight">
                  Contact Us
                </h1>
                <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-[65ch]">
                  We&apos;re here to help. Reach out to us for any inquiries about our technology services
                  and solutions.
                </p>
              </div>
            </header>

            <div className="policy-doc">
              {/* Office Locations */}
              <section className="space-y-4">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  Office Locations
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="legal-subcard p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-display font-bold text-base text-slate-900">
                        <div className="w-8 h-8 rounded-lg bg-[#F5F0F9] text-[#B81020] flex items-center justify-center">
                          <MapPin className="w-4 h-4" />
                        </div>
                        Registered Office
                      </div>
                      <span className="text-xs font-mono text-slate-500">Nagpur, Maharashtra</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-900 pt-1">
                      PugArch Technology Pvt Ltd
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      L-18 LIG Mahada Colony,<br />
                      Laxman Nagar, Manewada,<br />
                      Nagpur, Maharashtra - 440027<br />
                      India
                    </p>
                  </div>

                  <div className="legal-subcard p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-display font-bold text-base text-slate-900">
                        <div className="w-8 h-8 rounded-lg bg-[#FDF2F3] text-[#B81020] flex items-center justify-center">
                          <MapPin className="w-4 h-4" />
                        </div>
                        Branch Office
                      </div>
                      <span className="text-xs font-mono text-slate-500">Mumbai, Maharashtra</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-900 pt-1">
                      PugArch Technology Pvt Ltd
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Off No. 128, 1st Floor,<br />
                      Raghuleela Mega Mall,<br />
                      Boraspada Road, Behind Poisar Bus Depot,<br />
                      Kandivali (W), Mumbai - 400067,<br />
                      Maharashtra, India
                    </p>
                  </div>
                </div>
              </section>

              {/* Direct Contact Channels */}
              <section className="space-y-4">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  Direct Contact Channels
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="legal-subcard p-5 space-y-1.5">
                    <div className="w-9 h-9 rounded-xl bg-[#F5F0F9] text-[#B81020] flex items-center justify-center mb-2">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="font-display font-bold text-sm text-slate-900">Email Us</div>
                    <a
                      href="mailto:info@pugarch.in"
                      className="font-mono font-semibold text-xs text-[#B81020] hover:underline block"
                    >
                      info@pugarch.in
                    </a>
                    <div className="text-xs text-slate-500">General inquiries and support</div>
                  </div>

                  <div className="legal-subcard p-5 space-y-1.5">
                    <div className="w-9 h-9 rounded-xl bg-[#FDF2F3] text-[#B81020] flex items-center justify-center mb-2">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="font-display font-bold text-sm text-slate-900">Call Us</div>
                    <a
                      href="tel:+918180006916"
                      className="font-mono font-semibold text-xs text-slate-900 hover:text-[#B81020] block tabular-nums"
                    >
                      +91 8180006916
                    </a>
                    <div className="text-xs text-slate-500">Monday to Saturday, 10 AM - 6 PM IST</div>
                  </div>

                  <div className="legal-subcard p-5 space-y-1.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="font-display font-bold text-sm text-slate-900">Business Hours</div>
                    <div className="font-mono font-semibold text-xs text-emerald-700 tabular-nums">
                      Mon - Sat: 10:00 AM - 6:00 PM
                    </div>
                    <div className="text-xs text-slate-500">Indian Standard Time (IST)</div>
                  </div>
                </div>
              </section>

              {/* Get Support */}
              <section className="space-y-4">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  Get Support
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="legal-subcard p-5 space-y-2">
                    <h3 className="font-display font-bold text-sm text-slate-900 !mt-0 !mb-0">
                      Technical Support
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      For technical assistance with our platforms, API integrations, or service-related
                      queries, please contact us via email with detailed information about your issue.
                    </p>
                    <a
                      href="mailto:info@pugarch.in"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#B81020] hover:underline pt-1"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      info@pugarch.in
                    </a>
                  </div>

                  <div className="legal-subcard p-5 space-y-2">
                    <h3 className="font-display font-bold text-sm text-slate-900 !mt-0 !mb-0">
                      Business Inquiries
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      For partnership opportunities, enterprise solutions, or general business inquiries,
                      reach out to our business development team.
                    </p>
                    <a
                      href="tel:+918180006916"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-900 hover:text-[#B81020] pt-1 tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      +91 8180006916
                    </a>
                  </div>
                </div>
              </section>

              {/* Important Notice */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                  Important Notice
                </h2>
                <div className="legal-callout-amber p-5 space-y-2">
                  <p className="text-sm font-semibold text-amber-950">
                    PugArch Technology Pvt Ltd is a private technology service provider. We are NOT a
                    government authority or government department.
                  </p>
                  <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
                    If you are seeking government services, official certificates, licenses, or governmental
                    assistance, please contact the relevant government department directly. We provide
                    technology platforms and software services only.
                  </p>
                </div>
                <p className="text-xs text-slate-600 pt-1">
                  For WhatsApp-related inquiries, please refer to our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('whatsapp-policy')}
                    className="text-[#B81020] font-semibold underline cursor-pointer hover:text-[#B81020]"
                  >
                    WhatsApp Usage Policy
                  </button>{' '}
                  page.
                </p>
              </section>

              {/* We Value Your Time */}
              <section className="text-center space-y-2.5 bg-gradient-to-br from-[#F5F0F9]/70 via-white to-[#FDF2F3]/70">
                <h2 className="font-display font-bold text-lg text-slate-900 flex items-center justify-center gap-2 !border-b-0 !pb-0 !mb-1">
                  <Send className="w-4 h-4 text-[#B81020]" />
                  We Value Your Time
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mx-auto leading-relaxed">
                  Our team strives to respond to all inquiries within 24-48 business hours. For urgent
                  technical issues affecting active services, please mention &ldquo;URGENT&rdquo; in your
                  email subject line.
                </p>
              </section>
            </div>
          </article>
        )}

        {policyType === 'terms' && (
          <article className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch animate-fade-slide-up [&>.legal-hero-card]:lg:col-span-2">
            <header className="legal-hero-card">
              <div className="legal-hero-bar" />
              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F0F9] border border-[#B81020]/15 text-xs font-semibold text-[#B81020] tracking-wide">
                  <Scale className="w-3.5 h-3.5" />
                  Legal Governance · Last Updated: February 5, 2026
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 tracking-tight">
                  Terms &amp; Conditions
                </h1>
                <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-[65ch]">
                  Please read these terms carefully before using our services
                </p>
              </div>
            </header>

            <div className="policy-doc">
              {/* 1. Introduction and Acceptance */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  1. Introduction and Acceptance
                </h2>
                <p>
                  These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the
                  services, website, and platforms provided by{' '}
                  <strong className="text-slate-900">PugArch Technology Pvt Ltd</strong>{' '}
                  (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;).
                </p>
                <p>
                  By accessing or using our services, you agree to be bound by these Terms. If you do not
                  agree with any part of these Terms, you must not use our services.
                </p>
                <div className="legal-subcard p-4 sm:p-5 text-xs space-y-1">
                  <div className="font-mono font-semibold text-slate-900">Company Information:</div>
                  <div className="text-slate-700 font-medium">PugArch Technology Pvt Ltd</div>
                  <div className="text-slate-600">
                    L-18 LIG Mahada Colony, Laxman Nagar, Manewada, Nagpur, Maharashtra - 440027, India
                  </div>
                  <div className="text-slate-600">
                    Email:{' '}
                    <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold underline">
                      info@pugarch.in
                    </a>{' '}
                    | Phone:{' '}
                    <a href="tel:+918180006916" className="font-mono font-semibold text-slate-900">
                      +91 8180006916
                    </a>
                  </div>
                </div>
              </section>

              {/* 2. Definitions */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  2. Definitions
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong className="text-slate-900">&ldquo;Services&rdquo;</strong> refers to all
                    technology services, platforms, APIs, software, and communication tools provided by
                    PugArch Technology.
                  </li>
                  <li>
                    <strong className="text-slate-900">&ldquo;User&rdquo;</strong> refers to any individual
                    or organization accessing or using our services.
                  </li>
                  <li>
                    <strong className="text-slate-900">&ldquo;Platform&rdquo;</strong> refers to our
                    website, web applications, mobile applications, and related infrastructure.
                  </li>
                  <li>
                    <strong className="text-slate-900">&ldquo;Third-Party Platforms&rdquo;</strong> refers
                    to external services we integrate with, including WhatsApp Business API, SMS gateways, and
                    other communication channels.
                  </li>
                </ul>
              </section>

              {/* 3. Service Description */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  3. Service Description
                </h2>
                <p>PugArch Technology provides technology services including but not limited to:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>WhatsApp Business API integration and messaging services</li>
                  <li>Custom software development and web applications</li>
                  <li>Digital communication platforms (SMS, email, push notifications)</li>
                  <li>API integration and automation solutions</li>
                  <li>Cloud-based software services</li>
                </ul>
                <div className="legal-callout-amber p-4 sm:p-5 space-y-1.5 mt-3">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-amber-900">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    Important Clarification
                  </div>
                  <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                    PugArch Technology is a private technology service provider and is NOT a government
                    authority, government department, or public sector organization. We provide technology
                    platforms that may be used by various organizations, including government departments,
                    but we do not represent or act on behalf of any government body unless explicitly
                    authorized.
                  </p>
                </div>
              </section>

              {/* 4. Third-Party Platform Disclaimer */}
              <section className="space-y-4">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  4. Third-Party Platform Disclaimer
                </h2>
                <div className="legal-callout-purple p-4 space-y-1">
                  <div className="font-display font-bold text-sm text-[#B81020]">
                    Mandatory Third-Party Platform Clause
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700">
                    Our platform facilitates communication using third-party messaging platforms and does not
                    control their policies or availability.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    4.1 WhatsApp Business API
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong className="text-slate-900">Ownership:</strong> WhatsApp is owned and operated
                      by Meta Platforms, Inc. We are an authorized user of WhatsApp Business APIs.
                    </li>
                    <li>
                      <strong className="text-slate-900">Governing Policies:</strong> All WhatsApp
                      communications are subject to WhatsApp&apos;s Terms of Service, Business Policy, and
                      Commerce Policy.
                    </li>
                    <li>
                      <strong className="text-slate-900">No Affiliation:</strong> We are not affiliated with,
                      endorsed by, or representing Meta Platforms, Inc. or WhatsApp.
                    </li>
                    <li>
                      <strong className="text-slate-900">Service Availability:</strong> WhatsApp service
                      availability, features, and policies are controlled by Meta. We are not responsible for
                      changes, interruptions, or discontinuation of WhatsApp services.
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    4.2 Other Third-Party Services
                  </h3>
                  <p>
                    We integrate with various third-party services (SMS gateways, email providers, cloud
                    platforms). We are not responsible for:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Third-party service outages, policy changes, or discontinuation</li>
                    <li>Data handling practices of third-party platforms (governed by their privacy policies)</li>
                    <li>Pricing changes or service modifications by third-party providers</li>
                    <li>Compliance violations by third-party platforms</li>
                  </ul>
                </div>
              </section>

              {/* 5. User Obligations and Acceptable Use */}
              <section className="space-y-4">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  5. User Obligations and Acceptable Use
                </h2>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    5.1 Account Responsibilities
                  </h3>
                  <p>Users are responsible for:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Maintaining the confidentiality of account credentials</li>
                    <li>All activities conducted under their account</li>
                    <li>Ensuring authorized use of services</li>
                    <li>Promptly notifying us of any unauthorized access</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    5.2 Prohibited Activities
                  </h3>
                  <p>Users must NOT:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Send spam, unsolicited messages, or promotional content via WhatsApp without explicit user consent</li>
                    <li>Violate WhatsApp Business Policy, Commerce Policy, or any third-party platform policies</li>
                    <li>Impersonate any person, organization, or government authority</li>
                    <li>Use services for illegal activities, fraud, or malicious purposes</li>
                    <li>Attempt to gain unauthorized access to our systems or other users&apos; data</li>
                    <li>Reverse engineer, decompile, or modify our software</li>
                    <li>Transmit viruses, malware, or harmful code</li>
                    <li>Violate intellectual property rights</li>
                    <li>Harass, abuse, or harm others through our platform</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    5.3 WhatsApp-Specific Obligations
                  </h3>
                  <p>When using WhatsApp services through our platform, users must:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Obtain explicit opt-in consent before sending WhatsApp messages</li>
                    <li>Provide clear opt-out mechanisms (e.g., &ldquo;Reply STOP to unsubscribe&rdquo;)</li>
                    <li>Use WhatsApp only for transactional, service-related, or opt-in based communication</li>
                    <li>Not send promotional or marketing messages unless explicitly permitted by WhatsApp policies</li>
                    <li>Comply with all WhatsApp Business Policy requirements</li>
                    <li>Respect user privacy and data protection regulations</li>
                  </ul>
                </div>
              </section>

              {/* 6. Intellectual Property Rights */}
              <section className="space-y-4">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  6. Intellectual Property Rights
                </h2>
                <p>
                  All content, software, code, designs, logos, trademarks, and materials on our platform are
                  the intellectual property of PugArch Technology Pvt Ltd or our licensors, protected by
                  copyright, trademark, and other intellectual property laws.
                </p>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    6.1 License Grant
                  </h3>
                  <p>
                    We grant you a limited, non-exclusive, non-transferable, revocable license to use our
                    services for their intended purpose. This license does not include rights to:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Reproduce, distribute, or create derivative works</li>
                    <li>Sell, rent, lease, or sublicense our services</li>
                    <li>Remove or modify proprietary notices</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">
                    6.2 User Content
                  </h3>
                  <p>
                    You retain ownership of content you submit through our platform. By submitting content,
                    you grant us a license to use, store, and process it solely for service delivery purposes.
                  </p>
                </div>
              </section>

              {/* 7. Payment and Billing */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  7. Payment and Billing
                </h2>
                <p>If you subscribe to paid services:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong className="text-slate-900">Fees:</strong> You agree to pay all applicable fees as per the pricing plan selected</li>
                  <li><strong className="text-slate-900">Billing Cycle:</strong> Fees are billed in advance on a monthly, quarterly, or annual basis as specified</li>
                  <li><strong className="text-slate-900">Payment Methods:</strong> Accepted payment methods will be specified during checkout</li>
                  <li><strong className="text-slate-900">Late Payments:</strong> Late payments may result in service suspension or termination</li>
                  <li><strong className="text-slate-900">Refunds:</strong> Refund policies are specified in individual service agreements</li>
                  <li><strong className="text-slate-900">Price Changes:</strong> We reserve the right to modify pricing with 30 days&apos; notice</li>
                </ul>
              </section>

              {/* 8. Service Availability and Modifications */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  8. Service Availability and Modifications
                </h2>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">8.1 Availability</h3>
                  <p>
                    We strive to maintain high service availability but do not guarantee uninterrupted or
                    error-free service. Scheduled maintenance will be communicated in advance when possible.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">8.2 Modifications</h3>
                  <p>
                    We reserve the right to modify, suspend, or discontinue any aspect of our services at any
                    time, with or without notice. We will make reasonable efforts to notify users of
                    significant changes.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">8.3 Third-Party Dependencies</h3>
                  <p>
                    Service availability may be affected by third-party platform changes (WhatsApp, SMS
                    providers, cloud services). We are not liable for disruptions caused by third-party
                    services.
                  </p>
                </div>
              </section>

              {/* 9. Limitation of Liability */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#B81020] shrink-0" />
                  9. Limitation of Liability
                </h2>
                <p className="font-semibold text-xs tracking-wide uppercase text-slate-900">
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>PugArch Technology shall not be liable for any indirect, incidental, special, consequential, or punitive damages</li>
                  <li>Our total liability for any claim shall not exceed the amount paid by you for services in the 12 months preceding the claim</li>
                  <li>We are not responsible for data loss, business interruption, or lost profits</li>
                  <li>We are not liable for third-party platform failures, policy changes, or service interruptions</li>
                  <li>We do not guarantee specific outcomes or results from using our services</li>
                </ul>
                <p className="pt-2 border-t border-slate-100 text-xs text-slate-500">
                  Some jurisdictions do not allow limitation of liability for certain damages. In such cases,
                  our liability shall be limited to the maximum extent permitted by law.
                </p>
              </section>

              {/* 10. Indemnification */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  10. Indemnification
                </h2>
                <p>
                  You agree to indemnify, defend, and hold harmless PugArch Technology, its officers,
                  directors, employees, and agents from any claims, damages, losses, liabilities, and
                  expenses (including legal fees) arising from:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Your use or misuse of our services</li>
                  <li>Violation of these Terms or applicable laws</li>
                  <li>Violation of third-party rights (intellectual property, privacy, etc.)</li>
                  <li>Content you submit or transmit through our platform</li>
                  <li>Unauthorized use of your account</li>
                </ul>
              </section>

              {/* 11. Data Protection and Privacy */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  11. Data Protection and Privacy
                </h2>
                <p>
                  Your use of our services is also governed by our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('privacy')}
                    className="text-emerald-700 font-semibold underline cursor-pointer hover:text-emerald-800"
                  >
                    Privacy Policy
                  </button>
                  , which describes how we collect, use, and protect your personal information.
                </p>
                <p>By using our services, you consent to our data practices as described in the Privacy Policy.</p>
              </section>

              {/* 12. Termination */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  12. Termination
                </h2>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">12.1 By User</h3>
                  <p>
                    You may terminate your account at any time by contacting us at{' '}
                    <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold underline">
                      info@pugarch.in
                    </a>
                    . Paid subscriptions may be subject to refund policies specified in your service
                    agreement.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">12.2 By Company</h3>
                  <p>We reserve the right to suspend or terminate your access to services immediately, without notice, for:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Violation of these Terms</li>
                    <li>Fraudulent or illegal activities</li>
                    <li>Non-payment of fees</li>
                    <li>Abuse of services or harm to other users</li>
                    <li>Violation of third-party platform policies (WhatsApp, etc.)</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">12.3 Effect of Termination</h3>
                  <p>
                    Upon termination, your right to use services ceases immediately. We may delete your data
                    after a reasonable retention period, subject to legal requirements.
                  </p>
                </div>
              </section>

              {/* 13. Governing Law and Dispute Resolution */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  13. Governing Law and Dispute Resolution
                </h2>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">13.1 Governing Law</h3>
                  <p>
                    These Terms shall be governed by and construed in accordance with the laws of India,
                    without regard to conflict of law principles.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">13.2 Jurisdiction</h3>
                  <p>
                    Any disputes arising from these Terms or use of services shall be subject to the exclusive
                    jurisdiction of courts in <strong className="text-slate-900">Nagpur, Maharashtra, India</strong>.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">13.3 Dispute Resolution</h3>
                  <p>
                    Before initiating legal proceedings, parties agree to attempt good-faith resolution
                    through negotiation. If unresolved within 30 days, either party may pursue legal remedies.
                  </p>
                </div>
              </section>

              {/* 14. Miscellaneous Provisions */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  14. Miscellaneous Provisions
                </h2>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">14.1 Entire Agreement</h3>
                  <p>
                    These Terms, together with our Privacy Policy and any service-specific agreements,
                    constitute the entire agreement between you and PugArch Technology.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">14.2 Severability</h3>
                  <p>
                    If any provision of these Terms is found to be unenforceable, the remaining provisions
                    shall remain in full effect.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">14.3 Waiver</h3>
                  <p>Failure to enforce any provision does not constitute a waiver of that provision.</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">14.4 Assignment</h3>
                  <p>
                    You may not assign or transfer these Terms without our written consent. We may assign our
                    rights and obligations without restriction.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-sm text-slate-900">14.5 Force Majeure</h3>
                  <p>
                    We are not liable for delays or failures due to circumstances beyond our reasonable
                    control (natural disasters, government actions, pandemics, third-party service outages,
                    etc.).
                  </p>
                </div>
              </section>

              {/* 15. Changes to Terms */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  15. Changes to Terms
                </h2>
                <p>
                  We reserve the right to modify these Terms at any time. Changes will be effective upon
                  posting to our website with an updated &ldquo;Last Modified&rdquo; date.
                </p>
                <p>Significant changes will be communicated via:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Email notification to registered users</li>
                  <li>Prominent notice on our website</li>
                  <li>In-app notifications (where applicable)</li>
                </ul>
                <p>
                  Continued use of services after changes constitutes acceptance of the modified Terms. If
                  you do not agree with changes, you must discontinue use of services.
                </p>
              </section>

              {/* 16. Contact Information */}
              <section className="space-y-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  16. Contact Information
                </h2>
                <p>For questions, concerns, or clarifications regarding these Terms, please contact us:</p>
                <div className="legal-subcard p-5 space-y-1.5 text-xs">
                  <div className="font-display font-bold text-sm text-slate-900">
                    PugArch Technology Pvt Ltd
                  </div>
                  <div className="text-slate-700">
                    L-18 LIG Mahada Colony, Laxman Nagar, Manewada<br />
                    Nagpur, Maharashtra - 440027, India
                  </div>
                  <div className="pt-1 flex flex-wrap gap-x-5 gap-y-1">
                    <span>
                      Email:{' '}
                      <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold underline">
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
                        className="text-[#B81020] font-semibold underline"
                      >
                        www.pugarch.in
                      </a>
                    </span>
                  </div>
                </div>
              </section>

              {/* Acknowledgment */}
              <section className="legal-callout-emerald p-5 sm:p-6 space-y-2">
                <h2 className="font-display font-bold text-lg text-emerald-900 flex items-center gap-2 !border-b-0 !pb-0 !mb-1">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  Acknowledgment
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-emerald-950 tracking-wide">
                  BY USING OUR SERVICES, YOU ACKNOWLEDGE THAT YOU HAVE READ, UNDERSTOOD, AND AGREE TO BE
                  BOUND BY THESE TERMS AND CONDITIONS.
                </p>
              </section>
            </div>
          </article>
        )}

        {policyType === 'privacy' && (
          <article className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch animate-fade-slide-up [&>.legal-hero-card]:lg:col-span-2">
            <header className="legal-hero-card">
              <div className="legal-hero-bar" />
              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF2F3] border border-[#B81020]/15 text-xs font-semibold text-[#B81020] tracking-wide">
                  <Shield className="w-3.5 h-3.5" />
                  ISO/IEC 27001:2022 &amp; India IT Act · Last Updated: February 5, 2026
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 tracking-tight">
                  Privacy Policy
                </h1>
                <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-[65ch]">
                  Your privacy and data security are our top priorities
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
                    <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold underline">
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
                  <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold underline">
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
                      <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold underline">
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
          <article className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch animate-fade-slide-up [&>.legal-hero-card]:lg:col-span-2">
            <header className="legal-hero-card">
              <div className="legal-hero-bar-emerald" />
              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700 tracking-wide">
                  <MessageSquare className="w-3.5 h-3.5" />
                  WhatsApp Business Platform Compliance · Last Updated: February 5, 2026
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 tracking-tight">
                  WhatsApp Usage Policy
                </h1>
                <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-[65ch]">
                  Transparent information about how we use WhatsApp Business API to communicate with you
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
                  <div className="font-mono font-semibold text-[#B81020]">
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
                      <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold underline">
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
                      <div className="font-mono font-bold text-[#B81020]">
                        Prohibited · Promotional or Marketing Messages
                      </div>
                      <p className="text-slate-700">
                        No unsolicited advertisements, sales promotions, or marketing campaigns
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/60 space-y-1 h-full">
                      <div className="font-mono font-bold text-[#B81020]">
                        Prohibited · Spam or Unsolicited Messages
                      </div>
                      <p className="text-slate-700">
                        No bulk messaging without explicit user consent
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/60 space-y-1 h-full">
                      <div className="font-mono font-bold text-[#B81020]">
                        Prohibited · Third-Party Marketing
                      </div>
                      <p className="text-slate-700">
                        No sharing of contact information with third parties for marketing
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/60 space-y-1 h-full">
                      <div className="font-mono font-bold text-[#B81020]">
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
                  <div className="text-xs font-mono font-semibold text-[#B81020]">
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
                      <div className="font-mono text-xs text-slate-700 bg-white p-2.5 rounded-xl">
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
                        <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold underline">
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
                  <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold underline">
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
                      <a href="mailto:info@pugarch.in" className="text-[#B81020] font-semibold underline">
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
                        className="text-[#B81020] font-semibold underline"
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
      )}
    </main>
  );
}
