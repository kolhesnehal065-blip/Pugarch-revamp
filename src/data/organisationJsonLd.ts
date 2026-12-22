/** Organization and product structured data for the home page. */
export const ORGANISATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'PugArch Technology Pvt. Ltd.',
      url: 'https://www.pugarch.in',
      description:
        'ISO 9001, 20000-1 & 27001 certified enterprise software, GIS, and e-procurement engineering company in Nagpur and Mumbai, India.',
      areaServed: 'IN',
      address: [
        {
          '@type': 'PostalAddress',
          addressLocality: 'Nagpur',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        {
          '@type': 'PostalAddress',
          addressLocality: 'Mumbai',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'jsgSmile SHG e-Procurement',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      provider: {
        '@type': 'Organization',
        name: 'PugArch Technology Pvt. Ltd.',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Forest & Field GIS (KML Patrol)',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Android, Web',
      provider: {
        '@type': 'Organization',
        name: 'PugArch Technology Pvt. Ltd.',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'AI Face-ID EMS & Offline FSM',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Android, iOS, Web',
      provider: {
        '@type': 'Organization',
        name: 'PugArch Technology Pvt. Ltd.',
      },
    },
  ],
};
