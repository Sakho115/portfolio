import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAccessibility } from '../a11y/AccessibilityContext';
import { useQualityTier } from '../performance/QualityTierContext';
import { useWorldModeController } from '../world/WorldModeController';
import { useIntroController } from '../intro/IntroController';

/**
 * CustomCursor — Non-intrusive desktop contextual cursor backed by gsap.quickTo.
 * - Zero React re-renders per mouse coordinate update.
 * - Adapts automatically between Human parchment ink and Skeleton obsidian crimson.
 * - Reads [data-cursor] hints (EXPLORE, INSPECT, OPEN, ENTER, VIEW, DRAG, SWITCH).
 * - Disables cleanly on touch devices, LOW/MOBILE tiers, or prefers-reduced-motion.
 */
export const CustomCursor: React.FC = () => {
  const { prefersReducedMotion } = useAccessibility();
  const { effectiveTier, isTouchViewport } = useQualityTier();
  const { isSkeleton } = useWorldModeController();
  const { stage } = useIntroController();

  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [cursorKind, setCursorKind] = useState<'default' | 'interactive' | 'labeled' | 'pressed'>('default');

  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const canRun =
      finePointer &&
      !isTouchViewport &&
      !prefersReducedMotion &&
      effectiveTier !== 'LOW' &&
      effectiveTier !== 'MOBILE' &&
      stage !== 'video';
    setEnabled(canRun);
  }, [prefersReducedMotion, effectiveTier, isTouchViewport, stage]);

  useEffect(() => {
    if (!enabled) return;

    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    gsap.set([outer, inner], { xPercent: -50, yPercent: -50, opacity: 0 });

    const xOuter = gsap.quickTo(outer, 'x', { duration: 0.32, ease: 'power3.out' });
    const yOuter = gsap.quickTo(outer, 'y', { duration: 0.32, ease: 'power3.out' });
    const xInner = gsap.quickTo(inner, 'x', { duration: 0.1, ease: 'power2.out' });
    const yInner = gsap.quickTo(inner, 'y', { duration: 0.1, ease: 'power2.out' });

    let revealed = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      // Let StoryHero's scoped InkCursor take sole ownership inside [data-slot="elias"]
      if (e.target instanceof Element && e.target.closest('.ea-has-cursor')) {
        if (revealed) {
          revealed = false;
          gsap.to([outer, inner], { opacity: 0, duration: 0.15 });
        }
        return;
      }
      if (!revealed) {
        revealed = true;
        gsap.to([outer, inner], { opacity: 1, duration: 0.25 });
      }
      xOuter(e.clientX);
      yOuter(e.clientY);
      xInner(e.clientX);
      yInner(e.clientY);
    };

    const resolveTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) {
        setLabel(null);
        setCursorKind('default');
        return;
      }

      const labeledEl = target.closest<HTMLElement>('[data-cursor]');
      if (labeledEl) {
        const nextLabel = labeledEl.dataset.cursor?.trim() || null;
        if (nextLabel) {
          setLabel(nextLabel.toUpperCase());
          setCursorKind('labeled');
          return;
        }
      }

      const interactiveEl = target.closest('a, button, [role="button"], [role="tab"], input, textarea');
      if (interactiveEl) {
        setLabel(null);
        setCursorKind('interactive');
        return;
      }

      setLabel(null);
      setCursorKind('default');
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      resolveTarget(e.target);
    };

    const onPointerDown = () => setCursorKind('pressed');
    const onPointerUp = (e: PointerEvent) => resolveTarget(e.target);
    const onPointerLeave = () => {
      revealed = false;
      gsap.to([outer, inner], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onPointerLeave);
      gsap.killTweensOf([outer, inner]);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isDarkSurface = isSkeleton || stage === 'world-selection';
  const sizeClass =
    cursorKind === 'labeled'
      ? 'px-3.5 py-1.5 min-w-[74px] h-8 rounded-full'
      : cursorKind === 'pressed'
      ? 'w-6 h-6 rounded-full'
      : cursorKind === 'interactive'
      ? 'w-11 h-11 rounded-full'
      : 'w-7 h-7 rounded-full';

  return (
    <>
      {/* Lagging Orbital Ring & Contextual Badge */}
      <div
        ref={outerRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[70] flex items-center justify-center border transition-[width,height,padding,background-color,border-color] duration-200 ease-out ${sizeClass} ${
          cursorKind === 'labeled'
            ? 'bg-brand-crimson text-human-bone-white border-brand-crimson-bright shadow-[0_8px_24px_rgba(122,30,32,0.35)]'
            : cursorKind === 'interactive'
            ? isDarkSurface
              ? 'border-brand-crimson-bright/85 bg-brand-crimson/15'
              : 'border-brand-crimson/85 bg-brand-crimson/10'
            : isDarkSurface
            ? 'border-skeleton-bone/45 bg-transparent'
            : 'border-human-ink/35 bg-transparent'
        }`}
      >
        {cursorKind === 'labeled' && label && (
          <span className="font-mono text-[9px] tracking-[0.24em] uppercase whitespace-nowrap font-semibold">
            {label}
          </span>
        )}
      </div>

      {/* Crisp Center Pinpoint Dot */}
      <div
        ref={innerRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[71] rounded-full transition-transform duration-150 ${
          cursorKind === 'labeled'
            ? 'w-1 h-1 opacity-0'
            : isDarkSurface
            ? 'w-1.5 h-1.5 bg-brand-crimson-bright shadow-[0_0_8px_rgba(168,40,43,0.7)]'
            : 'w-1.5 h-1.5 bg-brand-crimson'
        }`}
      />
    </>
  );
};
