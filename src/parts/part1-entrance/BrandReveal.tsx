import React from 'react';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';

export interface BrandRevealProps {
  crestRef?: React.RefObject<HTMLDivElement>;
  titleRef?: React.RefObject<HTMLDivElement>;
  subtitleRef?: React.RefObject<HTMLDivElement>;
  descriptorRef?: React.RefObject<HTMLDivElement>;
}

/**
 * BrandReveal renders the monumental gothic editorial identity stack:
 * 1. Engraved Skeleton Crest
 * 2. Compressed SAKHO115 Display Wordmark (Instrument Serif)
 * 3. Crimson ink-drop rule
 * 4. SplitType kinetic SKELETON, BLOOD & ROSES + THE PORTFOLIO
 */
export const BrandReveal: React.FC<BrandRevealProps> = ({
  crestRef,
  titleRef,
  subtitleRef,
  descriptorRef,
}) => {
  return (
    <div className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left max-w-xl">
      {/* Bespoke Skeleton Crest Emblem */}
      <div ref={crestRef} className="landing-reveal-item relative mb-3 sm:mb-4">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
          <img
            src={PART1_ASSETS.artwork.skeletonCrest.src}
            alt="SAKHO115 Skeleton Crest"
            className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(26,26,26,0.12)] select-none pointer-events-none"
          />
        </div>
      </div>

      {/* Compressed Monumental SAKHO115 Wordmark */}
      <div ref={titleRef} className="landing-reveal-item relative">
        <h1 className="font-logo text-[4.5rem] sm:text-[6.25rem] md:text-[7.25rem] xl:text-[8.25rem] font-normal tracking-[-0.02em] leading-[0.86] text-human-ink origin-center lg:origin-left scale-x-[0.9] select-none">
          SAKHO<span className="text-brand-crimson">115</span>
        </h1>
        <svg
          aria-hidden="true"
          viewBox="0 0 260 14"
          className="w-44 sm:w-56 h-3 mx-auto lg:mx-0 mt-1.5 text-brand-crimson/80"
          fill="none"
        >
          <path d="M0 3 H250" stroke="currentColor" strokeWidth="1" />
          <path
            d="M48 3 V9 M132 3 V12 M214 3 V7"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Editorial Tagline with SplitType Character Choreography */}
      <div ref={subtitleRef} className="landing-reveal-item mt-3 sm:mt-4 flex items-center gap-3">
        <SplitHeadline
          as="p"
          mode="chars"
          triggerOnMount
          delay={0.95}
          stagger={0.02}
          className="font-editorial text-sm sm:text-base md:text-lg font-semibold tracking-[0.3em] uppercase text-brand-crimson"
        >
          Skeleton, Blood &amp; Roses
        </SplitHeadline>
      </div>

      {/* Portfolio Descriptor */}
      <div ref={descriptorRef} className="landing-reveal-item mt-4 sm:mt-5 space-y-2.5">
        <div className="flex items-center justify-center lg:justify-start gap-3">
          <span className="font-ui text-[11px] sm:text-xs font-medium tracking-[0.34em] uppercase text-human-ink/80">
            The Portfolio
          </span>
          <span className="font-signature text-2xl sm:text-[1.65rem] leading-none text-brand-crimson/85 -mb-1">
            Dual-Identity
          </span>
        </div>

        <p className="font-editorial italic text-lg sm:text-xl text-human-taupe tracking-wide">
          Developer &middot; Builder &middot; Artist &middot; Dreamer
        </p>
      </div>
    </div>
  );
};
