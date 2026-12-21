'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';

type PinState = 'pending' | 'dropping' | 'static';

/**
 * Pin tips as percentages of the 1672×941 map artwork, measured from the
 * original pinned render. Ordered west → east so the stagger sweeps across
 * the map.
 */
const pins: ReadonlyArray<readonly [x: number, y: number]> = [
  [13.52, 29.86], // Western Canada
  [19.98, 52.28], // Mexico
  [21.89, 41.45], // United States
  [27.75, 61.21], // Colombia
  [28.47, 81.83], // Argentina
  [32.78, 68.76], // Brazil
  [45.99, 51.33], // North-West Africa
  [46.41, 32.84], // United Kingdom
  [50.6, 38.79], // Central Europe
  [52.27, 25.82], // Scandinavia
  [53.05, 73.01], // Southern Africa
  [60.23, 48.78], // Arabian Gulf
  [67.11, 33.79], // Russia
  [74.16, 58.13], // South-East Asia
  [77.51, 41.13], // China
  [81.7, 76.3], // Australia
  [91.51, 84.91], // New Zealand
];

const PIN_STAGGER_MS = 150;

function PinGlyph({ gradientId }: { gradientId: string }) {
  return (
    <svg
      className="network-pin-body"
      viewBox="0 0 34 46"
      focusable="false"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#e3303a" />
          <stop offset="0.55" stopColor="#cf1c27" />
          <stop offset="1" stopColor="#a8121c" />
        </linearGradient>
      </defs>
      <path
        d="M17 45.5C13 39 1.5 29.2 1.5 16.5a15.5 15.5 0 0 1 31 0C32.5 29.2 21 39 17 45.5Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M17 45.5C21 39 32.5 29.2 32.5 16.5c0-3.4-1.1-6.6-3-9.1 0.6 1.7 0.9 3.5 0.9 5.4 0 12.7-10.4 23.4-13.4 32.7Z"
        fill="#000"
        opacity="0.12"
      />
      <circle cx="17" cy="16.2" r="6" fill="#eceef1" />
      <circle
        cx="17"
        cy="16.2"
        r="6"
        fill="none"
        stroke="#7d0d14"
        strokeOpacity="0.25"
        strokeWidth="0.8"
      />
    </svg>
  );
}

export function NetworkMap({ label }: { label: string }) {
  const figureRef = useRef<HTMLElement>(null);
  const [state, setState] = useState<PinState>('pending');
  const idBase = useId().replace(/:/g, '');

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setState('static');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState('dropping');
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={figureRef}
      className="network-figure network-map"
      data-pins={state}
    >
      <Image
        src="/assets/images/global-network-map-base.webp"
        alt={label}
        fill
        sizes="(max-width: 767px) 100vw, 48vw"
        unoptimized
      />
      <div className="network-pins" aria-hidden="true">
        {pins.map(([x, y], index) => (
          <span
            key={`${x}-${y}`}
            className="network-pin"
            style={
              {
                '--pin-x': `${x}%`,
                '--pin-y': `${y}%`,
                '--pin-delay': `${index * PIN_STAGGER_MS}ms`,
              } as CSSProperties
            }
          >
            <span className="network-pin-shadow" />
            <PinGlyph gradientId={`${idBase}-pin-${index}`} />
          </span>
        ))}
      </div>
      <noscript>
        <style>{`.network-map[data-pins] .network-pin > *{opacity:1;animation:none}`}</style>
      </noscript>
    </figure>
  );
}
