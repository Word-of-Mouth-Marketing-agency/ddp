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
        ? 'دي دي بي مصر | الشحن والخدمات اللوجستية'
        : 'DDP Egypt | Freight Forwarding & Logistics',
    description:
      locale === 'ar'
        ? 'خدمات الشحن الجوي والبحري والبري والتخليص الجمركي والتسليم من الباب إلى الباب.'
        : 'DDP Egypt coordinates air, maritime and road freight, customs clearance and door-to-door delivery.',
    icons: {
      icon: [{ url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' }],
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
