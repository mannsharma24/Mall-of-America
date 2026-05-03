import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Mall of America — Interactive Sales Experience | Mann Sharma',
  description:
    'An immersive, cinematic sales deck for Mall of America. Explore retail leasing, sponsorship, and event opportunities at North America\'s largest entertainment and shopping destination.',
  keywords: [
    'Mall of America',
    'interactive sales deck',
    'retail leasing',
    'sponsorship',
    'event booking',
    'luxury retail',
    'Mann Sharma',
  ],
  authors: [{ name: 'Mann Sharma' }],
  openGraph: {
    title: 'Mall of America — Interactive Sales Experience',
    description: 'Explore the future of retail, entertainment, and brand activation.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0A0C14',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="font-body bg-midnight-900 text-cream antialiased">
        {children}
      </body>
    </html>
  );
}
