import React from 'react';

export interface EquilibriumCubeFallbackProps {
  focusPole: 'human' | 'equilibrium' | 'skeleton';
  reducedMotion: boolean;
}

/**
 * Gallery architectural SVG sculpture depicting the tilted 2×2×2 translucent ivory
 * GlassCube poised on its vertex above a brushed brass/champagne circular pedestal
 * for LOW, MOBILE, non-WebGL2, and prefers-reduced-motion tiers.
 */
export const EquilibriumCubeFallback: React.FC<EquilibriumCubeFallbackProps> = ({
  focusPole,
  reducedMotion,
}) => {
  const accentColor =
    focusPole === 'human'
      ? '#C48B45'
      : focusPole === 'skeleton'
      ? '#7A1E20'
      : '#A26C72';

  return (
    <div
      className="relative w-full h-full flex items-center justify-center p-6 select-none"
      aria-label="Mechanical Equilibrium Frosted Ivory Glass Cube Illustration"
    >
      <div
        className="w-64 h-64 sm:w-80 sm:h-80 transition-transform duration-700 ease-cinematic"
        style={{
          transform: reducedMotion
            ? undefined
            : focusPole === 'human'
            ? 'rotate(-6deg)'
            : focusPole === 'skeleton'
            ? 'rotate(6deg)'
            : 'rotate(0deg)',
        }}
      >
        <svg viewBox="0 0 360 360" className="w-full h-full" fill="none">
          <defs>
            <radialGradient id="eqAmberHalo" cx="50%" cy="46%" r="38%">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.45" />
              <stop offset="55%" stopColor="#E5C697" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#F9F4E9" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="eqPedestalTop" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D4B79F" />
              <stop offset="50%" stopColor="#F2E9DA" />
              <stop offset="100%" stopColor="#B89B82" />
            </linearGradient>
            <linearGradient id="eqPedestalSide" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9C7F66" />
              <stop offset="52%" stopColor="#DFCBB2" />
              <stop offset="100%" stopColor="#7C624D" />
            </linearGradient>
          </defs>

          {/* Subtle engraved astrolabe-scale graduation rings framing floor */}
          <circle
            cx="180"
            cy="176"
            r="142"
            stroke="#8B6B57"
            strokeOpacity="0.25"
            strokeWidth="0.9"
            strokeDasharray="4 6"
          />
          <circle
            cx="180"
            cy="176"
            r="116"
            stroke="#7A1E20"
            strokeOpacity="0.22"
            strokeWidth="0.9"
          />

          {/* Soft golden & crimson refraction wash on pedestal */}
          <ellipse cx="180" cy="252" rx="94" ry="24" fill="url(#eqAmberHalo)" />

          {/* Brushed brass-and-champagne circular pedestal */}
          <path
            d="M84 252 L84 282 C84 299 127 312 180 312 C233 312 276 299 276 282 L276 252 Z"
            fill="url(#eqPedestalSide)"
            stroke="#8B6B57"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <ellipse
            cx="180"
            cy="252"
            rx="96"
            ry="25"
            fill="url(#eqPedestalTop)"
            stroke="#8B6B57"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <ellipse
            cx="180"
            cy="252"
            rx="84"
            ry="20"
            stroke="#7A1E20"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />

          {/* Translucent Warm Ivory 2x2x2 Cube Standing on Bottom Vertex */}
          <g stroke="#8B6B57" strokeOpacity="0.65" strokeWidth="1.15">
            {/* Ambient core aura */}
            <circle cx="180" cy="148" r="56" fill="url(#eqAmberHalo)" stroke="none" />

            {/* Outer Isometric Vertex-Balanced Rhombus Shell */}
            <polygon
              points="180,48 258,108 258,188 180,248 102,188 102,108"
              fill="#F5EFE3"
              fillOpacity="0.68"
              strokeWidth="1.5"
            />

            {/* Internal 2x2x2 Frosted Sub-Cube Division Planes */}
            <path d="M180 48 V248" strokeOpacity="0.48" />
            <path d="M102 108 L180 156 L258 108" strokeOpacity="0.58" />
            <path d="M102 188 L180 140 L258 188" strokeOpacity="0.35" strokeDasharray="3 3" />
            <path d="M141 78 L219 138 M219 78 L141 138" strokeOpacity="0.4" />
            <path d="M141 168 L141 218 M219 168 L219 218" strokeOpacity="0.35" />

            {/* Lower-to-Upper Opposing Heat Gradient Core */}
            <circle cx="180" cy="148" r="18" fill={accentColor} fillOpacity="0.35" stroke="none" />
            <circle
              cx="180"
              cy="148"
              r="7"
              fill="#FAF3E6"
              stroke={accentColor}
              strokeWidth="1.6"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};
