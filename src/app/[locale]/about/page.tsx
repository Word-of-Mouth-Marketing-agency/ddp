import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import AboutPage from './about-page';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === 'ar'
    ? {
        title: 'من نحن | DDP Egypt خبراء الشحن الدولي في القاهرة',
        description:
          'تعرّف على فريق DDP Egypt: خبراء في الشحن الدولي والتخليص الجمركي يلتزمون بخدمات لوجستية مسؤولة وشفافة.',
      }
    : {
        title: 'About DDP Egypt | Freight Forwarding Experts in Cairo',
        description:
          'Meet the team behind DDP Egypt: freight forwarding and customs specialists committed to accountable, transparent logistics.',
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
  return <AboutPage locale={locale} />;
}
