import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ObservatoryAssetBundle } from '../assets/assetSpec';
import {
  PROJECT_PLANETS,
  type ObservatoryDensityProfile,
  type ObservatoryState,
} from '../lib/config';
import { useNeuralAnimation } from '../hooks/useNeuralAnimation';
import { useNeuralGeometry } from '../hooks/useNeuralGeometry';
import { NeuralConnections } from './NeuralConnections';
import { NeuralGlobe } from './NeuralGlobe';
import { NeuralPoints } from './NeuralPoints';
import { OrbitRingSystem } from './OrbitRingSystem';
import { SignalConduitBeam } from './SignalConduitBeam';

interface NeuralSceneProps {
  assets: ObservatoryAssetBundle;
  densityProfile: ObservatoryDensityProfile;
  stateMode: ObservatoryState;
  selectedPlanetId: string | null;
  hoveredPlanetId: string | null;
  cascadeTriggerNonce: number;
  reducedMotion: boolean;
  onSelectPlanet: (projectId: string) => void;
  onHoverPlanet: (projectId: string | null) => void;
}

const EMPTY_HOPS = new Float32Array(0);
const EMPTY_ADJ: number[][] = [];
const EMPTY_SEEDS = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [] };
const EMPTY_EYE_SEEDS: number[] = [];
const NOOP = () => undefined;

const _gazeEuler = new THREE.Euler(0, 0, 0, 'YXZ');
const _targetQuat = new THREE.Quaternion();
const _deltaPos = new THREE.Vector3();

/**
 * THE NEURAL COSMOS Central Scene Graph:
 * - Zero opaque bone or solid crown geometry: renders pure node & filament topology.
 * - Orbits 12 Project NeuralGlobes across three inclined tiers around the skull sun.
 * - Uses smooth quaternion SLERP on `skullPivotRef` so the crowned skull physically turns
 *   to look directly at any selected orbiting project while igniting its eye-socket network.
 */
export function NeuralScene({
  assets,
  densityProfile,
  stateMode,
  selectedPlanetId,
  hoveredPlanetId,
  cascadeTriggerNonce,
  reducedMotion,
  onSelectPlanet,
  onHoverPlanet,
}: NeuralSceneProps) {
  const skullPivotRef = useRef<THREE.Group | null>(null);
  const planetPositionsRef = useRef<Record<string, THREE.Vector3>>({});

  const geometryBundle = useNeuralGeometry(assets, densityProfile);

  const uniforms = useNeuralAnimation({
    adjacency: geometryBundle?.adjacency ?? EMPTY_ADJ,
    regionSeeds: geometryBundle?.regionSeeds ?? EMPTY_SEEDS,
    eyeRimSeeds: geometryBundle?.eyeRimSeeds ?? EMPTY_EYE_SEEDS,
    hops: geometryBundle?.hops ?? EMPTY_HOPS,
    syncHops: geometryBundle?.syncHops ?? NOOP,
    stateMode,
    selectedPlanetId,
    cascadeTriggerNonce,
    reducedMotion,
  });

  useFrame((state, delta) => {
    const skullGroup = skullPivotRef.current;
    if (!skullGroup) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Gentle vertical float around cosmic center
    skullGroup.position.y = reducedMotion ? 0 : Math.sin(t * 0.58) * 0.038;

    const slerpFactor = reducedMotion ? 1.0 : Math.min(1.0, dt * 3.4);
    const targetWorld =
      selectedPlanetId ? planetPositionsRef.current[selectedPlanetId] : null;

    if (targetWorld) {
      // Smoothly orient skull +Z frontal face directly toward selected orbiting planet
      _deltaPos.subVectors(targetWorld, skullGroup.position);
      const horizDist = Math.max(Math.hypot(_deltaPos.x, _deltaPos.z), 0.001);
      const yaw = Math.atan2(_deltaPos.x, _deltaPos.z);
      const pitch = THREE.MathUtils.clamp(-Math.atan2(_deltaPos.y, horizDist), -0.36, 0.36);

      _gazeEuler.set(pitch, yaw, 0, 'YXZ');
      _targetQuat.setFromEuler(_gazeEuler);
      skullGroup.quaternion.slerp(_targetQuat, slerpFactor);
    } else {
      // Return smoothly to composed neutral poise + subtle idle drift & pointer curiosity
      const idleYaw = reducedMotion ? 0 : Math.sin(t * 0.24) * 0.14 + state.pointer.x * 0.10;
      const idlePitch = reducedMotion ? 0.03 : 0.04 - state.pointer.y * 0.06;
      _gazeEuler.set(idlePitch, idleYaw, 0, 'YXZ');
      _targetQuat.setFromEuler(_gazeEuler);
      skullGroup.quaternion.slerp(_targetQuat, reducedMotion ? 1.0 : Math.min(1.0, dt * 2.2));
    }
  });

  if (!geometryBundle) return null;

  const selectedOrbit = selectedPlanetId
    ? PROJECT_PLANETS.find((p) => p.projectId === selectedPlanetId)?.orbit ?? null
    : null;

  return (
    <group name="the-neural-cosmos">
      {/* Central Crowned Node-Only Skull Sun — Turns via Quaternion SLERP to Gaze at Selected Globe */}
      <group ref={skullPivotRef} name="node-only-crowned-skull" position={[0, 0, 0]}>
        <NeuralConnections geometry={geometryBundle.linesGeometry} uniforms={uniforms} />
        <NeuralPoints geometry={geometryBundle.pointsGeometry} uniforms={uniforms} />
      </group>

      {/* Delicate Orbital Trajectories & Secondary Cosmic Streams */}
      <OrbitRingSystem
        isMobile={densityProfile.isMobileLayout}
        orbitalParticleCount={densityProfile.orbitalParticleCount}
        activeOrbit={selectedOrbit}
        reducedMotion={reducedMotion}
      />

      {/* 12 Orbiting SAKHO115 Project Neural Worlds */}
      <group name="project-solar-system">
        {PROJECT_PLANETS.map((spec, idx) => (
          <NeuralGlobe
            key={spec.projectId}
            spec={spec}
            index={idx}
            isMobile={densityProfile.isMobileLayout}
            isSelected={selectedPlanetId === spec.projectId}
            hasSelection={Boolean(selectedPlanetId)}
            isHovered={hoveredPlanetId === spec.projectId}
            reducedMotion={reducedMotion}
            planetPositionsRef={planetPositionsRef}
            onSelect={onSelectPlanet}
            onHover={onHoverPlanet}
          />
        ))}
      </group>

      {/* Dynamic Multi-Strand Conduit from Skull Brow to Selected Globe */}
      <SignalConduitBeam
        selectedPlanetId={selectedPlanetId}
        skullPivotRef={skullPivotRef}
        planetPositionsRef={planetPositionsRef}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
