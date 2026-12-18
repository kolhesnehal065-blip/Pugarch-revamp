'use client';

import { useState } from 'react';

export function Reservations() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="basilico-reservations"
      className="relative w-full py-24 overflow-hidden bg-[#070707]"
    >
      {/* Subtle Gold Glowing Radial Background */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(217,163,95,0.28) 0%, rgba(201,122,43,0.08) 45%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-[#070707]/50 p-8 sm:p-12 backdrop-blur-md shadow-[0_0_30px_rgba(217,163,95,0.1)]">
          <div className="text-center mb-8">
            <span className="text-xs font-light uppercase tracking-[0.28em] text-[#D9A35F]">
              Table Reservations
            </span>
            <h2 className="mt-2 font-serif text-4xl text-white">
              Reserve Your Evening
            </h2>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="basilico-date"
                  className="block text-[10px] font-light uppercase tracking-[0.2em] text-[#BDBDBD] mb-2"
                >
                  Date
                </label>
                <input
                  id="basilico-date"
                  type="date"
                  defaultValue="2026-12-24"
                  className="w-full rounded-xl border border-white/15 bg-[#121212] px-3.5 py-2.5 text-sm font-light text-white focus:border-[#D9A35F]"
                />
              </div>

              <div>
                <label
                  htmlFor="basilico-time"
                  className="block text-[10px] font-light uppercase tracking-[0.2em] text-[#BDBDBD] mb-2"
                >
                  Time
                </label>
                <select
                  id="basilico-time"
                  defaultValue="19:30"
                  className="w-full rounded-xl border border-white/15 bg-[#121212] px-3.5 py-2.5 text-sm font-light text-white focus:border-[#D9A35F]"
                >
                  <option value="18:00" className="bg-[#121212] text-white">
                    6:00 PM
                  </option>
                  <option value="19:30" className="bg-[#121212] text-white">
                    7:30 PM
                  </option>
                  <option value="21:00" className="bg-[#121212] text-white">
                    9:00 PM
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="basilico-guests"
                  className="block text-[10px] font-light uppercase tracking-[0.2em] text-[#BDBDBD] mb-2"
                >
                  Guests
                </label>
                <select
                  id="basilico-guests"
                  defaultValue="2"
                  className="w-full rounded-xl border border-white/15 bg-[#121212] px-3.5 py-2.5 text-sm font-light text-white focus:border-[#D9A35F]"
                >
                  <option value="2" className="bg-[#121212] text-white">
                    2 Guests
                  </option>
                  <option value="4" className="bg-[#121212] text-white">
                    4 Guests
                  </option>
                  <option value="6" className="bg-[#121212] text-white">
                    6 Guests
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="basilico-requests"
                className="block text-[10px] font-light uppercase tracking-[0.2em] text-[#BDBDBD] mb-2"
              >
                Special Requests
              </label>
              <textarea
                id="basilico-requests"
                rows={3}
                placeholder="Dietary preferences, cellar pairing, or celebration notes..."
                className="w-full rounded-xl border border-white/15 bg-[#121212] px-4 py-3 text-sm font-light text-white placeholder:text-[#BDBDBD]/50 focus:border-[#D9A35F]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full border border-[#D9A35F] bg-[#D9A35F] py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#070707] shadow-[0_0_30px_rgba(217,163,95,0.25)] hover:bg-[#C97A2B] hover:border-[#C97A2B] transition-colors cursor-pointer"
            >
              {submitted ? 'Reservation Request Received' : 'Confirm Reservation'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
