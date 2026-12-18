import React from 'react';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { MagneticElement } from '@/shared/interactions/MagneticElement';
import { ThreeDCardItem } from '@/shared/ui/ThreeDCard';
import { ArtifactCard } from '@/shared/ui/ArchiveCards';
import { WorldSwitcher } from '@/shared/world/WorldSwitcher';
import { cn } from '@/shared/ui/Button';
import {
  BUILDER_ARCHIVE_SHELVES,
  builderArchiveEntries,
  researchItems,
  ResearchStatus,
} from '../data/skeletonContent';

function getResearchStatusStyle(status: ResearchStatus): {
  badgeClass: string;
  accentBorder: string;
  phaseNote: string;
  emphasized: boolean;
} {
  switch (status) {
    case 'IN DEVELOPMENT':
      return {
        badgeClass: 'border-brand-crimson-bright bg-brand-crimson/25 text-white',
        accentBorder: 'border-l-2 border-l-brand-crimson-bright',
        phaseNote: 'Active Specification',
        emphasized: true,
      };
    case 'RESEARCH':
      return {
        badgeClass: 'border-skeleton-bone/50 bg-white/5 text-skeleton-ash',
        accentBorder: 'border-l-2 border-l-skeleton-bone/60',
        phaseNote: 'Ongoing Study',
        emphasized: true,
      };
    case 'EXPLORING':
      return {
        badgeClass: 'border-brand-crimson/45 border-dashed bg-black/50 text-brand-crimson-bright',
        accentBorder: 'border-l-2 border-l-brand-crimson/55',
        phaseNote: 'Open Hypothesis',
        emphasized: false,
      };
    default:
      return {
        badgeClass: 'border-skeleton-blood border-dashed bg-black/40 text-skeleton-bone/75',
        accentBorder: 'border-l-2 border-l-skeleton-blood',
        phaseNote: 'Long-Term Exploration',
        emphasized: false,
      };
  }
}

/**
 * Sections 05 & 06 — Research Laboratory & Builder's Archive
 * Separates verified research directions distinctly from complete software deployments,
 * and presents an intentional empty-state Builder's Archive ready for authored retrospectives.
 */
