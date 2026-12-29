'use client';

import React, { useRef, useState } from 'react';
import { Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, RouteKey } from '../data/pugarchData';
import { StudioBackdrop } from '../components/motion/StudioBackdrop';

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
    'w-full px-3.5 sm:px-4 py-3 rounded-xl bg-[var(--lav-50)]/65 border border-[var(--lav-100)] text-base sm:text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:border-[var(--lav-700)] focus:ring-2 focus:ring-[var(--lav-500)]/20';
  const fileInputClass =
    'w-full px-3.5 sm:px-4 py-2.5 rounded-xl bg-[var(--lav-50)]/65 border border-[var(--lav-100)] text-sm text-slate-600 transition-colors file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gradient-to-r file:from-[var(--lav-900)] file:to-[var(--lav-700)] file:text-white hover:file:opacity-90 focus:bg-white focus:outline-none focus:border-[var(--lav-700)] focus:ring-2 focus:ring-[var(--lav-500)]/20';

  return (
    <main ref={mainRef} className="relative z-10 pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-24 studio-bright overflow-x-clip">
      <StudioBackdrop variant="ribbon" targetRef={mainRef} />
      <StudioBackdrop variant="grid" />
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8 sm:space-y-14">
        <div>
          {/* Header */}
          <div className="max-w-3xl mb-6 sm:mb-10">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lav-100)] bg-white/80 px-3 py-1 text-[11px] sm:text-xs font-mono font-semibold text-[var(--lav-700)] mb-3 backdrop-blur-sm">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--lav-700)]" />
              <span>Connect With PugArch Technology</span>
            </div>
            <h1
              className="font-display font-extrabold text-[2rem] sm:text-5xl leading-[1.08] bg-gradient-to-r from-[var(--lav-900)] via-[#7E1B4A] to-[var(--lav-700)] bg-clip-text text-transparent tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Contact Us
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2.5 sm:mt-3 leading-relaxed">
              We&apos;re here to help. Reach out to us for any inquiries about our technology services
              and solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-start">
            {/* Office Locations & Direct Contact Channels (below form on mobile, left on desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-5 space-y-4 sm:space-y-5">
              {/* Registered Office */}
              <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-[var(--lav-100)] shadow-(--shadow-soft) space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[var(--lav-700)]">
                    <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Registered Office
                  </span>
                  <span className="text-[11px] sm:text-xs text-[var(--lav-900)]/70">Nagpur, Maharashtra</span>
                </div>
                <div className="font-display font-bold text-[15px] sm:text-base text-[var(--lav-900)]">
                  PugArch Technology Pvt Ltd
                </div>
                <p className="text-[13px] sm:text-sm text-slate-600 leading-relaxed">
                  L-18 LIG Mahada Colony,
                  <br />
                  Laxman Nagar, Manewada,
                  <br />
                  Nagpur, Maharashtra - 440027
                  <br />
                  India
                </p>
              </div>

              {/* Branch Office */}
              <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-[var(--lav-100)] shadow-(--shadow-soft) space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[var(--lav-700)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Branch Office
                  </span>
                  <span className="text-[11px] sm:text-xs text-[var(--lav-900)]/70">Mumbai, Maharashtra</span>
                </div>
                <div className="font-display font-bold text-[15px] sm:text-base text-[var(--lav-900)]">
                  PugArch Technology Pvt Ltd
                </div>
                <p className="text-[13px] sm:text-sm text-slate-600 leading-relaxed">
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

              {/* Email, Call & Business Hours */}
              <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-[var(--lav-50)]/90 border border-[var(--lav-100)] divide-y divide-[var(--lav-100)] text-xs space-y-3.5 sm:space-y-4">
                <div className="pb-3.5">
                  <div className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--lav-900)]/70">
                    <Mail className="h-3.5 w-3.5 text-[var(--lav-700)]" aria-hidden="true" />
                    Email Us
                  </div>
                  <a
                    href="mailto:info@pugarch.in"
                    className="block font-mono font-bold text-sm text-[var(--lav-700)] hover:text-[var(--lav-900)] hover:underline mt-1"
                  >
                    info@pugarch.in
                  </a>
                  <div className="text-slate-600 mt-0.5">General inquiries and support</div>
                </div>

                <div className="pb-3.5">
                  <div className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--lav-900)]/70">
                    <Phone className="h-3.5 w-3.5 text-[var(--lav-700)]" aria-hidden="true" />
                    Call Us
                  </div>
                  <a
                    href="tel:+918180006916"
                    className="block font-mono font-bold text-sm text-[var(--lav-900)] hover:text-[var(--lav-700)] mt-1"
                  >
                    +91 8180006916
                  </a>
                  <div className="text-slate-600 mt-0.5">Monday to Saturday, 10 AM - 6 PM IST</div>
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--lav-900)]/70">
                    <Clock className="h-3.5 w-3.5 text-[var(--lav-700)]" aria-hidden="true" />
                    Business Hours
                  </div>
                  <div className="font-mono font-bold text-sm text-[var(--lav-900)] mt-1">
                    Mon - Sat: 10:00 AM - 6:00 PM
                  </div>
                  <div className="text-slate-600 mt-0.5">Indian Standard Time (IST)</div>
                </div>
              </div>
            </div>

            {/* Inquiry Forms (first on mobile, right on desktop) */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="p-4 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-white border border-[var(--lav-100)] shadow-(--shadow-elevated)">
                {/* Form Type Selection */}
                <div className="mb-5 sm:mb-6">
                  <div className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-2">
                    Select Inquiry Type
                  </div>
                  <div
                    role="tablist"
                    aria-label="Select form type"
                    className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1 sm:p-1.5 rounded-2xl bg-[var(--lav-50)] border border-[var(--lav-100)]"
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
                          className={`min-h-[44px] py-2 px-1.5 sm:px-3 rounded-xl text-[11px] sm:text-xs md:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                            isActive
                              ? 'bg-gradient-to-r from-[var(--lav-900)] to-[var(--lav-700)] text-white shadow-sm shadow-[var(--lav-900)]/20'
                              : 'text-[var(--lav-900)]/75 hover:text-[var(--lav-900)] hover:bg-white/80'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-5 sm:mb-6">
                  <div className="text-xs font-mono font-semibold text-[var(--lav-700)] uppercase tracking-wider mb-1">
                    {currentFormMeta.eyebrow}
                  </div>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl leading-snug text-[var(--lav-900)]">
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
                      <label htmlFor={`${activeForm}-firstName`} className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                      <label htmlFor={`${activeForm}-lastName`} className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                      <label htmlFor={`${activeForm}-email`} className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="partnership-company" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="partnership-designation" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="partnership-website" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="partnership-industry" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="partnership-goal" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="partnership-message" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="joinUs-phone" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="joinUs-linkedin" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="joinUs-role" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="joinUs-resume" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="joinUs-portfolio" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="joinUs-whyJoin" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="service-contact" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="service-organization" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="service-serviceType" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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
                          <label htmlFor="service-projectBrief" className="block text-xs font-semibold text-[var(--lav-900)]/90 mb-1.5">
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

                  <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-[var(--lav-300)] accent-[var(--lav-700)]"
                    />
                    <span>
                      I explicitly opt in to receive consultation updates via email or official WhatsApp
                      Business in accordance with PugArch&apos;s{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('whatsapp-policy')}
                        className="text-[var(--lav-700)] hover:text-[var(--lav-900)] underline cursor-pointer"
                      >
                        WhatsApp Policy
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('privacy')}
                        className="text-[var(--lav-700)] hover:text-[var(--lav-900)] underline cursor-pointer"
                      >
                        Privacy Policy
                      </button>
                      .
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[var(--lav-900)] to-[var(--lav-700)] text-white text-sm font-semibold shadow-md shadow-[var(--lav-900)]/20 hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer"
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
          </div>
        </div>

      

        {/* Important Notice & We Value Your Time */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          <div className="lg:col-span-7 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white border border-[var(--lav-100)] shadow-(--shadow-soft) space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="text-xs font-mono font-semibold text-[var(--lav-700)]">
                Private Entity &amp; WhatsApp Governance
              </div>
              <h2 className="font-display font-extrabold text-xl text-[var(--lav-900)]">
                Important Notice
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-[var(--lav-900)]">PugArch Technology Pvt Ltd</strong> is a private
                technology service provider. We are <strong className="text-[var(--lav-700)]">NOT</strong> a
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
                  className="text-[var(--lav-700)] hover:text-[var(--lav-900)] font-semibold underline cursor-pointer"
                >
                  WhatsApp Usage Policy
                </button>{' '}
                page.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white border border-[var(--lav-100)] shadow-(--shadow-soft) flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="text-xs font-mono font-semibold text-[var(--lav-700)]">
                Response Commitment
              </div>
              <h2 className="font-display font-extrabold text-xl text-[var(--lav-900)]">
                We Value Your Time
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our team strives to respond to all inquiries within <strong>24-48 business hours</strong>.
                For urgent technical issues affecting active services, please mention{' '}
                <code className="px-1.5 py-0.5 rounded bg-[var(--lav-50)] border border-[var(--lav-100)] font-mono text-xs font-bold text-[var(--lav-700)]">
                  &ldquo;URGENT&rdquo;
                </code>{' '}
                in your email subject line.
              </p>
            </div>
          </div>
        </section>
      </div>
      {/* Smooth bottom blend into the footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 sm:h-36"
        style={{
          background:
            'linear-gradient(180deg, rgba(233, 223, 255, 0) 0%, rgba(233, 223, 255, 0.55) 55%, #E9DFFF 100%)',
        }}
      />
    </main>
  );
}
