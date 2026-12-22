import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { MotionPrimer } from '@/components/home/motion-prime';
import '../globals.css';

export const metadata: Metadata = {
  title: 'DDP Egypt | Door-to-Door Freight & Customs Clearance',
  description:
    'End-to-end DDP shipping by air, sea and road. Customs clearance, duties and delivery handled by one partner, at one all-inclusive price.',
  icons: {
    icon: [
      {
        url: '/assets/icons/ddp-icon-512-5270b3f.png',
        type: 'image/png',
        sizes: '512x512',
      },
      {
        url: '/assets/icons/ddp-icon-192-5270b3f.png',
        type: 'image/png',
        sizes: '192x192',
      },
      {
        url: '/assets/icons/ddp-favicon-48-5270b3f.png',
        type: 'image/png',
        sizes: '48x48',
      },
      {
        url: '/assets/icons/ddp-favicon-32-5270b3f.png',
        type: 'image/png',
        sizes: '32x32',
      },
      {
        url: '/assets/icons/ddp-favicon-16-5270b3f.png',
        type: 'image/png',
        sizes: '16x16',
      },
      {
        url: '/favicon.ico',
        type: 'image/x-icon',
        sizes: '16x16 32x32 48x48',
      },
    ],
    apple: [
      {
        url: '/assets/icons/ddp-apple-touch-180-5270b3f.png',
        type: 'image/png',
        sizes: '180x180',
      },
    ],
  },
  alternates: {
    canonical: 'https://ddpegypt.com/',
    languages: { en: 'https://ddpegypt.com/', ar: 'https://ddpegypt.com/ar/' },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <MotionPrimer />
      </head>
      <body>{children}</body>
    </html>
  );
}
