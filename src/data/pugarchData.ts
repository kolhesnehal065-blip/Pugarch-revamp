export type RouteKey =
  | 'home'
  | 'about'
  | 'products'
  | 'services'
  | 'work'
  | 'blogs'
  | 'careers'
  | 'contact'
  | 'talk-to-us'
  | 'legal-about'
  | 'legal-contact'
  | 'terms'
  | 'privacy'
  | 'whatsapp-policy';

export type PrototypeKey = 'ems' | 'fsm' | 'forest' | 'facility' | 'jsgsmile';

export interface RouteMeta {
  key: RouteKey;
  label: string;
  shortLabel: string;
  title: string;
  filename: string;
}

export const ROUTE_META: Record<RouteKey, RouteMeta> = {
  home: {
    key: 'home',
    label: 'Home',
    shortLabel: 'Home',
    title: 'PugArch Technology Pvt. Ltd. — Intelligent Enterprise & GovTech Solutions',
    filename: 'index.html',
  },
  about: {
    key: 'about',
    label: 'About Us',
    shortLabel: 'About',
    title: 'About Us — PugArch Technology Pvt. Ltd.',
    filename: 'about.html',
  },
  products: {
    key: 'products',
    label: 'Products',
    shortLabel: 'Products',
    title: 'Our Products — PugArch Technology Pvt. Ltd.',
    filename: 'products.html',
  },
  services: {
    key: 'services',
    label: 'Services',
    shortLabel: 'Services',
    title: 'Services & Capabilities — PugArch Technology Pvt. Ltd.',
    filename: 'services.html',
  },
  work: {
    key: 'work',
    label: 'Our Work',
    shortLabel: 'Our Work',
    title: 'Our Work & Live Prototypes — PugArch Technology Pvt. Ltd.',
    filename: 'work.html',
  },
  blogs: {
    key: 'blogs',
    label: 'Blogs',
    shortLabel: 'Blogs',
    title: 'Insights & Engineering Blogs — PugArch Technology Pvt. Ltd.',
    filename: 'blogs.html',
  },
  careers: {
    key: 'careers',
    label: 'Careers',
    shortLabel: 'Careers',
    title: 'Careers & Internships — PugArch Technology Pvt. Ltd.',
    filename: 'careers.html',
  },
  contact: {
    key: 'contact',
    label: 'Contact',
    shortLabel: 'Contact',
    title: 'Contact Us — PugArch Technology Pvt. Ltd.',
    filename: 'contact.html',
  },
  'talk-to-us': {
    key: 'talk-to-us',
    label: 'Talk to Us',
    shortLabel: 'Talk to Us',
    title: 'Talk to Us — PugArch Technology Pvt. Ltd.',
    filename: 'talk-to-us.html',
  },
  'legal-about': {
    key: 'legal-about',
    label: 'About PugArch Technology',
    shortLabel: 'About Us',
    title: 'About PugArch Technology — Legal & Compliance',
    filename: 'legal-about.html',
  },
  'legal-contact': {
    key: 'legal-contact',
    label: 'Contact Us',
    shortLabel: 'Contact',
    title: 'Contact Us — Legal & Compliance — PugArch Technology Pvt. Ltd.',
    filename: 'legal-contact.html',
  },
  terms: {
    key: 'terms',
    label: 'Terms & Conditions',
    shortLabel: 'Terms',
    title: 'Terms & Conditions — PugArch Technology Pvt. Ltd.',
    filename: 'terms.html',
  },
  privacy: {
    key: 'privacy',
    label: 'Privacy Policy',
    shortLabel: 'Privacy',
    title: 'Privacy Policy (ISO 27001 & DPDPA) — PugArch Technology Pvt. Ltd.',
    filename: 'privacy-policy.html',
  },
  'whatsapp-policy': {
    key: 'whatsapp-policy',
    label: 'WhatsApp Policy',
    shortLabel: 'WhatsApp Policy',
    title: 'WhatsApp Usage Policy — PugArch Technology Pvt. Ltd.',
    filename: 'whatsapp-policy.html',
  },
};

