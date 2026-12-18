import React from 'react';
import { cn } from '@/shared/ui/Button';

export interface StoryPullQuoteProps {
  text: string;
  annotation?: string;
  oversized?: boolean;
  tone?: 'human' | 'dusk' | 'obsidian';
}

/**
 * Literary pull quote block scaled cleanly from delicate marginalia to monumental statement typography.
 */
export const StoryPullQuote: React.FC<StoryPullQuoteProps> = ({
  text,
  annotation,
  oversized = false,
  tone = 'human',
}) => {
  const isDark = tone !== 'human';

  return (
    <blockquote
      className={cn(
        'relative my-10 sm:my-12 pl-5 sm:pl-8 border-l-2',
        isDark ? 'border-brand-crimson-bright' : 'border-brand-crimson',
        oversized && 'py-6 sm:py-8'
      )}
    >
      <p
        className={cn(
          'font-editorial italic leading-[1.22]',
          oversized
            ? 'text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold'
            : 'text-2xl sm:text-3xl font-medium',
          isDark ? 'text-skeleton-ash' : 'text-human-ink'
        )}
      >
        &ldquo;{text}&rdquo;
      </p>

      {annotation && (
        <footer
          className={cn(
            'mt-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]',
            isDark ? 'text-brand-crimson-bright' : 'text-human-taupe'
          )}
        >
          {annotation}
        </footer>
      )}
    </blockquote>
  );
};
