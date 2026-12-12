import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LIVE_PROJECTS, PRODUCT_TILES, PrototypeKey, RouteKey } from '../data/pugarchData';
import { ProductShowcases } from '../components/ProductShowcases';
import { SmoothReveal } from '../components/SmoothReveal';
import { TiltCard } from '../components/TiltCard';

interface WorkPageProps {
  activeProto: PrototypeKey;
  onSelectPrototype: (proto: PrototypeKey) => void;
  onNavigate: (route: RouteKey) => void;
}

type CategoryFilter = 'all' | 'workforce' | 'govtech' | 'enterprise';

interface FsmFeedItem {
  id: string;
  title: string;
  subtitle: string;
  status: 'SYNCED' | 'QUEUED';
}

export function WorkPage({ activeProto, onSelectPrototype, onNavigate }: WorkPageProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const stageRef = useRef<HTMLDivElement>(null);

  // Prototype 1: EMS state
  const [emsSite, setEmsSite] = useState('Nagpur HQ — Manewada (Lat 21.10, Lng 79.10)');
  const [emsScanStatus, setEmsScanStatus] = useState('Liveness Ready · 99.4% Confidence');
  const [emsLatestBadge, setEmsLatestBadge] = useState('VERIFIED');
  const [emsPunched, setEmsPunched] = useState(false);

  // Prototype 2: FSM state
  const [fsmOffline, setFsmOffline] = useState(false);
  const [fsmFeed, setFsmFeed] = useState<FsmFeedItem[]>([
    {
      id: 'init-1',
      title: '10:15 AM · Vidarbha Agro Distributors',
      subtitle: 'Geo-tagged Order #ORD-8821 · ₹48,500',
      status: 'SYNCED',
    },
    {
      id: 'init-2',
      title: '12:40 PM · Hingna MIDC Industrial Depot',
      subtitle: 'Inventory Audit + Fuel Receipt OCR (₹620)',
      status: 'SYNCED',
    },
  ]);

  // Prototype 3: Forest state
  const [forestAlertCount, setForestAlertCount] = useState(1);
  const [forestLogText, setForestLogText] = useState(
    '[LOG 14:22] Beat Guard #FG-09 verified boundary pillar #42 with geo-stamped photo proof.',
  );

  // Prototype 4: Facility state
  const [facilitySignedOff, setFacilitySignedOff] = useState(false);

  // Prototype 5: jsgSmile state
  const [jsgAwarded, setJsgAwarded] = useState(false);

  const filteredTiles = PRODUCT_TILES.filter((tile) => {
    if (category === 'all') return true;
    return tile.category === category || tile.secondaryCategory === category;
  });

  const handleCategoryChange = (cat: CategoryFilter) => {
    setCategory(cat);
    const firstMatch = PRODUCT_TILES.find(
      (t) => cat === 'all' || t.category === cat || t.secondaryCategory === cat,
    );
    if (firstMatch) {
      onSelectPrototype(firstMatch.key);
    }
  };

  const launchSandbox = (key: PrototypeKey) => {
    onSelectPrototype(key);
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const triggerEmsFaceScan = () => {
    setEmsScanStatus('Scanning Liveness Biometrics...');
    window.setTimeout(() => {
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setEmsScanStatus(`Verified at ${now} · 99.7% Match`);
      setEmsLatestBadge(`${now} IN`);
      setEmsPunched(true);
    }, 350);
  };

  const toggleFsmNetwork = () => {
    if (fsmOffline) {
      setFsmOffline(false);
      setFsmFeed((prev) => prev.map((item) => ({ ...item, status: 'SYNCED' })));
    } else {
      setFsmOffline(true);
    }
  };

  const logFsmVisit = () => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newItem: FsmFeedItem = {
      id: `visit-${Date.now()}`,
      title: `${now} · Wardha Road Retail Hub`,
      subtitle: 'Geo-tagged Beat Check-In + Stock Proof',
      status: fsmOffline ? 'QUEUED' : 'SYNCED',
    };
    setFsmFeed((prev) => [newItem, ...prev]);
  };

  const triggerForestIncident = () => {
    const next = forestAlertCount + 1;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setForestAlertCount(next);
    setForestLogText(
      `[ALERT ${now}] Geo-tagged Tiger Pugmark & Acoustic Log uploaded from Compartment #C-114 (Lat 20.241, Lng 79.360).`,
    );
  };

  const queuedCount = fsmFeed.filter((item) => item.status === 'QUEUED').length;
  const activeTileMeta = PRODUCT_TILES.find((t) => t.key === activeProto) ?? PRODUCT_TILES[0];

  return (
    <main className="relative z-10 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-6" aria-label="Breadcrumb">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#5D297D] cursor-pointer"
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-semibold">Our Work &amp; Live Prototypes</span>
        </nav>

        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-mono font-semibold text-[#BC1823] mb-2">
              Our Work · Interactive Product Sandboxes
            </div>
            <h1
              className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Flagship Platforms &amp; Live Prototypes
            </h1>
            <p className="text-slate-600 text-base sm:text-lg mt-3 max-w-2xl">
              Select any PugArch software platform below to test an interactive simulation of its field,
              workforce, spatial GIS, or procurement workflow.
            </p>
          </div>

          {/* Segmented Category Filter */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 border border-slate-200/70 rounded-2xl self-start lg:self-auto">
            {(
              [
                { id: 'all', label: 'All Work (5)' },
                { id: 'workforce', label: 'Workforce & Field' },
                { id: 'govtech', label: 'GovTech & Forest' },
                { id: 'enterprise', label: 'Facility & SHG' },
              ] as { id: CategoryFilter; label: string }[]
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleCategoryChange(btn.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  category === btn.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* 5 Product Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-8 items-stretch" role="tablist" aria-label="Select Platform Prototype">
          {filteredTiles.map((tile) => {
            const isSelected = activeProto === tile.key;
            return (
              <TiltCard
                key={tile.key}
                onClick={() => onSelectPrototype(tile.key)}
                className={`text-left p-4 rounded-2xl bg-white transition-all cursor-pointer h-full ${
                  isSelected
                    ? 'border-2 border-[#5D297D] shadow-md'
                    : 'border border-slate-200 hover:border-blue-300 shadow-(--shadow-soft)'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5 tabular-nums">
                  <span className="font-semibold text-slate-600">{tile.badge}</span>
                  <span className={isSelected ? 'text-[#5D297D] font-bold' : 'text-slate-400'}>
                    {isSelected ? 'Active' : 'Select'}
                  </span>
                </div>
                <div className="font-display font-bold text-sm text-slate-900">{tile.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{tile.subtitle}</div>
              </TiltCard>
            );
          })}
        </div>

        {/* Interactive Prototype Stage */}
        <div
          ref={stageRef}
          className="rounded-3xl bg-white border border-slate-200 shadow-(--shadow-elevated) overflow-hidden mb-16"
        >
          {/* Browser Chrome Top Bar */}
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#BC1823]" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-amber-400" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="ml-2 px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-600">
                {activeTileMeta.sandboxUrl}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {activeTileMeta.liveUrl && (
                <a
                  href={activeTileMeta.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-blue-300 text-[11px] font-mono font-semibold text-[#5D297D] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Visit Live Portal</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              )}
              <span className="text-[11px] font-mono font-semibold text-[#5D297D]">
                Interactive Prototype · Test Controls Below
              </span>
            </div>
          </div>

          {/* PROTOTYPE VIEWPORT WITH SMOOTH CSS ENTRANCE */}
          <div key={activeProto} className="animate-fade-slide-up">
          {/* PROTOTYPE 1: PUGARCH EMS */}
          {activeProto === 'ems' && (
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono font-bold text-[#5D297D]">PugArch EMS · Workforce OS</div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 leading-tight">
                  AI Face-ID Attendance, Geofencing &amp; Payroll Automation
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Eliminates proxy punching across distributed branch offices and field sites with anti-spoof
                  facial recognition, 100m GPS geofence locks, and automated shift-to-payroll calculation.
                </p>
                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-700 font-bold" aria-hidden="true">✓</span>
                    Sub-second liveness facial verification
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-700 font-bold" aria-hidden="true">✓</span>
                    Dynamic multi-shift roster &amp; overtime engine
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-700 font-bold" aria-hidden="true">✓</span>
                    Instant leave approvals &amp; statutory compliance reports
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <label htmlFor="ems-site-select" className="block text-xs font-mono text-slate-500">
                      Active Site Geofence
                    </label>
                    <select
                      id="ems-site-select"
                      value={emsSite}
                      onChange={(e) => setEmsSite(e.target.value)}
                      className="mt-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 focus:border-[#5D297D]"
                    >
                      <option value="Nagpur HQ — Manewada (Lat 21.10, Lng 79.10)">
                        Nagpur HQ — Manewada Zone
                      </option>
                      <option value="Mumbai Branch — Kandivali (W) (Lat 19.20, Lng 72.85)">
                        Mumbai Branch — Kandivali (W)
                      </option>
                      <option value="Pench Forest Circle — Gate 04 (Lat 21.64, Lng 79.22)">
                        Pench Field Station — Gate 04
                      </option>
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={triggerEmsFaceScan}
                    className="px-4 py-2.5 rounded-xl bg-[#5D297D] hover:bg-[#3F1A57] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Run Live Face-ID Punch
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative h-44 rounded-2xl bg-slate-900 overflow-hidden flex flex-col items-center justify-center text-white p-4 border border-slate-800">
                    <div className="scan-beam absolute inset-x-4 h-0.5 bg-cyan-400" aria-hidden="true" />
                    <div className="w-14 h-14 rounded-full border-2 border-dashed border-cyan-400 flex items-center justify-center mb-2">
                      <span className="font-mono text-xs text-cyan-300 font-bold">ID</span>
                    </div>
                    <div className="text-xs font-mono text-cyan-300 text-center tabular-nums">{emsScanStatus}</div>
                    <div className="text-[11px] font-mono text-slate-400 mt-1 text-center tabular-nums">{emsSite}</div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] font-mono font-bold text-slate-500">Live Shift Roster</div>
                      <div className="mt-2 space-y-2 text-xs">
                        <div className="flex justify-between items-center py-1 border-b border-slate-100">
                          <span className="font-semibold text-slate-800">Aarav Deshmukh (Lead)</span>
                          <span className="font-mono text-[11px] text-emerald-700 tabular-nums">09:02 AM IN</span>
                        </div>
                        <div className="flex justify-between items-center py-1 border-b border-slate-100">
                          <span className="font-semibold text-slate-800">Snehal Kulkarni (Ops)</span>
                          <span className="font-mono text-[11px] text-emerald-700 tabular-nums">09:14 AM IN</span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                          <span className="font-semibold text-slate-800">Rohan Joshi (Field)</span>
                          <span
                            className={`font-mono text-[11px] font-semibold tabular-nums ${
                              emsPunched ? 'text-emerald-700' : 'text-[#5D297D]'
                            }`}
                          >
                            {emsLatestBadge}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                      <span>
                        Present: <strong className="text-slate-900">142 / 146</strong>
                      </span>
                      <span className="text-emerald-700 font-bold">97.2% SLA</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PROTOTYPE 2: PUGARCH FSM */}
          {activeProto === 'fsm' && (
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono font-bold text-[#BC1823]">PugArch FSM · Field Service</div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 leading-tight">
                  Beat Route Planning, Offline Vault &amp; Instant Expense Claims
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Built for distributed field executives operating across low-connectivity territories—featuring
                  automated beat check-ins, receipt OCR expense logging, and queue-guaranteed offline sync.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={toggleFsmNetwork}
                    className={`px-4 py-2.5 rounded-xl text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      fsmOffline ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-700 hover:bg-emerald-800'
                    }`}
                  >
                    {fsmOffline ? 'Network: Offline (Switch Online)' : 'Network: Online (Simulate Offline)'}
                  </button>
                  <button
                    type="button"
                    onClick={logFsmVisit}
                    className="px-4 py-2.5 rounded-xl bg-[#BC1823] hover:bg-[#E51922] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Log Beat Check-In
                  </button>
                </div>
              </div>
              <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
                  <span className="font-bold text-slate-800">Beat Route #NGP-09 · Live Telemetry</span>
                  <span
                    className={`font-semibold ${fsmOffline ? 'text-amber-700' : 'text-emerald-700'}`}
                  >
                    {fsmOffline
                      ? `Offline SQLite Vault · ${queuedCount} Queued`
                      : `Cloud Synced · ${queuedCount} Queued`}
                  </span>
                </div>
                <div className="space-y-2.5 text-xs max-h-60 overflow-y-auto">
                  {fsmFeed.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="font-bold text-slate-900">{item.title}</span>
                        <span className="block text-[11px] text-slate-500">{item.subtitle}</span>
                      </div>
                      <span
                        className={`font-mono text-[11px] font-semibold shrink-0 ${
                          item.status === 'QUEUED' ? 'text-amber-700' : 'text-emerald-700'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PROTOTYPE 3: FOREST MANAGEMENT SOLUTION */}
          {activeProto === 'forest' && (
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono font-bold text-emerald-700">
                  Spatial GIS · Forest Conservation
                </div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 leading-tight">
                  KML Compartment Patrol, Wildlife Sightings &amp; Fire Alerts
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Empowers forest beat guards and range officers with offline KML compartment boundaries,
                  timestamped photo-proof incident reporting, and real-time command room alerts.
                </p>
                <button
                  type="button"
                  onClick={triggerForestIncident}
                  className="px-4 py-2.5 rounded-xl bg-[#BC1823] hover:bg-[#E51922] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Simulate Geo-Tagged Patrol Alert
                </button>
              </div>
              <div className="lg:col-span-7 bg-slate-900 text-white rounded-2xl border border-slate-800 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
                  <span className="text-emerald-400 font-bold">Compartment KML #C-114 · Tadoba Buffer</span>
                  <span className="text-slate-400">GPS Accuracy: ±2.4m</span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700">
                    <div className="text-lg font-display font-extrabold text-emerald-400 font-mono tabular-nums">
                      18.4 km
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">Foot Patrol Logged</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700">
                    <div className="text-lg font-display font-extrabold text-cyan-400 font-mono tabular-nums">
                      14 / 14
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">Waterholes Verified</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700">
                    <div className="text-lg font-display font-extrabold text-amber-400 font-mono tabular-nums">
                      {String(forestAlertCount).padStart(2, '0')}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">Active Beat Alerts</div>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200 leading-relaxed">
                  {forestLogText}
                </div>
              </div>
            </div>
          )}

          {/* PROTOTYPE 4: FACILITY MANAGEMENT SOLUTION */}
          {activeProto === 'facility' && (
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono font-bold text-amber-700">Infrastructure &amp; Assets</div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 leading-tight">
                  QR Asset Tagging, Preventive Maintenance &amp; SLA Audits
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Centralizes multi-site building operations, HVAC/DG preventive maintenance schedules,
                  housekeeping checklists, and vendor SLA escalations.
                </p>
                <button
                  type="button"
                  onClick={() => setFacilitySignedOff((prev) => !prev)}
                  className="px-4 py-2.5 rounded-xl bg-[#5D297D] hover:bg-[#3F1A57] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {facilitySignedOff ? 'Reset QR Audit State' : 'Approve QR Maintenance Sign-Off'}
                </button>
              </div>
              <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className="font-bold text-slate-800">Multi-Site Asset Health Monitor</span>
                  <span className="text-emerald-700 font-bold">98.6% Uptime</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-bold text-slate-900">QR #AST-402 · Chiller Plant B (Tower 2)</span>
                    <span className="block text-[11px] text-slate-500">
                      Scheduled Preventive Audit · Technician On-Site
                    </span>
                  </div>
                  <span
                    className={`font-mono font-bold text-[11px] shrink-0 ${
                      facilitySignedOff ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {facilitySignedOff ? 'SIGNED OFF · SLA MET' : 'PENDING SIGN-OFF'}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-bold text-slate-900">QR #AST-118 · 500kVA DG Backup Unit</span>
                    <span className="block text-[11px] text-slate-500">
                      Fuel &amp; Load Bank Telemetry Verified
                    </span>
                  </div>
                  <span className="font-mono font-bold text-[11px] text-emerald-700 shrink-0">HEALTHY</span>
                </div>
              </div>
            </div>
          )}

          {/* PROTOTYPE 5: JSGSMILE E-PROCUREMENT & SHG PORTAL */}
          {activeProto === 'jsgsmile' && (
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono font-bold text-indigo-700">
                  jsgSmile · SHG &amp; e-Procurement
                </div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 leading-tight">
                  Transparent SHG Marketplace &amp; Audited RFQ Bidding
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Connects Self-Help Groups (SHGs) and institutional buyers with EntityLocker KYC verification,
                  automated L1/L2 bid evaluation, and ISO 27001-compliant audit logs.
                </p>
                <button
                  type="button"
                  onClick={() => setJsgAwarded((prev) => !prev)}
                  className="px-4 py-2.5 rounded-xl bg-[#5D297D] hover:bg-[#3F1A57] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {jsgAwarded ? 'Reset Sealed Bid View' : 'Run Automated L1 Bid Evaluation'}
                </button>
              </div>
              <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
                  <span className="font-bold text-slate-800">
                    Tender #JSG-2026-109 · 12,000 School Kits
                  </span>
                  <span className="font-bold text-[#5D297D]">
                    {jsgAwarded ? 'L1 Awarded · Audit Logged' : '3 Sealed Bids'}
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex flex-wrap justify-between items-center gap-2">
                    <span className="font-semibold text-slate-900">
                      Mahila Shakti SHG Federation (Nagpur)
                    </span>
                    <span
                      className={`font-mono font-bold tabular-nums ${
                        jsgAwarded ? 'text-emerald-700' : 'text-slate-700'
                      }`}
                    >
                      {jsgAwarded ? '₹18,40,000 · L1 WINNER' : '₹18,40,000 · KYC VERIFIED'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex flex-wrap justify-between items-center gap-2">
                    <span className="font-semibold text-slate-900">Vidarbha Handloom Cluster</span>
                    <span className="font-mono font-bold text-slate-500 tabular-nums">₹19,15,000 · KYC VERIFIED</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          </div>
        </div>

        {/* Structured Equal-Height Product Tiles Grid */}
        <SmoothReveal className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-mono font-bold text-[#5D297D]">Complete Product Portfolio</div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
                Architectural Product Tiles
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Select &ldquo;Launch Sandbox&rdquo; on any tile to load its simulator above.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredTiles.map((tile) => (
              <TiltCard
                key={tile.key}
                className="rounded-3xl bg-white border border-slate-200/90 shadow-(--shadow-soft) overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className={`h-1.5 w-full bg-gradient-to-r ${tile.accentGradient}`} />
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                      <span className="font-bold text-slate-700">{tile.badge}</span>
                      <span className="text-slate-400">{tile.index}</span>
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-xl text-slate-900">{tile.title}</h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{tile.description}</p>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">{tile.tags.join(' · ')}</div>
                  </div>
                </div>
                <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2.5">
                  <span className="text-[11px] font-mono font-semibold text-emerald-700 tabular-nums truncate">
                    {tile.metricsLabel}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    {tile.liveUrl && (
                      <a
                        href={tile.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => launchSandbox(tile.key)}
                      className={`px-3.5 py-1.5 rounded-xl text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${tile.buttonClasses}`}
                    >
                      Launch Sandbox ↑
                    </button>
                  </div>
                </div>
              </TiltCard>
            ))}

            {/* Custom Build Architecture Card */}
            <TiltCard className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white border border-slate-800 shadow-(--shadow-elevated) overflow-hidden flex flex-col justify-between h-full">
              <div>
                <div className="h-1.5 w-full bg-gradient-to-r from-[#BC1823] to-[#5D297D]" />
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                    <span className="font-bold text-red-300">Custom Engineering</span>
                    <span className="text-slate-400">06 / BESPOKE</span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-white">
                    Bespoke Enterprise &amp; Operational Builds
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    From custom GIS command centers to ISO 27001-certified enterprise portals, our Nagpur &amp;
                    Mumbai teams deliver end-to-end architecture.
                  </p>
                </div>
              </div>
              <div className="px-6 py-4 bg-white/[0.03] border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#BC1823] to-[#5D297D] text-white text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Request Custom Architecture →
                </button>
              </div>
            </TiltCard>
          </div>
        </SmoothReveal>

        {/* Detailed Product Showcases: Facility & Field Management Solutions */}
        <section className="mt-20 pt-16 border-t border-slate-200/80">
          <SmoothReveal>
          <ProductShowcases
            onOpenSandbox={launchSandbox}
            onNavigate={onNavigate}
            sectionLabel="Featured Company Products"
          />
          </SmoothReveal>
        </section>

        {/* Live Deployed Projects & Client Portals */}
        <section className="mt-20 pt-16 border-t border-slate-200/80 space-y-8" aria-labelledby="live-projects-heading">
          <SmoothReveal className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-bold text-[#BC1823]">
                Production Web &amp; Enterprise Portals
              </div>
              <h2
                id="live-projects-heading"
                className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1"
                style={{ textWrap: 'balance' }}
              >
                Live Projects Built by PugArch
              </h2>
            </div>
            <p className="text-xs text-slate-500 max-w-md">
              Explore live client websites, land-record portals, SHG marketplaces, and field management deployments engineered by our team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {LIVE_PROJECTS.map((project) => (
              <TiltCard
                key={project.id}
                className="rounded-3xl bg-white border border-slate-200/90 hover:border-blue-300 shadow-(--shadow-soft) overflow-hidden flex flex-col justify-between h-full transition-colors"
              >
                <div>
                  <div
                    className={`h-1.5 w-full ${
                      project.accent === 'red'
                        ? 'bg-gradient-to-r from-[#BC1823] to-amber-500'
                        : 'bg-gradient-to-r from-[#5D297D] to-cyan-500'
                    }`}
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                      <span
                        className={`font-semibold ${
                          project.accent === 'red' ? 'text-[#BC1823]' : 'text-[#5D297D]'
                        }`}
                      >
                        {project.index} · {project.category}
                      </span>
                      <span className="text-slate-400">LIVE</span>
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-lg text-slate-900">
                        {project.name}
                      </h3>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#5D297D] hover:underline mt-0.5 break-all"
                      >
                        <span>{project.domain}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{project.description}</p>
                  </div>
                </div>
                <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2.5">
                  {project.protoKey ? (
                    <button
                      type="button"
                      onClick={() => launchSandbox(project.protoKey!)}
                      className="text-xs font-semibold text-slate-700 hover:text-[#5D297D] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Interactive Demo ↑
                    </button>
                  ) : (
                    <span className="text-[11px] font-mono text-slate-500">Production Deployment</span>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      project.accent === 'red'
                        ? 'bg-[#BC1823] hover:bg-[#E51922]'
                        : 'bg-[#5D297D] hover:bg-[#3F1A57]'
                    }`}
                  >
                    <span>Visit Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </TiltCard>
            ))}

            {/* Balanced Full-Width Inquiry Card */}
            <TiltCard className="md:col-span-2 lg:col-span-3 rounded-3xl bg-slate-50/90 border border-slate-200 shadow-(--shadow-soft) p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 h-full">
              <div className="space-y-2 max-w-xl">
                <div className="text-xs font-mono font-bold text-[#5D297D]">
                  End-to-End Web &amp; Portal Delivery
                </div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">
                  Launch Your Next Enterprise Website or Portal With PugArch
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  From custom website development to spatial GIS systems and SHG e-procurement platforms, our Nagpur &amp; Mumbai teams build and maintain production web applications.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#BC1823] to-[#5D297D] text-white text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                Discuss Your Project →
              </button>
            </TiltCard>
          </div>
          </SmoothReveal>
        </section>
      </div>
    </main>
  );
}
