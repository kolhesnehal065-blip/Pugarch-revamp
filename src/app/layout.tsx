import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Archivo, Bebas_Neue, Dancing_Script, Inter, JetBrains_Mono, Outfit, Playfair_Display, Plus_Jakarta_Sans, Poppins } from 'next/font/google';
import '../index.css';
import { SmoothScrollController } from '../components/SmoothScrollController';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-journey-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-bebas',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PugArch Technology Pvt. Ltd. — Intelligent Enterprise & GovTech Solutions',
  description:
    'PugArch Technology Pvt. Ltd. — Turning complex enterprise, field, and public-sector workflows into high-precision web, mobile, GIS, and AI-powered platforms.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'PugArch Technology Pvt. Ltd. — Intelligent Enterprise & GovTech Solutions',
    description:
      'PugArch Technology Pvt. Ltd. — Turning complex enterprise, field, and public-sector workflows into high-precision web, mobile, GIS, and AI-powered platforms.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`scroll-smooth ${archivo.variable} ${inter.variable} ${poppins.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${dancingScript.variable} ${outfit.variable} ${bebasNeue.variable} ${playfairDisplay.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#FFFFFF] text-[#111315] antialiased selection:bg-[#A61E2A] selection:text-white"
      >
        {children}
        <SmoothScrollController />
      </body>
    </html>
  );
}
