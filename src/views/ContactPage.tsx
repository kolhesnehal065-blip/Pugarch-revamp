'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import { COMPANY_INFO, RouteKey } from '../data/pugarchData';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ContactPageProps {
  onNavigate: (route: RouteKey) => void;
}

type InquiryFormType = 'partnership' | 'joinUs' | 'service';

interface FormOptionMeta {
  id: InquiryFormType;
  label: string;
  eyebrow: string;
  title: string;
  buttonLabel: string;
  successMessage: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const FORM_OPTIONS: FormOptionMeta[] = [
  {
    id: 'partnership',
    label: 'Partnership',
    eyebrow: 'Partnership',
    title: "Let's Collaborate To Drive Innovation",
    buttonLabel: 'Submit Partnership Request',
    successMessage: 'Partnership request sent successfully!',
    icon: Briefcase,
  },
  {
    id: 'joinUs',
    label: 'Join Us',
    eyebrow: 'Join Us',
    title: 'Be a Part of the PugArch Journey',
    buttonLabel: 'Apply Now',
    successMessage: 'Application submitted successfully!',
    icon: Users,
  },
  {
    id: 'service',
    label: 'Service',
    eyebrow: 'Service',
    title: "Let's Transform Your Vision into Reality",
    buttonLabel: 'Request a Service',
    successMessage: 'Service request sent successfully!',
    icon: Sparkles,
  },
];

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [activeForm, setActiveForm] = useState<InquiryFormType>('partnership');
  const [tabDirection, setTabDirection] = useState<1 | -1>(1);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const currentFormMeta = FORM_OPTIONS.find((item) => item.id === activeForm) ?? FORM_OPTIONS[0];

