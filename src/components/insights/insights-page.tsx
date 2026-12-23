'use client';

import Image from 'next/image';
import { Footer } from '@/components/home/homepage';
import { ClosingCta } from '@/components/home/closing-cta';
import { PageTitle } from '@/components/home/page-title';
import { Header } from '@/components/home/controls';
import { HomeMotion } from '@/components/home/motion';
import { FooterScrollToTop } from '@/components/home/footer-controls';
import { homeCopy } from '@/components/home/content';
import { insightImages, insightsCopy } from './content';
import '@/components/industries/editorial-pages.css';

export default function InsightsPage({ locale }: { locale: 'en' | 'ar' }) {
  const copy = homeCopy[locale];
  const text = insightsCopy[locale];
  return (
    <div className="ddp-home editorial-page insights-page">
      <a className="skip-link" href="#insights-main">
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
      <main id="insights-main" tabIndex={-1}>
        <PageTitle
          locale={locale}
          id="insights-title"
          eyebrow={text.label}
          title={text.title}
          lead={text.description}
          crumbs={[{ label: copy.nav[5] }]}
        />
        <section className="wrap insights-listing" aria-label={text.title}>
          <div className="insights-grid" data-reveal-group>
            {text.topics.map((topic, index) => (
              <article
                className="insight-topic"
                key={topic}
                data-reveal
                data-reveal-stagger-index={index % 4}
              >
                <figure className="insight-topic-image">
                  <Image
                    src={`/assets/images/${insightImages[index % insightImages.length]}`}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 23vw"
                  />
                </figure>
                <div className="insight-topic-copy">
                  <span className="insight-topic-status">{text.upcoming}</span>
                  <h3>{topic}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <ClosingCta copy={copy} locale={locale} />
      <Footer copy={copy} locale={locale} />
      <FooterScrollToTop label={copy.scrollToTop} />
      <HomeMotion />
    </div>
  );
}
