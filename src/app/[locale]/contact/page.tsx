import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import ContactPage from './contact-page';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === 'ar'
    ? {
        title: 'اطلب عرض سعر شحن | DDP Egypt',
        description: 'احصل على عرض سعر شحن مخصص وشامل خلال 24 ساعة عمل.',
      }
    : {
        title: 'Request a Freight Quote | DDP Egypt',
        description:
          'Get a tailored, all-inclusive shipping quotation within 24 business hours.',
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
  return <ContactPage locale={locale} />;
}
