const IMG = 'https://www.pugarch.in/images/'
export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/company/pugarch-technology-pvt-ltd/',
  facebook: 'https://www.facebook.com/profile.php?id=61587269018749',
  instagram: 'https://www.instagram.com/pugarchtechnology',
  mail: 'mailto:info@pugarch.in',
}
export const NAV = [['Home','#home'],['About','#about'],['Services','#services'],['Products','#products'],['Clients','#clients'],['Industries','#industries'],['Contact','#contact'],['Join Us','/join-us'],['Blog','/blog']]
export const ABOUT = {
  title: 'Your Technology Partner for the Future',
  paras: [
    'PugArch Technology Pvt. Ltd. is a forward-thinking IT solutions provider, specializing in application development, technology consultancy, and resource augmentation.',
    'Founded with the vision to deliver intelligent, scalable, and user-friendly solutions, we help organizations across industries embrace digital transformation.',
    'With a blend of creativity, technical precision, and client-focused strategy, every project meets the highest standards of performance, security, and usability.'],
  image: IMG + 'tab.png',
}
export const MVV = [
  { key: 'Mission', icon: 'Target', img: IMG + 'mission.png', text: 'Our mission is to make life of the people around us better and safer through technology and innovation. We strive to create solutions that not only solve problems but also enhance the quality of life for our community and beyond.' },
  { key: 'Vision', icon: 'Eye', img: IMG + 'vision.png', text: 'Our vision is to be a world leader in technology solution provider to influence growth and development of the people. We envision a future where technology seamlessly integrates with human needs to create unprecedented opportunities for growth.' },
  { key: 'Values', icon: 'Heart', img: IMG + 'mission.png', text: 'At the heart of everything we do is a commitment to purposeful innovation, human-centric design, and meaningful impact. We believe in solving real problems through collaboration, empathy, and a forward-thinking approach.' },
]
export const SERVICES = [
  { icon: 'Globe', title: 'Website Development', img: IMG + 'website development dashboard.png', text: 'Responsive, visually stunning, performance-optimized websites that elevate your brand’s online presence.', points: ['Modern, interactive UI/UX design','SEO-friendly architecture','Fast loading speeds','Secure hosting integration','E-commerce-ready solutions'] },
  { icon: 'Smartphone', title: 'Mobile Application Development', img: IMG + 'Mobile app mob.png', text: 'From Android to iOS and cross-platform, mobile apps that are engaging, reliable, and built for scale.', points: ['Native & cross-platform apps','Smooth performance & scalability','Secure payment gateway integration','Backend system integration','User-centric design with offline mode'] },
  { icon: 'LayoutDashboard', title: 'Customized Web App Development', img: IMG + 'customised web app dashboard.png', text: 'Tailored to your workflows, our web apps improve efficiency, automate processes, and adapt as you grow.', points: ['Fully customized functionality','Scalable architecture','API & third-party integrations','Role-based access control','High-level security & optimization'] },
  { icon: 'Users', title: 'Resource Provider', img: IMG + '999.png', text: 'Skilled developers, designers, and tech professionals without long-term hiring commitments.', points: ['Experienced technology experts','Flexible hiring (short/long-term)','Transparent pricing','Quick onboarding process'], cta: ['Join Our Team!', '/join-us'] },
  { icon: 'MessageSquare', title: 'APIs and Messaging', text: 'WhatsApp Business API, SMS, email and payment APIs.', points: ['WhatsApp Business API','SMS & email gateways','Payment API integration'] },
  { icon: 'ScanFace', title: 'AI, GIS and Security', text: 'Face-ID, KML and PostGIS layers, VAPT hardening.', points: ['Anti-spoof face recognition','KML & PostGIS layers','VAPT hardening'] },
]
export const PRODUCTS = [
  { icon: 'Fingerprint', tag: 'Workforce', name: 'PugArch EMS', text: 'AI Face-ID with liveness, 100 m geofencing, shift rosters and payroll exports.', stat: '99.4% face match accuracy' },
  { icon: 'MapPinned', tag: 'Field service', name: 'PugArch FSM', text: 'GPS beat tracking, offline SQLite order capture and receipt OCR claims.', url: 'https://fsm.pugarch.in/' },
  { icon: 'Trees', tag: 'Spatial GIS', name: 'Forest Management', text: 'Offline KML compartments, waterhole checks, sightings and fire SOS alerts.', url: 'https://forest.pugarch.in/login' },
  { icon: 'Building2', tag: 'Infra and assets', name: 'Facility Management', text: 'QR asset inspections, preventive maintenance and vendor SLA audits.', stat: '98.6% asset uptime' },
  { icon: 'ShoppingBag', tag: 'e-Procurement', name: 'jsgSmile', text: 'SHG marketplace and RFQ tendering with EntityLocker KYC and L1 evaluation.', url: 'https://jsgsmile.in/' },
]
// Client icons link to each client's live website. Edit this list to add or change clients.
export const CLIENTS = [
  { name: 'jsgSmile', url: 'https://jsgsmile.in/', icon: 'ShoppingBag' },
  { name: 'Forest Dept. GIS', url: 'https://forest.pugarch.in/login', icon: 'Trees' },
  { name: 'Bhulekh', url: 'https://bhulekh.pugarch.in/', icon: 'Landmark' },
  { name: 'Sahaj', url: 'https://sahaj.pugarch.in/', icon: 'Handshake' },
  { name: 'PugArch FSM', url: 'https://fsm.pugarch.in/', icon: 'MapPinned' },
  { name: 'PugArch', url: 'https://www.pugarch.in/', icon: 'Globe' },
]

