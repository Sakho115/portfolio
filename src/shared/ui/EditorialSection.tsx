import React, { useEffect, useRef, useState } from 'react';
import { useAccessibility } from '../a11y/AccessibilityContext';
import { MOTION_TIMING } from '../motion/MotionSystem';
import { cn } from '../ui/Button';

export interface EditorialSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

/**
 * Shared scroll-reveal section container backed by MotionSystem & AccessibilityContext.
 * Uses threshold: 0 + generous rootMargin + immediate bounding check so tall 1-column
 * mobile sections never get stuck invisible on small viewports.
 */
export const EditorialSection: React.FC<EditorialSectionProps> = ({
  id,
  children,
  className,
  ariaLabel,
}) => {
  const { prefersReducedMotion } = useAccessibility();
  const [visible, setVisible] = useState(prefersReducedMotion);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    // Reveal immediately if already inside or near viewport (direct anchor jump / short mobile page)
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80 && rect.bottom > -40) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0, rootMargin: '80px 0px 80px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      style={
        prefersReducedMotion
          ? { opacity: 1 }
          : {
              opacity: visible ? 1 : 0,
              transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
              transition: `opacity ${MOTION_TIMING.cinematic}ms ${MOTION_TIMING.easing}, transform ${MOTION_TIMING.cinematic}ms ${MOTION_TIMING.easing}`,
            }
      }
      className={cn('relative scroll-mt-20', className)}
    >
      {children}
    </section>
  );
};
