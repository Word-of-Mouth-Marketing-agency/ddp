'use client';

import {
  ArrowUpRight,
  GraduationCap,
  PackageCheck,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Footer } from '@/components/home/homepage';
import { PageTitle } from '@/components/home/page-title';
import { Header } from '@/components/home/controls';
import { HomeMotion } from '@/components/home/motion';
import { FooterScrollToTop } from '@/components/home/footer-controls';
import { ClosingCta } from '@/components/home/closing-cta';
import { homeCopy, contactEmail } from '@/components/home/content';

const perkIcons: readonly LucideIcon[] = [
  PackageCheck,
  Users,
  GraduationCap,
  ShieldCheck,
];

const translations = {
  en: {
    label: 'Careers at DDP Egypt',
    title: 'Build Your Career with DDP Egypt',
    lead: 'Join a team of logistics specialists who take full ownership of every shipment, and grow with a company built on reliability, transparency and integrity.',
    perksTitle: 'Why People Choose to Work Here',
    perks: [
      [
        'Real ownership',
        'You follow your work from pickup to final delivery and have the authority to solve problems before they reach the customer.',
      ],
      [
        'Experienced colleagues',
        'Learn from seasoned professionals across air, sea and road freight, customs brokerage and warehousing.',
      ],
      [
        'Room to grow',
        'As our network and service lines expand, so do the responsibilities and opportunities for our people.',
      ],
      [
        'Integrity first',
        'We act ethically and professionally, even when no one is watching, and we expect the same of every team member.',
      ],
    ],
    formTitle: 'Send Us Your Application',
    formIntro:
      'We do not list open roles here yet. Tell us about yourself and the area you want to work in, and we will contact you when a suitable position opens.',
    areasTitle: 'Areas we hire for',
    areas: [
      'Freight Forwarding & Operations',
      'Customs Brokerage',
      'Sales & Business Development',
      'Warehousing & Distribution',
      'Finance & Accounts',
      'Customer Service',
    ],
    fields: {
      name: 'Full Name',
      email: 'Email',
      phone: 'Phone Number',
      area: 'Area of Interest',
      select: 'Select an area',
      city: 'City',
      link: 'Link to your CV or LinkedIn profile',
      message: 'Tell us about yourself',
      optional: 'Optional',
    },
    submit: 'Send Application',
    note: 'Your email app will open with your details filled in. Please attach your CV before sending.',
    done: 'Your email draft is ready. Send it from your email app to complete your application.',
    subject: 'Career application',
    body: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      area: 'Area of interest',
      city: 'City',
      link: 'CV / LinkedIn',
      message: 'About me',
    },
  },
  ar: {
    label: 'الوظائف في DDP Egypt',
    title: 'ابنِ مسيرتك المهنية مع DDP Egypt',
    lead: 'انضم إلى فريق من المتخصصين في الخدمات اللوجستية يتحمّلون المسؤولية الكاملة عن كل شحنة، وانمُ مع شركة قائمة على الموثوقية والشفافية والنزاهة.',
    perksTitle: 'لماذا يختار الناس العمل معنا',
    perks: [
      [
        'مسؤولية حقيقية',
        'تتابع عملك من الاستلام حتى التسليم النهائي، وتملك الصلاحية لحلّ المشكلات قبل أن تصل إلى العميل.',
      ],
      [
        'زملاء ذوو خبرة',
        'تعلّم من محترفين ذوي باع طويل في الشحن الجوي والبحري والبري والتخليص الجمركي والتخزين.',
      ],
      [
        'مساحة للنمو',
        'مع توسّع شبكتنا وخدماتنا، تتسع المسؤوليات والفرص المتاحة لفريقنا.',
      ],
      [
        'النزاهة أولًا',
        'نلتزم بالأخلاق والمهنية حتى عندما لا يراقبنا أحد، ونتوقع الشيء نفسه من كل عضو في الفريق.',
      ],
    ],
    formTitle: 'أرسل لنا طلبك',
    formIntro:
      'لا نعرض وظائف شاغرة هنا حاليًا. عرّفنا بنفسك والمجال الذي ترغب في العمل به، وسنتواصل معك عند توفّر وظيفة مناسبة.',
    areasTitle: 'المجالات التي نوظّف فيها',
    areas: [
      'الشحن والعمليات',
      'التخليص الجمركي',
      'المبيعات وتطوير الأعمال',
      'التخزين والتوزيع',
      'المالية والحسابات',
      'خدمة العملاء',
    ],
    fields: {
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      area: 'مجال الاهتمام',
      select: 'اختر المجال',
      city: 'المدينة',
      link: 'رابط سيرتك الذاتية أو حسابك على لينكدإن',
      message: 'عرّفنا بنفسك',
      optional: 'اختياري',
    },
    submit: 'إرسال الطلب',
    note: 'سيفتح تطبيق البريد لديك مع بياناتك. يُرجى إرفاق سيرتك الذاتية قبل الإرسال.',
    done: 'مسودة البريد جاهزة. أرسلها من تطبيق البريد لإتمام طلبك.',
    subject: 'طلب توظيف',
    body: {
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      area: 'مجال الاهتمام',
      city: 'المدينة',
      link: 'السيرة الذاتية / لينكدإن',
      message: 'نبذة عني',
    },
  },
} as const;

