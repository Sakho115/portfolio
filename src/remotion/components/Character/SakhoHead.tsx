import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface SakhoHeadProps {
  headRotation?: number;
  lookAtCardsProgress?: number;
}

export const SakhoHead: React.FC<SakhoHeadProps> = ({
  headRotation = 0,
  lookAtCardsProgress = 0,
}) => {
  const frame = useCurrentFrame();

  // Subtle glasses reflection shimmer
  const glintOpacity = interpolate(
    Math.sin(frame * 0.06),
    [-1, 1],
    [0.2, 0.55]
  );

  // Subtle natural blink at frames 42 and 134
  const isBlinking =
    (frame >= 40 && frame <= 44) || (frame >= 132 && frame <= 136);

  // Eye gaze direction
  const pupilOffsetY = interpolate(lookAtCardsProgress, [0, 1], [0, 2.5]);
  const pupilOffsetX = interpolate(lookAtCardsProgress, [0, 1], [0, 1.8]);

  return (
    <g transform={`rotate(${headRotation} 120 160)`}>
      <defs>
        {/* Skin Tone Gradient with Morning Sunlight Rim on Left */}
        <linearGradient id="sakhoSkin" x1="0%" y1="20%" x2="100%" y2="80%">
          <stop offset="0%" stopColor="#f3be9b" />
          <stop offset="30%" stopColor="#dfa480" />
          <stop offset="70%" stopColor="#c18361" />
          <stop offset="100%" stopColor="#965a39" />
        </linearGradient>

        {/* Neck Muscle Shading */}
        <linearGradient id="sakhoNeckShadow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#aa6d4c" />
          <stop offset="60%" stopColor="#7a4428" />
          <stop offset="100%" stopColor="#532d18" />
        </linearGradient>

        {/* Volumetric Dark Hair Gradient */}
        <linearGradient id="sakhoHairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3d2a23" />
          <stop offset="35%" stopColor="#241916" />
          <stop offset="85%" stopColor="#150e0b" />
          <stop offset="100%" stopColor="#0c0806" />
        </linearGradient>

        {/* Hair Highlight Strand Gradient */}
        <linearGradient id="hairHighlightGrad" x1="0%" y1="0%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#ffcaa3" />
          <stop offset="45%" stopColor="#bd7d53" />
          <stop offset="100%" stopColor="rgba(50,30,22,0)" />
        </linearGradient>
      </defs>

      {/* 1. Neck & Trapezius Connection */}
      <path
        d="M 95 160 Q 98 200 92 245 L 148 245 Q 146 195 138 158 Z"
        fill="url(#sakhoNeckShadow)"
      />
      {/* Sternocleidomastoid Muscle Definition */}
      <path
        d="M 108 178 Q 120 215 116 242"
        stroke="#6e391f"
        strokeWidth="2.8"
        fill="none"
        strokeLinecap="round"
      />
      {/* Neck Rim Light on Left */}
      <path
        d="M 96 170 Q 99 205 94 240"
        stroke="#fbd5bd"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        opacity={0.85}
      />

      {/* 2. Head & Jaw Anatomy (3/4 View, Facing Left toward Morning Light) */}
      <path
        d="M 72 105 Q 68 135 77 158 Q 88 180 114 182 Q 142 182 152 148 Q 158 112 148 85 Q 122 62 88 74 Z"
        fill="url(#sakhoSkin)"
      />

      {/* Jawline Shadow / Depth */}
      <path
        d="M 88 180 Q 114 182 142 182 Q 152 148 150 135 Q 138 165 114 172 Q 88 172 77 158 Z"
        fill="#753d23"
        opacity={0.4}
      />

      {/* 3. Trimmed Goatee & Jawline Beard (Exact Match to Reference Photo) */}
      <path
        d="M 76 156 Q 88 178 114 182 Q 138 180 146 160 Q 138 166 114 168 Q 89 166 82 152 Z"
        fill="#1e1410"
        opacity={0.92}
      />
      {/* Soul patch / chin tuft */}
      <ellipse cx="102" cy="164" rx="4.5" ry="6.5" fill="#1b120e" opacity={0.9} />

      {/* 4. Ear Anatomy */}
      <g transform="translate(142, 108)">
        <ellipse cx="6" cy="18" rx="10" ry="17" fill="#c68560" />
        <ellipse cx="6" cy="18" rx="7" ry="12" fill="#9f5a35" />
        <path d="M 4 8 Q 11 12 8 20 Q 5 26 8 30" stroke="#68341b" strokeWidth="2" fill="none" />
      </g>

      {/* 5. Facial Features */}
      {/* Eyebrows */}
      <path
        d="M 70 94 Q 85 86 102 90"
        stroke="#150e0b"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Subtle right eyebrow edge in perspective */}
      <path
        d="M 52 98 Q 58 93 64 97"
        stroke="#150e0b"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Eyes & Gaze */}
      {isBlinking ? (
        <path d="M 72 108 Q 84 114 96 108" stroke="#150e0b" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <g>
          {/* Upper Lash Line */}
          <path d="M 71 106 Q 84 100 97 106" stroke="#150e0b" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          {/* Sclera */}
          <path d="M 74 107 Q 84 103 95 107 Q 84 115 74 107 Z" fill="#fffefb" />
          {/* Iris (Warm dark espresso) */}
          <circle cx={84 + pupilOffsetX} cy={108 + pupilOffsetY} r="4.5" fill="#2b180d" />
          {/* Specular Catchlight */}
          <circle cx={82.5 + pupilOffsetX} cy={106.5 + pupilOffsetY} r="1.6" fill="#ffffff" />
          {/* Lower Eye Contour */}
          <path d="M 76 112 Q 84 115 94 112" stroke="#995836" strokeWidth="1.4" fill="none" />
        </g>
      )}

      {/* Nose Anatomy (3/4 Profile Bridge) */}
      <path
        d="M 76 96 Q 71 116 66 128 Q 72 133 80 130"
        stroke="#8f4f2c"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="78" cy="129" rx="3" ry="1.5" fill="#693318" />

      {/* Mustache (Neat, groomed) */}
      <path
        d="M 72 140 Q 82 137 94 141 Q 84 146 74 144 Z"
        fill="#1e1410"
        opacity={0.92}
      />

      {/* Mouth (Calm, artistic focus) */}
      <path
        d="M 76 148 Q 85 150 94 148"
        stroke="#5e2e18"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* 6. Eyeglasses (Angular Modern Dark Frames from Reference) */}
      <g>
        {/* Main Lens Frame */}
        <polygon
          points="66,98 103,96 100,119 68,121"
          fill="rgba(215, 238, 255, 0.15)"
          stroke="#121316"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Nose Bridge of Glasses */}
        <path d="M 66 105 Q 60 104 56 106" stroke="#121316" strokeWidth="2.5" fill="none" />
        {/* Secondary Lens Frame (Right side in perspective) */}
        <polygon
          points="46,102 56,105 54,118 43,114"
          fill="rgba(215, 238, 255, 0.1)"
          stroke="#121316"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Temple Arm to Ear */}
        <path d="M 103 97 L 144 108" stroke="#121316" strokeWidth="2.5" fill="none" />

        {/* Diagonal Lens Specular Sheen */}
        <line
          x1="70"
          y1="117"
          x2="90"
          y2="100"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity={glintOpacity}
        />
      </g>

      {/* 7. Volumetric Wavy Styled Hair (True Recreation of Reference Photo) */}
      <g>
        {/* Hair Base Volume */}
        <path
          d="M 64 100 Q 50 85 54 62 Q 58 38 80 26 Q 104 14 132 20 Q 162 26 174 54 Q 182 76 174 102 Q 166 120 154 134 Q 150 115 150 98 Q 145 60 120 48 Q 88 46 72 76 Z"
          fill="url(#sakhoHairGrad)"
        />

        {/* Textured Volumetric Wavy Strands & Crown */}
        <path
          d="M 68 50 Q 96 18 136 24 Q 158 32 165 55 Q 142 38 112 40 Q 84 42 68 50 Z"
          fill="#312019"
        />
        {/* Front Curly Tufts & Fringe */}
        <path
          d="M 54 78 Q 46 56 66 40 Q 82 32 94 44 Q 78 52 70 70 Q 64 82 54 78 Z"
          fill="#38241c"
        />
        <path
          d="M 88 42 Q 106 32 122 45 Q 108 55 90 52 Z"
          fill="#2b1b15"
        />
        <path
          d="M 125 35 Q 152 42 160 68 Q 146 58 130 52 Z"
          fill="#241712"
        />

        {/* Delicate Morning Sunlit Rim Highlights along Hair Silhouette */}
        <path
          d="M 52 80 Q 46 54 66 36 Q 90 20 125 21"
          stroke="url(#hairHighlightGrad)"
          strokeWidth="3.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 56 88 Q 50 98 65 104"
          stroke="url(#hairHighlightGrad)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Crown light sheen strands */}
        <path
          d="M 76 38 Q 102 28 128 35"
          stroke="#ffcaa3"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity={0.75}
        />
        <path
          d="M 62 62 Q 74 46 100 50"
          stroke="#ffcaa3"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
          opacity={0.65}
        />
      </g>
    </g>
  );
};
