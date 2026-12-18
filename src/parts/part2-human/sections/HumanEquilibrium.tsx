import React, { Suspense, useEffect, useRef, useState } from 'react';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useQualityTier } from '@/shared/performance/QualityTierContext';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { cn } from '@/shared/ui/Button';
import { EquilibriumCubeFallback } from '@/parts/part4-connection/components/EquilibriumCubeFallback';
import { mechanicalEquilibriumCopy } from '../data/humanContent';

const LazyGlassCubeStage = React.lazy(
  () => import('@/parts/part4-connection/scene/GlassCubeStage')
);

type PoleFocus = 'human' | 'equilibrium' | 'skeleton';

/**
 * 04 · Mechanical Equilibrium
 * Museum-grade installation preserving the untouched WebGL 2 GlassCube sculpture
 * framed strictly as a kinetic meditation on balance and opposing forces.
 */
export const HumanEquilibrium: React.FC = () => {
  const { prefersReducedMotion } = useAccessibility();
  const {
    effectiveTier,
    adaptiveProfile,
    allowWebGL2,
    isCompactViewport,
    isTouchViewport,
  } = useQualityTier();

  const [focusPole, setFocusPole] = useState<PoleFocus>('equilibrium');
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: '220px', threshold: 0.04 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <EditorialSection
      id="human-equilibrium"
      ariaLabel="04 Mechanical Equilibrium"
      className="relative py-24 sm:py-32 border-t border-human-sand/55 bg-human-parchment/30 overflow-hidden"
    >
      <EnvironmentalBackdrop mood="human-atelier" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary GlassCube Sculpture Stage */}
          <div className="lg:col-span-7 space-y-5">
            <div
              ref={stageRef}
              className="relative w-full aspect-square max-w-[360px] sm:max-w-[540px] max-h-[380px] sm:max-h-[500px] mx-auto flex items-center justify-center overflow-visible"
            >
              {allowWebGL2 && hasEnteredView ? (
                <Suspense
                  fallback={
                    <EquilibriumCubeFallback
                      focusPole={focusPole}
                      reducedMotion={prefersReducedMotion}
                    />
                  }
                >
                  <LazyGlassCubeStage
                    focusPole={focusPole}
                    effectiveTier={effectiveTier}
                    adaptiveProfile={adaptiveProfile}
                    isCompactViewport={isCompactViewport}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </Suspense>
              ) : (
                <EquilibriumCubeFallback
                  focusPole={focusPole}
                  reducedMotion={prefersReducedMotion}
                />
              )}
            </div>

            {/* Illumination Mood Register — Restrained Light Shift Controls */}
            <div className="space-y-2.5 text-center">
              <div
                role="group"
                aria-label="Adjust internal illumination tone"
                className="flex flex-wrap items-center justify-center gap-2"
              >
                {(
                  [
                    { id: 'human', label: 'Warm Daylight' },
                    { id: 'equilibrium', label: 'Balanced Light' },
                    { id: 'skeleton', label: 'Deep Crimson' },
                  ] as const
                ).map((pole) => {
                  const selected = focusPole === pole.id;
                  return (
                    <button
                      key={pole.id}
                      type="button"
                      onClick={() => setFocusPole(pole.id)}
                      aria-pressed={selected}
                      className={cn(
                        'px-3.5 py-1.5 rounded-full border text-[10px] font-mono uppercase tracking-[0.18em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
                        selected
                          ? 'bg-brand-crimson border-brand-crimson-bright text-human-bone-white'
                          : 'border-human-sand bg-human-bone-white/75 text-human-ink hover:border-brand-crimson'
                      )}
                    >
                      {pole.label}
                    </button>
                  );
                })}
              </div>

              <p className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-human-taupe/75">
                {isTouchViewport
                  ? mechanicalEquilibriumCopy.instructionTouch
                  : mechanicalEquilibriumCopy.instructionDesktop}
              </p>
            </div>
          </div>

          {/* Right Museum Installation Editorial Text */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-ui text-[11px] tracking-[0.28em] uppercase text-brand-crimson">
              {mechanicalEquilibriumCopy.kicker}
            </p>

            <SplitHeadline
              as="h2"
              mode="words"
              className="font-editorial text-4xl sm:text-5xl font-semibold tracking-[0.015em] text-human-ink leading-[1.06]"
            >
              {mechanicalEquilibriumCopy.title}
            </SplitHeadline>

            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-human-taupe">
              {mechanicalEquilibriumCopy.subtitle}
            </p>

            <blockquote className="font-editorial italic text-2xl sm:text-[1.6rem] text-human-ink leading-snug border-l-2 border-brand-crimson/70 pl-5 py-1">
              &ldquo;{mechanicalEquilibriumCopy.leadQuote}&rdquo;
            </blockquote>

            <p className="font-editorial text-lg text-human-taupe leading-[1.82]">
              {mechanicalEquilibriumCopy.supportingCopy}
            </p>
          </div>
        </div>
      </div>
    </EditorialSection>
  );
};
