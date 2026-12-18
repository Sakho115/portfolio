import React from 'react';

export const ColorGrade: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
      {/* 1. Warm Golden Hour Anime Tone Curve Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(135deg, rgba(255, 215, 160, 0.12) 0%, rgba(255, 180, 130, 0.08) 50%, rgba(40, 30, 50, 0.15) 100%)',
          mixBlendMode: 'soft-light',
        }}
      />

      {/* 2. Soft Atmospheric Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 45% 45%, rgba(0,0,0,0) 62%, rgba(14, 12, 16, 0.45) 100%)',
        }}
      />

      {/* 3. Subtle Film Contrast Edge */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: 'inset 0 0 100px rgba(10, 8, 15, 0.35)',
        }}
      />
    </div>
  );
};
