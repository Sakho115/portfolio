import React, { useMemo } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { DustParticleData } from '../../types';

export const SunlightAndDust: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle breathing of morning sunbeam intensity
  const sunbeamPulse = interpolate(
    Math.sin(frame * 0.04),
    [-1, 1],
    [0.82, 1.05]
  );

  // Deterministic dust particles
  const particles: DustParticleData[] = useMemo(() => {
    const list: DustParticleData[] = [];
    const seeds = [
      { x: 380, y: 260, s: 2.2, sx: 0.18, sy: -0.15, p: 0.1, o: 0.7 },
      { x: 520, y: 340, s: 3.1, sx: 0.22, sy: -0.25, p: 1.2, o: 0.85 },
      { x: 640, y: 420, s: 1.8, sx: 0.15, sy: -0.12, p: 2.3, o: 0.6 },
      { x: 460, y: 520, s: 2.6, sx: 0.26, sy: -0.20, p: 3.5, o: 0.75 },
      { x: 780, y: 490, s: 3.5, sx: 0.20, sy: -0.30, p: 4.1, o: 0.9 },
      { x: 890, y: 580, s: 2.0, sx: 0.14, sy: -0.18, p: 5.0, o: 0.65 },
      { x: 710, y: 380, s: 2.8, sx: 0.24, sy: -0.22, p: 0.8, o: 0.8 },
      { x: 590, y: 610, s: 1.9, sx: 0.16, sy: -0.14, p: 2.7, o: 0.55 },
      { x: 940, y: 680, s: 2.4, sx: 0.21, sy: -0.24, p: 3.9, o: 0.7 },
      { x: 830, y: 360, s: 3.0, sx: 0.19, sy: -0.19, p: 4.8, o: 0.85 },
      { x: 670, y: 690, s: 2.5, sx: 0.25, sy: -0.28, p: 1.7, o: 0.75 },
      { x: 1050, y: 720, s: 2.1, sx: 0.17, sy: -0.16, p: 5.6, o: 0.6 },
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
      {/* Volumetric Soft Sunbeams */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute' }}>
        <defs>
          <filter id="softSunbeamBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="16" />
          </filter>

          {/* Main Diagonal Sunbeam Gradient */}
          <linearGradient id="beamGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 235, 175, 0.42)" />
            <stop offset="35%" stopColor="rgba(255, 220, 150, 0.26)" />
            <stop offset="70%" stopColor="rgba(255, 200, 130, 0.1)" />
            <stop offset="100%" stopColor="rgba(255, 190, 110, 0)" />
          </linearGradient>

          {/* Secondary Ambient Beam */}
          <linearGradient id="beamGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 245, 205, 0.32)" />
            <stop offset="50%" stopColor="rgba(255, 225, 160, 0.14)" />
            <stop offset="100%" stopColor="rgba(255, 210, 140, 0)" />
          </linearGradient>

          {/* Warm Rim Beam hitting Sakho */}
          <linearGradient id="beamGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 250, 220, 0.48)" />
            <stop offset="45%" stopColor="rgba(255, 230, 170, 0.2)" />
            <stop offset="100%" stopColor="rgba(255, 210, 140, 0)" />
          </linearGradient>
        </defs>

        <g opacity={sunbeamPulse} filter="url(#softSunbeamBlur)">
          {/* Broad Soft Ambient Volumetric Wash */}
          <polygon
            points="120,60 700,40 1880,950 640,1080"
            fill="url(#beamGrad2)"
          />

          {/* Primary High-Warmth Sun Shaft */}
          <polygon
            points="160,100 560,70 1650,1080 860,1080"
            fill="url(#beamGrad1)"
          />

          {/* Focused Core Sunbeam piercing through window center to desk */}
          <polygon
            points="240,80 500,65 1480,1000 940,1080"
            fill="url(#beamGrad3)"
          />
        </g>
      </svg>

      {/* Floating Sunlit Dust Particles */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute' }}>
        <defs>
          <radialGradient id="dustParticleGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#ffe6a8" />
            <stop offset="100%" stopColor="rgba(255, 220, 150, 0)" />
          </radialGradient>
        </defs>

        {particles.map((p) => {
          const currentX = p.initialX + p.speedX * frame + Math.sin(frame * 0.05 + p.phase) * 14;
          const currentY = p.initialY + p.speedY * frame + Math.cos(frame * 0.04 + p.phase) * 9;

          const shimmer = interpolate(
            Math.sin(frame * 0.1 + p.phase * 2),
            [-1, 1],
            [0.35, 1.0]
          );
          const opacity = p.baseOpacity * shimmer * sunbeamPulse;

          return (
            <g key={p.id} transform={`translate(${currentX}, ${currentY})`}>
              <circle cx="0" cy="0" r={p.size * 2.8} fill="url(#dustParticleGrad)" opacity={opacity * 0.75} />
              <circle cx="0" cy="0" r={p.size * 1.0} fill="#fffef8" opacity={opacity} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
