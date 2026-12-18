import React, { useMemo } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { DustParticleData } from '../../types';

export const LivingAtmosphere: React.FC = () => {
  const frame = useCurrentFrame();

  // Natural breathing of morning sunbeam intensity
  const sunbeamPulse = interpolate(
    Math.sin(frame * 0.04),
    [-1, 1],
    [0.85, 1.08]
  );

  // Deterministic dust particles floating through the sunlit beam
  const particles: DustParticleData[] = useMemo(() => {
    const list: DustParticleData[] = [];
    const seeds = [
      { x: 450, y: 320, s: 2.2, sx: 0.18, sy: -0.15, p: 0.1, o: 0.75 },
      { x: 620, y: 280, s: 3.2, sx: 0.22, sy: -0.22, p: 1.2, o: 0.88 },
      { x: 740, y: 410, s: 1.9, sx: 0.15, sy: -0.14, p: 2.3, o: 0.65 },
      { x: 530, y: 520, s: 2.7, sx: 0.25, sy: -0.20, p: 3.5, o: 0.8 },
      { x: 860, y: 360, s: 3.4, sx: 0.20, sy: -0.28, p: 4.1, o: 0.9 },
      { x: 920, y: 480, s: 2.1, sx: 0.14, sy: -0.16, p: 5.0, o: 0.7 },
      { x: 680, y: 620, s: 2.9, sx: 0.24, sy: -0.24, p: 0.8, o: 0.85 },
      { x: 780, y: 690, s: 2.0, sx: 0.16, sy: -0.15, p: 2.7, o: 0.6 },
      { x: 980, y: 420, s: 2.5, sx: 0.21, sy: -0.25, p: 3.9, o: 0.75 },
      { x: 820, y: 240, s: 3.1, sx: 0.19, sy: -0.18, p: 4.8, o: 0.9 },
      { x: 710, y: 540, s: 2.6, sx: 0.23, sy: -0.26, p: 1.7, o: 0.8 },
      { x: 1040, y: 510, s: 2.2, sx: 0.17, sy: -0.17, p: 5.6, o: 0.65 },
      { x: 580, y: 440, s: 2.8, sx: 0.20, sy: -0.21, p: 0.5, o: 0.8 },
      { x: 890, y: 610, s: 1.8, sx: 0.16, sy: -0.14, p: 3.1, o: 0.6 },
    ];

    seeds.forEach((item, idx) => {
      list.push({
        id: idx,
        initialX: item.x,
        initialY: item.y,
        size: item.s,
        speedX: item.sx,
        speedY: item.sy,
        phase: item.p,
        baseOpacity: item.o,
      });
    });

    return list;
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Volumetric Sunbeams piercing diagonally through the window */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="volBeamGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 240, 195, 0.38)" />
            <stop offset="35%" stopColor="rgba(255, 225, 160, 0.22)" />
            <stop offset="70%" stopColor="rgba(255, 205, 135, 0.08)" />
            <stop offset="100%" stopColor="rgba(255, 195, 120, 0)" />
          </linearGradient>

          <linearGradient id="volBeamGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 248, 220, 0.45)" />
            <stop offset="45%" stopColor="rgba(255, 230, 170, 0.18)" />
            <stop offset="100%" stopColor="rgba(255, 215, 145, 0)" />
          </linearGradient>

          <radialGradient id="dustMoteGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#ffebb5" />
            <stop offset="100%" stopColor="rgba(255, 225, 155, 0)" />
          </radialGradient>
        </defs>

        {/* Dynamic Sunbeam Shafts overlaying painted beams */}
        <g opacity={sunbeamPulse}>
          {/* Main Diagonal Shaft */}
          <polygon
            points="380,0 720,0 1520,1080 840,1080"
            fill="url(#volBeamGrad1)"
          />

          {/* Core Golden Light Shaft across Sakho's Hair and Desk */}
          <polygon
            points="460,0 660,0 1380,980 920,1080"
            fill="url(#volBeamGrad2)"
          />
        </g>
      </svg>

      {/* Floating Sunlit Dust Particles */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute' }}>
        {particles.map((p) => {
          const currentX =
            p.initialX + p.speedX * frame + Math.sin(frame * 0.05 + p.phase) * 14;
          const currentY =
            p.initialY + p.speedY * frame + Math.cos(frame * 0.04 + p.phase) * 9;

          const shimmer = interpolate(
            Math.sin(frame * 0.1 + p.phase * 2),
            [-1, 1],
            [0.35, 1.0]
          );
          const opacity = p.baseOpacity * shimmer * sunbeamPulse;

          return (
            <g key={p.id} transform={`translate(${currentX}, ${currentY})`}>
              <circle cx="0" cy="0" r={p.size * 2.8} fill="url(#dustMoteGrad)" opacity={opacity * 0.75} />
              <circle cx="0" cy="0" r={p.size * 1.0} fill="#fffef8" opacity={opacity} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
