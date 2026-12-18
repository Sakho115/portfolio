import React, { useState } from 'react';
import { LazyMotion, domAnimation, m } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { ThreeDCardItem } from '@/shared/ui/ThreeDCard';
import { ProjectCard } from '@/shared/ui/ArchiveCards';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { cn } from '@/shared/ui/Button';
import {
  ProjectCategory,
  projectsArchive,
  SkeletonProject,
} from '../data/skeletonContent';
import { ProjectVisualPlate } from '../components/ProjectVisualPlate';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Security',
  'AI / ML',
  'Web3',
  'Systems',
  'Research',
  'Applications',
  'Experiments',
];

export interface ProjectArchiveProps {
  onSelectProject: (project: SkeletonProject) => void;
}

function resolveProjectVariant(id: string): 'crimson' | 'obsidian' | 'mirror' | 'phantom' | 'red' {
  if (id === 'blackwall' || id === 'trace') return 'crimson';
  if (id === 'mirror') return 'mirror';
  if (id === 'phantom') return 'phantom';
  if (id === 'archive-stubs') return 'red';
  return 'obsidian';
}

/**
 * Section 02 — Project Archive (Containment Relics & 3D Layered Schematics)
 * Combines Aceternity-grounded ThreeDCard depth planes (Z=0/30/55/75/100) with
 * bespoke interactive artwork (BLACKWALL probe sim, TRACE graph stages, MIRROR reflection,
 * PHANTOM decoy silhouette, XADEN monolith, and PROJECT RED archival seal).
 */
