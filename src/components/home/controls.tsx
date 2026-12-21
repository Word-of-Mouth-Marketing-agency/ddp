'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { contactEmail, headerNavigation, type HomeCopy } from './content';
import { Brand, QuoteLink } from './links';

export type HeaderCopy = Pick<
  HomeCopy,
  'nav' | 'close' | 'menu' | 'footerExplore' | 'quote'
>;
export type QuoteCopy = Pick<
  HomeCopy,
  | 'quote'
  | 'quoteTitle'
  | 'quoteIntro'
  | 'fields'
  | 'close'
  | 'draft'
  | 'emailFallback'
  | 'footerServices'
>;
export function Header({
  copy,
  locale,
}: {
  copy: HeaderCopy;
  locale: 'en' | 'ar';
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLDivElement>(null);
  const languageRoot = useRef<HTMLDivElement>(null);
  const languageButton = useRef<HTMLButtonElement>(null);
  const languageMenu = useRef<HTMLDivElement>(null);
  const restoreFocusOnClose = useRef(true);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    if (!languageOpen) return;
    const dismissOutside = (event: globalThis.PointerEvent) => {
      if (!languageRoot.current?.contains(event.target as Node)) {
        setLanguageOpen(false);
      }
    };
    const dismissWithEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLanguageOpen(false);
        languageButton.current?.focus();
      }
    };
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('keydown', dismissWithEscape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('keydown', dismissWithEscape);
    };
  }, [languageOpen]);

  useEffect(() => {
    if (!open) return;

    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const inertSiblings = Array.from(
      document.querySelectorAll<HTMLElement>('.ddp-home > :not(.site-header)'),
    ).map((element) => [element, element.inert] as const);

    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `calc(${getComputedStyle(body).paddingRight} + ${scrollbarWidth}px)`;
    }
    inertSiblings.forEach(([element]) => {
      element.inert = true;
    });

    const focusFrame = window.requestAnimationFrame(() => {
      closeButton.current?.focus();
    });
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      restoreFocusOnClose.current = true;
      setOpen(false);
    };
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      restoreFocusOnClose.current = false;
      setOpen(false);
    };
    const desktopBreakpoint = window.matchMedia('(min-width: 1101px)');

    document.addEventListener('keydown', closeOnEscape);
    desktopBreakpoint.addEventListener('change', closeOnDesktop);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', closeOnEscape);
      desktopBreakpoint.removeEventListener('change', closeOnDesktop);
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      inertSiblings.forEach(([element, wasInert]) => {
        element.inert = wasInert;
      });
      if (restoreFocusOnClose.current) {
        window.requestAnimationFrame(() => toggle.current?.focus());
      }
    };
  }, [open]);

  const closeMobileMenu = (restoreFocus = true) => {
    restoreFocusOnClose.current = restoreFocus;
    setOpen(false);
  };

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="wrap header-inner" inert={open} aria-hidden={open}>
        <a className="brand" href={`/${locale}`} aria-label="DDP Egypt">
          <Brand />
        </a>
        <nav
          id="site-navigation"
          className="site-nav"
          aria-label={copy.footerExplore}
        >
          {headerNavigation.map((index) =>
            index === 0 ? (
              <Link key={index} href={`/${locale}/`}>
                {copy.nav[index]}
              </Link>
            ) : index === 2 ? (
              <Link key={index} href={`/${locale}/services`}>
                {copy.nav[index]}
              </Link>
            ) : index === 3 ? (
              <Link key={index} href={`/${locale}/industries`}>
                {copy.nav[index]}
              </Link>
            ) : index === 5 ? (
              <Link key={index} href={`/${locale}/insights`}>
                {copy.nav[index]}
              </Link>
            ) : index === 4 ? (
              <Link key={index} href={`/${locale}/contact`}>
                {copy.nav[index]}
              </Link>
            ) : index === 1 ? (
              <Link key={index} href={`/${locale}/about`}>
                {copy.nav[index]}
              </Link>
            ) : (
              <button key={index} type="button">
                {copy.nav[index]}
              </button>
            ),
          )}
        </nav>
        <div className="header-actions">
          <button
            ref={toggle}
            type="button"
            className="menu-toggle"
            aria-label={open ? copy.close : copy.menu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => {
              setLanguageOpen(false);
              restoreFocusOnClose.current = true;
              setOpen(!open);
            }}
          >
            <Menu className="ui-icon" aria-hidden="true" focusable="false" />
          </button>
          <div
            className="language-switcher"
            ref={languageRoot}
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null,
                )
              ) {
                setLanguageOpen(false);
              }
            }}
          >
            <button
              ref={languageButton}
              type="button"
              className="language-trigger"
              aria-haspopup="menu"
              aria-expanded={languageOpen}
              aria-controls="language-menu"
              aria-label={
                locale === 'ar' ? 'اللغة: العربية' : 'Language: English'
              }
              onClick={() => setLanguageOpen(!languageOpen)}
              onKeyDown={(event) => {
                if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')
                  return;
                event.preventDefault();
                const targetIndex = event.key === 'ArrowDown' ? 0 : 1;
                setLanguageOpen(true);
                requestAnimationFrame(() => {
                  languageMenu.current
                    ?.querySelectorAll<HTMLElement>('[role="menuitem"]')
                    .item(targetIndex)
                    ?.focus();
                });
              }}
            >
              <span>{locale.toUpperCase()}</span>
              <ChevronDown
                className="ui-icon language-chevron"
                aria-hidden="true"
                focusable="false"
              />
            </button>
            <div
              id="language-menu"
              ref={languageMenu}
              className="language-menu"
              data-open={languageOpen}
              aria-hidden={!languageOpen}
              role="menu"
              aria-label={locale === 'ar' ? 'اختر اللغة' : 'Choose language'}
              onKeyDown={(event) => {
                const items = Array.from(
                  languageMenu.current?.querySelectorAll<HTMLElement>(
                    '[role="menuitem"]',
                  ) ?? [],
                );
                const currentIndex = items.indexOf(
                  document.activeElement as HTMLElement,
                );
                let nextIndex: number | undefined;
                if (event.key === 'ArrowDown') {
                  nextIndex = (currentIndex + 1) % items.length;
                } else if (event.key === 'ArrowUp') {
                  nextIndex = (currentIndex - 1 + items.length) % items.length;
                } else if (event.key === 'Home') {
                  nextIndex = 0;
                } else if (event.key === 'End') {
                  nextIndex = items.length - 1;
                }
                if (nextIndex !== undefined) {
                  event.preventDefault();
                  items[nextIndex]?.focus();
                }
              }}
            >
              <Link
                href="/en/"
                lang="en"
                hrefLang="en"
                dir="ltr"
                role="menuitem"
                aria-current={locale === 'en' ? 'page' : undefined}
                onClick={() => setLanguageOpen(false)}
              >
                English
              </Link>
              <Link
                href="/ar/"
                lang="ar"
                hrefLang="ar"
                dir="rtl"
                role="menuitem"
                aria-current={locale === 'ar' ? 'page' : undefined}
                onClick={() => setLanguageOpen(false)}
              >
                العربية
              </Link>
            </div>
          </div>
          <div className="header-quote">
            <QuoteLink href={`/${locale}/contact#quote-form`}>
              {copy.quote}
            </QuoteLink>
          </div>
        </div>
      </div>
      <div
        className="mobile-menu-layer"
        data-open={open}
        aria-hidden={!open}
        inert={!open}
      >
        <button
          className="mobile-menu-backdrop"
          type="button"
          aria-label={copy.close}
          tabIndex={open ? 0 : -1}
          onClick={() => closeMobileMenu()}
        />
        <div
          id="mobile-navigation"
          ref={mobilePanel}
          className="mobile-menu-panel"
          role="dialog"
          aria-modal={open}
          aria-label={copy.footerExplore}
          onKeyDown={(event) => {
            if (event.key !== 'Tab') return;
            const focusable = Array.from(
              mobilePanel.current?.querySelectorAll<HTMLElement>(
                'button:not([disabled]), a[href]',
              ) ?? [],
            );
            if (focusable.length === 0) {
              event.preventDefault();
              return;
            }
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first.focus();
            }
          }}
        >
          <div className="mobile-menu-header">
            <span className="mobile-menu-label">{copy.footerExplore}</span>
            <button
              ref={closeButton}
              className="mobile-menu-close"
              type="button"
              aria-label={copy.close}
              onClick={() => closeMobileMenu()}
            >
              <X className="ui-icon" aria-hidden="true" focusable="false" />
            </button>
          </div>
          <nav className="mobile-menu-nav" aria-label={copy.footerExplore}>
            {headerNavigation.map((index) =>
              index === 0 ? (
                <Link
                  key={index}
                  href={`/${locale}/`}
                  onClick={() => closeMobileMenu()}
                >
                  {copy.nav[index]}
                </Link>
              ) : index === 2 ? (
                <Link
                  key={index}
                  href={`/${locale}/services`}
                  onClick={() => closeMobileMenu()}
                >
                  {copy.nav[index]}
                </Link>
              ) : index === 3 ? (
                <Link
                  key={index}
                  href={`/${locale}/industries`}
                  onClick={() => closeMobileMenu()}
                >
                  {copy.nav[index]}
                </Link>
              ) : index === 5 ? (
                <Link
                  key={index}
                  href={`/${locale}/insights`}
                  onClick={() => closeMobileMenu()}
                >
                  {copy.nav[index]}
                </Link>
              ) : index === 4 ? (
                <Link
                  key={index}
                  href={`/${locale}/contact`}
                  onClick={() => closeMobileMenu()}
                >
                  {copy.nav[index]}
                </Link>
              ) : index === 1 ? (
                <Link
                  key={index}
                  href={`/${locale}/about`}
                  onClick={() => closeMobileMenu()}
                >
                  {copy.nav[index]}
                </Link>
              ) : (
                <button
                  key={index}
                  type="button"
                  onClick={() => closeMobileMenu()}
                >
                  {copy.nav[index]}
                </button>
              ),
            )}
          </nav>
          <div className="mobile-menu-quote">
            <QuoteLink
              href={`/${locale}/contact#quote-form`}
              onClick={() => closeMobileMenu(false)}
            >
              {copy.quote}
            </QuoteLink>
          </div>
        </div>
      </div>
    </header>
  );
}

