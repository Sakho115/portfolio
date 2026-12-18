import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/shared/ui/Button';
import type { StoryChapterData } from '../data/storyContent';

export interface StoryNavigationProps {
  chapters: StoryChapterData[];
  activeChapterId: string;
  isDarkTone: boolean;
  onSelectChapter: (chapterId: string) => void;
  onBackToHumanWorld: () => void;
}

/**
 * Accessible sticky Table of Contents for /story:
 * - Touch-friendly horizontal chapter strip on mobile/tablet (< xl)
 * - Discreet left editorial rail on wide desktop screens (xl+)
 */
export const StoryNavigation: React.FC<StoryNavigationProps> = ({
  chapters,
  activeChapterId,
  isDarkTone,
  onSelectChapter,
  onBackToHumanWorld,
}) => {
  return (
    <>
      {/* Sticky Chapter Strip (visible cleanly below the Hero across mobile, tablet, & laptop) */}
      <nav
        aria-label="Chronicle chapters"
        className={cn(
          'sticky top-0 z-30 border-y backdrop-blur-md transition-colors duration-500',
          isDarkTone
            ? 'border-skeleton-blood/80 bg-[#0F0B0C]/92 text-skeleton-ash'
            : 'border-human-sand/70 bg-human-bone-white/92 text-human-ink'
        )}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-12 flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToHumanWorld}
            aria-label="Return to Human World"
            className={cn(
              'shrink-0 inline-flex items-center gap-1.5 pr-3 border-r text-[10px] font-mono uppercase tracking-[0.18em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded-sm py-1',
              isDarkTone
                ? 'border-skeleton-blood text-skeleton-bone hover:text-white'
                : 'border-human-sand text-human-taupe hover:text-brand-crimson'
            )}
          >
            <ArrowLeft size={12} />
            <span className="hidden sm:inline">Human World</span>
            <span className="sm:hidden">Back</span>
          </button>

          <div className="flex-1 flex items-center gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {chapters.map((chapter) => {
              const active = chapter.id === activeChapterId;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onSelectChapter(chapter.id)}
                  aria-current={active ? 'location' : undefined}
                  className={cn(
                    'shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
                    active
                      ? 'bg-brand-crimson text-white'
                      : isDarkTone
                      ? 'text-skeleton-bone/70 hover:text-white hover:bg-skeleton-night'
                      : 'text-human-taupe hover:text-human-ink hover:bg-human-parchment/70'
                  )}
                >
                  <span className="opacity-80">{chapter.roman}</span>
                  <span className="hidden md:inline">&middot; {chapter.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
};
