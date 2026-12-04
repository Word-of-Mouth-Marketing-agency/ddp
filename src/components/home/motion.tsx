'use client';

import { useEffect } from 'react';
import 'lenis/dist/lenis.css';

const REVEAL_STAGGER = 0.14;
const PARTNER_BASE_SPEED = 24;
const PARTNER_SCROLL_BOOST = 240;
// Lenis reports velocity as the scroll delta per animation frame, not px/second.
const PARTNER_VELOCITY_FOR_MAX_BOOST = 20;
let lenisScrollToTop: (() => void) | null = null;

export function scrollPageToTop() {
  if (lenisScrollToTop) {
    lenisScrollToTop();
    return;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, 0);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function revealStart(element: HTMLElement) {
  return element.getBoundingClientRect().height <= window.innerHeight * 0.85
    ? 'bottom 95%'
    : 'top 20%';
}

function revealDelay(element: HTMLElement) {
  const explicitIndex = element.dataset.revealStaggerIndex;
  if (explicitIndex !== undefined) {
    const index = Number(explicitIndex);
    return Number.isFinite(index) ? Math.max(0, index) * REVEAL_STAGGER : 0;
  }
  const group = element.closest<HTMLElement>('[data-reveal-group]');
  if (!group) return 0;
  const siblings = Array.from(
    group.querySelectorAll<HTMLElement>('[data-reveal]'),
  );
  return Math.max(0, siblings.indexOf(element)) * REVEAL_STAGGER;
}

function clearMotionStyles(element: HTMLElement) {
  element.style.removeProperty('opacity');
  element.style.removeProperty('visibility');
  element.style.removeProperty('transform');
}

function showStaticContent(root?: HTMLElement | null) {
  document.documentElement.removeAttribute('data-motion-enabled');
  const scope = root ?? document.querySelector<HTMLElement>('.ddp-home');
  if (!scope) return;

  scope
    .querySelectorAll<HTMLElement>(
      '[data-reveal], [data-hero-line], [data-hero-animated]',
    )
    .forEach((element) => {
      element.dataset.revealed = 'true';
      clearMotionStyles(element);
    });
}

export function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.ddp-home');
    const footer = root?.querySelector<HTMLElement>('.site-footer');
    if (!root || !footer) return;

    const syncFooterRevealAvailability = () => {
      if (footer.getBoundingClientRect().height <= window.innerHeight) {
        root.dataset.footerRevealEnabled = 'true';
      } else {
        delete root.dataset.footerRevealEnabled;
      }
    };

    syncFooterRevealAvailability();
    const footerResizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(syncFooterRevealAvailability);
    footerResizeObserver?.observe(footer);
    window.addEventListener('resize', syncFooterRevealAvailability, {
      passive: true,
    });

    return () => {
      footerResizeObserver?.disconnect();
      window.removeEventListener('resize', syncFooterRevealAvailability);
      delete root.dataset.footerRevealEnabled;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    void Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('lenis'),
    ])
      .then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
        if (cancelled) return;
        const root = document.querySelector<HTMLElement>('.ddp-home');
        if (!root) {
          showStaticContent();
          return;
        }

        gsap.registerPlugin(ScrollTrigger);
        const motionMedia = gsap.matchMedia();
        motionMedia.add('(prefers-reduced-motion: no-preference)', () => {
          document.documentElement.dataset.motionEnabled = 'true';
          const lenis = new Lenis({
            autoRaf: false,
            syncTouch: false,
            smoothWheel: matchMedia('(pointer: fine)').matches,
          });
          const scrollToTop = () => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              lenis.scrollTo(0, { immediate: true });
            } else {
              lenis.scrollTo(0, {
                duration: 1.1,
                easing: (progress) => 1 - Math.pow(1 - progress, 4),
              });
            }
          };
          lenisScrollToTop = scrollToTop;
          let active = true;
          let refreshFrame = 0;
          const partnerTrack = root.querySelector<HTMLElement>(
            '[data-partner-track]',
          );
          const partnerGroup = partnerTrack?.querySelector<HTMLElement>(
            '[data-partner-group]',
          );
          const partnerDirection =
            partnerTrack?.dataset.direction === 'rtl' ? 1 : -1;
          const setPartnerPosition = partnerTrack
            ? gsap.quickSetter(partnerTrack, 'x', 'px')
            : null;
          let partnerLoopDistance = 0;
          let partnerPosition = 0;
          let partnerVisible = false;
          let partnerCurrentSpeed = PARTNER_BASE_SPEED;
          let partnerTargetSpeed = PARTNER_BASE_SPEED;
          let lastLenisScrollAt = Number.NEGATIVE_INFINITY;
          const modulo = (value: number, divisor: number) =>
            ((value % divisor) + divisor) % divisor;
          const refreshPartnerMarquee = () => {
            if (!partnerTrack || !partnerGroup || !setPartnerPosition) return;
            const previousDistance = partnerLoopDistance;
            const progress =
              previousDistance > 0
                ? partnerDirection < 0
                  ? modulo(-partnerPosition, previousDistance) /
                    previousDistance
                  : modulo(
                      partnerPosition + previousDistance,
                      previousDistance,
                    ) / previousDistance
                : 0;
            const nextDistance = partnerGroup.getBoundingClientRect().width;
            if (nextDistance <= 0) return;
            partnerLoopDistance = nextDistance;
            partnerPosition =
              partnerDirection < 0
                ? -progress * nextDistance
                : -nextDistance + progress * nextDistance;
            setPartnerPosition(partnerPosition);
          };
          const scheduleRefresh = () => {
            if (!active) return;
            if (refreshFrame) cancelAnimationFrame(refreshFrame);
            refreshFrame = requestAnimationFrame(() => {
              refreshFrame = 0;
              refreshPartnerMarquee();
              ScrollTrigger.refresh();
            });
          };
          const refreshForImage = (event: Event) => {
            if (event.target instanceof HTMLImageElement) scheduleRefresh();
          };
          const syncLenisScroll = (instance: typeof lenis) => {
            ScrollTrigger.update();
            lastLenisScrollAt = performance.now();
            const scrollIntensity = gsap.utils.clamp(
              0,
              1,
              Math.abs(instance.velocity) / PARTNER_VELOCITY_FOR_MAX_BOOST,
            );
            partnerTargetSpeed =
              PARTNER_BASE_SPEED + PARTNER_SCROLL_BOOST * scrollIntensity;
          };

          gsap.ticker.lagSmoothing(0);
          const tick = (time: number, deltaTime: number) => {
            lenis.raf(time * 1000);
            if (performance.now() - lastLenisScrollAt > 90) {
              partnerTargetSpeed = PARTNER_BASE_SPEED;
            }
            if (
              !partnerVisible ||
              !setPartnerPosition ||
              partnerLoopDistance <= 0
            ) {
              return;
            }
            const delta = Math.min(deltaTime / 1000, 0.05);
            if (delta <= 0) return;
            const responseTime =
              partnerTargetSpeed > partnerCurrentSpeed ? 0.14 : 0.6;
            partnerCurrentSpeed +=
              (partnerTargetSpeed - partnerCurrentSpeed) *
              (1 - Math.exp(-delta / responseTime));
            partnerPosition += partnerDirection * partnerCurrentSpeed * delta;
            if (
              partnerDirection < 0 &&
              partnerPosition <= -partnerLoopDistance
            ) {
              partnerPosition += partnerLoopDistance;
            } else if (partnerDirection > 0 && partnerPosition >= 0) {
              partnerPosition -= partnerLoopDistance;
            }
            setPartnerPosition(partnerPosition);
          };
          const unsubscribeLenis = lenis.on('scroll', syncLenisScroll);
          gsap.ticker.add(tick);
          document.addEventListener('load', refreshForImage, true);
          document.addEventListener('error', refreshForImage, true);
          window.addEventListener('resize', scheduleRefresh, { passive: true });
          void document.fonts.ready.then(scheduleRefresh);

          let removeHeroPointerListeners: (() => void) | undefined;
          let removeHeroFloatObserver: (() => void) | undefined;
          let ctaRouteSection: HTMLElement | null = null;
          const context = gsap.context(() => {
            const revealTargets = gsap.utils
              .toArray<HTMLElement>('[data-reveal]')
              .filter((element) => !element.hasAttribute('data-revealed'));
            const heroTargets = gsap.utils
              .toArray<HTMLElement>('[data-hero-animated]')
              .filter((element) => !element.hasAttribute('data-revealed'));
            const heroLines = gsap.utils
              .toArray<HTMLElement>('[data-hero-line]')
              .filter((element) => !element.hasAttribute('data-revealed'));

            const alreadyVisibleServiceCards = new Set(
              revealTargets.filter((element) => {
                if (!element.classList.contains('service-card')) return false;
                const bounds = element.getBoundingClientRect();
                return bounds.bottom > 0 && bounds.top < window.innerHeight;
              }),
            );
            gsap.set(
              revealTargets.filter(
                (element) => !alreadyVisibleServiceCards.has(element),
              ),
              { autoAlpha: 0, y: 22 },
            );
            gsap.set(
              heroTargets.filter(
                (element) => !element.hasAttribute('data-hero-line'),
              ),
              { autoAlpha: 0, y: 22 },
            );
            gsap.set(heroLines, { autoAlpha: 0, y: 0, yPercent: 70 });

            if (partnerTrack) {
              ScrollTrigger.create({
                trigger: partnerTrack,
                start: 'top bottom',
                end: 'bottom top',
                onToggle: (trigger) => {
                  partnerVisible = trigger.isActive;
                },
              });
            }

            const reveal = (elements: HTMLElement[]) => {
              elements.forEach((element) => {
                element.dataset.revealed = 'true';
                gsap.set(element, {
                  clearProps: 'opacity,visibility,transform',
                });
              });
            };

            ctaRouteSection = root.querySelector<HTMLElement>('.final-cta');
            const ctaRoutePaths = ctaRouteSection
              ? gsap.utils.toArray<SVGPathElement>(
                  '[data-cta-route-path]',
                  ctaRouteSection,
                )
              : [];
            const ctaRouteMarkers = ctaRouteSection
              ? gsap.utils.toArray<SVGElement>(
                  '[data-cta-route-marker]',
                  ctaRouteSection,
                )
              : [];
            if (ctaRouteSection && ctaRoutePaths.length > 0) {
              gsap.set(ctaRoutePaths, {
                strokeDasharray: 1,
                strokeDashoffset: 1,
              });
              gsap.set(ctaRouteMarkers, { autoAlpha: 0 });
              ctaRouteSection.dataset.routeMotionReady = 'true';
              gsap
                .timeline({
                  scrollTrigger: {
                    trigger: ctaRouteSection,
                    start: 'top 84%',
                    once: true,
                  },
                })
                .to(ctaRoutePaths, {
                  strokeDashoffset: 0,
                  duration: 1.25,
                  ease: 'power2.out',
                  stagger: 0.14,
                })
                .to(
                  ctaRouteMarkers,
                  {
                    autoAlpha: 1,
                    duration: 0.45,
                    ease: 'power1.out',
                    stagger: 0.08,
                  },
                  0.28,
                );
            }

            if (ctaRouteSection) {
              ScrollTrigger.create({
                trigger: ctaRouteSection,
                start: 'bottom bottom',
                end: 'top top',
                onToggle: (trigger) => {
                  ctaRouteSection?.classList.toggle(
                    'is-revealing-footer',
                    trigger.isActive,
                  );
                },
              });
            }

            const hero = root.querySelector<HTMLElement>('[data-hero-root]');
            const heroDescription = hero?.querySelector<HTMLElement>(
              '[data-hero-description]',
            );
            const heroActions = gsap.utils.toArray<HTMLElement>(
              '[data-hero-animated]:not([data-hero-line]):not([data-hero-description]):not([data-hero-container])',
              hero,
            );
            const heroContainer = hero?.querySelector<HTMLElement>(
              '[data-hero-container]',
            );
            const heroFloater = hero?.querySelector<HTMLElement>(
              '.hero-container-float',
            );
            const heroParallax = hero?.querySelector<HTMLElement>(
              '[data-hero-parallax]',
            );
            const shouldAnimateHeroEntrance = Boolean(
              window.scrollY < 100 &&
              !window.location.hash &&
              heroTargets.length,
            );
            let heroEntranceComplete = !shouldAnimateHeroEntrance;
            const heroBounds = hero?.getBoundingClientRect();
            let heroIsVisible = Boolean(
              heroBounds &&
              heroBounds.bottom > 0 &&
              heroBounds.top < window.innerHeight,
            );
            let floatingMotion: gsap.core.Tween | null = null;

            if (heroContainer && shouldAnimateHeroEntrance) {
              gsap.set(heroContainer, {
                transformOrigin: '50% 55%',
                rotation: 2.5,
                scale: 0.96,
              });
            }

            if (heroFloater) {
              floatingMotion = gsap.to(heroFloater, {
                y: -40,
                rotation: 0.45,
                duration: 2.25,
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
                paused: true,
              });
            }

            const syncHeroFloatingMotion = () => {
              if (!floatingMotion) return;
              const shouldFloat =
                heroEntranceComplete &&
                heroIsVisible &&
                document.visibilityState === 'visible';
              if (shouldFloat && floatingMotion.paused()) {
                floatingMotion.resume();
              } else if (!shouldFloat && !floatingMotion.paused()) {
                floatingMotion.pause();
              }
            };

            if (hero && floatingMotion) {
              let observer: IntersectionObserver | undefined;
              const updateHeroVisibility = () => {
                const bounds = hero.getBoundingClientRect();
                heroIsVisible =
                  bounds.bottom > 0 && bounds.top < window.innerHeight;
                syncHeroFloatingMotion();
              };
              const handleDocumentVisibility = () => syncHeroFloatingMotion();

              if (typeof IntersectionObserver === 'function') {
                observer = new IntersectionObserver(([entry]) => {
                  heroIsVisible = entry.isIntersecting;
                  syncHeroFloatingMotion();
                });
                observer.observe(hero);
              } else {
                window.addEventListener('scroll', updateHeroVisibility, {
                  passive: true,
                });
                window.addEventListener('resize', updateHeroVisibility, {
                  passive: true,
                });
              }
              document.addEventListener(
                'visibilitychange',
                handleDocumentVisibility,
              );
              removeHeroFloatObserver = () => {
                observer?.disconnect();
                window.removeEventListener('scroll', updateHeroVisibility);
                window.removeEventListener('resize', updateHeroVisibility);
                document.removeEventListener(
                  'visibilitychange',
                  handleDocumentVisibility,
                );
              };
            }

            if (shouldAnimateHeroEntrance) {
              const entrance = gsap.timeline({
                onComplete: () => {
                  reveal(heroTargets);
                  heroEntranceComplete = true;
                  syncHeroFloatingMotion();
                },
              });
              entrance.to(
                heroLines,
                {
                  autoAlpha: 1,
                  y: 0,
                  yPercent: 0,
                  duration: 1.05,
                  stagger: REVEAL_STAGGER,
                  ease: 'power3.out',
                },
                0,
              );
              if (heroDescription) {
                entrance.to(
                  heroDescription,
                  {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.95,
                    ease: 'power3.out',
                  },
                  0.5,
                );
              }
              entrance.to(
                heroActions,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.9,
                  stagger: 0.13,
                  ease: 'power3.out',
                },
                1.08,
              );
              if (heroContainer) {
                entrance.to(
                  heroContainer,
                  {
                    autoAlpha: 1,
                    y: 0,
                    rotation: 0,
                    scale: 1,
                    duration: 1.35,
                    ease: 'power3.out',
                  },
                  1.42,
                );
              }

              if (
                hero &&
                heroParallax &&
                matchMedia('(min-width: 1024px) and (pointer: fine)').matches
              ) {
                const moveX = gsap.quickTo(heroParallax, 'x', {
                  duration: 1,
                  ease: 'power3.out',
                });
                const moveY = gsap.quickTo(heroParallax, 'y', {
                  duration: 1,
                  ease: 'power3.out',
                });
                const moveTilt = gsap.quickTo(heroParallax, 'rotationY', {
                  duration: 1,
                  ease: 'power3.out',
                });
                const handlePointerMove = (event: PointerEvent) => {
                  const rect = hero.getBoundingClientRect();
                  const x = Math.max(
                    -1,
                    Math.min(
                      1,
                      (event.clientX - (rect.left + rect.width / 2)) /
                        (rect.width / 2),
                    ),
                  );
                  const y = Math.max(
                    -1,
                    Math.min(
                      1,
                      (event.clientY - (rect.top + rect.height / 2)) /
                        (rect.height / 2),
                    ),
                  );
                  moveX(x * 12);
                  moveY(y * 7);
                  moveTilt(x * 1.1);
                };
                const resetPointer = () => {
                  moveX(0);
                  moveY(0);
                  moveTilt(0);
                };
                hero.addEventListener('pointermove', handlePointerMove, {
                  passive: true,
                });
                hero.addEventListener('pointerleave', resetPointer, {
                  passive: true,
                });
                removeHeroPointerListeners = () => {
                  hero.removeEventListener('pointermove', handlePointerMove);
                  hero.removeEventListener('pointerleave', resetPointer);
                };
              }
            } else {
              reveal(heroTargets);
              heroEntranceComplete = true;
              syncHeroFloatingMotion();
            }

            revealTargets.forEach((element) => {
              gsap.to(element, {
                autoAlpha: 1,
                y: 0,
                duration: 1.15,
                delay: revealDelay(element),
                ease: 'power3.out',
                immediateRender: false,
                onComplete: () => reveal([element]),
                scrollTrigger: {
                  trigger: element,
                  start: () =>
                    element.dataset.revealStart || revealStart(element),
                  once: true,
                  invalidateOnRefresh: true,
                },
              });
            });

            const aboutShipMotion = gsap.matchMedia();
            const aboutSection = root.querySelector<HTMLElement>('#about');
            const aboutShip =
              aboutSection?.querySelector<HTMLElement>('[data-about-ship]');
            const aboutArtwork =
              aboutSection?.querySelector<HTMLElement>('.about-artwork');
            if (aboutSection && aboutShip && aboutArtwork) {
              const rtl = document.documentElement.dir === 'rtl';
              const addShipEntrance = () => {
                gsap.set(aboutShip, { xPercent: rtl ? 100 : -100 });
                const shipTween = gsap.to(aboutShip, {
                  xPercent: 0,
                  duration: 1,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: aboutSection,
                    start: 'top bottom',
                    end: 'bottom bottom',
                    scrub: 2,
                    invalidateOnRefresh: true,
                  },
                });
                aboutShip.dataset.aboutShipReady = 'true';

                return () => {
                  shipTween.scrollTrigger?.kill();
                  shipTween.kill();
                  delete aboutShip.dataset.aboutShipReady;
                };
              };

              aboutShipMotion.add(
                '(prefers-reduced-motion: no-preference)',
                addShipEntrance,
              );
            }
            return () => {
              aboutShipMotion.revert();
            };
          }, root);

          scheduleRefresh();
          return () => {
            active = false;
            if (refreshFrame) cancelAnimationFrame(refreshFrame);
            removeHeroPointerListeners?.();
            removeHeroFloatObserver?.();
            document.removeEventListener('load', refreshForImage, true);
            document.removeEventListener('error', refreshForImage, true);
            window.removeEventListener('resize', scheduleRefresh);
            if (lenisScrollToTop === scrollToTop) lenisScrollToTop = null;
            context.revert();
            ctaRouteSection?.removeAttribute('data-route-motion-ready');
            ctaRouteSection?.classList.remove('is-revealing-footer');
            partnerTrack?.style.removeProperty('transform');
            unsubscribeLenis();
            gsap.ticker.remove(tick);
            gsap.ticker.lagSmoothing(500, 33);
            lenis.destroy();
          };
        });
        motionMedia.add('(prefers-reduced-motion: reduce)', () => {
          showStaticContent(root);
        });
        cleanup = () => motionMedia.revert();
      })
      .catch(() => {
        if (!cancelled) showStaticContent();
      });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);
  return null;
}
