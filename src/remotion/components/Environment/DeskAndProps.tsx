import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const DeskAndProps: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle terminal cursor blink
  const cursorBlink = Math.floor(frame / 14) % 2 === 0;

  // Gentle coffee steam drift
  const steamWave1 = Math.sin(frame * 0.08) * 5;
  const steamWave2 = Math.cos(frame * 0.06) * 6;
  const steamOpacity = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [0.35, 0.7]
  );

  // Subtle laptop screen glow pulse
  const screenGlow = interpolate(
    Math.sin(frame * 0.06),
    [-1, 1],
    [0.85, 1.1]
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
        <defs>
          {/* Desk Surface Wood Gradient - Rich Warm Walnut */}
          <linearGradient id="deskTopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b271d" />
            <stop offset="30%" stopColor="#4e3527" />
            <stop offset="65%" stopColor="#352217" />
            <stop offset="100%" stopColor="#22150e" />
          </linearGradient>

          {/* Desk Sunlight Wash */}
          <linearGradient id="deskSunHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 235, 185, 0.35)" />
            <stop offset="45%" stopColor="rgba(255, 215, 145, 0.12)" />
            <stop offset="100%" stopColor="rgba(255, 200, 120, 0)" />
          </linearGradient>

          {/* Laptop Screen Glow Gradient */}
          <radialGradient id="screenAmbientGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.35)" />
            <stop offset="50%" stopColor="rgba(37, 99, 235, 0.15)" />
            <stop offset="100%" stopColor="rgba(30, 64, 175, 0)" />
          </radialGradient>

          {/* Glass Vial Gradient */}
          <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.55)" />
            <stop offset="25%" stopColor="rgba(200, 235, 255, 0.15)" />
            <stop offset="75%" stopColor="rgba(200, 235, 255, 0.1)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.45)" />
          </linearGradient>

          {/* Chair Mesh / Leather Gradient */}
          <linearGradient id="chairGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e2025" />
            <stop offset="50%" stopColor="#2c2f38" />
            <stop offset="100%" stopColor="#15161b" />
          </linearGradient>
        </defs>

        {/* Ergonomic Studio Chair Backrest (Behind Sakho) */}
        <g transform="translate(930, 420)">
          {/* Chair Shadow on Wall */}
          <ellipse cx="60" cy="220" rx="160" ry="30" fill="rgba(0,0,0,0.5)" filter="blur(10px)" />
          {/* Chair Spine & Central Support */}
          <rect x="52" y="90" width="18" height="220" rx="8" fill="#111216" />
          {/* Ergonomic Mesh Backrest */}
          <path
            d="M -25 15 Q 60 -25 145 15 Q 160 110 142 210 Q 60 230 -20 210 Q -38 110 -25 15 Z"
            fill="url(#chairGrad)"
            stroke="#101115"
            strokeWidth="3.5"
          />
          {/* Headrest */}
          <ellipse cx="60" cy="-35" rx="65" ry="26" fill="#181a20" stroke="#0f1014" strokeWidth="2.5" />
          <ellipse cx="60" cy="-35" rx="56" ry="20" fill="#22252e" />
        </g>

        {/* Main Wooden Desk Surface (Cinema Perspective, starting at y: 730) */}
        <polygon
          points="60,730 1860,730 1920,1080 0,1080"
          fill="url(#deskTopGrad)"
        />

        {/* Desk Bevel Top Highlight Line */}
        <line x1="60" y1="730" x2="1860" y2="730" stroke="#78533d" strokeWidth="2.5" opacity={0.65} />

        {/* Sunlight Wash Across Desk */}
        <polygon
          points="80,730 1100,730 1480,1080 180,1080"
          fill="url(#deskSunHighlight)"
        />

        {/* Desk Wood Plank Seams */}
        <line x1="120" y1="730" x2="60" y2="1080" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
        <line x1="640" y1="730" x2="580" y2="1080" stroke="rgba(0,0,0,0.22)" strokeWidth="1.5" />
        <line x1="1280" y1="730" x2="1350" y2="1080" stroke="rgba(0,0,0,0.22)" strokeWidth="1.5" />

        {/* DESK PROPS */}

        {/* 1. Stack of Hardcover Books / Sketchbooks (Left side) */}
        <g transform="translate(260, 750) rotate(3)">
          {/* Shadow */}
          <polygon points="-10,40 180,40 160,75 -25,75" fill="rgba(0,0,0,0.5)" filter="blur(6px)" />
          {/* Bottom Hardcover (Crimson / Blood Motif) */}
          <polygon points="0,22 165,22 158,52 -8,52" fill="#581118" />
          <polygon points="165,22 182,10 175,40 158,52" fill="#3c0a0f" />
          <polygon points="0,22 17,10 182,10 165,22" fill="#ece3d5" />
          {/* Top Notebook (Charcoal/Obsidian with gold ribbon) */}
          <polygon points="12,0 155,0 148,25 6,25" fill="#1a1b20" />
          <polygon points="155,0 170,-9 163,16 148,25" fill="#121317" />
          <polygon points="12,0 27,-9 170,-9 155,0" fill="#24262e" />
          {/* Gold Bookmark Ribbon */}
          <path d="M 105 2 Q 120 18 115 38" stroke="#d4af37" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>

        {/* 2. Preserved Crimson Rose in Glass Vial ("Skeleton, Blood & Roses") */}
        <g transform="translate(480, 715)">
          {/* Shadow */}
          <ellipse cx="16" cy="115" rx="26" ry="10" fill="rgba(0,0,0,0.5)" filter="blur(4px)" />
          {/* Glass Vial Cylinder */}
          <rect x="0" y="10" width="32" height="105" rx="8" fill="url(#glassGrad)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
          <ellipse cx="16" cy="110" rx="14" ry="5" fill="rgba(255, 230, 200, 0.3)" />
          <ellipse cx="16" cy="12" rx="12" ry="4" fill="rgba(255, 255, 255, 0.6)" />
          {/* Cork Stopper */}
          <rect x="6" y="2" width="20" height="10" rx="2" fill="#8c5f43" />

          {/* Preserved Crimson Rose */}
          <path d="M 16 102 Q 13 60 17 35" stroke="#253828" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M 15 72 Q 9 66 8 60 Q 14 64 15 72" fill="#324936" />
          <circle cx="17" cy="30" r="11" fill="#9f1223" />
          <ellipse cx="16" cy="27" rx="8" ry="6" fill="#c71b2e" />
          <path d="M 11 27 Q 16 20 21 26 Q 17 33 11 27" fill="#ef233c" />
          {/* Glass Specular Gleam */}
          <line x1="6" y1="20" x2="6" y2="100" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* 3. Ceramic Coffee Mug with Rising Steam (Foreground Left) */}
        <g transform="translate(380, 880)">
          {/* Mug Shadow */}
          <ellipse cx="36" cy="65" rx="42" ry="16" fill="rgba(0,0,0,0.55)" filter="blur(5px)" />
          {/* Mug Body */}
          <path d="M 12 12 L 17 60 Q 36 66 55 60 L 60 12 Z" fill="#2b2e38" />
          {/* Mug Rim */}
          <ellipse cx="36" cy="12" rx="24" ry="8.5" fill="#1e2027" stroke="#484c59" strokeWidth="1.8" />
          {/* Hot Coffee Surface */}
          <ellipse cx="36" cy="13" rx="20" ry="6.5" fill="#180e09" />
          <ellipse cx="34" cy="13" rx="12" ry="3.5" fill="rgba(255, 220, 160, 0.3)" />
          {/* Mug Handle */}
          <path d="M 60 18 Q 78 32 60 48" stroke="#2b2e38" strokeWidth="6" fill="none" strokeLinecap="round" />

          {/* Wispy Steam Trails */}
          <g opacity={steamOpacity}>
            <path
              d={`M 30 6 Q ${25 + steamWave1} -22 ${32 + steamWave2} -52 Q ${40 + steamWave1} -80 ${30 + steamWave2} -105`}
              stroke="rgba(255, 245, 230, 0.5)"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="blur(1.8px)"
            />
            <path
              d={`M 42 6 Q ${48 + steamWave2} -20 ${38 + steamWave1} -48 Q ${30 + steamWave2} -75 ${42 + steamWave1} -98`}
              stroke="rgba(255, 245, 230, 0.35)"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              filter="blur(1.8px)"
            />
          </g>
        </g>

        {/* 4. Modern Sleek Laptop (Right side on desk, tilted slightly toward Sakho) */}
        <g transform="translate(1220, 640)">
          {/* Ambient Screen Light bounce on desk surface */}
          <ellipse
            cx="150"
            cy="165"
            rx="300"
            ry="85"
            fill="url(#screenAmbientGlow)"
            opacity={screenGlow}
          />

          {/* Laptop Base Shadow */}
          <polygon points="-15,148 315,148 290,182 -35,182" fill="rgba(0,0,0,0.6)" filter="blur(7px)" />

          {/* Laptop Bottom Chassis / Keyboard Deck */}
          <polygon points="0,130 305,130 278,168 -28,168" fill="#2a2c34" stroke="#3d404d" strokeWidth="1.8" />
          {/* Keyboard Well */}
          <polygon points="22,134 272,134 256,156 6,156" fill="#16171d" />
          {/* Key Rows */}
          <line x1="18" y1="139" x2="264" y2="139" stroke="#333542" strokeWidth="2.2" strokeDasharray="7 2" />
          <line x1="14" y1="146" x2="260" y2="146" stroke="#333542" strokeWidth="2.2" strokeDasharray="8 2" />
          <line x1="10" y1="152" x2="254" y2="152" stroke="#333542" strokeWidth="2.2" strokeDasharray="9 2" />
          {/* Trackpad */}
          <polygon points="105,158 180,158 174,166 98,166" fill="#23242b" stroke="#353744" strokeWidth="0.8" />

          {/* Laptop Angled Display */}
          <g>
            {/* Screen Bezel Outer Frame */}
            <polygon points="16,-18 288,-18 305,130 0,130" fill="#131418" stroke="#343742" strokeWidth="1.8" />
            {/* Active Display Panel (Deep Cyber Navy) */}
            <polygon points="25,-10 279,-10 296,122 9,122" fill="#0b0e14" />

            {/* Screen Display Graphics & Typography */}
            <g opacity={screenGlow}>
              {/* Terminal Window Header Bar */}
              <rect x="25" y="-10" width="254" height="13" fill="#141820" />
              <circle cx="33" cy="-3.5" r="2.2" fill="#ef4444" />
              <circle cx="40" cy="-3.5" r="2.2" fill="#eab308" />
              <circle cx="47" cy="-3.5" r="2.2" fill="#22c55e" />

              {/* Terminal Code Lines */}
              <g fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="600">
                <text x="33" y="16">system: identity verified</text>
                <text x="33" y="29" fill="#4ade80">sakho@core:~/portfolio $ ./init</text>
              </g>

              {/* Glowing Signature Box */}
              <rect x="38" y="42" width="225" height="46" rx="4" fill="rgba(14, 165, 233, 0.12)" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1" />

              {/* SAKHO115 Hero Typography */}
              <text x="54" y="64" fill="#ffffff" fontSize="18" fontFamily="sans-serif" fontWeight="900" letterSpacing="2.5">
                SAKHO115
              </text>
              <text x="54" y="78" fill="#f43f5e" fontSize="8.5" fontFamily="monospace" fontWeight="700" letterSpacing="1.2">
                SKELETON, BLOOD & ROSES
              </text>

              {/* Blinking Cursor & Status */}
              <text x="33" y="105" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">
                status: ready
              </text>
              {cursorBlink && (
                <rect x="94" y="98" width="5.5" height="8" fill="#38bdf8" />
              )}
            </g>

            {/* Specular Diagonal Glass Reflection on Screen */}
            <polygon points="130,-10 185,-10 65,122 10,122" fill="rgba(255,255,255,0.04)" />
          </g>
        </g>

        {/* 5. Studio Over-Ear Headphones (Right foreground) */}
        <g transform="translate(1560, 820) rotate(-18)">
          {/* Shadow */}
          <ellipse cx="65" cy="55" rx="70" ry="34" fill="rgba(0,0,0,0.55)" filter="blur(7px)" />
          {/* Headband Arc */}
          <path d="M 16 28 Q 65 -18 114 22" stroke="#191a20" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M 16 28 Q 65 -18 114 22" stroke="#3b3e4a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* Left Earcup */}
          <ellipse cx="16" cy="40" rx="18" ry="26" fill="#131418" stroke="#484b57" strokeWidth="2" />
          <ellipse cx="16" cy="40" rx="13" ry="19" fill="#23252e" />
          <circle cx="16" cy="40" r="5.5" fill="#d4af37" opacity={0.65} />
          {/* Right Earcup */}
          <ellipse cx="114" cy="34" rx="18" ry="26" fill="#131418" stroke="#484b57" strokeWidth="2" />
          <ellipse cx="114" cy="34" rx="13" ry="19" fill="#23252e" />
          <circle cx="114" cy="34" r="5.5" fill="#d4af37" opacity={0.65} />
          {/* Audio Cable curled */}
          <path d="M 16 55 Q 0 88 44 105 Q 88 122 120 95" stroke="#101115" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};
