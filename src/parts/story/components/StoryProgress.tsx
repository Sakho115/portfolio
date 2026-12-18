import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/shared/ui/Button';

export interface StoryProgressProps {
  /** Ref or selector to measure reading progress beneath the full-height hero */
  isDarkTone?: boolean;
  activeRoman?: string;
}

/**
 * Fixed hairline reading progress indicator + unobtrusive Back-to-Top trigger for /story.
 */
export const StoryProgress: React.FC<StoryProgressProps> = ({
  isDarkTone = false,
  activeRoman = 'I',
}) => {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setProgress(ratio);
      setShowTop(window.scrollY > window.innerHeight * 0.75);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Continuous top hairline indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-40 h-[2.5px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#7A1E20] via-[#A8282B] to-[#C9B6A4] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Subtle Bottom-Right Reading Progress & Back-to-Top Chip */}
      {showTop && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2">
          <span
            aria-hidden="true"
            className={cn(
              'hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-[10px] font-mono uppercase tracking-[0.18em] backdrop-blur-sm transition-colors duration-500',
              isDarkTone
                ? 'border-skeleton-blood bg-[#110C0D]/85 text-skeleton-bone/85'
                : 'border-human-sand bg-human-bone-white/90 text-human-taupe'
            )}
          >
            <span>Ch. {activeRoman}</span>
            <span className="opacity-40">&middot;</span>
            <span>{Math.round(progress * 100)}%</span>
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top of story"
            className={cn(
              'inline-flex items-center justify-center w-10 h-10 rounded-full border shadow-md backdrop-blur-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
              isDarkTone
                ? 'border-brand-crimson/70 bg-[#140D0E]/90 text-skeleton-ash hover:bg-brand-crimson hover:text-white'
                : 'border-human-sand bg-human-bone-white/95 text-human-ink hover:border-brand-crimson hover:text-brand-crimson'
            )}
          >
            <ArrowUp size={15} />
          </button>
        </div>
      )}
    </>
  );
};
