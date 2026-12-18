import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface CinematicCameraProps {
  children: React.ReactNode;
}

export const CinematicCamera: React.FC<CinematicCameraProps> = ({ children }) => {
  const frame = useCurrentFrame();

  // Smooth cinematic camera progression across 180 frames:
  // Scene 1: F0 - F30: 1.0 -> 1.04
  // Scene 2: F30 - F60: 1.04 -> 1.10
  // Scene 3: F60 - F120: 1.10 -> 1.18
  // Scene 4: F120 - F180: 1.18 -> 1.28
  const scale = interpolate(
    frame,
    [0, 30, 60, 120, 180],
    [1.0, 1.04, 1.10, 1.18, 1.28],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Optical Pan X: Centers the action smoothly
  const panX = interpolate(
    frame,
    [0, 30, 60, 120, 180],
    [0, -25, -60, -95, -145],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Optical Pan Y: Tilt toward the desk plane
  const panY = interpolate(
    frame,
    [0, 30, 60, 120, 180],
    [0, -15, -35, -60, -95],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Subtle weighted dolly breath
  const subtleDollyBreathX = Math.sin(frame * 0.03) * 1.0;
  const subtleDollyBreathY = Math.cos(frame * 0.025) * 0.7;

  const totalTranslateX = panX + subtleDollyBreathX;
  const totalTranslateY = panY + subtleDollyBreathY;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        transformOrigin: '960px 680px',
        transform: `scale(${scale}) translate(${totalTranslateX}px, ${totalTranslateY}px)`,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
};
