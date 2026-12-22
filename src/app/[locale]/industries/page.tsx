import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import IndustriesPage from '@/components/industries/industries-page';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === 'ar'
    ? {
        title: 'خبرة القطاعات | DDP Egypt',
        description:
          'ندرك طبيعة البضائع واللوائح والجداول الزمنية التي تميّز قطاعك.',
      }
    : {
        title: 'Industry Expertise | DDP Egypt',
        description:
          'We understand the cargo, regulations and timelines that define your sector.',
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
  return <IndustriesPage locale={locale} />;
}
