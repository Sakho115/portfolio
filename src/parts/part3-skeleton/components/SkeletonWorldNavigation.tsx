import React, { useState } from 'react';
import { LazyMotion, domAnimation, m } from 'motion/react';
import { ArrowLeft, Crown, Menu, X } from 'lucide-react';
import { WorldSwitcher } from '@/shared/world/WorldSwitcher';
import { AudioToggleButton } from '@/shared/audio/AudioToggleButton';
import { useExperienceStore } from '@/shared/state/experienceStore';
import { cn } from '@/shared/ui/Button';

export interface SkeletonNavLink {
  id: string;
  label: string;
}

export const skeletonNavLinks: SkeletonNavLink[] = [
  { id: 'skeleton-home', label: 'Builder' },
  { id: 'skeleton-projects', label: 'Vault' },
  { id: 'skeleton-engineering', label: 'Ledger' },
  { id: 'skeleton-experience', label: 'Chronicle' },
  { id: 'skeleton-research', label: 'Research' },
  { id: 'connection', label: 'Convergence' },
];

export interface SkeletonWorldNavigationProps {
  activeSection: string;
  onBackToWorlds: () => void;
  onNavigate?: (id: string) => void;
  onOpenObservatory?: () => void;
}

/**
 * Dedicated Skeleton World architectural navigation bar with shared Motion layout underline,
 * lazy Howler audio control, and razor-thin crimson scroll progression thread.
 */
export const SkeletonWorldNavigation: React.FC<SkeletonWorldNavigationProps> = ({
  activeSection,
  onBackToWorlds,
  onNavigate,
  onOpenObservatory,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollProgress = useExperienceStore((s) => s.scrollProgress);

  const jumpTo = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <LazyMotion features={domAnimation}>
      <header className="sticky top-0 z-30 border-b border-skeleton-blood/70 bg-skeleton-void/92 backdrop-blur-sm text-skeleton-ash relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackToWorlds}
              aria-label="Return to World Selection"
              className="inline-flex items-center gap-1 text-[10px] font-ui tracking-[0.18em] uppercase text-skeleton-bone/75 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded px-1 py-1 shrink-0"
            >
              <ArrowLeft size={13} />
              <span className="hidden sm:inline">Worlds</span>
            </button>

            <span aria-hidden="true" className="h-4 w-px bg-skeleton-blood shrink-0" />

            <button
              type="button"
              onClick={() => jumpTo('skeleton-home')}
              className="flex items-center gap-1.5 sm:gap-2 font-logo text-xl sm:text-2xl tracking-tight text-skeleton-ash hover:text-white transition-colors focus:outline-none whitespace-nowrap"
            >
              <span>
                SAKHO<span className="text-brand-crimson-bright">115</span>
              </span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-brand-blue-flame/80 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
              />
            </button>
          </div>

          <nav aria-label="Skeleton World Sections" className="hidden lg:flex items-center gap-6">
            {skeletonNavLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => jumpTo(link.id)}
                  className={cn(
                    'relative py-1.5 text-[11px] font-ui tracking-[0.2em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded',
                    isActive
                      ? 'text-brand-crimson-bright font-semibold'
                      : 'text-skeleton-bone/70 hover:text-skeleton-ash'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <m.span
                      layoutId="skeletonNavUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-brand-crimson-bright"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {onOpenObservatory && (
              <button
                type="button"
                onClick={onOpenObservatory}
                aria-label="Open The Crowned Remnant Observatory"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#79602E]/70 bg-skeleton-night/90 text-[10px] font-mono tracking-[0.16em] uppercase text-[#E3C37B] hover:border-[#B08A42] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                <Crown size={11} className="text-[#B08A42]" />
                <span>Observatory</span>
              </button>
            )}
            <AudioToggleButton worldMode="skeleton" className="px-2 py-1" />
            <WorldSwitcher />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle Skeleton World navigation"
              className="lg:hidden p-2 rounded-lg text-skeleton-ash hover:bg-skeleton-night focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Hairline scroll progression indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand-crimson-bright/80 origin-left pointer-events-none"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})` }}
        />

        {mobileOpen && (
          <nav
            aria-label="Mobile Skeleton World Navigation"
            className="lg:hidden border-t border-skeleton-blood/70 bg-skeleton-void px-4 py-4 space-y-1"
          >
            {skeletonNavLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => jumpTo(link.id)}
                  className={cn(
                    'w-full text-left px-3 py-2.5 rounded-lg text-xs font-ui tracking-[0.22em] uppercase transition-colors',
                    isActive
                      ? 'bg-brand-crimson/15 text-brand-crimson-bright font-semibold'
                      : 'text-skeleton-bone/80 hover:bg-skeleton-night'
                  )}
                >
                  {link.label}
                </button>
              );
            })}
            {onOpenObservatory && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenObservatory();
                }}
                className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-mono tracking-[0.2em] uppercase text-[#E3C37B] border border-[#79602E]/60 bg-skeleton-night/80 flex items-center gap-2"
              >
                <Crown size={13} className="text-[#B08A42]" />
                <span>Neural Cosmos · 3D Observatory</span>
              </button>
            )}
          </nav>
        )}
      </header>
    </LazyMotion>
  );
};
