'use client';

import Image from 'next/image';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useEffect, useState } from 'react';

type Locale = 'en' | 'ar';

const slides = [
  {
    src: 'about-carousel-port-sunset.png',
    en: 'Container port at sunset',
    ar: 'ميناء حاويات وقت الغروب',
  },
  {
    src: 'about-carousel-airport-sunset.png',
    en: 'Airport cargo operations at sunset',
    ar: 'عمليات الشحن في المطار وقت الغروب',
  },
  {
    src: 'about-carousel-road-sunset.png',
    en: 'Road freight truck at sunset',
    ar: 'شاحنة نقل بري وقت الغروب',
  },
] as const;

export function AboutCarousel({ locale }: { locale: Locale }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const isArabic = locale === 'ar';
  const move = (amount: number) =>
    setActiveSlide(
      (current) => (current + amount + slides.length) % slides.length,
    );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      className={`about-carousel${isArabic ? ' is-rtl' : ''}`}
      role="group"
      aria-roledescription={isArabic ? 'عارض صور' : 'carousel'}
      aria-label={isArabic ? 'صور الخدمات اللوجستية' : 'Logistics gallery'}
      dir="ltr"
    >
      <div className="about-carousel-visual" key={activeSlide}>
        <Image
          src={`/assets/images/${slides[activeSlide].src}`}
          alt={slides[activeSlide][locale]}
          fill
          sizes="(max-width: 899px) 100vw, 50vw"
          priority={activeSlide === 0}
        />
      </div>
      <div className={`about-carousel-controls${isArabic ? ' is-rtl' : ''}`}>
        <button
          className="about-carousel-arrow"
          type="button"
          onClick={() => move(-1)}
          aria-label={isArabic ? 'الشريحة السابقة' : 'Previous slide'}
        >
          <ChevronUp aria-hidden="true" size={20} strokeWidth={1.8} />
        </button>
        <div
          className="about-carousel-dots"
          aria-label={isArabic ? 'اختر شريحة' : 'Choose a slide'}
        >
          {slides.map((_, index) => (
            <button
              className="about-carousel-dot"
              type="button"
              key={index}
              onClick={() => setActiveSlide(index)}
              aria-label={
                isArabic ? `الشريحة ${index + 1}` : `Slide ${index + 1}`
              }
              aria-current={activeSlide === index ? 'true' : undefined}
            >
              <span />
            </button>
          ))}
        </div>
        <button
          className="about-carousel-arrow"
          type="button"
          onClick={() => move(1)}
          aria-label={isArabic ? 'الشريحة التالية' : 'Next slide'}
        >
          <ChevronDown aria-hidden="true" size={20} strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
