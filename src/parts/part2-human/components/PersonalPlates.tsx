import React, { useRef, useState } from 'react';
import { animated, useSprings } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';
import { Volume2, FlipHorizontal } from 'lucide-react';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { useAudioDirector } from '@/shared/audio/AudioDirector';
import { useQualityTier } from '@/shared/performance/QualityTierContext';
import { useResponsive } from '@/shared/responsive/useResponsive';
import { ThreeDCardBody, ThreeDCardContainer, ThreeDCardItem } from '@/shared/ui/ThreeDCard';
import { MemoryCard } from '@/shared/ui/ArchiveCards';

/**
 * Handcrafted art-film plates & tactile physics systems for Human World chapters:
 * - AcousticStringsPlate (Music: playable resonant strings wrapped inside ThreeDCard)
 * - SketchbookPlate (Drawing: graphite & dried blood line study)
 * - CardistryPlate (Cards: @use-gesture/react drag + @react-spring/web physics + flip reveal)
 * - ArchiveCuriosityPlate (Memory Museum: nonlinear vintage specimen pinboard)
 */

const GUITAR_NOTES = ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'] as const;

export const AcousticStringsPlate: React.FC<{
  imageSrc: string;
  imageAlt: string;
  aspectClass?: string;
}> = ({ imageSrc, imageAlt, aspectClass = 'aspect-[3/4]' }) => {
  const { prefersReducedMotion } = useAccessibility();
  const { isTouchViewport } = useQualityTier();
  const { audioEnabled, pluckString } = useAudioDirector('human');
  const [pluckedIdx, setPluckedIdx] = useState<number | null>(null);
  const [pluckTick, setPluckTick] = useState(0);
  const strummingRef = useRef<{ active: boolean; lastIdx: number | null }>({
    active: false,
    lastIdx: null,
  });

  const handlePluck = (idx: number) => {
    setPluckedIdx(idx);
    setPluckTick((t) => t + 1);
    pluckString(idx);
  };

  const handleStrumPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    strummingRef.current = { active: true, lastIdx: null };
    const hit =
      e.target instanceof HTMLElement ? e.target.closest<HTMLElement>('[data-string-idx]') : null;
    if (hit) {
      const idx = Number(hit.dataset.stringIdx);
      if (Number.isInteger(idx)) {
        strummingRef.current.lastIdx = idx;
        handlePluck(idx);
      }
    }
  };

  const handleStrumPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!strummingRef.current.active) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const hit = el instanceof HTMLElement ? el.closest<HTMLElement>('[data-string-idx]') : null;
    if (hit) {
      const idx = Number(hit.dataset.stringIdx);
      if (Number.isInteger(idx) && strummingRef.current.lastIdx !== idx) {
        strummingRef.current.lastIdx = idx;
        handlePluck(idx);
      }
    }
  };

  const handleStrumPointerEnd = () => {
    strummingRef.current.active = false;
    strummingRef.current.lastIdx = null;
  };

  return (
    <ThreeDCardContainer tone="human" maxTiltDeg={5.5}>
      <ThreeDCardBody
        data-cursor="PLUCK"
        className={`relative w-full ${aspectClass} overflow-hidden rounded-sm border border-human-sand/85 bg-human-parchment/90 p-3 sm:p-4 shadow-human-card group`}
      >
        <ThreeDCardItem
          translateZ={26}
          className="relative w-full h-full overflow-hidden rounded-[2px] bg-[#16110E]"
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-1000 ease-cinematic group-hover:scale-[1.03]"
          />

          {/* Sunlit vignette keeping photograph luminous & legible */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140E0C]/75 via-transparent to-[#F9F4E9]/10"
          />
        </ThreeDCardItem>

        {/* Interactive 6-string harmonic overlay at elevated 3D depth */}
        <ThreeDCardItem
          translateZ={52}
          className="absolute inset-y-6 right-5 sm:right-9 w-28 sm:w-36 z-20 flex flex-col justify-evenly touch-none"
        >
          <div
            role="group"
            aria-label="Interactive acoustic guitar strings"
            onPointerDown={handleStrumPointerDown}
            onPointerMove={handleStrumPointerMove}
            onPointerUp={handleStrumPointerEnd}
            onPointerCancel={handleStrumPointerEnd}
            className="w-full h-full flex flex-col justify-evenly"
          >
            {GUITAR_NOTES.map((note, idx) => {
              const isResonating = pluckedIdx === idx && !prefersReducedMotion;
              return (
                <button
                  key={`${note}-${isResonating ? pluckTick : 'idle'}`}
                  type="button"
                  data-string-idx={idx}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') handlePluck(idx);
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePluck(idx);
                  }}
                  aria-label={`Pluck acoustic string ${note}`}
                  className="group/str relative h-7 flex items-center justify-end focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-crimson"
                >
                  <span
                    className={`block w-full bg-gradient-to-r from-human-bone-white/30 via-[#E8DBC7]/95 to-brand-crimson-bright/95 transition-colors ${
                      isResonating ? 'sakho-string-plucked' : ''
                    }`}
                    style={{ height: `${1 + idx * 0.25}px` }}
                  />
                  <span className="ml-2 font-mono text-[9px] tracking-widest text-human-bone-white/85 group-hover/str:text-white">
                    {note}
                  </span>
                </button>
              );
            })}
          </div>
        </ThreeDCardItem>

        {/* Floating editorial resonance readout */}
        <ThreeDCardItem
          translateZ={64}
          className="pointer-events-none absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-human-bone-white/90"
        >
          <span className="inline-flex items-center gap-2 bg-[#140E0C]/55 backdrop-blur-[2px] px-2.5 py-1 rounded-full border border-human-bone-white/15">
            <Volume2 size={11} className="text-brand-crimson-bright shrink-0" />
            <span>
              {audioEnabled
                ? isTouchViewport
                  ? 'Resonance Live · Strum'
                  : 'Resonance Live · Pluck'
                : pluckedIdx !== null
                ? `Harmonic · ${GUITAR_NOTES[pluckedIdx]}`
                : isTouchViewport
                ? 'Tap or Strum Strings'
                : 'Hover or Strum Strings'}
            </span>
          </span>
        </ThreeDCardItem>
      </ThreeDCardBody>
    </ThreeDCardContainer>
  );
};

