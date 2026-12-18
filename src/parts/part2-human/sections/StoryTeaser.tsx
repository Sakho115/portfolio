import React, { useMemo, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { useDepthParallax } from '@/shared/motion/MotionSystem';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { MagneticElement } from '@/shared/interactions/MagneticElement';
import { ThreeDCardBody, ThreeDCardContainer, ThreeDCardItem } from '@/shared/ui/ThreeDCard';
import { STORY_TEASER_DATA } from '@/parts/story/data/storyContent';

export interface StoryTeaserProps {
  onEnterStory: () => void;
}

/**
 * Stage One — Human World Biography Teaser ("THE BOY BEHIND THE BONES")
 * Compact editorial opening inviting readers into the full 12-chapter chronicle at /story.
 * Avoids SaaS cards; pairs oversized serif typography, Human Sakho HS-002 cutout, and warm parchment depth.
 */
export const StoryTeaser: React.FC<StoryTeaserProps> = ({ onEnterStory }) => {
  const numeralRef = useRef<HTMLDivElement | null>(null);
  const cutoutRef = useRef<HTMLDivElement | null>(null);

  const parallaxSpecs = useMemo(
    () => [
      { ref: numeralRef, strengthX: -10, strengthY: -6 },
      { ref: cutoutRef, strengthX: 8, strengthY: 5 },
    ],
    []
  );
  useDepthParallax(parallaxSpecs);

  return (
    <EditorialSection
      id="human-story-teaser"
      ariaLabel="The Boy Behind The Bones — Biography Teaser"
      className="py-24 sm:py-32 border-t border-human-sand/65 bg-gradient-to-b from-human-bone-white via-[#F3E9D8]/55 to-human-parchment/35 overflow-hidden"
    >
      {/* Subtle oversized background archive watermark */}
      <div
        ref={numeralRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-0 z-0 overflow-hidden opacity-[0.09]"
      >
        <span className="sakho-chapter-numeral block text-[8rem] sm:text-[13rem] lg:text-[17rem] text-human-taupe whitespace-nowrap">
          CHRONICLE
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Metadata Line */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-human-sand/75 pb-4 mb-12 sm:mb-16">
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-brand-crimson">
            {STORY_TEASER_DATA.kicker}
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-human-taupe/85">
            {STORY_TEASER_DATA.metadata}
          </p>
        </div>

        {/* Asymmetric Editorial Teaser Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Manuscript Column */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="space-y-3">
              <SplitHeadline
                as="h2"
                mode="words"
                className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[0.02em] leading-[0.98] text-human-ink uppercase"
              >
                {STORY_TEASER_DATA.title}
              </SplitHeadline>

              <p className="font-editorial italic text-xl sm:text-2xl text-brand-crimson leading-snug">
                {STORY_TEASER_DATA.subtitle}
              </p>
            </div>

            <div className="w-14 h-[1.5px] bg-brand-crimson/75" aria-hidden="true" />

            <div className="space-y-4 font-editorial text-lg sm:text-[1.22rem] leading-[1.72] text-human-ink/90 max-w-2xl">
              {STORY_TEASER_DATA.paragraphs.map((paragraph, idx) => {
                const isQuestion = idx === STORY_TEASER_DATA.paragraphs.length - 2;
                const isClosing = idx === STORY_TEASER_DATA.paragraphs.length - 1;
                return (
                  <p
                    key={idx}
                    className={
                      isQuestion
                        ? 'pt-2 font-semibold text-human-ink tracking-[0.01em]'
                        : isClosing
                        ? 'font-signature text-3xl text-brand-crimson -mt-1'
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-6">
              <MagneticElement>
                <a
                  href="/story"
                  onClick={(e) => {
                    e.preventDefault();
                    onEnterStory();
                  }}
                  data-cursor="READ"
                  className="sakho-gothic-cta group inline-flex items-center gap-3.5 px-7 sm:px-9 py-3.5 rounded-xl font-ui text-xs sm:text-sm font-medium tracking-[0.24em] uppercase transition-all duration-300 ease-cinematic focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-4 focus-visible:ring-offset-human-bone-white active:scale-[0.98]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[4px] rounded-[9px] border border-human-bone-white/25"
                  />
                  <span className="relative z-10 inline-flex items-center gap-3">
                    <span>{STORY_TEASER_DATA.ctaLabel}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 ease-cinematic group-hover:translate-x-1.5"
                    />
                  </span>
                </a>
              </MagneticElement>

              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-human-taupe">
                Full Edition · /story
              </span>
            </div>
          </div>

          {/* Right Unboxed Human Sakho Cutout Stage wrapped in ThreeDCard */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <figure ref={cutoutRef} className="relative w-full max-w-[340px] sm:max-w-[400px]">
              <ThreeDCardContainer tone="human" maxTiltDeg={5}>
                <ThreeDCardBody
                  data-cursor="STORY"
                  className="relative rounded-t-[10px] bg-human-parchment/75 border border-human-sand/60 pt-4 px-4 pb-0 shadow-human-card"
                >
                  <ThreeDCardItem
                    translateZ={12}
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 -right-4 w-56 h-56 rounded-full opacity-55"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255, 224, 166, 0.55) 0%, rgba(122, 30, 32, 0.06) 55%, transparent 74%)',
                    }}
                  />

                  <ThreeDCardItem
                    translateZ={36}
                    className="relative z-10 aspect-[2/3] flex items-end justify-center pt-2"
                  >
                    <img
                      src={PART1_ASSETS.artwork.hs002HumanHero.src}
                      alt="Ashok (Human Sakho) — transparent cutout portrait"
                      loading="lazy"
                      width={682}
                      height={1024}
                      className="h-full w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(26,26,26,0.16)]"
                    />
                  </ThreeDCardItem>
                </ThreeDCardBody>
              </ThreeDCardContainer>

              <figcaption className="relative z-10 mt-3 pt-2 border-t border-human-sand/75 flex items-center justify-between text-[9.5px] font-mono tracking-[0.18em] uppercase text-human-taupe">
                <span>Ref // HS-002 · Ashok R.</span>
                <span className="text-brand-crimson">Unfinished</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </EditorialSection>
  );
};