export const ProjectArchive: React.FC<ProjectArchiveProps> = ({ onSelectProject }) => {
  const { prefersReducedMotion } = useAccessibility();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? projectsArchive
      : projectsArchive.filter(
          (p) =>
            p.category === selectedCategory ||
            p.secondaryCategories?.includes(selectedCategory)
        );

  const featuredProjects = filtered.filter((p) => p.featured);
  const secondaryProjects = filtered.filter((p) => !p.featured);

  return (
    <LazyMotion features={domAnimation}>
      <EditorialSection
        id="skeleton-projects"
        ariaLabel="Project Archive"
        className="py-24 sm:py-32 border-t border-skeleton-blood/60 overflow-hidden"
      >
        <EnvironmentalBackdrop mood="skeleton-vault" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-brand-crimson-bright">
                Archive II &middot; Relics &amp; Containment Systems
              </p>
              <SplitHeadline
                as="h2"
                mode="words"
                className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.015em] text-skeleton-ash"
              >
                The Project Vault
              </SplitHeadline>
              <p className="font-ui text-sm sm:text-base text-skeleton-bone/75">
                Each system carries independent physical depth, containment boundaries, and inspection controls.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'relative px-3 py-1.5 rounded-md text-[10px] font-mono uppercase tracking-[0.16em] border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
                      active
                        ? 'text-white border-brand-crimson-bright'
                        : 'bg-skeleton-night/60 text-skeleton-bone/75 border-skeleton-blood hover:border-brand-crimson hover:text-white'
                    )}
                  >
                    {active && (
                      <m.span
                        layoutId="skeletonCategoryPill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-[5px] bg-brand-crimson z-0"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Featured Layered 3D Relics (BLACKWALL, TRACE, MIRROR, PHANTOM) */}
          {featuredProjects.length > 0 && (
            <div className="space-y-12">
              {featuredProjects.map((project, idx) => {
                const flip = idx % 2 === 1;
                const isInteractiveSpecial =
                  project.visualType === 'blackwall' || project.visualType === 'trace';
                const isBlackwall = project.id === 'blackwall';
                const isMirror = project.id === 'mirror';
                const isPhantom = project.id === 'phantom';
                const variant = resolveProjectVariant(project.id);

                return (
                  <ProjectCard
                    key={project.id}
                    emphasized={isBlackwall || project.id === 'trace'}
                    accentVariant={variant}
                    maxTiltDeg={6}
                    bodyClassName="grid grid-cols-1 lg:grid-cols-12 items-stretch"
                  >
                    {/* Z=10 Signature Watermark Motif per Featured Archetype */}
                    {isMirror && (
                      <ThreeDCardItem
                        translateZ={16}
                        rotateY={-6}
                        aria-hidden="true"
                        className="pointer-events-none hidden lg:block absolute right-6 bottom-2 z-0 opacity-[0.07]"
                      >
                        <span className="sakho-chapter-numeral block text-7xl tracking-widest text-skeleton-bone scale-y-[-0.85]">
                          MIRROR
                        </span>
                      </ThreeDCardItem>
                    )}
                    {isPhantom && (
                      <ThreeDCardItem
                        translateZ={16}
                        rotateZ={-2}
                        aria-hidden="true"
                        className="pointer-events-none hidden lg:block absolute right-5 top-3 z-0 font-mono text-[9px] tracking-[0.28em] uppercase text-brand-crimson-bright/45"
                      >
                        Decoy Telemetry Surface
                      </ThreeDCardItem>
                    )}

                    {/* Z=30 Layered Interactive Visual / Schematic Artwork */}
                    <ThreeDCardItem
                      translateZ={30}
                      className={cn(
                        'w-full min-h-[240px] lg:min-h-[320px] border-b lg:border-b-0 border-skeleton-blood/70 bg-black relative overflow-hidden',
                        isBlackwall ? 'lg:col-span-7' : 'lg:col-span-6',
                        flip ? 'lg:order-2 lg:border-l' : 'lg:order-1 lg:border-r'
                      )}
                    >
                      <ProjectVisualPlate
                        kind={project.visualType}
                        title={project.name}
                        interactive={isInteractiveSpecial}
                      />
                    </ThreeDCardItem>

                    {/* Foreground Metadata & Typography Column (Z=55 Title, Z=75 Metadata, Z=100 Action) */}
                    <div
                      className={cn(
                        'p-6 sm:p-8 flex flex-col justify-between space-y-6',
                        isBlackwall ? 'lg:col-span-5' : 'lg:col-span-6',
                        flip ? 'lg:order-1' : 'lg:order-2'
                      )}
                    >
                      <div className="space-y-3">
                        <ThreeDCardItem
                          translateZ={45}
                          className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.18em] w-full"
                        >
                          <span className="text-brand-crimson-bright">
                            {project.code} &middot; {project.category}
                          </span>
                          <span className="px-2.5 py-0.5 border border-brand-crimson/50 bg-brand-crimson/10 text-skeleton-ash">
                            {project.status}
                          </span>
                        </ThreeDCardItem>

                        <ThreeDCardItem translateZ={55} as="h3" className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
                          {project.name}
                        </ThreeDCardItem>

                        <ThreeDCardItem translateZ={65} as="p" className="font-ui text-xs uppercase tracking-[0.18em] text-skeleton-bone/70">
                          {project.fullName}
                        </ThreeDCardItem>

                        <ThreeDCardItem translateZ={75} as="p" className="font-ui text-sm sm:text-base text-skeleton-bone/85 leading-relaxed pt-1">
                          {project.shortDescription}
                        </ThreeDCardItem>
                      </div>

                      <div className="space-y-4">
                        <ThreeDCardItem translateZ={75} className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded border border-skeleton-blood bg-black/55 font-mono text-[10px] text-skeleton-bone/85"
                            >
                              {tech}
                            </span>
                          ))}
                        </ThreeDCardItem>

                        <ThreeDCardItem translateZ={100} className="pt-1 flex items-center justify-between w-full">
                          <button
                            type="button"
                            data-cursor="OPEN"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-2 text-xs font-ui tracking-[0.22em] uppercase text-skeleton-ash hover:text-brand-crimson-bright transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded px-1 py-0.5"
                          >
                            <span>Inspect Containment File</span>
                            <ArrowUpRight size={14} />
                          </button>
                        </ThreeDCardItem>
                      </div>
                    </div>
                  </ProjectCard>
                );
              })}
            </div>
          )}

          {/* Asymmetric Secondary 3D Artifact Grid (Includes XADEN monolith & PROJECT RED seal) */}
          {secondaryProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
              {secondaryProjects.map((project, idx) => {
                const count = secondaryProjects.length;
                const span =
                  count === 1
                    ? 'md:col-span-12'
                    : count === 2
                    ? idx === 0
                      ? 'md:col-span-7'
                      : 'md:col-span-5'
                    : count === 7 && (idx === 0 || idx === 1)
                    ? idx === 0
                      ? 'md:col-span-7'
                      : 'md:col-span-5'
                    : count === 7 && (idx === 5 || idx === 6)
                    ? idx === 5
                      ? 'md:col-span-5'
                      : 'md:col-span-7'
                    : 'md:col-span-4';

                const variant = resolveProjectVariant(project.id);
                const isRedOrXaden = project.id === 'xaden' || project.id === 'archive-stubs';

                return (
                  <div key={project.id} className={cn('flex', span)}>
                    <ProjectCard
                      accentVariant={variant}
                      emphasized={isRedOrXaden}
                      maxTiltDeg={7.5}
                      bodyClassName="flex flex-col justify-between p-0"
                    >
                      <div className="flex flex-col flex-1">
                        {/* Z=30 Project Artwork Slot */}
                        <ThreeDCardItem
                          translateZ={30}
                          className="w-full aspect-[16/9] border-b border-skeleton-blood/60 overflow-hidden bg-black"
                        >
                          <ProjectVisualPlate kind={project.visualType} title={project.name} />
                        </ThreeDCardItem>

                        <div className="p-5 sm:p-6 space-y-2.5 flex-1">
                          <ThreeDCardItem
                            translateZ={45}
                            className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] w-full"
                          >
                            <span className="text-brand-crimson-bright">{project.code}</span>
                            <span className="px-2 py-0.5 border border-skeleton-blood text-skeleton-bone/85">
                              {project.status}
                            </span>
                          </ThreeDCardItem>

                          <ThreeDCardItem
                            translateZ={55}
                            as="h3"
                            className="font-editorial text-2xl sm:text-3xl font-semibold text-skeleton-ash group-hover:text-white transition-colors"
                          >
                            {project.name}
                          </ThreeDCardItem>

                          <ThreeDCardItem
                            translateZ={70}
                            as="p"
                            className="font-ui text-xs sm:text-sm text-skeleton-bone/75 leading-relaxed"
                          >
                            {project.shortDescription}
                          </ThreeDCardItem>
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 pb-5 pt-2 space-y-3">
                        <ThreeDCardItem translateZ={75} className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded border border-skeleton-blood/70 font-mono text-[10px] text-skeleton-bone/75"
                            >
                              {tech}
                            </span>
                          ))}
                        </ThreeDCardItem>

                        <ThreeDCardItem translateZ={100} className="pt-1">
                          <button
                            type="button"
                            data-cursor="OPEN"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-1.5 text-[11px] font-ui tracking-[0.2em] uppercase text-skeleton-ash hover:text-brand-crimson-bright transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded px-1 py-0.5"
                          >
                            <span>Open Dossier</span>
                            <ArrowUpRight size={13} />
                          </button>
                        </ThreeDCardItem>
                      </div>
                    </ProjectCard>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </EditorialSection>
    </LazyMotion>
  );
};
