'use client';

import {
  ClipboardCheck,
  MessageSquareText,
  PackageCheck,
  Route,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef } from 'react';

type Step = { readonly title: string; readonly text: string };

type ProcessTimelineProps = {
  eyebrow: string;
  title: string;
  stepLabel: string;
  steps: readonly Step[];
};

const icons: readonly LucideIcon[] = [
  MessageSquareText,
  ClipboardCheck,
  Route,
  PackageCheck,
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const pad = (value: number) => String(value).padStart(2, '0');

export function ProcessTimeline({
  eyebrow,
  title,
  stepLabel,
  steps,
}: ProcessTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const items = Array.from(list.children) as HTMLElement[];
    const nodes = items.map((item) =>
      item.querySelector<HTMLElement>('.process-node'),
    );
    const count = items.length;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const verticalLayout = window.matchMedia('(max-width: 900px)');

    let lastReached = -1;

    const render = (segments: number[], reached: boolean[]) => {
      let reachedCount = 0;
      items.forEach((item, index) => {
        const segment = segments[index] ?? 0;
        item.style.setProperty('--seg', segment.toFixed(4));
        item.dataset.flowing =
          segment > 0.001 && segment < 0.999 ? 'true' : 'false';
        const isReached = reached[index];
        if (isReached) reachedCount = index + 1;
        const nextReached = reached[index + 1] ?? false;
        item.dataset.state = !isReached
          ? 'idle'
          : nextReached || index === count - 1
            ? 'done'
            : 'active';
      });
      list.dataset.complete = reached[count - 1] ? 'true' : 'false';
      if (reachedCount !== lastReached && counterRef.current) {
        counterRef.current.textContent = pad(Math.max(1, reachedCount));
        lastReached = reachedCount;
      }
    };

    const measure = () => {
      if (reducedMotion.matches) {
        render(
          items.map(() => 1),
          items.map(() => true),
        );
        return;
      }

      const viewport = window.innerHeight;

      if (verticalLayout.matches) {
        // The fill tip follows a reading line 62% down the viewport.
        const anchor = viewport * 0.62;
        const centers = nodes.map((node) => {
          const rect = node?.getBoundingClientRect();
          return rect ? rect.top + rect.height / 2 : 0;
        });
        render(
          centers.map((center, index) => {
            const next = centers[index + 1];
            if (next === undefined) return 0;
            return clamp((anchor - center) / (next - center));
          }),
          centers.map((center) => anchor >= center),
        );
        return;
      }

      // Horizontal: fill across the steps while the list travels from 85% to
      // 35% of the viewport height.
      const top = list.getBoundingClientRect().top;
      const progress = clamp((viewport * 0.85 - top) / (viewport * 0.5));
      const travelled = progress * (count - 1);
      render(
        items.map((_, index) =>
          index === count - 1 ? 0 : clamp(travelled - index),
        ),
        items.map((_, index) =>
          index === 0 ? progress > 0.02 : travelled >= index - 0.001,
        ),
      );
    };

    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };

    list.dataset.enhanced = 'true';
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reducedMotion.addEventListener('change', schedule);
    verticalLayout.addEventListener('change', schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reducedMotion.removeEventListener('change', schedule);
      verticalLayout.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <section
      className="section homepage-process"
      aria-labelledby="homepage-process-title"
    >
      <div className="wrap">
        <div className="process-header" data-reveal-group>
          <div>
            <p className="eyebrow" data-reveal>
              {eyebrow}
            </p>
            <h2 id="homepage-process-title" data-reveal>
              {title}
            </h2>
          </div>
          <p className="process-counter" aria-hidden="true" data-reveal>
            <span ref={counterRef} className="process-counter-current">
              01
            </span>
            <span className="process-counter-total">/{pad(steps.length)}</span>
          </p>
        </div>

        <ol ref={listRef} className="process-track">
          {steps.map((step, index) => {
            const Icon = icons[index % icons.length];
            const isLast = index === steps.length - 1;
            return (
              <li
                className="process-step"
                key={step.title}
                data-state="idle"
                data-flowing="false"
              >
                <div className="process-node-wrap">
                  <span className="process-node" aria-hidden="true">
                    <Icon strokeWidth={1.6} />
                  </span>
                  {!isLast && (
                    <span className="process-segment" aria-hidden="true">
                      <span className="process-segment-fill" />
                      <span className="process-segment-tip" />
                    </span>
                  )}
                </div>
                <div className="process-card">
                  <span className="process-ghost" aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <span className="process-index">
                    {stepLabel} {pad(index + 1)}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <noscript>
          <style>{`.process-step{--seg:1}.process-step .process-card{opacity:1;transform:none}`}</style>
        </noscript>
      </div>
    </section>
  );
}
