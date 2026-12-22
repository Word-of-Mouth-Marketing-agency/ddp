import { ArrowRight } from 'lucide-react';
import type { HomeCopy } from './content';
import { QuoteLink } from './links';

/**
 * Closing call-to-action band shown at the bottom of every page
 * ("Ready to Move Your Business Forward?").
 */
export function ClosingCta({
  copy,
  locale,
}: {
  copy: HomeCopy;
  locale: 'en' | 'ar';
}) {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="wrap final-cta-content" data-reveal-group>
        <h2 id="final-cta-title" data-reveal>
          {copy.ctaTitleBefore}
          <span className="final-cta-highlight">{copy.ctaTitleHighlight}</span>
          {copy.ctaTitleAfter}
        </h2>
        <p className="final-cta-description" data-reveal>
          {copy.ctaDescription}
        </p>
        <div className="final-cta-actions">
          <QuoteLink href={`/${locale}/contact#quote-form`} reveal>
            {copy.ctaQuote}
          </QuoteLink>
          <a
            className="button final-cta-contact"
            href={`/${locale}/contact/`}
            data-reveal
          >
            {copy.ctaContact}
            <ArrowRight
              className="ui-icon ui-icon-directional"
              aria-hidden="true"
              focusable="false"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
