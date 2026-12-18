import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import { useAccessibility } from '../a11y/AccessibilityContext';

export type SplitRevealMode = 'lines' | 'words' | 'chars';

export interface SplitHeadlineProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'blockquote' | 'span';
  mode?: SplitRevealMode;
  className?: string;
  triggerOnMount?: boolean;
  delay?: number;
  stagger?: number;
}

/**
 * Editorial SplitType + GSAP typography orchestrator with clean revert() lifecycle cleanup
 * and strict prefers-reduced-motion bypass. Uses lightweight IntersectionObserver rather
 * than bundling ScrollTrigger into the initial landing chunk.
 */
export const SplitHeadline: React.FC<SplitHeadlineProps> = ({
  children,
  as = 'h2',
  mode = 'words',
  className = '',
  triggerOnMount = false,
  delay = 0,
  stagger,
}) => {
  const { prefersReducedMotion } = useAccessibility();
  const hostRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || prefersReducedMotion) return;

    let split: SplitType | null = null;
    let ctx: gsap.Context | null = null;
    let observer: IntersectionObserver | null = null;
    let played = false;

    const runReveal = () => {
      if (played || !el) return;
      played = true;
      gsap.set(el, { opacity: 1 });

      split = new SplitType(el, {
        types: mode === 'chars' ? 'words,chars' : mode === 'words' ? 'lines,words' : 'lines',
        tagName: 'span',
      });

      const targets =
        mode === 'chars'
          ? split.chars
          : mode === 'words'
          ? split.words
          : split.lines;

      if (!targets || targets.length === 0) return;

      // Wrap line masks gently without breaking inline spans
      split.lines?.forEach((line) => {
        line.style.overflow = 'hidden';
      });

      const stepStagger =
        stagger ?? (mode === 'chars' ? 0.018 : mode === 'words' ? 0.042 : 0.09);

      ctx = gsap.context(() => {
        gsap.fromTo(
          targets,
          {
            yPercent: 105,
            opacity: 0,
            rotateX: mode === 'chars' ? 18 : 0,
          },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: mode === 'chars' ? 0.62 : 0.78,
            stagger: stepStagger,
            delay,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            onComplete: () => {
              // Revert SplitType wrappers after reveal settles so mobile orientation changes reflow naturally
              split?.revert();
            },
          }
        );
      }, el);
    };

    const rect = el.getBoundingClientRect();
    const alreadyVisible =
      rect.top < window.innerHeight + 60 && rect.bottom > -20;

    if (triggerOnMount || alreadyVisible || !('IntersectionObserver' in window)) {
      runReveal();
    } else {
      // Hide initial flash cleanly until observed near fold
      gsap.set(el, { opacity: 0.01 });
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            runReveal();
            observer?.disconnect();
          }
        },
        { threshold: 0.02, rootMargin: '60px 0px 60px 0px' }
      );
      observer.observe(el);
    }

    return () => {
      observer?.disconnect();
      ctx?.revert();
      split?.revert();
    };
  }, [prefersReducedMotion, mode, triggerOnMount, delay, stagger]);

  const Component = as as React.ElementType;

  return (
    <Component ref={hostRef} className={className}>
      {children}
    </Component>
  );
};
