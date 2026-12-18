import React from 'react';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { ThreeDCardItem } from '@/shared/ui/ThreeDCard';
import { MemoryCard } from '@/shared/ui/ArchiveCards';
import { humanIntroduction, personIdentityPlate } from '../data/humanContent';

/**
 * 01B · Person Plate (#human-person)
 * Compact editorial anchor using canonical HS-001 photograph inside ThreeDCard,
 * connecting lived identity to the Creative Studio & Chronicle without boilerplate prose.
 */
export const AboutMe: React.FC = () => {
  return (
    <EditorialSection
      id="human-person"
      ariaLabel="About Ashok R."
      className="py-20 sm:py-28 border-t border-human-sand/55 overflow-hidden"
    >
      <EnvironmentalBackdrop mood="human-atelier" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Archival Print — HS-001 inside ThreeDCard */}
          <div className="lg:col-span-5 flex items-start gap-3">
            <span
              aria-hidden="true"
              className="sakho-vertical-label font-mono text-[9px] tracking-[0.28em] uppercase text-brand-crimson/75 pt-2 shrink-0"
            >
              REF // HS-001 · {humanIntroduction.identityMeta.handle}
            </span>

            <figure className="flex-1">
              <MemoryCard maxTiltDeg={5.5} cursorLabel="PORTRAIT" bodyClassName="p-3 sm:p-4">
                <ThreeDCardItem
                  translateZ={30}
                  className="overflow-hidden bg-human-parchment"
                >
                  <img
                    src={PART1_ASSETS.artwork.humanPhotoBooth.src}
                    alt="Ashok R. original portrait photograph"
                    loading="lazy"
                    className="w-full aspect-[9/10] object-cover object-top"
                  />
                </ThreeDCardItem>
                <ThreeDCardItem
                  translateZ={52}
                  className="pt-3 flex items-center justify-between text-[10px] font-mono tracking-[0.16em] uppercase text-human-taupe"
                >
                  <span>{humanIntroduction.identityMeta.name}</span>
                  <span>PACET &middot; IT</span>
                </ThreeDCardItem>
              </MemoryCard>
            </figure>
          </div>

          {/* Right Quiet Editorial Profile */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-brand-crimson">
              {personIdentityPlate.kicker}
            </p>

            <SplitHeadline
              as="h2"
              mode="words"
              className="font-editorial text-3xl sm:text-5xl font-semibold tracking-[0.015em] text-human-ink leading-[1.06]"
            >
              {personIdentityPlate.title}
            </SplitHeadline>

            <p className="font-editorial italic text-xl text-human-ink/85 leading-relaxed max-w-2xl">
              {personIdentityPlate.lead}
            </p>

            <dl className="pt-4 border-t border-human-sand/70 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {personIdentityPlate.details.map((item) => (
                <div key={item.label} className="space-y-1.5 border-l border-brand-crimson/35 pl-4">
                  <dt className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand-crimson">
                    {item.label}
                  </dt>
                  <dd className="font-editorial text-base sm:text-lg text-human-ink/85 leading-relaxed">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </EditorialSection>
  );
};
