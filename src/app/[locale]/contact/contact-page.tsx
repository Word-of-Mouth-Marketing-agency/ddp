'use client';

import { Mail, MapPin, Phone } from 'lucide-react';
import { Footer } from '@/components/home/homepage';
import { Header } from '@/components/home/controls';
import { HomeMotion } from '@/components/home/motion';
import { FooterScrollToTop } from '@/components/home/footer-controls';
import { homeCopy, contactEmail } from '@/components/home/content';

const translations = {
  en: {
    title: "Let's Move Your Business Forward",
    intro:
      'Share your shipment details and a specialist will respond with a tailored, all-inclusive quotation within 24 business hours.',
    formTitle: 'Request a Quote',
    team: 'Speak to Our Team',
    fields: [
      'Full Name',
      'Company Name',
      'Business Email',
      'Phone Number',
      'Service Required',
      'Origin',
      'Destination',
      'Cargo Description (type, weight, dimensions)',
      'Preferred Shipping Date',
      'Additional Details',
    ],
    services: [
      'DDP Door-to-Door',
      'Air Freight',
      'Sea Freight',
      'Road Transport',
      'Customs Brokerage',
      'Project & Oversize Cargo',
      'Warehousing',
      'Cargo Insurance',
      'Defense & Government Logistics',
    ],
    submit: 'Submit Request',
    address: 'Cairo, Egypt',
    optional: 'Optional',
  },
  ar: {
    title: 'لننطلق بأعمالك إلى الأمام',
    intro:
      'شاركنا تفاصيل شحنتك، وسيتواصل معك أحد المتخصصين بعرض سعر مخصص وشامل خلال 24 ساعة عمل.',
    formTitle: 'اطلب عرض سعر',
    team: 'تحدّث إلى فريقنا',
    fields: [
      'الاسم الكامل',
      'اسم الشركة',
      'البريد الإلكتروني للعمل',
      'رقم الهاتف',
      'الخدمة المطلوبة',
      'بلد/مدينة المنشأ',
      'الوجهة',
      'وصف البضاعة (النوع، الوزن، الأبعاد)',
      'تاريخ الشحن المفضّل',
      'تفاصيل إضافية',
    ],
    services: [
      'الشحن DDP من الباب إلى الباب',
      'الشحن الجوي',
      'الشحن البحري',
      'النقل البري',
      'التخليص الجمركي',
      'المشروعات والبضائع الضخمة',
      'التخزين',
      'التأمين على البضائع',
      'الخدمات اللوجستية الدفاعية والحكومية',
    ],
    submit: 'إرسال الطلب',
    address: 'القاهرة، جمهورية مصر العربية',
    optional: 'اختياري',
  },
} as const;

export default function ContactPage({ locale }: { locale: 'en' | 'ar' }) {
  const copy = homeCopy[locale];
  const text = translations[locale];
  return (
    <div className="ddp-home contact-page">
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
        <section className="contact-hero" data-reveal-group>
          <div className="contact-hero-image" aria-hidden="true" />
          <div className="wrap contact-hero-copy">
            <p className="eyebrow" data-reveal>
              {locale === 'ar' ? 'تواصل معنا' : 'Contact DDP Egypt'}
            </p>
            <h1 data-reveal>{text.title}</h1>
            <p className="contact-hero-intro" data-reveal>
              {text.intro}
            </p>
          </div>
        </section>
        <section
          className="contact-main wrap"
          id="quote-form"
          aria-labelledby="contact-form-title"
        >
          <div className="contact-form-card" data-reveal>
            <h2 id="contact-form-title">{text.formTitle}</h2>
            <form onSubmit={(event) => event.preventDefault()}>
              <div className="contact-fields">
                {text.fields.map((label, index) => (
                  <label
                    htmlFor={`contact-field-${index}`}
                    className={
                      index === 7 || index === 9
                        ? 'contact-field contact-field-wide'
                        : 'contact-field'
                    }
                    key={label}
                  >
                    <span>
                      {label}
                      {index !== 9 && <b aria-hidden="true"> *</b>}
                      {index === 9 && <small> {text.optional}</small>}
                    </span>
                    {index === 4 ? (
                      <select
                        id={`contact-field-${index}`}
                        name="service"
                        required
                        defaultValue=""
                      >
                        <option value="" disabled>
                          {locale === 'ar' ? 'اختر الخدمة' : 'Select a service'}
                        </option>
                        {text.services.map((service) => (
                          <option key={service}>{service}</option>
                        ))}
                      </select>
                    ) : index === 7 || index === 9 ? (
                      <textarea
                        id={`contact-field-${index}`}
                        name={
                          index === 7 ? 'cargoDescription' : 'additionalDetails'
                        }
                        required={index === 7}
                        rows={index === 7 ? 4 : 3}
                      />
                    ) : (
                      <input
                        id={`contact-field-${index}`}
                        name={
                          [
                            'fullName',
                            'companyName',
                            'businessEmail',
                            'phoneNumber',
                            'service',
                            'origin',
                            'destination',
                            'cargoDescription',
                            'preferredShippingDate',
                            'additionalDetails',
                          ][index]
                        }
                        required={index !== 9}
                        type={
                          index === 2 ? 'email' : index === 8 ? 'date' : 'text'
                        }
                        dir={
                          index === 2 || index === 3 || index === 8
                            ? 'ltr'
                            : undefined
                        }
                      />
                    )}
                  </label>
                ))}
              </div>
              <button
                className="button button-red contact-submit"
                type="submit"
              >
                {text.submit}
              </button>
            </form>
          </div>
          <aside className="contact-panel" data-reveal>
            <p className="eyebrow">
              {locale === 'ar' ? 'نحن هنا لمساعدتك' : 'Here to help'}
            </p>
            <h2>{text.team}</h2>
            <div className="contact-details">
              <a href={`mailto:${contactEmail}`}>
                <Mail aria-hidden="true" />
                <span dir="ltr">{contactEmail}</span>
              </a>
              <a href="tel:+201000166284" dir="ltr">
                <Phone aria-hidden="true" />
                <span>+20 100 016 6284</span>
              </a>
              <p>
                <MapPin aria-hidden="true" />
                <span>{text.address}</span>
              </p>
            </div>
          </aside>
        </section>
      </main>
      <Footer copy={copy} locale={locale} />
      <FooterScrollToTop label={copy.scrollToTop} />
      <HomeMotion />
    </div>
  );
}
