import { Atom, Lightbulb } from 'lucide-react';
import { COMPANY_INFO, CORE_VALUES, RouteKey } from '../data/pugarchData';
import { AboutPartnerShowcase } from '../components/AboutPartnerShowcase';
import { SmoothReveal } from '../components/SmoothReveal';
import { TiltCard } from '../components/TiltCard';

interface AboutPageProps {
  onNavigate: (route: RouteKey) => void;
}

const CORE_HIGHLIGHTS = [
  {
    index: '01',
    title: 'WhatsApp Business API Integration',
    description:
      'Official WhatsApp Cloud API integration for transactional notifications, customer support, and opt-in based communication.',
    accent: 'red' as const,
  },
  {
    index: '02',
    title: 'Custom Software Development',
    description:
      'Tailored software solutions including web applications, mobile apps, and enterprise platforms designed to meet specific organizational needs.',
    accent: 'blue' as const,
  },
  {
    index: '03',
    title: 'Digital Communication Platforms',
    description:
      'Multi-channel communication systems integrating SMS, email, push notifications, and messaging APIs for unified stakeholder engagement.',
    accent: 'red' as const,
  },
];

const COMPLIANCE_FRAMEWORKS = [
  'Information Technology Act, 2000 and IT (Amendment) Act, 2008',
  'WhatsApp Business Policy and Commerce Policy',
  'Meta Business Platform Terms and Policies',
  'Data Protection and Privacy Regulations',
  'Industry best practices for software development and API integration',
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main className="relative z-10 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Primary Light-Theme Partner Showcase */}
        <div className="space-y-8">
          <AboutPartnerShowcase />
        </div>

        {/* Mission, Vision & Values */}
        <section className="pt-14 border-t border-slate-200">
          <SmoothReveal>
            <div className="max-w-3xl mx-auto space-y-14 py-4">
              {/* MISSION */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center gap-4">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 uppercase">
                    Mission
                  </h2>
                  <div
                    className="w-12 h-12 rounded-2xl bg-[#F5F0F9] border border-[#5D297D]/20 text-[#5D297D] flex items-center justify-center shadow-[0_0_24px_rgba(93,41,125,0.22)]"
                    aria-hidden="true"
                  >
                    <Atom className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed max-w-2xl mx-auto">
                  Our mission is to make life of the people around us better and safer through
                  technology and innovation. We strive to create solutions that not only solve
                  problems but also enhance the quality of life for our community and beyond.
                </p>
              </div>

              {/* VISION */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl bg-[#F5F0F9] border border-[#5D297D]/20 text-[#5D297D] flex items-center justify-center shadow-[0_0_24px_rgba(93,41,125,0.22)]"
                    aria-hidden="true"
                  >
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 uppercase">
                    Vision
                  </h2>
                </div>
                <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed max-w-2xl mx-auto">
                  Our vision is to be a world leader in technology solution provider to influence
                  growth and development of the people. We envision a future where technology
                  seamlessly integrates with human needs to create unprecedented opportunities for
                  growth.
                </p>
              </div>

              {/* VALUES */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center gap-4">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-600 uppercase">
                    Values
                  </h2>
                  <div
                    className="w-12 h-12 rounded-2xl bg-[#F5F0F9] border border-[#5D297D]/20 text-[#5D297D] flex items-center justify-center shadow-[0_0_24px_rgba(93,41,125,0.22)]"
                    aria-hidden="true"
                  >
                    <Atom className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed max-w-2xl mx-auto">
                  At the heart of everything we do is a commitment to purposeful innovation,
                  human-centric design, and meaningful impact. We believe in solving real problems
                  through collaboration, empathy, and forward-thinking approach.
                </p>
              </div>
            </div>
          </SmoothReveal>
        </section>

        {/* Who We Are & Mission / Vision */}
        <section className="relative overflow-hidden pt-14 pb-6 border-t border-slate-200">
          <SmoothReveal className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-mono font-semibold text-[#BC1823]">
                Who We Are
              </div>
              <h2
                className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Reliable Digital Communication &amp; Software Systems
              </h2>

              <div className="pt-2 space-y-4">
                <p className="text-slate-600 text-base leading-relaxed">
                  <strong className="text-slate-900">PugArch Technology Pvt Ltd</strong> is a registered
                  technology services and software platform provider incorporated under the Companies Act,
                  2013. We build and deploy digital communication platforms that support reliable,
                  secure, and auditable messaging for organizations across sectors.
                </p>
                <p className="text-slate-600 text-base leading-relaxed">
                  Our expertise lies in integrating modern messaging technologies, including WhatsApp
                  Business APIs, SMS gateways, email automation, and custom communication solutions. We
                  serve as a technology enabler, providing the infrastructure and tools that organizations
                  need to connect with their stakeholders effectively.
                </p>
                <p className="text-slate-600 text-base leading-relaxed">
                  With a strong foundation in software development, cloud computing, and API integration,
                  PugArch Technology has established itself as a trusted partner for businesses,
                  educational institutions, and public sector organizations seeking reliable communication
                  solutions.
                </p>
              </div>
            </div>

            {/* Right Column: Mission, Vision & Registry Summary */}
            <div className="lg:col-span-5 space-y-5">
              <TiltCard className="p-6 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft)">
                <div className="tilt-inner">
                  <div className="text-xs font-mono font-bold text-[#BC1823] mb-2">Our Mission</div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    To empower organizations with innovative, secure, and scalable digital communication
                    solutions that enhance stakeholder engagement, improve operational efficiency, and drive
                    digital transformation across sectors.
                  </p>
                </div>
              </TiltCard>

              <TiltCard className="p-6 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft)">
                <div className="tilt-inner">
                  <div className="text-xs font-mono font-bold text-[#5D297D] mb-2">Our Vision</div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    To be India&apos;s most trusted technology partner for digital communication platforms,
                    recognized for our commitment to innovation, compliance, data security, and customer
                    success.
                  </p>
                </div>
              </TiltCard>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="font-mono text-slate-500">Corporate Identification (CIN)</div>
                  <div className="font-mono font-semibold text-slate-900 mt-1">{COMPANY_INFO.cin}</div>
                </div>
                <div>
                  <div className="font-mono text-slate-500">Incorporated</div>
                  <div className="font-mono font-semibold text-slate-900 mt-1">
                    {COMPANY_INFO.incorporated}
                  </div>
                </div>
              </div>
            </div>
          </div>
          </SmoothReveal>
        </section>

        {/* Our Core Services */}
        <section className="pt-14 border-t border-slate-200">
          <SmoothReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono font-semibold text-[#5D297D]">
                Core Capabilities
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
                Our Core Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              View Full Services Stack →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {CORE_HIGHLIGHTS.map((item) => (
              <TiltCard
                key={item.index}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft) h-full"
              >
                <div className="tilt-inner">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-4 font-mono font-bold text-sm tabular-nums ${
                      item.accent === 'red'
                        ? 'bg-red-50 text-[#BC1823]'
                        : 'bg-blue-50 text-[#5D297D]'
                    }`}
                  >
                    {item.index}
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </TiltCard>
            ))}
          </div>
          </SmoothReveal>
        </section>

        {/* Important Clarification / Entity Disclosure */}
        <SmoothReveal>
        <section className="p-7 sm:p-9 rounded-3xl bg-amber-50/60 border border-amber-200/90 space-y-4">
          <div className="text-xs font-mono font-semibold text-amber-900">
            Independent Private Entity Notice
          </div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900">
            Important Clarification
          </h2>
          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              <strong className="text-slate-900">PugArch Technology Pvt Ltd</strong> is a private
              technology service provider and is <strong className="text-slate-900">NOT</strong> a
              government authority, government department, or public sector undertaking.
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
            <p className="pt-3 border-t border-amber-200/80 text-slate-900 font-medium">
              <strong>Disclaimer:</strong> We are a technology service provider and do not represent any
              government authority unless explicitly authorized through documented legal agreements.
            </p>
          </div>
        </section>
        </SmoothReveal>

        {/* Company Information (Legal Entity, Offices, Contact) */}
        <section className="pt-14 border-t border-slate-200">
          <SmoothReveal>
          <div className="mb-8">
            <div className="text-xs font-mono font-semibold text-[#BC1823]">
              Registered Particulars
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
              Company Information
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft) space-y-2 text-xs h-full">
              <div className="font-mono font-bold text-[#5D297D]">Legal Entity</div>
              <div className="space-y-1.5 text-slate-600 leading-relaxed pt-1">
                <div>
                  <span className="text-slate-500">Company Name:</span>{' '}
                  <strong className="text-slate-900">PugArch Technology Pvt Ltd</strong>
                </div>
                <div>
                  <span className="text-slate-500">Type:</span> Private Limited Company
                </div>
                <div>
                  <span className="text-slate-500">Incorporation:</span> Registered under the Companies
                  Act, 2013
                </div>
                <div>
                  <span className="text-slate-500">Industry:</span> Information Technology &amp; Software
                  Services
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft) space-y-2 text-xs h-full">
              <div className="font-mono font-bold text-[#BC1823]">Registered Office</div>
              <p className="text-slate-700 leading-relaxed pt-1">
                L-18 LIG Mahada Colony,
                <br />
                Laxman Nagar, Manewada,
                <br />
                Nagpur, Maharashtra - 440027
                <br />
                India
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft) space-y-2 text-xs h-full">
              <div className="font-mono font-bold text-[#5D297D]">Branch Office</div>
              <p className="text-slate-700 leading-relaxed pt-1">
                Off No. 128, 1st Floor,
                <br />
                Raghuleela Mega Mall,
                <br />
                Boraspada Road, Behind Poisar Bus Depot,
                <br />
                Kandivali (W), Mumbai - 400067,
                <br />
                Maharashtra, India
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft) space-y-2 text-xs h-full">
              <div className="font-mono font-bold text-slate-900">Contact Information</div>
              <div className="space-y-1.5 text-slate-700 pt-1">
                <div>
                  Email:{' '}
                  <a href="mailto:info@pugarch.in" className="text-[#5D297D] font-semibold underline">
                    info@pugarch.in
                  </a>
                </div>
                <div>
                  Phone:{' '}
                  <a
                    href="tel:+918180006916"
                    className="font-mono font-semibold text-slate-900 hover:underline tabular-nums"
                  >
                    +91 8180006916
                  </a>
                </div>
                <div>
                  Website:{' '}
                  <a
                    href="https://www.pugarch.in"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#5D297D] font-semibold underline"
                  >
                    www.pugarch.in
                  </a>
                </div>
              </div>
            </div>
          </div>
          </SmoothReveal>
        </section>

        {/* Compliance & Standards + Triple ISO Certifications */}
        <section className="pt-14 border-t border-slate-200 space-y-8">
          <SmoothReveal className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-mono font-semibold text-[#5D297D]">
                Governance &amp; Security
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                Compliance &amp; Standards
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                PugArch Technology is committed to maintaining the highest standards of compliance, data
                protection, and ethical business practices. Our operations adhere to:
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                We maintain transparent operations, clear communication with our clients, and strict
                adherence to platform policies to ensure sustainable and compliant service delivery.
              </p>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200">
              <ul className="divide-y divide-slate-200/80 text-sm text-slate-700">
                {COMPLIANCE_FRAMEWORKS.map((framework, idx) => (
                  <li key={framework} className="py-3 first:pt-0 last:pb-0 flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#5D297D] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-medium text-slate-800">{framework}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {COMPANY_INFO.certifications.map((cert) => (
              <TiltCard
                key={cert.code}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft) h-full"
              >
                <div className="tilt-inner">
                  <div className="font-mono font-bold text-sm text-[#5D297D] tabular-nums">{cert.code}</div>
                  <h3 className="font-display font-bold text-lg text-slate-900 mt-1.5">{cert.title}</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{cert.detail}</p>
                </div>
              </TiltCard>
            ))}
          </div>
          </SmoothReveal>
        </section>

        {/* Engineering Pillars & Board of Directors */}
        <section className="pt-14 border-t border-slate-200 space-y-12">
          <SmoothReveal className="space-y-12">
          <div>
            <div className="mb-6">
              <div className="text-xs font-mono font-semibold text-[#BC1823]">Engineering DNA</div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
                Core Engineering Pillars
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {CORE_VALUES.map((val) => (
                <TiltCard
                  key={val.index}
                  className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-(--shadow-soft) h-full"
                >
                  <div className="tilt-inner">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 font-mono font-bold text-xs tabular-nums ${
                        val.accent === 'red'
                          ? 'bg-red-50 text-[#BC1823]'
                          : 'bg-blue-50 text-[#5D297D]'
                      }`}
                    >
                      {val.index}
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900 mb-1.5">
                      {val.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{val.description}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-6">
              <div className="text-xs font-mono font-semibold text-[#5D297D]">Corporate Leadership</div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
                Board of Directors
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {COMPANY_INFO.directors.map((director) => (
                <div
                  key={director.name}
                  className="p-6 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="text-xs font-mono text-slate-500">{director.role}</div>
                    <h3 className="font-display font-bold text-lg text-slate-900 mt-1">
                      {director.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{director.focus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          </SmoothReveal>
        </section>
      </div>
    </main>
  );
}
