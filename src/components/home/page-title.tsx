import Link from 'next/link';
import type { ReactNode } from 'react';
import { homeCopy } from './content';

export type Crumb = { label: string; href?: string };

/**
 * Shared title band for every interior page: plain light surface, breadcrumb,
 * eyebrow, H1 and lead. `actions` sits under the lead, `aside` on the right.
 */
export function PageTitle({
  locale,
  id,
  eyebrow,
  title,
  lead,
  crumbs,
  actions,
  aside,
}: {
  locale: 'en' | 'ar';
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  const home = homeCopy[locale].nav[0];
  return (
    <section
      className={`page-title${aside ? ' has-aside' : ''}`}
      aria-labelledby={id}
    >
      <div className="wrap page-title-inner" data-reveal-group>
        <div className="page-title-copy">
          <nav className="page-title-crumbs" aria-label="Breadcrumb" data-reveal>
            <Link href={`/${locale}/`}>{home}</Link>
            {crumbs.map((crumb) => (
              <span key={crumb.label}>
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
          {eyebrow && (
            <p className="page-title-eyebrow" data-reveal>
              {eyebrow}
            </p>
          )}
          <h1 id={id} data-reveal>
            {title}
          </h1>
          {lead && (
            <p className="page-title-lead" data-reveal>
              {lead}
            </p>
          )}
          {actions && (
            <div className="page-title-actions" data-reveal>
              {actions}
            </div>
          )}
        </div>
        {aside && (
          <div className="page-title-aside" data-reveal>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
