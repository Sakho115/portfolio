import React from 'react';
import { cn } from '@/shared/ui/Button';
import type { StoryChapterMilestone } from '../data/storyContent';

export interface StoryTimelineProps {
  milestone: StoryChapterMilestone;
  tone?: 'human' | 'dusk' | 'obsidian';
}

/**
 * Quiet editorial chronicle interlude anchored into chapter margins.
 */
export const StoryTimeline: React.FC<StoryTimelineProps> = ({ milestone, tone = 'human' }) => {
  const isDark = tone !== 'human';

  return (
    <aside
      aria-label={`Timeline note: ${milestone.era}`}
      className={cn(
        'my-8 border-y py-4 px-2 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3',
        isDark
          ? 'border-skeleton-blood/80 bg-[#140D0E]/55'
          : 'border-human-sand/75 bg-human-parchment/30'
      )}
    >
      <div className="space-y-1 shrink-0">
        <span
          className={cn(
            'block font-mono text-[9.5px] uppercase tracking-[0.22em]',
            isDark ? 'text-brand-crimson-bright' : 'text-brand-crimson'
          )}
        >
          {milestone.era}
        </span>
        <p
          className={cn(
            'font-editorial text-lg font-semibold',
            isDark ? 'text-skeleton-ash' : 'text-human-ink'
          )}
        >
          {milestone.label}
        </p>
      </div>

      <p
        className={cn(
          'font-ui text-xs sm:text-sm max-w-md leading-relaxed',
          isDark ? 'text-skeleton-bone/75' : 'text-human-taupe'
        )}
      >
        {milestone.detail}
      </p>
    </aside>
  );
};
