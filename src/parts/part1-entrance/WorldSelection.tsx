import React, { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { RotateCcw, ArrowLeft } from 'lucide-react';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { WorldMode, useWorldModeController } from '@/shared/world/WorldModeController';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useDepthParallax } from '@/shared/motion/MotionSystem';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { AudioToggleButton } from '@/shared/audio/AudioToggleButton';
import { WorldCard } from './WorldCard';

export interface WorldSelectionProps {
  onSelectWorld: (world: WorldMode) => void;
  onReplayIntro: () => void;
  onReturnToLanding: () => void;
}

/**
 * WorldSelection (Part 1D — Choose Your World)
 * Dark obsidian gothic ruins stage pairing FallingPetals, atmosphere shifts on portal hover,
 * SplitType headline reveals, & @use-gesture/react perspective cards.
 */
export const WorldSelection: React.FC<WorldSelectionProps> = ({
  onSelectWorld,
  onReplayIntro,
  onReturnToLanding,
}) => {
  const { selectedWorld } = useWorldModeController();
  const { prefersReducedMotion } = useAccessibility();
  const [hoveredPortal, setHoveredPortal] = useState<WorldMode | null>(null);

  const rootRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  const parallaxSpecs = useMemo(
    () => [{ ref: backdropRef, strengthX: -6, strengthY: -5 }],
    []
  );
  useDepthParallax(parallaxSpecs);

  useGSAP(
    () => {
      if (prefersReducedMotion) {
        gsap.set([headingRef.current, cardsRef.current], { opacity: 1, y: 0 });
        return;
      }

      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(headingRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.75 })
        .fromTo(
          cardsRef.current?.children ?? [],
          { opacity: 0, y: 24, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.14 },
          0.2
        );
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={rootRef}
      aria-label="Choose Your World"
      className="relative min-h-[100dvh] w-full bg-skeleton-void text-skeleton-ash flex flex-col justify-between overflow-hidden px-4 sm:px-8 py-6 sm:py-8"
    >
      {/* Background Bespoke Gothic Ruins & Dynamic Portal Temperature Wash */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={PART1_ASSETS.artwork.darkRuinsBackdrop.src}
          alt=""
          className="w-full h-full object-cover opacity-55 scale-[1.03]"
        />
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background:
              hoveredPortal === 'human'
                ? 'radial-gradient(circle at 28% 45%, rgba(232, 219, 199, 0.22) 0%, rgba(11, 11, 11, 0.78) 60%, rgba(11, 11, 11, 0.96) 100%)'
                : hoveredPortal === 'skeleton'
                ? 'radial-gradient(circle at 72% 45%, rgba(168, 40, 43, 0.28) 0%, rgba(11, 11, 11, 0.74) 58%, rgba(11, 11, 11, 0.96) 100%)'
                : 'radial-gradient(circle at 50% 30%, rgba(122, 30, 32, 0.14) 0%, rgba(11, 11, 11, 0.72) 60%, rgba(11, 11, 11, 0.94) 100%)',
          }}
        />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-20 max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onReturnToLanding}
          className="inline-flex items-center gap-2 text-[11px] font-ui tracking-[0.22em] uppercase text-skeleton-bone/75 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded px-2 py-1"
        >
          <ArrowLeft size={13} />
          <span>Entrance</span>
        </button>

        <span className="font-logo text-2xl sm:text-3xl tracking-tight text-skeleton-ash/95 select-none">
          SAKHO<span className="text-brand-crimson-bright">115</span>
        </span>

        <div className="flex items-center gap-3">
          <AudioToggleButton worldMode={hoveredPortal ?? 'skeleton'} />
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 text-[11px] font-ui tracking-[0.2em] uppercase text-skeleton-bone/75 hover:text-brand-crimson-bright transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded px-2 py-1"
          >
            <RotateCcw size={12} />
            <span>Replay Intro</span>
          </button>
        </div>
      </header>

      {/* Main Choose Your World Stage */}
      <main className="relative z-20 max-w-6xl w-full mx-auto my-auto py-8 sm:py-10">
        <div ref={headingRef} className="text-center space-y-2.5 mb-8 sm:mb-12">
          <p className="font-signature text-2xl sm:text-3xl text-[#E9B3B5] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Two Realms of One Identity
          </p>
          <SplitHeadline
            as="h2"
            mode="chars"
            triggerOnMount
            delay={0.18}
            className="font-editorial text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[0.08em] uppercase text-skeleton-ash leading-tight"
          >
            Choose Your World
          </SplitHeadline>
          <div className="flex items-center justify-center gap-3 pt-1">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-brand-crimson/70" />
            <span className="text-brand-crimson text-xs">&#10022;</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-brand-crimson/70" />
          </div>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <WorldCard
            world="human"
            isSelected={selectedWorld === 'human'}
            onSelect={onSelectWorld}
            onHoverChange={setHoveredPortal}
          />
          <WorldCard
            world="skeleton"
            isSelected={selectedWorld === 'skeleton'}
            onSelect={onSelectWorld}
            onHoverChange={setHoveredPortal}
          />
        </div>
      </main>

      {/* Ambient Footer Margin */}
      <footer className="relative z-20 max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono tracking-[0.18em] uppercase text-skeleton-bone/55 pt-2">
        <span>Identity Selection &middot; Persistent Across Session</span>
        <span>Switch Anytime via Global Navigation</span>
      </footer>
    </section>
  );
};
