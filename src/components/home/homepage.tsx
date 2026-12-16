import Image from 'next/image';
import type { ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Plus,
} from 'lucide-react';
import { contactEmail, homeCopy, navigation, type HomeCopy } from './content';
import { Header, QuoteDialog } from './controls';
import { FooterScrollToTop } from './footer-controls';
import { DecorativeCursor } from './decorative-cursor';
import { HeroVideo } from './hero-video';
import { Brand, QuoteLink } from './links';
import { HomeMotion } from './motion';
import './homepage.css';

const images = '/assets/images/';
const serviceImages = [
  'services/air-transport',
  'services/maritime-transport',
  'services/road-transport',
  'services/customs-brokerage',
  'services/project-oversize-cargo',
  'services/warehousing-solutions',
  'services/cargo-insurance',
  'services/military-shipping',
];
const serviceCardOrder = [0, 1, 2, 3, 6, 7, 4, 5];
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

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-link" href={href}>
      {children}
      <ArrowRight
        className="ui-icon ui-icon-directional"
        aria-hidden="true"
        focusable="false"
      />
    </a>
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
              <QuoteLink>{copy.heroQuote}</QuoteLink>
            </span>
            <span className="hero-action" data-hero-animated="true">
              <TextLink href="#services">{copy.explore}</TextLink>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function About({ copy }: { copy: HomeCopy }) {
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
            href="#services"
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
        <div className="about-artwork" aria-hidden="true">
          <div className="about-aircraft-entrance" data-about-aircraft>
            <Image
              src={`${images}about-passenger-jet-top-down.webp`}
              alt=""
              fill
              sizes="(max-width: 899px) 100vw, 45vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services({ copy, locale }: { copy: HomeCopy; locale: 'en' | 'ar' }) {
  return (
    <section id="services" className="section services">
      <div className="wrap">
        <div className="wide-heading">
          <Heading label={copy.servicesTag} title={copy.servicesTitle} />
          <p className="body-copy">{copy.servicesIntro}</p>
        </div>
        <div className="service-grid" data-reveal-group>
          {serviceCardOrder.map((serviceIndex, cardIndex) => {
            const title =
              serviceIndex === 4
                ? locale === 'ar'
                  ? 'مناولة المشاريع والحمولات كبيرة الحجم'
                  : 'Project & Oversize Cargo Handling'
                : serviceIndex === 5
                  ? locale === 'ar'
                    ? 'حلول التخزين'
                    : 'Warehousing Solutions'
                  : serviceIndex === 7
                    ? locale === 'ar'
                      ? 'الشحن العسكري'
                      : 'Military Shipping'
                    : copy.services[serviceIndex][0];

            return (
              <article
                className="service-card"
                data-reveal
                data-reveal-start="top 92%"
                data-reveal-stagger-index={cardIndex % 4}
                key={serviceIndex}
                id={`service-${serviceIndex}`}
              >
                <div className="service-artwork" aria-hidden="true">
                  <div className="service-object">
                    <Photo
                      name={serviceImages[serviceIndex]}
                      sizes="(max-width: 560px) 88vw, (max-width: 1199px) 42vw, 22vw"
                    />
                  </div>
                </div>
                <div className="service-content">
                  <h3>{title}</h3>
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
            );
          })}
        </div>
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
        <figure className="network-figure network-map" data-reveal>
          <Image
            src={`${images}global-network-map.webp`}
            alt={copy.networkMapLabel}
            fill
            sizes="(max-width: 767px) 100vw, 48vw"
            unoptimized
          />
        </figure>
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

function Industries({ copy }: { copy: HomeCopy }) {
  return (
    <section id="industries" className="section industries">
      <div className="wrap industries-inner">
        <div className="industries-heading">
          <Heading label={copy.industryTag} title={copy.industryTitle} />
        </div>
        <ul className="ship-grid">
          {copy.industries.map((title, index) => {
            const product = shippedProductImages[index];
            if (!product) return null;
            return (
              <li
                className={`ship-card ship-card--${product.tone}`}
                key={title}
              >
                <div className="ship-card-copy">
                  <h3>{title}</h3>
                  <p className="ship-card-prompt">
                    <span>{copy.industryLearnMore}</span>
                    <ArrowUpRight
                      className="ship-card-arrow"
                      aria-hidden="true"
                      focusable="false"
                    />
                  </p>
                </div>
                <Image
                  className="ship-card-product"
                  src={`${images}industries/${product.asset}`}
                  alt={title}
                  width={1536}
                  height={1024}
                  sizes="(max-width: 680px) 92vw, (max-width: 1023px) 44vw, 42vw"
                />
              </li>
            );
          })}
        </ul>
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

function Footer({ copy }: { copy: HomeCopy }) {
  return (
    <footer id="contact" className="site-footer">
      <div className="wrap footer-wrap">
        <div className="footer-grid" data-reveal-group>
          <div className="footer-column footer-company" data-reveal>
            <a href="#home" aria-label="DDP Egypt">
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
              {navigation.map((href, index) => (
                <li key={href}>
                  <a href={href}>{copy.nav[index]}</a>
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
              <span className="footer-contact-item">
                <Clock aria-hidden="true" />
                <span>{copy.footerHours}</span>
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
        <About copy={copy} />
        <Services copy={copy} locale={locale} />
        <Network copy={copy} />
        <Industries copy={copy} />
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
        <section className="final-cta" aria-labelledby="final-cta-title">
          <div className="wrap final-cta-content" data-reveal-group>
            <h2 id="final-cta-title" data-reveal>
              {copy.ctaTitleBefore}
              <span className="final-cta-highlight">
                {copy.ctaTitleHighlight}
              </span>
              {copy.ctaTitleAfter}
            </h2>
            <p className="final-cta-description" data-reveal>
              {copy.ctaDescription}
            </p>
            <div className="final-cta-actions">
              <QuoteLink reveal>{copy.ctaQuote}</QuoteLink>
              <a
                className="button final-cta-contact"
                href="#contact"
                data-reveal
              >
                {copy.ctaContact}
                <ArrowRight
                  className="ui-icon ui-icon-directional"
                  aria-hidden="true"
                  focusable="false"
                />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer copy={copy} />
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
