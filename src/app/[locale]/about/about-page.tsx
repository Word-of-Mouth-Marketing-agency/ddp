'use client';

import Image from 'next/image';
import { Header } from '@/components/home/controls';
import { Footer } from '@/components/home/homepage';
import { FooterScrollToTop } from '@/components/home/footer-controls';
import { HomeMotion } from '@/components/home/motion';
import { ClosingCta } from '@/components/home/closing-cta';
import { homeCopy } from '@/components/home/content';
import {
  Eye,
  Lightbulb,
  Scale,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from 'lucide-react';

const valueIcons: readonly LucideIcon[] = [
  ShieldCheck,
  Eye,
  Scale,
  Lightbulb,
  Users,
  Target,
];

const copy = {
  en: {
    nav: [
      'Home',
      'About Us',
      'Services',
      'Industries',
      'Contact Us',
      'Insights',
    ],
    hero: 'Built on Expertise. Driven by Accountability.',
    lead: 'We exist to make global trade simple, predictable and profitable for the businesses we serve.',
    storyTitle: 'Who We Are',
    story: [
      'DDP Egypt was founded by a team of seasoned logistics professionals who saw the same problem again and again: businesses losing time, money and opportunities to fragmented supply chains, unclear costs and customs delays.',
      'We set out to build something better: a freight forwarder that takes complete ownership of every shipment. Today, we provide integrated air, sea and road freight, customs brokerage, warehousing, project cargo and cargo insurance, all designed around one outcome: your goods delivered on time, in full, with every duty and formality taken care of.',
      'Our name is our commitment. Delivered Duty Paid is not only a trade term to us; it is the standard of service we bring to every client, on every route, every day.',
    ],
    missionTitle: 'Our Mission',
    mission:
      'To give businesses of every size a competitive edge in global trade by delivering secure, timely and cost-efficient logistics solutions, managed end to end with complete transparency and uncompromising service.',
    visionTitle: 'Our Vision',
    vision:
      'To be the most trusted name in end-to-end, duty-paid logistics in Egypt and the region, recognized for the value we create for our clients, the opportunities we create for our people, and our responsibility toward the environment we share.',
    valuesTitle: 'The Values Behind Every Shipment',
    values: [
      [
        'Reliability',
        'We make commitments carefully and keep them consistently.',
      ],
      [
        'Transparency',
        'Clear pricing, honest timelines and open communication at every step.',
      ],
      [
        'Integrity',
        'We act ethically and professionally, even when no one is watching.',
      ],
      [
        'Innovation',
        'We use technology and smarter processes to make logistics faster and simpler.',
      ],
      [
        'Client Focus',
        'Every solution is built around your business, your cargo and your goals.',
      ],
    ],
    apartTitle: 'The Strength of a Specialist. The Reach of a Global Network.',
    apart:
      'Large multinationals offer scale; small brokers offer flexibility. DDP Egypt offers both. Our trusted network of carriers and agents worldwide gives us global reach, while our focused, senior-led team gives you speed of decision, personal attention and solutions tailored to your exact needs.',
  },
  ar: {
    nav: [
      'الرئيسية',
      'من نحن',
      'الخدمات',
      'القطاعات',
      'تواصل معنا',
      'رؤى ومقالات',
    ],
    hero: 'خبرة راسخة… ومسؤولية تقود كل ما نقوم به.',
    lead: 'نحن هنا لنجعل التجارة الدولية أبسط، وأكثر وضوحًا، وأعلى ربحية للشركات التي نخدمها.',
    storyTitle: 'من نحن',
    story: [
      'تأسست DDP Egypt على يد فريق من خبراء الخدمات اللوجستية الذين لاحظوا المشكلة نفسها تتكرر مرارًا: شركات تخسر الوقت والمال والفرص بسبب سلاسل إمداد مجزّأة، وتكاليف غير واضحة، وتأخيرات جمركية.',
      'فعقدنا العزم على تقديم نموذج أفضل: شركة شحن تتحمّل المسؤولية الكاملة عن كل شحنة. واليوم نقدّم خدمات متكاملة في الشحن الجوي والبحري والبري، والتخليص الجمركي، والتخزين، وشحن المشروعات، والتأمين على البضائع، وكلها مصمّمة لتحقيق نتيجة واحدة: أن تصل بضائعك في موعدها، كاملة، بعد إنجاز جميع الرسوم والإجراءات.',
      'اسمنا هو التزامنا. فالتسليم مع سداد الرسوم (DDP) ليس مجرد مصطلح تجاري بالنسبة لنا، بل هو معيار الخدمة الذي نقدّمه لكل عميل، وعلى كل مسار، وفي كل يوم.',
    ],
    missionTitle: 'رسالتنا',
    mission:
      'أن نمنح الشركات بمختلف أحجامها ميزة تنافسية في التجارة الدولية، من خلال حلول لوجستية آمنة وسريعة وفعّالة من حيث التكلفة، تُدار من البداية إلى النهاية بشفافية تامة وخدمة لا تقبل المساومة.',
    visionTitle: 'رؤيتنا',
    vision:
      'أن نكون الاسم الأكثر ثقة في الخدمات اللوجستية المتكاملة الشاملة للرسوم في مصر والمنطقة، وأن نُعرف بالقيمة التي نحققها لعملائنا، والفرص التي نصنعها لفريقنا، ومسؤوليتنا تجاه البيئة التي نتشاركها.',
    valuesTitle: 'القيم التي تقف وراء كل شحنة',
    values: [
      ['الموثوقية', 'نلتزم بعناية، ونفي بالتزاماتنا دائمًا.'],
      ['الشفافية', 'أسعار واضحة، ومواعيد صادقة، وتواصل مفتوح في كل مرحلة.'],
      ['النزاهة', 'نعمل بأخلاقيات ومهنية عالية في جميع الأحوال.'],
      [
        'الابتكار',
        'نوظّف التكنولوجيا والأساليب الذكية لنجعل الخدمات اللوجستية أسرع وأبسط.',
      ],
      ['التركيز على العميل', 'كل حل نقدّمه مبنيّ حول أعمالك وبضائعك وأهدافك.'],
    ],
    apartTitle: 'قوة الخبير المتخصص… وامتداد الشبكة العالمية.',
    apart:
      'تقدّم الشركات متعددة الجنسيات الحجم الكبير، ويقدّم الوسطاء الصغار المرونة. أما DDP Egypt فتجمع بين الاثنين. فشبكتنا الموثوقة من شركات النقل والوكلاء حول العالم تمنحنا امتدادًا عالميًا، بينما يمنحك فريقنا المتخصص بقيادة خبراء ذوي باع طويل سرعة في القرار، واهتمامًا شخصيًا، وحلولًا مصمّمة وفق احتياجاتك بدقة.',
  },
} as const;

export default function AboutPage({ locale }: { locale: 'en' | 'ar' }) {
  const text = copy[locale];
  const common = homeCopy[locale];
  return (
    <div className="ddp-home interior-page about-page">
      <a className="skip-link" href="#main-content">
        {common.skip}
      </a>
      <Header
        copy={{
          nav: [...text.nav],
          close: common.close,
          menu: common.menu,
          footerExplore: common.footerExplore,
          quote: common.quote,
        }}
        locale={locale}
      />
      <main id="main-content" tabIndex={-1}>
        <section className="interior-hero about-page-hero" data-reveal-group>
          <Image
            src="/assets/images/hero.webp"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="interior-hero-overlay" />
          <div className="wrap interior-hero-copy">
            <p className="eyebrow" data-reveal>
              {locale === 'ar' ? 'من نحن' : 'About DDP Egypt'}
            </p>
            <h1 data-reveal>{text.hero}</h1>
            <p data-reveal>{text.lead}</p>
          </div>
        </section>
        <section className="interior-story" data-reveal-group>
          <div className="wrap interior-story-grid">
            <div className="interior-image" data-reveal>
              <Image
                src="/assets/images/warehouse.webp"
                alt=""
                fill
                sizes="(max-width: 800px) 100vw, 44vw"
              />
            </div>
            <div className="interior-copy">
              <h2 data-reveal>{text.storyTitle}</h2>
              {text.story.map((paragraph, i) => (
                <p
                  className={i === 0 ? 'body-copy story-lead' : 'body-copy'}
                  data-reveal
                  key={paragraph}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
        <section className="interior-purpose" data-reveal-group>
          <div className="wrap purpose-grid">
            {[
              [Target, text.missionTitle, text.mission],
              [Eye, text.visionTitle, text.vision],
            ].map(([Icon, title, body], i) => {
              const PurposeIcon = Icon as LucideIcon;
              return (
                <article data-reveal key={String(title)}>
                  <span className="purpose-icon">
                    <PurposeIcon aria-hidden="true" strokeWidth={1.6} />
                  </span>
                  <span className="purpose-index">0{i + 1}</span>
                  <h2>{String(title)}</h2>
                  <p className="body-copy">{String(body)}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section className="interior-values" data-reveal-group>
          <div className="wrap">
            <h2 data-reveal>{text.valuesTitle}</h2>
            <div className="values-grid">
              {text.values.map(([title, body], i) => {
                const ValueIcon = valueIcons[i % valueIcons.length];
                return (
                  <article data-reveal key={title}>
                    <span className="value-icon">
                      <ValueIcon aria-hidden="true" strokeWidth={1.6} />
                    </span>
                    <h3>{title}</h3>
                    <p className="body-copy">{body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section className="interior-apart" data-reveal-group>
          <div className="wrap apart-grid">
            <h2 data-reveal>{text.apartTitle}</h2>
            <p className="body-copy" data-reveal>
              {text.apart}
            </p>
          </div>
        </section>
      </main>
      <ClosingCta copy={common} locale={locale} />
      <Footer copy={common} locale={locale} />
      <FooterScrollToTop label={common.scrollToTop} />
      <HomeMotion />
    </div>
  );
}
