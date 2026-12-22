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
                F
              </span>
              <span className="font-bebas text-2xl tracking-[0.22em] text-white">
                FACILITYOPS
              </span>
            </div>
            <p className="text-xs font-light leading-relaxed text-[#A0A0A0]">
              Effortless facility oversight—manage workforce, assets, and
              maintenance schedules with one smart system.
            </p>
          </div>

          {/* Column 2: Modules */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4A95F] mb-4">
              Core Modules
            </h3>
            <ul className="space-y-2 text-xs text-[#A0A0A0]">
              <li>Real-Time Workforce Tracking</li>
              <li>Asset &amp; Inventory Management</li>
              <li>Maintenance Scheduling &amp; Alerts</li>
              <li>Incident Reporting &amp; Tracking</li>
            </ul>
          </div>

          {/* Column 3: Governance */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4A95F] mb-4">
              Governance
            </h3>
            <ul className="space-y-2 text-xs text-[#A0A0A0]">
              <li>Compliance &amp; Vendor Management</li>
              <li>Multi-Location Dashboards</li>
              <li>SLA Audit Logs</li>
              <li>Preventive Maintenance</li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4A95F] mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-xs text-[#A0A0A0]">
              <li>info@pugarch.in</li>
              <li>PugArch Technology</li>
              <li>Facility Management Suite</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A0A0A0]">
          <p>© {new Date().getFullYear()} PugArch Facility Management Solution. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
