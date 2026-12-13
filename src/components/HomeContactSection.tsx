'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from 'lucide-react';

const INTEREST_OPTIONS = ['A Partnership', 'A Service', 'Join Us'] as const;

export function HomeContactSection() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [step, setStep] = useState<'select' | 'details' | 'submitted'>('select');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const toggleInterest = (option: string) => {
    setSelectedInterests((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleNext = () => {
    if (selectedInterests.length === 0) {
      setSelectedInterests(['A Service']);
    }
    setStep('details');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('submitted');
  };

  const handleReset = () => {
    setSelectedInterests([]);
    setName('');
    setEmail('');
    setMessage('');
    setStep('select');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left Copy */}
      <div className="lg:col-span-6 space-y-5">
        <div className="text-xs font-mono font-bold tracking-wider uppercase text-[#5D297D]">
          CONTACT
        </div>

        <h2
          className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight leading-[1.1]"
          style={{ textWrap: 'balance' }}
        >
          Got a Project?
          <br />
          Let{' '}
          <span className="bg-gradient-to-r from-[#5D297D] to-[#BC1823] bg-clip-text text-transparent">
            PugArch
          </span>{' '}
          Bring It To Life!
        </h2>

        <p className="text-sm sm:text-base text-slate-500 font-medium">
          Innovative Solutions. Expert Teams. Proven Success.
        </p>

        <ul className="space-y-3 pt-2">
          {[
            '15+ years of expertise in cutting-edge IT solutions and digital transformation.',
            '50+ certified tech professionals turning ideas into reality.',
            '300+ successful projects delivered globally across industries.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F5F0F9] text-[#5D297D] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Interactive Card */}
      <div className="lg:col-span-6">
        <div className="glass-card-elevated rounded-3xl p-6 sm:p-8 max-w-lg lg:ml-auto shadow-[0_20px_50px_-14px_rgba(93,41,125,0.16)]">
          {step === 'select' && (
            <div className="space-y-5 animate-fade-slide-up">
              <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900">
                You are interested in...
              </h3>

              <div className="space-y-3">
                {INTEREST_OPTIONS.map((option) => {
                  const checked = selectedInterests.includes(option);
                  return (
                    <label
                      key={option}
                      className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl border cursor-pointer transition-all ${
                        checked
                          ? 'bg-[#F5F0F9]/80 border-[#5D297D] shadow-2xs'
                          : 'bg-white/90 border-slate-200 hover:border-[#5D297D]/45'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleInterest(option)}
                        className="sr-only"
                      />
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                          checked
                            ? 'bg-[#5D297D] border-[#5D297D] text-white'
                            : 'bg-white border-slate-300 text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm font-medium text-slate-800">{option}</span>
                    </label>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="w-full py-3.5 px-6 rounded-full btn-brand-primary text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {step === 'details' && (
            <form onSubmit={handleSubmit} className="space-y-4 animate-fade-slide-up">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Tell us about your inquiry
                </h3>
                <button
                  type="button"
                  onClick={() => setStep('select')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#5D297D] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Back
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedInterests.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-[#F5F0F9] border border-[#5D297D]/20 text-[11px] font-semibold text-[#5D297D]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:outline-none focus:border-[#5D297D] focus:ring-2 focus:ring-[#5D297D]/15"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work Email *"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:outline-none focus:border-[#5D297D] focus:ring-2 focus:ring-[#5D297D]/15"
                />
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Brief project or partnership details..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:outline-none focus:border-[#5D297D] focus:ring-2 focus:ring-[#5D297D]/15 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-full btn-brand-primary text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Send Inquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          )}

          {step === 'submitted' && (
            <div className="py-6 text-center space-y-3 animate-fade-slide-up">
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900">
                Thank you, {name || 'Partner'}!
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We&apos;ve received your inquiry for{' '}
                <strong className="text-slate-900">{selectedInterests.join(', ')}</strong>. Our team
                will reach out within 24-48 business hours.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded-full btn-brand-secondary text-xs font-semibold cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
