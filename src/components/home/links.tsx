import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contactEmail } from './content';

export function Brand() {
  return <span className="brand-mark" aria-hidden="true" />;
}

export function QuoteLink({
  children,
  onClick,
  reveal = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  reveal?: boolean;
}) {
  return (
    <a
      className="button button-red"
      href={`mailto:${contactEmail}`}
      data-open-quote
      data-reveal={reveal || undefined}
      aria-haspopup="dialog"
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
