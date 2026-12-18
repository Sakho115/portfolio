import React, { useState } from 'react';
import { LazyMotion, domAnimation, m, AnimatePresence } from 'motion/react';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { ThreeDCardItem } from '@/shared/ui/ThreeDCard';
import { MemoryCard } from '@/shared/ui/ArchiveCards';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { cn } from '@/shared/ui/Button';
import {
  JOURNAL_CATEGORIES,
  JournalCategory,
  journalEntries,
  JournalEntryData,
  journalSectionCopy,
} from '../data/humanContent';

const JournalManuscriptRow: React.FC<{
  entry: JournalEntryData;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  reducedMotion: boolean;
}> = ({ entry, index, isExpanded, onToggle, reducedMotion }) => (
  <article className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-9 border-b border-human-sand/75 last:border-b-0 items-start">
    <div className="md:col-span-4 flex items-start gap-4">
      <span className="sakho-chapter-numeral text-5xl text-human-sand leading-none select-none">
        0{index + 1}
      </span>
      <div className="space-y-1 pt-1">
        <span className="block font-mono text-[10px] tracking-[0.22em] uppercase text-brand-crimson">
          {entry.category}
        </span>
        <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-human-taupe">
          {entry.date}
        </span>
      </div>
    </div>

    <div className="md:col-span-8 md:pl-8 md:border-l border-brand-crimson/25 space-y-4">
      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-human-ink leading-snug">
        {entry.title}
      </h3>

      <p className="font-editorial text-lg text-human-ink/85 leading-[1.78]">
        {isExpanded ? entry.content : entry.excerpt}
      </p>

      <AnimatePresence initial={false}>
        {isExpanded && entry.image && (
          <m.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.28 }}
            className="pt-2 overflow-hidden max-w-md"
          >
            <MemoryCard maxTiltDeg={5} cursorLabel="NOTE" bodyClassName="p-2.5">
              <ThreeDCardItem translateZ={26} className="overflow-hidden rounded-[2px]">
                <img
                  src={entry.image.src}
                  alt={entry.image.alt}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
              </ThreeDCardItem>
            </MemoryCard>
          </m.div>
        )}
      </AnimatePresence>

      {entry.tags && entry.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-human-taupe"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="pt-1">
        <button
          type="button"
          data-cursor="OPEN"
          onClick={onToggle}
          aria-expanded={isExpanded}
          className="font-ui text-[10px] tracking-[0.22em] uppercase text-human-taupe hover:text-brand-crimson transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded px-1 py-0.5"
        >
          {isExpanded ? 'Fold Note ↑' : 'Read Full Note ↓'}
        </button>
      </div>
    </div>
  </article>
);

/**
 * 06 · The Journal
 * Structured personal writing system supporting real categorized notes.
 * Displays an unhurried empty-folio editorial state instead of synthetic entries.
 */
export const Journal: React.FC = () => {
  const { prefersReducedMotion } = useAccessibility();
  const [activeCategory, setActiveCategory] = useState<'All' | JournalCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(journalEntries[0]?.id ?? null);

  const visibleEntries =
    activeCategory === 'All'
      ? journalEntries
      : journalEntries.filter((entry) => entry.category === activeCategory);

  return (
    <LazyMotion features={domAnimation}>
      <EditorialSection
        id="human-journal"
        ariaLabel="06 The Journal"
        className="py-24 sm:py-32 border-t border-human-sand/55 bg-human-parchment/30 overflow-hidden"
      >
        <EnvironmentalBackdrop mood="human-library" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-brand-crimson">
              {journalSectionCopy.kicker}
            </p>
            <SplitHeadline
              as="h2"
              mode="words"
              className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.015em] text-human-ink"
            >
              {journalSectionCopy.title}
            </SplitHeadline>
            <p className="font-editorial italic text-xl sm:text-2xl text-human-taupe">
              &ldquo;{journalSectionCopy.subtitle}&rdquo;
            </p>
            <p className="font-editorial text-base sm:text-lg text-human-ink/80 leading-relaxed max-w-2xl pt-1">
              {journalSectionCopy.editorialIntro}
            </p>
          </div>

          {/* Category Filter Rail */}
          <div role="tablist" aria-label="Filter journal categories" className="flex flex-wrap gap-2">
            {JOURNAL_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'px-3.5 py-1.5 rounded-full text-[10px] font-ui tracking-[0.18em] uppercase border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
                    selected
                      ? 'bg-brand-crimson border-brand-crimson text-human-bone-white'
                      : 'border-human-sand bg-human-bone-white/70 text-human-taupe hover:border-brand-crimson/60 hover:text-human-ink'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Published Entries OR Calm Blank-Folio Notice */}
          <div className="border-t border-human-sand/75">
            {visibleEntries.length > 0 ? (
              visibleEntries.map((entry, idx) => (
                <JournalManuscriptRow
                  key={entry.id}
                  entry={entry}
                  index={idx}
                  reducedMotion={prefersReducedMotion}
                  isExpanded={expandedId === entry.id}
                  onToggle={() => setExpandedId((prev) => (prev === entry.id ? null : entry.id))}
                />
              ))
            ) : (
              <div className="py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b border-human-sand/65">
                <div className="md:col-span-4 font-mono text-[10px] tracking-[0.22em] uppercase text-brand-crimson">
                  {activeCategory === 'All' ? 'Folio Index · Open' : `${activeCategory} · Open`}
                </div>
                <div className="md:col-span-8 md:pl-8 md:border-l border-brand-crimson/25 space-y-2">
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-human-ink">
                    {journalSectionCopy.emptyHeading}
                  </h3>
                  <p className="font-editorial text-lg text-human-taupe leading-relaxed max-w-xl">
                    {journalSectionCopy.emptyDescription}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </EditorialSection>
    </LazyMotion>
  );
};