export const COMPANY_INFO = {
  name: 'PugArch Technology Pvt. Ltd.',
  shortName: 'PugArch',
  cin: 'U62013MH2023PTC416118',
  incorporated: 'December 27, 2023',
  email: 'info@pugarch.in',
  privacyEmail: 'privacy@pugarch.in',
  securityEmail: 'security@pugarch.in',
  phone: '+91 8180006916',
  hours: 'Monday to Saturday, 10:00 AM – 6:00 PM IST',
  website: 'https://www.pugarch.in',
  disclaimer:
    'PugArch Technology Pvt. Ltd. is a private IT solutions and software service provider and is not a government authority, department, or public-sector body. While our communication and enterprise software platforms may be utilized by organizations and government departments for operational workflows and citizen notifications, PugArch does not issue official government decisions, licenses, or certificates.',
  mission:
    'Our mission is to make the life of the people around us better and safer through technology and innovation. We strive to create solutions that not only solve problems but also enhance the quality of life for our community and beyond.',
  vision:
    'Our vision is to build reliable, accessible software that helps organizations and public institutions work with greater clarity and accountability.',
  overview:
    'PugArch Technology Pvt. Ltd. is an IT solutions provider specializing in website and application development, technology consultancy, and resource augmentation. Headquartered in Nagpur with offices in Mumbai and Thane, we build practical software for enterprises, field teams, and public-sector departments.',
  certifications: [
    {
      code: 'ISO 9001:2015',
      title: 'Quality Management System',
      detail: 'Standardized software delivery lifecycle, continuous QA governance, and client satisfaction benchmarks.',
    },
    {
      code: 'ISO/IEC 20000-1:2018',
      title: 'IT Service Management',
      detail: 'Structured SLA adherence, incident response workflows, and multi-year managed platform support.',
    },
    {
      code: 'ISO/IEC 27001:2022',
      title: 'Information Security Management',
      detail: 'AES-256 encryption at rest, TLS 1.3 in transit, role-based access controls, and STQC/VAPT hardening.',
    },
  ],
  directors: [
    {
      name: 'Nikhil Chandrakant Tupkar',
      role: 'Director',
      focus: 'Technology Architecture, Enterprise Mobility & GovTech Solutions',
    },
    {
      name: 'Sanket Vinayak Chandekar',
      role: 'Director',
      focus: 'Product Engineering, Spatial GIS Platforms & Delivery Operations',
    },
    {
      name: 'Sunita Brijmohan Pathak',
      role: 'Director',
      focus: 'Corporate Governance, Compliance & Institutional Partnerships',
    },
  ],
  offices: [
    {
      id: 'nagpur',
      badge: 'Registered Office · Nagpur HQ',
      accent: 'red' as const,
      address: 'L-18 LIG Mahada Colony, Laxman Nagar, Manewada, Nagpur, Maharashtra – 440034 / 440027, India',
      contact: 'info@pugarch.in · +91 8180006916',
    },
    {
      id: 'mumbai',
      badge: 'Branch Office · Mumbai',
      accent: 'blue' as const,
      address: 'Office No. 128, 1st Floor, Raghuleela Mega Mall, Boraspada Road, Behind Poisar Bus Depot, Kandivali (W), Mumbai – 400067, Maharashtra',
      contact: 'Mon–Sat · 10:00 AM – 6:00 PM IST',
    },
    {
      id: 'thane',
      badge: 'Delivery Hub · Thane West',
      accent: 'blue' as const,
      address: 'W-31/2403, Lodha Amara, Sandozbaugh, Kolshet Road, Thane West, Maharashtra – 400607, India',
      contact: 'Enterprise & Field Deployment Desk',
    },
  ],
};

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Purposeful Innovation',
    description:
      'Focusing on advanced engineering—AI computer vision, offline SQLite sync, and GIS mapping—where it solves tangible real-world bottlenecks.',
    accent: 'red' as const,
  },
  {
    index: '02',
    title: 'Human-Centric Design',
    description:
      'Creating tools and platforms that fit real operational workflows—intuitive for beat guards, field reps, and administrators alike.',
    accent: 'blue' as const,
  },
  {
    index: '03',
    title: 'ISO & VAPT Security',
    description:
      'Certified across ISO 9001:2015, ISO 20000-1:2018, and ISO 27001:2022 with DPDPA 2023 alignment and encrypted telemetry pipelines.',
    accent: 'blue' as const,
  },
  {
    index: '04',
    title: 'Meaningful Impact',
    description:
      'Solving real-world problems through collaboration, empathy, and transparent audit trails that deliver measurable ground accountability.',
    accent: 'red' as const,
  },
];

