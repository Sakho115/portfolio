import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAccessibility } from '../a11y/AccessibilityContext';
import { PART1_ASSETS } from '../assets/AssetLoader';
import { audioDirector } from '../audio/AudioDirector';
import { useExperienceStore } from '../state/experienceStore';
import type { WorldMode } from '../world/WorldModeController';

export type TransitionPreset =
  | 'human-to-skeleton'
  | 'skeleton-to-human'
  | 'enter-human'
  | 'enter-skeleton'
  | 'enter-video'
  | 'world-switch';

export type TransitionVisualStyle = 'burn' | 'ash-dissolve' | 'veil';

export type TransitionPhase = 'idle' | 'ink-spread' | 'morph' | 'settle';

export interface TriggerTransitionOptions {
  originX?: number;
  originY?: number;
  sourceWorld?: WorldMode;
  targetWorld?: WorldMode;
  capturedScrollY?: number;
  onMidpoint?: () => void;
  onComplete?: () => void;
}

interface TransitionEngineContextType {
  isActive: boolean;
  preset: TransitionPreset | null;
  visualStyle: TransitionVisualStyle;
  phase: TransitionPhase;
  triggerTransition: (
    preset: TransitionPreset,
    options?: TriggerTransitionOptions
  ) => void;
}

const TransitionEngineContext = createContext<TransitionEngineContextType | undefined>(undefined);

/**
 * Determine distinct emotional visual metaphor for any transition request:
 * - human-to-skeleton -> 'burn' (Human World organically burns away revealing Skeleton World underneath)
 * - skeleton-to-human -> 'ash-dissolve' (Skeleton World disintegrates into bone ash & petals revealing Human World)
 * - enter-* -> 'veil' (cinematic crimson/parchment/obsidian threshold veil)
 */
function resolveVisualStyle(
  preset: TransitionPreset,
  sourceWorld?: WorldMode,
  targetWorld?: WorldMode
): TransitionVisualStyle {
  if (preset === 'human-to-skeleton') return 'burn';
  if (preset === 'skeleton-to-human') return 'ash-dissolve';
  if (preset === 'world-switch') {
    if (sourceWorld === 'human' && targetWorld === 'skeleton') return 'burn';
    if (sourceWorld === 'skeleton' && targetWorld === 'human') return 'ash-dissolve';
  }
  return 'veil';
}

