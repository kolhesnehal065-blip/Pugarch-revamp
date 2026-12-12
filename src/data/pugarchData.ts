export type RouteKey =
  | 'home'
  | 'about'
  | 'services'
  | 'work'
  | 'blogs'
  | 'careers'
  | 'contact'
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
      'Responsive UI/UX websites built with SEO-friendly architecture, fast-loading asset pipelines, secure cloud hosting integration, and e-commerce readiness.',
    deliverables: ['Responsive UI/UX & Accessibility', 'SEO-Friendly Architecture', 'E-Commerce & CMS Integration'],
    tags: ['React / Next.js', 'Tailwind CSS', 'WCAG AA'],
    accent: 'red',
  },
  {
    index: '02',
    category: 'Mobility & Offline',
    title: 'Mobile Application Development',
    description:
      'Native and cross-platform Android & iOS applications engineered with encrypted local SQLite vaults, geofencing, and zero-signal delta synchronization.',
    deliverables: ['Android, iOS & Cross-Platform', 'Offline SQLite Vault & Sync', 'GPS Geofencing & Telemetry'],
    tags: ['Flutter / Kotlin', 'SQLite Sync', 'Geofencing'],
    accent: 'blue',
  },
  {
    index: '03',
    category: 'Enterprise Software',
    title: 'Customized Web App Development',
    description:
      'Tailored enterprise web applications, multi-tenant SaaS portals, and role-based command dashboards designed to automate and scale unique business workflows.',
    deliverables: ['Custom Workflow Automation', 'Multi-Tenant Role Dashboards', 'Automated ERP & Payroll Reports'],
    tags: ['Node.js / Python', 'PostgreSQL', 'SaaS Portals'],
    accent: 'red',
  },
  {
    index: '04',
    category: 'Advisory & Teams',
    title: 'Technology Consultancy & Resource Augmentation',
    description:
      'Strategic digital transformation advisory, legacy system modernization, and dedicated engineering squads that integrate directly with your delivery goals.',
    deliverables: ['Architecture & Cloud Advisory', 'Dedicated Full-Stack Squads', 'Legacy Modernization'],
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

export interface LiveProject {
  id: string;
  index: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  description: string;
  accent: 'red' | 'blue';
  protoKey?: PrototypeKey;
}

export const LIVE_PROJECTS: LiveProject[] = [
  {
    id: 'website-development',
    index: '01',
    name: 'Website Development',
    domain: 'www.pugarch.in',
    url: 'https://www.pugarch.in/',
    category: 'Web Engineering',
    description:
      'Responsive corporate websites, institutional portals, and SEO-ready web builds engineered with fast asset delivery and clean accessibility.',
    accent: 'blue',
  },
  {
    id: 'bhulekh',
    index: '02',
    name: 'Bhulekh Portal',
    domain: 'bhulekh.pugarch.in',
    url: 'https://bhulekh.pugarch.in/',
    category: 'Land Records & GIS',
    description:
      'Digital land-record indexing and operational workflow platform built for structured record search, verification, and spatial data access.',
    accent: 'red',
  },
  {
    id: 'fsm-live',
    index: '03',
    name: 'PugArch FSM',
    domain: 'fsm.pugarch.in',
    url: 'https://fsm.pugarch.in/',
    category: 'Field Service Suite',
    description:
      'Live field force management portal supporting GPS beat tracking, offline mobile synchronization, order capture, and expense claim audits.',
    accent: 'blue',
    protoKey: 'fsm',
  },
  {
    id: 'sahaj',
    index: '04',
    name: 'Sahaj Portal',
    domain: 'sahaj.pugarch.in',
    url: 'https://sahaj.pugarch.in/',
    category: 'Digital Operations',
    description:
      'Streamlined operational web application simplifying multi-step citizen and organizational service workflows with role-based controls.',
    accent: 'red',
  },
  {
    id: 'jsgsmile-live',
    index: '05',
    name: 'jsgSmile',
    domain: 'jsgsmile.in',
    url: 'https://jsgsmile.in/',
    category: 'SHG & e-Procurement',
    description:
      'Live SHG marketplace and institutional e-procurement portal featuring verified vendor onboarding, RFQ bidding, and auditable order tracking.',
    accent: 'blue',
    protoKey: 'jsgsmile',
  },
  {
    id: 'forest-live',
    index: '06',
    name: 'Forest Management Portal',
    domain: 'forest.pugarch.in/login',
    url: 'https://forest.pugarch.in/login',
    category: 'Spatial GIS & Patrol',
    description:
      'Production command and login portal for forest patrol operations, KML compartment boundaries, waterhole checks, and field telemetry.',
    accent: 'red',
    protoKey: 'forest',
  },
];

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
    id: 'offline-first-field-apps',
    category: 'Field Engineering',
    title: 'Architecting Offline-First Field Apps with Encrypted SQLite Delta Sync',
    date: 'February 18, 2026',
    readTime: '5 min read',
    author: 'PugArch Mobility Engineering Team',
    summary:
      'How PugArch FSM and Forest Management apps guarantee zero data loss for frontline teams working across low-signal rural beats and deep forest buffers.',
    body: [
      'Frontline field executives and forest beat guards rarely operate inside reliable 4G/5G zones. Traditional cloud-dependent mobile applications fail silently or drop geo-tagged logs the moment connectivity fluctuates.',
      'At PugArch Technology, our mobile architecture stores every check-in, order booking, waterhole inspection, and timestamped photo locally in an encrypted SQLite vault with monotonic sequence IDs.',
      'When network connectivity resumes, a background delta-sync worker reconciles queued records idempotently against our PostgreSQL cloud API—preserving exact field timestamps, GPS coordinates, and cryptographic integrity without duplicating entries.',
    ],
    tags: ['PugArch FSM', 'SQLite', 'Offline Mobility'],
  },
  {
    id: 'ai-face-id-workforce',
    category: 'AI & Biometrics',
    title: 'Eliminating Proxy Attendance Using Anti-Spoof Face-ID & 100m Geofencing',
    date: 'January 29, 2026',
    readTime: '4 min read',
    author: 'PugArch Applied AI Desk',
    summary:
      'Inside the liveness detection pipeline behind PugArch EMS that verifies real human presence within authorized worksite perimeters in under a second.',
    body: [
      'Distributed enterprises managing hundreds of site staff across offices, depots, and field stations frequently struggle with buddy-punching and manual muster-roll delays.',
      'PugArch EMS pairs mobile liveness checks—evaluating depth cues and micro-expressions to reject printed photos or screen replays—with an accurate 100-meter Haversine geofence lock around each registered branch or site.',
      'Attendance punches flow directly into dynamic shift rosters and statutory payroll exports, reducing monthly HR reconciliation cycles while respecting employee privacy under ISO/IEC 27001:2022 controls.',
    ],
    tags: ['PugArch EMS', 'Face-ID', 'Geofencing'],
  },
  {
    id: 'whatsapp-opt-in-governance',
    category: 'Digital Communication',
    title: 'Building Compliant, Opt-In Transactional Messaging on WhatsApp Business API',
    date: 'January 10, 2026',
    readTime: '4 min read',
    author: 'PugArch Platform & Compliance Team',
    summary:
      'Why explicit opt-in consent, strict anti-spam boundaries, and instant STOP suppression are foundational to enterprise notification workflows.',
    body: [
      'Digital communication platforms must balance instant reach with user trust. Whether delivering appointment reminders, order confirmations, or SLA escalations, organizations cannot treat WhatsApp as an unsolicited broadcast channel.',
      'PugArch Technology enforces strict opt-in verification before initiating business templates, limits messaging strictly to transactional alerts, service updates, and support replies, and processes STOP/UNSUBSCRIBE opt-outs immediately.',
      'Every webhook event and delivery receipt is logged with clear auditability so enterprise clients stay fully compliant with Meta WhatsApp Business policies and India’s DPDPA 2023 framework.',
    ],
    tags: ['WhatsApp API', 'DPDPA 2023', 'Compliance'],
  },
  {
    id: 'iso-27001-enterprise-delivery',
    category: 'Security & Quality',
    title: 'ISO 9001, 20000-1 & 27001: Embedding Security & Quality into Custom Web Apps',
    date: 'December 14, 2025',
    readTime: '6 min read',
    author: 'PugArch Architecture Council',
    summary:
      'How triple ISO certification shapes our CI/CD pipelines, VAPT hardening, and long-term IT service management across Nagpur and Mumbai.',
    body: [
      'Shipping custom web and mobile software for regulated enterprises and institutional portals requires more than clean UI—it demands verifiable process discipline from requirements through post-launch operations.',
      'Certified to ISO 9001:2015 (Quality Management), ISO/IEC 20000-1:2018 (IT Service Management), and ISO/IEC 27001:2022 (Information Security), PugArch embeds automated vulnerability scanning, role-based access control, and AES-256 data encryption into every sprint.',
      'Combined with STQC and CERT-In VAPT readiness practices, our engineering teams deliver platforms engineered for sustained uptime and audit confidence.',
    ],
    tags: ['ISO 27001', 'VAPT', 'Custom Web Apps'],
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
