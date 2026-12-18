import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion/react';
import { Expand, X } from 'lucide-react';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useResponsive } from '@/shared/responsive/useResponsive';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { ThreeDCardItem } from '@/shared/ui/ThreeDCard';
import { MemoryCard } from '@/shared/ui/ArchiveCards';
import { personalStudioSection } from '../data/humanContent';
import { AcousticStringsPlate, CardistryPlate } from '../components/PersonalPlates';

gsap.registerPlugin(ScrollTrigger);

interface LightboxMedia {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

/**
 * 02 · The Personal Studio (exported as MyWorld for module compatibility)
 * Five non-uniform art-directed studio chapters built around authentic photography,
 * preserving natural aspect ratios inside tactile ThreeDCard mounts.
 */
export const MyWorld: React.FC = () => {
  const { prefersReducedMotion } = useAccessibility();
  const { isDesktop } = useResponsive();
  const containerRef = useRef<HTMLElement | null>(null);
  const ribbonRef = useRef<HTMLDivElement | null>(null);
  const [inspectMedia, setInspectMedia] = useState<LightboxMedia | null>(null);

  const { music, books, art, cards, craft } = personalStudioSection;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectMedia(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.utils.toArray<HTMLElement>('.studio-chapter-band').forEach((band) => {
        gsap.fromTo(
          band,
          { opacity: 0, y: isDesktop ? 24 : 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: band,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      if (ribbonRef.current && isDesktop) {
        gsap.fromTo(
          ribbonRef.current,
          { yPercent: -15 },
          {
            yPercent: 40,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, isDesktop] }
  );

  return (
    <LazyMotion features={domAnimation}>
      <section
        ref={containerRef}
        id="human-studio"
        aria-label="02 The Personal Studio"
        className="relative py-24 sm:py-32 border-t border-human-sand/55 bg-human-parchment/30 overflow-hidden"
      >
        {/* Background Atmospheric Ribbon */}
        <div
          ref={ribbonRef}
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-12 top-24 z-0 opacity-[0.06]"
        >
          <span className="sakho-vertical-label sakho-chapter-numeral text-[10rem] lg:text-[14rem] text-human-ink whitespace-nowrap">
            STUDIO &middot; ARTIFACTS
          </span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 space-y-24 sm:space-y-32">
          {/* Section Header */}
          <div className="max-w-3xl space-y-4">
            <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-brand-crimson">
              {personalStudioSection.kicker}
            </p>
            <SplitHeadline
              as="h2"
              mode="words"
              className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.015em] text-human-ink"
            >
              {personalStudioSection.title}
            </SplitHeadline>
            <p className="font-editorial italic text-xl sm:text-2xl text-human-taupe max-w-2xl">
              &ldquo;{personalStudioSection.subtitle}&rdquo;
            </p>
          </div>

          {/* 5.1 MUSIC & STRINGS (guitar.webp inside ThreeDCard + Playable Strings) */}
          <article className="studio-chapter-band relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <AcousticStringsPlate
                imageSrc={music.imageSrc}
                imageAlt={music.imageAlt}
                aspectClass={music.aspectClass}
              />
            </div>

            <div className="lg:col-span-6 space-y-5 lg:pl-6">
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-brand-crimson block">
                {music.roman} &middot; {music.tagline}
              </span>
              <h3 className="font-editorial text-4xl sm:text-5xl font-semibold text-human-ink leading-[1.06]">
                {music.title}
              </h3>
              <p className="font-editorial text-lg sm:text-[1.25rem] text-human-ink/85 leading-[1.78] max-w-lg">
                {music.description}
              </p>
              {/* Subtle sound-wave motif */}
              <div aria-hidden="true" className="pt-3 flex items-end gap-1.5 h-8 opacity-65">
                {[10, 18, 26, 14, 28, 22, 12, 24, 16, 10, 20, 14].map((heightPx, idx) => (
                  <span
                    key={idx}
                    className="w-[2px] rounded-full bg-brand-crimson/70"
                    style={{ height: `${heightPx}px` }}
                  />
                ))}
                <span className="ml-3 font-mono text-[9px] tracking-[0.22em] uppercase text-human-taupe self-center">
                  6-String Acoustic · Pluck Overlay Active
                </span>
              </div>
            </div>
          </article>

          {/* 5.2 BETWEEN THE PAGES (books.webp inside ThreeDCard + Open Literary Margin) */}
          <article className="studio-chapter-band relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-human-sand/60 pt-16 sm:pt-20">
            <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] uppercase text-brand-crimson">
                <span className="inline-block w-2 h-5 bg-brand-crimson" aria-hidden="true" />
                <span>{books.roman} &middot; {books.tagline}</span>
              </div>

              <h3 className="font-editorial text-4xl sm:text-5xl font-semibold text-human-ink leading-[1.06]">
                {books.title}
              </h3>

              <p className="font-editorial text-lg sm:text-[1.25rem] text-human-ink/85 leading-[1.78] max-w-lg">
                {books.description}
              </p>

              {/* Editorial reserved reading margin without inventing books */}
              <div className="pt-4 border-t border-human-sand/70 max-w-md space-y-2">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-human-taupe">
                  Reading Margin Note
                </p>
                <p className="font-editorial italic text-base text-human-taupe leading-relaxed">
                  {books.note}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <MemoryCard maxTiltDeg={6} cursorLabel="READ" bodyClassName="p-3 sm:p-4">
                <ThreeDCardItem
                  translateZ={32}
                  className="overflow-hidden rounded-[2px] bg-human-bone-white"
                >
                  <img
                    src={books.imageSrc}
                    alt={books.imageAlt}
                    loading="lazy"
                    className={`w-full ${books.aspectClass} object-cover`}
                  />
                </ThreeDCardItem>
                <ThreeDCardItem
                  translateZ={60}
                  className="pt-3 flex items-center justify-between font-mono text-[9.5px] tracking-[0.2em] uppercase text-human-taupe"
                >
                  <span>Quiet Shelf · Print Editions</span>
                  <span className="text-brand-crimson">Folio II</span>
                </ThreeDCardItem>
              </MemoryCard>
            </div>
          </article>

          {/* 5.3 LINES, SHAPES & IMPERFECTIONS (Both art-collage.webp & art-study.webp in ThreeDCard) */}
          <article className="studio-chapter-band relative border-t border-human-sand/60 pt-16 sm:pt-20 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-brand-crimson block">
                  {art.roman} &middot; {art.tagline}
                </span>
                <h3 className="font-editorial text-4xl sm:text-5xl font-semibold text-human-ink leading-[1.06]">
                  {art.title}
                </h3>
              </div>
              <p className="font-editorial text-lg text-human-ink/85 leading-relaxed max-w-md">
                {art.description}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Primary Collage Plate (4:3 Landscape) */}
              <div className="lg:col-span-7">
                <MemoryCard maxTiltDeg={5.5} cursorLabel="INSPECT" bodyClassName="p-3 sm:p-4">
                  <ThreeDCardItem
                    translateZ={30}
                    className="relative overflow-hidden rounded-[2px] bg-[#19090B]"
                  >
                    <img
                      src={art.imageSrc}
                      alt={art.imageAlt}
                      loading="lazy"
                      className={`w-full ${art.aspectClass} object-cover`}
                    />
                  </ThreeDCardItem>

                  <ThreeDCardItem
                    translateZ={78}
                    className="absolute top-6 right-6 z-20"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setInspectMedia({
                          title: 'Spiral Notebook Sketch Collage',
                          subtitle: 'Seven Graphite Studies · @Sakho115',
                          imageSrc: art.imageSrc,
                          imageAlt: art.imageAlt,
                        })
                      }
                      aria-label="Inspect full sketchbook collage"
                      className="p-2.5 rounded-full bg-human-bone-white/95 border border-human-sand text-human-ink hover:text-brand-crimson hover:border-brand-crimson shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                    >
                      <Expand size={14} />
                    </button>
                  </ThreeDCardItem>

                  <ThreeDCardItem
                    translateZ={54}
                    className="pt-3 flex items-center justify-between font-mono text-[9.5px] tracking-[0.18em] uppercase text-human-taupe"
                  >
                    <span>Plate III.A · Seven Notebook Studies</span>
                    <span className="font-signature text-lg normal-case text-brand-crimson">
                      @Sakho115
                    </span>
                  </ThreeDCardItem>
                </MemoryCard>
              </div>

              {/* Secondary Pencil Study Plate (9:16 Vertical) */}
              {art.secondaryImageSrc && (
                <div className="lg:col-span-5 lg:mt-10 max-w-sm lg:max-w-none mx-auto w-full">
                  <MemoryCard maxTiltDeg={6} cursorLabel="INSPECT" bodyClassName="p-3 sm:p-4">
                    <ThreeDCardItem
                      translateZ={34}
                      className="relative overflow-hidden rounded-[2px] bg-[#ECE4D4]"
                    >
                      <img
                        src={art.secondaryImageSrc}
                        alt={art.secondaryImageAlt || art.title}
                        loading="lazy"
                        className="w-full aspect-[9/16] max-h-[540px] object-cover"
                      />
                    </ThreeDCardItem>

                    <ThreeDCardItem
                      translateZ={80}
                      className="absolute top-6 right-6 z-20"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setInspectMedia({
                            title: 'Skeletal Hand & Butterfly Pencil Study',
                            subtitle: 'Direct Pencil Drawing · @Sakho115',
                            imageSrc: art.secondaryImageSrc!,
                            imageAlt: art.secondaryImageAlt || art.title,
                          })
                        }
                        aria-label="Inspect skeletal hand pencil drawing"
                        className="p-2.5 rounded-full bg-human-bone-white/95 border border-human-sand text-human-ink hover:text-brand-crimson hover:border-brand-crimson shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                      >
                        <Expand size={14} />
                      </button>
                    </ThreeDCardItem>

                    <ThreeDCardItem
                      translateZ={56}
                      className="pt-3 flex items-center justify-between font-mono text-[9.5px] tracking-[0.18em] uppercase text-human-taupe"
                    >
                      <span>Plate III.B · Graphite Line Study</span>
                      <span className="text-brand-crimson">Paper</span>
                    </ThreeDCardItem>
                  </MemoryCard>
                </div>
              )}
            </div>
          </article>

          {/* 5.4 THE ART OF THE SHUFFLE (cards.webp in ThreeDCard + restrained tactile deck) */}
          <article className="studio-chapter-band relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-human-sand/60 pt-16 sm:pt-20">
            <div className="lg:col-span-5 max-w-sm mx-auto lg:mx-0 w-full">
              <MemoryCard maxTiltDeg={6} cursorLabel="SHUFFLE" bodyClassName="p-3 sm:p-4">
                <ThreeDCardItem
                  translateZ={34}
                  className="overflow-hidden rounded-[2px] bg-[#1C1612]"
                >
                  <img
                    src={cards.imageSrc}
                    alt={cards.imageAlt}
                    loading="lazy"
                    className={`w-full ${cards.aspectClass} max-h-[540px] object-cover`}
                  />
                </ThreeDCardItem>
                <ThreeDCardItem
                  translateZ={58}
                  className="pt-3 flex items-center justify-between font-mono text-[9.5px] tracking-[0.18em] uppercase text-human-taupe"
                >
                  <span>Plate IV · Ace &amp; Fanning Study</span>
                  <span className="text-brand-crimson">♠ Cardistry</span>
                </ThreeDCardItem>
              </MemoryCard>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4">
                <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-brand-crimson block">
                  {cards.roman} &middot; {cards.tagline}
                </span>
                <h3 className="font-editorial text-4xl sm:text-5xl font-semibold text-human-ink leading-[1.06]">
                  {cards.title}
                </h3>
                <p className="font-editorial text-lg sm:text-[1.22rem] text-human-ink/85 leading-[1.78] max-w-xl">
                  {cards.description}
                </p>
              </div>

              <CardistryPlate />
            </div>
          </article>

          {/* 5.5 BUILT BY HAND (papercraft-mask.webp inside ThreeDCard + blueprint notes) */}
          <article className="studio-chapter-band relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-human-sand/60 pt-16 sm:pt-20">
            <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-brand-crimson block">
                {craft.roman} &middot; {craft.tagline}
              </span>
              <h3 className="font-editorial text-4xl sm:text-5xl font-semibold text-human-ink leading-[1.06]">
                {craft.title}
              </h3>
              <p className="font-editorial text-lg sm:text-[1.25rem] text-human-ink/85 leading-[1.78] max-w-lg">
                {craft.description}
              </p>

              {/* Subtle Blueprint Marginalia */}
              <div className="pt-4 border-t border-dashed border-human-sand grid grid-cols-3 gap-4 max-w-md text-[10px] font-mono uppercase tracking-[0.18em] text-human-taupe">
                <div>
                  <span className="block text-brand-crimson">Facet</span>
                  <span className="mt-0.5 block">Score &amp; Fold</span>
                </div>
                <div>
                  <span className="block text-brand-crimson">Plane</span>
                  <span className="mt-0.5 block">Joined Tabs</span>
                </div>
                <div>
                  <span className="block text-brand-crimson">Method</span>
                  <span className="mt-0.5 block">Patience</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <MemoryCard maxTiltDeg={6} cursorLabel="CRAFT" bodyClassName="p-3 sm:p-4">
                <ThreeDCardItem
                  translateZ={32}
                  className="relative overflow-hidden rounded-[2px] bg-[#2D1D14]"
                >
                  <img
                    src={craft.imageSrc}
                    alt={craft.imageAlt}
                    loading="lazy"
                    className={`w-full ${craft.aspectClass} object-cover`}
                  />
                </ThreeDCardItem>

                <ThreeDCardItem
                  translateZ={76}
                  className="absolute top-6 right-6 z-20"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setInspectMedia({
                        title: 'Faceted Paper Mask & Blueprint Sketch',
                        subtitle: 'Assembled Polygonal Papercraft · Built by Hand',
                        imageSrc: craft.imageSrc,
                        imageAlt: craft.imageAlt,
                      })
                    }
                    aria-label="Inspect papercraft mask up close"
                    className="p-2.5 rounded-full bg-human-bone-white/95 border border-human-sand text-human-ink hover:text-brand-crimson hover:border-brand-crimson shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                  >
                    <Expand size={14} />
                  </button>
                </ThreeDCardItem>

                <ThreeDCardItem
                  translateZ={56}
                  className="pt-3 flex items-center justify-between font-mono text-[9.5px] tracking-[0.18em] uppercase text-human-taupe"
                >
                  <span>Plate V · Faceted Mask &amp; Wireframe</span>
                  <span className="text-brand-crimson">Papercraft</span>
                </ThreeDCardItem>
              </MemoryCard>
            </div>
          </article>
        </div>

        {/* Close-up Artwork Modal */}
        <AnimatePresence>
          {inspectMedia && (
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label={inspectMedia.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setInspectMedia(null)}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <m.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: prefersReducedMotion ? 0.15 : 0.28 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl w-full rounded-sm bg-human-bone-white text-human-ink border border-human-sand p-5 sm:p-7 shadow-2xl space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-brand-crimson">
                      {inspectMedia.subtitle}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold mt-1">
                      {inspectMedia.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInspectMedia(null)}
                    aria-label="Close detail preview"
                    className="p-2 rounded-full border border-human-sand hover:border-brand-crimson hover:text-brand-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="max-h-[70vh] overflow-hidden bg-human-parchment flex items-center justify-center p-2">
                  <img
                    src={inspectMedia.imageSrc}
                    alt={inspectMedia.imageAlt}
                    className="max-h-[66vh] w-auto object-contain"
                  />
                </div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </section>
    </LazyMotion>
  );
};
