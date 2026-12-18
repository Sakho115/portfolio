import React, { useEffect, useState } from 'react';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useSmoothScroll } from '@/shared/motion/MotionSystem';
import { STORY_CHAPTERS, STORY_HERO_BOOKS, STORY_HERO_LETTER } from './data/storyContent';
import { StoryHero } from './components/StoryHero';
import { StoryProgress } from './components/StoryProgress';
import { StoryNavigation } from './components/StoryNavigation';
import { StoryChapter } from './components/StoryChapter';
import { StoryEpilogue } from './components/StoryEpilogue';

export interface StoryPageProps {
  onBackToHumanWorld: () => void;
  onEnterSkeletonWorld: () => void;
}

/**
 * Dedicated `/story` Editorial Biography Route — "THE BOY WHO BUILT A SECOND WORLD"
 * Combines the adapted author StoryHero (with Back button header), reading progress,
 * 12 uniquely art-directed chapters shifting subtly from warm parchment to obsidian night,
 * and the dramatic Skeleton Sakho reveal epilogue.
 */
export const StoryPage: React.FC<StoryPageProps> = ({
  onBackToHumanWorld,
  onEnterSkeletonWorld,
}) => {
  const { prefersReducedMotion } = useAccessibility();
  const { scrollToElement } = useSmoothScroll(false);
  const [activeChapterId, setActiveChapterId] = useState<string>(STORY_CHAPTERS[0].id);

  // Track active reading chapter for sticky Table of Contents + tonal progress indicator
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.25] }
    );

    STORY_CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeChapter =
    STORY_CHAPTERS.find((ch) => ch.id === activeChapterId) ?? STORY_CHAPTERS[0];
  const isDarkTone = activeChapter.tone !== 'human';

  const handleJumpToChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    scrollToElement(chapterId);
  };

  return (
    <article className="relative min-h-[100dvh] bg-human-bone-white text-human-ink selection:bg-brand-crimson/20 selection:text-brand-crimson">
      {/* Supplied Author Hero adapted with Back Button Only */}
      <StoryHero
        onBack={onBackToHumanWorld}
        backLabel="Back to Human World"
        onJumpToChapter={handleJumpToChapter}
        navStatus={{
          label: 'Chronicle',
          detail: 'The Boy Who Built A Second World',
        }}
        name={{ first: 'Ashok', last: 'Sakho115' }}
        intro={{
          roles: ['Builder', 'Creator', 'Author'],
          headline: ['The Boy Who Built', 'A Second World'],
          description:
            'An unfinished chronicle of curiosity, ambition, and becoming. A story by Ashok R.',
        }}
        portrait={{
          src: PART1_ASSETS.artwork.hs002HumanHero.src,
          alt: 'Ashok (Human Sakho) — Portrait Cutout',
          width: 682,
          height: 1024,
        }}
        books={STORY_HERO_BOOKS}
        bookCard={{
          href: '#chapter-01',
          open: 'Open folio excerpt',
          close: 'Close and view next folio',
          folio: '115',
        }}
        letter={STORY_HERO_LETTER}
        socialLinks={[
          { label: 'Read Chapters', href: '#chapter-01' },
          { label: 'GitHub', href: 'https://github.com/Sakho115' },
        ]}
        reducedMotion={prefersReducedMotion}
      />

      {/* Reading Progress Hairline + Floating Chapter Indicator / Top Trigger */}
      <StoryProgress isDarkTone={isDarkTone} activeRoman={activeChapter.roman} />

      {/* Accessible Sticky Chapter Navigation Bar */}
      <StoryNavigation
        chapters={STORY_CHAPTERS}
        activeChapterId={activeChapterId}
        isDarkTone={isDarkTone}
        onSelectChapter={handleJumpToChapter}
        onBackToHumanWorld={onBackToHumanWorld}
      />

      {/* Complete 12-Chapter Publication Manuscript */}
      <main id="story-chapters" aria-label="Biography Chapters I through XII">
        {STORY_CHAPTERS.map((chapter) => (
          <StoryChapter key={chapter.id} chapter={chapter} />
        ))}
      </main>

      {/* Final Skeleton Sakho Revelation & World Return */}
      <StoryEpilogue
        onReturnHuman={onBackToHumanWorld}
        onEnterSkeleton={onEnterSkeletonWorld}
      />
    </article>
  );
};

export default StoryPage;
