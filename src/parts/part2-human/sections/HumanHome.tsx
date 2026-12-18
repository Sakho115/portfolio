import React, { useMemo, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDown } from 'lucide-react';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useDepthParallax } from '@/shared/motion/MotionSystem';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { MagneticElement } from '@/shared/interactions/MagneticElement';
import {
  ThreeDCardBody,
  ThreeDCardContainer,
  ThreeDCardItem,
} from '@/shared/ui/ThreeDCard';
import { humanIntroduction } from '../data/humanContent';

export interface HumanHomeProps {
  onExploreStart?: () => void;
}

/**
 * 01 · The Introduction (HumanHome)
 * Literary magazine opening: Ashok R. (Known as Sakho), honest identity statement,
 * and approved HS-002 portrait wrapped inside ThreeDCard parallax relief.
 */
export const HumanHome: React.FC<HumanHomeProps> = ({ onExploreStart }) => {
  const { prefersReducedMotion } = useAccessibility();

  const rootRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const portraitPlaneRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);

  const parallaxSpecs = useMemo(
    () => [
      { ref: watermarkRef, strengthX: -10, strengthY: -6 },
      { ref: portraitPlaneRef, strengthX: 8, strengthY: 5 },
    ],
    []
  );
  useDepthParallax(parallaxSpecs);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(
          copyRef.current?.children ?? [],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.06 }
        )
        .fromTo(
          portraitPlaneRef.current,
          { opacity: 0, y: 24, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85 },
          0.08
        );
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={rootRef}
      id="human-home"
      aria-label="01 The Introduction — Ashok R."
      className="relative min-h-[calc(100dvh-4rem)] flex flex-col justify-center py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      {/* Afternoon sunlight aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[48rem] h-[48rem] opacity-55"
        style={{
          background:
            'radial-gradient(circle at 65% 32%, rgba(255, 224, 166, 0.52) 0%, rgba(232, 219, 199, 0.16) 48%, transparent 75%)',
        }}
      />

      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden opacity-[0.12]"
      >
        <span className="sakho-chapter-numeral block text-[8rem] sm:text-[13.5rem] lg:text-[19rem] text-human-sand whitespace-nowrap -ml-6">
          ASHOK &middot; SAKHO
        </span>
      </div>

      {/* Vertical archive spine strip */}
      <span
        aria-hidden="true"
        className="hidden xl:block sakho-vertical-label pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 z-20 font-mono text-[9px] tracking-[0.34em] uppercase text-human-taupe/65"
      >
        01 &middot; Studio Folio &middot; {humanIntroduction.identityMeta.instagram}
      </span>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left Editorial Author Introduction */}
        <div ref={copyRef} className="lg:col-span-6 space-y-5 order-2 lg:order-1">
          <div className="flex items-center gap-3 text-[11px] font-ui tracking-[0.26em] uppercase text-brand-crimson">
            <span>{humanIntroduction.kicker}</span>
            <span aria-hidden="true" className="h-px w-8 bg-brand-crimson/50" />
            <span className="font-mono text-human-taupe">{humanIntroduction.aliasLine}</span>
          </div>

          <SplitHeadline
            as="h1"
            mode="words"
            triggerOnMount
            className="font-editorial text-4xl sm:text-5xl lg:text-[3.85rem] font-semibold tracking-[0.015em] leading-[1.03] text-human-ink"
          >
            {humanIntroduction.headline}
          </SplitHeadline>

          <blockquote className="font-editorial italic text-xl sm:text-2xl text-human-ink/90 leading-relaxed max-w-xl border-l-2 border-brand-crimson/65 pl-4">
            &ldquo;{humanIntroduction.primaryQuote}&rdquo;
          </blockquote>

          <p className="font-editorial text-lg sm:text-[1.15rem] text-human-taupe leading-[1.78] max-w-xl">
            {humanIntroduction.secondaryStatement}
          </p>

          {/* Quiet Typographic Coordinates — Not SaaS Badges */}
          <dl className="pt-2 border-t border-human-sand/65 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[11px] font-mono tracking-[0.14em] uppercase text-human-taupe">
            <div>
              <dt className="sr-only">Study</dt>
              <dd>{humanIntroduction.identityMeta.academic}</dd>
            </div>
            <div className="sm:text-right">
              <dt className="sr-only">Location &amp; Handle</dt>
              <dd>
                {humanIntroduction.identityMeta.location} &middot;{' '}
                <a
                  href={humanIntroduction.identityMeta.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-crimson hover:underline underline-offset-4"
                >
                  {humanIntroduction.identityMeta.instagram}
                </a>
              </dd>
            </div>
          </dl>

          <div className="pt-3 flex flex-wrap items-center gap-6">
            <MagneticElement>
              <button
                type="button"
                data-cursor="EXPLORE"
                onClick={() => {
                  if (onExploreStart) {
                    onExploreStart();
                  } else {
                    document.getElementById('human-studio')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group inline-flex items-center gap-3 px-6 py-3 rounded-full border border-human-ink/30 bg-human-parchment/80 text-xs font-ui tracking-[0.22em] uppercase text-human-ink hover:border-brand-crimson hover:text-brand-crimson transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                <span>{humanIntroduction.ctaLabel}</span>
                <ArrowDown
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </button>
            </MagneticElement>
          </div>
        </div>

        {/* Right Canonical Human Sakho Portrait inside ThreeDCard */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
          <figure ref={portraitPlaneRef} className="relative w-full max-w-[430px]">
            <ThreeDCardContainer tone="human" maxTiltDeg={5.5}>
              <ThreeDCardBody
                data-cursor="SAKHO"
                className="relative rounded-sm border border-human-sand/70 bg-gradient-to-b from-human-bone-white/95 via-[#F7EFE1]/85 to-human-parchment/85 pt-6 px-4 pb-0 shadow-[0_22px_50px_rgba(44,32,22,0.12)]"
              >
                {/* Z=10 Sunlit Halo */}
                <ThreeDCardItem
                  translateZ={10}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-8 bottom-8 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 52% 40%, rgba(255, 224, 166, 0.56) 0%, rgba(232, 219, 199, 0.14) 58%, transparent 78%)',
                  }}
                />

                {/* Z=38 Canonical HS-002 Transparent Cutout */}
                <ThreeDCardItem
                  translateZ={38}
                  className="relative z-10 aspect-[3/4] flex items-end justify-center"
                >
                  <img
                    src={PART1_ASSETS.artwork.hs002HumanHero.src}
                    alt="Ashok R. (Human Sakho) — studio introduction portrait"
                    width={682}
                    height={1024}
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_30px_rgba(26,26,26,0.16)] select-none"
                  />
                </ThreeDCardItem>

                {/* Z=58 Foreground Crimson Rose Botanical Plane */}
                <ThreeDCardItem
                  translateZ={58}
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute -bottom-3 -left-8 w-32 h-32 z-20"
                >
                  <img
                    src={PART1_ASSETS.artwork.botanicalRoses.src}
                    alt=""
                    className="w-full h-full object-contain opacity-90 drop-shadow-[0_10px_18px_rgba(26,26,26,0.14)]"
                  />
                </ThreeDCardItem>
              </ThreeDCardBody>
            </ThreeDCardContainer>

            <figcaption className="mt-3 flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-human-taupe border-t border-human-sand/60 pt-2.5">
              <span>{humanIntroduction.identityMeta.name} &middot; HS-002</span>
              <span className="font-signature text-lg normal-case tracking-normal text-brand-crimson">
                {humanIntroduction.aliasLine}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
