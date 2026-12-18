import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CardItem, CardPacket } from './CardDeck';

interface CardFlourishProps {
  baseX?: number;
  baseY?: number;
}

export const CardFlourish: React.FC<CardFlourishProps> = ({
  baseX = 725,
  baseY = 885,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Initial State (Frames 0 - 60): Deck in Hand
  // 2. The Cut (Frames 60 - 75)
  const cutProgress = interpolate(frame, [60, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. The Packet Spin (Frames 75 - 92)
  const spinProgress = interpolate(frame, [75, 92], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 4. The Waterfall / Cascade (Frames 92 - 110)
  const cascadeProgress = interpolate(frame, [92, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 5. Square Up / Closure (Frames 110 - 122) with elastic spring
  const closeSpring = spring({
    frame: frame - 110,
    fps,
    config: {
      damping: 15,
      mass: 0.85,
      stiffness: 130,
    },
  });
  const closeProgress = frame < 110 ? 0 : Math.min(1, Math.max(0, closeSpring));

  // Finger tap at frame 126
  const tapDisplacement = interpolate(
    frame,
    [125, 128, 132],
    [0, -2, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // PACKET A (Bottom Packet / Cradled in Palm)
  const packetAX =
    baseX -
    cutProgress * 30 +
    closeProgress * 30;
  const packetAY =
    baseY +
    cutProgress * 6 -
    closeProgress * 6;
  const packetARot =
    -cutProgress * 12 +
    closeProgress * 12;

  // PACKET B (Middle Packet / Z-Cut Pillar)
  const packetBX =
    interpolate(cutProgress, [0, 1], [baseX, baseX + 16]) +
    spinProgress * 24 -
    closeProgress * 40;

  const packetBY =
    interpolate(cutProgress, [0, 1], [baseY, baseY - 58]) +
    spinProgress * 12 +
    closeProgress * 46;

  const packetBRot =
    interpolate(cutProgress, [0, 1], [0, -22]) +
    spinProgress * 14 +
    closeProgress * 8;

  // PACKET C (Top Packet / High Pivot & Spin)
  const packetCX =
    interpolate(cutProgress, [0, 1], [baseX, baseX + 68]) +
    spinProgress * 22 -
    closeProgress * 90;

  const packetCY =
    interpolate(cutProgress, [0, 1], [baseY, baseY - 92]) -
    spinProgress * 18 +
    closeProgress * 110;

  const packetCRot =
    interpolate(cutProgress, [0, 1], [0, 26]) +
    spinProgress * 180 -
    closeProgress * 206;

  // Dynamic Cascade Cards streaming from top to bottom
  const cascadeCards = [
    { delay: 0.0, seed: 1 },
    { delay: 0.16, seed: 2 },
    { delay: 0.32, seed: 3 },
    { delay: 0.48, seed: 4 },
    { delay: 0.64, seed: 5 },
    { delay: 0.80, seed: 6 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {/* 1. Packet A (Base Cradled Deck) */}
      <CardPacket
        x={packetAX}
        y={packetAY + tapDisplacement}
        rotation={packetARot}
        thickness={3}
        elevation={2.5}
      />

      {/* 2. Packet B (Middle Z-Cut Packet) */}
      {frame >= 60 && frame < 120 && (
        <CardPacket
          x={packetBX}
          y={packetBY}
          rotation={packetBRot}
          thickness={2}
          elevation={4}
        />
      )}

      {/* 3. Packet C (Top Flourish Packet) */}
      {frame >= 60 && frame < 120 && (
        <CardPacket
          x={packetCX}
          y={packetCY}
          rotation={packetCRot}
          thickness={2}
          elevation={5.5}
        />
      )}

      {/* 4. Cascade / Waterfall Cards (Frames 92 - 110) */}
      {frame >= 92 && frame <= 112 && (
        <div style={{ position: 'absolute', inset: 0 }}>
          {cascadeCards.map((card, i) => {
            const localProgress = Math.min(
              1,
              Math.max(0, (cascadeProgress - card.delay) / 0.36)
            );

            if (localProgress <= 0 || localProgress >= 1) return null;

            const topX = packetCX;
            const topY = packetCY;
            const bottomX = packetAX;
            const bottomY = packetAY;

            const arcOffset = Math.sin(localProgress * Math.PI) * (18 + card.seed * 3);

            const cardX = topX + (bottomX - topX) * localProgress - arcOffset;
            const cardY = topY + (bottomY - topY) * localProgress;
            const cardRot =
              26 +
              localProgress * 125 +
              Math.sin(localProgress * Math.PI) * 15;
            const elevation = 5 - localProgress * 2.5;

            return (
              <CardItem
                key={i}
                x={cardX}
                y={cardY}
                rotation={cardRot}
                elevation={elevation}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
