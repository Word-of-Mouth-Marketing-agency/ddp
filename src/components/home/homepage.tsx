import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Plus,
} from 'lucide-react';
import { contactEmail, homeCopy, type HomeCopy } from './content';
import { Header, QuoteDialog } from './controls';
import { FooterScrollToTop } from './footer-controls';
import { DecorativeCursor } from './decorative-cursor';
import { HeroVideo } from './hero-video';
import { Brand } from './links';
import { HomeMotion } from './motion';
import { HomepageAdditions } from './homepage-additions';
import { AboutCarousel } from './about-carousel';
import { IndustriesCarousel } from './industries-carousel';
import { ServicesCarousel } from './services-carousel';
import { Newsletter } from './newsletter';
import { Testimonials } from './testimonials';
import { services as servicePages } from '@/components/services/content';
import { NetworkMap } from './network-map';
import './homepage.css';

const images = '/assets/images/';
// Order matches `services` in content.ts and the service pages.
const serviceImages = [
  'services/ddp-door-to-door',
  'services/air-transport',
  'services/maritime-transport',
  'services/road-transport',
  'services/customs-brokerage',
  'services/project-oversize-cargo',
  'services/warehousing-solutions',
  'services/cargo-insurance',
  'services/military-shipping',
];
const shippedProductImages = [
  { asset: 'herb-bowl.png', tone: 'herbs' },
  { asset: 'construction-materials.webp', tone: 'construction' },
  { asset: 'military-supplies.webp', tone: 'military' },
  { asset: 'fresh-food.png', tone: 'food' },
] as const;
const partners = [
  {
    name: 'Global Logistics Alliance',
    asset: 'gla-global-logistics-alliance.webp',
    width: 960,
    height: 354,
    scale: 'wide',
  },
  {
    name: 'Ideal Standard',
    asset: 'ideal-standard-interlocking-rings.webp',
    width: 960,
    height: 480,
    scale: 'medium',
  },
  {
    name: 'Egy Herbal Organic House',
    asset: 'egy-herbal-organic-house.webp',
    width: 960,
    height: 334,
    scale: 'wide',
  },
  {
    name: 'Al-Babtain Power & Telecom',
    asset: 'al-babtain-power-telecom.webp',
    width: 960,
    height: 580,
    scale: 'medium',
  },
  {
    name: 'Security Cargo Network',
    asset: 'scn-security-cargo-network.webp',
    width: 960,
    height: 356,
    scale: 'wide',
  },
  {
    name: 'Egyptian Armed Forces',
    asset: 'egyptian-armed-forces-emblem.webp',
    width: 948,
    height: 960,
    scale: 'standard',
  },
  {
    name: 'Arab Organization for Industrialization',
    asset: 'aoi-arabic-industrialization.webp',
    width: 960,
    height: 824,
    scale: 'standard',
  },
  {
    name: 'Riyadh Ceramics',
    asset: 'riyadh-ceramics-emblem-wordmark.webp',
    width: 960,
    height: 882,
    scale: 'standard',
  },
  {
    name: 'Arab International Companies',
    asset: 'arab-international-companies-emblem.webp',
    width: 950,
    height: 960,
    scale: 'standard',
  },
  {
    name: 'Sphinx Glass',
    asset: 'sphinx-glass-logo.webp',
    width: 960,
    height: 746,
    scale: 'standard',
  },
  {
    name: 'SPREA MISR',
    asset: 'sprea-misr-pyramid-globe.webp',
    width: 960,
    height: 600,
    scale: 'medium',
  },
  {
    name: 'WorldRing Real Estate',
    asset: 'worldring-real-estate.webp',
    width: 960,
    height: 538,
    scale: 'medium',
  },
  {
    name: 'IFFCO',
    asset: 'iffco-future-slogan.webp',
    width: 960,
    height: 330,
    scale: 'wide',
  },
  {
    name: 'Gold Swoosh Letter A',
    asset: 'gold-swoosh-letter-a.webp',
    width: 960,
    height: 814,
    scale: 'standard',
  },
  {
    name: 'SEKEM',
    asset: 'sekem-red-wordmark.webp',
    width: 960,
    height: 316,
    scale: 'wide',
  },
  {
    name: 'JCTRANS Global Transport',
    asset: 'jctrans-global-transport.webp',
    width: 960,
    height: 438,
    scale: 'medium',
  },
] as const;

function Photo({ name, sizes }: { name: string; sizes: string }) {
  return <Image src={`${images}${name}.webp`} alt="" fill sizes={sizes} />;
}

