'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

type GlobeSceneProps = {
  active: boolean;
  reducedMotion: boolean;
  onReady: () => void;
  onError: () => void;
};

const NetworkGlobeScene = dynamic<GlobeSceneProps>(
  () =>
    import('./network-globe-scene').then((module) => module.NetworkGlobeScene),
  { ssr: false },
);

type ErrorBoundaryProps = { children: ReactNode; onError: () => void };
type ErrorBoundaryState = { failed: boolean };

class GlobeErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function supportsWebGL2() {
  const canvas = document.createElement('canvas');
  let context: WebGL2RenderingContext | null = null;

  try {
    context = canvas.getContext('webgl2');
  } catch {
    return false;
  }

  if (!context) return false;
  context.getExtension('WEBGL_lose_context')?.loseContext();
  return true;
}

function prefersStaticGlobe() {
  const device = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };

  return Boolean(
    device.connection?.saveData ||
    (device.deviceMemory && device.deviceMemory <= 2) ||
    (device.hardwareConcurrency && device.hardwareConcurrency <= 2),
  );
}

export function NetworkGlobe({ ariaLabel }: { ariaLabel: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [globeStatus, setGlobeStatus] = useState<
    'checking' | 'supported' | 'unavailable' | 'failed'
  >('checking');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    const updateMotionPreference = () =>
      setReducedMotion(motionPreference.matches);
    updateMotionPreference();
    motionPreference.addEventListener('change', updateMotionPreference);

    if (!('IntersectionObserver' in window)) {
      setNear(true);
      setVisible(true);
      return () =>
        motionPreference.removeEventListener('change', updateMotionPreference);
    }

    const proximityObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          proximityObserver.disconnect();
        }
      },
      { rootMargin: '1800px 0px' },
    );
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });

    proximityObserver.observe(stage);
    visibilityObserver.observe(stage);

    return () => {
      proximityObserver.disconnect();
      visibilityObserver.disconnect();
      motionPreference.removeEventListener('change', updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    if (!near) return;
    if (prefersStaticGlobe() || !supportsWebGL2()) {
      setGlobeStatus('unavailable');
      return;
    }
    setGlobeStatus('supported');
  }, [near]);

  const markReady = useCallback(() => {
    setReady(true);
  }, []);
  const markFailed = useCallback(() => {
    setReady(false);
    setGlobeStatus('failed');
  }, []);

  const showFallback =
    globeStatus === 'unavailable' || globeStatus === 'failed';

  return (
    <div
      ref={stageRef}
      className="network-visual"
      role="img"
      aria-label={ariaLabel}
      data-globe-ready={ready ? 'true' : undefined}
    >
      {showFallback && (
        <Image
          className="network-globe-fallback"
          src="/assets/images/network.svg"
          alt=""
          fill
          sizes="(max-width: 767px) 92vw, 48vw"
        />
      )}
      {near && globeStatus === 'supported' && (
        <GlobeErrorBoundary onError={markFailed}>
          <NetworkGlobeScene
            active={visible || !ready}
            reducedMotion={reducedMotion}
            onReady={markReady}
            onError={markFailed}
          />
        </GlobeErrorBoundary>
      )}
    </div>
  );
}
