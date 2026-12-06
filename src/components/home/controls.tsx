'use client';
import Link from 'next/link';
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent,
} from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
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
export type IndustryCopy = Pick<HomeCopy, 'industryTag' | 'previous' | 'next'>;

type RtlScrollModel = 'negative' | 'reverse' | 'default';

function detectRtlScrollModel(): RtlScrollModel {
  const viewport = document.createElement('div');
  const content = document.createElement('div');
  viewport.dir = 'rtl';
  viewport.style.cssText =
    'position:absolute;top:-10000px;width:4px;height:1px;overflow:scroll;';
  content.style.width = '8px';
  viewport.append(content);
  document.body.append(viewport);
  const initial = viewport.scrollLeft;
  let model: RtlScrollModel;
  if (initial > 0) {
    model = 'default';
  } else {
    viewport.scrollLeft = 1;
    model = viewport.scrollLeft === 0 ? 'negative' : 'reverse';
  }
  viewport.remove();
  return model;
}

function readRailPosition(
  rail: HTMLElement,
  rtl: boolean,
  model: RtlScrollModel,
) {
  if (!rtl) return rail.scrollLeft;
  if (model === 'negative') return -rail.scrollLeft;
  if (model === 'reverse') return rail.scrollLeft;
  return rail.scrollWidth - rail.clientWidth - rail.scrollLeft;
}

function writeRailPosition(
  rail: HTMLElement,
  position: number,
  rtl: boolean,
  model: RtlScrollModel,
  behavior: ScrollBehavior = 'auto',
) {
  const max = rail.scrollWidth - rail.clientWidth;
  const logical = Math.max(0, Math.min(position, max));
  const left = !rtl
    ? logical
    : model === 'negative'
      ? -logical
      : model === 'reverse'
        ? logical
        : max - logical;
  rail.scrollTo({ left, behavior });
}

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
        <a className="brand" href="#home" aria-label="DDP Egypt">
          <Brand />
        </a>
        <nav
          id="site-navigation"
          className="site-nav"
          aria-label={copy.footerExplore}
        >
          {headerNavigation.map((index) => (
            <button
              key={index}
              type="button"
              aria-current={index === 0 ? 'page' : undefined}
            >
              {copy.nav[index]}
            </button>
          ))}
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
            <QuoteLink>{copy.quote}</QuoteLink>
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
            {headerNavigation.map((index) => (
              <button
                key={index}
                type="button"
                aria-current={index === 0 ? 'page' : undefined}
                onClick={() => closeMobileMenu()}
              >
                {copy.nav[index]}
              </button>
            ))}
          </nav>
          <div className="mobile-menu-quote">
            <QuoteLink onClick={() => closeMobileMenu(false)}>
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

