'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-snap carousel behaviour shared by the homepage carousels.
 * Attach `trackRef` to the scrolling list; its children are the slides.
 */
export function useSnapCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Watch the first and last slides so the buttons disable at each end.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children);
    const first = slides[0];
    const last = slides[slides.length - 1];
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const fullyVisible = entry.intersectionRatio > 0.96;
          if (entry.target === first) setAtStart(fullyVisible);
          if (entry.target === last) setAtEnd(fullyVisible);
        });
      },
      { root: track, threshold: [0, 0.96, 1] },
    );
    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  // Step one slide and land exactly on its leading edge, so the target always
  // matches a scroll-snap point (and rapid clicks don't drift).
  const scrollBySlide = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    if (slides.length === 0) return;

    const rtl = getComputedStyle(track).direction === 'rtl';
    const trackRect = track.getBoundingClientRect();
    // Distance from the track's inline-start edge to each slide's start edge.
    const offsets = slides.map((slide) => {
      const rect = slide.getBoundingClientRect();
      return rtl ? trackRect.right - rect.right : rect.left - trackRect.left;
    });
    const current = offsets.reduce(
      (best, offset, index) =>
        Math.abs(offset) < Math.abs(offsets[best]) ? index : best,
      0,
    );
    const target = Math.min(
      slides.length - 1,
      Math.max(0, current + direction),
    );
    // scrollLeft runs negative in RTL, so convert the logical distance.
    const delta = offsets[target] * (rtl ? -1 : 1);
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    track.scrollTo({
      left: track.scrollLeft + delta,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return { trackRef, atStart, atEnd, scrollBySlide };
}
