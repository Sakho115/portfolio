import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PART1_ASSETS, scheduleIdlePreload } from '@/shared/assets/AssetLoader';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useDepthParallax } from '@/shared/motion/MotionSystem';
import { MagneticElement } from '@/shared/interactions/MagneticElement';
import { AudioToggleButton } from '@/shared/audio/AudioToggleButton';
import { BrandReveal } from './BrandReveal';

export interface EntranceLandingProps {
  onEnterWorld: () => void;
  onSkipIntro: () => void;
}

/**
 * EntranceLanding (Part 1A)
 * Stage 1 Darkness veil fades organically into aged warm parchment folio,
 * followed by Monumental Identity (SAKHO115 + SK-002 cutout) & Crimson Rose parallax.
 */
export const EntranceLanding: React.FC<EntranceLandingProps> = ({
  onEnterWorld,
  onSkipIntro,
}) => {
  const { prefersReducedMotion } = useAccessibility();

  const rootRef = useRef<HTMLElement | null>(null);
  const darknessVeilRef = useRef<HTMLDivElement | null>(null);
  const textureRef = useRef<HTMLDivElement | null>(null);
  const archRef = useRef<HTMLDivElement | null>(null);
  const rosesRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const crestRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const subtitleRef = useRef<HTMLDivElement | null>(null);
  const descriptorRef = useRef<HTMLDivElement | null>(null);
  const thornTopRef = useRef<SVGPathElement | null>(null);
  const thornSideRef = useRef<SVGPathElement | null>(null);

  const parallaxSpecs = useMemo(
    () => [
      { ref: archRef, strengthX: -4, strengthY: -3 },
      { ref: heroRef, strengthX: 8, strengthY: 6 },
      { ref: rosesRef, strengthX: 14, strengthY: 10 },
    ],
    []
  );

  useDepthParallax(parallaxSpecs);

  useEffect(() => {
    const cancelPreload = scheduleIdlePreload([
      PART1_ASSETS.artwork.hs002HumanHero.src,
      PART1_ASSETS.artwork.darkRuinsBackdrop.src,
    ]);
    return cancelPreload;
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      if (prefersReducedMotion) {
        if (darknessVeilRef.current) {
          gsap.set(darknessVeilRef.current, { opacity: 0, display: 'none' });
        }
        gsap.set(
          [
            textureRef.current,
            archRef.current,
            rosesRef.current,
            heroRef.current,
            headerRef.current,
            footerRef.current,
            ctaRef.current,
            crestRef.current,
            titleRef.current,
            subtitleRef.current,
            descriptorRef.current,
          ],
          { opacity: 1, x: 0, y: 0, scale: 1 }
        );
        return;
      }

      const thornPaths = [thornTopRef.current, thornSideRef.current].filter(
        (p): p is SVGPathElement => p !== null
      );
      thornPaths.forEach((path) => {
        const len = path.getTotalLength ? path.getTotalLength() : 280;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Stage 1: Darkness Curtain lifts softly into warm parchment -> Arch & Drawn Thorns -> Crimson Roses
      tl.fromTo(
        darknessVeilRef.current,
        { opacity: 0.96 },
        {
          opacity: 0,
          duration: 0.9,
          ease: 'power2.inOut',
          onComplete: () => {
            if (darknessVeilRef.current) darknessVeilRef.current.style.display = 'none';
          },
        }
      )
        .fromTo(textureRef.current, { opacity: 0 }, { opacity: 1, duration: 0.7 }, 0.1)
        .fromTo(archRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9 }, 0.35)
        .to(
          thornPaths,
          { strokeDashoffset: 0, duration: 1.05, stagger: 0.12, ease: 'power2.inOut' },
          0.45
        )
        .fromTo(
          rosesRef.current,
          { opacity: 0, scale: 0.94, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8 },
          0.6
        )
        // Stage 2: Monumental Skeleton Sakho (SK-002) & Editorial Identity Stack
        .fromTo(
          heroRef.current,
          { opacity: 0, y: 20, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.95 },
          0.7
        )
        .fromTo(
          crestRef.current,
          { opacity: 0, scale: 0.9, y: 8 },
          { opacity: 1, scale: 1, y: 0, duration: 0.6 },
          0.78
        )
        .fromTo(titleRef.current, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.75 }, 0.92)
        .fromTo(subtitleRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.55 }, 1.08)
        .fromTo(
          descriptorRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.55 },
          1.22
        )
        .fromTo(
          [headerRef.current, ctaRef.current, footerRef.current],
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          1.34
        );
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={rootRef}
      aria-label="SAKHO115 Entrance"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-human-bone-white text-human-ink flex flex-col justify-between select-none"
    >
      {/* Stage 1 Obsidian Arrival Veil */}
      <div
        ref={darknessVeilRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-[#0B0B0B]"
      />

      {/* Parchment Base, Fine Paper Noise & Double Editorial Rules */}
      <div ref={textureRef} aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0">
        <div className="absolute inset-0 sakho-parchment-grain" />
        <div className="absolute inset-0 sakho-paper-noise" />
        <div className="absolute inset-3 sm:inset-5 border border-human-sand/55" />
        <div className="hidden sm:block absolute inset-7 border border-brand-crimson/15" />
      </div>

      {/* Back Depth Layer: Classical Gothic Arch Fragment */}
      <div
        ref={archRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-0"
      >
        <div className="hidden md:block absolute left-0 top-14 w-72 lg:w-[23rem] h-[72vh] opacity-35">
          <img
            src={PART1_ASSETS.artwork.gothicArch.src}
            alt=""
            className="w-full h-full object-cover object-left-top"
            style={{
              maskImage: 'linear-gradient(to right, rgba(0,0,0,0.88) 35%, transparent 98%)',
              WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.88) 35%, transparent 98%)',
            }}
          />
        </div>
      </div>

      {/* Drawn Vector Botanical Thorns */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <svg viewBox="0 0 280 200" className="absolute top-1 left-0 w-28 sm:w-44 h-auto text-human-ink/55" fill="none">
          <path
            ref={thornTopRef}
            d="M-6,14 C36,18 68,26 108,16 C140,8 176,18 212,12"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            ref={thornSideRef}
            d="M14,-4 C16,46 10,88 26,132 C36,160 28,178 38,192"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M46,18 L54,8 M88,19 L96,29 M18,76 L30,84" stroke="#7A1E20" strokeWidth="1.2" />
        </svg>

        <svg
          viewBox="0 0 240 160"
          className="hidden md:block absolute bottom-0 right-0 w-44 h-auto text-human-ink/45"
          fill="none"
        >
          <path
            d="M246,140 C200,132 166,112 124,126 C92,136 62,148 34,156"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path d="M196,128 L186,114 M136,122 L128,136" stroke="#7A1E20" strokeWidth="1.2" />
        </svg>
      </div>

      {/* Fore Depth Layer: Botanical Crimson Roses */}
      <div
        ref={rosesRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden opacity-0"
      >
        <img
          src={PART1_ASSETS.artwork.botanicalRoses.src}
          alt=""
          className="hidden sm:block absolute bottom-10 -left-3 w-36 lg:w-44 h-36 lg:h-44 object-contain opacity-90 drop-shadow-[0_6px_16px_rgba(26,26,26,0.1)]"
        />
      </div>

      {/* Cropped Monumental Display Watermark intersecting back parchment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -right-8 z-0 overflow-hidden opacity-[0.14]"
      >
        <span className="sakho-chapter-numeral block text-[11rem] sm:text-[16rem] lg:text-[21rem] text-human-sand whitespace-nowrap">
          SAKHO
        </span>
      </div>

      {/* Left Vertical Editorial Margin Spine */}
      <span
        aria-hidden="true"
        className="hidden xl:block sakho-vertical-label pointer-events-none fixed left-4 top-1/2 -translate-y-1/2 z-20 font-mono text-[9px] tracking-[0.34em] uppercase text-human-taupe/55"
      >
        Edition I &middot; Dual Universe Archive
      </span>

      {/* Top Editorial Folio Strip */}
      <header
        ref={headerRef}
        className="relative z-20 max-w-7xl w-full mx-auto px-8 sm:px-14 pt-7 sm:pt-9 flex items-center justify-between text-[10px] sm:text-[11px] font-ui tracking-[0.26em] uppercase text-human-taupe opacity-0"
      >
        <span>Folio I &middot; Entrance</span>
        <span className="hidden sm:inline">Skeleton, Blood &amp; Roses</span>
        <div className="flex items-center gap-4">
          <AudioToggleButton worldMode="human" />
          <span className="font-mono">01 / 04</span>
        </div>
      </header>

      {/* Main Title-Page Composition */}
      <main className="relative z-20 max-w-7xl w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-6 sm:px-14 py-6">
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start">
          <BrandReveal
            crestRef={crestRef}
            titleRef={titleRef}
            subtitleRef={subtitleRef}
            descriptorRef={descriptorRef}
          />

          <div
            ref={ctaRef}
            className="mt-8 sm:mt-10 flex flex-col items-center lg:items-start gap-3 text-center lg:text-left opacity-0"
          >
            <MagneticElement>
              <button
                type="button"
                onClick={onEnterWorld}
                data-cursor="ENTER"
                className="sakho-gothic-cta group px-8 sm:px-10 py-4 rounded-xl font-ui text-xs sm:text-sm font-medium tracking-[0.26em] uppercase transition-all duration-300 ease-cinematic focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-4 focus-visible:ring-offset-human-bone-white active:scale-[0.98]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[4px] rounded-[9px] border border-human-bone-white/25"
                />
                <span className="relative z-10 inline-flex items-center gap-3.5">
                  <span>Enter My World</span>
                  <span className="transition-transform duration-300 ease-cinematic group-hover:translate-x-1.5">
                    &rarr;
                  </span>
                </span>
              </button>
            </MagneticElement>

            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-human-taupe/80">
              Initiates Fullscreen Cinematic Opening
            </p>
          </div>
        </div>

        {/* Mid Depth Layer: Canonical Approved Skeleton Sakho Cutout (SK-002) */}
        <div
          ref={heroRef}
          className="lg:col-span-5 flex justify-center lg:justify-end opacity-0"
        >
          <div className="relative w-64 sm:w-80 lg:w-full max-w-[400px] aspect-[2/3]">
            <img
              src={PART1_ASSETS.artwork.sk002SkeletonHero.src}
              alt="Skeleton Sakho — Hooded Figure with Thorny Vines, Crimson Roses, and Restrained Blue Eye Flame"
              className="w-full h-full object-contain drop-shadow-[0_18px_34px_rgba(26,26,26,0.18)] select-none pointer-events-none"
            />
          </div>
        </div>
      </main>

      {/* Bottom Footer Margin with Discreet Secondary Skip Link */}
      <footer
        ref={footerRef}
        className="relative z-20 max-w-7xl w-full mx-auto px-8 sm:px-14 pb-6 sm:pb-8 flex items-center justify-between opacity-0"
      >
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-human-taupe/70">
          Human &harr; Skeleton
        </span>

        <button
          type="button"
          onClick={onSkipIntro}
          data-cursor="SKIP"
          aria-label="Skip intro sequence and proceed directly to world selection"
          className="font-ui text-[10px] tracking-[0.2em] uppercase text-human-taupe/70 hover:text-brand-crimson transition-colors duration-200 underline underline-offset-4 decoration-human-sand/60 hover:decoration-brand-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded px-1.5 py-0.5"
        >
          Skip Intro &rsaquo;
        </button>
      </footer>
    </section>
  );
};