export const TransitionEngineProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { prefersReducedMotion } = useAccessibility();
  const [isActive, setIsActive] = useState(false);
  const [preset, setPreset] = useState<TransitionPreset | null>(null);
  const [visualStyle, setVisualStyle] = useState<TransitionVisualStyle>('veil');
  const [phase, setPhase] = useState<TransitionPhase>('idle');
  const tweenRef = useRef<gsap.core.Timeline | null>(null);

  const cleanupTween = useCallback(() => {
    if (tweenRef.current) {
      tweenRef.current.kill();
      tweenRef.current = null;
    }
  }, []);

  useEffect(() => cleanupTween, [cleanupTween]);

  const triggerTransition = useCallback(
    (nextPreset: TransitionPreset, options: TriggerTransitionOptions = {}) => {
      cleanupTween();

      const style = resolveVisualStyle(nextPreset, options.sourceWorld, options.targetWorld);
      const isCompositorDual = style === 'burn' || style === 'ash-dissolve';
      if (isCompositorDual) {
        audioDirector.playTransitionCue(style);
      }
      const originX = options.originX ?? 0.5;
      const originY = options.originY ?? 0.48;
      const capturedScrollY =
        options.capturedScrollY ?? (typeof window !== 'undefined' ? window.scrollY : 0);

      setPreset(nextPreset);
      setVisualStyle(style);
      setIsActive(true);
      setPhase('ink-spread');

      useExperienceStore.getState().setTransitionState({
        transitionActive: true,
        transitionPreset: nextPreset,
        transitionVisualStyle: style,
        transitionPhase: 'ink-spread',
        transitionProgress: 0,
        transitionOriginX: originX,
        transitionOriginY: originY,
        sourceWorld: options.sourceWorld ?? null,
        targetWorld: options.targetWorld ?? null,
        capturedScrollY,
        blueFlareIntensity: 0,
        petalWindForce: 0,
      });

      if (prefersReducedMotion) {
        const proxy = { p: 0 };
        let midFired = false;
        tweenRef.current = gsap.timeline().to(proxy, {
          p: 1,
          duration: 0.34,
          ease: 'power1.inOut',
          onUpdate: () => {
            useExperienceStore.getState().setTransitionState({ transitionProgress: proxy.p });
            if (!midFired && proxy.p >= 0.5) {
              midFired = true;
              setPhase('settle');
              options.onMidpoint?.();
            }
          },
          onComplete: () => {
            setIsActive(false);
            setPhase('idle');
            setPreset(null);
            setVisualStyle('veil');
            useExperienceStore.getState().setTransitionState({
              transitionActive: false,
              transitionPreset: null,
              transitionVisualStyle: 'veil',
              transitionPhase: 'idle',
              transitionProgress: 0,
              sourceWorld: null,
              targetWorld: null,
              blueFlareIntensity: 0,
              petalWindForce: 0,
            });
            options.onComplete?.();
          },
        });
        return;
      }

      const durationSec =
        style === 'burn'
          ? 2.55
          : style === 'ash-dissolve'
          ? 2.25
          : nextPreset === 'enter-video'
          ? 0.65
          : 0.92;

      const windSign = style === 'ash-dissolve' || nextPreset === 'enter-human' ? -1 : 1;
      const proxy = { progress: 0 };
      let midFired = false;
      let morphSet = false;
      let settleSet = false;

      // Dual-layer compositor swaps at start (bottom target world mounts immediately underneath!)
      // Single-layer veils swap at midpoint (p = 0.5) while veiled
      if (isCompositorDual && options.sourceWorld && options.targetWorld) {
        // Defer midpoint slightly until p >= 0.02 so both layers mount coherently on first painted frame
      }

      const tl = gsap.timeline();
      tl.to(proxy, {
        progress: 1,
        duration: durationSec,
        ease: style === 'burn' ? 'power1.inOut' : 'power2.inOut',
        onUpdate: () => {
          const p = proxy.progress;
          const windBell = Math.sin(p * Math.PI);
          const windForce = windSign * windBell * (isCompositorDual ? 2.3 : 1.2);

          // Delayed subtle #38BDF8 pinpoint blue-flame flare strictly as Skeleton emerges near finish
          const blueFlare =
            style === 'burn' && p > 0.68
              ? Math.sin(Math.min(1, (p - 0.68) / 0.28) * Math.PI)
              : 0;

          if (!morphSet && p >= 0.14) {
            morphSet = true;
            setPhase('morph');
          }

          if (!midFired && ((isCompositorDual && p >= 0.02) || (!isCompositorDual && p >= 0.5))) {
            midFired = true;
            options.onMidpoint?.();
          }

          if (!settleSet && p >= 0.8) {
            settleSet = true;
            setPhase('settle');
          }

          useExperienceStore.getState().setTransitionState({
            transitionProgress: p,
            petalWindForce: windForce,
            blueFlareIntensity: blueFlare,
            transitionPhase: settleSet ? 'settle' : morphSet ? 'morph' : 'ink-spread',
          });
        },
        onComplete: () => {
          setIsActive(false);
          setPhase('idle');
          setPreset(null);
          setVisualStyle('veil');
          useExperienceStore.getState().setTransitionState({
            transitionActive: false,
            transitionPreset: null,
            transitionVisualStyle: 'veil',
            transitionPhase: 'idle',
            transitionProgress: 0,
            sourceWorld: null,
            targetWorld: null,
            blueFlareIntensity: 0,
            petalWindForce: 0,
          });
          options.onComplete?.();
        },
      });

      tweenRef.current = tl;
    },
    [cleanupTween, prefersReducedMotion]
  );

  // Only render VeilBackdrop for single-layer presets ('veil' style);
  // Dual-world transitions ('burn' & 'ash-dissolve') render inside DualWorldCompositor seamlessly.
  const showSingleVeil =
    isActive && preset && visualStyle === 'veil';

  return (
    <TransitionEngineContext.Provider
      value={{ isActive, preset, visualStyle, phase, triggerTransition }}
    >
      {children}

      {showSingleVeil && (
        <VeilTransitionOverlay
          preset={preset}
          phase={phase}
          prefersReducedMotion={prefersReducedMotion}
        />
      )}
    </TransitionEngineContext.Provider>
  );
};

const VeilTransitionOverlay: React.FC<{
  preset: TransitionPreset;
  phase: TransitionPhase;
  prefersReducedMotion: boolean;
}> = ({ preset, phase, prefersReducedMotion }) => {
  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-50 pointer-events-none transition-opacity duration-300"
        style={{
          backgroundColor: preset === 'enter-human' ? '#F9F4E9' : '#0B0B0B',
          opacity: phase === 'settle' ? 0 : 0.94,
        }}
      />
    );
  }

  const isEnteringHuman = preset === 'enter-human';
  const isEnteringVideo = preset === 'enter-video';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none transition-opacity duration-500 ease-cinematic"
      style={{
        opacity: phase === 'settle' ? 0 : 1,
        background: isEnteringVideo
          ? 'radial-gradient(circle at center, rgba(122, 30, 32, 0.35) 0%, #050506 72%)'
          : isEnteringHuman
          ? 'radial-gradient(circle at center, rgba(232, 219, 199, 0.96) 0%, #F9F4E9 70%)'
          : 'radial-gradient(circle at center, rgba(122, 30, 32, 0.45) 0%, rgba(11, 11, 11, 0.97) 75%)',
      }}
    >
      {preset === 'enter-skeleton' && phase === 'morph' && (
        <img
          src={PART1_ASSETS.artwork.darkRuinsBackdrop.src}
          alt=""
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
        />
      )}
    </div>
  );
};

export const useTransitionEngine = (): TransitionEngineContextType => {
  const ctx = useContext(TransitionEngineContext);
  if (!ctx) {
    throw new Error('useTransitionEngine must be used within TransitionEngineProvider');
  }
  return ctx;
};
