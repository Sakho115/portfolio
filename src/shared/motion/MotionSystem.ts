import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import type LenisType from 'lenis';
import { useAccessibility } from '../a11y/AccessibilityContext';
import { useQualityTier } from '../performance/QualityTierContext';
import { useExperienceStore } from '../state/experienceStore';

/**
 * SAKHO115 Cinematic Motion System
 * Zero-re-render pointer parallax via GSAP quickTo, synchronized Lenis smooth scrolling,
 * and accessibility-first animation timing primitives.
 */

export const MOTION_TIMING = {
  fast: 300,
  standard: 500,
  cinematic: 700,
  transitionHumanToSkeleton: 1950,
  transitionWorldEnter: 950,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
} as const;

export const LANDING_REVEAL_DELAYS = {
  parchment: 0,
  texture: 150,
  thorns: 350,
  roses: 620,
  skeleton: 900,
  brandTitle: 1220,
  subtitle: 1500,
  portfolioTag: 1750,
  cta: 2020,
} as const;

export interface RevealPresetOptions {
  delayMs?: number;
  durationMs?: number;
  translateY?: number;
  scale?: number;
}

export function getRevealStyle(
  isVisible: boolean,
  prefersReducedMotion: boolean,
  options: RevealPresetOptions = {}
): React.CSSProperties {
  const {
    delayMs = 0,
    durationMs = MOTION_TIMING.cinematic,
    translateY = 14,
    scale = 1,
  } = options;

  if (prefersReducedMotion) {
    return {
      opacity: isVisible ? 1 : 0,
      transition: 'opacity 250ms ease',
    };
  }

  return {
    opacity: isVisible ? 1 : 0,
    transform: isVisible
      ? 'translate3d(0, 0, 0) scale(1)'
      : `translate3d(0, ${translateY}px, 0) scale(${scale})`,
    transition: `opacity ${durationMs}ms ${MOTION_TIMING.easing} ${delayMs}ms, transform ${durationMs}ms ${MOTION_TIMING.easing} ${delayMs}ms`,
    willChange: isVisible ? 'auto' : 'opacity, transform',
  };
}

export interface ParallaxLayerSpec {
  ref: React.RefObject<HTMLElement | null>;
  strengthX: number;
  strengthY: number;
}

/**
 * Zero-re-render multi-plane parallax controller powered by gsap.quickTo.
 * Automatically disables on mobile/tablet (<1024px), LOW tiers, or prefers-reduced-motion.
 */
export function useDepthParallax(
  layers: ParallaxLayerSpec[],
  disabled = false
): { isEnabled: boolean } {
  const { prefersReducedMotion } = useAccessibility();
  const { allowParallax } = useQualityTier();
  const isEnabled = !disabled && !prefersReducedMotion && allowParallax;

  useEffect(() => {
    const validLayers = layers.filter((l) => l.ref.current !== null);
    if (!isEnabled || validLayers.length === 0) {
      validLayers.forEach((l) => {
        if (l.ref.current) {
          gsap.set(l.ref.current, { x: 0, y: 0 });
        }
      });
      return;
    }

    const controllers = validLayers.map((layer) => ({
      strengthX: layer.strengthX,
      strengthY: layer.strengthY,
      xTo: gsap.quickTo(layer.ref.current!, 'x', { duration: 0.75, ease: 'power3.out' }),
      yTo: gsap.quickTo(layer.ref.current!, 'y', { duration: 0.75, ease: 'power3.out' }),
    }));

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      controllers.forEach((ctrl) => {
        ctrl.xTo(nx * ctrl.strengthX);
        ctrl.yTo(ny * ctrl.strengthY);
      });
    };

    const handlePointerLeave = () => {
      controllers.forEach((ctrl) => {
        ctrl.xTo(0);
        ctrl.yTo(0);
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      validLayers.forEach((l) => {
        if (l.ref.current) gsap.killTweensOf(l.ref.current);
      });
    };
  }, [isEnabled, layers]);

  return { isEnabled };
}

/**
 * Synchronized Lenis + GSAP ScrollTrigger driver for Part 2 (Human World) & Part 3 (Skeleton World).
 * Automatically falls back to native scroll on mobile touch devices, LOW hardware tiers,
 * or when prefers-reduced-motion is active.
 */
export function useSmoothScroll(disabled = false) {
  const { prefersReducedMotion } = useAccessibility();
  const { allowLenis } = useQualityTier();
  const lenisRef = useRef<LenisType | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    let cancelled = false;
    let tickFn: ((time: number) => void) | null = null;
    let onLenisScroll: ((args: { progress: number; velocity: number }) => void) | null = null;
    let refreshTimer = 0;

    const scheduleRefresh = () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        if (cancelled) return;
        void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          ScrollTrigger.refresh();
        });
      }, 180);
    };

    window.addEventListener('orientationchange', scheduleRefresh, { passive: true });
    window.addEventListener('resize', scheduleRefresh, { passive: true });
    window.addEventListener('load', scheduleRefresh, { passive: true });

    if (disabled || !allowLenis || prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      html.classList.remove('lenis', 'lenis-smooth');

      const onNativeScroll = () => {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        useExperienceStore.getState().setScrollState(progress, 0);
      };
      if (!disabled) {
        window.addEventListener('scroll', onNativeScroll, { passive: true });
        onNativeScroll();
        scheduleRefresh();
      }
      return () => {
        cancelled = true;
        if (refreshTimer) window.clearTimeout(refreshTimer);
        window.removeEventListener('orientationchange', scheduleRefresh);
        window.removeEventListener('resize', scheduleRefresh);
        window.removeEventListener('load', scheduleRefresh);
        window.removeEventListener('scroll', onNativeScroll);
      };
    }

    void Promise.all([import('lenis'), import('gsap/ScrollTrigger')]).then(
      ([{ default: LenisCtor }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const lenis = new LenisCtor({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          touchMultiplier: 1,
        });
        lenisRef.current = lenis;

        onLenisScroll = ({ progress, velocity }) => {
          ScrollTrigger.update();
          useExperienceStore.getState().setScrollState(progress || 0, velocity || 0);
        };
        lenis.on('scroll', onLenisScroll);

        tickFn = (time: number) => {
          lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickFn);
        gsap.ticker.lagSmoothing(0);
        scheduleRefresh();
      }
    );

    return () => {
      cancelled = true;
      if (refreshTimer) window.clearTimeout(refreshTimer);
      window.removeEventListener('orientationchange', scheduleRefresh);
      window.removeEventListener('resize', scheduleRefresh);
      window.removeEventListener('load', scheduleRefresh);
      if (tickFn) gsap.ticker.remove(tickFn);
      if (lenisRef.current && onLenisScroll) {
        lenisRef.current.off('scroll', onLenisScroll);
      }
      lenisRef.current?.destroy();
      lenisRef.current = null;
      html.classList.remove('lenis', 'lenis-smooth');
    };
  }, [disabled, allowLenis, prefersReducedMotion]);

  const scrollToElement = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;

      if (prefersReducedMotion) {
        el.scrollIntoView({ behavior: 'auto' });
        return;
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -72, duration: 0.95 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [prefersReducedMotion]
  );

  return { scrollToElement };
}