export const SketchbookPlate: React.FC = () => (
  <div
    data-cursor="INSPECT"
    className="relative w-full aspect-[4/3] overflow-hidden bg-[#F4EDE0] p-5 sm:p-8 flex items-center justify-center shadow-human-card group"
  >
    {/* Fine charcoal drafting ruler ticks */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 right-0 h-2 border-b border-human-sand/70 bg-[repeating-linear-gradient(90deg,#8B6B57_0,#8B6B57_1px,transparent_1px,transparent_12px)] opacity-25"
    />
    <svg
      viewBox="0 0 480 360"
      className="w-full h-full transition-transform duration-700 ease-cinematic group-hover:scale-[1.02]"
      fill="none"
      aria-label="Sketchbook botanical rose and graphite study illustration"
    >
      <rect x="34" y="34" width="412" height="292" rx="2" fill="#FAF5EA" stroke="#C9B6A4" strokeWidth="1.5" />
      <line x1="240" y1="34" x2="240" y2="326" stroke="#D4B79F" strokeWidth="1.5" />
      <path d="M235 34 Q240 180 235 326" stroke="#8B6B57" strokeOpacity="0.35" strokeWidth="1" />

      <circle cx="136" cy="148" r="46" stroke="#8B6B57" strokeWidth="0.9" strokeDasharray="3 4" />
      <line x1="82" y1="148" x2="190" y2="148" stroke="#8B6B57" strokeWidth="0.7" strokeOpacity="0.6" />
      <line x1="136" y1="90" x2="136" y2="235" stroke="#8B6B57" strokeWidth="0.7" strokeOpacity="0.6" />
      <path
        d="M104 148 C104 114 168 114 168 148 C168 168 158 178 154 196 L118 196 C114 178 104 168 104 148 Z"
        stroke="#1A1A1A"
        strokeWidth="1.4"
      />
      <circle cx="121" cy="148" r="9" stroke="#1A1A1A" strokeWidth="1.2" />
      <circle cx="151" cy="148" r="9" stroke="#1A1A1A" strokeWidth="1.2" />
      <path d="M136 158 L132 170 L140 170 Z" stroke="#1A1A1A" strokeWidth="1.1" />
      <path d="M122 184 H150 M126 180 V192 M136 180 V192 M146 180 V192" stroke="#1A1A1A" strokeWidth="1" />
      <path d="M88 262 C112 246 146 268 178 248" stroke="#8B6B57" strokeWidth="1" />

      <path d="M292 274 C312 224 338 176 356 128" stroke="#1A1A1A" strokeWidth="1.6" />
      <path d="M312 224 L300 214 M328 190 L342 186 M340 162 L328 154" stroke="#7A1E20" strokeWidth="1.4" />
      <circle cx="358" cy="116" r="24" fill="#7A1E20" fillOpacity="0.14" stroke="#7A1E20" strokeWidth="1.4" />
      <path
        d="M358 98 C372 98 378 114 366 126 C356 134 342 126 346 112 C349 102 362 104 362 114 C362 120 353 120 353 114"
        stroke="#7A1E20"
        strokeWidth="1.5"
      />
      <circle cx="384" cy="248" r="7" fill="#7A1E20" fillOpacity="0.75" />
      <circle cx="398" cy="260" r="2.5" fill="#7A1E20" fillOpacity="0.55" />

      <g transform="translate(278 265) rotate(-26)">
        <rect x="0" y="0" width="132" height="7" rx="1.5" fill="#2A2421" />
        <polygon points="132,0 146,3.5 132,7" fill="#D4B79F" />
        <polygon points="141,2.2 146,3.5 141,4.8" fill="#1A1A1A" />
      </g>
    </svg>
  </div>
);

interface CardDeckSpec {
  id: string;
  label: string;
  suit: string;
  theme: 'obsidian' | 'crimson' | 'parchment';
  reverseNote: string;
}

const CARD_DECK: CardDeckSpec[] = [
  { id: 'c1', label: 'I · Thorn', suit: '♠', theme: 'obsidian', reverseNote: 'Discipline shapes beauty.' },
  { id: 'c2', label: 'II · Blood', suit: '♥', theme: 'crimson', reverseNote: 'Pulse beneath the paper.' },
  { id: 'c3', label: 'III · Bone', suit: '♦', theme: 'parchment', reverseNote: 'What endures after noise.' },
  { id: 'c4', label: 'IV · Rose', suit: '♣', theme: 'crimson', reverseNote: 'Delicate, sharp, unafraid.' },
  { id: 'c5', label: 'V · Void', suit: '✦', theme: 'obsidian', reverseNote: 'Stillness before creation.' },
];

type SpreadFormation = 'fan' | 'cascade' | 'scatter';

/**
 * Interactive Tactile Cardistry Flourish powered by @react-spring/web + @use-gesture/react.
 * Drag any individual card with spring inertia, or click to flip between Suit Face & Margin Aphorism.
 */
export const CardistryPlate: React.FC = () => {
  const { prefersReducedMotion } = useAccessibility();
  const { isMobile, windowWidth } = useResponsive();
  const spreadScale = windowWidth < 400 ? 0.58 : isMobile ? 0.74 : 1;

  const [formation, setFormation] = useState<SpreadFormation>('fan');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [flippedMap, setFlippedMap] = useState<Record<number, boolean>>({});
  const [dragState, setDragState] = useState<{ idx: number; dx: number; dy: number } | null>(null);

  const cycleFormation = () => {
    setFormation((prev) =>
      prev === 'fan' ? 'cascade' : prev === 'cascade' ? 'scatter' : 'fan'
    );
  };

  const toggleFlip = (idx: number) => {
    setFlippedMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const [springs] = useSprings(
    CARD_DECK.length,
    (idx) => {
      const center = (CARD_DECK.length - 1) / 2;
      const offset = idx - center;
      const isHovered = hoveredIdx === idx;
      const isDragging = dragState?.idx === idx;
      const dragX = isDragging ? dragState.dx : 0;
      const dragY = isDragging ? dragState.dy : 0;

      if (prefersReducedMotion) {
        return {
          x: offset * 34 * spreadScale,
          y: Math.abs(offset) * 6,
          rot: offset * 11,
          scale: 1,
          immediate: true,
        };
      }

      if (formation === 'scatter') {
        const scatterPos = [
          [-120, -28, -22],
          [-56, 22, 9],
          [8, -14, -4],
          [72, 26, 17],
          [134, -22, 28],
        ][idx];
        return {
          x: scatterPos[0] * spreadScale + dragX,
          y: scatterPos[1] + dragY + (isHovered && !isDragging ? -12 : 0),
          rot: scatterPos[2],
          scale: isDragging ? 1.12 : isHovered ? 1.07 : 1,
          config: isDragging ? { mass: 1, tension: 380, friction: 24 } : { mass: 1.1, tension: 210, friction: 20 },
        };
      }

      if (formation === 'cascade') {
        return {
          x: offset * 56 * spreadScale + dragX,
          y: offset * 14 + dragY + (isHovered && !isDragging ? -16 : 0),
          rot: offset * 6,
          scale: isDragging ? 1.12 : isHovered ? 1.07 : 1,
          config: { mass: 1, tension: 250, friction: 22 },
        };
      }

      return {
        x: offset * 42 * spreadScale + dragX,
        y: Math.abs(offset) * 7 + dragY + (isHovered && !isDragging ? -16 : 0),
        rot: offset * 13,
        scale: isDragging ? 1.12 : isHovered ? 1.08 : 1,
        config: { mass: 1, tension: 260, friction: 22 },
      };
    },
    [formation, hoveredIdx, dragState, prefersReducedMotion, spreadScale]
  );

  const bindDrag = useDrag(
    ({ args: [idx], active, movement: [mx, my], tap }) => {
      if (tap) {
        toggleFlip(idx as number);
        return;
      }
      if (active) {
        setDragState({ idx: idx as number, dx: mx, dy: my });
      } else {
        setDragState(null);
      }
    },
    { filterTaps: true }
  );

  return (
    <div
      data-cursor="DRAG"
      className="relative w-full min-h-[340px] sm:min-h-[380px] rounded-sm overflow-hidden border-y border-human-sand/75 bg-[#EBE0CE] px-4 py-6 sm:px-8 flex flex-col justify-between select-none"
    >
      {/* Top Status & Controls */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-human-taupe">
        <span>Tactile Deck &middot; {formation} &middot; Drag or Tap Card</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const allFlipped = CARD_DECK.every((_, i) => flippedMap[i]);
              const next: Record<number, boolean> = {};
              CARD_DECK.forEach((_, i) => {
                next[i] = !allFlipped;
              });
              setFlippedMap(next);
            }}
            aria-label="Flip all playing cards"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-human-sand bg-human-bone-white/90 text-human-ink hover:border-brand-crimson hover:text-brand-crimson transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
          >
            <FlipHorizontal size={11} />
            <span>Flip Deck</span>
          </button>

          <button
            type="button"
            onClick={cycleFormation}
            aria-label="Cycle cardistry card flourish formation"
            className="px-3 py-1 rounded-full border border-human-sand bg-human-bone-white/90 text-human-ink hover:border-brand-crimson hover:text-brand-crimson transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
          >
            Flourish &rarr;
          </button>
        </div>
      </div>

      {/* Interactive Physics Stage (outer background allows pan-y page scrolling; cards themselves capture drag) */}
      <div
        role="region"
        aria-label={`Cardistry flourish in ${formation} layout. Drag any card or click a card to flip it.`}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setHoveredIdx(null);
        }}
        className="relative flex-1 flex items-center justify-center py-6 touch-pan-y"
      >
        <div
          aria-hidden="true"
          className="absolute bottom-2 w-64 h-6 rounded-full bg-black/15 blur-sm pointer-events-none"
        />

        {springs.map((style, idx) => {
          const card = CARD_DECK[idx];
          const isFlipped = !!flippedMap[idx];
          const isDragging = dragState?.idx === idx;
          const bgClasses =
            card.theme === 'crimson'
              ? 'bg-[#2B1113] border-[#A8282B]/70 text-human-bone-white'
              : card.theme === 'parchment'
              ? 'bg-[#F9F4E9] border-[#8B6B57] text-[#1A1A1A]'
              : 'bg-[#141111] border-[#D4B79F]/70 text-[#E8DBC7]';

          return (
            <animated.div
              key={card.id}
              {...bindDrag(idx)}
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label={`${card.label} card — click to flip or drag`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleFlip(idx);
                }
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHoveredIdx(idx);
              }}
              style={{
                transform: style.x.to(
                  (xVal) =>
                    `translate3d(${xVal}px, ${style.y.get()}px, 0) rotate(${style.rot.get()}deg) scale(${style.scale.get()}) rotateY(${
                      isFlipped ? 180 : 0
                    }deg)`
                ),
                transformStyle: 'preserve-3d',
                zIndex: isDragging ? 40 : hoveredIdx === idx ? 30 : idx + 1,
                touchAction: 'none',
              }}
              className={`absolute w-20 h-32 sm:w-28 sm:h-40 rounded-xl border shadow-[0_14px_30px_rgba(26,26,26,0.24)] p-2 flex flex-col justify-between cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson ${bgClasses}`}
            >
              {isFlipped ? (
                <div
                  style={{ transform: 'rotateY(180deg)' }}
                  className="h-full w-full rounded-lg border border-brand-crimson/55 p-2 flex flex-col items-center justify-center text-center gap-1.5"
                >
                  <span className="font-mono text-[8px] tracking-widest uppercase text-brand-crimson-bright">
                    {card.label}
                  </span>
                  <p className="font-editorial italic text-xs leading-snug">
                    &ldquo;{card.reverseNote}&rdquo;
                  </p>
                </div>
              ) : (
                <div className="h-full w-full rounded-lg border border-current/25 p-2 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[9px] font-mono">
                    <span>{card.suit}</span>
                    <span>115</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span
                      className={`text-2xl ${
                        card.theme === 'parchment' ? 'text-brand-crimson' : 'text-brand-crimson-bright'
                      }`}
                    >
                      {card.suit}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[8px] font-ui uppercase tracking-widest opacity-80">
                    <span>{card.label}</span>
                  </div>
                </div>
              )}
            </animated.div>
          );
        })}
      </div>
    </div>
  );
};

