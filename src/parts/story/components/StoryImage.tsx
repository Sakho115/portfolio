import React from 'react';
import { cn } from '@/shared/ui/Button';

export interface StoryImageProps {
  src: string;
  alt: string;
  caption: string;
  catalogCode: string;
  aspect?: 'wide' | 'portrait' | 'square';
  tone?: 'human' | 'dusk' | 'obsidian';
}

/**
 * Curated archival photographic or artwork plate without SaaS box clutter.
 */
export const StoryImage: React.FC<StoryImageProps> = ({
  src,
  alt,
  caption,
  catalogCode,
  aspect = 'wide',
  tone = 'human',
}) => {
  const isDark = tone !== 'human';

  return (
    <figure className="my-8 sm:my-10 space-y-2.5">
      <div
        className={cn(
          'relative overflow-hidden border',
          isDark
            ? 'border-skeleton-blood bg-[#110B0C] shadow-skeleton-card'
            : 'border-human-sand/85 bg-human-parchment/45 shadow-human-card'
        )}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn(
            'w-full object-cover',
            aspect === 'portrait'
              ? 'aspect-[4/5] object-top'
              : aspect === 'square'
              ? 'aspect-square'
              : 'aspect-[16/10]'
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-3 left-3 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em]',
            isDark
              ? 'bg-black/75 border border-skeleton-blood text-skeleton-bone/85'
              : 'bg-human-bone-white/90 border border-human-sand text-human-taupe'
          )}
        >
          {catalogCode}
        </span>
      </div>

      <figcaption
        className={cn(
          'font-editorial italic text-sm sm:text-base pl-3 border-l',
          isDark
            ? 'border-brand-crimson-bright/65 text-skeleton-bone/75'
            : 'border-brand-crimson/45 text-human-taupe'
        )}
      >
        {caption}
      </figcaption>
    </figure>
  );
};
