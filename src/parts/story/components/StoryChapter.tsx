import React from 'react';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { cn } from '@/shared/ui/Button';
import type { StoryChapterData } from '../data/storyContent';
import { StoryPullQuote } from './StoryPullQuote';
import { StoryImage } from './StoryImage';
import { StoryTimeline } from './StoryTimeline';

export interface StoryChapterProps {
  chapter: StoryChapterData;
  isLastHumanBeforeTransition?: boolean;
}

const DISCORD_NAMES = [
  'Hazel',
  'Elliana',
  'Shharanya',
  'Raspberry',
  'Roman',
  'Hades',
  'Sai',
  'Kalos',
  'Kiwi',
];

const ChapterEditorialVisual: React.FC<{ chapter: StoryChapterData }> = ({ chapter }) => {
  const isDark = chapter.tone !== 'human';

  switch (chapter.visualKind) {
    case 'discord-archive':
      return (
        <div className="my-8 border-y border-human-sand/80 py-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.2em]">
            <span className="text-brand-crimson">Archive Log · Discord Community</span>
            <span className="text-human-taupe">~12,000 Members · Automation Origin</span>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {DISCORD_NAMES.map((friend) => (
              <span
                key={friend}
                className="px-3 py-1 border border-human-sand/85 bg-human-bone-white font-editorial italic text-base text-human-ink"
              >
                {friend}
              </span>
            ))}
            <span className="px-3 py-1 font-editorial italic text-base text-human-taupe">
              &amp; so many others…
            </span>
          </div>
        </div>
      );

    case 'tutorial-terminal':
      return (
        <div className="my-8 border-l-2 border-brand-crimson bg-[#F3E9D8]/75 p-5 sm:p-6 font-mono text-xs text-human-ink space-y-2">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-human-taupe border-b border-human-sand/70 pb-2">
            <span>Notebook · Sakho Assistant (First Attempt)</span>
            <span>Paused Tutorials &rarr; Screenshots</span>
          </div>
          <p className="text-[11px] sm:text-xs text-human-ink/85 leading-relaxed pt-1">
            &gt; watch tutorial frame by frame
            <br />
            &gt; pause · transcribe · test command · debug error
            <br />
            <span className="text-brand-crimson">
              # 2020 Boards (Highest Mark in School) &rarr; Biology &amp; Mathematics
            </span>
          </p>
        </div>
      );

    case 'mobile-sparrow':
      return (
        <div className="my-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center border-y border-human-sand/80 py-6">
          <div className="sm:col-span-5 flex justify-center">
            {/* Minimal engraved mobile device frame honoring the 700 MB / 48-hour build */}
            <div className="w-44 aspect-[9/16] rounded-[1.5rem] border-2 border-human-ink/80 bg-[#171412] text-human-bone-white p-4 flex flex-col justify-between shadow-human-card">
              <div className="flex items-center justify-between text-[8px] font-mono tracking-widest text-human-sand/75">
                <span>DATA: ~700 MB/DAY</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-crimson-bright" />
              </div>
              <div className="space-y-2 text-center my-auto">
                <p className="font-logo text-2xl tracking-wide text-human-bone-white">SPARROW</p>
                <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-brand-crimson-bright">
                  Mobile-Built Concept
                </p>
                <div className="h-px w-10 mx-auto bg-human-sand/40" />
                <p className="font-mono text-[8px] text-human-sand/80 leading-relaxed">
                  Built &amp; deployed solely on a phone screen
                </p>
              </div>
              <p className="text-center font-mono text-[8px] uppercase tracking-[0.2em] text-human-taupe">
                ~48 Hours
              </p>
            </div>
          </div>

          <div className="sm:col-span-7 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson">
              Artifact · First Deployment
            </p>
            <p className="font-editorial text-3xl sm:text-4xl font-semibold text-human-ink leading-tight">
              One Phone.
              <br />
              700 MB Daily Data.
              <br />
              Project Sparrow.
            </p>
            <p className="font-ui text-xs sm:text-sm text-human-taupe leading-relaxed pt-1">
              No desktop workstation, no studio hardware — just the bird symbolism borrowed from the early internet era and published live.
            </p>
          </div>
        </div>
      );

    case 'college-archive':
      return (
        <div className="my-8 border-y border-human-sand/80 py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-6 space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson">
              PACET Mentors &amp; Gratitude
            </p>
            <ul className="space-y-1.5 font-editorial text-lg text-human-ink">
              <li>
                <strong className="font-semibold">Yamini Priya Ma&apos;am</strong> — first coding teacher in Year I
              </li>
              <li>
                <strong className="font-semibold">Jenani (Senior)</strong> — Python &amp; hackathon encouragement
              </li>
              <li>
                <strong className="font-semibold">Malathi Ma&apos;am &amp; HOD Yuvaraj Sir</strong> — early trust &amp; support
              </li>
            </ul>
          </div>
          <div className="md:col-span-6 md:border-l border-human-sand/70 md:pl-6 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-human-taupe">
              Year I AI Assistant · Experimental Study
            </p>
            <p className="font-logo text-4xl sm:text-5xl text-brand-crimson leading-none">~82%</p>
            <p className="font-ui text-xs text-human-taupe leading-relaxed">
              Observed on an online evaluation scale used internally during experiments to test bottom-up conversational personalisation (not an independent clinical benchmark).
            </p>
          </div>
        </div>
      );

    case 'hackathon-clock':
      return (
        <div className="my-8 relative overflow-hidden border-y border-human-sand/80 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-crimson">
              Reset Interlude · Second Round
            </p>
            <p className="font-editorial text-2xl sm:text-3xl font-semibold text-human-ink mt-1">
              Decentralised Social Platform Sprint
            </p>
          </div>
          <span
            aria-hidden="true"
            className="font-logo text-6xl sm:text-7xl leading-none text-brand-crimson/80 select-none"
          >
            24H
          </span>
        </div>
      );

    case 'luvion-monograph':
      return (
        <div className="my-8 border border-human-sand/90 bg-human-bone-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-lg">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-crimson">
              Founded Year II · Collaborative Collective
            </p>
            <h4 className="font-logo text-4xl sm:text-5xl tracking-wide text-human-ink">
              LUVION
            </h4>
            <p className="font-editorial italic text-lg text-human-taupe leading-relaxed">
              A shared space created for people who carry the instinct to experiment, learn together, and ship tangible software.
            </p>
          </div>
          <div className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-human-taupe border-l border-brand-crimson/45 pl-4 space-y-1">
            <span className="block text-brand-crimson">Identity</span>
            <span className="block">People &gt; Titles</span>
            <span className="block">Real Projects</span>
          </div>
        </div>
      );

    case 'hyderabad-dispatch':
      return (
        <div className="my-8 border-y border-human-sand/85 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson">
              03:00 AM Dispatch · Google&apos;s Agentathon
            </p>
            <p className="font-editorial text-2xl sm:text-3xl font-semibold text-human-ink">
              PACET &rarr; Hyderabad
            </p>
            <p className="font-ui text-xs text-human-taupe">
              Included participation in an event associated with a Guinness World Record.
            </p>
          </div>
          <span className="font-mono text-2xl sm:text-3xl tracking-widest text-brand-crimson/85 shrink-0">
            03:00
          </span>
        </div>
      );

    case 'sakho-emergence':
      return (
        <div className="my-8 border-y border-brand-crimson/45 py-6 flex flex-col sm:flex-row items-center gap-6">
          <img
            src={PART1_ASSETS.artwork.botanicalRoses.src}
            alt="Crimson rose and thorn visual emblem"
            loading="lazy"
            className="w-24 h-24 object-contain shrink-0 opacity-90"
          />
          <div className="space-y-1.5 text-center sm:text-left">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson-bright">
              Visual Form · Evolution
            </p>
            <p className="font-editorial italic text-xl sm:text-2xl text-skeleton-ash">
              &ldquo;Ashok &rarr; SAKHO115 &rarr; Skeleton Sakho.&rdquo;
            </p>
            <p className="font-ui text-xs text-skeleton-bone/75">
              Roses, blood, bone-white, and obsidian — giving an ambitious mindset a lasting visual architecture.
            </p>
          </div>
        </div>
      );

    case 'duality-split':
      return (
        <div className="my-10 grid grid-cols-1 md:grid-cols-2 border border-skeleton-blood/85 overflow-hidden">
          <div className="bg-human-bone-white text-human-ink p-6 sm:p-8 space-y-3 border-b md:border-b-0 md:border-r border-human-sand">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-crimson">
              Side I · Peaceful Life
            </p>
            <h4 className="font-logo text-4xl">ASHOK</h4>
            <p className="font-editorial text-base sm:text-lg text-human-ink/85 leading-relaxed">
              Studies, family, ordinary mornings, gratitude to parents, my sister, and especially my mother.
            </p>
            <span className="block font-signature text-2xl text-brand-crimson pt-1">
              Ashok can live.
            </span>
          </div>

          <div className="bg-[#120B0C] text-skeleton-ash p-6 sm:p-8 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-crimson-bright">
              Side II · Creative Architecture
            </p>
            <h4 className="font-logo text-4xl text-white">SAKHO115</h4>
            <p className="font-editorial text-base sm:text-lg text-skeleton-bone/85 leading-relaxed">
              Builds, experiments, takes risks, and refuses to leave curious dreams sitting untouched in notebooks.
            </p>
            <span className="block font-signature text-2xl text-brand-crimson-bright pt-1">
              Sakho can build.
            </span>
          </div>
        </div>
      );

    default:
      if (isDark) return null;
      return null;
  }
};