export interface ServiceItem {
  index: string;
  category: string;
  title: string;
  description: string;
  deliverables: string[];
  tags: string[];
  accent: 'red' | 'blue';
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    index: '01',
    category: 'Web Engineering',
    title: 'Website Development',
    description:
      "We design and develop responsive, visually stunning, and performance-optimized websites that elevate your brand's online presence.",
    deliverables: [
      'Modern, interactive UI/UX design',
      'SEO-friendly architecture',
      'Fast loading speeds',
      'Secure hosting integration',
      'E-commerce-ready solutions',
    ],
    tags: ['React / Next.js', 'Tailwind CSS', 'WCAG AA'],
    accent: 'red',
  },
  {
    index: '02',
    category: 'Mobility & Offline',
    title: 'Mobile Application Development',
    description:
      'From Android to iOS and cross-platform, we create mobile apps that are engaging, reliable, and built for scale.',
    deliverables: [
      'Native & cross-platform apps',
      'Smooth performance & scalability',
      'Secure payment gateway integration',
      'Backend system integration',
      'User-centric design with offline mode',
    ],
    tags: ['Flutter / Kotlin', 'SQLite Sync', 'Geofencing'],
    accent: 'blue',
  },
  {
    index: '03',
    category: 'Enterprise Software',
    title: 'Customized Web App Development',
    description:
      'Tailored to your unique workflows and business needs, our web apps improve efficiency, automate processes, and adapt as you grow.',
    deliverables: [
      'Fully customized functionality',
      'Scalable architecture',
      'API & third-party integrations',
      'Role-based access control',
      'High-level security & optimization',
    ],
    tags: ['Node.js / Python', 'PostgreSQL', 'SaaS Portals'],
    accent: 'red',
  },
  {
    index: '04',
    category: 'Advisory & Teams',
    title: 'Resource Provider',
    description:
      'Get skilled developers, designers, and tech professionals to support your projects without long-term hiring commitments.',
    deliverables: [
      'Experienced technology experts',
      'Flexible hiring models (short-term/long-term)',
      'Transparent pricing',
      'Quick onboarding process',
    ],
    tags: ['Tech Consultancy', 'Augmentation', 'ISO 20000-1'],
    accent: 'blue',
  },
  {
    index: '05',
    category: 'Messaging & APIs',
    title: 'API Integration & Digital Communication Platforms',
    description:
      'Reliable API orchestration and multi-channel communication infrastructure covering official opt-in WhatsApp Business API, SMS, email, and push alerts.',
    deliverables: ['Official WhatsApp Business API', 'Transactional SMS & Email Gateways', 'EntityLocker & Payment APIs'],
    tags: ['WhatsApp API', 'REST / Webhooks', 'Opt-In Alerts'],
    accent: 'red',
  },
  {
    index: '06',
    category: 'AI, GIS & Security',
    title: 'AI Biometrics, Spatial GIS & ISO Security Hardening',
    description:
      'Sub-second facial recognition with anti-spoof liveness, KML boundary patrol analytics, receipt OCR, and CERT-In / STQC VAPT remediation.',
    deliverables: ['Anti-Spoof Face-ID Verification', 'KML & PostGIS Spatial Layers', 'ISO 27001 & VAPT Compliance'],
    tags: ['Face-ID ML', 'PostGIS / KML', 'ISO 27001'],
    accent: 'blue',
  },
];

export interface ProductTile {
  key: PrototypeKey;
  index: string;
  badge: string;
  category: 'workforce' | 'govtech' | 'enterprise';
  secondaryCategory?: 'govtech' | 'enterprise';
  title: string;
  subtitle: string;
  description: string;
  metricsLabel: string;
  tags: string[];
  accentGradient: string;
  badgeClasses: string;
  buttonClasses: string;
  sandboxUrl: string;
  liveUrl?: string;
}