export const INDUSTRIES = [
  { icon: 'Landmark', name: 'Government', text: 'Digital governance, land records, citizen services and GIS-based solutions.' },
  { icon: 'GraduationCap', name: 'School', text: 'Smart education portals, student management and digital campus solutions.' },
  { icon: 'Pickaxe', name: 'Mining', text: 'Industrial operations, workforce management and field monitoring solutions.' },
  { icon: 'ShoppingCart', name: 'FMCG', text: 'Inventory management, distribution tracking and streamlined business operations.' },
  { icon: 'ShieldCheck', name: 'Security Guard', text: 'Personnel tracking, guard attendance, deployment and security management.' },
  { icon: 'Building2', name: 'Facility Management', text: 'Smart facility operations, maintenance workflows and resource management.' },
  { icon: 'Sprout', name: 'Agriculture', text: 'GIS-enabled farming, field monitoring and intelligent agricultural solutions.' },
  { icon: 'Truck', name: 'Logistics', text: 'Fleet tracking, delivery management and route optimization solutions.' },
]

export const ISO = [
  { code: 'ISO 9001', year: '2015', area: 'Quality Management', text: 'A standard software delivery lifecycle with continuous QA governance.', img: IMG + 'iso-9001-2015.png' },
  { code: 'ISO 20000-1', year: '2018', area: 'IT Service Management', text: 'Structured SLAs, incident response and multi-year managed support.', img: IMG + 'iso-20000-1-2018.png' },
  { code: 'ISO 27001', year: '2022', area: 'Information Security', text: 'AES-256 at rest, TLS 1.3 in transit, role-based access and VAPT hardening.', img: IMG + 'iso-27001-2022.png' },
]
export const DIRECTORS = [
  ['Nikhil Chandrakant Tupkar', 'Technology architecture, enterprise mobility and GovTech.'],
  ['Sanket Vinayak Chandekar', 'Product engineering, spatial GIS and delivery operations.'],
  ['Sunita Brijmohan Pathak', 'Governance, compliance and institutional partnerships.'],
]
export const OFFICES = [
  ['Registered office, Nagpur HQ', 'L-18 LIG Mahada Colony, Laxman Nagar, Manewada, Nagpur, Maharashtra 440034'],
  ['Branch office, Mumbai', 'Office 128, 1st Floor, Raghuleela Mega Mall, Boraspada Road, Kandivali (W), Mumbai 400067'],
  ['Delivery hub, Thane West', 'W-31/2403, Lodha Amara, Kolshet Road, Thane West, Maharashtra 400607'],
]

export const LINKS = [
  ['Privacy Policy', '/privacy-policy'],
  ['Terms & Conditions', '/terms'],
  ['WhatsApp Usage Policy', '/whatsapp'],
  ['Blog', '/blog'],
  ['Join Us', '/join-us'],
]
