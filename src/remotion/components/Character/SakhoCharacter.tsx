import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { SakhoHead } from './SakhoHead';
import { CardFlourish } from '../Cardistry/CardFlourish';

export const SakhoCharacter: React.FC = () => {
  const frame = useCurrentFrame();

  // Natural subtle chest & shoulder breathing displacement
  const breathing = Math.sin(frame * 0.08) * 2.2;

  // Head tilt progression across scenes
  const headRotation = interpolate(
    frame,
    [0, 50, 65, 115, 130, 180],
    [-2, -1, 3.5, 3.5, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const lookAtCards = interpolate(
    frame,
    [45, 65, 115, 135],
    [0, 1, 1, 0.4],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Right arm and hand tracking the card flourish
  const rightArmCutX = interpolate(
    frame,
    [60, 75, 92, 110, 122],
    [0, 50, 60, 15, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const rightArmCutY = interpolate(
    frame,
    [60, 75, 92, 110, 122],
    [0, -50, -65, -12, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Left arm subtle counter-balance
  const leftArmShiftX = interpolate(
    frame,
    [60, 75, 110, 122],
    [0, -18, -18, 0],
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
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute' }}
      >
        <defs>
          {/* Heather Grey Long-Sleeve Shirt Gradient (Matching Reference) */}
          <linearGradient id="sakhoShirtGrad" x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#d5d8df" />
            <stop offset="35%" stopColor="#be828a" />
            <stop offset="35%" stopColor="#bcc0ca" />
            <stop offset="70%" stopColor="#9a9fa9" />
            <stop offset="100%" stopColor="#757984" />
          </linearGradient>

          {/* Sleeve Shading */}
          <linearGradient id="sakhoSleeveGrad" x1="0%" y1="0%" x2="100%" y2="60%">
            <stop offset="0%" stopColor="#c8ccd4" />
            <stop offset="50%" stopColor="#a3a8b3" />
            <stop offset="100%" stopColor="#7a7f8a" />
          </linearGradient>

          {/* Hand Skin Gradient */}
          <linearGradient id="sakhoHandSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3be9b" />
            <stop offset="50%" stopColor="#d59572" />
            <stop offset="100%" stopColor="#a86846" />
          </linearGradient>
        </defs>

        {/* CHARACTER TORSO & SHOULDERS (Centered around x: 830-1080) */}
        <g transform={`translate(0, ${breathing})`}>
          {/* Upper Body Torso Silhouette */}
          <path
            d="M 885 530 Q 980 535 1065 575 L 1105 745 L 750 745 L 775 605 Q 815 535 885 530 Z"
            fill="url(#sakhoShirtGrad)"
          />

          {/* Crewneck Ribbed Collar */}
          <path
            d="M 875 528 Q 905 548 945 534 Q 920 520 875 528 Z"
            fill="#a1a5af"
            stroke="#656973"
            strokeWidth="2"
          />

          {/* Authentic Streetwear Graphic: "HOW SOON IS NOW?" with Cyan Stroke */}
          <g transform="translate(885, 580) rotate(1.5)">
            {/* Sky Blue Brush Stroke Accent */}
            <path
              d="M -18 20 Q 12 16 38 22 Q 55 14 82 18 Q 45 27 -18 20 Z"
              fill="#38bdf8"
              opacity={0.88}
            />
            {/* Streetwear Typography */}
            <text
              x="0"
              y="18"
              fill="#181a20"
              fontFamily="sans-serif"
              fontWeight="900"
              fontSize="17"
              letterSpacing="0.8"
            >
              HOW
            </text>
            <text
              x="14"
              y="35"
              fill="#181a20"
              fontFamily="sans-serif"
              fontWeight="900"
              fontSize="19"
              letterSpacing="1.2"
            >
              SOON
            </text>
            <text
              x="2"
              y="52"
              fill="#181a20"
              fontFamily="sans-serif"
              fontWeight="800"
              fontSize="14"
              letterSpacing="1"
            >
              is NOW?
            </text>
          </g>

          {/* Realistic Fabric Folds & Drapes on Torso */}
          <path
            d="M 800 635 Q 845 658 895 642"
            stroke="rgba(0,0,0,0.18)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 810 685 Q 865 710 935 690"
            stroke="rgba(0,0,0,0.15)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 985 625 Q 1030 655 1060 680"
            stroke="rgba(0,0,0,0.18)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          {/* LEFT FOREARM & HAND (Cradling the Base Card Deck) */}
          <g transform={`translate(${leftArmShiftX}, 0)`}>
            {/* Left Sleeve */}
            <path
              d="M 775 600 Q 745 660 775 725 L 835 730 Q 815 665 825 605 Z"
              fill="url(#sakhoSleeveGrad)"
            />
            {/* Sleeve Wrinkle */}
            <path d="M 762 675 Q 782 695 812 685" stroke="rgba(0,0,0,0.18)" strokeWidth="2.5" fill="none" />
            {/* Sleeve Cuff */}
            <ellipse cx="808" cy="728" rx="20" ry="8" fill="#8e929b" stroke="#5d616a" strokeWidth="1.2" />

            {/* Silver Bracelet on Left Wrist (Reference Photo) */}
            <ellipse cx="810" cy="731" rx="15" ry="4.5" fill="none" stroke="#e2e8f0" strokeWidth="2.8" />
            <ellipse cx="809" cy="730" rx="15" ry="4.5" fill="none" stroke="#ffffff" strokeWidth="1.2" />

            {/* Left Hand Articulation (Mechanics Grip supporting cards at x: 860, y: 720) */}
            <g transform="translate(812, 722)">
              {/* Palm Base */}
              <ellipse cx="28" cy="14" rx="20" ry="14" fill="url(#sakhoHandSkin)" />
              {/* Thumb wrapping along left border of cards */}
              <path
                d="M 14 6 Q 20 -10 32 -8 Q 36 -3 34 12"
                fill="url(#sakhoHandSkin)"
                stroke="#8f4f2c"
                strokeWidth="1.2"
              />
              {/* Index Finger gripping top corner */}
              <path
                d="M 36 8 Q 50 3 62 12 Q 58 19 42 19"
                fill="url(#sakhoHandSkin)"
                stroke="#8f4f2c"
                strokeWidth="1.2"
              />
              {/* Middle Finger wrapping around side */}
              <path
                d="M 34 18 Q 48 15 58 24 Q 54 29 38 27"
                fill="url(#sakhoHandSkin)"
                stroke="#8f4f2c"
                strokeWidth="1.2"
              />
              {/* Ring & Pinky supporting base */}
              <path
                d="M 30 26 Q 42 25 52 32 Q 47 37 32 34"
                fill="url(#sakhoHandSkin)"
                stroke="#8f4f2c"
                strokeWidth="1.2"
              />
            </g>
          </g>

          {/* RIGHT FOREARM & HAND (Executing Cuts, Spins & Flourishes) */}
          <g transform={`translate(${rightArmCutX}, ${rightArmCutY})`}>
            {/* Right Sleeve */}
            <path
              d="M 1045 590 Q 1025 655 985 705 L 945 682 Q 995 630 1015 580 Z"
              fill="url(#sakhoSleeveGrad)"
            />
            {/* Right Cuff */}
            <ellipse cx="962" cy="695" rx="18" ry="8" fill="#8e929b" stroke="#5d616a" strokeWidth="1.2" transform="rotate(-22 962 695)" />

            {/* Red Thread / Bracelet on Right Wrist (Exact Match to Reference Photo!) */}
            <ellipse cx="960" cy="699" rx="14" ry="4.5" fill="none" stroke="#dc2626" strokeWidth="3" transform="rotate(-22 960 699)" />
            <ellipse cx="959" cy="698" rx="14" ry="4.5" fill="none" stroke="#f87171" strokeWidth="1.2" transform="rotate(-22 959 698)" />

            {/* Right Hand Articulation (Gripping top packet / flourishing) */}
            <g transform="translate(935, 672)">
              {/* Palm */}
              <ellipse cx="0" cy="16" rx="18" ry="12" fill="url(#sakhoHandSkin)" />
              {/* Right Thumb (Pivot point) */}
              <path
                d="M -12 10 Q -26 3 -22 -10 Q -15 -14 -7 -2"
                fill="url(#sakhoHandSkin)"
                stroke="#8f4f2c"
                strokeWidth="1.2"
              />
              {/* Right Index Finger */}
              <path
                d="M -6 4 Q -16 -20 -7 -28 Q 0 -26 6 -8"
                fill="url(#sakhoHandSkin)"
                stroke="#8f4f2c"
                strokeWidth="1.2"
              />
              {/* Right Middle Finger */}
              <path
                d="M 6 8 Q 1 -16 9 -24 Q 17 -22 14 -4"
                fill="url(#sakhoHandSkin)"
                stroke="#8f4f2c"
                strokeWidth="1.2"
              />
              {/* Ring & Pinky */}
              <path
                d="M 14 14 Q 22 2 28 8 Q 25 17 16 21"
                fill="url(#sakhoHandSkin)"
                stroke="#8f4f2c"
                strokeWidth="1.2"
              />
            </g>
          </g>

          {/* SAKHO'S REFINED HEAD (Placed with natural anatomical proportion) */}
          <g transform="translate(805, 335)">
            <SakhoHead
              headRotation={headRotation}
              lookAtCardsProgress={lookAtCards}
            />
          </g>
        </g>
      </svg>

      {/* Physical Cardistry Flourish System (Centered directly between hands at x: 885, y: 715) */}
      <CardFlourish baseX={885} baseY={715} />
    </div>
  );
};
