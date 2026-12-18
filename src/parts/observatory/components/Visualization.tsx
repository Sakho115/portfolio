import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useQualityTier } from '@/shared/performance/QualityTierContext';
import {
  disposeObservatoryAssets,
  loadObservatoryAssets,
  type ObservatoryAssetBundle,
} from '../assets/assetSpec';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import {
  CAMERA_CONFIG,
  OBSERVATORY_COLORS,
  RENDER_CONFIG,
  resolveDensityProfile,
  type ObservatoryState,
} from '../lib/config';
import { DeepStarfield } from './DeepStarfield';
import { NebulaBackdrop } from './NebulaBackdrop';
import { NeuralScene } from './NeuralScene';
import { ObservatoryFallback } from './ObservatoryFallback';

const LazyPostProcessing = React.lazy(() => import('./PostProcessing'));

/** Silent rolling FPS watchdog stepping down DPR/postprocessing under sustained GPU saturation. */
function AdaptiveFpsGuard({
  enabled,
  onThrottle,
}: {
  enabled: boolean;
  onThrottle: () => void;
}) {
  const framesRef = useRef(0);
  const deltaSumRef = useRef(0);
  const lowWindowsRef = useRef(0);
  const triggeredRef = useRef(false);

  useFrame((state, delta) => {
    if (!enabled || triggeredRef.current || state.clock.elapsedTime < 4.5) return;
    const clamped = Math.min(delta, 0.25);
    framesRef.current += 1;
    deltaSumRef.current += clamped;

    if (framesRef.current >= 90) {
      const avgDelta = deltaSumRef.current / framesRef.current;
      framesRef.current = 0;
      deltaSumRef.current = 0;
      if (avgDelta > 0.041) {
        lowWindowsRef.current += 1;
        if (lowWindowsRef.current >= 2) {
          triggeredRef.current = true;
          onThrottle();
        }
      } else {
        lowWindowsRef.current = 0;
      }
    }
  });

  return null;
}

export interface VisualizationProps {
  stateMode: ObservatoryState;
  selectedPlanetId: string | null;
  hoveredPlanetId: string | null;
  cascadeTriggerNonce: number;
  onSelectPlanet: (projectId: string) => void;
  onHoverPlanet: (projectId: string | null) => void;
}

/**
 * Lazy-loaded R3F stage for THE NEURAL COSMOS Solar System.
 * Retains hidden skull & crown GLBs for geometric surface sampling only —
 * renders zero solid bone or solid crown meshes.
 */
