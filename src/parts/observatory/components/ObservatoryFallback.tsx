import React from 'react';
import { Crown } from 'lucide-react';
import {
  OBSERVATORY_COLORS,
  PROJECT_PLANETS,
  type ObservatoryState,
} from '../lib/config';

export interface ObservatoryFallbackProps {
  reason?: 'loading' | 'unavailable' | 'error';
  selectedPlanetId: string | null;
  stateMode: ObservatoryState;
}

/**
 * Node-only static fallback illustration preserving THE NEURAL COSMOS identity
 * (crowned node-only skull sun surrounded by orbiting project planet nodes) when WebGL is offline.
 */
export const ObservatoryFallback: React.FC<ObservatoryFallbackProps> = ({
  reason = 'loading',
  selectedPlanetId,
  stateMode,
}) => {
  const headlineLabel =
    reason === 'loading'
      ? 'Sampling Cranial & Crown Constellations...'
      : reason === 'error'
      ? 'Observatory Reference Interrupted'
      : 'Static Constellation — WebGL Offline';

  const activePlanet = PROJECT_PLANETS.find((p) => p.projectId === selectedPlanetId);

  return (
    <div
      role="img"
      aria-label="The Neural Cosmos — Crowned node-only skull surrounded by orbiting project globes"
      className="relative w-full h-full flex flex-col items-center justify-center bg-[#09090B] px-6 py-8 select-none overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(117,28,48,0.14) 0%, rgba(9,9,11,0.94) 64%, #09090B 100%)',
        }}
      />

      <svg
        viewBox="0 0 420 420"
        className="relative z-10 w-72 sm:w-96 h-auto"
        fill="none"
      >
        {/* Subtle Solar System Orbit Ellipses */}
        <ellipse cx="210" cy="210" rx="140" ry="72" transform="rotate(-10 210 210)" stroke="#751C30" strokeOpacity="0.32" strokeWidth="0.9" />
        <ellipse cx="210" cy="210" rx="176" ry="96" transform="rotate(8 210 210)" stroke="#79602E" strokeOpacity="0.28" strokeWidth="0.9" />
        <ellipse cx="210" cy="210" rx="198" ry="118" transform="rotate(-6 210 210)" stroke="#527DAA" strokeOpacity="0.22" strokeWidth="0.8" />

        {/* Crown Node Filigree Dots & Gold Filaments */}
        <g stroke="#79602E" strokeOpacity="0.85" strokeWidth="1.1">
          <path d="M168 128 L164 92 L184 112 L210 80 L236 112 L256 92 L252 128 Z" />
          <line x1="168" y1="128" x2="252" y2="128" />
        </g>
        {[
          [164, 92], [184, 112], [210, 80], [236, 112], [256, 92],
          [168, 128], [190, 128], [210, 128], [230, 128], [252, 128],
        ].map(([cx, cy], idx) => (
          <circle key={`cg-${idx}`} cx={cx} cy={cy} r="2.2" fill="#B08A42" />
        ))}
        {/* Crown crimson gem node clusters */}
        {[
          [210, 102], [190, 122], [210, 122], [230, 122],
        ].map(([cx, cy], idx) => (
          <circle key={`cr-${idx}`} cx={cx} cy={cy} r="3" fill={OBSERVATORY_COLORS.brightCrimson} />
        ))}

        {/* Node-only Skull Constellation Dots & Filaments around empty eye/nose voids */}
        <g stroke="#751C30" strokeOpacity="0.72" strokeWidth="0.9">
          <path d="M172 138 L156 168 L162 204 L176 238 L188 268 L232 268 L244 238 L258 204 L264 168 L248 138" />
          <path d="M156 168 L210 156 L264 168" />
          <path d="M170 184 L196 178 L210 198 L224 178 L250 184" />
          <path d="M162 204 L184 220 L210 212 L236 220 L258 204" />
        </g>
        {[
          [172, 138], [190, 136], [210, 136], [230, 136], [248, 138],
          [156, 168], [176, 158], [210, 156], [244, 158], [264, 168],
          [170, 184], [196, 178], [224, 178], [250, 184],
          [162, 204], [184, 220], [210, 212], [236, 220], [258, 204],
          [176, 238], [196, 248], [210, 248], [224, 248], [244, 238],
          [188, 268], [202, 276], [218, 276], [232, 268],
        ].map(([cx, cy], idx) => (
          <circle
            key={`sn-${idx}`}
            cx={cx}
            cy={cy}
            r={idx % 3 === 0 ? 2.1 : 1.5}
            fill={idx === 10 || idx === 13 ? (stateMode === 'PROJECT_FOCUS' ? '#527DAA' : '#B21F3B') : '#D5C5A5'}
          />
        ))}

        {/* Orbiting Spherical Planet Node Hints */}
        {[
          { x: 74, y: 204, r: 9, c: '#B21F3B' },
          { x: 344, y: 188, r: 9, c: '#527DAA' },
          { x: 112, y: 294, r: 8, c: '#B08A42' },
          { x: 320, y: 274, r: 11, c: '#D5C5A5' },
        ].map((p, idx) => (
          <g key={`pl-${idx}`}>
            <circle cx={p.x} cy={p.y} r={p.r} stroke={p.c} strokeOpacity="0.45" strokeDasharray="2 3" />
            <circle cx={p.x} cy={p.y} r="3" fill={p.c} />
          </g>
        ))}
      </svg>

      <div className="relative z-10 mt-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-skeleton-bone/75">
        <Crown size={13} className="text-[#B08A42]" />
        <span>
          {activePlanet ? `${activePlanet.label} · ${headlineLabel}` : headlineLabel}
        </span>
      </div>
    </div>
  );
};
