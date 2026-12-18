'use client';

export function Footer() {
  return (
    <footer className="w-full bg-[#050505] border-t border-white/10 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A95F] text-[#050505] font-bebas text-lg">
                L
              </span>
              <span className="font-bebas text-2xl tracking-[0.22em] text-white">
                LUXONN
              </span>
            </div>
            <p className="text-xs font-light leading-relaxed text-[#A0A0A0]">
              Ultra-prime architectural real estate brokerage &amp; private
              wealth advisory.
            </p>
          </div>

          {/* Column 2: Properties */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4A95F] mb-4">
              Properties
            </h3>
            <ul className="space-y-2 text-xs text-[#A0A0A0]">
              <li>Dubai · Palm Jumeirah</li>
              <li>New York · Central Park</li>
              <li>Miami · Star Island</li>
              <li>Lake Como · Villas</li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4A95F] mb-4">
              Company
            </h3>
            <ul className="space-y-2 text-xs text-[#A0A0A0]">
              <li>About Luxonn</li>
              <li>Advisory Services</li>
              <li>Private Press</li>
              <li>Global Offices</li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4A95F] mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-xs text-[#A0A0A0]">
              <li>concierge@luxonn.realty</li>
              <li>+1 (212) 555-0198</li>
              <li>432 Park Avenue, NY</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A0A0A0]">
          <p>© {new Date().getFullYear()} LUXONN Luxury Real Estate. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
