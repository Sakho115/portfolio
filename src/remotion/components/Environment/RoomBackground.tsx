import React from 'react';

export const RoomBackground: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
      }}
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute' }}>
        <defs>
          {/* Room Wall Lighting Gradient (Morning sun glow from left to moody right) */}
          <linearGradient id="wallLighting" x1="0%" y1="20%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#433d3b" />
            <stop offset="30%" stopColor="#2e2b2f" />
            <stop offset="65%" stopColor="#1e1f26" />
            <stop offset="100%" stopColor="#14151a" />
          </linearGradient>

          {/* Wooden Floor Perspective Gradient */}
          <linearGradient id="floorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2c1e19" />
            <stop offset="40%" stopColor="#221611" />
            <stop offset="100%" stopColor="#130b08" />
          </linearGradient>

          {/* Sunlight bounce on floor */}
          <radialGradient id="floorSunlight" cx="30%" cy="40%" r="60%">
            <stop offset="0%" stopColor="rgba(255, 205, 140, 0.28)" />
            <stop offset="50%" stopColor="rgba(255, 180, 110, 0.1)" />
            <stop offset="100%" stopColor="rgba(255, 180, 110, 0)" />
          </radialGradient>

          {/* Shelf Wood Texture */}
          <linearGradient id="shelfWood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#52392c" />
            <stop offset="100%" stopColor="#301f16" />
          </linearGradient>

          {/* Sketch Paper Gradient */}
          <linearGradient id="paperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3efe0" />
            <stop offset="100%" stopColor="#dfd7c2" />
          </linearGradient>
        </defs>

        {/* Back Wall */}
        <rect x="0" y="0" width="1920" height="780" fill="url(#wallLighting)" />

        {/* Subtle Horizontal Wall Paneling lines */}
        <line x1="0" y1="200" x2="1920" y2="200" stroke="rgba(255,255,255,0.025)" strokeWidth="1" />
        <line x1="0" y1="400" x2="1920" y2="400" stroke="rgba(255,255,255,0.025)" strokeWidth="1" />
        <line x1="0" y1="600" x2="1920" y2="600" stroke="rgba(255,255,255,0.025)" strokeWidth="1" />

        {/* Baseboard Trim */}
        <rect x="0" y="760" width="1920" height="24" fill="#1b120f" />
        <rect x="0" y="760" width="1920" height="3" fill="#4d372c" opacity={0.6} />

        {/* Hardwood Flooring */}
        <rect x="0" y="784" width="1920" height="296" fill="url(#floorGrad)" />
        <rect x="0" y="784" width="1920" height="296" fill="url(#floorSunlight)" />

        {/* Floor Planks Perspective Lines */}
        <line x1="200" y1="784" x2="80" y2="1080" stroke="rgba(0,0,0,0.4)" strokeWidth="2" />
        <line x1="550" y1="784" x2="490" y2="1080" stroke="rgba(0,0,0,0.4)" strokeWidth="2" />
        <line x1="900" y1="784" x2="920" y2="1080" stroke="rgba(0,0,0,0.4)" strokeWidth="2" />
        <line x1="1250" y1="784" x2="1350" y2="1080" stroke="rgba(0,0,0,0.4)" strokeWidth="2" />
        <line x1="1600" y1="784" x2="1780" y2="1080" stroke="rgba(0,0,0,0.4)" strokeWidth="2" />

        {/* Wall Art / Storytelling Elements on Right Wall */}
        {/* Floating Bookshelf on Right */}
        <g transform="translate(1380, 190)">
          {/* Wall Cast Shadow */}
          <rect x="-10" y="16" width="460" height="20" fill="rgba(0,0,0,0.5)" filter="blur(6px)" />
          {/* Wooden Shelf */}
          <rect x="0" y="0" width="440" height="16" rx="2" fill="url(#shelfWood)" />
          <rect x="0" y="0" width="440" height="2" fill="#75523f" opacity={0.7} />

          {/* Books on Shelf */}
          {/* Book 1 (Crimson Spine - Blood Motif) */}
          <rect x="25" y="-95" width="22" height="95" rx="2" fill="#801b24" />
          <rect x="28" y="-90" width="3" height="85" fill="#a82733" />
          <rect x="35" y="-70" width="8" height="20" fill="#f0c27b" opacity={0.6} />

          {/* Book 2 (Deep Charcoal) */}
          <rect x="49" y="-110" width="28" height="110" rx="2" fill="#20222b" />
          <rect x="52" y="-105" width="4" height="100" fill="#323545" />

          {/* Book 3 (Old Cream / Grimoire) */}
          <rect x="79" y="-100" width="24" height="100" rx="2" fill="#38302b" />
          <rect x="83" y="-95" width="3" height="90" fill="#544840" />

          {/* Book 4 (Tilted Slate Blue) */}
          <g transform="translate(105, -2) rotate(14)">
            <rect x="0" y="-85" width="20" height="85" rx="2" fill="#2d404e" />
            <rect x="3" y="-80" width="3" height="75" fill="#445e73" />
          </g>

          {/* Small Potted Plant (Cozy touch) */}
          <ellipse cx="260" cy="-2" rx="16" ry="4" fill="rgba(0,0,0,0.3)" />
          <path d="M 245 -2 L 250 -32 L 270 -32 L 275 -2 Z" fill="#8d5b4c" />
          <ellipse cx="260" cy="-32" rx="11" ry="3" fill="#4a2d24" />
          {/* Plant Leaves */}
          <path d="M 260 -32 Q 240 -50 235 -65 Q 255 -55 260 -32" fill="#41634b" />
          <path d="M 260 -32 Q 275 -55 290 -62 Q 280 -45 260 -32" fill="#588565" />
          <path d="M 260 -32 Q 262 -65 260 -75 Q 255 -55 260 -32" fill="#36523e" />

          {/* Minimalist Skull / Skeleton Figurine (Skeleton motif) */}
          <g transform="translate(350, -42) scale(0.65)">
            <ellipse cx="20" cy="18" rx="16" ry="17" fill="#e8e2d5" />
            <rect x="12" y="28" width="16" height="12" rx="3" fill="#e8e2d5" />
            {/* Eye sockets */}
            <ellipse cx="14" cy="16" rx="4" ry="5" fill="#221e1d" />
            <ellipse cx="26" cy="16" rx="4" ry="5" fill="#221e1d" />
            {/* Nasal cavity */}
            <polygon points="20,22 18,27 22,27" fill="#221e1d" />
            {/* Teeth lines */}
            <line x1="16" y1="35" x2="16" y2="40" stroke="#756f64" strokeWidth="1.5" />
            <line x1="20" y1="35" x2="20" y2="40" stroke="#756f64" strokeWidth="1.5" />
            <line x1="24" y1="35" x2="24" y2="40" stroke="#756f64" strokeWidth="1.5" />
          </g>
        </g>

        {/* Pinned Artistic Anatomical Skeleton & Rose Sketch Note on Wall */}
        <g transform="translate(1180, 280) rotate(-3)">
          {/* Paper Shadow */}
          <rect x="-6" y="-6" width="140" height="180" rx="3" fill="rgba(0,0,0,0.35)" filter="blur(4px)" />
          {/* Paper Sheet */}
          <rect x="0" y="0" width="130" height="170" rx="2" fill="url(#paperGrad)" />
          {/* Pushpin */}
          <circle cx="65" cy="10" r="4.5" fill="#bb2d3b" />
          <circle cx="64" cy="9" r="1.5" fill="#ff7b88" />

          {/* Delicate Anatomical Hand Skeleton Holding a Rose Illustration */}
          <g opacity={0.75} stroke="#3b2d28" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Skeletal Carpal & Metacarpals */}
            <path d="M 65 140 L 65 110 M 60 110 L 52 85 M 65 110 L 65 80 M 70 110 L 78 85" strokeWidth="2" />
            {/* Phalanges curving around stem */}
            <path d="M 52 85 Q 45 75 52 68 M 65 80 Q 65 65 68 60 M 78 85 Q 85 75 80 66" strokeWidth="1.6" />
            {/* Rose Stem */}
            <path d="M 50 120 Q 65 85 68 45" stroke="#483329" strokeWidth="2" />
            {/* Rose Leaves */}
            <path d="M 60 85 Q 48 80 54 75 Z" fill="#695345" />
            {/* Rose Bloom Outline */}
            <circle cx="70" cy="40" r="11" fill="rgba(165, 42, 42, 0.45)" stroke="#691a24" strokeWidth="1.8" />
            <path d="M 65 40 Q 70 34 75 40 Q 70 46 65 40" stroke="#691a24" strokeWidth="1.4" />
          </g>

          {/* Handwritten Style Notes */}
          <line x1="20" y1="150" x2="110" y2="150" stroke="#877567" strokeWidth="1" strokeDasharray="4 2" />
          <line x1="20" y1="158" x2="80" y2="158" stroke="#877567" strokeWidth="1" strokeDasharray="3 2" />
        </g>
      </svg>
    </div>
  );
};
