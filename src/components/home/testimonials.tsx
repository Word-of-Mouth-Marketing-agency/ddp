'use client';

import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import type { HomeCopy } from './content';
import { useSnapCarousel } from './use-snap-carousel';

export function Testimonials({ copy }: { copy: HomeCopy }) {
  const { trackRef, atStart, atEnd, scrollBySlide } = useSnapCarousel(5000);

  return (
    <section
      className="section testimonials"
      aria-label={copy.testimonialsTitle}
    >
      <div className="wrap" data-carousel-scope>
        <div className="testimonials-top">
          <div className="testimonials-heading" data-reveal-group>
            <p className="eyebrow" data-reveal>
              {copy.testimonialsTag}
            </p>
            <h2 data-reveal>{copy.testimonialsTitle}</h2>
          </div>
        </div>
        <div className="carousel-frame">
          <button
            type="button"
            className="carousel-arrow carousel-arrow-prev"
            aria-label={copy.testimonialsPrev}
            disabled={atStart}
            onClick={() => scrollBySlide(-1)}
          >
            <ChevronLeft aria-hidden="true" focusable="false" />
          </button>
          <ul
            ref={trackRef}
            className="testimonial-track"
            aria-label={copy.testimonialsTitle}
            tabIndex={0}
            data-at-end={atEnd}
            data-reveal
          >
            {copy.testimonials.map((item) => (
              <li className="testimonial-slide" key={item.name}>
                <figure className="testimonial-card">
                  <Quote
                    className="testimonial-mark"
                    aria-hidden="true"
                    focusable="false"
                    strokeWidth={1.4}
                  />
                  <blockquote>
                    <p>{item.quote}</p>
                  </blockquote>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>
                      {item.role}
                      {item.company ? `, ${item.company}` : ''}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="carousel-arrow carousel-arrow-next"
            aria-label={copy.testimonialsNext}
            disabled={atEnd}
            onClick={() => scrollBySlide(1)}
          >
            <ChevronRight aria-hidden="true" focusable="false" />
          </button>
        </div>
      </div>
    </section>
  );
}