export const PRODUCT_TILES: ProductTile[] = [
  {
    key: 'ems',
    index: '01 / 05',
    badge: 'Workforce OS',
    category: 'workforce',
    title: 'PugArch EMS',
    subtitle: 'AI Face-ID & Shift Roster',
    description:
      'Employee Management System featuring biometric facial recognition with anti-spoof liveness, 100m site geofencing, dynamic shift rosters, and statutory payroll exports.',
    metricsLabel: '99.4% Face Match Accuracy',
    tags: ['AI Face-ID', '100m Geofence', 'Shift Payroll'],
    accentGradient: 'from-[#1D4ED8] to-cyan-500',
    badgeClasses: 'bg-blue-50 text-[#1D4ED8]',
    buttonClasses: 'bg-[#1D4ED8] hover:bg-[#1E40AF]',
    sandboxUrl: 'https://ems.pugarch.in/live-sandbox',
  },
  {
    key: 'fsm',
    index: '02 / 05',
    badge: 'Field Service',
    category: 'workforce',
    title: 'PugArch FSM',
    subtitle: 'GPS Beats & Offline Sync',
    description:
      'Field Service Management mobile and web suite optimizing remote workforces with real-time beat tracking, offline SQLite order capture, and receipt OCR expense claims.',
    metricsLabel: 'Zero-Signal Offline Sync',
    tags: ['GPS Beats', 'Offline Vault', 'Expense OCR'],
    accentGradient: 'from-[#DC2626] to-amber-500',
    badgeClasses: 'bg-red-50 text-[#DC2626]',
    buttonClasses: 'bg-[#DC2626] hover:bg-[#B91C1C]',
    sandboxUrl: 'https://fsm.pugarch.in/field-telemetry',
    liveUrl: 'https://fsm.pugarch.in/',
  },
  {
    key: 'forest',
    index: '03 / 05',
    badge: 'Spatial GIS',
    category: 'govtech',
    title: 'Forest Management Solution',
    subtitle: 'KML Compartments & Patrol',
    description:
      'Conservation and beat-guard telemetry platform with offline KML compartment boundaries, waterhole verification, wildlife sightings, and geo-stamped fire SOS alerts.',
    metricsLabel: '±2.4m GPS Precision',
    tags: ['KML Layers', 'Geo-Photo Proof', 'Fire Alerts'],
    accentGradient: 'from-emerald-600 to-teal-500',
    badgeClasses: 'bg-emerald-50 text-emerald-700',
    buttonClasses: 'bg-emerald-700 hover:bg-emerald-800',
    sandboxUrl: 'https://forest.pugarch.in/kml-command',
    liveUrl: 'https://forest.pugarch.in/login',
  },
  {
    key: 'facility',
    index: '04 / 05',
    badge: 'Infra & Assets',
    category: 'enterprise',
    title: 'Facility Management Solution',
    subtitle: 'QR Audits & SLA Tickets',
    description:
      'Multi-site building operations and asset command center featuring QR-tagged equipment inspections, preventive HVAC/DG maintenance workflows, and vendor SLA audits.',
    metricsLabel: '98.6% Asset Uptime',
    tags: ['QR Asset Tags', 'Preventive PM', 'SLA Escalation'],
    accentGradient: 'from-amber-500 to-orange-600',
    badgeClasses: 'bg-amber-50 text-amber-700',
    buttonClasses: 'bg-amber-600 hover:bg-amber-700',
    sandboxUrl: 'https://facility.pugarch.in/qr-audits',
  },
  {
    key: 'jsgsmile',
    index: '05 / 05',
    badge: 'e-Procurement',
    category: 'enterprise',
    secondaryCategory: 'govtech',
    title: 'jsgSmile SHG & Tender Portal',
    subtitle: 'SHG Tenders & L1 Bidding',
    description:
      'Transparent digital marketplace and RFQ tendering portal empowering Self-Help Groups (SHGs) and institutional buyers with EntityLocker KYC and L1 evaluation.',
    metricsLabel: 'STQC & ISO 27001 Aligned',
    tags: ['EntityLocker KYC', 'L1 Bid Engine', 'Audit Trail'],
    accentGradient: 'from-indigo-600 to-[#1D4ED8]',
    badgeClasses: 'bg-indigo-50 text-indigo-700',
    buttonClasses: 'bg-indigo-700 hover:bg-indigo-800',
    sandboxUrl: 'https://jsgsmile.pugarch.in/e-procurement',
    liveUrl: 'https://jsgsmile.in/',
  },
];

