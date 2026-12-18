import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { experienceTimeline } from '../data/skeletonContent';
import { cn } from '@/shared/ui/Button';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 05 — Experience & Timeline
 * Scrubbed crimson spine drawing smoothly via @gsap/react + ScrollTrigger,
 * paired with staggered sculptural chronicle ledgers.
 */
export const ExperienceTimeline: React.FC = () => {
  const { prefersReducedMotion } = useAccessibility();
  const rootRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: spineRef.current.parentElement,
              start: 'top 78%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.timeline-ledger-item').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: -16 },
          {
            opacity: 1,
            x: 0,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={rootRef}
      id="skeleton-experience"
      aria-label="Experience and Timeline"
      className="scroll-mt-20 py-24 sm:py-32 border-t border-skeleton-blood/60 bg-skeleton-night/25"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-16 space-y-3">
          <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-brand-crimson-bright">
            Archive IV &middot; Chronicle
          </p>
          <SplitHeadline
            as="h2"
            mode="words"
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-skeleton-ash"
          >
            Experience &amp; Milestones
          </SplitHeadline>
          <p className="font-ui text-sm sm:text-base text-skeleton-bone/75">
            Verified internships, hackathon sprints, and academic progression.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-12 space-y-10">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-px bg-skeleton-blood/55"
          />
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-brand-crimson-bright via-brand-crimson to-brand-burgundy"
          />

          {experienceTimeline.map((item, idx) => (
            <article
              key={item.id}
              className={cn(
                'timeline-ledger-item relative border-l-2 p-6 sm:p-7 transition-colors',
                idx % 2 === 1 ? 'sm:ml-6' : '',
                item.emphasized
                  ? 'border-brand-crimson-bright bg-skeleton-night/70'
                  : 'border-skeleton-blood/75 bg-black/50'
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'absolute -left-[31px] sm:-left-[55px] top-7 w-2.5 h-2.5 rounded-full border-2 border-skeleton-void',
                  idx % 2 === 1 ? 'sm:-left-[79px]' : '',
                  item.emphasized ? 'bg-brand-crimson-bright' : 'bg-brand-crimson'
                )}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[10px] font-mono uppercase tracking-[0.2em]">
                <span className="text-brand-crimson-bright">{item.category}</span>
                <span className="text-skeleton-bone/65">{item.period}</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="font-ui text-xs uppercase tracking-[0.18em] text-skeleton-bone/70 mt-1">
                {item.organization}
              </p>

              <p className="font-ui text-sm text-skeleton-bone/85 leading-relaxed mt-3">
                {item.description}
              </p>

              <div className="pt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 border border-skeleton-blood font-mono text-[10px] text-skeleton-bone/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