export const GamingPlate: React.FC = () => (
  <div className="relative w-full aspect-[4/3] overflow-hidden border border-human-sand/70 bg-[#F4EDE0] p-6 flex items-center justify-center shadow-human-card group">
    <svg
      viewBox="0 0 480 360"
      className="w-full h-full transition-transform duration-700 ease-cinematic group-hover:scale-[1.03]"
      fill="none"
      aria-label="Editorial architectural composition representing atmospheric game worlds"
    >
      <rect x="44" y="34" width="392" height="292" rx="4" fill="#FAF5EA" stroke="#D4B79F" strokeWidth="1.2" />
      <path
        d="M150 326 V164 C150 100 330 100 330 164 V326"
        fill="#1A1212"
        stroke="#8B6B57"
        strokeWidth="2"
      />
      <circle cx="240" cy="164" r="32" fill="#7A1E20" fillOpacity="0.82" />
      <path d="M150 245 L205 218 L258 238 L330 206 V326 H150 Z" fill="#2B1113" />
      <path d="M150 278 L225 256 L285 274 L330 262 V326 H150 Z" fill="#110C0C" />
      <circle cx="240" cy="164" r="56" stroke="#D4B79F" strokeWidth="0.8" strokeDasharray="2 5" strokeOpacity="0.55" />
    </svg>
  </div>
);

