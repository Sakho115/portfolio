import React, { useEffect, useState } from 'react';
import { useIntroController } from '@/shared/intro/IntroController';
import { useSmoothScroll } from '@/shared/motion/MotionSystem';
import { humanNavLinks, HumanWorldNavigation } from './components/HumanWorldNavigation';
import { HumanHome } from './sections/HumanHome';
import { AboutMe } from './sections/AboutMe';
import { StoryTeaser } from './sections/StoryTeaser';
import { MyWorld } from './sections/MyWorld';
import { Philosophy } from './sections/Philosophy';
import { HumanEquilibrium } from './sections/HumanEquilibrium';
import { CreativeGallery } from './sections/CreativeGallery';
import { Journal } from './sections/Journal';
import { HumanConvergence } from './sections/HumanConvergence';

export interface HumanWorldLayoutProps {
  onBackToWorlds: () => void;
  isSnapshot?: boolean;
}

/**
 * HumanWorldLayout — Complete Part 2 Experience
 * Section order:
 * 01. The Introduction (HumanHome + Person Plate & Story doorway)
 * 02. The Personal Studio (MyWorld)
 * 03. The Inner Monologue (Philosophy)
 * 04. Mechanical Equilibrium (HumanEquilibrium — GlassCube)
 * 05. The Creative Archive (CreativeGallery)
 * 06. The Journal (Journal)
 * 07. Correspondence & 08. Enter Skeleton World (HumanConvergence)
 */
export const HumanWorldLayout: React.FC<HumanWorldLayoutProps> = ({
  onBackToWorlds,
  isSnapshot = false,
}) => {
  const [activeSection, setActiveSection] = useState<string>('human-home');
  const { openStory } = useIntroController();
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

    humanNavLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isSnapshot]);

  return (
    <div className="relative min-h-[100dvh] bg-human-bone-white text-human-ink selection:bg-brand-crimson/20 selection:text-brand-crimson">
      {/* Subtle parchment fiber & grain atmosphere */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 sakho-parchment-grain" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 sakho-paper-noise" />

      <div className="relative z-10">
        <HumanWorldNavigation
          activeSection={activeSection}
          onBackToWorlds={onBackToWorlds}
          onNavigate={scrollToElement}
        />

        <main>
          <HumanHome onExploreStart={() => scrollToElement('human-studio')} />
          <AboutMe />
          <StoryTeaser onEnterStory={openStory} />
          <MyWorld />
          <Philosophy />
          <HumanEquilibrium />
          <CreativeGallery />
          <Journal />
          <HumanConvergence />
        </main>

        <footer className="border-t border-human-sand/60 py-8 px-4 sm:px-8 text-center text-[10px] font-mono tracking-[0.2em] uppercase text-human-taupe">
          SAKHO115 &bull; Part 2: Human World &bull; Studio, Curiosity &amp; Craft
        </footer>
      </div>
    </div>
  );
};

export default HumanWorldLayout;