export const Visualization: React.FC<VisualizationProps> = ({
  stateMode,
  selectedPlanetId,
  hoveredPlanetId,
  cascadeTriggerNonce,
  onSelectPlanet,
  onHoverPlanet,
}) => {
  const container = useRef<HTMLDivElement | null>(null);
  const {
    effectiveTier,
    allowWebGL,
    allowPostprocessing,
    isCompactViewport,
    isTouchViewport,
    maxDpr,
  } = useQualityTier();
  const { reducedMotion, visible } = useMotionPreferences(container);

  const [assets, setAssets] = useState<ObservatoryAssetBundle | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const [fpsThrottled, setFpsThrottled] = useState(false);
  const glDomRef = useRef<HTMLCanvasElement | null>(null);

  const densityProfile = useMemo(() => {
    const base = resolveDensityProfile(effectiveTier, isCompactViewport);
    if (!fpsThrottled) return base;
    return {
      ...base,
      allowPostprocessing: false,
    };
  }, [effectiveTier, isCompactViewport, fpsThrottled]);

  useEffect(() => {
    if (!allowWebGL) return;
    const controller = new AbortController();
    let loadedBundle: ObservatoryAssetBundle | null = null;

    loadObservatoryAssets(controller.signal)
      .then((bundle) => {
        if (controller.signal.aborted) {
          disposeObservatoryAssets(bundle);
          return;
        }
        loadedBundle = bundle;
        setAssets(bundle);
        setLoadError(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        console.error('[NeuralCosmos] Failed loading skull/crown GLB reference:', err);
        setLoadError(true);
      });

    return () => {
      controller.abort();
      disposeObservatoryAssets(loadedBundle);
    };
  }, [allowWebGL]);

  const handleCanvasCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      setIsCanvasReady(true);
      gl.toneMapping = THREE.ACESFilmicToneMapping;
      gl.toneMappingExposure = 1.05;
      glDomRef.current = gl.domElement;
    },
    []
  );

  useEffect(() => {
    const domEl = glDomRef.current;
    if (!domEl) return;
    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => setContextLost(false);
    domEl.addEventListener('webglcontextlost', onLost);
    domEl.addEventListener('webglcontextrestored', onRestored);
    return () => {
      domEl.removeEventListener('webglcontextlost', onLost);
      domEl.removeEventListener('webglcontextrestored', onRestored);
    };
  }, [isCanvasReady]);

  if (!allowWebGL || contextLost) {
    return (
      <ObservatoryFallback
        reason="unavailable"
        selectedPlanetId={selectedPlanetId}
        stateMode={stateMode}
      />
    );
  }

  if (loadError) {
    return (
      <ObservatoryFallback
        reason="error"
        selectedPlanetId={selectedPlanetId}
        stateMode={stateMode}
      />
    );
  }

  const cameraPosition = isCompactViewport
    ? CAMERA_CONFIG.mobilePosition
    : CAMERA_CONFIG.desktopPosition;
  const frameloop = !visible ? 'never' : reducedMotion ? 'demand' : 'always';
  const effectiveDpr: [number, number] = fpsThrottled
    ? [Math.min(maxDpr[0], 1), Math.min(maxDpr[1], 1.15)]
    : maxDpr;
  const showPost =
    allowPostprocessing &&
    densityProfile.allowPostprocessing &&
    !fpsThrottled &&
    !isTouchViewport;

  return (
    <div
      ref={container}
      className="relative w-full h-full bg-[#09090B] overflow-hidden select-none"
    >
      {!assets && (
        <div className="absolute inset-0 z-10">
          <ObservatoryFallback
            reason="loading"
            selectedPlanetId={selectedPlanetId}
            stateMode={stateMode}
          />
        </div>
      )}

      {assets && (
        <Canvas
          camera={{ position: cameraPosition, fov: CAMERA_CONFIG.fov }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: isCompactViewport ? 'default' : 'high-performance',
          }}
          dpr={effectiveDpr}
          frameloop={frameloop}
          onCreated={handleCanvasCreated}
          style={{ touchAction: 'none' }}
          className={`w-full h-full transition-opacity duration-700 ${
            isCanvasReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <AdaptiveFpsGuard
            enabled={!reducedMotion && visible && !fpsThrottled}
            onThrottle={() => setFpsThrottled(true)}
          />
          <color attach="background" args={[OBSERVATORY_COLORS.obsidian]} />
          <fog
            attach="fog"
            args={[OBSERVATORY_COLORS.fog, RENDER_CONFIG.fogNear, RENDER_CONFIG.fogFar]}
          />

          <NebulaBackdrop reducedMotion={reducedMotion} />
          <DeepStarfield count={densityProfile.starCount} reducedMotion={reducedMotion} />

          <NeuralScene
            assets={assets}
            densityProfile={densityProfile}
            stateMode={stateMode}
            selectedPlanetId={selectedPlanetId}
            hoveredPlanetId={hoveredPlanetId}
            cascadeTriggerNonce={cascadeTriggerNonce}
            reducedMotion={reducedMotion}
            onSelectPlanet={onSelectPlanet}
            onHoverPlanet={onHoverPlanet}
          />

          <OrbitControls
            target={CAMERA_CONFIG.target}
            enableZoom
            enablePan={false}
            enableRotate
            zoomSpeed={isTouchViewport ? 0.6 : 0.85}
            rotateSpeed={isTouchViewport ? 0.45 : CAMERA_CONFIG.rotateSpeed}
            minDistance={CAMERA_CONFIG.minDistance}
            maxDistance={CAMERA_CONFIG.maxDistance}
            enableDamping
            dampingFactor={CAMERA_CONFIG.dampingFactor}
            minPolarAngle={Math.PI * 0.14}
            maxPolarAngle={Math.PI * 0.72}
            touches={{
              ONE: THREE.TOUCH.ROTATE,
              TWO: THREE.TOUCH.DOLLY_ROTATE,
            }}
          />

          {showPost && (
            <Suspense fallback={null}>
              <LazyPostProcessing />
            </Suspense>
          )}
        </Canvas>
      )}
    </div>
  );
};

export default Visualization;
