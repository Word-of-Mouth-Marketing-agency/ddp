import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { ServicesOverview } from '@/components/services/service-pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === 'ar'
    ? {
        title: 'خدماتنا اللوجستية | DDP Egypt',
        description:
          'خدمات لوجستية متكاملة بالكامل: الشحن من الباب إلى الباب، والشحن الجوي والبحري والبري، والتخليص الجمركي والمزيد.',
      }
    : {
        title: 'Logistics Services | DDP Egypt',
        description:
          'Integrated logistics services, including DDP door-to-door, air and sea freight, road transport, customs brokerage and more.',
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
  return <ServicesOverview locale={locale} />;
}
