import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import InsightsPage from '@/components/insights/insights-page';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === 'ar'
    ? {
        title: 'رؤى ومقالات حول الشحن والتجارة | DDP Egypt',
        description:
          'إرشادات عملية حول الجمارك والشحن والتجارة الدولية من فريق DDP Egypt.',
      }
    : {
        title: 'Shipping & Global Trade Insights | DDP Egypt',
        description:
          'Practical guidance on customs, shipping and global trade from the DDP Egypt team.',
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
  return <InsightsPage locale={locale} />;
}
