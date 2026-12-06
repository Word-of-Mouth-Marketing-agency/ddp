import Image from 'next/image';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { contactEmail, homeCopy, navigation, type HomeCopy } from './content';
import { Header, IndustryRail, QuoteDialog } from './controls';
import { FooterScrollToTop } from './footer-controls';
import { DecorativeCursor } from './decorative-cursor';
import { Brand, QuoteLink } from './links';
import { HomeMotion } from './motion';
import { NetworkGlobe } from './network-globe';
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
const industryImages = [
  'auto',
  'electronics',
  'healthcare',
  'food',
  'furniture',
];
const partners = [
  {
    name: 'Stylized A logo',
    asset: 'dynamic-a-swoosh.webp',
    width: 1335,
    height: 1178,
    size: 'standard',
  },
  {
    name: 'SEKEM',
    asset: 'sekem.webp',
    width: 2172,
    height: 724,
    size: 'standard',
  },
  {
    name: 'Global Logistics Alliance',
    asset: 'global-logistics-alliance.webp',
    width: 2172,
    height: 724,
    size: 'standard',
  },
  {
    name: 'Al-Babtain Power & Telecom',
    asset: 'al-babtain-power-telecom.webp',
    width: 1774,
    height: 887,
    size: 'standard',
  },
  {
    name: 'IFFCO',
    asset: 'iffco.webp',
    width: 1774,
    height: 887,
    size: 'medium',
  },
  {
    name: 'JCTRANS',
    asset: 'jctrans.webp',
    width: 1774,
    height: 887,
    size: 'large',
  },
  {
    name: 'Ideal Standard',
    asset: 'ideal-standard.webp',
    width: 1774,
    height: 887,
    size: 'standard',
  },
  {
    name: 'Security Cargo Network',
    asset: 'security-cargo-network.webp',
    width: 1774,
    height: 887,
    size: 'medium',
  },
  {
    name: 'Riyadh Ceramics',
    asset: 'riyadh-ceramics.webp',
    width: 1774,
    height: 887,
    size: 'standard',
  },
  {
    name: 'SPREA MISR',
    asset: 'sprea-misr.webp',
    width: 1774,
    height: 887,
    size: 'standard',
  },
  {
    name: 'WorldRing',
    asset: 'worldring.webp',
    width: 1774,
    height: 887,
    size: 'standard',
  },
  {
    name: 'EgyHerbal Organic',
    asset: 'egyherbal.webp',
    width: 2172,
    height: 724,
    size: 'standard',
  },
  {
    name: 'Sphinx Glass',
    asset: 'sphinx-glass.webp',
    width: 1426,
    height: 1103,
    size: 'standard',
  },
];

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
      <div className="hero-routes" aria-hidden="true">
        <svg className="hero-route hero-route-left" viewBox="0 0 240 126">
          <path d="M-4 112C73 112 67 30 147 30h49" />
          <path className="hero-route-accent" d="M-4 126C51 126 73 99 91 76" />
          <circle cx="196" cy="30" r="4" />
        </svg>
        <svg className="hero-route hero-route-right" viewBox="0 0 240 126">
          <path d="M244 15h-46c-65 0-60 73-119 73H54" />
          <path
            className="hero-route-accent"
            d="M244 40h-37c-18 0-31 8-41 20"
          />
          <circle cx="54" cy="88" r="4" />
        </svg>
        <svg className="hero-route hero-route-lower" viewBox="0 0 252 134">
          <path d="M-4 132h41c74 0 76-89 156-89" />
          <circle className="hero-route-accent" cx="193" cy="43" r="4" />
          <path d="M203 34h29v18h-29zM210 38v10m7-10v10m7-10v10" />
        </svg>
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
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
              <QuoteLink>{copy.quote}</QuoteLink>
            </span>
            <span className="hero-action" data-hero-animated="true">
              <TextLink href="#services">{copy.explore}</TextLink>
            </span>
          </div>
        </div>
      </div>
      <div className="hero-container-stage" aria-hidden="true">
        <div className="hero-container-parallax" data-hero-parallax>
          <div
            className="hero-container-entrance"
            data-hero-container
            data-hero-animated="true"
          >
            <div className="hero-container-float">
              <Image
                src="/assets/images/hero-container-red-logo.webp"
                alt=""
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1100px) 72vw, 700px"
                preload
                data-hero-art
              />
            </div>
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
          <h2 className="about-title" id="about-title" data-reveal>
            <span>{copy.aboutTitleBefore}</span>{' '}
            <span className="about-title-accent">{copy.aboutTitleAccent}</span>
          </h2>
          <p className="body-copy about-copy-text" data-reveal>
            {copy.aboutCopy}
          </p>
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
          <div className="about-ship-entrance" data-about-ship>
            <div className="about-ship-mirror">
              <Image
                src={`${images}about-cargo-ship-white-red.webp`}
                alt=""
                fill
                sizes="(max-width: 899px) 100vw, 45vw"
              />
            </div>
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
          <a className="button button-red network-cta" href="#contact">
            {copy.nav[4]}
            <ArrowUpRight
              className="ui-icon ui-icon-directional"
              aria-hidden="true"
              focusable="false"
              size={18}
              strokeWidth={1.8}
            />
          </a>
        </div>
        <figure className="network-figure">
          <NetworkGlobe ariaLabel={copy.networkGlobeLabel} />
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

