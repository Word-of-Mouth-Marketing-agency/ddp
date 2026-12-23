'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Scroll-snap carousel behaviour shared by the homepage carousels.
 * Attach `trackRef` to the scrolling list; its children are the slides.
 *
 * Pass `autoplayMs` to advance one slide on an interval. Autoplay loops back
 * to the first slide, and holds while the pointer or focus is inside the
 * element marked `data-carousel-scope`, while the carousel is off screen or the
 * tab is hidden, and always under `prefers-reduced-motion`. `togglePlay` lets
 * the user stop it for good.
 */
export function useSnapCarousel(autoplayMs?: number) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const atEndRef = useRef(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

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
          if (entry.target === last) {
            atEndRef.current = fullyVisible;
            setAtEnd(fullyVisible);
          }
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
  const scrollBySlide = useCallback((direction: 1 | -1) => {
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
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    track.scrollTo({
      left: track.scrollLeft + delta,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, []);

  // Autoplay.
  useEffect(() => {
    const track = trackRef.current;
    if (!autoplayMs || reduceMotion || !track) return;
    const scope = track.closest<HTMLElement>('[data-carousel-scope]') ?? track;
    let hovering = false;
    let focused = false;
    let visible = true;

    const enter = () => (hovering = true);
    const leave = () => (hovering = false);
    const focusIn = () => (focused = true);
    const focusOut = () => (focused = false);
    scope.addEventListener('pointerenter', enter);
    scope.addEventListener('pointerleave', leave);
    scope.addEventListener('focusin', focusIn);
    scope.addEventListener('focusout', focusOut);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.35 },
    );
    observer.observe(scope);

    const id = window.setInterval(() => {
      if (hovering || focused || !visible || document.hidden) return;
      if (atEndRef.current) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollBySlide(1);
      }
    }, autoplayMs);

    return () => {
      window.clearInterval(id);
      observer.disconnect();
      scope.removeEventListener('pointerenter', enter);
      scope.removeEventListener('pointerleave', leave);
      scope.removeEventListener('focusin', focusIn);
      scope.removeEventListener('focusout', focusOut);
    };
  }, [autoplayMs, reduceMotion, scrollBySlide]);

  return {
    trackRef,
    atStart,
    atEnd,
    scrollBySlide,
  };
}
