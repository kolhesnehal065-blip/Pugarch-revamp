/** Copy exactly as approved in the reference designs. */
export const HERO_COPY = {
  eyebrow: ['Build', 'Innovate', 'Scale'],
  headline: ['Turning Ideas', 'Into Intelligent', 'Software.'],
  description: [
    'PugArch is a software technology company',
    'building scalable, intelligent and future-ready solutions.',
  ],
};


export const ABOUT_COPY = {
  eyebrow: 'A New Way of Thinking',
  headline: ['A different', 'perspective.'],
  description: [
    'Technology should do more than solve problems. It should open possibilities, create connections and move businesses forward.',
    'PugArch Technology Pvt. Ltd. is an IT solutions provider specializing in website and application development, technology consultancy, and resource augmentation.',
    'Every project we ship is held to strict standards for performance, ISO-aligned security, and long-term maintainability.',
  ],
  certifications: [
    {
      code: 'ISO 9001:2015',
      label: 'Quality Management',
      image: '/assets/iso/iso-9001-2015.png',
    },
    {
      code: 'ISO/IEC 20000-1:2018',
      label: 'IT Service Management',
      image: '/assets/iso/iso-20000-1-2018.png',
    },
    {
      code: 'ISO/IEC 27001:2022',
      label: 'Information Security',
      image: '/assets/iso/iso-27001-2022.png',
    },
  ],
};


export const FOUNDATION_COPY = {
  eyebrow: 'Our Core Foundation',
  headline: 'Mission. Vision. Values.',
  description: [
    'Guided by purpose, driven by innovation, and built on strong values —',
    'we at PugArch strive to shape a smarter, more connected future.',
  ],
  panels: [
    {
      title: 'Our Mission',
      lines: ['To build innovative software', 'that solves real-world problems', 'and creates lasting value.'],
      icon: 'target',
    },
    {
      title: 'Our Vision',
      lines: ['To be a global leader in technology,', 'recognized for innovation, quality', 'and trust.'],
      icon: 'eye',
    },
    {
      title: 'Our Values',
      lines: ['Innovation. Integrity.', 'Collaboration. Excellence.'],
      icon: 'gem',
    },
  ],
} as const;
