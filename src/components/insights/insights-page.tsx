'use client';

import Image from 'next/image';
import { Footer } from '@/components/home/homepage';
import { ClosingCta } from '@/components/home/closing-cta';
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
        <section
          className="editorial-hero insights-hero"
          aria-labelledby="insights-title"
        >
          <Image
            src="/assets/images/sea.webp"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="editorial-hero-overlay" aria-hidden="true" />
          <div className="wrap editorial-hero-copy" data-reveal-group>
            <p className="eyebrow" data-reveal>
              {text.label}
            </p>
            <h1 id="insights-title" data-reveal>
              {text.title}
            </h1>
            <p data-reveal>{text.description}</p>
          </div>
        </section>
        <section className="wrap insights-listing" aria-label={text.title}>
          <div className="insights-heading" data-reveal-group>
            <p className="eyebrow" data-reveal>
              {text.label}
            </p>
            <h2 data-reveal>{text.title}</h2>
          </div>
          <div className="insights-grid" data-reveal-group>
            {text.topics.map((topic, index) => (
              <article
                className={`insight-topic ${index === 0 ? 'insight-topic-featured' : ''}`}
                key={topic}
                data-reveal
                data-reveal-stagger-index={index % 3}
              >
                <figure className="insight-topic-image">
                  <Image
                    src={`/assets/images/${insightImages[index]}`}
                    alt=""
                    fill
                    sizes={
                      index === 0
                        ? '(max-width: 800px) 90vw, 60vw'
                        : '(max-width: 800px) 90vw, 32vw'
                    }
                  />
                  <span className="insight-topic-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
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
