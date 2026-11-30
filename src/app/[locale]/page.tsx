import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import type { Locale } from '@/i18n/routing';

export default async function LocaleSetupPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Setup');

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t('skipToContent')}
      </a>
      <main id="main-content">
        <h1>{t('title')}</h1>
        <p>{t('description')}</p>
        <p>
          <Link href="/en/" lang="en" dir="ltr" prefetch={false}>
            {t('english')}
          </Link>{' '}
          ·{' '}
          <Link href="/ar/" lang="ar" dir="rtl" prefetch={false}>
            {t('arabic')}
          </Link>
        </p>
      </main>
    </>
  );
}
