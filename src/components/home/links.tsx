import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function Brand() {
  return <span className="brand-mark" aria-hidden="true" />;
}

export function QuoteLink({
  children,
  onClick,
  reveal = false,
  href = '#quote-form',
}: {
  children: ReactNode;
  onClick?: () => void;
  reveal?: boolean;
  href?: string;
}) {
  return (
    <a
      className="button button-red"
      href={href}
      data-reveal={reveal || undefined}
      onClick={onClick}
    >
      {children}
      <ArrowUpRight
        className="ui-icon ui-icon-directional"
        aria-hidden="true"
        focusable="false"
      />
    </a>
  );
}