  const handleFormSwitch = (formId: InquiryFormType) => {
    if (formId === activeForm) return;
    const prevIdx = FORM_OPTIONS.findIndex((item) => item.id === activeForm);
    const nextIdx = FORM_OPTIONS.findIndex((item) => item.id === formId);
    setTabDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveForm(formId);
    setSubmittedMessage(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedMessage(currentFormMeta.successMessage);
    e.currentTarget.reset();
  };

  const inputClass =
    'w-full px-3.5 sm:px-4 py-3 rounded-xl bg-[#FAF8FC] border border-[#E4D7EE] text-base sm:text-sm text-[#1D2025] placeholder:text-slate-400 transition-all duration-200 hover:border-[#C9B3DC] focus:bg-white focus:outline-none focus:border-[#502870] focus:ring-3 focus:ring-[#502870]/12';
  const fileInputClass =
    'w-full px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#FAF8FC] border border-[#E4D7EE] text-sm text-slate-600 transition-all duration-200 hover:border-[#C9B3DC] file:mr-3 file:py-1.5 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gradient-to-r file:from-[#1f0d30] file:to-[#502870] file:text-white hover:file:opacity-90 file:cursor-pointer focus:bg-white focus:outline-none focus:border-[#502870] focus:ring-3 focus:ring-[#502870]/12';

  return (
    <main className="relative z-10 pb-14 sm:pb-20 lg:pb-24 font-sans overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#F7F3F5] to-[#E9DFFF]">
      {/* Full-Bleed Studio Hero Banner */}
      <section
        aria-label="Contact Us Hero"
        className="relative w-full min-h-[210px] sm:min-h-[270px] lg:min-h-[340px] flex items-center justify-center overflow-hidden bg-[#1b0e28] mb-8 sm:mb-12 lg:mb-16"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 opacity-40"
          style={{
            backgroundImage: "url('/assets/projects/website-development.jpg')",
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

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="relative z-10 text-center px-4 sm:px-6 py-10 lg:py-14 max-w-3xl mx-auto"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[#E9DCEB] mb-2.5 lg:mb-3">
            Connect With PugArch Technology
          </p>
          <h1
            style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[-0.02em] leading-none"
          >
            <span className="text-white">Contact </span>
            <span className="text-[#E0506A]">Us</span>
          </h1>
          <p className="mt-3.5 sm:mt-4 max-w-xl mx-auto text-xs sm:text-sm md:text-base text-[#E9DCEB]/85 leading-relaxed">
            We&apos;re here to help. Reach out to us for any inquiries about our technology services
            and solutions.
          </p>
        </motion.div>
      </section>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8 sm:space-y-12 lg:space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          {/* Office Locations & Direct Contact Channels (below form on mobile, left on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            {/* Direct Contact Channels — Dark Glassmorphic Card */}
            <div className="relative overflow-hidden p-5 sm:p-6 rounded-[22px] bg-gradient-to-br from-[#1f0d30] via-[#462066] to-[#7d183b] border border-white/10 text-white shadow-[0_24px_54px_-22px_rgba(31,13,48,0.65)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 -right-14 w-44 h-44 rounded-full bg-[#E0506A]/25 blur-2xl"
              />
              <div className="relative z-10 space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6CFD9]">
                    Direct Channels
                  </span>
                  <h2
                    style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                    className="mt-2.5 text-2xl sm:text-[26px] font-light tracking-[-0.02em] text-white"
                  >
                    Reach Our Desk
                  </h2>
                </div>

                <div className="space-y-2.5">
                  {/* Email Us */}
                  <a
                    href="mailto:info@pugarch.in"
                    className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/[0.07] border border-white/10 hover:bg-white/[0.13] hover:border-white/25 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E0506A] to-[#6B2170] border border-white/20 shadow-[0_8px_18px_-8px_rgba(224,80,106,0.65)] flex items-center justify-center shrink-0 text-white">
                      <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E9DCEB]/75">
                        Email Us
                      </div>
                      <div className="text-sm sm:text-[15px] font-semibold text-white truncate mt-0.5">
                        info@pugarch.in
                      </div>
                      <div className="text-xs text-[#E9DCEB]/75 mt-0.5">
                        General inquiries and support
                      </div>
                    </div>
                  </a>

                  {/* Call Us */}
                  <a
                    href="tel:+918180006916"
                    className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/[0.07] border border-white/10 hover:bg-white/[0.13] hover:border-white/25 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E0506A] to-[#6B2170] border border-white/20 shadow-[0_8px_18px_-8px_rgba(224,80,106,0.65)] flex items-center justify-center shrink-0 text-white">
                      <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E9DCEB]/75">
                        Call Us
                      </div>
                      <div className="text-sm sm:text-[15px] font-semibold text-white tabular-nums mt-0.5">
                        +91 8180006916
                      </div>
                      <div className="text-xs text-[#E9DCEB]/75 mt-0.5">
                        Monday to Saturday, 10 AM - 6 PM IST
                      </div>
                    </div>
                  </a>

                  {/* Business Hours */}
                  <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/[0.07] border border-white/10">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E0506A] to-[#6B2170] border border-white/20 shadow-[0_8px_18px_-8px_rgba(224,80,106,0.65)] flex items-center justify-center shrink-0 text-white">
                      <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E9DCEB]/75">
                        Business Hours
                      </div>
                      <div className="text-sm sm:text-[15px] font-semibold text-white tabular-nums mt-0.5">
                        Mon - Sat: 10:00 AM - 6:00 PM
                      </div>
                      <div className="text-xs text-[#E9DCEB]/75 mt-0.5">
                        Indian Standard Time (IST)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Registered Office */}
            <div className="relative overflow-hidden flex-1 p-5 sm:p-6 rounded-[22px] bg-white border border-[#E9DCEB] shadow-[0_14px_34px_-22px_rgba(80,40,112,0.28)] flex flex-col justify-center">
              <div className="relative z-10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#502870] to-[#E0506A] text-white shadow-[0_8px_18px_-8px_rgba(80,40,112,0.55)] flex items-center justify-center shrink-0">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B3A92]">
                      Registered Office
                    </span>
                  </div>
                  <span className="rounded-full bg-[#F7F3F5] border border-[#E9DCEB] px-2.5 py-1 text-[11px] font-medium text-[#502870]">
                    Nagpur, Maharashtra
                  </span>
                </div>
                <h3
                  style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                  className="text-lg sm:text-xl font-light tracking-[-0.02em] text-[#1D2025]"
                >
                  PugArch Technology Pvt Ltd
                </h3>
                <p className="text-[13px] sm:text-sm text-[#4A4E59] leading-relaxed">
                  L-18 LIG Mahada Colony,
                  <br />
                  Laxman Nagar, Manewada,
                  <br />
                  Nagpur, Maharashtra - 440027
                  <br />
                  India
                </p>
              </div>
            </div>