/**
 * Editorial publication chapter renderer creating distinct visual cadence across I–XII
 * and shifting gradually from warm bone-parchment (I–IX) into obsidian evening (X–XII).
 */
export const StoryChapter: React.FC<StoryChapterProps> = ({ chapter }) => {
  const isDusk = chapter.tone === 'dusk';
  const isObsidian = chapter.tone === 'obsidian';
  const isDark = isDusk || isObsidian;

  return (
    <EditorialSection
      id={chapter.id}
      ariaLabel={`Chapter ${chapter.roman}: ${chapter.title}`}
      className={cn(
        'py-20 sm:py-28 border-t transition-colors duration-700',
        isObsidian
          ? 'border-skeleton-blood/70 bg-[#0B090A] text-skeleton-ash'
          : isDusk
          ? 'border-brand-crimson/40 bg-gradient-to-b from-[#E8DBC7]/55 via-[#241516] to-[#110C0D] text-skeleton-ash'
          : 'border-human-sand/60 bg-transparent text-human-ink'
      )}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Margin Chapter Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-3">
            <span
              aria-hidden="true"
              className={cn(
                'sakho-chapter-numeral block text-7xl sm:text-8xl leading-none select-none',
                isDark ? 'text-brand-crimson/70' : 'text-human-sand/85'
              )}
            >
              {chapter.roman}
            </span>

            <p
              className={cn(
                'font-mono text-[10px] tracking-[0.22em] uppercase',
                isDark ? 'text-brand-crimson-bright' : 'text-brand-crimson'
              )}
            >
              Chapter {chapter.roman} &middot; {chapter.numberLabel}
            </p>

            <SplitHeadline
              as="h2"
              mode="words"
              className={cn(
                'font-editorial text-3xl sm:text-4xl font-semibold leading-[1.08]',
                isDark ? 'text-white' : 'text-human-ink'
              )}
            >
              {chapter.title}
            </SplitHeadline>

            <p
              className={cn(
                'font-mono text-[10px] tracking-[0.18em] uppercase pt-1 border-t',
                isDark
                  ? 'border-skeleton-blood/70 text-skeleton-bone/65'
                  : 'border-human-sand/75 text-human-taupe'
              )}
            >
              {chapter.eraTag}
            </p>
          </div>

          {/* Right Manuscript & Visual Storytelling Column */}
          <div className="lg:col-span-8 space-y-5">
            <p
              className={cn(
                'font-editorial text-xl sm:text-2xl leading-[1.68] font-medium',
                isDark ? 'text-skeleton-ash' : 'text-human-ink'
              )}
            >
              {chapter.visualKind === 'opening-margin' ? (
                <>
                  <span className="float-left font-logo text-6xl leading-[0.78] pr-3 pt-1 text-brand-crimson">
                    {chapter.lead.charAt(0)}
                  </span>
                  {chapter.lead.slice(1)}
                </>
              ) : (
                chapter.lead
              )}
            </p>

            {chapter.visualKind === 'reality-oversize' && chapter.pullQuote && (
              <StoryPullQuote
                text={chapter.pullQuote.text}
                annotation={chapter.pullQuote.annotation}
                oversized
                tone={chapter.tone}
              />
            )}

            <div className="space-y-4">
              {chapter.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={cn(
                    'font-editorial text-[1.14rem] sm:text-[1.22rem] leading-[1.82]',
                    isDark ? 'text-skeleton-bone/90' : 'text-human-ink/88',
                    (para === 'Discord.' ||
                      para === 'SAKHO115.' ||
                      para === 'Skeleton Sakho.' ||
                      para === "And he's still building.") &&
                      (isDark
                        ? 'text-2xl sm:text-3xl font-semibold text-white pt-1'
                        : 'text-2xl sm:text-3xl font-semibold text-brand-crimson pt-1')
                  )}
                >
                  {para}
                </p>
              ))}
            </div>

            <ChapterEditorialVisual chapter={chapter} />

            {chapter.visualKind !== 'reality-oversize' && chapter.pullQuote && (
              <StoryPullQuote
                text={chapter.pullQuote.text}
                annotation={chapter.pullQuote.annotation}
                tone={chapter.tone}
              />
            )}

            {chapter.image && (
              <StoryImage
                src={chapter.image.src}
                alt={chapter.image.alt}
                caption={chapter.image.caption}
                catalogCode={chapter.image.catalogCode}
                aspect={chapter.image.aspect}
                tone={chapter.tone}
              />
            )}

            {chapter.timelineNote && (
              <StoryTimeline milestone={chapter.timelineNote} tone={chapter.tone} />
            )}
          </div>
        </div>
      </div>
    </EditorialSection>
  );
};
