import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Dancing_Script, Inter, JetBrains_Mono, Plus_Jakarta_Sans, Poppins } from 'next/font/google';
import '../index.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700'],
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
      className={`scroll-smooth ${inter.variable} ${poppins.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${dancingScript.variable}`}
    >
      <body className="bg-[#FAF7F2] text-[#1A1115] antialiased selection:bg-[#641B34] selection:text-white">
        {children}
      </body>
    </html>
  );
}
