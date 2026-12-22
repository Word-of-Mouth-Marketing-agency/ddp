import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { MotionPrimer } from '@/components/home/motion-prime';
import { routing } from '@/i18n/routing';
import '../globals.css';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale === 'ar'
        ? 'DDP Egypt | شحن من الباب إلى الباب وتخليص جمركي'
        : 'DDP Egypt | Door-to-Door Freight & Customs Clearance',
    description:
      locale === 'ar'
        ? 'شحن DDP متكامل جوًا وبحرًا وبرًا. تخليص جمركي وسداد رسوم وتسليم عبر شريك واحد وبسعر واحد شامل.'
        : 'End-to-end DDP shipping by air, sea and road. Customs clearance, duties and delivery handled by one partner, at one all-inclusive price.',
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
      canonical:
        locale === 'ar' ? 'https://ddpegypt.com/ar/' : 'https://ddpegypt.com/',
      languages: {
        en: 'https://ddpegypt.com/',
        ar: 'https://ddpegypt.com/ar/',
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const direction = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={direction} suppressHydrationWarning>
      <head>
        <MotionPrimer />
      </head>
      <body>{children}</body>
    </html>
  );
}
