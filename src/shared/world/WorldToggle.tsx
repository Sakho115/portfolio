import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useWorld } from '../world/WorldContext';
import { cn } from '../ui/Button';

export const WorldToggle: React.FC<{ className?: string }> = ({ className }) => {
  const { mode, toggleMode, isSkeleton } = useWorld();

  return (
    <button
      onClick={toggleMode}
      aria-label={`Switch to ${isSkeleton ? 'Human' : 'Skeleton'} World`}
      title={`Switch to ${isSkeleton ? 'Human' : 'Skeleton'} World`}
      className={cn(
        'relative inline-flex items-center p-1.5 rounded-full border transition-all duration-500 ease-cinematic select-none focus:outline-none focus:ring-2 focus:ring-brand-crimson/50',
        isSkeleton
          ? 'bg-skeleton-night border-skeleton-blood text-skeleton-bone hover:border-brand-crimson hover:shadow-crimson-glow'
          : 'bg-human-parchment/60 border-human-sand text-human-ink hover:border-human-crimson hover:text-human-crimson',
        className
      )}
    >
      <div className="flex items-center gap-1.5 px-1.5 py-0.5 text-xs font-serif tracking-wider">
        <Sun
          size={14}
          className={cn(
            'transition-opacity duration-300',
            !isSkeleton ? 'opacity-100 text-human-crimson font-bold' : 'opacity-40'
          )}
        />
        <div
          className={cn(
            'w-4 h-4 rounded-full transition-transform duration-500 ease-cinematic',
            isSkeleton ? 'translate-x-1 bg-brand-crimson shadow-crimson-glow' : 'bg-human-sand'
          )}
        />
        <Moon
          size={14}
          className={cn(
            'transition-opacity duration-300',
            isSkeleton ? 'opacity-100 text-skeleton-ash font-bold' : 'opacity-40'
          )}
        />
      </div>
    </button>
  );
};