export function QuoteDialog({ copy }: { copy: QuoteCopy }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState('');

  useEffect(() => {
    let opener: HTMLElement | undefined;
    const element = dialog.current;
    const open = (event: MouseEvent) => {
      if (
        !(event.target instanceof Element) ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = event.target.closest<HTMLElement>('[data-open-quote]');
      if (link && element && !element.open) {
        event.preventDefault();
        opener = link;
        setService(link.dataset.quoteService ?? '');
        element.showModal();
      }
    };
    const restore = () => opener?.focus();
    document.addEventListener('click', open);
    element?.addEventListener('close', restore);
    return () => {
      document.removeEventListener('click', open);
      element?.removeEventListener('close', restore);
    };
  }, []);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const body = [
      ...(service ? [`${copy.footerServices}: ${service}`] : []),
      ...copy.fields.map(
        (label, index) => `${label}: ${values.get(String(index))}`,
      ),
    ].join('\n');
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(copy.quote)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <dialog
      className="quote-dialog"
      ref={dialog}
      aria-labelledby="quote-heading"
      data-lenis-prevent
    >
      <button
        type="button"
        className="icon-button dialog-close"
        aria-label={copy.close}
        onClick={() => dialog.current?.close()}
      >
        <X className="ui-icon" aria-hidden="true" focusable="false" />
      </button>
      <h2 id="quote-heading">{copy.quoteTitle}</h2>
      <p>{copy.quoteIntro}</p>
      {service && (
        <p className="quote-service">
          {copy.footerServices} · {service}
        </p>
      )}
      <form onSubmit={openDraft}>
        {copy.fields.map((label, index) => (
          <label key={label}>
            {label}
            {index === 3 ? (
              <textarea
                name={String(index)}
                required
                rows={3}
                maxLength={1200}
              />
            ) : (
              <input name={String(index)} required maxLength={150} />
            )}
          </label>
        ))}
        <button className="button button-red" type="submit">
          {copy.draft}
        </button>
      </form>
      <a className="text-link" href={`mailto:${contactEmail}`}>
        {copy.emailFallback}
      </a>
    </dialog>
  );
}
