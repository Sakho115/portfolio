import React from 'react';
import { ArrowRight, Sun } from 'lucide-react';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { MagneticElement } from '@/shared/interactions/MagneticElement';

export interface StoryEpilogueProps {
  onReturnHuman: () => void;
  onEnterSkeleton: () => void;
}

/**
 * Full-screen dark-romantic chronicle ending unveiling the Skeleton Sakho identity:
 * SAKHO115 · SKELETON, BLOOD & ROSES
 * "Protecting Ashok's peaceful life, while never allowing his dreams to gather dust."
 */
export const StoryEpilogue: React.FC<StoryEpilogueProps> = ({
  onReturnHuman,
  onEnterSkeleton,
}) => {
  return (
    <section
      id="story-epilogue"
      aria-label="Chronicle Epilogue — Emergence of Skeleton Sakho"
      className="relative min-h-[100dvh] w-full bg-[#090708] text-skeleton-ash border-t border-skeleton-blood/80 py-20 sm:py-28 flex items-center overflow-hidden"
    >
      {/* Subtle Crimson Blood-Moon Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 68% 36%, rgba(122, 30, 32, 0.34) 0%, rgba(26, 15, 15, 0.85) 48%, #070607 100%)',
        }}
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Approved SK-002 Skeleton Hero Emergence */}
        <div className="lg:col-span-5 flex justify-center">
          <figure className="relative w-full max-w-[360px] sm:max-w-[410px]">
            <svg
              viewBox="0 0 360 480"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
              fill="none"
            >
              <path
                d="M42 465 V180 C42 74 126 24 180 18 C234 24 318 74 318 180 V465"
                stroke="#7A1E20"
                strokeWidth="1.2"
                strokeDasharray="4 5"
              />
            </svg>

            <div className="relative z-10 aspect-[2/3] flex items-end justify-center pt-6">
              <img
                src={PART1_ASSETS.artwork.sk002SkeletonHero.src}
                alt="Skeleton Sakho — Hooded Figure with Thorny Vines, Crimson Roses, and Restrained Blue Flame"
                loading="lazy"
                width={682}
                height={1024}
                className="h-full w-auto object-contain object-bottom drop-shadow-[0_22px_50px_rgba(0,0,0,0.92)]"
              />
            </div>

            <figcaption className="mt-3 pt-2 border-t border-skeleton-blood/75 flex items-center justify-between text-[9.5px] font-mono uppercase tracking-[0.2em] text-skeleton-bone/70">
              <span>Ref // SK-002 · Tomb Guardian</span>
              <span className="inline-flex items-center gap-1.5 text-brand-blue-flame">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue-flame shadow-[0_0_8px_rgba(56,189,248,0.85)]" />
                <span>Awakened</span>
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Right Monumental Final Screen Statement */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-brand-crimson-bright">
            End of Part One &middot; Chronicler&apos;s Oath
          </p>

          <div className="space-y-1">
            <h2 className="font-logo text-[4.5rem] sm:text-[6rem] lg:text-[7rem] leading-[0.86] tracking-[-0.02em] text-skeleton-ash origin-center lg:origin-left scale-x-[0.92]">
              SAKHO<span className="text-brand-crimson-bright">115</span>
            </h2>
            <p className="font-ui text-xs sm:text-sm tracking-[0.34em] uppercase text-brand-crimson-bright">
              SKELETON, BLOOD &amp; ROSES
            </p>
          </div>

          <SplitHeadline
            as="blockquote"
            mode="words"
            className="font-editorial italic text-2xl sm:text-3xl lg:text-[2.35rem] leading-[1.3] text-white max-w-xl mx-auto lg:mx-0"
          >
            &ldquo;Protecting Ashok&apos;s peaceful life, while never allowing his dreams to gather dust.&rdquo;
          </SplitHeadline>

          <p className="font-signature text-3xl text-brand-crimson-bright pt-1">
            &mdash; SAKHO115
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <MagneticElement>
              <button
                type="button"
                onClick={onEnterSkeleton}
                data-cursor="ENTER"
                className="sakho-gothic-cta group inline-flex items-center gap-3 px-7 py-3.5 rounded-xl font-ui text-xs tracking-[0.22em] uppercase transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                <span>Enter Skeleton World</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </button>
            </MagneticElement>

            <button
              type="button"
              onClick={onReturnHuman}
              data-cursor="SWITCH"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-skeleton-blood bg-black/55 font-ui text-xs tracking-[0.2em] uppercase text-skeleton-bone hover:border-human-sand hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
            >
              <Sun size={14} className="text-human-sand" />
              <span>Return to Human World</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
