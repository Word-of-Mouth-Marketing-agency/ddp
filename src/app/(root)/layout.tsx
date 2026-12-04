import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { MotionPrimer } from '@/components/home/motion-prime';
import '../globals.css';

export const metadata: Metadata = {
  title: 'DDP Egypt | Freight Forwarding & Logistics',
  description:
    'DDP Egypt coordinates air, maritime and road freight, customs clearance and door-to-door delivery.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' }],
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
