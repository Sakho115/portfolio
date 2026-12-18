import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const CharacterDetailOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle glasses specular reflection sweep
  const glintProgress = interpolate(
    frame,
    [32, 45, 58, 122, 135, 148],
    [0, 1, 0, 0, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute' }}>
        {/* Glasses Lens Specular Light Glint aligned with painted frames */}
        {glintProgress > 0 && (
          <g opacity={glintProgress}>
            {/* Left Lens Glint */}
            <line
              x1="1140"
              y1="365"
              x2="1178"
              y2="330"
              stroke="#ffffff"
              strokeWidth="2.8"
              strokeLinecap="round"
              filter="drop-shadow(0 0 5px rgba(255,255,255,0.9))"
            />
            {/* Right Lens Glint */}
            <line
              x1="1235"
              y1="360"
              x2="1272"
              y2="326"
              stroke="#ffffff"
              strokeWidth="2.8"
              strokeLinecap="round"
              filter="drop-shadow(0 0 5px rgba(255,255,255,0.9))"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