function Industries({ copy, rtl }: { copy: HomeCopy; rtl: boolean }) {
  const { industryTag, previous, next } = copy;
  return (
    <section id="industries" className="section industries">
      <div className="wrap industries-inner">
        <div className="industries-heading">
          <Heading
            label={copy.industryTag}
            title={copy.industryTitle}
            description={copy.industryIntro}
          />
        </div>
        <IndustryRail
          copy={{ industryTag, previous, next }}
          rtl={rtl}
          itemCount={copy.industries.length}
        >
          {[0, 1, 2].flatMap((group) =>
            copy.industries.map((title, index) => (
              <li
                key={`${group}-${title}`}
                data-industry-group={group}
                data-industry-index={index}
                aria-hidden={group !== 0}
              >
                <div className="photo">
                  <Photo
                    name={industryImages[index]}
                    sizes="(max-width: 767px) 70vw, (max-width: 1199px) 36vw, 22vw"
                  />
                </div>
                <h3>{title}</h3>
              </li>
            )),
          )}
        </IndustryRail>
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
      {partners.map((partner) => (
        <li key={partner.name}>
          <Image
            src={`${images}partners/${partner.asset}`}
            width={partner.width}
            height={partner.height}
            sizes="(max-width: 767px) 32vw, 190px"
            loading={duplicate ? 'lazy' : 'eager'}
            className={`partner-logo partner-logo--${partner.size}`}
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
            <small className="footer-copyright">
              © {new Date().getUTCFullYear()} {copy.rights}
            </small>
          </div>
          <div className="footer-column" data-reveal>
            <h2>{copy.footerExplore}</h2>
            <ul>
              {navigation.map((href, index) => (
                <li key={href}>
                  <a href={href}>{copy.nav[index]}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-column" data-reveal>
            <h2>{copy.footerServices}</h2>
            <ul>
              {copy.services.map(([title], index) => (
                <li key={title}>
                  <a href={`#service-${index}`}>{title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-column" data-reveal>
            <h2>{copy.footerContact}</h2>
            <address>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              <a href="tel:+201000166284" dir="ltr">
                +20 100 016 6284
              </a>
              <span>{copy.address}</span>
            </address>
            <a
              className="text-link"
              href="https://www.linkedin.com/company/ddp-egypt"
            >
              LinkedIn{' '}
              <ArrowUpRight
                className="ui-icon ui-icon-directional"
                aria-hidden="true"
                focusable="false"
              />
            </a>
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
        <Industries copy={copy} rtl={locale === 'ar'} />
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
              src={`${images}questions.webp`}
              alt={copy.faqImageAlt}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1100px) 42vw, 40vw"
            />
          </figure>
        </section>
        <section className="final-cta" aria-labelledby="final-cta-title">
          <svg
            className="final-cta-route final-cta-route--upper"
            viewBox="0 0 280 118"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M 274 16 C 226 12 211 59 165 57 S 80 34 15 101"
              pathLength="1"
              data-cta-route-path
            />
            <circle
              className="final-cta-route-node"
              cx="274"
              cy="16"
              r="5"
              data-cta-route-marker
            />
            <circle
              className="final-cta-route-node final-cta-route-node--red"
              cx="15"
              cy="101"
              r="5"
              data-cta-route-marker
            />
            <rect
              className="final-cta-route-waypoint"
              x="159"
              y="51"
              width="10"
              height="10"
              transform="rotate(45 164 56)"
            />
          </svg>
          <svg
            className="final-cta-route final-cta-route--lower"
            viewBox="0 0 290 150"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M 11 132 C 69 128 64 78 126 80 S 216 121 281 31"
              pathLength="1"
              data-cta-route-path
            />
            <circle
              className="final-cta-route-node final-cta-route-node--red"
              cx="11"
              cy="132"
              r="5"
              data-cta-route-marker
            />
            <circle
              className="final-cta-route-node"
              cx="281"
              cy="31"
              r="5"
              data-cta-route-marker
            />
            <rect
              className="final-cta-route-waypoint"
              x="121"
              y="75"
              width="10"
              height="10"
              transform="rotate(45 126 80)"
            />
          </svg>
          <div className="wrap final-cta-content" data-reveal-group>
            <h2 id="final-cta-title" data-reveal>
              {copy.ctaTitleBefore}
              <span className="final-cta-highlight">
                {copy.ctaTitleHighlight}
              </span>
              {copy.ctaTitleAfter}
            </h2>
            <div className="final-cta-actions">
              <QuoteLink reveal>{copy.quote}</QuoteLink>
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
