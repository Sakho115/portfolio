import React, { useState } from 'react';
import { LazyMotion, domAnimation, m } from 'motion/react';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { WorldSwitcher } from '@/shared/world/WorldSwitcher';
import { AudioToggleButton } from '@/shared/audio/AudioToggleButton';
import { useExperienceStore } from '@/shared/state/experienceStore';
import { cn } from '@/shared/ui/Button';

export interface HumanNavLink {
  id: string;
  label: string;
}

export const humanNavLinks: HumanNavLink[] = [
  { id: 'human-home', label: 'Home' },
  { id: 'human-person', label: 'Person' },
  { id: 'human-studio', label: 'Studio' },
  { id: 'human-mind', label: 'Mind' },
  { id: 'human-equilibrium', label: 'Equilibrium' },
  { id: 'human-archive', label: 'Archive' },
  { id: 'human-journal', label: 'Journal' },
  { id: 'connection', label: 'Convergence' },
];

export interface HumanWorldNavigationProps {
  activeSection: string;
  onBackToWorlds: () => void;
  onNavigate?: (id: string) => void;
}

/**
 * Editorial Human World masthead navigation with shared Motion layout indicator,
 * lazy Howler audio control, and subtle crimson scroll hairline.
 */
export const HumanWorldNavigation: React.FC<HumanWorldNavigationProps> = ({
  activeSection,
  onBackToWorlds,
  onNavigate,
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
      <header className="sticky top-0 z-30 border-b border-human-sand/60 bg-human-bone-white/92 backdrop-blur-sm text-human-ink relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackToWorlds}
              aria-label="Return to World Selection"
              className="inline-flex items-center gap-1 text-[10px] font-ui tracking-[0.18em] uppercase text-human-taupe hover:text-brand-crimson transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded px-1 py-1 shrink-0"
            >
              <ArrowLeft size={13} />
              <span className="hidden sm:inline">Worlds</span>
            </button>

            <span aria-hidden="true" className="h-4 w-px bg-human-sand/70 shrink-0" />

            <button
              type="button"
              onClick={() => jumpTo('human-home')}
              className="font-logo text-xl sm:text-2xl tracking-tight text-human-ink hover:text-brand-crimson transition-colors focus:outline-none whitespace-nowrap"
            >
              SAKHO<span className="text-brand-crimson">115</span>
            </button>
          </div>

          <nav aria-label="Human World Sections" className="hidden lg:flex items-center gap-6">
            {humanNavLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => jumpTo(link.id)}
                  className={cn(
                    'relative py-1.5 text-[11px] font-ui tracking-[0.2em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded',
                    isActive
                      ? 'text-brand-crimson font-semibold'
                      : 'text-human-taupe hover:text-human-ink'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <m.span
                      layoutId="humanNavUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-brand-crimson"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <AudioToggleButton worldMode="human" className="px-2 py-1" />
            <WorldSwitcher />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle Human World navigation"
              className="lg:hidden p-2 rounded-lg text-human-ink hover:bg-human-parchment/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Hairline scroll progression indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand-crimson/70 origin-left pointer-events-none"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})` }}
        />

        {mobileOpen && (
          <nav
            aria-label="Mobile Human World Navigation"
            className="lg:hidden border-t border-human-sand/60 bg-human-bone-white px-4 py-4 space-y-1"
          >
            {humanNavLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => jumpTo(link.id)}
                  className={cn(
                    'w-full text-left px-3 py-2.5 rounded-lg text-xs font-ui tracking-[0.22em] uppercase transition-colors',
                    isActive
                      ? 'bg-brand-crimson/10 text-brand-crimson font-semibold'
                      : 'text-human-ink/80 hover:bg-human-parchment/60'
                  )}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>
    </LazyMotion>
  );
};
