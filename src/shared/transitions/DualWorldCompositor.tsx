import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useExperienceStore } from '../state/experienceStore';
import { buildBurnField, BurnFieldData, MASK_HEIGHT, MASK_WIDTH, paintBurnFrame } from './burnFieldGenerator';
import { GlslTransitionCanvas } from './GlslTransitionCanvas';

export interface DualWorldCompositorProps {
  sourceLayer: React.ReactNode;
  targetLayer: React.ReactNode;
}

/**
 * DualWorldCompositor — "THE WORLD BENEATH"
 * Simultaneously mounts:
 * - BOTTOM LAYER (`z-0`): Target World ALREADY LIVE underneath before reveal begins
 * - TOP LAYER (`z-20`): Source World frozen at exact scroll position, carved open organically
 * - GLSL SHADER RIM (`z-[25]`): Crisp GPU FBM flame / ash dissolution shader (fallback to 2D Canvas on LOW/non-WebGL)
 */
export const DualWorldCompositor: React.FC<DualWorldCompositorProps> = ({
  sourceLayer,
  targetLayer,
}) => {
  const visualStyle = useExperienceStore((s) => s.transitionVisualStyle);
  const originX = useExperienceStore((s) => s.transitionOriginX);
  const originY = useExperienceStore((s) => s.transitionOriginY);
  const capturedScrollY = useExperienceStore((s) => s.capturedScrollY);
  const prefersReducedMotion = useExperienceStore((s) => s.prefersReducedMotion);
  const effectiveTier = useExperienceStore((s) => s.effectiveTier);
  const webglSupported = useExperienceStore((s) => s.webglSupported);

  const [webglFallback, setWebglFallback] = useState(false);
  const handleWebglUnavailable = useCallback(() => setWebglFallback(true), []);

  const topLayerRef = useRef<HTMLDivElement | null>(null);
  const edgeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const flareRef = useRef<HTMLDivElement | null>(null);

  const kind = visualStyle === 'ash-dissolve' ? 'ash-dissolve' : 'burn';
  const useGlslRim =
    !prefersReducedMotion &&
    webglSupported &&
    !webglFallback &&
    (effectiveTier === 'HIGH' || effectiveTier === 'MEDIUM');

  const field: BurnFieldData = useMemo(
    () => buildBurnField(originX, originY, kind, kind === 'burn' ? 115 : 229),
    [originX, originY, kind]
  );

  useEffect(() => {
    const topEl = topLayerRef.current;
    if (!topEl) return;

    if (prefersReducedMotion) {
      let raf = 0;
      const syncFade = () => {
        const p = useExperienceStore.getState().transitionProgress;
        topEl.style.opacity = String(Math.max(0, 1 - p));
        if (useExperienceStore.getState().transitionActive) {
          raf = requestAnimationFrame(syncFade);
        }
      };
      raf = requestAnimationFrame(syncFade);
      return () => cancelAnimationFrame(raf);
    }

    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = MASK_WIDTH;
    maskCanvas.height = MASK_HEIGHT;
    const maskCtx = maskCanvas.getContext('2d');
    if (!maskCtx) return;

    const edgeCanvas = !useGlslRim ? edgeCanvasRef.current : null;
    const edgeCtx = edgeCanvas ? edgeCanvas.getContext('2d') : null;
    if (edgeCanvas) {
      edgeCanvas.width = MASK_WIDTH;
      edgeCanvas.height = MASK_HEIGHT;
    }

    const maskImg = maskCtx.createImageData(MASK_WIDTH, MASK_HEIGHT);
    const edgeImg = edgeCtx ? edgeCtx.createImageData(MASK_WIDTH, MASK_HEIGHT) : null;

    topEl.style.webkitMaskSize = '100% 100%';
    topEl.style.maskSize = '100% 100%';
    topEl.style.webkitMaskRepeat = 'no-repeat';
    topEl.style.maskRepeat = 'no-repeat';

    let lastRenderedProgress = -1;
    let rafId = 0;

    const renderLoop = () => {
      const state = useExperienceStore.getState();
      const p = state.transitionProgress;

      if (Math.abs(p - lastRenderedProgress) > 0.002) {
        lastRenderedProgress = p;
        paintBurnFrame(field, p, maskImg.data, edgeImg ? edgeImg.data : null);

        maskCtx.putImageData(maskImg, 0, 0);
        if (edgeCtx && edgeImg) {
          edgeCtx.putImageData(edgeImg, 0, 0);
        }

        const dataUrl = maskCanvas.toDataURL('image/png');
        const maskUrl = `url(${dataUrl})`;
        topEl.style.webkitMaskImage = maskUrl;
        topEl.style.maskImage = maskUrl;

        // Heat shimmer / thermal color shift along receding boundary
        if (kind === 'ash-dissolve') {
          topEl.style.filter = `brightness(${Math.max(0.55, 1 - p * 0.45).toFixed(2)})`;
        } else {
          topEl.style.filter = 'none';
        }

        if (flareRef.current) {
          flareRef.current.style.opacity = String(state.blueFlareIntensity);
        }
      }

      if (state.transitionActive) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      topEl.style.webkitMaskImage = '';
      topEl.style.maskImage = '';
      topEl.style.filter = '';
      topEl.style.opacity = '';
    };
  }, [field, kind, useGlslRim, prefersReducedMotion]);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
      {/* BOTTOM LAYER: Target World already live beneath from frame 0 */}
      <div className="relative z-0 min-h-[100dvh] w-full">{targetLayer}</div>

      {/* TOP LAYER: Source World locked at current scroll position */}
      <div
        ref={topLayerRef}
        aria-hidden="true"
        className="fixed inset-0 z-20 overflow-hidden pointer-events-none select-none will-change-[mask-image,opacity]"
      >
        <div
          className="w-full"
          style={{ transform: `translate3d(0, -${capturedScrollY}px, 0)` }}
        >
          {sourceLayer}
        </div>
      </div>

      {/* HARDWARE GLSL SHADER RIM (HIGH/MEDIUM) OR 2D CANVAS FALLBACK (LOW/MOBILE) */}
      {useGlslRim ? (
        <GlslTransitionCanvas
          field={field}
          kind={kind}
          originX={originX}
          originY={originY}
          onWebglUnavailable={handleWebglUnavailable}
        />
      ) : (
        !prefersReducedMotion && (
          <canvas
            ref={edgeCanvasRef}
            aria-hidden="true"
            className="fixed inset-0 z-[25] w-full h-full pointer-events-none"
            style={{
              filter: kind === 'burn' ? 'blur(1.5px) contrast(1.15)' : 'blur(1px)',
            }}
          />
        )
      )}

      {/* SUBTLE DELAYED BLUE-FLAME PINPOINT SPARK ON SKELETON EMERGENCE */}
      {kind === 'burn' && !useGlslRim && !prefersReducedMotion && (
        <div
          ref={flareRef}
          aria-hidden="true"
          className="fixed inset-0 z-30 pointer-events-none opacity-0"
          style={{
            background:
              'radial-gradient(circle at 68% 34%, rgba(56, 189, 248, 0.24) 0%, rgba(168, 40, 43, 0.08) 18%, transparent 45%)',
          }}
        />
      )}
    </div>
  );
};
