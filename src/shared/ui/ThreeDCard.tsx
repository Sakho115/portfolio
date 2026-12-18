import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useQualityTier } from '@/shared/performance/QualityTierContext';
import { useResponsive } from '@/shared/responsive/useResponsive';
import { cn } from './Button';

type MouseEnterTuple = [boolean, React.Dispatch<React.SetStateAction<boolean>>];

interface CardConfigContextValue {
  tiltEnabled: boolean;
  depthFactor: number;
}

const MouseEnterContext = createContext<MouseEnterTuple | undefined>(undefined);
const CardConfigContext = createContext<CardConfigContextValue>({
  tiltEnabled: true,
  depthFactor: 1,
});

export interface ThreeDCardContainerProps {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  maxTiltDeg?: number;
  subtleLighting?: boolean;
  tone?: 'human' | 'skeleton';
}

/**
 * Reusable perspective-driven 3D Card Container adapted from Aceternity UI.
 * - Supports fine-pointer hover tilt AND coarse/touch tap-to-focus + gentle inspect tilt
 * - Preserves `touch-action: pan-y` so vertical page scrolling is never hijacked
 * - Uses rAF-throttled direct DOM style mutation (zero React re-renders per coordinate)
 * - Degrades cleanly on LOW capability tier & prefers-reduced-motion
 */
