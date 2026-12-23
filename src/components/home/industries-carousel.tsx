'use client';

import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { IndustryCard, type Sector } from './industry-card';
import { useSnapCarousel } from './use-snap-carousel';

export function IndustriesCarousel({
  sectors,
  label,
  ctaLabel,
  ctaHref,
  prevLabel,
  nextLabel,
}: {
  sectors: readonly Sector[];
  label: string;
  ctaLabel: string;
  ctaHref: string;
  prevLabel: string;
  nextLabel: string;
}) {
  const { trackRef, atStart, atEnd, scrollBySlide } = useSnapCarousel();

  return (
    <div className="industry-carousel" data-reveal>
      <div className="industry-carousel-bar">
        <p className="industry-carousel-label">{label}</p>
        <div className="industry-carousel-actions">
          <a className="industry-carousel-link" href={ctaHref}>
            <span>{ctaLabel}</span>
            <ArrowUpRight aria-hidden="true" focusable="false" />
          </a>
          <button
            type="button"
            className="industry-carousel-button"
            aria-label={prevLabel}
            disabled={atStart}
            onClick={() => scrollBySlide(-1)}
          >
            <ChevronLeft aria-hidden="true" focusable="false" />
          </button>
          <button
            type="button"
            className="industry-carousel-button"
            aria-label={nextLabel}
            disabled={atEnd}
            onClick={() => scrollBySlide(1)}
          >
            <ChevronRight aria-hidden="true" focusable="false" />
          </button>
        </div>
      </div>
      <ul
        ref={trackRef}
        className="industry-track"
        aria-label={label}
        tabIndex={0}
        data-at-start={atStart}
        data-at-end={atEnd}
      >
        {sectors.map((sector, index) => (
          <IndustryCard
            key={sector.title}
            sector={sector}
            index={index}
            compact
          />
        ))}
      </ul>
    </div>
  );
}