export type IndustryKey =
  | 'government'
  | 'fmcg'
  | 'school'
  | 'facility-management'
  | 'mining'
  | 'security-guard'
  | 'agriculture'
  | 'logistics'
  | 'other';

export type IndustryIconKey =
  | 'government'
  | 'fmcg'
  | 'school'
  | 'facility'
  | 'mining'
  | 'security'
  | 'agriculture'
  | 'logistics'
  | 'other';

export interface IndustryItem {
  id: IndustryKey;
  index: string;
  name: string;
  subtitle: string;
  capability: string;
  icon: IndustryIconKey;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'government',
    index: '01',
    name: 'Government',
    subtitle: 'Public portals & GIS telemetry',
    capability: 'E-Governance, Land Records & Spatial KML Dashboards',
    icon: 'government',
  },
  {
    id: 'fmcg',
    index: '02',
    name: 'FMCG',
    subtitle: 'Beat routes & offline order sync',
    capability: 'Offline-First Retail & Distributor Field Sync',
    icon: 'fmcg',
  },
  {
    id: 'logistics',
    index: '03',
    name: 'Logistics',
    subtitle: 'Dispatch, procurement & route telemetry',
    capability: 'Verified Supply Dispatch & Multi-Hub Coordination',
    icon: 'logistics',
  },
  {
    id: 'school',
    index: '04',
    name: 'School',
    subtitle: 'Campus workflows & parent alerts',
    capability: 'Smart Attendance, Shift Rosters & Campus Administration',
    icon: 'school',
  },
  {
    id: 'facility-management',
    index: '05',
    name: 'Facility Management',
    subtitle: 'QR equipment & SLA maintenance',
    capability: 'QR Asset Audits & Automated Preventive SLA Tickets',
    icon: 'facility',
  },
  {
    id: 'mining',
    index: '06',
    name: 'Mining',
    subtitle: 'Site geofencing & safety logs',
    capability: '100m Perimeter Check & Remote Site Shift Compliance',
    icon: 'mining',
  },
  {
    id: 'security-guard',
    index: '07',
    name: 'Security Guard',
    subtitle: 'AI Face-ID & 100m perimeter check',
    capability: 'Biometric Face-ID & Live Checkpoint Patrols',
    icon: 'security',
  },
  {
    id: 'agriculture',
    index: '08',
    name: 'Agriculture',
    subtitle: 'Field data & spatial KML maps',
    capability: 'Geo-Tagged Plot Surveys & Offline Rural Capture',
    icon: 'agriculture',
  },
  {
    id: 'other',
    index: '09',
    name: 'Other',
    subtitle: 'Cross-industry & custom web engineering',
    capability: 'Corporate Web Architecture & Bespoke Digital Portals',
    icon: 'other',
  },
];

export interface LiveProject {
  id: string;
  index: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  description: string;
  accent: 'red' | 'blue';
  /** Industry tags for flexible mapping; empty or ['other'] automatically groups under Other. */
  industries: IndustryKey[];
  status?: 'live' | 'platform';
  highlights?: string[];
  image?: string;
  protoKey?: PrototypeKey;
}

