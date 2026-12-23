'use client';

import React, { useRef, useState } from 'react';
import { COMPANY_INFO, RouteKey } from '../data/pugarchData';
import { TiltCard } from '../components/TiltCard';
import { ArchitecturalReveal, FloatingCubes, StudioBackdrop } from '../components/motion/StudioBackdrop';

interface ContactPageProps {
  onNavigate: (route: RouteKey) => void;
}

type InquiryFormType = 'partnership' | 'joinUs' | 'service';

const FORM_OPTIONS: { id: InquiryFormType; label: string; eyebrow: string; title: string; buttonLabel: string; successMessage: string }[] = [
  {
    id: 'partnership',
    label: 'Partnership',
    eyebrow: 'Partnership',
    title: "Let's Collaborate To Drive Innovation",
    buttonLabel: 'Submit Partnership Request',
    successMessage: 'Partnership request sent successfully!',
  },
  {
    id: 'joinUs',
    label: 'Join Us',
    eyebrow: 'Join Us',
    title: 'Be a Part of the PugArch Journey',
    buttonLabel: 'Apply Now',
    successMessage: 'Application submitted successfully!',
  },
  {
    id: 'service',
    label: 'Service',
    eyebrow: 'Service',
    title: "Let's Transform Your Vision into Reality",
    buttonLabel: 'Request a Service',
    successMessage: 'Service request sent successfully!',
  },
];

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [activeForm, setActiveForm] = useState<InquiryFormType>('partnership');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  const currentFormMeta = FORM_OPTIONS.find((item) => item.id === activeForm) ?? FORM_OPTIONS[0];

  const handleFormSwitch = (formId: InquiryFormType) => {
    setActiveForm(formId);
    setSubmittedMessage(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedMessage(currentFormMeta.successMessage);
    e.currentTarget.reset();
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10';
  const fileInputClass =
    'w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600 transition-colors file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-900 file:text-white hover:file:bg-slate-800 focus:bg-white focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10';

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

            {/* Right Inquiry Forms (Partnership / Join Us / Service) */}
            <div className="lg:col-span-7">
              <div className="p-5 sm:p-8 lg:p-10 rounded-3xl bg-white border border-slate-200 shadow-(--shadow-elevated)">
                {/* Form Type Selection */}
                <div className="mb-6">
                  <div className="block text-xs font-semibold text-slate-700 mb-2">
                    Select Inquiry Type
                  </div>
                  <div
                    role="tablist"
                    aria-label="Select form type"
                    className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200"
                  >
                    {FORM_OPTIONS.map((option) => {
                      const isActive = activeForm === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleFormSwitch(option.id)}
                          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            isActive
                              ? 'bg-slate-900 text-white shadow-sm'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    {currentFormMeta.eyebrow}
                  </div>
                  <h2 className="font-display font-extrabold text-2xl text-slate-900">
                    {currentFormMeta.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1.5">
                    Our team strives to respond to all inquiries within 24-48 business hours.
                  </p>
                </div>

                <form key={activeForm} onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Shared First Name & Last Name */}
                    <div>
                      <label htmlFor={`${activeForm}-firstName`} className="block text-xs font-semibold text-slate-700 mb-1.5">
                        First Name *
                      </label>
                      <input
                        id={`${activeForm}-firstName`}
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        required
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`${activeForm}-lastName`} className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Last Name *
                      </label>
                      <input
                        id={`${activeForm}-lastName`}
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        required
                        className={inputClass}
                      />
                    </div>

                    {/* Shared Email */}
                    <div className="sm:col-span-2">
                      <label htmlFor={`${activeForm}-email`} className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email *
                      </label>
                      <input
                        id={`${activeForm}-email`}
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        pattern={activeForm === 'joinUs' ? '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' : undefined}
                        title={
                          activeForm === 'joinUs'
                            ? 'Enter a valid email address (e.g. name@example.com)'
                            : undefined
                        }
                        className={inputClass}
                      />
                    </div>

                    {/* Partnership Fields */}
                    {activeForm === 'partnership' && (
                      <>
                        <div>
                          <label htmlFor="partnership-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Company Name *
                          </label>
                          <input
                            id="partnership-company"
                            type="text"
                            name="company"
                            placeholder="Company Name"
                            required
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="partnership-designation" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Designation
                          </label>
                          <input
                            id="partnership-designation"
                            type="text"
                            name="designation"
                            placeholder="Designation"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="partnership-website" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Website URL
                          </label>
                          <input
                            id="partnership-website"
                            type="url"
                            name="website"
                            placeholder="Website URL"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="partnership-industry" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Industry
                          </label>
                          <input
                            id="partnership-industry"
                            type="text"
                            name="industry"
                            placeholder="Industry"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="partnership-goal" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Collaboration Goal
                          </label>
                          <input
                            id="partnership-goal"
                            type="text"
                            name="goal"
                            placeholder="Collaboration Goal"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="partnership-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Message
                          </label>
                          <input
                            id="partnership-message"
                            type="text"
                            name="message"
                            placeholder="Message"
                            className={inputClass}
                          />
                        </div>
                      </>
                    )}

                    {/* Join Us Fields */}
                    {activeForm === 'joinUs' && (
                      <>
                        <div>
                          <label htmlFor="joinUs-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Phone Number
                          </label>
                          <input
                            id="joinUs-phone"
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            maxLength={10}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="joinUs-linkedin" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            LinkedIn Profile URL
                          </label>
                          <input
                            id="joinUs-linkedin"
                            type="url"
                            name="linkedin"
                            placeholder="LinkedIn Profile URL"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="joinUs-role" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Role/Position
                          </label>
                          <input
                            id="joinUs-role"
                            type="text"
                            name="role"
                            placeholder="Role/Position"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="joinUs-resume" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Resume (.pdf, .doc, .docx) *
                          </label>
                          <input
                            id="joinUs-resume"
                            type="file"
                            name="resume"
                            accept=".pdf,.doc,.docx"
                            required
                            className={fileInputClass}
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="joinUs-portfolio" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Portfolio
                          </label>
                          <input
                            id="joinUs-portfolio"
                            type="url"
                            name="portfolio"
                            placeholder="Portfolio"
                            className={inputClass}
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="joinUs-whyJoin" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Why Do You Want to Join PugArch?
                          </label>
                          <textarea
                            id="joinUs-whyJoin"
                            name="whyJoin"
                            placeholder="Why Do You Want to Join PugArch?"
                            rows={4}
                            className={inputClass}
                          />
                        </div>
                      </>
                    )}

                    {/* Service Fields */}
                    {activeForm === 'service' && (
                      <>
                        <div>
                          <label htmlFor="service-contact" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Contact Number
                          </label>
                          <input
                            id="service-contact"
                            type="tel"
                            name="contact"
                            placeholder="Contact Number"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="service-organization" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Organization
                          </label>
                          <input
                            id="service-organization"
                            type="text"
                            name="organization"
                            placeholder="Organization"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="service-serviceType" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Type of Service needed
                          </label>
                          <input
                            id="service-serviceType"
                            type="text"
                            name="serviceType"
                            placeholder="Type of Service needed"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="service-projectBrief" className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Project Brief
                          </label>
                          <input
                            id="service-projectBrief"
                            type="text"
                            name="projectBrief"
                            placeholder="Project Brief"
                            className={inputClass}
                          />
                        </div>
                      </>
                    )}
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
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
                    {currentFormMeta.buttonLabel} →
                  </button>

                  {submittedMessage && (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-start justify-between gap-4">
                      <span>
                        ✓ {submittedMessage} Our Nagpur &amp; Mumbai team ({COMPANY_INFO.email} ·{' '}
                        {COMPANY_INFO.phone}) responds within 24-48 business hours.
                      </span>
                      <button
                        type="button"
                        onClick={() => setSubmittedMessage(null)}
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
