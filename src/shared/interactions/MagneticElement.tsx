import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useAccessibility } from '../a11y/AccessibilityContext';
import { useQualityTier } from '../performance/QualityTierContext';

export interface MagneticElementProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Tactile desktop-only magnetic wrapper powered by gsap.quickTo.
 * Keeps child interactive elements (<button>, <a>) intact while gently drawing
 * toward the cursor without React re-renders. Automatically no-ops on touch/LOW tiers.
 */
export const MagneticElement: React.FC<MagneticElementProps> = ({
  children,
  strength = 0.22,
  className = 'inline-block',
}) => {
  const { prefersReducedMotion } = useAccessibility();
  const { effectiveTier, isTouchViewport } = useQualityTier();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (
      !el ||
      prefersReducedMotion ||
      isTouchViewport ||
      effectiveTier === 'LOW' ||
      effectiveTier === 'MOBILE'
    ) {
      return;
    }
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
    const maxOffset = 8;

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const tx = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
      const ty = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));
      xTo(tx);
      yTo(ty);
    };

    const onPointerLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerleave', onPointerLeave);

    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [prefersReducedMotion, effectiveTier, isTouchViewport, strength]);

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
};
