import React, { useMemo, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowUpRight, Crown } from 'lucide-react';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useDepthParallax } from '@/shared/motion/MotionSystem';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { MagneticElement } from '@/shared/interactions/MagneticElement';
import { skeletonIdentity } from '../data/skeletonContent';

/**
 * Section 01 — Skeleton Home
 * Three-plane Obsidian Cathedral environment (Background ruins/blood-moon -> Midground
 * containerless SK-002 cutout & massive watermark -> Foreground thorny botanical rim).
 */
export const SkeletonHome: React.FC<{
  onOpenProject?: (projectId: string) => void;
  onOpenObservatory?: () => void;
}> = ({
  onOpenProject,
  onOpenObservatory,
}) => {
  const { prefersReducedMotion } = useAccessibility();

  const rootRef = useRef<HTMLElement | null>(null);
  const bgPlaneRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const heroPlaneRef = useRef<HTMLDivElement | null>(null);
  const forePlaneRef = useRef<HTMLDivElement | null>(null);

  const parallaxSpecs = useMemo(
    () => [
      { ref: bgPlaneRef, strengthX: -6, strengthY: -4 },
      { ref: watermarkRef, strengthX: -11, strengthY: -7 },
      { ref: heroPlaneRef, strengthX: 9, strengthY: 6 },
      { ref: forePlaneRef, strengthX: 16, strengthY: 11 },
    ],
    []
  );
  useDepthParallax(parallaxSpecs);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(
          copyRef.current?.children ?? [],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.62, stagger: 0.06 }
        )
        .fromTo(
          heroPlaneRef.current,
          { opacity: 0, y: 24, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85 },
          0.08
        )
        .fromTo(
          forePlaneRef.current,
          { opacity: 0 },
          { opacity: 0.85, duration: 0.9 },
          0.2
        );
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={rootRef}
      id="skeleton-home"
      aria-label="Skeleton World Home"
      className="relative min-h-[calc(100dvh-4rem)] flex flex-col justify-center py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      {/* Plane 1 (Background): Cathedral Ruins, Blood Moon & Fog */}
      <div ref={bgPlaneRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <EnvironmentalBackdrop mood="skeleton-cathedral" />
      </div>

      {/* Colossal Monolith Cathedral Watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-2 z-0 overflow-hidden opacity-[0.09]"
      >
        <span className="sakho-chapter-numeral block text-[8.5rem] sm:text-[14rem] lg:text-[19rem] text-brand-crimson whitespace-nowrap -ml-4">
          ARCHITECT
        </span>
      </div>

      {/* Vertical Archival Obsidian Margin */}
      <span
        aria-hidden="true"
        className="hidden xl:block sakho-vertical-label pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 z-20 font-mono text-[9px] tracking-[0.34em] uppercase text-skeleton-bone/45"
      >
        Archive II &middot; Dark Realm &middot; Systems &amp; Security
      </span>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Technical Identity Column */}
        <div ref={copyRef} className="lg:col-span-6 space-y-6 order-2 lg:order-1">
          <div className="flex items-center gap-3 text-[11px] font-ui tracking-[0.26em] uppercase text-brand-crimson-bright">
            <span>Skeleton World</span>
            <span aria-hidden="true" className="h-px w-8 bg-brand-crimson/60" />
            <span className="font-mono text-skeleton-bone/75">Systems &amp; Archive</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-logo text-[4.5rem] sm:text-[6rem] lg:text-[7rem] leading-[0.86] tracking-[-0.02em] text-skeleton-ash origin-left scale-x-[0.92]">
              SAKHO<span className="text-brand-crimson-bright">115</span>
            </h1>
            <SplitHeadline
              as="h2"
              mode="words"
              triggerOnMount
              delay={0.22}
              className="font-editorial text-2xl sm:text-3xl font-semibold text-white leading-snug max-w-2xl"
            >
              {skeletonIdentity.headline}
            </SplitHeadline>
            <p className="font-ui text-xs tracking-[0.24em] uppercase text-skeleton-bone/80">
              {skeletonIdentity.roleLine}
            </p>
          </div>

          <p className="font-editorial italic text-xl sm:text-2xl text-skeleton-ash/90 leading-relaxed max-w-xl border-l-2 border-brand-crimson pl-4">
            &ldquo;{skeletonIdentity.statement}&rdquo;
          </p>

          <p className="font-ui text-sm sm:text-base text-skeleton-bone/75 leading-relaxed max-w-xl">
            {skeletonIdentity.subNote}
          </p>

          <div className="pt-2 space-y-2">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-skeleton-bone/55">
              Flagship &amp; Core Tracks
            </p>
            <div className="flex flex-wrap gap-2.5">
              {[
                { id: 'blackwall', label: 'ARC-01 · BLACKWALL' },
                { id: 'trace', label: 'ARC-02 · TRACE' },
                { id: 'mirror', label: 'ARC-03 · MIRROR' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-cursor="OPEN"
                  onClick={() => {
                    if (onOpenProject) {
                      onOpenProject(item.id);
                    } else {
                      document
                        .getElementById('skeleton-projects')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-skeleton-blood bg-skeleton-night/80 text-[11px] font-mono text-skeleton-bone hover:border-brand-crimson-bright hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={12} className="text-brand-crimson-bright" />
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-4 sm:gap-5">
            <MagneticElement>
              <button
                type="button"
                data-cursor="INSPECT"
                onClick={() => {
                  document
                    .getElementById('skeleton-projects')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-brand-crimson text-human-bone-white text-xs font-ui tracking-[0.22em] uppercase border border-brand-crimson-bright/40 hover:bg-brand-crimson-bright transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                <span>Inspect Relics &amp; Systems</span>
                <ArrowDown
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </button>
            </MagneticElement>

            {onOpenObservatory && (
              <MagneticElement>
                <button
                  type="button"
                  data-cursor="OBSERVE"
                  onClick={onOpenObservatory}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#79602E] bg-[#151316]/90 text-xs font-mono tracking-[0.18em] uppercase text-[#E3C37B] hover:border-[#B08A42] hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08A42]"
                >
                  <Crown size={14} className="text-[#B08A42]" />
                  <span>Neural Cosmos 3D</span>
                </button>
              </MagneticElement>
            )}

            <a
              href={skeletonIdentity.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] tracking-[0.16em] uppercase text-skeleton-bone/70 hover:text-white underline underline-offset-4 decoration-skeleton-blood hover:decoration-brand-crimson transition-colors"
            >
              GitHub &middot; Sakho115
            </a>
          </div>
        </div>

        {/* Plane 2 (Midground): Containerless Canonical SK-002 Rising Out of Obsidian Mist */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
          <figure ref={heroPlaneRef} className="relative w-full max-w-[445px]">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-8 rounded-full bg-[radial-gradient(circle_at_54%_32%,rgba(168,40,43,0.28),rgba(43,17,19,0.14)_45%,transparent_72%)] pointer-events-none"
            />
            <div className="relative z-10 aspect-[3/4] flex items-end justify-center">
              {/* Hairline Gothic Cathedral Arch Silhouette framing figure without enclosing box */}
              <svg
                viewBox="0 0 360 480"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
                fill="none"
              >
                <path
                  d="M42 465 V180 C42 74 126 24 180 18 C234 24 318 74 318 180 V465"
                  stroke="#7A1E20"
                  strokeOpacity="0.65"
                  strokeWidth="1.2"
                />
                <circle
                  cx="236"
                  cy="108"
                  r="4"
                  fill="#38BDF8"
                  fillOpacity="0.85"
                />
              </svg>

              <img
                src={PART1_ASSETS.artwork.sk002SkeletonHero.src}
                alt="Skeleton Sakho — Architectural hoodie with thorny vines, crimson roses, and restrained blue flame"
                className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-[0_22px_42px_rgba(0,0,0,0.9)] select-none pointer-events-none"
              />

              {/* Grounded obsidian mist vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/55 to-transparent z-20"
              />
            </div>

            <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10px] font-mono tracking-[0.18em] uppercase text-skeleton-bone/75 border-t border-skeleton-blood/65 pt-2.5">
              <span>Plate 02 · SK-002 Skeleton Sakho</span>
              <span className="font-signature text-lg normal-case tracking-normal text-[#E9B3B5]">
                Systems · Logic · Obsession
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Plane 3 (Foreground): Silhouetted Thorns Responding Across Higher Parallax Gain */}
      <div ref={forePlaneRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden opacity-0">
        <svg viewBox="0 0 260 180" className="hidden lg:block absolute bottom-0 left-0 w-64 h-auto text-brand-crimson/55" fill="none">
          <path d="M-8,176 C45,148 92,162 146,130 C186,106 218,118 250,96" stroke="currentColor" strokeWidth="1.5" />
          <path d="M58,154 L66,138 M124,142 L132,126 M192,114 L204,126" stroke="#A8282B" strokeWidth="1.3" />
        </svg>
      </div>
    </section>
  );
};
