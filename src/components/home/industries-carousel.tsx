'use client';

import {
  ArrowUpRight,
  Car,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Factory,
  Pill,
  Sofa,
  Utensils,
  type LucideIcon,
} from 'lucide-react';
import { useSnapCarousel } from './use-snap-carousel';

type Sector = {
  readonly title: string;
  readonly text: string;
  readonly tags: readonly string[];
};

// Order matches `sectors` in content.ts.
const sectorIcons: readonly LucideIcon[] = [
  Car,
  Pill,
  Cpu,
  Sofa,
  Utensils,
  Factory,
];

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
        {sectors.map((sector, index) => {
          const Icon = sectorIcons[index % sectorIcons.length];
          return (
            <li className="industry-slide" key={sector.title}>
              {/* Oversized outline of the same icon, cropped by the card */}
              <Icon
                className="industry-slide-mark"
                strokeWidth={0.6}
                aria-hidden="true"
                focusable="false"
              />
              <Icon
                className="industry-slide-icon"
                strokeWidth={1.4}
                aria-hidden="true"
                focusable="false"
              />
              <h3>{sector.title}</h3>
              <p>{sector.text}</p>
              <ul className="industry-slide-tags">
                {sector.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