            {/* Branch Office */}
            <div className="relative overflow-hidden flex-1 p-5 sm:p-6 rounded-[22px] bg-white border border-[#E9DCEB] shadow-[0_14px_34px_-22px_rgba(80,40,112,0.28)] flex flex-col justify-center">
              <div className="relative z-10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#502870] to-[#E0506A] text-white shadow-[0_8px_18px_-8px_rgba(80,40,112,0.55)] flex items-center justify-center shrink-0">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B3A92]">
                      Branch Office
                    </span>
                  </div>
                  <span className="rounded-full bg-[#F7F3F5] border border-[#E9DCEB] px-2.5 py-1 text-[11px] font-medium text-[#502870]">
                    Mumbai, Maharashtra
                  </span>
                </div>
                <h3
                  style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                  className="text-lg sm:text-xl font-light tracking-[-0.02em] text-[#1D2025]"
                >
                  PugArch Technology Pvt Ltd
                </h3>
                <p className="text-[13px] sm:text-sm text-[#4A4E59] leading-relaxed">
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
            </div>
          </div>

          {/* Inquiry Forms (first on mobile, right on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col">
            <div className="relative overflow-hidden flex-1 flex flex-col p-5 sm:p-8 lg:p-10 rounded-[22px] sm:rounded-[26px] bg-white border border-[#E9DCEB] shadow-[0_24px_60px_-28px_rgba(80,40,112,0.32)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(224,80,106,0.09)_0%,rgba(80,40,112,0.05)_45%,transparent_72%)]"
              />

              <div className="relative z-10 flex-1 flex flex-col">
                {/* Animated Form Type Selection */}
                <div className="mb-6 sm:mb-7">
                  <div className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B3A92] mb-2.5">
                    Select Inquiry Type
                  </div>
                  <div
                    role="tablist"
                    aria-label="Select form type"
                    className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#F5EFF8] border border-[#E6D9EE]"
                  >
                    {FORM_OPTIONS.map((option) => {
                      const isActive = activeForm === option.id;
                      const TabIcon = option.icon;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleFormSwitch(option.id)}
                          className={`relative min-h-[46px] py-2.5 px-2 sm:px-3.5 rounded-xl text-[11px] sm:text-xs md:text-sm font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none ${
                            isActive
                              ? 'text-white'
                              : 'text-[#502870]/80 hover:text-[#1D2025]'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="contact-form-tab-pill"
                              transition={
                                reduced
                                  ? { duration: 0 }
                                  : { type: 'spring', stiffness: 420, damping: 32 }
                              }
                              className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#1f0d30] via-[#502870] to-[#B81020] shadow-[0_10px_24px_-10px_rgba(80,40,112,0.7)]"
                            />
                          )}
                          <span className="relative z-10 inline-flex items-center justify-center gap-1.5 sm:gap-2">
                            <TabIcon
                              className={`h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-300 ${
                                isActive ? 'scale-105' : 'opacity-75'
                              }`}
                              aria-hidden={true}
                            />
                            <span>{option.label}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Animated Form Header & Panel */}
                <AnimatePresence mode="wait" initial={false} custom={tabDirection}>
                  <motion.div
                    key={activeForm}
                    custom={tabDirection}
                    initial={
                      reduced
                        ? { opacity: 1 }
                        : { opacity: 0, x: tabDirection * 22, filter: 'blur(4px)' }
                    }
                    animate={
                      reduced
                        ? { opacity: 1 }
                        : { opacity: 1, x: 0, filter: 'blur(0px)' }
                    }
                    exit={
                      reduced
                        ? { opacity: 0 }
                        : { opacity: 0, x: tabDirection * -22, filter: 'blur(4px)' }
                    }
                    transition={{ duration: reduced ? 0 : 0.24, ease: EASE_OUT }}
                  >
                    <div className="mb-6 pb-5 border-b border-[#EFE6F4]">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F1FA] border border-[#E9DCEB] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B81020] mb-2.5">
                        {currentFormMeta.eyebrow}
                      </div>
                      <h2
                        style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                        className="text-2xl sm:text-[28px] font-light tracking-[-0.02em] leading-snug text-[#1D2025]"
                      >
                        {currentFormMeta.title}
                      </h2>
                      <p className="text-xs sm:text-[13px] text-slate-500 mt-1.5">
                        Our team strives to respond to all inquiries within 24-48 business hours.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Shared First Name & Last Name */}
                        <div>
                          <label
                            htmlFor={`${activeForm}-firstName`}
                            className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                          >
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
                          <label
                            htmlFor={`${activeForm}-lastName`}
                            className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                          >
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
                          <label
                            htmlFor={`${activeForm}-email`}
                            className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                          >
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
                              <label
                                htmlFor="partnership-company"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="partnership-designation"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="partnership-website"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="partnership-industry"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="partnership-goal"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="partnership-message"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="joinUs-phone"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="joinUs-linkedin"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="joinUs-role"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="joinUs-resume"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="joinUs-portfolio"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="joinUs-whyJoin"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="service-contact"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="service-organization"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="service-serviceType"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                              <label
                                htmlFor="service-projectBrief"
                                className="block text-xs font-semibold text-[#2E1A42] mb-1.5"
                              >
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
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#C9B3DC] accent-[#502870]"
                        />
                        <span>
                          I explicitly opt in to receive consultation updates via email or official
                          WhatsApp Business in accordance with PugArch&apos;s{' '}
                          <button
                            type="button"
                            onClick={() => onNavigate('whatsapp-policy')}
                            className="text-[#6B3A92] hover:text-[#1f0d30] font-medium underline cursor-pointer"
                          >
                            WhatsApp Policy
                          </button>{' '}
                          and{' '}
                          <button
                            type="button"
                            onClick={() => onNavigate('privacy')}
                            className="text-[#6B3A92] hover:text-[#1f0d30] font-medium underline cursor-pointer"
                          >
                            Privacy Policy
                          </button>
                          .
                        </span>
                      </label>

                      <button
                        type="submit"
                        className="group w-full min-h-[50px] py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#1f0d30] via-[#502870] to-[#B81020] text-white text-sm font-semibold shadow-[0_14px_30px_-12px_rgba(80,40,112,0.75)] hover:shadow-[0_18px_36px_-12px_rgba(184,16,32,0.55)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all duration-300 cursor-pointer inline-flex items-center justify-center gap-2"
                      >
                        <span>{currentFormMeta.buttonLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {submittedMessage && (
                          <motion.div
                            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                            transition={{ duration: 0.22, ease: EASE_OUT }}
                            className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-start justify-between gap-4"
                          >
                            <span className="inline-flex items-start gap-2.5 leading-relaxed">
                              <CheckCircle2
                                className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>
                                {submittedMessage} Our Nagpur &amp; Mumbai team ({COMPANY_INFO.email}{' '}
                                · {COMPANY_INFO.phone}) responds within 24-48 business hours.
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => setSubmittedMessage(null)}
                              className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline cursor-pointer shrink-0"
                            >
                              Dismiss
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </form>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-auto pt-6">
                  <div className="pt-5 border-t border-[#EFE6F4] flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B81020]" aria-hidden="true" />
                      <span>Direct PugArch Engineering &amp; Advisory Desk</span>
                    </span>
                    <span className="inline-flex items-center gap-3 font-medium text-[#502870]">
                      <span>Nagpur &amp; Mumbai</span>
                      <span aria-hidden="true" className="text-[#D4C2E2]">•</span>
                      <span className="tabular-nums">24–48h Response</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice & We Value Your Time */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          <div className="relative overflow-hidden lg:col-span-7 p-6 sm:p-8 rounded-[22px] bg-white border border-[#E9DCEB] shadow-[0_14px_34px_-22px_rgba(80,40,112,0.28)] flex flex-col justify-between">
            <div className="space-y-3.5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#502870] to-[#E0506A] text-white shadow-[0_8px_18px_-8px_rgba(80,40,112,0.55)] flex items-center justify-center shrink-0">
                  <ShieldAlert className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B3A92]">
                  Private Entity &amp; WhatsApp Governance
                </span>
              </div>
              <h2
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                className="text-2xl sm:text-[26px] font-light tracking-[-0.02em] text-[#1D2025]"
              >
                Important Notice
              </h2>
              <p className="text-sm text-[#3F434D] leading-relaxed">
                <strong className="font-semibold text-[#1D2025]">PugArch Technology Pvt Ltd</strong>{' '}
                is a private technology service provider. We are{' '}
                <strong className="font-semibold text-[#B81020]">NOT</strong> a government authority
                or government department.
              </p>
              <p className="text-sm text-[#3F434D] leading-relaxed">
                If you are seeking government services, official certificates, licenses, or
                governmental assistance, please contact the relevant government department directly.
                We provide technology platforms and software services only.
              </p>
              <p className="text-sm text-[#3F434D] leading-relaxed">
                For WhatsApp-related inquiries, please refer to our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('whatsapp-policy')}
                  className="text-[#6B3A92] hover:text-[#B81020] font-semibold underline cursor-pointer transition-colors"
                >
                  WhatsApp Usage Policy
                </button>{' '}
                page.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden lg:col-span-5 p-6 sm:p-8 rounded-[22px] bg-gradient-to-br from-white via-white to-[#F7F1FA] border border-[#E9DCEB] shadow-[0_14px_34px_-22px_rgba(80,40,112,0.28)] flex flex-col justify-between gap-6">
            <div className="space-y-3.5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#502870] to-[#E0506A] text-white shadow-[0_8px_18px_-8px_rgba(80,40,112,0.55)] flex items-center justify-center shrink-0">
                  <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B3A92]">
                  Response Commitment
                </span>
              </div>
              <h2
                style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
                className="text-2xl sm:text-[26px] font-light tracking-[-0.02em] text-[#1D2025]"
              >
                We Value Your Time
              </h2>
              <p className="text-sm text-[#4A4E59] leading-relaxed">
                Our team strives to respond to all inquiries within{' '}
                <strong className="font-semibold text-[#1D2025]">24-48 business hours</strong>. For
                urgent technical issues affecting active services, please mention{' '}
                <span className="inline-block px-2 py-0.5 rounded-md bg-[#F4ECF8] border border-[#E4D7EE] text-xs font-bold tracking-wide text-[#B81020]">
                  &ldquo;URGENT&rdquo;
                </span>{' '}
                in your email subject line.
              </p>
            </div>

            <div className="pt-4 border-t border-[#ECE2F2] flex items-center justify-between gap-3 text-xs">
              <span className="font-semibold uppercase tracking-[0.14em] text-[#6B3A92]">
                Typical SLA
              </span>
              <span className="rounded-full bg-[#F4ECF8] border border-[#E4D7EE] px-3 py-1 font-semibold text-[#502870] tabular-nums">
                24–48 Business Hours
              </span>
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
