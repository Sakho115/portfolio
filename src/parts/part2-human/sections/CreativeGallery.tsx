import React, { useEffect, useState } from 'react';
import { LazyMotion, domAnimation, m, AnimatePresence } from 'motion/react';
import { X, Expand } from 'lucide-react';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { ThreeDCardItem } from '@/shared/ui/ThreeDCard';
import { MemoryCard } from '@/shared/ui/ArchiveCards';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { cn } from '@/shared/ui/Button';
import {
  ArchiveCategory,
  ArchiveExhibitItem,
  creativeArchiveSection,
} from '../data/humanContent';

const ARCHIVE_CATEGORIES: ArchiveCategory[] = [
  'All',
  'Drawing',
  'Paper Craft',
  'Photography',
  'Studio',
];

/**
 * 05 · The Creative Archive (exported as CreativeGallery for compatibility)
 * Curated asymmetric exhibition of tactile drawings, papercraft, and studio studies
 * mounted inside ThreeDCard (MemoryCard) with lightbox detail view.
 */
export const CreativeGallery: React.FC = () => {
  const { prefersReducedMotion } = useAccessibility();
  const [selectedCategory, setSelectedCategory] = useState<ArchiveCategory>('All');
  const [activeItem, setActiveItem] = useState<ArchiveExhibitItem | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? creativeArchiveSection.items
      : creativeArchiveSection.items.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <EditorialSection
        id="human-archive"
        ariaLabel="05 The Creative Archive"
        className="py-24 sm:py-32 border-t border-human-sand/55 overflow-hidden"
      >
        <EnvironmentalBackdrop mood="human-gallery" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
            <div className="max-w-2xl space-y-3">
              <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-brand-crimson">
                {creativeArchiveSection.kicker}
              </p>
              <SplitHeadline
                as="h2"
                mode="words"
                className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.015em] text-human-ink"
              >
                {creativeArchiveSection.title}
              </SplitHeadline>
              <p className="font-editorial italic text-xl text-human-taupe">
                &ldquo;{creativeArchiveSection.subtitle}&rdquo;
              </p>
            </div>

            <div role="tablist" aria-label="Filter creative archive" className="flex flex-wrap gap-2">
              {ARCHIVE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'relative px-3.5 py-1.5 rounded-full text-[10px] font-ui tracking-[0.2em] uppercase border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
                      active
                        ? 'text-human-bone-white border-brand-crimson'
                        : 'bg-human-parchment/50 text-human-taupe border-human-sand hover:border-brand-crimson/50 hover:text-human-ink'
                    )}
                  >
                    {active && (
                      <m.span
                        layoutId="humanArchivePill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-brand-crimson -z-0"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-10 items-start">
            {visibleItems.map((item, idx) => {
              const verticalOffset = idx % 2 === 1 && selectedCategory === 'All' ? 'md:mt-10' : '';

              return (
                <figure
                  key={item.id}
                  className={cn('group flex flex-col space-y-5', item.spanClass, verticalOffset)}
                >
                  <MemoryCard
                    maxTiltDeg={6}
                    cursorLabel="INSPECT"
                    bodyClassName="p-3 sm:p-4"
                  >
                    {/* Z=32 Framed Archival Plate */}
                    <ThreeDCardItem
                      translateZ={32}
                      className="relative w-full overflow-hidden rounded-[2px] bg-[#181210]"
                    >
                      <img
                        src={item.imageSrc}
                        alt={item.title}
                        loading="lazy"
                        className={cn(
                          'w-full object-cover transition-transform duration-1000 ease-cinematic group-hover:scale-[1.03]',
                          item.aspectClass
                        )}
                      />
                    </ThreeDCardItem>

                    {/* Z=90 Inspect Lightbox Trigger */}
                    <ThreeDCardItem
                      translateZ={90}
                      className="absolute top-6 right-6 z-20"
                    >
                      <button
                        type="button"
                        data-cursor="VIEW"
                        onClick={() => setActiveItem(item)}
                        aria-label={`Inspect ${item.title}`}
                        className="p-2.5 rounded-full bg-human-bone-white/95 border border-human-sand text-human-ink hover:text-brand-crimson hover:border-brand-crimson shadow-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                      >
                        <Expand size={14} />
                      </button>
                    </ThreeDCardItem>
                  </MemoryCard>

                  {/* Editorial Archive Caption */}
                  <figcaption className="pl-3.5 border-l border-brand-crimson/35 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-human-taupe">
                      <span className="text-brand-crimson">
                        {item.catalogCode} &middot; {item.category}
                      </span>
                      <span>{item.medium}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-human-ink">
                      {item.title}
                    </h3>
                    <p className="font-editorial text-base text-human-taupe leading-relaxed">
                      {item.description}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        {/* Lightbox Inspection Modal */}
        <AnimatePresence>
          {activeItem && (
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label={activeItem.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
              onClick={() => setActiveItem(null)}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <m.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: prefersReducedMotion ? 0.15 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl w-full rounded-sm bg-human-bone-white text-human-ink border border-human-sand p-5 sm:p-8 shadow-2xl space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-brand-crimson">
                      {activeItem.catalogCode} &middot; {activeItem.category}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold mt-1">
                      {activeItem.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    aria-label="Close gallery preview"
                    className="p-2 rounded-full border border-human-sand hover:border-brand-crimson hover:text-brand-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="max-h-[62vh] overflow-hidden bg-human-parchment flex items-center justify-center p-2">
                  <img
                    src={activeItem.imageSrc}
                    alt={activeItem.title}
                    className="max-h-[58vh] w-auto object-contain"
                  />
                </div>

                <p className="font-editorial text-lg text-human-ink/85">{activeItem.description}</p>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </EditorialSection>
    </LazyMotion>
  );
};
