import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useAccessibility } from '../a11y/AccessibilityContext';
import { useResponsive } from '../responsive/useResponsive';
import { AdaptiveProfile, QualityTier, useExperienceStore } from '../state/experienceStore';

export type { AdaptiveProfile, QualityTier };

export interface QualityTierProfile {
  tier: QualityTier;
  effectiveTier: QualityTier;
  adaptiveProfile: AdaptiveProfile;
  petalCount: number;
  allowWebGL: boolean;
  allowWebGL2: boolean;
  allowShaders: boolean;
  allowPostprocessing: boolean;
  allowLenis: boolean;
  allowParallax: boolean;
  isTouchViewport: boolean;
  isCompactViewport: boolean;
  maxDpr: [number, number];
  isTabHidden: boolean;
}

interface HardwareCapabilities {
  webglSupported: boolean;
  webgl2Supported: boolean;
  saveData: boolean;
  cores: number;
  memoryGb: number;
  looksLowEndGpu: boolean;
}

const QualityTierContext = createContext<QualityTierProfile | undefined>(undefined);

function probeHardwareCapabilities(isCompactViewport: boolean): HardwareCapabilities {
  if (typeof window === 'undefined') {
    return {
      webglSupported: false,
      webgl2Supported: false,
      saveData: false,
      cores: 4,
      memoryGb: 4,
      looksLowEndGpu: true,
    };
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  const saveData = Boolean(nav.connection?.saveData);
  const cores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency > 0
    ? nav.hardwareConcurrency
    : 4;
  // iOS Safari & Firefox omit navigator.deviceMemory; avoid penalizing capable phones by assuming 4GB default
  const memoryGb = typeof nav.deviceMemory === 'number' && nav.deviceMemory > 0
    ? nav.deviceMemory
    : isCompactViewport
    ? 4
    : 8;

  let webglSupported = false;
  let webgl2Supported = false;
  let looksLowEndGpu = false;

  try {
    const canvas = document.createElement('canvas');
    let gl: WebGL2RenderingContext | WebGLRenderingContext | null = null;

    if ('WebGL2RenderingContext' in window) {
      gl = canvas.getContext('webgl2') as WebGL2RenderingContext | null;
      if (gl) webgl2Supported = true;
    }

    if (!gl && 'WebGLRenderingContext' in window) {
      gl = (canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    }

    if (gl) {
      webglSupported = true;
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
      const maxTex = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096);

      if (
        maxTex < 2048 ||
        (/SwiftShader|llvmpipe|Software|GMA|PowerVR SGX|Mali-4/i.test(renderer) && cores <= 4) ||
        (/Intel.*HD|UHD/i.test(renderer) && !isCompactViewport && cores <= 4)
      ) {
        looksLowEndGpu = true;
      }

      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    // Graceful fallback if WebGL introspection is blocked
  }

  return {
    webglSupported,
    webgl2Supported,
    saveData,
    cores,
    memoryGb,
    looksLowEndGpu,
  };
}

function classifyHardwareTier(
  isCompactViewport: boolean,
  caps: HardwareCapabilities,
  webglActive: boolean
): QualityTier {
  if (typeof window === 'undefined') return 'LOW';
  if (caps.saveData || !webglActive || !caps.webglSupported) return 'LOW';
  if (caps.cores <= 2 && caps.memoryGb <= 2) return 'LOW';

  if (isCompactViewport) {
    // Capable mobile devices / tablets keep full mobile 3D; mid-range use Mobile Balanced
    if (!caps.looksLowEndGpu && caps.webgl2Supported && caps.cores >= 6 && caps.memoryGb >= 4) {
      return 'HIGH';
    }
    return 'MEDIUM';
  }

  if (caps.looksLowEndGpu || caps.cores <= 4 || caps.memoryGb <= 4) {
    return 'MEDIUM';
  }
  return 'HIGH';
}

export const QualityTierProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { prefersReducedMotion } = useAccessibility();
  const { isMobile, isTablet, isTouchDevice, windowWidth } = useResponsive();
  const isCompactViewport = isMobile || isTablet || windowWidth < 1024;
  const isTouchViewport = isTouchDevice || isCompactViewport;

  const [caps] = useState<HardwareCapabilities>(() =>
    probeHardwareCapabilities(isCompactViewport)
  );
  const [isTabHidden, setIsTabHidden] = useState<boolean>(
    typeof document !== 'undefined' ? document.hidden : false
  );

  const webglContextLost = useExperienceStore((s) => s.webglContextLost);

  useEffect(() => {
    const onVisibility = () => {
      const hidden = document.hidden;
      setIsTabHidden(hidden);
      useExperienceStore.getState().setTabHidden(hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const hardwareTier = useMemo(
    () => classifyHardwareTier(isCompactViewport, caps, !webglContextLost),
    [isCompactViewport, caps, webglContextLost]
  );

  const effectiveTier: QualityTier = useMemo(() => {
    if (prefersReducedMotion || webglContextLost) return 'LOW';
    return hardwareTier;
  }, [prefersReducedMotion, webglContextLost, hardwareTier]);

  const adaptiveProfile: AdaptiveProfile = useMemo(() => {
    if (isCompactViewport) {
      if (effectiveTier === 'LOW') return 'mobile-low';
      if (effectiveTier === 'MEDIUM') return 'mobile-balanced';
      return 'mobile-high';
    }
    if (effectiveTier === 'LOW') return 'desktop-low';
    if (effectiveTier === 'MEDIUM') return 'desktop-medium';
    return 'desktop-high';
  }, [isCompactViewport, effectiveTier]);

  useEffect(() => {
    useExperienceStore.getState().setQualityInfo({
      qualityTier: hardwareTier,
      effectiveTier,
      adaptiveProfile,
      prefersReducedMotion,
      webglSupported: caps.webglSupported && !webglContextLost,
      webgl2Supported: caps.webgl2Supported && !webglContextLost,
      isTouchViewport,
    });
  }, [
    hardwareTier,
    effectiveTier,
    adaptiveProfile,
    prefersReducedMotion,
    caps.webglSupported,
    caps.webgl2Supported,
    webglContextLost,
    isTouchViewport,
  ]);

  const profile = useMemo<QualityTierProfile>(() => {
    const allowWebGL =
      !prefersReducedMotion &&
      caps.webglSupported &&
      !webglContextLost &&
      effectiveTier !== 'LOW';

    const allowWebGL2 = allowWebGL && caps.webgl2Supported;

    const petalCountByProfile: Record<AdaptiveProfile, number> = {
      'desktop-high': 36,
      'desktop-medium': 24,
      'desktop-low': 10,
      'mobile-high': 16,
      'mobile-balanced': 10,
      'mobile-low': 4,
    };

    const maxDpr: [number, number] =
      adaptiveProfile === 'desktop-high'
        ? [1, 1.5]
        : adaptiveProfile === 'mobile-high'
        ? [1, 1.35]
        : [1, 1];

    return {
      tier: hardwareTier,
      effectiveTier,
      adaptiveProfile,
      petalCount: prefersReducedMotion ? 0 : petalCountByProfile[adaptiveProfile],
      allowWebGL,
      allowWebGL2,
      allowShaders: allowWebGL,
      // Heavy Bloom FBO postprocessing reserved for desktop HIGH hardware
      allowPostprocessing: allowWebGL && adaptiveProfile === 'desktop-high',
      // Native scrolling always preserved cleanly on touch, mobile, and tablet viewports
      allowLenis: !prefersReducedMotion && !isTouchViewport && effectiveTier !== 'LOW',
      // Desktop pointer parallax disabled cleanly on coarse touch/mobile screens
      allowParallax: !prefersReducedMotion && !isTouchViewport && effectiveTier !== 'LOW',
      isTouchViewport,
      isCompactViewport,
      maxDpr,
      isTabHidden,
    };
  }, [
    prefersReducedMotion,
    caps.webglSupported,
    caps.webgl2Supported,
    webglContextLost,
    effectiveTier,
    hardwareTier,
    adaptiveProfile,
    isTouchViewport,
    isCompactViewport,
    isTabHidden,
  ]);

  return <QualityTierContext.Provider value={profile}>{children}</QualityTierContext.Provider>;
};

export function useQualityTier(): QualityTierProfile {
  const ctx = useContext(QualityTierContext);
  if (!ctx) {
    throw new Error('useQualityTier must be used within QualityTierProvider');
  }
  return ctx;
}
