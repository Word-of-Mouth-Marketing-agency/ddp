'use client';

import Image from 'next/image';
import { Footer } from '@/components/home/homepage';
import { ClosingCta } from '@/components/home/closing-cta';
import { Header } from '@/components/home/controls';
import { HomeMotion } from '@/components/home/motion';
import { FooterScrollToTop } from '@/components/home/footer-controls';
import { homeCopy } from '@/components/home/content';
import { industriesCopy, industriesImagesPath } from './content';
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
        <section
          className="editorial-hero industry-hero"
          aria-labelledby="industries-title"
        >
          <Image
            src="/assets/images/hero.webp"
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
            <h1 id="industries-title" data-reveal>
              {text.title}
            </h1>
            <p data-reveal>{text.description}</p>
          </div>
        </section>
        <nav className="industry-jump wrap" aria-label={text.title}>
          {text.stories.map((industry, index) => (
            <a href={`#sector-${index + 1}`} key={industry.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {industry.title}
            </a>
          ))}
        </nav>
        <div className="industry-stories">
          {text.stories.map((industry, index) => (
            <section
              id={`sector-${index + 1}`}
              className={`industry-story ${index % 2 === 0 ? 'industry-story-paper' : 'industry-story-dark'}`}
              key={industry.title}
            >
              <div className="wrap industry-story-grid" data-reveal-group>
                <div className="industry-story-copy">
                  <p className="industry-number" data-reveal aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h2 data-reveal>{industry.title}</h2>
                  <p className="industry-description" data-reveal>
                    {industry.description}
                  </p>
                </div>
                <figure className="industry-story-image" data-reveal>
                  <Image
                    src={`${industriesImagesPath}${industry.image}`}
                    alt={industry.title}
                    fill
                    sizes="(max-width: 800px) 90vw, 48vw"
                  />
                </figure>
              </div>
            </section>
          ))}
        </div>
      </main>
      <ClosingCta copy={copy} locale={locale} />
      <Footer copy={copy} locale={locale} />
      <FooterScrollToTop label={copy.scrollToTop} />
      <HomeMotion />
    </div>
  );
}
