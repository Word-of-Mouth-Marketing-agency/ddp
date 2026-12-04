'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollPageToTop } from './motion';

export function FooterScrollToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let isVisible = false;
    const updateVisibility = () => {
      const shouldShow = window.scrollY > 600;
      if (isVisible === shouldShow) return;
      isVisible = shouldShow;
      setVisible(shouldShow);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <button
      className="scroll-top-button"
      type="button"
      aria-label={label}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      data-visible={visible}
      onClick={scrollPageToTop}
    >
      <ArrowUp className="ui-icon" aria-hidden="true" focusable="false" />
    </button>
  );
}
