import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useResponsive } from '@/shared/responsive/useResponsive';
import { innerMonologueContent } from '../data/humanContent';

gsap.registerPlugin(ScrollTrigger);

/**
 * 03 · The Inner Monologue (exported as Philosophy for module compatibility)
 * Quiet editorial notebook pairing counter-drifting environmental thoughts with
 * unboxed reflective entries on learning, peace, experiments, and becoming.
 */
export const Philosophy: React.FC = () => {
  const { prefersReducedMotion } = useAccessibility();
  const { isDesktop } = useResponsive();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const driftLeftRef = useRef<HTMLDivElement | null>(null);
  const driftRightRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      const shift = isDesktop ? 6 : 3;

      if (driftLeftRef.current) {
        gsap.fromTo(
          driftLeftRef.current,
          { xPercent: -shift },
          {
            xPercent: shift,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      if (driftRightRef.current) {
        gsap.fromTo(
          driftRightRef.current,
          { xPercent: shift },
          {
            xPercent: -shift,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion, isDesktop] }
  );

  return (
    <EditorialSection
      id="human-mind"
      ariaLabel="03 The Inner Monologue"
      className="py-24 sm:py-32 border-t border-human-sand/55 overflow-hidden"
    >
      <EnvironmentalBackdrop mood="human-mind" />

      {/* Counter-drifting typographic atmosphere */}
      <div
        ref={sectionRef}
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden mb-10 opacity-[0.12]"
      >
        <div
          ref={driftLeftRef}
          className="sakho-chapter-numeral text-[4rem] sm:text-[7rem] lg:text-[9rem] text-human-taupe whitespace-nowrap"
        >
          CURIOSITY &middot; EXPERIMENTATION &middot; SILENCE
        </div>
        <div
          ref={driftRightRef}
          className="sakho-chapter-numeral text-[4rem] sm:text-[7rem] lg:text-[9rem] text-brand-crimson/70 whitespace-nowrap text-right"
        >
          STILLNESS &middot; PATIENCE &middot; BECOMING
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 space-y-16 sm:space-y-20">
        {/* Heading Block */}
        <div className="max-w-3xl space-y-4">
          <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-brand-crimson">
            {innerMonologueContent.kicker}
          </p>
          <SplitHeadline
            as="h2"
            mode="words"
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] text-human-ink"
          >
            {innerMonologueContent.title}
          </SplitHeadline>
          <p className="font-editorial italic text-xl sm:text-2xl text-human-taupe leading-relaxed">
            &ldquo;{innerMonologueContent.subtitle}&rdquo;
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-human-taupe/75 pt-1">
            {innerMonologueContent.notebookMarginalia}
          </p>
        </div>

        {/* Open Notebook Columns — Editorial Hairline Prose without Generic Cards */}
        <div className="border-t border-human-sand/75 divide-y divide-human-sand/65">
          {innerMonologueContent.themes.map((theme, idx) => (
            <article
              key={theme.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-10 sm:py-12 items-start"
            >
              <div className="md:col-span-4 space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tracking-[0.24em] uppercase text-brand-crimson">
                    {theme.index}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-human-taupe">
                    0{idx + 1} / 04
                  </span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-human-ink leading-snug">
                  {theme.heading}
                </h3>
                <p className="font-signature text-2xl text-brand-crimson/90">
                  {theme.marginNote}
                </p>
              </div>

              <div
                className={`md:col-span-8 md:pl-8 md:border-l border-brand-crimson/25 ${
                  idx % 2 === 1 ? 'md:pr-8' : ''
                }`}
              >
                <p className="font-editorial text-lg sm:text-[1.22rem] text-human-ink/88 leading-[1.84]">
                  {theme.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </EditorialSection>
  );
};