export function IndustryRail({
  copy,
  children,
  rtl,
  itemCount,
}: {
  copy: IndustryCopy;
  children: React.ReactNode;
  rtl: boolean;
  itemCount: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const segmentWidth = useRef(0);
  const autoplaying = useRef(false);
  const drag = useRef<{ x: number; position: number } | null>(null);
  const rtlModel = useRef<RtlScrollModel>('negative');

  useLayoutEffect(() => {
    const rail = track.current;
    if (!rail || itemCount === 0) return;
    rtlModel.current = rtl ? detectRtlScrollModel() : 'negative';
    const readPosition = () => readRailPosition(rail, rtl, rtlModel.current);
    const writePosition = (
      position: number,
      behavior: ScrollBehavior = 'auto',
    ) => writeRailPosition(rail, position, rtl, rtlModel.current, behavior);

    let activeFrame = 0;
    let normalizeTimer = 0;
    let hasPositioned = false;
    const updateActiveCard = () => {
      const items = Array.from(
        rail.querySelectorAll<HTMLElement>(':scope > li'),
      );
      const railBounds = rail.getBoundingClientRect();
      const center = (railBounds.left + railBounds.right) / 2;
      let currentItem: HTMLElement | null = null;
      let nearestDistance = Number.POSITIVE_INFINITY;
      for (const item of items) {
        const bounds = item.getBoundingClientRect();
        const distance = Math.abs((bounds.left + bounds.right) / 2 - center);
        if (distance < nearestDistance) {
          currentItem = item;
          nearestDistance = distance;
        }
      }
      const currentGroup = currentItem?.dataset.industryGroup;
      if (currentGroup === undefined) return;
      items.forEach((item) => {
        item.setAttribute(
          'aria-hidden',
          String(item.dataset.industryGroup !== currentGroup),
        );
      });
    };

    const measure = () => {
      const first = rail.querySelector<HTMLElement>(':scope > li');
      if (!first) return;
      const oldSegment = segmentWidth.current;
      const gap = Number.parseFloat(getComputedStyle(rail).columnGap) || 0;
      const nextSegment = (first.offsetWidth + gap) * itemCount;
      if (nextSegment <= 0) return;

      if (!hasPositioned) {
        segmentWidth.current = nextSegment;
        writePosition(nextSegment);
        hasPositioned = true;
      } else if (Math.abs(nextSegment - oldSegment) > 1) {
        const fraction =
          oldSegment > 0
            ? (((readPosition() % oldSegment) + oldSegment) % oldSegment) /
              oldSegment
            : 0;
        segmentWidth.current = nextSegment;
        writePosition(nextSegment + fraction * nextSegment);
      }
      updateActiveCard();
    };

    const normalize = () => {
      if (autoplaying.current) {
        updateActiveCard();
        return;
      }
      const segment = segmentWidth.current;
      if (segment > 0) {
        let position = readPosition();
        if (position < segment) {
          position += segment;
          writePosition(position);
        } else if (position > segment * 2) {
          position -= segment;
          writePosition(position);
        }
      }
      updateActiveCard();
    };

    const onScroll = () => {
      if (activeFrame) return;
      activeFrame = window.requestAnimationFrame(() => {
        activeFrame = 0;
        updateActiveCard();
        if (autoplaying.current) return;
        window.clearTimeout(normalizeTimer);
        normalizeTimer = window.setTimeout(() => {
          normalizeTimer = 0;
          normalize();
        }, 140);
      });
    };

    measure();
    rail.addEventListener('scroll', onScroll, { passive: true });
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(rail);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      autoplaying.current = false;
      delete rail.dataset.autoplaying;
      rail.removeEventListener('scroll', onScroll);
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
      if (activeFrame) window.cancelAnimationFrame(activeFrame);
      window.clearTimeout(normalizeTimer);
    };
  }, [itemCount, rtl]);

  useEffect(() => {
    const carousel = container.current;
    const rail = track.current;
    if (!carousel || !rail || itemCount === 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isInViewport = () => {
      const bounds = carousel.getBoundingClientRect();
      return (
        bounds.bottom > 0 &&
        bounds.top < window.innerHeight &&
        bounds.right > 0 &&
        bounds.left < window.innerWidth
      );
    };
    let visible = isInViewport();
    let hovered = false;
    let focusedByKeyboard = false;
    let pointerDown = false;
    let pageVisible = !document.hidden;
    let autoplayTimer = 0;
    let animationFrame = 0;
    let visibilityFrame = 0;
    let focusCheckTimer = 0;
    let animationStartedAt: number | undefined;
    let animationFrom = 0;
    let animationTo = 0;

    const canAutoplay = () =>
      visible &&
      pageVisible &&
      !hovered &&
      !focusedByKeyboard &&
      !pointerDown &&
      !reducedMotion.matches;

    const clearTimer = () => {
      if (!autoplayTimer) return;
      window.clearTimeout(autoplayTimer);
      autoplayTimer = 0;
    };

    const schedule = () => {
      if (!canAutoplay() || autoplayTimer) return;
      autoplayTimer = window.setTimeout(() => {
        autoplayTimer = 0;
        if (!canAutoplay()) return;
        animateNextCard();
        schedule();
      }, 3000);
    };

    const stopAnimation = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
      animationStartedAt = undefined;
      autoplaying.current = false;
      delete rail.dataset.autoplaying;
    };

    const reconcile = () => {
      if (canAutoplay()) {
        schedule();
        return;
      }
      clearTimer();
      stopAnimation();
    };

    const animateNextCard = () => {
      const firstCard = rail.querySelector<HTMLElement>(':scope > li');
      if (!firstCard) return;

      const gap = Number.parseFloat(getComputedStyle(rail).columnGap) || 0;
      const step = firstCard.offsetWidth + gap;
      const segment = segmentWidth.current;
      let position = readRailPosition(rail, rtl, rtlModel.current);

      // Keep the scroll position in the middle clone while the card moves.
      // Recentring during an active scroll fights the scroll listener and can
      // flash the rail. If manual scrolling left the middle clone, normalize
      // once before starting the transition.
      if (segment > 0 && position >= segment * 2) {
        position -= segment;
        writeRailPosition(rail, position, rtl, rtlModel.current);
      } else if (segment > 0 && position < segment) {
        position += segment;
        writeRailPosition(rail, position, rtl, rtlModel.current);
      }

      animationFrom = readRailPosition(rail, rtl, rtlModel.current);
      animationTo = animationFrom + step;
      animationStartedAt = undefined;
      autoplaying.current = true;
      rail.dataset.autoplaying = 'true';

      const tick = (now: number) => {
        if (!canAutoplay()) {
          animationFrame = 0;
          animationStartedAt = undefined;
          autoplaying.current = false;
          delete rail.dataset.autoplaying;
          return;
        }
        animationStartedAt ??= now;
        const progress = Math.min((now - animationStartedAt) / 520, 1);
        const eased = 1 - (1 - progress) ** 3;
        const nextPosition =
          animationFrom + (animationTo - animationFrom) * eased;
        writeRailPosition(rail, nextPosition, rtl, rtlModel.current);

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(tick);
        } else {
          animationFrame = 0;
          animationStartedAt = undefined;
          let settledPosition = animationTo;
          if (segment > 0) {
            while (settledPosition < segment) settledPosition += segment;
            while (settledPosition >= segment * 2) settledPosition -= segment;
          }
          writeRailPosition(rail, settledPosition, rtl, rtlModel.current);
          autoplaying.current = false;
          delete rail.dataset.autoplaying;
        }
      };

      animationFrame = window.requestAnimationFrame(tick);
    };

    const onPointerEnter = (event: globalThis.PointerEvent) => {
      if (event.pointerType === 'mouse') hovered = true;
      reconcile();
    };
    const onPointerLeave = (event: globalThis.PointerEvent) => {
      if (event.pointerType === 'mouse') hovered = false;
      reconcile();
    };
    const onPointerDown = () => {
      pointerDown = true;
      reconcile();
    };
    const onPointerUp = () => {
      pointerDown = false;
      reconcile();
    };
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;
      focusedByKeyboard =
        target instanceof HTMLElement && target.matches(':focus-visible');
      reconcile();
    };
    const onFocusOut = () => {
      window.clearTimeout(focusCheckTimer);
      focusCheckTimer = window.setTimeout(() => {
        const activeElement = document.activeElement;
        focusedByKeyboard =
          activeElement instanceof HTMLElement &&
          carousel.contains(activeElement) &&
          activeElement.matches(':focus-visible');
        reconcile();
      }, 0);
    };
    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      reconcile();
    };
    const onMotionPreferenceChange = () => reconcile();
    const onViewportChange = () => {
      if (visibilityFrame) return;
      visibilityFrame = window.requestAnimationFrame(() => {
        visibilityFrame = 0;
        const nextVisible = isInViewport();
        if (nextVisible === visible) return;
        visible = nextVisible;
        reconcile();
      });
    };

    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(() => {
            visible = isInViewport();
            reconcile();
          });

    observer?.observe(carousel);

    carousel.addEventListener('pointerenter', onPointerEnter);
    carousel.addEventListener('pointerleave', onPointerLeave);
    carousel.addEventListener('pointerdown', onPointerDown);
    carousel.addEventListener('focusin', onFocusIn);
    carousel.addEventListener('focusout', onFocusOut);
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    reducedMotion.addEventListener('change', onMotionPreferenceChange);
    window.addEventListener('scroll', onViewportChange, { passive: true });
    window.addEventListener('resize', onViewportChange, { passive: true });
    reconcile();

    return () => {
      clearTimer();
      stopAnimation();
      window.clearTimeout(focusCheckTimer);
      observer?.disconnect();
      if (visibilityFrame) window.cancelAnimationFrame(visibilityFrame);
      carousel.removeEventListener('pointerenter', onPointerEnter);
      carousel.removeEventListener('pointerleave', onPointerLeave);
      carousel.removeEventListener('pointerdown', onPointerDown);
      carousel.removeEventListener('focusin', onFocusIn);
      carousel.removeEventListener('focusout', onFocusOut);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotion.removeEventListener('change', onMotionPreferenceChange);
      window.removeEventListener('scroll', onViewportChange);
      window.removeEventListener('resize', onViewportChange);
    };
  }, [itemCount, rtl]);

  function move(direction: number) {
    const rail = track.current;
    const card = rail?.querySelector<HTMLElement>(':scope > li');
    if (!rail || !card) return;
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap) || 0;
    const logicalPosition = readRailPosition(rail, rtl, rtlModel.current);
    const nextPosition = logicalPosition + (card.offsetWidth + gap) * direction;
    const behavior: ScrollBehavior = matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
      ? 'auto'
      : 'smooth';
    writeRailPosition(rail, nextPosition, rtl, rtlModel.current, behavior);
  }

  function start(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const rail = event.currentTarget;
    drag.current = {
      x: event.clientX,
      position: readRailPosition(rail, rtl, rtlModel.current),
    };
    rail.setPointerCapture(event.pointerId);
  }

  function dragMove(event: PointerEvent<HTMLUListElement>) {
    const origin = drag.current;
    if (!origin) return;
    const position = origin.position + origin.x - event.clientX;
    writeRailPosition(event.currentTarget, position, rtl, rtlModel.current);
  }

  return (
    <div
      ref={container}
      className="industry-carousel"
      role="region"
      aria-label={copy.industryTag}
    >
      <button
        type="button"
        className="icon-button rail-arrow"
        aria-label={copy.previous}
        aria-controls="industry-rail"
        onClick={() => move(-1)}
      >
        <ChevronLeft
          className="ui-icon ui-icon-directional"
          aria-hidden="true"
          focusable="false"
        />
      </button>
      <ul
        ref={track}
        id="industry-rail"
        className="industry-rail"
        aria-label={copy.industryTag}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move((event.key === 'ArrowRight' ? 1 : -1) * (rtl ? -1 : 1));
          }
        }}
        onPointerDown={start}
        onPointerMove={dragMove}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        {children}
      </ul>
      <button
        type="button"
        className="icon-button rail-arrow"
        aria-label={copy.next}
        aria-controls="industry-rail"
        onClick={() => move(1)}
      >
        <ChevronRight
          className="ui-icon ui-icon-directional"
          aria-hidden="true"
          focusable="false"
        />
      </button>
    </div>
  );
}
