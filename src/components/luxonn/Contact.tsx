'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Contact() {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    interest: '',
  });

  const isActive = (field: keyof typeof formValues) =>
    focusedField === field || formValues[field].length > 0;

  return (
    <section
      id="luxonn-contact"
      className="relative w-full py-24 bg-[#111111] border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-stretch">
        {/* Left: Info + Grayscale Map Placeholder */}
        <div className="flex flex-col justify-between gap-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4A95F]">
              Facility Deployment
            </span>
            <h2 className="mt-2 font-bebas text-5xl sm:text-6xl uppercase tracking-[0.1em] text-white leading-none">
              Schedule A Walkthrough
            </h2>

            <div className="mt-8 space-y-4 text-sm text-[#A0A0A0]">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#D4A95F]" aria-hidden="true" />
                <span>Multi-Location Commercial Campuses &amp; Industrial Parks</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#D4A95F]" aria-hidden="true" />
                <span>24/7 SLA &amp; Maintenance Alert Desk</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#D4A95F]" aria-hidden="true" />
                <span>info@pugarch.in</span>
              </div>
            </div>
          </div>

          {/* Grayscale Map Placeholder that gains color & scales on hover */}
          <div className="group relative h-56 overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A]">
            <Image
              src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80"
              alt="Manhattan private office location map"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale contrast-125 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 rounded-full bg-black/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7C98B] border border-white/15">
              Workforce · Assets · Maintenance
            </div>
          </div>
        </div>

        {/* Right: Glassmorphism Inquiry Form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="glass rounded-2xl p-8 sm:p-10 flex flex-col justify-between gap-6"
        >
          <div className="space-y-6">
            <div>
              <h3 className="font-bebas text-3xl tracking-[0.08em] text-white">
                Request Live Demo
              </h3>
              <p className="mt-1 text-xs text-[#A0A0A0]">
                Configure multi-location facility dashboards for your team.
              </p>
            </div>

            {(
              [
                { id: 'name', label: 'Full Name', type: 'text' },
                { id: 'email', label: 'Private Email', type: 'email' },
                { id: 'interest', label: 'Facility Sites / Asset Count', type: 'text' },
              ] as const
            ).map((field) => {
              const active = isActive(field.id);
              return (
                <div key={field.id} className="relative pt-4">
                  <label
                    htmlFor={`luxonn-${field.id}`}
                    className={`pointer-events-none absolute left-0 transition-all duration-200 uppercase tracking-[0.18em] ${
                      active
                        ? 'top-0 text-[10px] font-semibold text-[#D4A95F]'
                        : 'top-5 text-xs text-[#A0A0A0]'
                    }`}
                  >
                    {field.label}
                  </label>
                  <input
                    id={`luxonn-${field.id}`}
                    type={field.type}
                    value={formValues[field.id]}
                    onFocus={() => setFocusedField(field.id)}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) =>
                      setFormValues((prev) => ({
                        ...prev,
                        [field.id]: e.target.value,
                      }))
                    }
                    className="w-full border-b border-white/20 bg-transparent py-2 text-sm text-white focus:border-[#D4A95F] transition-colors"
                  />
                </div>
              );
            })}
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#D4A95F] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#050505] shadow-[0_0_24px_rgba(212,169,95,0.35)] hover:bg-[#E7C98B] transition-colors cursor-pointer"
          >
            Request Facility Demo
          </button>
        </form>
      </div>
    </section>
  );
}
