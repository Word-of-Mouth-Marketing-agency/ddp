'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Footer } from '@/components/home/homepage';
import { ClosingCta } from '@/components/home/closing-cta';
import { Header } from '@/components/home/controls';
import { HomeMotion } from '@/components/home/motion';
import { FooterScrollToTop } from '@/components/home/footer-controls';
import { homeCopy } from '@/components/home/content';
import { overviewCopy, services, type Locale, type Service } from './content';
import './services.css';

function ServiceFrame({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const copy = homeCopy[locale];
  return (
    <div
      className="ddp-home services-page"
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <a className="skip-link" href="#services-main">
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
      {children}
      <ClosingCta copy={copy} locale={locale} />
      <Footer copy={copy} locale={locale} />
      <FooterScrollToTop label={copy.scrollToTop} />
      <HomeMotion />
    </div>
  );
}

export function ServicesOverview({ locale }: { locale: Locale }) {
  const text = overviewCopy[locale];
  return (
    <ServiceFrame locale={locale}>
      <main id="services-main" className="services-main" tabIndex={-1}>
        <section className="services-hero" aria-labelledby="services-title">
          <div className="services-hero-image" aria-hidden="true">
            <Image
              src="/assets/images/hero.webp"
              alt=""
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="services-hero-shade" aria-hidden="true" />
          <div className="wrap services-hero-content" data-reveal-group>
            <p className="services-eyebrow" data-reveal>
              {text.label}
            </p>
            <h1 id="services-title" data-reveal>
              {text.title}
            </h1>
            <p className="services-lede" data-reveal>
              {text.subtitle}
            </p>
          </div>
        </section>
        <section
          className="wrap services-overview-section"
          aria-labelledby="services-overview-title"
        >
          <div className="services-section-heading" data-reveal-group>
            <h2 id="services-overview-title" data-reveal>
              {text.sectionTitle}
            </h2>
            <p data-reveal>{text.intro}</p>
          </div>
          <div className="services-overview-grid" data-reveal-group>
            {services.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={index}
                locale={locale}
              />
            ))}
          </div>
        </section>
      </main>
    </ServiceFrame>
  );
}

function ServiceCard({
  service,
  index,
  locale,
}: {
  service: Service;
  index: number;
  locale: Locale;
}) {
  const text = overviewCopy[locale];
  return (
    <article
      className={`services-overview-card${index === 0 ? ' is-featured' : ''}`}
      data-reveal
      data-reveal-stagger-index={index % 3}
    >
      <Link
        href={`/${locale}/services/${service.slug}`}
        className="services-card-link"
        aria-label={`${text.more}: ${service.title[locale]}`}
      >
        <div className="services-card-art">
          <Image
            src={`/assets/images/${service.image}`}
            alt=""
            fill
            sizes="(max-width: 720px) 90vw, (max-width: 1100px) 44vw, 29vw"
          />
        </div>
        <div className="services-card-copy">
          <span className="services-card-index">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3>{service.title[locale]}</h3>
          <p>{text.cardDescriptions[index]}</p>
          <span className="services-card-action">
            {text.more}
            <ArrowUpRight aria-hidden="true" size={18} />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function ServiceDetail({
  locale,
  service,
}: {
  locale: Locale;
  service: Service;
}) {
  const labels =
    locale === 'ar'
      ? {
          overview: 'نظرة عامة',
          process: 'كيف نعمل',
          faq: 'الأسئلة الشائعة',
          quote: 'ابدأ شحنتك الآن',
          back: 'جميع الخدمات',
        }
      : {
          overview: 'Overview',
          process: 'How it works',
          faq: 'Frequently asked questions',
          quote: 'Start Your Shipment',
          back: 'All services',
        };
  return (
    <ServiceFrame locale={locale}>
      <main
        id="services-main"
        className="services-main service-detail-main"
        tabIndex={-1}
      >
        <section
          className="service-detail-hero"
          aria-labelledby="service-detail-title"
        >
          <div className="wrap service-detail-hero-grid">
            <div className="service-detail-heading" data-reveal-group>
              <Link href={`/${locale}/services`} className="service-back-link">
                <ArrowDownLeft aria-hidden="true" size={16} />
                {labels.back}
              </Link>
              <p className="services-eyebrow" data-reveal>
                {locale === 'ar' ? 'حلولنا' : 'Our services'}
              </p>
              <h1 id="service-detail-title" data-reveal>
                {service.title[locale]}
              </h1>
              <p className="services-lede" data-reveal>
                {service.subtitle[locale]}
              </p>
              <Link
                className="button service-detail-cta"
                href={`/${locale}/contact#quote-form`}
                data-reveal
              >
                {labels.quote}
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </div>
            <div className="service-detail-art" data-reveal>
              <Image
                src={`/assets/images/${service.image}`}
                alt=""
                fill
                priority
                sizes="(max-width: 800px) 90vw, 48vw"
              />
            </div>
          </div>
        </section>
        <section className="wrap service-detail-body">
          <section className="service-overview-block" data-reveal-group>
            <p className="services-eyebrow" data-reveal>
              {labels.overview}
            </p>
            <p className="service-overview-text" data-reveal>
              {service.overview[locale]}
            </p>
          </section>
          {service.sections.map((section) => (
            <section
              className="service-content-block"
              key={section.title.en}
              data-reveal-group
            >
              <h2 data-reveal>{section.title[locale]}</h2>
              <ul>
                {section.items[locale].map((item) => (
                  <li key={item} data-reveal>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {service.process && (
            <section
              className="service-content-block service-process-block"
              data-reveal-group
            >
              <h2 data-reveal>{labels.process}</h2>
              <ol>
                {service.process[locale].map((step) => (
                  <li key={step} data-reveal>
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          )}
          {service.audience && (
            <section className="service-overview-block" data-reveal-group>
              <p className="services-eyebrow" data-reveal>
                {service.audience.title[locale]}
              </p>
              <p className="service-overview-text" data-reveal>
                {service.audience.text[locale]}
              </p>
            </section>
          )}
          {service.note && (
            <p className="service-policy-note">{service.note[locale]}</p>
          )}
          {service.faqs.length > 0 && (
            <section className="service-faq-block" data-reveal-group>
              <h2 data-reveal>{labels.faq}</h2>
              <div className="service-faq-list">
                {service.faqs.map((faq) => (
                  <details key={faq.question.en} data-reveal>
                    <summary>{faq.question[locale]}</summary>
                    <p>{faq.answer[locale]}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </section>
      </main>
    </ServiceFrame>
  );
}
