import React from 'react';
import { WorldMode } from '@/shared/world/WorldModeController';

export interface AstrolabeFallbackProps {
  mode: WorldMode;
  focusPole: 'human' | 'equilibrium' | 'skeleton';
  reducedMotion: boolean;
}

/**
 * Geometric SVG Gothic Equilibrium Astrolabe for LOW, MOBILE, and prefers-reduced-motion tiers.
 */
export const AstrolabeFallback: React.FC<AstrolabeFallbackProps> = ({
  mode,
  focusPole,
  reducedMotion,
}) => {
  const isSkeleton = mode === 'skeleton';
  const tiltDeg = focusPole === 'human' ? -18 : focusPole === 'skeleton' ? 18 : 0;

  return (
    <div
      className="relative w-full h-full flex items-center justify-center p-6 select-none"
      aria-label="Gothic Equilibrium Astrolabe Illustration"
    >
      <div
        className="w-60 h-60 sm:w-72 sm:h-72 transition-transform duration-700 ease-cinematic"
        style={{ transform: reducedMotion ? undefined : `rotate(${tiltDeg}deg)` }}
      >
        <svg viewBox="0 0 320 320" className="w-full h-full" fill="none">
          {/* Outer Human / Sand Orbital Circle */}
          <circle
            cx="160"
            cy="160"
            r="138"
            stroke={isSkeleton ? '#C9B6A4' : '#8B6B57'}
            strokeOpacity="0.4"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />

          {/* Main Dual-World Meridian Arcs */}
          <circle
            cx="160"
            cy="160"
            r="112"
            stroke="#7A1E20"
            strokeWidth="1.8"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="112"
            ry="44"
            transform="rotate(-28 160 160)"
            stroke={isSkeleton ? '#C9B6A4' : '#1A1A1A'}
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="112"
            ry="44"
            transform="rotate(28 160 160)"
            stroke="#A8282B"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />

          {/* Compass Rose Crosshairs */}
          <path
            d="M160 18 V302 M18 160 H302"
            stroke="#7A1E20"
            strokeOpacity="0.32"
            strokeWidth="1"
          />

          {/* Split Core: Bone Left / Obsidian Right clasped by Crimson Ring */}
          <path
            d="M160 124 A36 36 0 0 0 160 196 Z"
            fill="#F9F4E9"
            stroke="#8B6B57"
            strokeWidth="1.2"
          />
          <path
            d="M160 124 A36 36 0 0 1 160 196 Z"
            fill="#0B0B0B"
            stroke="#7A1E20"
            strokeWidth="1.2"
          />
          <circle cx="160" cy="160" r="36" stroke="#7A1E20" strokeWidth="2.2" />

          {/* Rare #38BDF8 Blue-Flame Identity Spark at Convergence Apex */}
          <circle
            cx="160"
            cy="160"
            r="6"
            fill="#38BDF8"
            className={!reducedMotion ? 'animate-pulse' : undefined}
          />
        </svg>
      </div>
    </div>
  );
};
