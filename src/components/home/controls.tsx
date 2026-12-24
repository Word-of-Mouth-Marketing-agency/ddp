'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from 'react';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { services as servicePages } from '@/components/services/content';
import {
  contactEmail,
  headerNavigation,
  homeCopy,
  type HomeCopy,
} from './content';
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
const navHref = (index: number, locale: 'en' | 'ar') =>
  index === 0
    ? `/${locale}/`
    : index === 1
      ? `/${locale}/about`
      : index === 2
        ? `/${locale}/services`
        : index === 3
          ? `/${locale}/industries`
          : index === 5
            ? `/${locale}/insights`
            : index === 6
              ? `/${locale}/careers`
              : `/${locale}/contact`;

type PanelKind = 'services' | 'industries' | 'contact';
const navPanelKind = (index: number): PanelKind | null =>
  index === 2
    ? 'services'
    : index === 3
      ? 'industries'
      : index === 4
        ? 'contact'
        : null;

/** Desktop nav item with a hover / focus dropdown panel. */
function NavDropdown({
  kind,
  label,
  href,
  locale,
  quoteLabel,
}: {
  kind: PanelKind;
  label: string;
  href: string;
  locale: 'en' | 'ar';
  quoteLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const text = homeCopy[locale];
  const panelId = `nav-panel-${kind}`;

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <div
      ref={root}
      className="nav-item"
      data-open={open}
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onFocus={show}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          root.current?.querySelector<HTMLElement>('.nav-trigger')?.focus();
        }
      }}
    >
      <Link
        className="nav-trigger"
        href={href}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(false)}
      >
        {label}
        <ChevronDown
          className="ui-icon nav-chevron"
          aria-hidden="true"
          focusable="false"
        />
      </Link>
      <div
        id={panelId}
        className={`nav-panel nav-panel-${kind}`}
        data-open={open}
        inert={!open}
      >
        {kind === 'services' && (
          <ul className="nav-panel-grid">
            {servicePages.map((service, index) => (
              <li key={service.slug}>
                <Link
                  href={`/${locale}/services/${service.slug}/`}
                  onClick={() => setOpen(false)}
                >
                  <span className="nav-panel-title">
                    {text.services[index]?.[0] ?? service.title[locale]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {kind === 'industries' && (
          <ul className="nav-panel-grid">
            {text.sectors.map((sector, index) => (
              <li key={sector.title}>
                <Link
                  href={`/${locale}/industries/#sector-${index + 1}`}
                  onClick={() => setOpen(false)}
                >
                  <span className="nav-panel-title">{sector.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {kind === 'contact' && (
          <div className="nav-contact-list">
            <a href={`mailto:${contactEmail}`}>
              <Mail aria-hidden="true" />
              <span dir="ltr">{contactEmail}</span>
            </a>
            <a href="tel:+201000166284" dir="ltr">
              <Phone aria-hidden="true" />
              +20 100 016 6284
            </a>
            <span>
              <MapPin aria-hidden="true" />
              {text.address}
            </span>
          </div>
        )}
        <Link
          className="nav-panel-footer"
          href={kind === 'contact' ? `${href}#quote-form` : href}
          onClick={() => setOpen(false)}
        >
          {kind === 'contact'
            ? quoteLabel
            : text.nav[kind === 'services' ? 2 : 3]}
          <ArrowRight
            className="ui-icon ui-icon-directional"
            aria-hidden="true"
            focusable="false"
          />
        </Link>
      </div>
    </div>
  );
}

/** Off-canvas menu links. Items with a panel expand as an accordion. */
function MobileNav({
  copy,
  locale,
  expanded,
  onExpand,
  onNavigate,
}: {
  copy: HeaderCopy;
  locale: 'en' | 'ar';
  expanded: PanelKind | null;
  onExpand: (kind: PanelKind | null) => void;
  onNavigate: () => void;
}) {
  const text = homeCopy[locale];
  const pathname = usePathname().replace(/\/+$/, '');
  const isCurrent = (href: string) => pathname === href.replace(/\/+$/, '');

  return (
    <nav className="mobile-menu-nav" aria-label={copy.footerExplore}>
      <ul>
        {headerNavigation.map((index, position) => {
          const href = navHref(index, locale);
          const kind = navPanelKind(index);
          const label = index === 6 ? text.careers : copy.nav[index];
          const isOpen = kind !== null && expanded === kind;
          return (
            <li
              key={index}
              className="mobile-menu-item"
              data-open={isOpen}
              style={{ '--item': position } as CSSProperties}
            >
              <div className="mobile-menu-row">
                <Link
                  className="mobile-menu-link"
                  href={href}
                  aria-current={isCurrent(href) ? 'page' : undefined}
                  onClick={onNavigate}
                >
                  {label}
                </Link>
                {kind && (
                  <button
                    type="button"
                    className="mobile-menu-expand"
                    aria-label={label}
                    aria-expanded={isOpen}
                    aria-controls={`mobile-sub-${kind}`}
                    onClick={() => onExpand(isOpen ? null : kind)}
                  >
                    <ChevronDown aria-hidden="true" focusable="false" />
                  </button>
                )}
              </div>
              {kind && (
                <div
                  id={`mobile-sub-${kind}`}
                  className="mobile-menu-sub"
                  inert={!isOpen}
                >
                  <ul>
                    {kind === 'services' &&
                      servicePages.map((service, i) => (
                        <li key={service.slug}>
                          <Link
                            href={`/${locale}/services/${service.slug}/`}
                            onClick={onNavigate}
                          >
                            {text.services[i]?.[0] ?? service.title[locale]}
                          </Link>
                        </li>
                      ))}
                    {kind === 'industries' &&
                      text.sectors.map((sector, i) => (
                        <li key={sector.title}>
                          <Link
                            href={`/${locale}/industries/#sector-${i + 1}`}
                            onClick={onNavigate}
                          >
                            {sector.title}
                          </Link>
                        </li>
                      ))}
                    {kind === 'contact' && (
                      <>
                        <li>
                          <a href={`mailto:${contactEmail}`}>
                            <Mail aria-hidden="true" />
                            <span dir="ltr">{contactEmail}</span>
                          </a>
                        </li>
                        <li>
                          <a href="tel:+201000166284">
                            <Phone aria-hidden="true" />
                            <span dir="ltr">+20 100 016 6284</span>
                          </a>
                        </li>
                        <li>
                          <span className="mobile-menu-address">
                            <MapPin aria-hidden="true" />
                            {text.address}
                          </span>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function Header({
  copy,
  locale,
}: {
  copy: HeaderCopy;
  locale: 'en' | 'ar';
}) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<PanelKind | null>(null);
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
          {headerNavigation.map((index) => {
            const href = navHref(index, locale);
            const panel = navPanelKind(index);
            return panel ? (
              <NavDropdown
                key={index}
                kind={panel}
                label={copy.nav[index]}
                href={href}
                locale={locale}
                quoteLabel={copy.quote}
              />
            ) : (
              <Link key={index} href={href}>
                {index === 6 ? homeCopy[locale].careers : copy.nav[index]}
              </Link>
            );
          })}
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
              setExpanded(null);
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
          data-lenis-prevent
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
            <a className="brand" href={`/${locale}`} aria-label="DDP Egypt">
              <Brand />
            </a>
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
          <MobileNav
            copy={copy}
            locale={locale}
            expanded={expanded}
            onExpand={setExpanded}
            onNavigate={() => closeMobileMenu()}
          />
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
