'use client';

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#070707] pt-16 pb-10">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-3">
            <div className="font-serif text-3xl text-white">
              PugArch <span className="text-[#D9A35F]">EMS.</span>
            </div>
            <p className="text-xs font-light leading-relaxed text-[#BDBDBD] max-w-xs">
              Smarter employee management in one dashboard—attendance, schedules,
              performance, and documentation with ease.
            </p>
          </div>

          <div className="space-y-2 text-xs font-light text-[#BDBDBD]">
            <div className="text-[10px] uppercase tracking-[0.24em] text-[#D9A35F] mb-3">
              Platform Contact
            </div>
            <p>PugArch Technology · Workforce Suite</p>
            <p>24/7 Biometric &amp; Payroll Sync</p>
            <p>info@pugarch.in</p>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-[#D9A35F] mb-3">
              Private Dispatch
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2"
            >
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Newsletter email"
                className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-light text-white placeholder:text-[#BDBDBD]/60 focus:border-[#D9A35F]"
              />
              <button
                type="submit"
                className="rounded-full border border-[#D9A35F] px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-[#D9A35F] hover:bg-[#D9A35F] hover:text-[#070707] transition-colors cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-light text-[#BDBDBD]">
          <p>© {new Date().getFullYear()} PugArch Employee Management Solution. All rights reserved.</p>
          <span>Unified HR &amp; Payroll</span>
        </div>
      </div>
    </footer>
  );
}