export const LIVE_PROJECTS: LiveProject[] = [
  {
    id: 'bhulekh',
    index: '01',
    name: 'Bhulekh Portal',
    domain: 'bhulekh.pugarch.in',
    url: 'https://bhulekh.pugarch.in/',
    category: 'Land Records & GIS',
    description: 'Digital land record indexing and structured GIS workflow platform for public-sector departments.',
    accent: 'red',
    industries: ['government'],
    status: 'live',
    highlights: ['Land Record Indexing', 'Structured GIS Layers', 'Audit-Ready Workflows'],
    image: '/assets/projects/bhulekh.jpg',
  },
  {
    id: 'forest-live',
    index: '02',
    name: 'Forest Management',
    domain: 'forest.pugarch.in/login',
    url: 'https://forest.pugarch.in/login',
    category: 'Spatial GIS & Patrol',
    description: 'GIS command portal for conservation patrol operations, beat attendance, and KML compartment tracking.',
    accent: 'red',
    industries: ['government'],
    status: 'live',
    highlights: ['Offline KML Compartments', '±2.4m GPS Patrol Telemetry', 'Geo-Stamped Incident Proof'],
    image: '/assets/projects/forest-live.png',
    protoKey: 'forest',
  },
  {
    id: 'sahaj',
    index: '03',
    name: 'Sahaj Portal',
    domain: 'sahaj.pugarch.in',
    url: 'https://sahaj.pugarch.in/',
    category: 'Digital Operations',
    description: 'Unified web platform simplifying multi-step citizen services and departmental operational workflows.',
    accent: 'red',
    industries: ['government'],
    status: 'live',
    highlights: ['Role-Based Case Tracking', 'Document Verification', 'Automated Citizen Alerts'],
    image: '/assets/projects/sahaj.jpg',
  },
  {
    id: 'fsm-live',
    index: '04',
    name: 'PugArch FSM',
    domain: 'fsm.pugarch.in',
    url: 'https://fsm.pugarch.in/',
    category: 'Field Service Suite',
    description: 'Field force tracking with GPS beat management, offline SQLite order capture, and receipt OCR claims.',
    accent: 'blue',
    industries: ['fmcg'],
    status: 'live',
    highlights: ['GPS Beat Routing', 'Zero-Signal Offline Sync', 'Receipt OCR Expense Claims'],
    image: '/assets/projects/fsm-live.jpg',
    protoKey: 'fsm',
  },
  {
    id: 'jsgsmile-live',
    index: '05',
    name: 'jsgSmile',
    domain: 'jsgsmile.in',
    url: 'https://jsgsmile.in/',
    category: 'SHG & E-Procurement',
    description: 'SHG marketplace, dispatch coordination, and e-procurement portal with verified vendors and L1 bidding.',
    accent: 'blue',
    industries: ['logistics', 'government'],
    status: 'live',
    highlights: ['EntityLocker KYC', 'L1 Tender Evaluation', 'Verified Dispatch & Audit Trail'],
    image: '/assets/projects/jsgsmile-live.jpg',
    protoKey: 'jsgsmile',
  },
  {
    id: 'ems-school',
    index: '06',
    name: 'PugArch EMS',
    domain: 'ems.pugarch.in/live-sandbox',
    url: 'https://ems.pugarch.in/live-sandbox',
    category: 'Campus & Workforce OS',
    description: 'Biometric AI Face-ID attendance, GPS check-ins, dynamic shift rosters, and statutory payroll exports.',
    accent: 'blue',
    industries: ['school'],
    status: 'platform',
    highlights: ['99.4% Face Match Accuracy', '100m Campus Geofencing', 'Automated Shift & Payroll'],
    protoKey: 'ems',
  },
  {
    id: 'facility-ops',
    index: '07',
    name: 'Facility Management Solution',
    domain: 'facility.pugarch.in/qr-audits',
    url: 'https://facility.pugarch.in/qr-audits',
    category: 'Infra & Asset Audits',
    description: 'Multi-site building operations command center with QR-tagged equipment inspections and SLA escalation.',
    accent: 'blue',
    industries: ['facility-management'],
    status: 'platform',
    highlights: ['QR Asset Tags', 'Preventive HVAC/DG PM', '98.6% Asset Uptime'],
    protoKey: 'facility',
  },
  {
    id: 'mining-ops',
    index: '08',
    name: 'Mining Fleet & Safety',
    domain: 'fsm.pugarch.in',
    url: 'https://fsm.pugarch.in/',
    category: 'Remote Site Telemetry',
    description: 'Geo-fenced perimeter shift tracking, incident photo/video proof, and offline-first sync for remote sites.',
    accent: 'blue',
    industries: ['mining'],
    status: 'platform',
    highlights: ['100m Zone Geofencing', 'Photo/Video Safety Logs', 'Zero-Signal Field Sync'],
    protoKey: 'fsm',
  },
  {
    id: 'security-guard-ops',
    index: '09',
    name: 'Guard Patrol & SOS',
    domain: 'ems.pugarch.in/live-sandbox',
    url: 'https://ems.pugarch.in/live-sandbox',
    category: 'Biometric Patrol & SOS',
    description: 'Live night-patrol checkpoint verification with anti-spoof Face-ID, QR/NFC scans, and instant SOS alerts.',
    accent: 'red',
    industries: ['security-guard'],
    status: 'platform',
    highlights: ['Anti-Spoof Face-ID', 'QR/NFC Checkpoint Scans', 'Live GPS SOS Alerts'],
    protoKey: 'ems',
  },
  {
    id: 'agriculture-ops',
    index: '10',
    name: 'AgriField & Supply',
    domain: 'forest.pugarch.in/kml-command',
    url: 'https://forest.pugarch.in/kml-command',
    category: 'Spatial Plot Telemetry',
    description: 'Field officer visits, geo-tagged crop and soil inspection forms, and offline rural data capture.',
    accent: 'red',
    industries: ['agriculture'],
    status: 'platform',
    highlights: ['KML Plot Mapping', 'Custom Crop Survey Forms', 'Offline Rural Sync'],
    protoKey: 'forest',
  },
  {
    id: 'website-development',
    index: '11',
    name: 'Website Development',
    domain: 'www.pugarch.in',
    url: 'https://www.pugarch.in/',
    category: 'Web Engineering',
    description: 'Responsive, SEO-ready corporate websites, interactive brand experiences, and modern web portals.',
    accent: 'blue',
    industries: ['other'],
    status: 'live',
    highlights: ['Next.js & React Architecture', 'Interactive 3D & Motion', 'WCAG AA Performance'],
    image: '/assets/projects/website-development.jpg',
  },
];