export const ResearchArchive: React.FC = () => {
  return (
    <EditorialSection
      id="skeleton-research"
      ariaLabel="Research Laboratory and Builder Archive"
      className="py-24 sm:py-32 border-t border-skeleton-blood/60 overflow-hidden"
    >
      <EnvironmentalBackdrop mood="skeleton-laboratory" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 space-y-20">
        {/* Research Laboratory */}
        <div>
          <div className="max-w-2xl mb-14 space-y-3">
            <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-brand-crimson-bright">
              Archive V &middot; Research Laboratory
            </p>
            <SplitHeadline
              as="h2"
              mode="words"
              className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-skeleton-ash"
            >
              Research &amp; Open Directions
            </SplitHeadline>
            <p className="font-ui text-sm sm:text-base text-skeleton-bone/75">
              Ongoing investigative questions in AI safety, graph modeling, deception telemetry, and neural interfaces — labeled transparently by research stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {researchItems.map((item) => {
              const statusMeta = getResearchStatusStyle(item.status);
              return (
                <ArtifactCard
                  key={item.id}
                  emphasized={statusMeta.emphasized}
                  maxTiltDeg={5.5}
                  cursorLabel="EXAMINE"
                  bodyClassName={cn(
                    'p-6 flex flex-col justify-between space-y-5',
                    statusMeta.accentBorder
                  )}
                >
                  <div className="space-y-3">
                    <ThreeDCardItem
                      translateZ={28}
                      className="flex items-center justify-between gap-2 w-full"
                    >
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-skeleton-bone/70">
                        {item.code} &middot; {statusMeta.phaseNote}
                      </span>
                      <span
                        className={cn(
                          'px-2 py-0.5 border font-mono text-[9.5px] uppercase tracking-[0.16em]',
                          statusMeta.badgeClass
                        )}
                      >
                        {item.status}
                      </span>
                    </ThreeDCardItem>

                    <ThreeDCardItem
                      translateZ={48}
                      as="h3"
                      className="font-editorial text-2xl font-semibold text-white"
                    >
                      {item.title}
                    </ThreeDCardItem>

                    <ThreeDCardItem
                      translateZ={64}
                      as="p"
                      className="font-editorial italic text-base sm:text-lg text-skeleton-bone/90 leading-relaxed"
                    >
                      {item.question}
                    </ThreeDCardItem>

                    <ThreeDCardItem
                      translateZ={68}
                      as="p"
                      className="font-ui text-xs text-skeleton-bone/70 leading-relaxed"
                    >
                      {item.notes}
                    </ThreeDCardItem>
                  </div>

                  <ThreeDCardItem translateZ={80} className="pt-2 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 border border-skeleton-blood/70 bg-black/50 font-mono text-[9.5px] text-skeleton-bone/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </ThreeDCardItem>
                </ArtifactCard>
              );
            })}
          </div>
        </div>

        {/* Builder's Archive — Clean Empty Shelf Architecture Until Authored Entries Publish */}
        <div className="pt-14 border-t border-skeleton-blood/60 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand-crimson-bright">
                Archive VI &middot; Technical Writing
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-skeleton-ash">
                The Builder&apos;s Archive
              </h3>
              <p className="font-ui text-xs sm:text-sm text-skeleton-bone/75">
                A dedicated vault for engineering decisions, technical experiments, postmortems, lessons learned, and research notes.
              </p>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-skeleton-bone/55 shrink-0">
              {builderArchiveEntries.length > 0
                ? `${builderArchiveEntries.length} Published Notes`
                : 'Index Open'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {BUILDER_ARCHIVE_SHELVES.map((shelf) => (
              <span
                key={shelf}
                className="px-3 py-1 rounded-md border border-skeleton-blood/70 bg-black/50 font-mono text-[10px] uppercase tracking-[0.16em] text-skeleton-bone/80"
              >
                {shelf}
              </span>
            ))}
          </div>

          {builderArchiveEntries.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {builderArchiveEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="border-t border-brand-crimson/45 bg-black/45 p-6 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.18em]">
                    <span className="text-brand-crimson-bright">{entry.category}</span>
                    <span className="text-skeleton-bone/60">{entry.date}</span>
                  </div>
                  <h4 className="font-editorial text-xl sm:text-2xl font-semibold text-skeleton-ash">
                    {entry.title}
                  </h4>
                  <p className="font-ui text-xs sm:text-sm text-skeleton-bone/75 leading-relaxed">
                    {entry.notes}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="border-t border-b border-skeleton-blood/60 py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-black/30 px-6">
              <div className="md:col-span-4 font-mono text-[10px] tracking-[0.22em] uppercase text-brand-crimson-bright">
                Vault Margin &middot; Unfilled
              </div>
              <div className="md:col-span-8 md:pl-8 md:border-l border-skeleton-blood/70 space-y-2">
                <h4 className="font-editorial text-2xl font-semibold text-white">
                  Reserved for Verified Engineering Notes
                </h4>
                <p className="font-ui text-sm text-skeleton-bone/75 leading-relaxed max-w-xl">
                  No fabricated architecture postmortems or synthetic experiment logs are published here. Notes appear only as concrete prototypes and benchmarks reach documented maturity.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bridge Back to Human World */}
        <div className="pt-10 border-t border-skeleton-blood/60 flex flex-col items-center text-center space-y-5">
          <p className="font-signature text-3xl text-brand-crimson-bright">
            Return to the Light Realm
          </p>
          <p className="font-editorial italic text-xl text-skeleton-bone/80 max-w-lg">
            Step away from the systems archive and explore the music, sketches, books, and human story behind SAKHO115.
          </p>
          <MagneticElement>
            <div data-cursor="SWITCH">
              <WorldSwitcher className="px-6 py-2.5 text-xs" />
            </div>
          </MagneticElement>
        </div>
      </div>
    </EditorialSection>
  );
};