function Heading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading" data-reveal-group>
      <p className="eyebrow" data-reveal>
        {label}
      </p>
      <h2 data-reveal>{title}</h2>
      {description && (
        <p className="body-copy" data-reveal>
          {description}
        </p>
      )}
    </div>
  );
}

function Hero({ copy }: { copy: HomeCopy }) {
  return (
    <section
      className="hero"
      id="home"
      aria-labelledby="hero-title"
      data-hero-root
    >
      <HeroVideo />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">{copy.heroEyebrow}</p>
          <h1 id="hero-title" aria-label={copy.heroLines.join(' ')}>
            {copy.heroLines.map((line, index) => (
              <span className="hero-mask" key={line}>
                <span
                  className={index === 1 ? 'hero-title-accent' : undefined}
                  data-hero-line
                  data-hero-animated="true"
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p
            className="body-copy"
            data-hero-description
            data-hero-animated="true"
          >
            {copy.heroCopy}
          </p>
          <div className="hero-actions">
            <span className="hero-action" data-hero-animated="true">
              <a className="button button-red" href="#services">
                {copy.heroExplore}
                <ArrowRight
                  className="ui-icon ui-icon-directional"
                  aria-hidden="true"
                  focusable="false"
                  size={18}
                  strokeWidth={1.8}
                />
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function About({ copy, locale }: { copy: HomeCopy; locale: 'en' | 'ar' }) {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap about-inner">
        <div className="about-copy" data-reveal-group>
          <p className="eyebrow about-eyebrow" data-reveal>
            {copy.aboutEyebrow}
          </p>
          <h2 className="about-title" id="about-title" data-reveal>
            <span>{copy.aboutTitleBefore}</span>{' '}
            <span className="about-title-accent">{copy.aboutTitleAccent}</span>
          </h2>
          {copy.aboutCopy.map((paragraph) => (
            <p
              className="body-copy about-copy-text"
              data-reveal
              key={paragraph}
            >
              {paragraph}
            </p>
          ))}
          <a
            className="button button-red about-cta"
            href={`/${locale}/about/`}
            data-reveal
          >
            {copy.aboutLink}
            <ArrowUpRight
              className="ui-icon ui-icon-directional"
              aria-hidden="true"
              focusable="false"
              size={18}
              strokeWidth={1.8}
            />
          </a>
        </div>
        <div className="about-artwork">
          <AboutCarousel locale={locale} />
        </div>
      </div>
    </section>
  );
}

function Services({ copy }: { copy: HomeCopy }) {
  return (
    <section id="services" className="section services">
      <div className="wrap">
        <div className="wide-heading">
          <Heading label={copy.servicesTag} title={copy.servicesTitle} />
          <p className="body-copy">{copy.servicesIntro}</p>
        </div>
        <ServicesCarousel
          label={copy.servicesTitle}
          prevLabel={copy.servicesPrev}
          nextLabel={copy.servicesNext}
        >
          {copy.services.map(([title, text], serviceIndex) => {
            return (
              <li
                className="service-slide"
                key={servicePages[serviceIndex]?.slug ?? title}
              >
                <article
                  className="service-card"
                  id={`service-${serviceIndex}`}
                >
                  <div className="service-artwork" aria-hidden="true">
                    <div className="service-object">
                      <Photo
                        name={serviceImages[serviceIndex]}
                        sizes="(max-width: 560px) 88vw, (max-width: 1199px) 42vw, 30vw"
                      />
                    </div>
                  </div>
                  <div className="service-content">
                    <div className="service-card-copy">
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                    <a
                      className="service-link"
                      href={`mailto:${contactEmail}`}
                      data-open-quote
                      aria-haspopup="dialog"
                      data-quote-service={title}
                      aria-label={`${copy.quote} · ${title}`}
                    >
                      <ArrowUpRight
                        className="ui-icon ui-icon-directional"
                        aria-hidden="true"
                        focusable="false"
                        size={18}
                        strokeWidth={1.8}
                      />
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ServicesCarousel>
      </div>
    </section>
  );
}

function Network({ copy }: { copy: HomeCopy }) {
  return (
    <section className="section network" id="network">
      <div className="wrap split network-grid">
        <div>
          <Heading
            label={copy.networkTag}
            title={copy.networkTitle}
            description={copy.networkCopy}
          />
          <dl className="network-stats" data-network-stats>
            {copy.networkStats.map((stat) => (
              <div className="network-stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  {stat.prefix && (
                    <span className="network-stat-accent">{stat.prefix}</span>
                  )}
                  <span
                    data-network-stat-value={stat.value}
                    data-network-stat-prefix={stat.prefix}
                  >
                    0
                  </span>
                  {stat.suffix && (
                    <span className="network-stat-accent">{stat.suffix}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <NetworkMap label={copy.networkMapLabel} />
      </div>
    </section>
  );
}

function CrossedMarquee({ phrases }: { phrases: HomeCopy['marqueePhrases'] }) {
  return (
    <div className="crossed-marquee" aria-hidden="true">
      {['back', 'front'].map((ribbon) => (
        <div
          className={`crossed-marquee-ribbon crossed-marquee-${ribbon}`}
          dir="ltr"
          key={ribbon}
        >
          <div className="crossed-marquee-track">
            {[0, 1].map((group) => (
              <div className="crossed-marquee-group" dir="auto" key={group}>
                {[0, 1].flatMap((repeat) =>
                  phrases.map((phrase) => (
                    <span
                      className="crossed-marquee-item"
                      key={`${repeat}-${phrase}`}
                    >
                      <span>{phrase}</span>
                      <span>✦</span>
                    </span>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Industries({ copy, locale }: { copy: HomeCopy; locale: 'en' | 'ar' }) {
  return (
    <section id="industries" className="section industries">
      <div className="wrap industries-inner">
        <div className="industries-heading">
          <Heading
            label={copy.industryTag}
            title={copy.industryTitle}
            description={copy.sectorsIntro}
          />
        </div>
        <ul className="ship-grid" data-reveal-group>
          {copy.industries.map((title, index) => {
            const product = shippedProductImages[index];
            if (!product) return null;
            return (
              <li
                className={`ship-card ship-card--${product.tone}`}
                key={title}
                data-reveal
              >
                <h3>{title}</h3>
                <div className="ship-card-media">
                  <Image
                    className="ship-card-product"
                    src={`${images}industries/${product.asset}`}
                    alt={title}
                    width={1536}
                    height={1024}
                    sizes="(max-width: 1023px) 46vw, 24vw"
                  />
                </div>
                <p className="ship-card-prompt">
                  <span>{copy.industryLearnMore}</span>
                  <ArrowUpRight
                    className="ship-card-arrow"
                    aria-hidden="true"
                    focusable="false"
                  />
                </p>
              </li>
            );
          })}
        </ul>
        <IndustriesCarousel
          sectors={copy.sectors}
          label={copy.sectorsLabel}
          ctaLabel={copy.sectorsCta}
          ctaHref={`/${locale}/industries/`}
          prevLabel={copy.carouselPrev}
          nextLabel={copy.carouselNext}
        />
      </div>
    </section>
  );
}

function DisclosureList({
  entries,
  name,
}: {
  entries: string[][];
  name: string;
}) {
  return (
    <div className="disclosures" data-reveal-group>
      {entries.map(([title, content]) => (
        <details key={title} name={name} data-reveal>
          <summary>
            <span>{title}</span>
            <span className="disclosure-toggle" aria-hidden="true">
              <Plus
                className="ui-icon disclosure-open-icon"
                focusable="false"
              />
            </span>
          </summary>
          <div className="answer">
            <p>{content}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

function PartnerLogoGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      className="partner-marquee-group"
      data-partner-group
      dir="ltr"
      aria-hidden={duplicate || undefined}
    >
      {partners.map((partner, index) => (
        <li key={partner.name}>
          <Image
            src={`${images}partners/${partner.asset}`}
            width={partner.width}
            height={partner.height}
            sizes="(max-width: 767px) 88px, 120px"
            loading={duplicate || index >= 5 ? 'lazy' : 'eager'}
            className={`partner-logo partner-logo--${partner.scale}`}
            alt={duplicate ? '' : partner.name}
          />
        </li>
      ))}
    </ul>
  );
}

function PartnerCarousel({ locale }: { locale: 'en' | 'ar' }) {
  return (
    <section
      className="partner-carousel"
      aria-label={
        locale === 'ar' ? 'شركاء الخدمات اللوجستية' : 'Logistics partners'
      }
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="partner-marquee-window" aria-hidden="false">
        <div
          className="partner-marquee-track"
          data-partner-track
          data-direction={locale === 'ar' ? 'rtl' : 'ltr'}
          dir="ltr"
        >
          <PartnerLogoGroup />
          <PartnerLogoGroup duplicate />
          <PartnerLogoGroup duplicate />
        </div>
      </div>
    </section>
  );
}

const footerCompanyLinks = [
  { index: 0, path: '' },
  { index: 1, path: 'about/' },
  { index: 3, path: 'industries/' },
  { index: 5, path: 'insights/' },
  { index: 6, path: 'careers/' },
  { index: 4, path: 'contact/' },
] as const;

export function Footer({
  copy,
  locale,
}: {
  copy: HomeCopy;
  locale: 'en' | 'ar';
}) {
  return (
    <footer id="contact" className="site-footer">
      <div className="wrap footer-wrap">
        <div className="footer-grid" data-reveal-group>
          <div className="footer-column footer-company" data-reveal>
            <a href={`/${locale}/`} aria-label="DDP Egypt">
              <Brand />
            </a>
            <p>{copy.footerLine}</p>
            <ul className="footer-social" aria-label={copy.footerSocial}>
              <li>
                <a
                  className="footer-social-link"
                  href="https://www.linkedin.com/company/ddp-egypt"
                  aria-label={copy.footerLinkedIn}
                >
                  <svg
                    className="footer-social-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <circle cx="4" cy="4" r="2" />
                    <path d="M2 9h4v13H2zM10 9h4v2c.8-1.4 2-2.2 4-2.2 3 0 4 2 4 5V22h-4v-7.5c0-1.8-.5-2.8-2-2.8s-2 1.2-2 3V22h-4z" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-column" data-reveal>
            <h2>{copy.footerQuickLinks}</h2>
            <ul>
              {footerCompanyLinks.map(({ index, path }) => (
                <li key={path || 'home'}>
                  <a href={`/${locale}/${path}`}>
                    {index === 6 ? copy.careers : copy.nav[index]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-column" data-reveal>
            <h2>{copy.footerContact}</h2>
            <address>
              <a
                className="footer-contact-item"
                href={`mailto:${contactEmail}`}
              >
                <Mail aria-hidden="true" />
                <span dir="ltr">{contactEmail}</span>
              </a>
              <a
                className="footer-contact-item"
                href="tel:+201000166284"
                dir="ltr"
              >
                <Phone aria-hidden="true" />
                +20 100 016 6284
              </a>
              <span className="footer-contact-item">
                <MapPin aria-hidden="true" />
                <span>{copy.address}</span>
              </span>
            </address>
          </div>
        </div>
        <div className="footer-divider" aria-hidden="true" />
        <div className="footer-bottom">
          <small className="footer-copyright">
            © {new Date().getUTCFullYear()} {copy.rights}
          </small>
          <div
            className="footer-legal-links"
            role="group"
            aria-label={copy.footerLegalLabel}
          >
            <button type="button">{copy.privacyPolicy}</button>
            <button type="button">{copy.termsAndConditions}</button>
          </div>
        </div>
      </div>
      <div className="footer-artwork" aria-hidden="true" />
    </footer>
  );
}

export function Homepage({ locale }: { locale: 'en' | 'ar' }) {
  const copy = homeCopy[locale];
  const {
    nav,
    close,
    menu,
    footerExplore,
    quote,
    quoteTitle,
    quoteIntro,
    fields,
    draft,
    emailFallback,
    footerServices,
  } = copy;
  return (
    <div className="ddp-home">
      <a className="skip-link" href="#main-content">
        {copy.skip}
      </a>
      <Header
        copy={{ nav, close, menu, footerExplore, quote }}
        locale={locale}
      />
      <main id="main-content" tabIndex={-1}>
        <Hero copy={copy} />
        <PartnerCarousel locale={locale} />
        <About copy={copy} locale={locale} />
        <Services copy={copy} />
        <HomepageAdditions locale={locale} />
        <Network copy={copy} />
        <Industries copy={copy} locale={locale} />
        <Testimonials copy={copy} />
        <CrossedMarquee phrases={copy.marqueePhrases} />
        <section className="section wrap editorial faq-section" id="faq">
          <div className="faq-copy">
            <Heading
              label={copy.faqTag}
              title={copy.faqTitle}
              description={copy.faqIntro}
            />
            <DisclosureList entries={copy.faq} name="shipping-faq" />
          </div>
          <figure className="photo faq-visual" data-reveal>
            <Image
              src={`${images}faq-port.webp`}
              alt={copy.faqImageAlt}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1100px) 42vw, 40vw"
            />
          </figure>
        </section>
        <Newsletter copy={copy} />
      </main>
      <Footer copy={copy} locale={locale} />
      <FooterScrollToTop label={copy.scrollToTop} />
      <QuoteDialog
        copy={{
          quote,
          close,
          quoteTitle,
          quoteIntro,
          fields,
          draft,
          emailFallback,
          footerServices,
        }}
      />
      <HomeMotion />
      <DecorativeCursor />
    </div>
  );
}
