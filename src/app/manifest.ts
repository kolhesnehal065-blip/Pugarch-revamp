import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PugArch Technology Pvt. Ltd.',
    short_name: 'PugArch',
    description:
      'Intelligent Enterprise & GovTech Solutions — Turning complex enterprise, field, and public-sector workflows into high-precision web, mobile, GIS, and AI-powered platforms.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#4B2E83',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
