import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { ThreeDCardItem } from '@/shared/ui/ThreeDCard';
import { ArtifactCard } from '@/shared/ui/ArchiveCards';
import { cn } from '@/shared/ui/Button';
import {
  engineeringLedgerPillars,
  projectsArchive,
  SkeletonProject,
} from '../data/skeletonContent';

export interface EngineeringDomainsProps {
  onSelectProject: (project: SkeletonProject) => void;
}

/**
 * Section 03 — Unified Engineering Ledger (#skeleton-engineering)
 * Consolidates verified engineering domains and technology stacks into four grounded pillars
 * (AI & ML, Software Engineering, Security & Decentralized Systems, Creative Technology)
 * mapped directly to real builds without arbitrary percentages or fake proficiency meters.
 */
export const EngineeringDomains: React.FC<EngineeringDomainsProps> = ({
  onSelectProject,
}) => {
  const [activePillarId, setActivePillarId] = useState<string>(engineeringLedgerPillars[0].id);

  const activePillar =
    engineeringLedgerPillars.find((p) => p.id === activePillarId) ?? engineeringLedgerPillars[0];

  const linkedProjects = projectsArchive.filter((p) =>
    activePillar.linkedProjectIds.includes(p.id)
  );

  return (
    <EditorialSection
      id="skeleton-engineering"
      ariaLabel="Engineering Ledger"
      className="py-24 sm:py-32 border-t border-skeleton-blood/60 bg-skeleton-night/25 overflow-hidden"
    >
      <EnvironmentalBackdrop mood="skeleton-codex" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
        <div className="max-w-3xl space-y-3">
          <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-brand-crimson-bright">
            Archive III &middot; Technical Foundation
          </p>
          <SplitHeadline
            as="h2"
            mode="words"
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-skeleton-ash"
          >
            Engineering Ledger
          </SplitHeadline>
          <p className="font-ui text-sm sm:text-base text-skeleton-bone/75 max-w-2xl">
            Verified tools, engineering disciplines, and architectural systems organized by active practice — without arbitrary percentages or inflated proficiency ratings.
          </p>
        </div>

        {/* Interactive Focus Bar + Linked Projects Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div role="tablist" aria-label="Engineering ledger pillars" className="lg:col-span-5 space-y-2.5">
            {engineeringLedgerPillars.map((pillar) => {
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePillarId(pillar.id)}
                  className={cn(
                    'w-full text-left px-5 py-4 rounded-xl border transition-all duration-300 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
                    isSelected
                      ? 'bg-skeleton-night border-brand-crimson-bright text-white'
                      : 'bg-black/45 border-skeleton-blood/65 text-skeleton-bone/75 hover:border-brand-crimson/65 hover:text-skeleton-ash'
                  )}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs text-brand-crimson-bright shrink-0">
                      {pillar.index}
                    </span>
                    <span className="font-editorial text-xl sm:text-2xl font-semibold truncate">
                      {pillar.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'w-2 h-2 rounded-full transition-colors shrink-0',
                      isSelected ? 'bg-brand-crimson-bright' : 'bg-skeleton-blood'
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 relative rounded-sm border border-skeleton-blood/85 bg-skeleton-night/60 p-6 sm:p-8 space-y-6">
            <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-brand-crimson-bright/70" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-brand-crimson-bright/70" />

            <div className="space-y-3 border-b border-skeleton-blood/60 pb-5">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand-crimson-bright">
                {activePillar.code}
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
                {activePillar.title}
              </h3>
              <p className="font-ui text-sm sm:text-base text-skeleton-bone/85 leading-relaxed">
                {activePillar.summary}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-[10px] tracking-[0.22em] uppercase text-skeleton-bone/60">
                Architectural Focus
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activePillar.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="px-3.5 py-2.5 rounded-lg border border-skeleton-blood/60 bg-black/45 text-xs sm:text-sm font-ui text-skeleton-ash/90"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            {linkedProjects.length > 0 && (
              <div className="pt-4 border-t border-skeleton-blood/60 space-y-2.5">
                <h4 className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand-crimson-bright">
                  Open Connected Project Dossiers
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {linkedProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      data-cursor="OPEN"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-crimson/45 bg-brand-crimson/10 text-xs font-mono text-skeleton-ash hover:bg-brand-crimson/25 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight size={12} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Full 4-Pillar Taxonomy Reference Plates */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {engineeringLedgerPillars.map((pillar) => (
            <ArtifactCard
              key={pillar.code}
              emphasized={pillar.emphasized}
              maxTiltDeg={5.5}
              cursorLabel="INSPECT"
              bodyClassName="p-6 sm:p-8 flex flex-col justify-between space-y-5"
            >
              <ThreeDCardItem
                translateZ={20}
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-5 z-0"
              >
                <span className="sakho-chapter-numeral text-5xl sm:text-6xl text-skeleton-blood/75">
                  {pillar.index}
                </span>
              </ThreeDCardItem>

              <div className="space-y-3 relative z-10">
                <ThreeDCardItem
                  translateZ={32}
                  as="span"
                  className="inline-block font-mono text-[10px] tracking-[0.22em] uppercase text-brand-crimson-bright"
                >
                  {pillar.code}
                </ThreeDCardItem>

                <ThreeDCardItem
                  translateZ={48}
                  as="h3"
                  className="font-editorial text-2xl sm:text-3xl font-semibold text-white"
                >
                  {pillar.title}
                </ThreeDCardItem>

                <ThreeDCardItem translateZ={68} className="pt-1">
                  <ul className="flex flex-wrap gap-2">
                    {pillar.items.map((tool) => (
                      <li
                        key={tool}
                        className="px-2.5 py-1 border border-skeleton-blood/85 bg-black/70 font-mono text-[11px] text-skeleton-ash"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </ThreeDCardItem>
              </div>
            </ArtifactCard>
          ))}
        </div>
      </div>
    </EditorialSection>
  );
};
