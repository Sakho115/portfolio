import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const WindowAndSky: React.FC = () => {
  const frame = useCurrentFrame();

  // Gentle natural breeze for leaves outside
  const treeSway1 = Math.sin(frame * 0.035) * 4;
  const treeSway2 = Math.cos(frame * 0.028) * 5;

  // Gentle curtain fabric wave
  const curtainSwayLeft = Math.sin(frame * 0.05) * 8;
  const curtainSwayRight = Math.sin(frame * 0.045 + 1.2) * 10;

  // Morning light intensity breathing
  const morningSunPulse = interpolate(
    Math.sin(frame * 0.03),
    [-1, 1],
    [0.9, 1.05]
  );

  return (
    <div
      style={{
        position: 'absolute',
        left: 100,
        top: 40,
        width: 620,
        height: 720,
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow:
          'inset 0 0 40px rgba(255, 200, 140, 0.4), 0 15px 50px rgba(0,0,0,0.5)',
      }}
    >
      {/* Sky & Outside Morning Atmosphere */}
      <svg width="100%" height="100%" viewBox="0 0 620 720" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="morningSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7cbde4" />
            <stop offset="35%" stopColor="#f5cdb3" />
            <stop offset="70%" stopColor="#fed2ab" />
            <stop offset="100%" stopColor="#ffe4c9" />
          </linearGradient>

          <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.9)" />
            <stop offset="100%" stopColor="rgba(255, 215, 185, 0.45)" />
          </linearGradient>

          <radialGradient id="sunGlow" cx="28%" cy="28%" r="55%">
            <stop offset="0%" stopColor="rgba(255, 255, 245, 0.98)" />
            <stop offset="30%" stopColor="rgba(255, 230, 175, 0.65)" />
            <stop offset="65%" stopColor="rgba(255, 205, 150, 0.22)" />
            <stop offset="100%" stopColor="rgba(255, 200, 140, 0)" />
          </radialGradient>
        </defs>

        {/* Sky Base */}
        <rect width="620" height="720" fill="url(#morningSky)" />

        {/* Rising Morning Sun Disc & Aura */}
        <circle cx="170" cy="190" r="150" fill="url(#sunGlow)" opacity={morningSunPulse} />
        <circle
          cx="170"
          cy="190"
          r="36"
          fill="#fffef9"
          opacity={0.95}
          filter="drop-shadow(0 0 20px rgba(255,245,210,0.9))"
        />

        {/* Anime Morning Clouds */}
        <path
          d="M 20 240 Q 80 210 160 230 Q 240 200 330 225 Q 420 210 510 245 L 620 270 L 620 380 L 0 380 Z"
          fill="url(#cloudGrad)"
          opacity={0.75}
        />
        <path
          d="M 160 170 Q 230 150 300 165 Q 370 145 440 160 Q 510 150 580 175 L 620 190 L 620 260 L 140 260 Z"
          fill="url(#cloudGrad)"
          opacity={0.5}
        />

        {/* Outside Anime Foliage & Tree Canopy */}
        <g transform={`translate(${treeSway1}, ${treeSway2 * 0.4})`}>
          {/* Distant soft green trees */}
          <path
            d="M -20 520 Q 70 440 160 480 Q 260 420 360 460 Q 450 430 550 490 Q 610 460 650 510 L 650 720 L -20 720 Z"
            fill="#527065"
            opacity={0.5}
          />
          {/* Midground darker lush leaves */}
          <path
            d="M -10 570 Q 80 500 180 530 Q 290 490 380 540 Q 490 500 580 550 Q 630 530 650 560 L 650 720 L -10 720 Z"
            fill="#32493f"
            opacity={0.75}
          />
        </g>

        {/* Closer Delicate Tree Branch across upper window */}
        <g transform={`translate(${treeSway2}, ${treeSway1 * 0.5})`}>
          <path
            d="M -10 100 Q 70 120 130 155 Q 180 180 220 200"
            stroke="#27322a"
            strokeWidth="5.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 80 125 Q 110 100 140 105"
            stroke="#27322a"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Leaves */}
          <ellipse cx="140" cy="105" rx="16" ry="8" fill="#46654e" transform="rotate(-25 140 105)" />
          <ellipse cx="180" cy="175" rx="18" ry="9" fill="#547b5e" transform="rotate(20 180 175)" />
          <ellipse cx="220" cy="200" rx="20" ry="10" fill="#46654e" transform="rotate(35 220 200)" />
          <ellipse cx="120" cy="150" rx="15" ry="7" fill="#395240" transform="rotate(-15 120 150)" />
        </g>

        {/* Window Wooden Mullions & Outer Casement Frame */}
        <rect x="0" y="0" width="620" height="20" fill="#241b17" />
        <rect x="0" y="700" width="620" height="20" fill="#241b17" />
        <rect x="0" y="0" width="20" height="720" fill="#1c1512" />
        <rect x="600" y="0" width="20" height="720" fill="#1c1512" />

        {/* Center Vertical Mullion */}
        <rect x="300" y="0" width="18" height="720" fill="#241b17" />
        <rect x="304" y="0" width="4" height="720" fill="#48352d" opacity={0.65} />

        {/* Horizontal Mullions */}
        <rect x="0" y="240" width="620" height="15" fill="#201814" />
        <rect x="0" y="242" width="620" height="3" fill="#4a372e" opacity={0.65} />
        <rect x="0" y="480" width="620" height="15" fill="#201814" />
        <rect x="0" y="482" width="620" height="3" fill="#4a372e" opacity={0.65} />

        {/* Glass Specular Sun Sheen */}
        <path
          d="M 60 0 L 250 0 L 80 720 L -110 720 Z"
          fill="rgba(255, 255, 255, 0.09)"
        />
        <path
          d="M 310 0 L 460 0 L 290 720 L 140 720 Z"
          fill="rgba(255, 255, 255, 0.06)"
        />
      </svg>

      {/* Swaying Translucent Sheer Curtains with Rich Fabric Folds */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 620 720"
        style={{
          position: 'absolute',
          pointerEvents: 'none',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <linearGradient id="curtainGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 250, 240, 0.82)" />
            <stop offset="50%" stopColor="rgba(255, 242, 225, 0.45)" />
            <stop offset="100%" stopColor="rgba(255, 238, 218, 0.12)" />
          </linearGradient>
          <linearGradient id="curtainGradR" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 250, 240, 0.78)" />
            <stop offset="50%" stopColor="rgba(255, 242, 225, 0.4)" />
            <stop offset="100%" stopColor="rgba(255, 238, 218, 0.1)" />
          </linearGradient>
        </defs>

        {/* Left Sheer Curtain */}
        <path
          d={`M 20 20 Q ${110 + curtainSwayLeft * 0.5} 250 ${95 + curtainSwayLeft} 460 Q ${135 + curtainSwayLeft * 1.2} 610 ${105 + curtainSwayLeft} 700 L 20 700 Z`}
          fill="url(#curtainGrad)"
        />
        <path
          d={`M 45 20 Q ${85 + curtainSwayLeft * 0.6} 310 ${68 + curtainSwayLeft * 0.8} 700`}
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="3.5"
          fill="none"
        />

        {/* Right Sheer Curtain */}
        <path
          d={`M 600 20 Q ${510 - curtainSwayRight * 0.5} 240 ${525 - curtainSwayRight} 470 Q ${490 - curtainSwayRight * 1.1} 600 ${520 - curtainSwayRight} 700 L 600 700 Z`}
          fill="url(#curtainGradR)"
        />
        <path
          d={`M 570 20 Q ${535 - curtainSwayRight * 0.7} 330 ${550 - curtainSwayRight * 0.8} 700`}
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="3.5"
          fill="none"
        />

        {/* Window Sill Shadow */}
        <rect x="0" y="698" width="620" height="22" fill="#18120e" />
        <rect x="0" y="696" width="620" height="3" fill="#df9756" opacity={0.65} />
      </svg>
    </div>
  );
};
