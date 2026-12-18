import React, { useRef, useState } from 'react';
import { useMove } from '@use-gesture/react';
import { Sun, Moon, ArrowRight } from 'lucide-react';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { WorldMode } from '@/shared/world/WorldModeController';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useResponsive } from '@/shared/responsive/useResponsive';
import { cn } from '@/shared/ui/Button';

export interface WorldCardProps {
  world: WorldMode;
  isSelected?: boolean;
  onSelect: (world: WorldMode) => void;
  onHoverChange?: (world: WorldMode | null) => void;
}

/**
 * WorldCard renders an atmospheric, perspective-reactive portal
 * pairing canonical approved HS-002 (Human Sakho) & SK-002 (Skeleton Sakho) cutouts.
 */
export const WorldCard: React.FC<WorldCardProps> = ({
  world,
  isSelected = false,
  onSelect,
  onHoverChange,
}) => {
  const { prefersReducedMotion } = useAccessibility();
  const { isDesktop, isTouchDevice } = useResponsive();
  const [hovered, setHovered] = useState(false);
  const [touchPressed, setTouchPressed] = useState(false);
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const isHuman = world === 'human';

  const bind = useMove(
    ({ xy: [px, py], active }) => {
      const el = cardRef.current;
      if (!el || !isDesktop || isTouchDevice || prefersReducedMotion) return;
      if (!active) return;
      const rect = el.getBoundingClientRect();
      const nx = ((px - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((py - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      el.style.transform = `perspective(1100px) rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4.2).toFixed(2)}deg) translate3d(0, -4px, 0)`;
    },
    { enabled: isDesktop && !isTouchDevice && !prefersReducedMotion }
  );

  const resetTilt = () => {
    setHovered(false);
    setTouchPressed(false);
    onHoverChange?.(null);
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <button
      ref={cardRef}
      {...bind()}
      type="button"
      onClick={() => onSelect(world)}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') {
          setTouchPressed(true);
          onHoverChange?.(world);
        }
      }}
      onPointerUp={(e) => {
        if (e.pointerType !== 'mouse') setTouchPressed(false);
      }}
      onPointerCancel={(e) => {
        if (e.pointerType !== 'mouse') setTouchPressed(false);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') {
          setHovered(true);
          onHoverChange?.(world);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') resetTilt();
      }}
      onFocus={() => {
        setHovered(true);
        onHoverChange?.(world);
      }}
      onBlur={resetTilt}
      data-cursor="ENTER"
      aria-label={
        isHuman
          ? 'Enter Human World: Creation, Life, Art'
          : 'Enter Skeleton World: Systems, Logic, Obsession'
      }
      className={cn(
        'group relative w-full text-left rounded-2xl overflow-hidden transition-[box-shadow,border-color,transform] duration-500 ease-cinematic focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-4 focus-visible:ring-offset-skeleton-void will-change-transform active:scale-[0.985]',
        'min-h-[330px] sm:min-h-[430px] lg:min-h-[490px] flex flex-col justify-between p-5 sm:p-8',
        isHuman
          ? 'bg-human-bone-white text-human-ink border border-human-sand/75 shadow-[0_22px_54px_rgba(0,0,0,0.45)] hover:border-brand-crimson'
          : 'bg-skeleton-void text-skeleton-ash border border-skeleton-blood/90 shadow-[0_22px_58px_rgba(0,0,0,0.78)] hover:border-brand-crimson-bright hover:shadow-[0_0_44px_rgba(122,30,32,0.42)]',
        touchPressed && (isHuman ? 'border-brand-crimson' : 'border-brand-crimson-bright shadow-[0_0_32px_rgba(122,30,32,0.38)]'),
        isSelected && 'ring-2 ring-brand-crimson'
      )}
    >
      {/* Layer 1: Bespoke Portrait Cutout & World Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Colossal Background World Numeral */}
        <span
          className={cn(
            'sakho-chapter-numeral absolute -top-6 -left-3 text-[9rem] sm:text-[11rem] opacity-[0.11] select-none',
            isHuman ? 'text-human-taupe' : 'text-brand-crimson'
          )}
        >
          {isHuman ? '01' : '02'}
        </span>

        {isHuman ? (
          <>
            <div className="absolute inset-0 sakho-parchment-grain" />
            <div
              className={cn(
                'absolute -top-20 -left-16 w-80 h-80 rounded-full transition-opacity duration-700',
                hovered ? 'opacity-85' : 'opacity-45'
              )}
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 224, 166, 0.58) 0%, rgba(232, 219, 199, 0) 70%)',
              }}
            />
            <img
              src={PART1_ASSETS.artwork.hs002HumanHero.src}
              alt=""
              className={cn(
                'absolute -right-2 sm:right-0 bottom-0 h-[76%] sm:h-[94%] w-auto max-w-[44%] sm:max-w-[58%] object-contain object-bottom transition-all duration-700 ease-cinematic',
                hovered && !prefersReducedMotion
                  ? 'scale-[1.04] opacity-100'
                  : 'scale-100 opacity-92'
              )}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(249,244,233,0.98) 0%, rgba(249,244,233,0.95) 56%, rgba(249,244,233,0.28) 76%, transparent 90%)',
              }}
            />
          </>
        ) : (
          <>
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 75% 22%, rgba(122, 30, 32, 0.36) 0%, rgba(26, 15, 15, 0.94) 58%, #0B0B0B 100%)',
              }}
            />
            <img
              src={PART1_ASSETS.artwork.sk002SkeletonHero.src}
              alt=""
              className={cn(
                'absolute -right-2 sm:right-0 bottom-0 h-[78%] sm:h-[96%] w-auto max-w-[45%] sm:max-w-[60%] object-contain object-bottom transition-all duration-700 ease-cinematic',
                hovered && !prefersReducedMotion
                  ? 'scale-[1.04] opacity-100'
                  : 'scale-100 opacity-90'
              )}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(11,11,11,0.98) 0%, rgba(11,11,11,0.94) 56%, rgba(11,11,11,0.32) 76%, transparent 90%)',
              }}
            />
          </>
        )}

        {/* Ornamental Inner Frame */}
        <div
          className={cn(
            'absolute inset-3 rounded-xl border transition-all duration-500 ease-cinematic pointer-events-none',
            isHuman
              ? 'border-human-sand/55 group-hover:border-brand-crimson/55'
              : 'border-skeleton-blood/75 group-hover:border-brand-crimson-bright/65'
          )}
        />
      </div>

      {/* Layer 2: World Top Identification */}
      <div className="relative z-10 w-[56%] sm:w-auto sm:max-w-[14.5rem] space-y-2.5 sm:space-y-3">
        <div className="flex items-center gap-2.5">
          <div
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center border transition-colors duration-300',
              isHuman
                ? 'bg-human-parchment/90 border-human-sand text-brand-crimson'
                : 'bg-skeleton-night border-skeleton-blood text-brand-crimson-bright'
            )}
          >
            {isHuman ? <Sun size={15} /> : <Moon size={15} />}
          </div>
          <span
            className={cn(
              'font-mono text-[10px] uppercase tracking-[0.22em]',
              isHuman ? 'text-human-taupe' : 'text-skeleton-bone/75'
            )}
          >
            {isHuman ? '01 · Light Realm' : '02 · Dark Realm'}
          </span>
        </div>

        <div>
          <h3 className="font-editorial text-2xl sm:text-4xl font-semibold tracking-wide leading-tight">
            {isHuman ? 'Human World' : 'Skeleton World'}
          </h3>
          <p
            className={cn(
              'mt-1 text-xs font-ui tracking-[0.22em] uppercase',
              isHuman ? 'text-brand-crimson' : 'text-brand-crimson-bright'
            )}
          >
            {isHuman ? 'Creation · Life · Art' : 'Systems · Logic · Obsession'}
          </p>
        </div>

        <p
          className={cn(
            'text-sm leading-relaxed pt-1',
            isHuman ? 'text-human-ink/80 font-editorial text-base' : 'text-skeleton-bone/85 font-ui'
          )}
        >
          {isHuman
            ? 'Warm sunlit memories, acoustic guitar strings, bound books, drawings, cardistry, and personal curiosity.'
            : 'Cathedral architecture, AI security firewalls, forensic graph engines, research, and relentless code.'}
        </p>
      </div>

      {/* Layer 3: Subtle Call To Action Row */}
      <div className="relative z-10 flex items-center justify-between pt-6">
        <span
          className={cn(
            'inline-flex items-center gap-2 text-xs font-ui tracking-[0.24em] uppercase font-medium',
            isHuman
              ? 'text-human-ink group-hover:text-brand-crimson'
              : 'text-skeleton-ash group-hover:text-brand-crimson-bright'
          )}
        >
          <span>{isHuman ? 'Enter Light Realm' : 'Enter Dark Realm'}</span>
          <ArrowRight
            size={14}
            className="transition-transform duration-300 ease-cinematic group-hover:translate-x-1.5"
          />
        </span>

        {!isHuman && (
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-brand-blue-flame/80 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
          />
        )}
      </div>
    </button>
  );
};
