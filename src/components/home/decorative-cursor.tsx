'use client';

import { useEffect, useRef } from 'react';

const FINE_POINTER =
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const INTERACTIVE_TARGET =
  'a, button, [role="button"], input, select, textarea, summary, [data-cursor-hover]';

export function DecorativeCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER).matches) return;

    const cursor = cursorRef.current;
    const dotPosition = cursor?.querySelector<HTMLElement>(
      '.decorative-cursor-dot-position',
    );
    const ringPosition = cursor?.querySelector<HTMLElement>(
      '.decorative-cursor-ring-position',
    );
    if (!cursor || !dotPosition || !ringPosition) return;

    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let frame = 0;

    const followPointer = () => {
      frame = 0;
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;
      ringPosition.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      if (
        Math.abs(targetX - ringX) > 0.15 ||
        Math.abs(targetY - ringY) > 0.15
      ) {
        frame = window.requestAnimationFrame(followPointer);
      } else {
        ringX = targetX;
        ringY = targetY;
        ringPosition.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
    };

    const hideCursor = () => {
      cursor.removeAttribute('data-visible');
      cursor.removeAttribute('data-hovering');
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;
      dotPosition.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      if (cursor.dataset.visible !== 'true') {
        ringX = targetX;
        ringY = targetY;
        ringPosition.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        cursor.dataset.visible = 'true';
      }

      const target =
        event.target instanceof Element
          ? event.target.closest(INTERACTIVE_TARGET)
          : null;
      const hovering = target ? 'true' : 'false';
      if (cursor.dataset.hovering !== hovering) {
        cursor.dataset.hovering = hovering;
      }

      if (!frame) frame = window.requestAnimationFrame(followPointer);
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) hideCursor();
    };

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    window.addEventListener('pointerout', handlePointerOut, { passive: true });
    window.addEventListener('blur', hideCursor);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('blur', hideCursor);
    };
  }, []);

  return (
    <div className="decorative-cursor" ref={cursorRef} aria-hidden="true">
      <span className="decorative-cursor-dot-position">
        <span className="decorative-cursor-dot" />
      </span>
      <span className="decorative-cursor-ring-position">
        <span className="decorative-cursor-ring" />
      </span>
    </div>
  );
}
