'use client';

import { Footer } from '@/components/home/homepage';
import { ClosingCta } from '@/components/home/closing-cta';
import { PageTitle } from '@/components/home/page-title';
import { Header } from '@/components/home/controls';
import { HomeMotion } from '@/components/home/motion';
import { FooterScrollToTop } from '@/components/home/footer-controls';
import { homeCopy } from '@/components/home/content';
import { IndustryCard } from '@/components/home/industry-card';
import { industriesCopy } from './content';
import './editorial-pages.css';

export default function IndustriesPage({ locale }: { locale: 'en' | 'ar' }) {
  const copy = homeCopy[locale];
  const text = industriesCopy[locale];
  return (
    <div className="ddp-home editorial-page industries-page">
      <a className="skip-link" href="#industries-main">
        {copy.skip}
      </a>
      <Header
        copy={{
          nav: copy.nav,
          close: copy.close,
          menu: copy.menu,
          footerExplore: copy.footerExplore,
          quote: copy.quote,
        }}
        locale={locale}
      />
      <main id="industries-main" tabIndex={-1}>
        <PageTitle
          locale={locale}
          id="industries-title"
          eyebrow={text.label}
          title={text.title}
          lead={text.description}
          crumbs={[{ label: copy.nav[3] }]}
        />
        <section className="wrap industry-grid-section" aria-label={text.title}>
          <ul className="industry-page-grid" data-reveal-group>
            {copy.sectors.map((sector, index) => (
              <IndustryCard
                key={sector.title}
                sector={sector}
                index={index}
                id={`sector-${index + 1}`}
              />
            ))}
          </ul>
        </section>
      </main>
      <ClosingCta copy={copy} locale={locale} />
      <Footer copy={copy} locale={locale} />
      <FooterScrollToTop label={copy.scrollToTop} />
      <HomeMotion />
    </div>
  );
}
