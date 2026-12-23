'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useSnapCarousel } from './use-snap-carousel';

/** Auto-scrolling, snap-aligned carousel shell for the service cards. */
export function ServicesCarousel({
  label,
  prevLabel,
  nextLabel,
  children,
}: {
  label: string;
  prevLabel: string;
  nextLabel: string;
  children: ReactNode;
}) {
  const { trackRef, atStart, atEnd, scrollBySlide } = useSnapCarousel(5000);

  return (
    <div
      className="service-carousel carousel-frame"
      data-carousel-scope
      data-reveal
    >
      <button
        type="button"
        className="carousel-arrow carousel-arrow-prev"
        aria-label={prevLabel}
        disabled={atStart}
        onClick={() => scrollBySlide(-1)}
      >
        <ChevronLeft aria-hidden="true" focusable="false" />
      </button>
      <ul
        ref={trackRef}
        className="service-track"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </ul>
      <button
        type="button"
        className="carousel-arrow carousel-arrow-next"
        aria-label={nextLabel}
        disabled={atEnd}
        onClick={() => scrollBySlide(1)}
      >
        <ChevronRight aria-hidden="true" focusable="false" />
      </button>
    </div>
  );
}