export const ThreeDCardContainer: React.FC<ThreeDCardContainerProps> = ({
  children,
  className,
  containerClassName,
  maxTiltDeg = 8.5,
  subtleLighting = true,
  tone = 'skeleton',
}) => {
  const { prefersReducedMotion } = useAccessibility();
  const { effectiveTier } = useQualityTier();
  const { isMobile, isTablet } = useResponsive();

  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const touchGestureRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    moved: boolean;
    abortedForScroll: boolean;
  } | null>(null);

  const [isActive, setIsActive] = useState(false);

  const tiltEnabled = !prefersReducedMotion && effectiveTier !== 'LOW';
  const depthFactor = !tiltEnabled ? 0 : isMobile ? 0.65 : isTablet ? 0.78 : 1;
  const effectiveMaxTilt = isMobile ? maxTiltDeg * 0.6 : isTablet ? maxTiltDeg * 0.75 : maxTiltDeg;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const applyTilt = useCallback(
    (clientX: number, clientY: number) => {
      if (!tiltEnabled) return;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const el = containerRef.current;
        if (!el) return;
        const { left, top, width, height } = el.getBoundingClientRect();
        if (width <= 0 || height <= 0) return;

        const nx = Math.max(-1, Math.min(1, ((clientX - left) / width - 0.5) * 2));
        const ny = Math.max(-1, Math.min(1, ((clientY - top) / height - 0.5) * 2));

        const rotY = (nx * effectiveMaxTilt).toFixed(2);
        const rotX = (-ny * effectiveMaxTilt).toFixed(2);
        el.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg)`;

        if (subtleLighting) {
          el.style.setProperty('--card-mx', `${((nx * 0.5 + 0.5) * 100).toFixed(1)}%`);
          el.style.setProperty('--card-my', `${((ny * 0.5 + 0.5) * 100).toFixed(1)}%`);
        }
      });
    },
    [tiltEnabled, effectiveMaxTilt, subtleLighting]
  );

  const resetCardTilt = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    touchGestureRef.current = null;
    setIsActive(false);
    if (containerRef.current) {
      containerRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
    }
  }, []);

  // Release focused card state cleanly if user clicks outside on touch devices
  useEffect(() => {
    if (!isActive) return;
    const onDocPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      if (containerRef.current && e.target instanceof Node && !containerRef.current.contains(e.target)) {
        resetCardTilt();
      }
    };
    document.addEventListener('pointerdown', onDocPointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onDocPointerDown);
  }, [isActive, resetCardTilt]);

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!tiltEnabled || e.pointerType !== 'mouse') return;
      setIsActive(true);
    },
    [tiltEnabled]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!tiltEnabled || e.pointerType === 'mouse') return;
      touchGestureRef.current = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
        abortedForScroll: false,
      };
      setIsActive(true);
      applyTilt(e.clientX, e.clientY);
    },
    [tiltEnabled, applyTilt]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!tiltEnabled) return;
      if (e.pointerType === 'mouse') {
        applyTilt(e.clientX, e.clientY);
        return;
      }

      const g = touchGestureRef.current;
      if (!g || g.id !== e.pointerId || g.abortedForScroll) return;

      const dx = e.clientX - g.startX;
      const dy = e.clientY - g.startY;
      if (Math.hypot(dx, dy) > 8) g.moved = true;

      // Immediately yield vertical swipes to native browser page scrolling
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * 1.1) {
        g.abortedForScroll = true;
        resetCardTilt();
        return;
      }

      applyTilt(e.clientX, e.clientY);
    },
    [tiltEnabled, applyTilt, resetCardTilt]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!tiltEnabled || e.pointerType === 'mouse') return;
      const g = touchGestureRef.current;
      touchGestureRef.current = null;
      if (!g || g.abortedForScroll) return;

      // If user tapped an inner interactive trigger (e.g. Open Dossier / Expand), let action run cleanly
      const targetEl = e.target instanceof HTMLElement ? e.target.closest('button, a') : null;
      if (targetEl) {
        resetCardTilt();
        return;
      }

      if (!g.moved) {
        // Gentle settle while preserving Z-depth layer lift until another touch or blur
        if (containerRef.current) {
          const restDeg = Math.min(2.4, effectiveMaxTilt * 0.35).toFixed(2);
          containerRef.current.style.transform = `rotateY(${restDeg}deg) rotateX(-${restDeg}deg)`;
        }
        setIsActive((prev) => {
          if (prev) {
            if (containerRef.current) {
              containerRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
            }
            return false;
          }
          return true;
        });
      } else {
        resetCardTilt();
      }
    },
    [tiltEnabled, effectiveMaxTilt, resetCardTilt]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse') return;
      resetCardTilt();
    },
    [resetCardTilt]
  );

  const handlePointerCancel = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'mouse') return;
      resetCardTilt();
    },
    [resetCardTilt]
  );

  return (
    <MouseEnterContext.Provider value={[isActive, setIsActive]}>
      <CardConfigContext.Provider value={{ tiltEnabled, depthFactor }}>
        <div
          className={cn('w-full flex items-stretch justify-center', containerClassName)}
          style={tiltEnabled ? { perspective: '1000px' } : undefined}
        >
          <div
            ref={containerRef}
            onPointerEnter={handlePointerEnter}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerLeave}
            onPointerCancel={handlePointerCancel}
            className={cn(
              'relative w-full flex items-stretch justify-center transition-transform duration-300 ease-out touch-pan-y',
              tiltEnabled && 'will-change-transform',
              className
            )}
            style={
              tiltEnabled
                ? ({
                    transformStyle: 'preserve-3d',
                    '--card-mx': '50%',
                    '--card-my': '50%',
                  } as React.CSSProperties)
                : undefined
            }
          >
            {children}

            {subtleLighting && tiltEnabled && (
              <div
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-30',
                  isActive ? 'opacity-100' : 'opacity-0'
                )}
                style={{
                  background:
                    tone === 'human'
                      ? 'radial-gradient(circle at var(--card-mx, 50%) var(--card-my, 50%), rgba(255, 232, 186, 0.24) 0%, transparent 56%)'
                      : 'radial-gradient(circle at var(--card-mx, 50%) var(--card-my, 50%), rgba(168, 40, 43, 0.18) 0%, transparent 56%)',
                }}
              />
            )}
          </div>
        </div>
      </CardConfigContext.Provider>
    </MouseEnterContext.Provider>
  );
};

export interface ThreeDCardBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const ThreeDCardBody: React.FC<ThreeDCardBodyProps> = ({ children, className }) => {
  const { tiltEnabled } = useContext(CardConfigContext);

  return (
    <div
      className={cn(
        'w-full h-full relative',
        tiltEnabled && '[transform-style:preserve-3d] [&>*]:[transform-style:preserve-3d]',
        className
      )}
    >
      {children}
    </div>
  );
};

export type ThreeDCardItemProps<T extends React.ElementType = 'div'> = {
  as?: T;
  children?: React.ReactNode;
  className?: string;
  translateX?: number;
  translateY?: number;
  translateZ?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
} & Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>;

export function ThreeDCardItem<T extends React.ElementType = 'div'>({
  as,
  children,
  className,
  translateX = 0,
  translateY = 0,
  translateZ = 0,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  style,
  ...rest
}: ThreeDCardItemProps<T>) {
  const Tag = (as || 'div') as React.ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [isActive] = useMouseEnter();
  const { tiltEnabled, depthFactor } = useContext(CardConfigContext);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!tiltEnabled) {
      el.style.transform = '';
      return;
    }

    if (isActive) {
      const tx = translateX * depthFactor;
      const ty = translateY * depthFactor;
      const tz = translateZ * depthFactor;
      const rx = rotateX * depthFactor;
      const ry = rotateY * depthFactor;
      const rz = rotateZ * depthFactor;
      el.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
    } else {
      el.style.transform =
        'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)';
    }
  }, [
    isActive,
    tiltEnabled,
    depthFactor,
    translateX,
    translateY,
    translateZ,
    rotateX,
    rotateY,
    rotateZ,
  ]);

  return (
    <Tag
      ref={ref}
      className={cn(
        tiltEnabled && 'transition-transform duration-300 ease-out',
        className
      )}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export const useMouseEnter = (): MouseEnterTuple => {
  const context = useContext(MouseEnterContext);
  if (context === undefined) {
    throw new Error('useMouseEnter must be used within a ThreeDCardContainer');
  }
  return context;
};

// Clean compatibility aliases matching Aceternity naming
export const CardContainer = ThreeDCardContainer;
export const CardBody = ThreeDCardBody;
export const CardItem = ThreeDCardItem;
