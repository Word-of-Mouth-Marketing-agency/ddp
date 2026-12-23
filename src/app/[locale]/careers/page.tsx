import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import CareersPage from './careers-page';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === 'ar'
    ? {
        title: 'الوظائف | DDP Egypt',
        description:
          'انضم إلى فريق DDP Egypt وابنِ مسيرتك المهنية في الشحن والتخليص الجمركي والخدمات اللوجستية.',
      }
    : {
        title: 'Careers | DDP Egypt',
        description:
          'Join the DDP Egypt team and build your career in freight forwarding, customs brokerage and logistics.',
      };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <CareersPage locale={locale} />;
}
