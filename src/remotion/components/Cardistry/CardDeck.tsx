import React from 'react';

interface CardItemProps {
  x?: number;
  y?: number;
  rotation?: number;
  scale?: number;
  opacity?: number;
  elevation?: number;
}

export const CardItem: React.FC<CardItemProps> = ({
  x = 0,
  y = 0,
  rotation = 0,
  scale = 1,
  opacity = 1,
  elevation = 2,
}) => {
  const width = 64;
  const height = 92;

  const shadowBlur = elevation * 3;
  const shadowY = elevation * 2;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - width / 2,
        top: y - height / 2,
        width,
        height,
        transform: `rotate(${rotation}deg) scale(${scale})`,
        transformOrigin: 'center center',
        opacity,
        boxShadow: `0 ${shadowY}px ${shadowBlur}px rgba(0, 0, 0, ${Math.min(0.7, 0.25 + elevation * 0.08)})`,
        borderRadius: 4,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <svg width={width} height={height} viewBox="0 0 64 92">
        <defs>
          <linearGradient id="cardBackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1315" />
            <stop offset="50%" stopColor="#121012" />
            <stop offset="100%" stopColor="#0d0b0d" />
          </linearGradient>

          <radialGradient id="cardCenterRose" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e11d48" />
            <stop offset="50%" stopColor="#9f1239" />
            <stop offset="100%" stopColor="#4c0519" />
          </radialGradient>
        </defs>

        {/* Crisp Card White Border */}
        <rect x="0" y="0" width="64" height="92" rx="4" fill="#fafafa" />

        {/* Outer Black Margin */}
        <rect x="2" y="2" width="60" height="88" rx="3" fill="#121214" />

        {/* Crimson Red Inner Border Frame */}
        <rect
          x="5"
          y="5"
          width="54"
          height="82"
          rx="2"
          fill="url(#cardBackGrad)"
          stroke="#b91c1c"
          strokeWidth="1.2"
        />

        {/* Corner Geometric Filigree */}
        <path d="M 7 14 L 14 7 M 7 18 L 18 7" stroke="#dc2626" strokeWidth="0.8" opacity={0.7} />
        <path d="M 57 14 L 50 7 M 57 18 L 46 7" stroke="#dc2626" strokeWidth="0.8" opacity={0.7} />
        <path d="M 7 78 L 14 85 M 7 74 L 18 85" stroke="#dc2626" strokeWidth="0.8" opacity={0.7} />
        <path d="M 57 78 L 50 85 M 57 74 L 46 85" stroke="#dc2626" strokeWidth="0.8" opacity={0.7} />

        {/* Symmetric Diamond Lattice */}
        <polygon
          points="32,15 50,46 32,77 14,46"
          fill="none"
          stroke="#7f1d1d"
          strokeWidth="1"
          opacity={0.8}
        />
        <polygon
          points="32,22 45,46 32,70 19,46"
          fill="none"
          stroke="#991b1b"
          strokeWidth="0.8"
          opacity={0.6}
        />

        {/* Centered Gothic Rose Motif (Blood & Roses) */}
        <circle cx="32" cy="46" r="11" fill="url(#cardCenterRose)" />
        <circle cx="32" cy="46" r="8" fill="#e11d48" opacity={0.6} />
        {/* Rose Petal Geometry */}
        <path
          d="M 28 44 Q 32 40 36 44 Q 32 49 28 44 Z"
          fill="#ffe4e6"
          opacity={0.85}
        />
        <circle cx="32" cy="46" r="2.5" fill="#ffffff" opacity={0.9} />

        {/* Subtle Bone / Skull Corner Accents */}
        <circle cx="11" cy="11" r="1.5" fill="#fca5a5" opacity={0.6} />
        <circle cx="53" cy="11" r="1.5" fill="#fca5a5" opacity={0.6} />
        <circle cx="11" cy="81" r="1.5" fill="#fca5a5" opacity={0.6} />
        <circle cx="53" cy="81" r="1.5" fill="#fca5a5" opacity={0.6} />
      </svg>
    </div>
  );
};

export const CardPacket: React.FC<{
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  thickness?: number;
  elevation?: number;
}> = ({ x, y, rotation = 0, scale = 1, thickness = 3, elevation = 2 }) => {
  return (
    <div style={{ position: 'absolute', pointerEvents: 'none' }}>
      {/* Underlying cards in packet to give physical thickness */}
      {Array.from({ length: thickness }).map((_, idx) => (
        <CardItem
          key={idx}
          x={x + idx * 0.8}
          y={y + idx * 0.8}
          rotation={rotation + idx * 0.4}
          scale={scale}
          elevation={elevation - (thickness - idx) * 0.5}
        />
      ))}
      {/* Top card of packet */}
      <CardItem
        x={x}
        y={y}
        rotation={rotation}
        scale={scale}
        elevation={elevation}
      />
    </div>
  );
};
