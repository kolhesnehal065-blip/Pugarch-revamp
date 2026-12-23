'use client';

import React, { useRef, useState } from 'react';
import { COMPANY_INFO, RouteKey } from '../data/pugarchData';
import { TiltCard } from '../components/TiltCard';
import { ArchitecturalReveal, FloatingCubes, StudioBackdrop } from '../components/motion/StudioBackdrop';

interface ContactPageProps {
  onNavigate: (route: RouteKey) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <main ref={mainRef} className="relative z-10 pt-12 pb-24 studio-bright overflow-x-clip">
      <StudioBackdrop variant="ribbon" targetRef={mainRef} />
      <StudioBackdrop variant="grid" />
      <FloatingCubes targetRef={mainRef} />
      <div className="relative z-10 w-full max-w-[min(92vw,1600px)] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
        <div>
          {/* Header */}
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-semibold text-slate-700 mb-2">
              Connect With PugArch Technology Pvt Ltd
            </div>
            <h1
              className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Contact Us
            </h1>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              We&apos;re here to help. Reach out to us for any inquiries about our technology services
              and solutions.
            </p>
          </div>

          <ArchitecturalReveal delay={0.05} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Office Locations & Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-5">
              {/* Registered Office */}
              <TiltCard className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft)">
                <div className="tilt-inner space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-bold text-slate-700">Registered Office</span>
                    <span className="text-slate-500">Nagpur, Maharashtra</span>
                  </div>
                  <div className="font-display font-bold text-base text-slate-900 pt-1">
                    PugArch Technology Pvt Ltd
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    L-18 LIG Mahada Colony,
                    <br />
                    Laxman Nagar, Manewada,
                    <br />
                    Nagpur, Maharashtra - 440027
                    <br />
                    India
                  </p>
                </div>
              </TiltCard>

              {/* Branch Office */}
              <TiltCard className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-soft)">
                <div className="tilt-inner space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-bold text-slate-700">Branch Office</span>
                    <span className="text-slate-500">Mumbai, Maharashtra</span>
                  </div>
                  <div className="font-display font-bold text-base text-slate-900 pt-1">
                    PugArch Technology Pvt Ltd
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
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
              </TiltCard>

              {/* Email, Call & Business Hours */}
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 divide-y divide-slate-200/80 text-xs space-y-4">
                <div className="pb-3.5">
                  <div className="font-mono font-semibold text-slate-500">Email Us</div>
                  <a
                    href="mailto:info@pugarch.in"
                    className="font-mono font-bold text-sm text-slate-700 hover:underline mt-1 inline-block"
                  >
                    info@pugarch.in
                  </a>
                  <div className="text-slate-600 mt-0.5">General inquiries and support</div>
                </div>

                <div className="pb-3.5">
                  <div className="font-mono font-semibold text-slate-500">Call Us</div>
                  <a
                    href="tel:+918180006916"
                    className="font-mono font-bold text-sm text-slate-900 hover:text-slate-700 mt-1 inline-block"
                  >
                    +91 8180006916
                  </a>
                  <div className="text-slate-600 mt-0.5">Monday to Saturday, 10 AM - 6 PM IST</div>
                </div>

                <div>
                  <div className="font-mono font-semibold text-slate-500">Business Hours</div>
                  <div className="font-mono font-bold text-sm text-slate-900 mt-1">
                    Mon - Sat: 10:00 AM - 6:00 PM
                  </div>
                  <div className="text-slate-600 mt-0.5">Indian Standard Time (IST)</div>
                </div>
              </div>
            </div>

            {/* Right Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-5 sm:p-8 lg:p-10 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-elevated)">
                <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-2">
                  Send a Project or Support Inquiry
                </h2>
                <p className="text-xs text-slate-500 mb-6">
                  Our team strives to respond to all inquiries within 24-48 business hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="e.g., Snehal Kulkarni"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm transition-colors focus:bg-white focus:outline-none focus:border-[#5D297D] focus:ring-2 focus:ring-[#5D297D]/15"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-org" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Organization / Department *
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        required
                        placeholder="Company or Organization"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm transition-colors focus:bg-white focus:outline-none focus:border-[#5D297D] focus:ring-2 focus:ring-[#5D297D]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="name@organization.in"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm transition-colors focus:bg-white focus:outline-none focus:border-[#5D297D] focus:ring-2 focus:ring-[#5D297D]/15"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+91 81800 XXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm transition-colors focus:bg-white focus:outline-none focus:border-[#5D297D] focus:ring-2 focus:ring-[#5D297D]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-interest" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Platform or Inquiry Type
                    </label>
                    <select
                      id="contact-interest"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm transition-colors focus:bg-white focus:outline-none focus:border-[#5D297D] focus:ring-2 focus:ring-blue-500/15"
                    >
                      <option>PugArch EMS (AI Face-ID &amp; Payroll)</option>
                      <option>PugArch FSM (Field Force &amp; Offline Sync)</option>
                      <option>Forest Management Solution (GIS &amp; Patrol)</option>
                      <option>Facility Management Solution (QR Assets &amp; SLA)</option>
                      <option>jsgSmile e-Procurement &amp; SHG Portal</option>
                      <option>WhatsApp Business API &amp; Digital Communication</option>
                      <option>Technical Support / Urgent Issue</option>
                      <option>Business Partnership / Consultancy</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-brief" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Inquiry Details *
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      required
                      placeholder="Tell us about your requirements, platform query, or support issue..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm transition-colors focus:bg-white focus:outline-none focus:border-[#5D297D] focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="mt-0.5 rounded border-slate-300 text-slate-700"
                    />
                    <span>
                      I explicitly opt in to receive consultation updates via email or official WhatsApp
                      Business in accordance with PugArch&apos;s{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('whatsapp-policy')}
                        className="text-slate-700 underline cursor-pointer"
                      >
                        WhatsApp Policy
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('privacy')}
                        className="text-slate-700 underline cursor-pointer"
                      >
                        Privacy Policy
                      </button>
                      .
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold shadow-md hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    Submit Inquiry to PugArch Team →
                  </button>

                  {submitted && (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-start justify-between gap-4">
                      <span>
                        ✓ Thank you! Your inquiry has been logged with our Nagpur &amp; Mumbai team (
                        {COMPANY_INFO.email} · {COMPANY_INFO.phone}). We respond within 24-48 business hours.
                      </span>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="text-xs font-semibold underline cursor-pointer shrink-0"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </ArchitecturalReveal>
        </div>

        {/* Get Support: Technical Support & Business Inquiries */}
        <ArchitecturalReveal delay={0.1}>
        <section className="pt-14 border-t border-slate-900/[0.08]">
          <div className="mb-8">
            <div className="text-xs font-mono font-semibold text-slate-700">
              Dedicated Channels
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
              Get Support
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <TiltCard className="p-7 rounded-3xl bg-white/80 border border-slate-900/[0.08] shadow-(--shadow-soft) flex flex-col justify-between h-full">
              <div className="tilt-inner space-y-3">
                <div className="text-xs font-mono font-bold text-slate-700">01. Technical Desk</div>
                <h3 className="font-display font-extrabold text-xl text-slate-900">
                  Technical Support
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  For technical assistance with our platforms, API integrations, or service-related
                  queries, please contact us via email with detailed information about your issue.
                </p>
                <div className="pt-3 border-t border-slate-200/80">
                  <a
                    href="mailto:info@pugarch.in"
                    className="font-mono font-bold text-sm text-slate-700 hover:underline"
                  >
                    info@pugarch.in
                  </a>
                </div>
              </div>
            </TiltCard>

            <TiltCard className="p-7 rounded-3xl bg-white/80 border border-slate-900/[0.08] shadow-(--shadow-soft) flex flex-col justify-between h-full">
              <div className="tilt-inner space-y-3">
                <div className="text-xs font-mono font-bold text-slate-700">02. Partnerships &amp; Sales</div>
                <h3 className="font-display font-extrabold text-xl text-slate-900">
                  Business Inquiries
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  For partnership opportunities, enterprise solutions, or general business inquiries,
                  reach out to our business development team.
                </p>
                <div className="pt-3 border-t border-slate-200/80">
                  <a
                    href="tel:+918180006916"
                    className="font-mono font-bold text-sm text-slate-700 hover:underline tabular-nums"
                  >
                    +91 8180006916
                  </a>
                </div>
              </div>
            </TiltCard>
          </div>
        </section>
        </ArchitecturalReveal>

        {/* Important Notice & We Value Your Time */}
        <ArchitecturalReveal delay={0.12}>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 p-7 rounded-3xl bg-white/90 backdrop-blur-md border border-slate-900/[0.08] space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="text-xs font-mono font-semibold text-slate-900">
                Private Entity &amp; WhatsApp Governance
              </div>
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                Important Notice
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-slate-900">PugArch Technology Pvt Ltd</strong> is a private
                technology service provider. We are <strong className="text-slate-900">NOT</strong> a
                government authority or government department.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                If you are seeking government services, official certificates, licenses, or governmental
                assistance, please contact the relevant government department directly. We provide
                technology platforms and software services only.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                For WhatsApp-related inquiries, please refer to our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('whatsapp-policy')}
                  className="text-slate-700 font-semibold underline cursor-pointer"
                >
                  WhatsApp Usage Policy
                </button>{' '}
                page.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 p-7 rounded-3xl bg-white/80 border border-slate-900/[0.08] shadow-(--shadow-soft) flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="text-xs font-mono font-semibold text-slate-700">
                Response Commitment
              </div>
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                We Value Your Time
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our team strives to respond to all inquiries within <strong>24-48 business hours</strong>.
                For urgent technical issues affecting active services, please mention{' '}
                <code className="px-1.5 py-0.5 rounded bg-white/90 backdrop-blur-md border border-slate-900/[0.08] font-mono text-xs font-bold text-slate-900">
                  &ldquo;URGENT&rdquo;
                </code>{' '}
                in your email subject line.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap gap-3">
              <a
                href="mailto:info@pugarch.in?subject=URGENT%20-%20Technical%20Support"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Email Urgent Support →
              </a>
            </div>
          </div>
        </section>
        </ArchitecturalReveal>
      </div>
    </main>
  );
}
