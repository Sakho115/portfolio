import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useWorldModeController } from './WorldModeController';
import { useTransitionEngine } from '../transitions/TransitionEngine';
import { cn } from '../ui/Button';

export interface WorldSwitcherProps {
  onWorldChanged?: (nextWorld: 'human' | 'skeleton') => void;
  className?: string;
}

/**
 * Shared WorldSwitcher connecting WorldModeController and TransitionEngine.
 * Passes exact viewport button coordinates as the ignition focal point for DualWorldCompositor.
 */
export const WorldSwitcher: React.FC<WorldSwitcherProps> = ({
  onWorldChanged,
  className,
}) => {
  const { mode, selectWorld, isSkeleton } = useWorldModeController();
  const { triggerTransition, isActive } = useTransitionEngine();

  const handleSwitch = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isActive) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / Math.max(1, window.innerWidth);
    const originY = (rect.top + rect.height / 2) / Math.max(1, window.innerHeight);

    const nextWorld = mode === 'human' ? 'skeleton' : 'human';
    const preset = nextWorld === 'skeleton' ? 'human-to-skeleton' : 'skeleton-to-human';

    triggerTransition(preset, {
      originX,
      originY,
      sourceWorld: mode,
      targetWorld: nextWorld,
      capturedScrollY: window.scrollY,
      onMidpoint: () => {
        selectWorld(nextWorld);
        if (typeof window !== 'undefined') {
          window.history.pushState(null, '', `/${nextWorld}`);
        }
        onWorldChanged?.(nextWorld);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      },
    });
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      disabled={isActive}
      aria-label={`Switch to ${isSkeleton ? 'Human World' : 'Skeleton World'}`}
      className={cn(
        'group inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-full border text-[10px] sm:text-[11px] font-ui tracking-[0.12em] sm:tracking-[0.2em] uppercase whitespace-nowrap transition-all duration-300 ease-cinematic focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
        isSkeleton
          ? 'bg-skeleton-night/90 border-skeleton-blood text-skeleton-bone hover:border-brand-crimson-bright hover:text-white'
          : 'bg-human-parchment/80 border-human-sand text-human-ink hover:border-brand-crimson hover:text-brand-crimson',
        className
      )}
    >
      {isSkeleton ? (
        <>
          <Sun size={12} className="shrink-0 text-human-sand group-hover:text-amber-300 transition-colors" />
          <span className="sm:hidden">Human</span>
          <span className="hidden sm:inline">Enter Human World</span>
        </>
      ) : (
        <>
          <Moon size={12} className="shrink-0 text-brand-crimson group-hover:scale-110 transition-transform" />
          <span className="sm:hidden">Skeleton</span>
          <span className="hidden sm:inline">Enter Skeleton World</span>
        </>
      )}
    </button>
  );
};