export default function CareersPage({ locale }: { locale: 'en' | 'ar' }) {
  const copy = homeCopy[locale];
  const text = translations[locale];
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const lines = [
      `${text.body.name}: ${get('name')}`,
      `${text.body.email}: ${get('email')}`,
      `${text.body.phone}: ${get('phone')}`,
      `${text.body.area}: ${get('area')}`,
      `${text.body.city}: ${get('city')}`,
      `${text.body.link}: ${get('link')}`,
      '',
      `${text.body.message}:`,
      get('message'),
    ];
    const subject = encodeURIComponent(`${text.subject}: ${get('area')}`);
    const body = encodeURIComponent(lines.join('\n'));
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="ddp-home careers-page">
      <a className="skip-link" href="#main-content">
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
      <main id="main-content" tabIndex={-1}>
        <PageTitle
          locale={locale}
          id="careers-title"
          eyebrow={text.label}
          title={text.title}
          lead={text.lead}
          crumbs={[{ label: copy.careers }]}
        />
        <section className="careers-perks wrap" aria-labelledby="perks-title">
          <h2 id="perks-title" data-reveal>
            {text.perksTitle}
          </h2>
          <div className="careers-perk-grid" data-reveal-group>
            {text.perks.map(([title, body], index) => {
              const Icon = perkIcons[index % perkIcons.length];
              return (
                <article className="careers-perk" data-reveal key={title}>
                  <span className="careers-perk-icon">
                    <Icon aria-hidden="true" strokeWidth={1.6} />
                  </span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section
          className="careers-apply wrap"
          id="apply"
          aria-labelledby="apply-title"
        >
          <div className="careers-apply-intro" data-reveal>
            <h2 id="apply-title">{text.formTitle}</h2>
            <p>{text.formIntro}</p>
            <h3>{text.areasTitle}</h3>
            <ul>
              {text.areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
          <div className="contact-form-card careers-form" data-reveal>
            <form onSubmit={onSubmit}>
              <div className="contact-fields">
                <label className="contact-field" htmlFor="career-name">
                  <span>
                    {text.fields.name}
                    <b aria-hidden="true"> *</b>
                  </span>
                  <input
                    id="career-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                  />
                </label>
                <label className="contact-field" htmlFor="career-email">
                  <span>
                    {text.fields.email}
                    <b aria-hidden="true"> *</b>
                  </span>
                  <input
                    id="career-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    dir="ltr"
                    required
                  />
                </label>
                <label className="contact-field" htmlFor="career-phone">
                  <span>
                    {text.fields.phone}
                    <b aria-hidden="true"> *</b>
                  </span>
                  <input
                    id="career-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    dir="ltr"
                    required
                  />
                </label>
                <label className="contact-field" htmlFor="career-city">
                  <span>
                    {text.fields.city}
                    <b aria-hidden="true"> *</b>
                  </span>
                  <input
                    id="career-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    required
                  />
                </label>
                <label
                  className="contact-field contact-field-wide"
                  htmlFor="career-area"
                >
                  <span>
                    {text.fields.area}
                    <b aria-hidden="true"> *</b>
                  </span>
                  <select
                    id="career-area"
                    name="area"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      {text.fields.select}
                    </option>
                    {text.areas.map((area) => (
                      <option key={area}>{area}</option>
                    ))}
                  </select>
                </label>
                <label
                  className="contact-field contact-field-wide"
                  htmlFor="career-link"
                >
                  <span>
                    {text.fields.link}
                    <small> {text.fields.optional}</small>
                  </span>
                  <input
                    id="career-link"
                    name="link"
                    type="url"
                    dir="ltr"
                    placeholder="https://"
                  />
                </label>
                <label
                  className="contact-field contact-field-wide"
                  htmlFor="career-message"
                >
                  <span>
                    {text.fields.message}
                    <small> {text.fields.optional}</small>
                  </span>
                  <textarea id="career-message" name="message" rows={4} />
                </label>
              </div>
              <button
                className="button button-red contact-submit"
                type="submit"
              >
                {text.submit}
                <ArrowUpRight
                  className="ui-icon ui-icon-directional"
                  aria-hidden="true"
                  focusable="false"
                  size={18}
                />
              </button>
              <p
                className="careers-form-note"
                role="status"
                aria-live="polite"
              >
                {sent ? text.done : text.note}
              </p>
            </form>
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
