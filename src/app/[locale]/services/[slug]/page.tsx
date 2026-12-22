import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { ServiceDetail } from '@/components/services/service-pages';
import { services } from '@/components/services/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  const lang = locale === 'ar' ? 'ar' : 'en';
  if (service.meta) return service.meta[lang];
  return {
    title: `${service.title[lang]} | DDP Egypt`,
    description: service.subtitle[lang],
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  setRequestLocale(locale);
  return <ServiceDetail locale={locale} service={service} />;
}
