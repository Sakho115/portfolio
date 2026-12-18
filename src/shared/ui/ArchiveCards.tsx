import React from 'react';
import {
  ThreeDCardBody,
  ThreeDCardContainer,
  ThreeDCardItem,
} from './ThreeDCard';
import { cn } from './Button';

export interface ArtifactCardProps {
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  emphasized?: boolean;
  maxTiltDeg?: number;
  cursorLabel?: string;
}

/**
 * Dark-archive physical artifact shell for Skeleton World relics, labs, and codex pillars.
 */
export const ArtifactCard: React.FC<ArtifactCardProps> = ({
  children,
  className,
  bodyClassName,
  emphasized = false,
  maxTiltDeg = 7.5,
  cursorLabel = 'INSPECT',
}) => {
  return (
    <ThreeDCardContainer
      tone="skeleton"
      maxTiltDeg={maxTiltDeg}
      className={className}
    >
      <ThreeDCardBody
        data-cursor={cursorLabel}
        className={cn(
          'relative rounded-sm border transition-colors duration-300 shadow-skeleton-card',
          emphasized
            ? 'border-brand-crimson/70 bg-gradient-to-br from-[#130809] via-[#0B090A] to-black hover:border-brand-crimson-bright'
            : 'border-skeleton-blood/85 bg-[#0E0A0B]/92 hover:border-brand-crimson/85',
          bodyClassName
        )}
      >
        {/* Gothic Engraved Corner Clamps anchored at front depth plane */}
        <ThreeDCardItem
          translateZ={24}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-brand-crimson-bright/75" />
          <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-brand-crimson-bright/75" />
          <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-brand-crimson-bright/75" />
          <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-brand-crimson-bright/75" />
        </ThreeDCardItem>

        {children}
      </ThreeDCardBody>
    </ThreeDCardContainer>
  );
};

export interface MemoryCardProps {
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  maxTiltDeg?: number;
  cursorLabel?: string;
}

/**
 * Tactile sunlit parchment exhibition / photograph mount for Human World archives.
 */
export const MemoryCard: React.FC<MemoryCardProps> = ({
  children,
  className,
  bodyClassName,
  maxTiltDeg = 7,
  cursorLabel = 'VIEW',
}) => {
  return (
    <ThreeDCardContainer
      tone="human"
      maxTiltDeg={maxTiltDeg}
      className={className}
    >
      <ThreeDCardBody
        data-cursor={cursorLabel}
        className={cn(
          'relative rounded-sm border border-human-sand/85 bg-human-parchment/85 shadow-[0_14px_34px_rgba(26,26,26,0.1)] hover:border-brand-crimson/65 transition-colors duration-300',
          bodyClassName
        )}
      >
        {/* Subtle parchment mat hairline */}
        <ThreeDCardItem
          translateZ={14}
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 border border-human-bone-white/55"
        />
        {children}
      </ThreeDCardBody>
    </ThreeDCardContainer>
  );
};

export interface ProjectCardProps {
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  emphasized?: boolean;
  accentVariant?: 'crimson' | 'obsidian' | 'mirror' | 'phantom' | 'red';
  maxTiltDeg?: number;
}

/**
 * Distinct physical 3D chassis for Skeleton World archive engineering works.
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({
  children,
  className,
  bodyClassName,
  emphasized = false,
  accentVariant = 'obsidian',
  maxTiltDeg = 7,
}) => {
  const variantClasses =
    accentVariant === 'red'
      ? 'border-brand-crimson/75 bg-gradient-to-br from-[#1C090C] via-[#0E0708] to-black hover:border-brand-crimson-bright'
      : accentVariant === 'crimson'
      ? 'border-brand-crimson/70 bg-gradient-to-br from-[#130809] via-[#0B090A] to-black hover:border-brand-crimson-bright'
      : accentVariant === 'mirror'
      ? 'border-skeleton-bone/30 bg-gradient-to-br from-[#101012] via-[#0A0A0B] to-black hover:border-skeleton-bone/65'
      : accentVariant === 'phantom'
      ? 'border-dashed border-skeleton-blood bg-[#0A0708]/95 hover:border-brand-crimson/80'
      : emphasized
      ? 'border-brand-crimson/65 bg-skeleton-night/65 hover:border-brand-crimson-bright'
      : 'border-skeleton-blood/85 bg-[#0E0A0B]/90 hover:border-brand-crimson/85';

  return (
    <ThreeDCardContainer
      tone="skeleton"
      maxTiltDeg={maxTiltDeg}
      className={className}
    >
      <ThreeDCardBody
        data-cursor="OPEN"
        className={cn(
          'relative rounded-sm border transition-colors duration-300 shadow-skeleton-card overflow-visible',
          variantClasses,
          bodyClassName
        )}
      >
        {/* Architectural Relic Corner Clamps floating above base plane */}
        <ThreeDCardItem
          translateZ={22}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-brand-crimson-bright/80" />
          <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-brand-crimson-bright/80" />
          <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-brand-crimson-bright/80" />
          <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-brand-crimson-bright/80" />
        </ThreeDCardItem>

        {children}
      </ThreeDCardBody>
    </ThreeDCardContainer>
  );
};
