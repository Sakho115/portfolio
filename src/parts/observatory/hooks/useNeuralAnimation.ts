import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  CLOUD_SEED,
  OBSERVATORY_MOOD,
  REGION_ID,
  type ObservatoryState,
  type RegionCode,
} from '../lib/config';
import { computeHopDistances, pickCascadeSeeds, type Adjacency } from '../lib/neuralCloud';
import { makeRng } from '../lib/random';
import { createSharedUniforms, type SharedUniforms } from '../lib/uniforms';

const MAX_DELTA = 0.05;

interface AnimationOptions {
  adjacency: Adjacency;
  regionSeeds: Record<RegionCode, number[]>;
  eyeRimSeeds: number[];
  hops: Float32Array;
  syncHops: () => void;
  stateMode: ObservatoryState;
  selectedPlanetId: string | null;
  cascadeTriggerNonce: number;
  reducedMotion: boolean;
}

const PLANET_REGION_MAP: Record<string, RegionCode> = {
  blackwall: REGION_ID.BLACKWALL,
  trace: REGION_ID.TRACE,
  phantom: REGION_ID.PHANTOM,
  mirror: REGION_ID.MIRROR,
};

/**
 * Shared animation clock & topological cascade director for THE NEURAL COSMOS.
 * Triggers cascades starting near the crown + eye rims whenever a Project Planet is selected.
 */
export function useNeuralAnimation({
  adjacency,
  regionSeeds,
  eyeRimSeeds,
  hops,
  syncHops,
  stateMode,
  selectedPlanetId,
  cascadeTriggerNonce,
  reducedMotion,
}: AnimationOptions): SharedUniforms {
  const uniforms = useMemo(() => createSharedUniforms(), []);
  const cascadeRng = useMemo(() => makeRng(CLOUD_SEED ^ 0x5bf03635), []);

  const elapsed = useRef(0);
  const sinceCascade = useRef(0);

  const activeTargetRegion = useMemo<number>(() => {
    if (stateMode === 'CROWN_ACTIVATION') return REGION_ID.CROWN;
    if (stateMode === 'PROJECT_FOCUS' && selectedPlanetId) {
      return PLANET_REGION_MAP[selectedPlanetId] ?? REGION_ID.CROWN;
    }
    return -1.0;
  }, [stateMode, selectedPlanetId]);

  const reseedCascade = useCallback(
    (preferCrownAndEyes: boolean) => {
      if (adjacency.length === 0) return;

      let seeds: number[] = [];
      if (preferCrownAndEyes || stateMode === 'CROWN_ACTIVATION') {
        // Crown cascades + orbital eye rim awakening on project gaze lock
        const crownSeeds = pickCascadeSeeds(
          cascadeRng,
          adjacency,
          3,
          regionSeeds[REGION_ID.CROWN]
        );
        const eyeSeeds =
          stateMode === 'PROJECT_FOCUS' && eyeRimSeeds.length > 0
            ? pickCascadeSeeds(cascadeRng, adjacency, 2, eyeRimSeeds)
            : [];
        seeds = [...crownSeeds, ...eyeSeeds];
      } else {
        seeds = pickCascadeSeeds(cascadeRng, adjacency, OBSERVATORY_MOOD.cascade.seedCount);
      }

      computeHopDistances(adjacency, seeds, hops);
      syncHops();
      sinceCascade.current = 0;
    },
    [adjacency, regionSeeds, eyeRimSeeds, stateMode, cascadeRng, hops, syncHops]
  );

  useEffect(() => {
    const igniteCrown =
      stateMode === 'CROWN_ACTIVATION' || stateMode === 'PROJECT_FOCUS';
    reseedCascade(igniteCrown);
  }, [reseedCascade, cascadeTriggerNonce, stateMode, selectedPlanetId]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, MAX_DELTA);

    uniforms.uAspect.value = state.size.width / Math.max(state.size.height, 1);
    uniforms.uPointer.value.copy(state.pointer);

    const wantsHighlight = activeTargetRegion >= 0 ? 1.0 : 0.0;
    const lerpRate = reducedMotion ? 1.0 : Math.min(1.0, dt * 4.2);

    if (activeTargetRegion >= 0) {
      uniforms.uActiveRegion.value = activeTargetRegion;
    }
    uniforms.uRegionMix.value += (wantsHighlight - uniforms.uRegionMix.value) * lerpRate;
    if (wantsHighlight === 0 && uniforms.uRegionMix.value < 0.01) {
      uniforms.uActiveRegion.value = -1.0;
    }

    const wantsCrownPulse =
      stateMode === 'CROWN_ACTIVATION' || stateMode === 'PROJECT_FOCUS' ? 1.0 : 0.0;
    uniforms.uCrownPulse.value += (wantsCrownPulse - uniforms.uCrownPulse.value) * lerpRate;

    const wantsEyeGlow = stateMode === 'PROJECT_FOCUS' && selectedPlanetId ? 1.0 : 0.0;
    uniforms.uEyeGlow.value += (wantsEyeGlow - uniforms.uEyeGlow.value) * lerpRate;

    const crownBob = reducedMotion ? 0 : Math.sin(elapsed.current * 0.9) * 0.008;
    const crownLift = uniforms.uCrownPulse.value * 0.022;
    uniforms.uCrownOffset.value.set(0, crownBob + crownLift, 0);

    uniforms.uDriftAmp.value = reducedMotion ? 0 : OBSERVATORY_MOOD.drift.amplitude;
    uniforms.uCascadeBrightness.value = reducedMotion
      ? 0.25
      : OBSERVATORY_MOOD.cascade.brightness;
    uniforms.uPointerAttraction.value = reducedMotion
      ? 0
      : OBSERVATORY_MOOD.pointer.attraction;
    uniforms.uPointerBrightness.value = reducedMotion
      ? 0
      : OBSERVATORY_MOOD.pointer.brightness;

    if (reducedMotion) return;

    elapsed.current += dt;
    uniforms.uTime.value = elapsed.current;

    sinceCascade.current += dt;
    const interval =
      stateMode === 'CROWN_ACTIVATION' ||
      stateMode === 'NEURAL_CASCADE' ||
      stateMode === 'PROJECT_FOCUS'
        ? OBSERVATORY_MOOD.cascade.interval * 0.62
        : OBSERVATORY_MOOD.cascade.interval;
    if (sinceCascade.current >= interval) {
      reseedCascade(stateMode === 'CROWN_ACTIVATION' || stateMode === 'PROJECT_FOCUS');
    }
    uniforms.uCascadeTime.value = sinceCascade.current;
  });

  return uniforms;
}
