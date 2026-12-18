import React, { Suspense, useEffect, useState } from 'react';
import { useIntroController } from '@/shared/intro/IntroController';
import { useSmoothScroll } from '@/shared/motion/MotionSystem';
import { skeletonNavLinks, SkeletonWorldNavigation } from './components/SkeletonWorldNavigation';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { projectsArchive, SkeletonProject } from './data/skeletonContent';
import { SkeletonHome } from './sections/SkeletonHome';
import { ProjectArchive } from './sections/ProjectArchive';
import { EngineeringDomains } from './sections/EngineeringDomains';
import { ExperienceTimeline } from './sections/ExperienceTimeline';
import { ResearchArchive } from './sections/ResearchArchive';

const ConnectionSection = React.lazy(() =>
  import('@/parts/part4-connection/ConnectionSection').then((m) => ({ default: m.ConnectionSection }))
);

export interface SkeletonWorldLayoutProps {
  onBackToWorlds: () => void;
  isSnapshot?: boolean;
}

/**
 * SkeletonWorldLayout — Complete Part 3 Architecture + Part 4 Convergence Epilogue
 * Consolidates Project Vault, Engineering Ledger, Chronicle, Research Lab & Builder's Archive,
 * Neural Cosmos entry, and Convergence.
 */
export const SkeletonWorldLayout: React.FC<SkeletonWorldLayoutProps> = ({
  onBackToWorlds,
  isSnapshot = false,
}) => {
  const [activeSection, setActiveSection] = useState<string>('skeleton-home');
  const [selectedProject, setSelectedProject] = useState<SkeletonProject | null>(null);
  const { openObservatory } = useIntroController();
  const { scrollToElement } = useSmoothScroll(isSnapshot);

  useEffect(() => {
    if (isSnapshot || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3] }
    );

    skeletonNavLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isSnapshot]);

  const handleOpenProjectById = (id: string) => {
    const found = projectsArchive.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  };

  return (
    <div className="relative min-h-[100dvh] bg-skeleton-void text-skeleton-ash selection:bg-brand-crimson/35 selection:text-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 sakho-paper-noise opacity-50" />

      <div className="relative z-10">
        <SkeletonWorldNavigation
          activeSection={activeSection}
          onBackToWorlds={onBackToWorlds}
          onNavigate={scrollToElement}
          onOpenObservatory={isSnapshot ? undefined : openObservatory}
        />

        <main>
          <SkeletonHome
            onOpenProject={handleOpenProjectById}
            onOpenObservatory={isSnapshot ? undefined : openObservatory}
          />
          <ProjectArchive onSelectProject={setSelectedProject} />
          <EngineeringDomains onSelectProject={setSelectedProject} />
          <ExperienceTimeline />
          <ResearchArchive />

          <div id="connection" className="scroll-mt-20">
            <Suspense
              fallback={
                <div className="py-24 text-center text-xs font-mono text-skeleton-bone/65">
                  Loading Convergence&hellip;
                </div>
              }
            >
              <ConnectionSection />
            </Suspense>
          </div>
        </main>

        <footer className="border-t border-skeleton-blood/70 py-8 px-4 sm:px-8 text-center text-[10px] font-mono tracking-[0.2em] uppercase text-skeleton-bone/60">
          SAKHO115 &bull; Part 3: Skeleton World &bull; Systems, Security &amp; Research
        </footer>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default SkeletonWorldLayout;
