import React from 'react';
import { ChevronsRight } from 'lucide-react';
import { cn } from '@/shared/ui/Button';

export interface SkipIntroProps {
  onSkip: () => void;
  label?: string;
  className?: string;
  variant?: 'dark' | 'parchment';
}

/**
 * Discreet, accessible Skip Intro control.
 * Visually secondary so the cinematic intro remains the primary experience.
 */
export const SkipIntro: React.FC<SkipIntroProps> = ({
  onSkip,
  label = 'Skip Intro',
  className,
  variant = 'dark',
}) => {
  return (
    <button
      type="button"
      onClick={onSkip}
      aria-label="Skip cinematic intro and proceed to world selection"
      className={cn(
        'group inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-ui tracking-[0.22em] uppercase border transition-all duration-300 ease-cinematic focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2',
        variant === 'dark'
          ? 'bg-black/40 text-skeleton-bone/65 border-white/10 hover:border-brand-crimson/55 hover:text-skeleton-ash backdrop-blur-sm focus-visible:ring-offset-black'
          : 'bg-transparent text-human-taupe/70 border-human-sand/50 hover:border-brand-crimson hover:text-brand-crimson focus-visible:ring-offset-human-bone-white',
        className
      )}
    >
      <span>{label}</span>
      <ChevronsRight
        size={13}
        className="opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-brand-crimson-bright"
      />
    </button>
  );
};