/** Returns all portals mapped to an industry; unmapped portals automatically fall back to 'other'. */
export function getPortalsForIndustry(industry: IndustryKey): LiveProject[] {
  if (industry === 'other') {
    return LIVE_PROJECTS.filter(
      (portal) => !portal.industries || portal.industries.length === 0 || portal.industries.includes('other'),
    );
  }
  return LIVE_PROJECTS.filter((portal) => portal.industries?.includes(industry));
}

export function getPortalCountForIndustry(industry: IndustryKey): number {
  return getPortalsForIndustry(industry).length;
}

export interface BlogArticle {
  id: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  author: string;
  summary: string;
  body: string[];
  tags: string[];
}

export const BLOG_POSTS: BlogArticle[] = [
  {
    id: 'unlocking-efficiency-fsm',
    category: 'Field Service Management',
    title: 'Unlocking Efficiency and Customer Satisfaction with Field Service Management',
    date: 'March 12, 2025',
    readTime: '5 min read',
    author: 'PugArch Mobility Engineering Team',
    summary:
      'Unlocking Efficiency and Customer Satisfaction with Field Service Management. Overall service efficiency has improved by 31% and there are 24,000 technicians dispatched.',
    body: [
      'Unlocking Efficiency and Customer Satisfaction with Field Service Management. Overall service efficiency has improved by 31% and there are 24,000 technicians dispatched.',
      'Modern field service operations require real-time visibility into technician availability, route optimization, and on-site job completion. Without unified dispatch and mobile telemetry, service teams face missed SLAs, delayed invoicing, and fragmented customer communication.',
      'With PugArch FSM, organizations gain automated ticket assignment, offline-first mobile check-ins, live GPS tracking, and instant digital sign-offs—driving measurable gains in first-time fix rates and customer satisfaction.',
    ],
    tags: ['PugArch FSM', 'Field Operations', 'Customer Satisfaction'],
  },
  {
    id: 'fsm-system-software-use-cases',
    category: 'Field Service Management',
    title: 'Field Service Management (FSM) System Software',
    date: 'February 24, 2025',
    readTime: '4 min read',
    author: 'PugArch Product Architecture Team',
    summary:
      'The Lowdown on Field Service Management System Software. FSM is leading the shift for the modern field team. These 3 use cases may forever shift how your field team will evolve.',
    body: [
      'The Lowdown on Field Service Management System Software. FSM is leading the shift for the modern field team. These 3 use cases may forever shift how your field team will evolve.',
      '1. Automated Dispatch & Route Optimization: Match incoming service requests with the nearest qualified technician based on skill set, inventory, and real-time traffic.',
      '2. Offline-First Mobile Execution: Equip field engineers with encrypted local storage so inspections, photo evidence, and customer signatures are captured reliably even in zero-signal zones.',
      '3. Predictive Maintenance & SLA Analytics: Turn field telemetry into actionable dashboards that flag recurring equipment faults before downtime impacts customers.',
    ],
    tags: ['PugArch FSM', 'Enterprise Mobility', 'Use Cases'],
  },
  {
    id: 'technology-and-child-safety-management',
    category: 'EdTech & Safety',
    title: 'Technology And Child Safety Management',
    date: 'January 18, 2025',
    readTime: '4 min read',
    author: 'PugArch Safety & Compliance Desk',
    summary:
      'TECHNOLOGY AND CHILD SAFETY MANAGEMENT. This shift in 2024 is leading to a revolution in how safety is enforced in the education and parenting system.',
    body: [
      'TECHNOLOGY AND CHILD SAFETY MANAGEMENT. This shift in 2024 is leading to a revolution in how safety is enforced in the education and parenting system.',
      'Schools and parents increasingly expect transparent, real-time assurance across daily student transit, campus entry-exit verification, and emergency alerting.',
      'PugArch safety platforms combine RFID/biometric attendance, live school-bus GPS tracking, geofenced campus alerts, and instant parent notifications—building verifiable accountability into everyday educational operations.',
    ],
    tags: ['Child Safety', 'EdTech', 'Campus Security'],
  },
];

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  skills: string[];
}

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'fullstack-ts',
    title: 'Full-Stack Software Engineer (React / Node.js)',
    department: 'Enterprise Web Engineering',
    location: 'Nagpur HQ / Mumbai',
    type: 'Full-Time',
    experience: '1–4 Years',
    summary:
      'Architect and maintain multi-tenant SaaS dashboards, REST/GraphQL APIs, and PostgreSQL data pipelines for PugArch EMS, jsgSmile, and custom client portals.',
    skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'mobile-flutter',
    title: 'Mobile Application Developer (Flutter / Android Kotlin)',
    department: 'Field Mobility & Offline Systems',
    location: 'Nagpur HQ',
    type: 'Full-Time',
    experience: '1–3 Years',
    summary:
      'Build offline-first mobile applications with SQLite local vaults, background location telemetry, and camera/QR integrations for PugArch FSM and Forest solutions.',
    skills: ['Flutter', 'Kotlin', 'SQLite', 'Geofencing', 'REST APIs'],
  },
  {
    id: 'gis-backend',
    title: 'GIS & Backend Systems Engineer',
    department: 'Spatial Telemetry & GovTech',
    location: 'Nagpur HQ / Hybrid',
    type: 'Full-Time',
    experience: '2–5 Years',
    summary:
      'Design spatial PostGIS queries, KML/GeoJSON layer pipelines, and high-availability API gateways integrated with WhatsApp Business and SMS communication services.',
    skills: ['PostGIS', 'Python / Node.js', 'KML / GeoJSON', 'AWS / Linux'],
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Product Designer',
    department: 'Human-Centric Design Studio',
    location: 'Nagpur HQ / Mumbai',
    type: 'Full-Time',
    experience: '1–3 Years',
    summary:
      'Craft accessible, low-friction web and mobile workflows tailored for frontline field users, facility managers, and executive command dashboards.',
    skills: ['Figma', 'Design Systems', 'WCAG AA', 'Interactive Prototyping'],
  },
  {
    id: 'engineering-intern',
    title: 'Software & IoT Engineering Internship Program',
    department: 'Industry-Academia Collaboration',
    location: 'Nagpur HQ (On-Site / Hybrid)',
    type: 'Internship (Multi-Month)',
    experience: 'Final-Year CSE / IT / Electronics',
    summary:
      'Structured hands-on industry training program (including collaborations with institutions such as Sipna College of Engineering & Technology) covering real-world web, mobile, and embedded workflows.',
    skills: ['CSE / IT / Electronics', 'React / Flutter', 'Git & Agile', 'Mentored Delivery'],
  },
];

export const MARQUEE_ITEMS = [
  { text: 'PugArch EMS (AI Face-ID)', tone: 'neutral' as const },
  { text: 'PugArch FSM (Offline Field Sync)', tone: 'red' as const },
  { text: 'Forest Management GIS (KML Patrol)', tone: 'blue' as const },
  { text: 'Facility QR Asset Audits', tone: 'neutral' as const },
  { text: 'jsgSmile SHG e-Procurement', tone: 'red' as const },
  { text: 'ISO 9001 · 20000-1 · 27001 Certified', tone: 'blue' as const },
];
