import type { HomeCopy } from './content';
import { Newsletter } from './newsletter';

/**
 * Prefooter band shown at the bottom of every page. It is the same newsletter
 * sign-up used on the homepage so all pages end identically.
 */
export function ClosingCta({ copy }: { copy: HomeCopy; locale?: 'en' | 'ar' }) {
  return <Newsletter copy={copy} />;
}
