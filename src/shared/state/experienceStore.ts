import { create } from 'zustand';
import type { WorldMode } from '../world/WorldModeController';
import type { TransitionPreset, TransitionPhase, TransitionVisualStyle } from '../transitions/TransitionEngine';

export type QualityTier = 'HIGH' | 'MEDIUM' | 'LOW' | 'MOBILE';

export type AdaptiveProfile =
  | 'desktop-high'
  | 'desktop-medium'
  | 'desktop-low'
  | 'mobile-high'
  | 'mobile-balanced'
  | 'mobile-low';

interface ExperienceState {
  worldMode: WorldMode;
  qualityTier: QualityTier;
  effectiveTier: QualityTier;
  adaptiveProfile: AdaptiveProfile;
  prefersReducedMotion: boolean;
  isTabHidden: boolean;
  webglSupported: boolean;
  webgl2Supported: boolean;
  webglContextLost: boolean;
  isTouchViewport: boolean;

  // Dual-world transition & compositor state (read transiently via getState() at 60fps)
  transitionActive: boolean;
  transitionPreset: TransitionPreset | null;
  transitionVisualStyle: TransitionVisualStyle;
  transitionPhase: TransitionPhase;
  transitionProgress: number; // 0..1 continuous timeline
  transitionOriginX: number; // 0..1 normalized viewport anchor
  transitionOriginY: number; // 0..1 normalized viewport anchor
  sourceWorld: WorldMode | null;
  targetWorld: WorldMode | null;
  capturedScrollY: number;
  blueFlareIntensity: number; // 0..1 pinpoint Skeleton emergence spark near finish
  petalWindForce: number; // -2.5..+2.5 atmospheric wind burst
  scrollProgress: number;
  scrollVelocity: number;

  // Actions
  setWorldMode: (mode: WorldMode) => void;
  setQualityInfo: (info: {
    qualityTier: QualityTier;
    effectiveTier: QualityTier;
    adaptiveProfile: AdaptiveProfile;
    prefersReducedMotion: boolean;
    webglSupported: boolean;
    webgl2Supported: boolean;
    isTouchViewport: boolean;
  }) => void;
  setTabHidden: (hidden: boolean) => void;
  markWebglContextLost: () => void;
  setTransitionState: (patch: {
    transitionActive?: boolean;
    transitionPreset?: TransitionPreset | null;
    transitionVisualStyle?: TransitionVisualStyle;
    transitionPhase?: TransitionPhase;
    transitionProgress?: number;
    transitionOriginX?: number;
    transitionOriginY?: number;
    sourceWorld?: WorldMode | null;
    targetWorld?: WorldMode | null;
    capturedScrollY?: number;
    blueFlareIntensity?: number;
    petalWindForce?: number;
  }) => void;
  setScrollState: (progress: number, velocity: number) => void;
}

/**
 * Unified transient experience state bridging DOM compositor layers, GLSL shaders,
 * FallingPetals/Embers, Lenis scroll, and R3F scenes without 60fps React re-renders.
 */
export const useExperienceStore = create<ExperienceState>((set) => ({
  worldMode: 'human',
  qualityTier: 'MEDIUM',
  effectiveTier: 'MEDIUM',
  adaptiveProfile: 'desktop-medium',
  prefersReducedMotion: false,
  isTabHidden: false,
  webglSupported: true,
  webgl2Supported: true,
  webglContextLost: false,
  isTouchViewport: false,

  transitionActive: false,
  transitionPreset: null,
  transitionVisualStyle: 'veil',
  transitionPhase: 'idle',
  transitionProgress: 0,
  transitionOriginX: 0.5,
  transitionOriginY: 0.45,
  sourceWorld: null,
  targetWorld: null,
  capturedScrollY: 0,
  blueFlareIntensity: 0,
  petalWindForce: 0,
  scrollProgress: 0,
  scrollVelocity: 0,

  setWorldMode: (worldMode) => set({ worldMode }),
  setQualityInfo: (info) => set(info),
  setTabHidden: (isTabHidden) => set({ isTabHidden }),
  markWebglContextLost: () => set({ webglContextLost: true, webglSupported: false }),
  setTransitionState: (patch) => set(patch),
  setScrollState: (scrollProgress, scrollVelocity) => set({ scrollProgress, scrollVelocity }),
}));
