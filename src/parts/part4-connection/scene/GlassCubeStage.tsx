import React, { useRef, useState } from 'react';
import { Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react';
import type { AdaptiveProfile, QualityTier } from '@/shared/performance/QualityTierContext';
import { GlassCube, type GlassCubeHandle } from '../components/GlassCube';
import { EquilibriumCubeFallback } from '../components/EquilibriumCubeFallback';

export type ConvergencePoleFocus = 'human' | 'equilibrium' | 'skeleton';

export interface GlassCubeStageProps {
  focusPole: ConvergencePoleFocus;
  effectiveTier: QualityTier;
  adaptiveProfile?: AdaptiveProfile;
  maxDpr?: [number, number];
  isCompactViewport?: boolean;
  prefersReducedMotion: boolean;
}

const POLE_SPECTRA: Record<
  ConvergencePoleFocus,
  {
    lightColors: [string, string, string, string];
    glassColor: string;
    clarity: number;
    glow: number;
    shadow: number;
    shadowTint: number;
    registerLabel: string;
  }
> = {
  human: {
    lightColors: ['#B37A3A', '#D9A76A', '#EFE0C4', '#FCF8EF'],
    glassColor: '#FAF4EA',
    clarity: 0.54,
    glow: 1.68,
    shadow: 1.0,
    shadowTint: 0.72,
    registerLabel: 'Warm Sunlight · Ivory Register',
  },
  equilibrium: {
    lightColors: ['#7A1E20', '#C48B45', '#E5C697', '#FAF3E6'],
    glassColor: '#F5EFE3',
    clarity: 0.45,
    glow: 1.88,
    shadow: 1.08,
    shadowTint: 0.8,
    registerLabel: '8-Cell Counter-Turn · Poised Balance',
  },
  skeleton: {
    lightColors: ['#5E1216', '#8C1D24', '#C47B48', '#EBD5B8'],
    glassColor: '#F0E6D8',
    clarity: 0.38,
    glow: 2.12,
    shadow: 1.15,
    shadowTint: 0.88,
    registerLabel: 'Crimson Core · Internal Tension',
  },
};

/**
 * Architectural gallery installation wrapping the custom WebGL 2 GlassCube.
 * Dynamically imported only when Human World approaches #connection so Three.js
 * stays isolated to Skeleton World.
 */
const GlassCubeStage: React.FC<GlassCubeStageProps> = ({
  focusPole,
  effectiveTier,
  adaptiveProfile = 'desktop-high',
  maxDpr = [1, 1.5],
  isCompactViewport = false,
  prefersReducedMotion,
}) => {
  const cubeRef = useRef<GlassCubeHandle | null>(null);
  const [autoMotion, setAutoMotion] = useState(true);
  const [contextUnavailable, setContextUnavailable] = useState(false);

  if (contextUnavailable) {
    return (
      <EquilibriumCubeFallback
        focusPole={focusPole}
        reducedMotion={prefersReducedMotion}
      />
    );
  }

  const spectrum = POLE_SPECTRA[focusPole];
  const isAutoplayActive = autoMotion && !prefersReducedMotion;
  const initialQuality =
    adaptiveProfile === 'mobile-balanced'
      ? 0.72
      : adaptiveProfile === 'mobile-high' || effectiveTier === 'MEDIUM'
      ? 0.85
      : 1;

  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[470px] select-none touch-pan-y">
      {/* Subtle engraved architectural measurement overlay */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="pointer-events-none absolute inset-0 z-10 w-full h-full opacity-55"
        fill="none"
      >
        <circle
          cx="250"
          cy="250"
          r="214"
          stroke="#8B6B57"
          strokeOpacity="0.22"
          strokeWidth="0.75"
          strokeDasharray="3 9"
        />
        <circle
          cx="250"
          cy="250"
          r="192"
          stroke="#C48B45"
          strokeOpacity="0.16"
          strokeWidth="0.6"
        />
        <line x1="250" y1="22" x2="250" y2="38" stroke="#7A1E20" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="250" y1="462" x2="250" y2="478" stroke="#8B6B57" strokeOpacity="0.32" strokeWidth="1" />
        <line x1="22" y1="250" x2="38" y2="250" stroke="#8B6B57" strokeOpacity="0.32" strokeWidth="1" />
        <line x1="462" y1="250" x2="478" y2="250" stroke="#8B6B57" strokeOpacity="0.32" strokeWidth="1" />
        <text
          x="250"
          y="16"
          textAnchor="middle"
          fill="#6E574B"
          fillOpacity="0.68"
          fontSize="7"
          fontFamily="monospace"
          letterSpacing="2"
        >
          0° · AXIS (1,1,1)
        </text>
        <text
          x="250"
          y="491"
          textAnchor="middle"
          fill="#6E574B"
          fillOpacity="0.62"
          fontSize="7"
          fontFamily="monospace"
          letterSpacing="2"
        >
          180° · PEDESTAL PLANE
        </text>
      </svg>

      {/* Core WebGL 2 Glass Cube sculpture feathered softly into parchment backdrop */}
      <div
        className="w-full h-full min-h-[340px] sm:min-h-[470px]"
        style={{
          WebkitMaskImage:
            'radial-gradient(closest-side, #000 68%, rgba(0,0,0,0.72) 86%, transparent 100%)',
          maskImage:
            'radial-gradient(closest-side, #000 68%, rgba(0,0,0,0.72) 86%, transparent 100%)',
        }}
      >
        <GlassCube
          ref={cubeRef}
          theme="atelier"
          palette="atelier"
          lightColors={spectrum.lightColors}
          glassColor={spectrum.glassColor}
          clarity={spectrum.clarity}
          glow={spectrum.glow}
          shadow={spectrum.shadow}
          shadowTint={spectrum.shadowTint}
          autoplay={isAutoplayActive}
          interactive
          wheelZoom={false}
          initialQuality={initialQuality}
          maxDpr={maxDpr[1]}
          constrainTouchZone={isCompactViewport}
          onContextUnavailable={() => setContextUnavailable(true)}
          aria-label={`Mechanical Equilibrium frosted ivory glass cube sculpture set to ${focusPole} light register. Drag to orbit, or use arrow keys, plus, minus, and Home.`}
          className="w-full h-full min-h-[340px] sm:min-h-[470px] cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson/70"
        />
      </div>

      {/* Top gallery architectural calibration caption */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-20 space-y-0.5">
        <p className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.22em] text-human-taupe/85">
          Installation IV &middot; Frosted Glass
        </p>
        <p className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.16em] text-brand-crimson/85">
          {spectrum.registerLabel}
        </p>
      </div>

      {/* Bottom-left kinetic instruction cue */}
      <p className="pointer-events-none hidden sm:block absolute bottom-4 left-4 z-20 font-mono text-[9px] uppercase tracking-[0.2em] text-human-taupe/75">
        Drag to Orbit &middot; Page Scroll Unlocked
      </p>
      <p className="pointer-events-none sm:hidden absolute bottom-3 left-2.5 z-20 font-mono text-[8px] uppercase tracking-[0.15em] text-human-taupe/75">
        Drag Cube &middot; Pinch
      </p>

      {/* Bottom-right architectural hairline camera & motion controls */}
      <div
        role="toolbar"
        aria-label="Glass cube sculpture camera controls"
        className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 z-20 inline-flex items-center gap-1 rounded-full border border-human-sand/85 bg-human-bone-white/85 backdrop-blur-[2px] px-1.5 py-1 shadow-sm"
      >
        <button
          type="button"
          onClick={() => cubeRef.current?.zoomStep('out')}
          aria-label="Zoom out sculpture"
          title="Zoom out (−)"
          className="p-1.5 rounded-full text-human-ink/80 hover:text-brand-crimson hover:bg-human-parchment/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
        >
          <Minus size={12} />
        </button>
        <button
          type="button"
          onClick={() => cubeRef.current?.zoomStep('in')}
          aria-label="Zoom in sculpture"
          title="Zoom in (+)"
          className="p-1.5 rounded-full text-human-ink/80 hover:text-brand-crimson hover:bg-human-parchment/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
        >
          <Plus size={12} />
        </button>
        <button
          type="button"
          onClick={() => cubeRef.current?.resetCamera()}
          aria-label="Reset camera framing"
          title="Reset framing (Home)"
          className="p-1.5 rounded-full text-human-ink/80 hover:text-brand-crimson hover:bg-human-parchment/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
        >
          <RotateCcw size={12} />
        </button>
        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setAutoMotion((prev) => !prev)}
            aria-pressed={autoMotion}
            aria-label={autoMotion ? 'Pause autonomous cube rotation' : 'Resume autonomous cube rotation'}
            title={autoMotion ? 'Pause autonomous turns' : 'Resume autonomous turns'}
            className="p-1.5 rounded-full text-human-ink/80 hover:text-brand-crimson hover:bg-human-parchment/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
          >
            {autoMotion ? <Pause size={12} /> : <Play size={12} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default GlassCubeStage;
