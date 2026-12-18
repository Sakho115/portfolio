import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudioDirector, SoundWorldMode } from './AudioDirector';
import { useAccessibility } from '../a11y/AccessibilityContext';
import { cn } from '../ui/Button';

export interface AudioToggleButtonProps {
  worldMode?: SoundWorldMode;
  className?: string;
}

/**
 * Optional, muted-by-default ambient soundscape control powered by lazy Howler.
 */
export const AudioToggleButton: React.FC<AudioToggleButtonProps> = ({
  worldMode = 'human',
  className,
}) => {
  const { prefersReducedMotion } = useAccessibility();
  const { audioEnabled, toggleAudio } = useAudioDirector(worldMode);
  const isSkeleton = worldMode === 'skeleton';

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-pressed={audioEnabled}
      aria-label={audioEnabled ? 'Mute atmospheric audio' : 'Enable atmospheric audio'}
      data-cursor={audioEnabled ? 'MUTE' : 'SOUND'}
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[10px] font-mono uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
        isSkeleton
          ? audioEnabled
            ? 'border-brand-crimson-bright bg-brand-crimson/20 text-white'
            : 'border-skeleton-blood bg-black/50 text-skeleton-bone/75 hover:border-brand-crimson hover:text-white'
          : audioEnabled
          ? 'border-brand-crimson bg-brand-crimson/10 text-brand-crimson'
          : 'border-human-sand bg-human-parchment/70 text-human-taupe hover:border-brand-crimson hover:text-human-ink',
        className
      )}
    >
      {audioEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
      <span className="hidden xl:inline">{audioEnabled ? 'Sound On' : 'Muted'}</span>
      {audioEnabled && !prefersReducedMotion && (
        <span aria-hidden="true" className="flex items-end gap-[2px] h-2.5">
          <span className="w-[1.5px] h-2 bg-current animate-pulse" />
          <span className="w-[1.5px] h-2.5 bg-current animate-pulse" />
          <span className="w-[1.5px] h-1.5 bg-current animate-pulse" />
        </span>
      )}
    </button>
  );
};
