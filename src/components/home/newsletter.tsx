'use client';

import { ArrowUpRight } from 'lucide-react';
import { useId, type FormEvent } from 'react';
import { contactEmail, type HomeCopy } from './content';

/**
 * Newsletter sign-up. The site is a static export with no backend, so
 * submitting opens an email draft to the team (same approach as the quote
 * dialog). Swap `onSubmit` for a real provider endpoint when one exists.
 */
export function Newsletter({ copy }: { copy: HomeCopy }) {
  const inputId = useId();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email') ?? '');
    const subject = encodeURIComponent(copy.newsletterSubject);
    const body = encodeURIComponent(
      copy.newsletterBody.replace('{email}', email),
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      className="final-cta newsletter-cta"
      aria-labelledby="newsletter-title"
    >
      <div className="wrap final-cta-content" data-reveal-group>
        <h2 id="newsletter-title" data-reveal>
          {copy.newsletterTitle}
        </h2>
        <p className="final-cta-description" data-reveal>
          {copy.newsletterText}
        </p>
        <form className="newsletter-form" onSubmit={onSubmit} data-reveal>
          <label className="visually-hidden" htmlFor={inputId}>
            {copy.newsletterLabel}
          </label>
          <input
            id={inputId}
            name="email"
            type="email"
            autoComplete="email"
            required
            dir="ltr"
            placeholder={copy.newsletterLabel}
          />
          <button type="submit" className="button button-red">
            {copy.newsletterButton}
            <ArrowUpRight
              className="ui-icon ui-icon-directional"
              aria-hidden="true"
              focusable="false"
              size={18}
              strokeWidth={1.8}
            />
          </button>
        </form>
      </div>
    </section>
  );
}
