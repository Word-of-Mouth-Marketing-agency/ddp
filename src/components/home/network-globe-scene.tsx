'use client';

import { OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { MeshPhongMaterial } from 'three';
import ThreeGlobe from 'three-globe';

const cairo = { lat: 30.0444, lng: 31.2357 };
// Destinations are illustrative visual examples, not confirmed DDP shipping lanes.
const destinations = [
  { name: 'London', lat: 51.5072, lng: -0.1276 },
  { name: 'Dubai', lat: 25.2048, lng: 55.2708 },
  { name: 'Singapore', lat: 1.3521, lng: 103.8198 },
  { name: 'New York', lat: 40.7128, lng: -74.006 },
];
const routeColor = '#D52031';
const markerLocations = [cairo, ...destinations];
const routeData = destinations.map((destination) => ({
  startLat: cairo.lat,
  startLng: cairo.lng,
  endLat: destination.lat,
  endLng: destination.lng,
}));

type GlobeFeatureCollection = {
  features?: Array<{ geometry?: { type?: string; coordinates?: unknown } }>;
};

type SceneProps = {
  active: boolean;
  reducedMotion: boolean;
  onReady: () => void;
  onError: () => void;
};

function GlobeControls({
  globe,
  active,
  reducedMotion,
}: {
  globe: ThreeGlobe;
  active: boolean;
  reducedMotion: boolean;
}) {
  const [dragging, setDragging] = useState(false);

  useFrame((_, delta) => {
    if (active && !reducedMotion && !dragging) {
      globe.rotation.y += delta * 0.045;
    }
  });

  useEffect(() => {
    if (!active || reducedMotion || dragging) {
      globe.pauseAnimation();
    } else {
      globe.resumeAnimation();
    }
    return () => {
      globe.pauseAnimation();
    };
  }, [active, dragging, globe, reducedMotion]);

  return (
    <OrbitControls
      makeDefault
      enabled={active}
      enableDamping
      dampingFactor={0.08}
      enablePan={false}
      enableZoom={false}
      rotateSpeed={0.42}
      onStart={() => {
        setDragging(true);
        globe.pauseAnimation();
      }}
      onEnd={() => setDragging(false)}
    />
  );
}

export function NetworkGlobeScene({
  active,
  reducedMotion,
  onReady,
  onError,
}: SceneProps) {
  const [globe, setGlobe] = useState<ThreeGlobe | null>(null);

  useEffect(() => {
    let readyFrame = 0;
    let disposed = false;
    const instance = new ThreeGlobe({
      waitForGlobeReady: false,
      animateIn: false,
    });
    const globeMaterial = new MeshPhongMaterial({
      color: '#1B242B',
      emissive: '#080D11',
      emissiveIntensity: 0.22,
      specular: '#343C45',
      shininess: 7,
    });

    instance
      .showGlobe(true)
      .showGraticules(false)
      .showAtmosphere(true)
      .atmosphereColor('#4B4C5E')
      .atmosphereAltitude(0.075)
      .globeMaterial(globeMaterial)
      .hexPolygonColor(() => '#6F707E')
      .hexPolygonAltitude(() => 0.003)
      .hexPolygonResolution(() => (window.innerWidth < 640 ? 2 : 3))
      .hexPolygonMargin(() => 0.17)
      .hexPolygonUseDots(false)
      .hexPolygonsTransitionDuration(0)
      .arcsData(routeData)
      .arcStartLat('startLat')
      .arcStartLng('startLng')
      .arcEndLat('endLat')
      .arcEndLng('endLng')
      .arcAltitude(0.19)
      .arcColor(() => routeColor)
      .arcStroke(null)
      .arcDashLength(0.2)
      .arcDashGap(0.11)
      .arcDashAnimateTime(reducedMotion ? 0 : 3900)
      .pointsData(markerLocations)
      .pointLat('lat')
      .pointLng('lng')
      .pointColor(() => routeColor)
      .pointAltitude(() => 0.008)
      .pointRadius(() => 0.48)
      .pointsMerge(true)
      .ringsData(reducedMotion ? [] : markerLocations)
      .ringLat('lat')
      .ringLng('lng')
      .ringColor(() => routeColor)
      .ringAltitude(() => 0.008)
      .ringMaxRadius(() => 2.1)
      .ringPropagationSpeed(() => 0.72)
      .ringRepeatPeriod(() => 3100)
      .ringResolution(32);

    const egypt = instance.getCoords(cairo.lat, cairo.lng);
    instance.rotation.y = -Math.atan2(egypt.x, egypt.z);
    instance.pauseAnimation();
    setGlobe(instance);

    void fetch('/assets/3d/world-countries.geojson')
      .then((response) => {
        if (!response.ok)
          throw new Error('Country map data could not be loaded.');
        return response.json() as Promise<GlobeFeatureCollection>;
      })
      .then((collection) => {
        if (disposed) return;
        const features = collection.features;
        if (!Array.isArray(features) || features.length === 0) {
          throw new Error('Country map data is empty.');
        }
        instance.hexPolygonsData(features);
        readyFrame = window.requestAnimationFrame(() => {
          if (!disposed) onReady();
        });
      })
      .catch(() => {
        if (!disposed) onError();
      });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(readyFrame);
      instance.pauseAnimation();
      instance._destructor();
      instance.traverse((object) => {
        const disposable = object as typeof object & {
          geometry?: { dispose: () => void };
          material?: { dispose: () => void } | Array<{ dispose: () => void }>;
        };
        disposable.geometry?.dispose();
        if (disposable.material) {
          const materials = Array.isArray(disposable.material)
            ? disposable.material
            : [disposable.material];
          materials.forEach((material) => material.dispose());
        }
      });
      globeMaterial.dispose();
    };
  }, [onError, onReady, reducedMotion]);

  return (
    <Canvas
      className="network-globe-canvas"
      aria-hidden="true"
      frameloop={active ? (reducedMotion ? 'demand' : 'always') : 'never'}
      dpr={[1, 1.35]}
      camera={{ position: [0, 0, 355], fov: 38, near: 1, far: 650 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <ambientLight intensity={1.45} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} color="#E8EDF0" />
      {globe && (
        <>
          <primitive object={globe} dispose={null} />
          <GlobeControls
            globe={globe}
            active={active}
            reducedMotion={reducedMotion}
          />
        </>
      )}
    </Canvas>
  );
}
