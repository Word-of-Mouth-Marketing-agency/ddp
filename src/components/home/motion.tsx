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
  scope
    .querySelectorAll<HTMLElement>('[data-network-stat-value]')
    .forEach((element) => {
      element.textContent =
        element.dataset.networkStatValue ?? element.textContent;
    });
}

export function HomeMotion() {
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

          let finalCtaSection: HTMLElement | null = null;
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

            const networkStats = root.querySelector<HTMLElement>(
              '[data-network-stats]',
            );
            const networkCounters = networkStats
              ? gsap.utils.toArray<HTMLElement>(
                  '[data-network-stat-value]',
                  networkStats,
                )
              : [];
            if (networkStats && networkCounters.length > 0) {
              ScrollTrigger.create({
                trigger: networkStats,
                start: 'top bottom',
                once: true,
                onEnter: () => {
                  networkCounters.forEach((element) => {
                    const target = Number(element.dataset.networkStatValue);
                    if (!Number.isFinite(target)) return;

                    const count = { value: 0 };
                    element.textContent = '0';
                    gsap.to(count, {
                      value: target,
                      duration: 1.8,
                      ease: 'power2.out',
                      onUpdate: () => {
                        element.textContent = String(Math.round(count.value));
                      },
                      onComplete: () => {
                        element.textContent = String(target);
                      },
                    });
                  });
                },
              });
            }

            finalCtaSection = root.querySelector<HTMLElement>('.final-cta');
            const footerRevealMedia = gsap.matchMedia();
            if (finalCtaSection) {
              footerRevealMedia.add(
                '(min-width: 1441px) and (min-height: 901px) and (prefers-reduced-motion: no-preference)',
                () => {
                  const revealTrigger = ScrollTrigger.create({
                    trigger: finalCtaSection,
                    start: 'top bottom',
                    end: 'bottom top',
                    onToggle: (trigger) => {
                      finalCtaSection?.classList.toggle(
                        'is-revealing-footer',
                        trigger.isActive,
                      );
                    },
                  });
                  return () => {
                    revealTrigger.kill();
                    finalCtaSection?.classList.remove('is-revealing-footer');
                  };
                },
              );
            }

            const hero = root.querySelector<HTMLElement>('[data-hero-root]');
            const heroDescription = hero?.querySelector<HTMLElement>(
              '[data-hero-description]',
            );
            const heroActions = gsap.utils.toArray<HTMLElement>(
              '[data-hero-animated]:not([data-hero-line]):not([data-hero-description])',
              hero,
            );
            const shouldAnimateHeroEntrance = Boolean(
              window.scrollY < 100 &&
              !window.location.hash &&
              heroTargets.length,
            );

            if (shouldAnimateHeroEntrance) {
              const entrance = gsap.timeline({
                onComplete: () => {
                  reveal(heroTargets);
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
            } else {
              reveal(heroTargets);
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

            const aboutAircraftMotion = gsap.matchMedia();
            const aboutSection = root.querySelector<HTMLElement>('#about');
            const aboutAircraft = aboutSection?.querySelector<HTMLElement>(
              '[data-about-aircraft]',
            );
            const aboutArtwork =
              aboutSection?.querySelector<HTMLElement>('.about-artwork');
            if (aboutSection && aboutAircraft && aboutArtwork) {
              const getAircraftMetrics = () => {
                const runwayHeight = aboutArtwork.clientHeight;
                const aircraftHeight = aboutAircraft.clientHeight;
                const aircraftWidth = aboutAircraft.clientWidth;
                const image =
                  aboutAircraft.querySelector<HTMLImageElement>('img');
                const imageHeightRatio =
                  image?.naturalWidth && image.naturalHeight
                    ? image.naturalHeight / image.naturalWidth
                    : 1216 / 1294;
                const imageHeight = Math.min(
                  aircraftHeight,
                  aircraftWidth * imageHeightRatio,
                );
                return {
                  imageHeight,
                  imageTopInset: (aircraftHeight - imageHeight) / 2,
                  aircraftTopInset: aboutAircraft.offsetTop,
                  runwayHeight,
                };
              };
              const getAircraftStartY = () => {
                const {
                  aircraftTopInset,
                  imageHeight,
                  imageTopInset,
                  runwayHeight,
                } = getAircraftMetrics();
                return (
                  runwayHeight -
                  imageHeight * 0.22 -
                  aircraftTopInset -
                  imageTopInset
                );
              };
              const getAircraftEndY = () => {
                const {
                  aircraftTopInset,
                  imageHeight,
                  imageTopInset,
                  runwayHeight,
                } = getAircraftMetrics();
                return (
                  -aircraftTopInset -
                  imageTopInset -
                  imageHeight -
                  runwayHeight * 0.05
                );
              };
              const addAircraftTakeoff = () => {
                const aircraftTween = gsap.fromTo(
                  aboutAircraft,
                  { y: getAircraftStartY },
                  {
                    y: getAircraftEndY,
                    duration: 1,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: aboutArtwork,
                      start: 'top bottom',
                      end: 'bottom top',
                      scrub: true,
                      invalidateOnRefresh: true,
                    },
                  },
                );
                aboutAircraft.dataset.aboutAircraftReady = 'true';

                return () => {
                  aircraftTween.scrollTrigger?.kill();
                  aircraftTween.kill();
                  delete aboutAircraft.dataset.aboutAircraftReady;
                };
              };

              aboutAircraftMotion.add(
                '(prefers-reduced-motion: no-preference)',
                addAircraftTakeoff,
              );
            }
            return () => {
              footerRevealMedia.revert();
              aboutAircraftMotion.revert();
            };
          }, root);

          scheduleRefresh();
          return () => {
            active = false;
            if (refreshFrame) cancelAnimationFrame(refreshFrame);
            document.removeEventListener('load', refreshForImage, true);
            document.removeEventListener('error', refreshForImage, true);
            window.removeEventListener('resize', scheduleRefresh);
            if (lenisScrollToTop === scrollToTop) lenisScrollToTop = null;
            context.revert();
            finalCtaSection?.classList.remove('is-revealing-footer');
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