/**
 * Nonlinear vintage Archive Museum plate built on MemoryCard 3D planes.
 */
export const CuriosityPlate: React.FC = () => (
  <MemoryCard maxTiltDeg={7} cursorLabel="ARCHIVE" bodyClassName="p-5 aspect-[4/3] flex items-center justify-center bg-[#EDE1CE]">
    {/* Z=28 Back offset specimen photograph */}
    <ThreeDCardItem
      translateZ={28}
      rotateZ={-3}
      className="absolute left-6 top-6 w-[56%] aspect-[4/3] bg-human-bone-white p-1.5 border border-human-sand/80 shadow-human-card"
    >
      <img
        src={PART1_ASSETS.artwork.humanWorkspaceScene.src}
        alt="Atelier studio desk print"
        loading="lazy"
        className="w-full h-full object-cover saturate-75"
      />
      <span className="block pt-1 font-mono text-[8px] uppercase tracking-widest text-human-taupe">
        ARC-01 · ATELIER DESK
      </span>
    </ThreeDCardItem>

    {/* Z=72 Front layered botanical specimen card */}
    <ThreeDCardItem
      translateZ={72}
      rotateZ={3}
      className="relative z-10 ml-auto mt-10 w-[48%] aspect-square bg-human-bone-white/95 p-3 border border-brand-crimson/35 shadow-human-card flex flex-col justify-between"
    >
      <div className="flex items-center justify-between text-[8px] font-mono uppercase tracking-widest text-brand-crimson">
        <span>MEM-06</span>
        <span>OPEN</span>
      </div>
      <img
        src={PART1_ASSETS.artwork.botanicalRoses.src}
        alt="Pressed crimson rose specimen"
        loading="lazy"
        className="w-20 h-20 mx-auto object-contain opacity-85"
      />
      <p className="font-signature text-lg text-center text-brand-crimson leading-none">
        Living Archive
      </p>
    </ThreeDCardItem>
  </MemoryCard>
);
