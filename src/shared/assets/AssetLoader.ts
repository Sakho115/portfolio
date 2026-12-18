import { useEffect, useRef, useState } from 'react';

export interface AssetSpec {
  src: string;
  fallbackSrc?: string;
  purpose: string;
  placement: string;
  aspectRatio: string;
  resolution: string;
  format: string;
  transparent: boolean;
  world: 'human' | 'skeleton' | 'dual';
}

/**
 * Centralized SAKHO115 Asset Manifest & Predictive Preloader
 * Preserves approved canonical character identities (HS-001/HS-002, SK-001/SK-002).
 * Offline master design & character sheets stay strictly in design-system/references/.
 */
export const PART1_ASSETS = {
  introVideo: {
    primarySrc: '/assets/intro/skeleton_intro.mp4',
    fallbackH264Src: '/assets/intro/skeleton_intro_h264.mp4',
    poster: '/assets/intro/intro-poster.jpg',
    durationSeconds: 50.244688,
    width: 1440,
    height: 810,
    fps: 60,
  },
  artwork: {
    // Approved Canonical Character Hero Cutouts (HS-002 & SK-002)
    hs002HumanHero: {
      src: '/assets/characters/human/hs-002-human-hero.webp',
      fallbackSrc: '/assets/characters/human/hs-002-human-hero.png',
      purpose: 'Approved Human Sakho transparent hero cutout preserving exact likeness & attire',
      placement: 'WorldSelection Human portal & HumanHome hero portrait composition',
      aspectRatio: '2:3',
      resolution: '682x1024',
      format: 'WebP (RGBA) / PNG original',
      transparent: true,
      world: 'human',
    },
    sk002SkeletonHero: {
      src: '/assets/characters/skeleton/sk-002-skeleton-hero.webp',
      fallbackSrc: '/assets/characters/skeleton/sk-002-skeleton-hero-black.jpg',
      purpose: 'Approved Skeleton Sakho hero cutout (thorny hoodie, crimson roses, blue flame, cargo & chain)',
      placement: 'EntranceLanding hero, WorldSelection Skeleton portal, & SkeletonHome centerpiece',
      aspectRatio: '2:3',
      resolution: '682x1024',
      format: 'WebP (RGBA) / JPEG black-ground original',
      transparent: true,
      world: 'skeleton',
    },
    sk002SkeletonHeroBlack: {
      src: '/assets/characters/skeleton/sk-002-skeleton-hero-black.jpg',
      purpose: 'Approved Skeleton Sakho pure obsidian-ground edition for dark architectural backdrops',
      placement: 'SkeletonHome dark void mask blend & Skeleton World card spotlight',
      aspectRatio: '2:3',
      resolution: '682x1024',
      format: 'JPEG',
      transparent: false,
      world: 'skeleton',
    },
    // Existing Verified Part 1 & Part 2 Assets
    skeletonHero: {
      src: '/assets/generated/skeleton-hero.webp',
      fallbackSrc: '/assets/generated/skeleton-hero.jpg',
      purpose: 'Legacy bone-parchment Skeleton Sakho editorial artwork',
      placement: 'Optional parchment fallback layer',
      aspectRatio: '3:4',
      resolution: '896x1200',
      format: 'WebP (RGBA) / JPEG',
      transparent: true,
      world: 'dual',
    },
    skeletonCrest: {
      src: '/assets/generated/skeleton-crest.webp',
      fallbackSrc: '/assets/generated/skeleton-crest.jpg',
      purpose: 'Anatomical ribcage, hooded skull, roses & subtle blue flame crest',
      placement: 'BrandReveal centered above SAKHO115 wordmark',
      aspectRatio: '1:1',
      resolution: '1024x1024',
      format: 'WebP (RGBA) / JPEG',
      transparent: true,
      world: 'dual',
    },
    gothicArch: {
      src: '/assets/generated/gothic-arch.webp',
      fallbackSrc: '/assets/generated/gothic-arch.jpg',
      purpose: 'Classical-gothic architectural ruins etching',
      placement: 'EntranceLanding left architectural depth layer',
      aspectRatio: '3:4',
      resolution: '896x1200',
      format: 'WebP (RGBA) / JPEG',
      transparent: true,
      world: 'human',
    },
    botanicalRoses: {
      src: '/assets/generated/botanical-roses.webp',
      fallbackSrc: '/assets/generated/botanical-roses.jpg',
      purpose: 'Crimson botanical roses and thorny stem illustration',
      placement: 'EntranceLanding & HumanHome botanical framing accent',
      aspectRatio: '1:1',
      resolution: '1024x1024',
      format: 'WebP (RGBA) / JPEG',
      transparent: true,
      world: 'human',
    },
    humanPortrait: {
      src: '/assets/generated/human-sakho-portrait.webp',
      fallbackSrc: '/assets/generated/human-sakho-portrait.jpg',
      purpose: 'Human Sakho warm sunlit environment background study',
      placement: 'Part 2 optional warm backdrop plate',
      aspectRatio: '3:4',
      resolution: '896x1200',
      format: 'WebP / JPEG',
      transparent: false,
      world: 'human',
    },
    skeletonWorldPortrait: {
      src: '/assets/generated/skeleton-world-portrait.webp',
      fallbackSrc: '/assets/generated/skeleton-world-portrait.jpg',
      purpose: 'Skeleton Sakho dark-mode environment under crimson blood moon',
      placement: 'Part 3 / World card atmospheric layer',
      aspectRatio: '3:4',
      resolution: '896x1200',
      format: 'WebP / JPEG',
      transparent: false,
      world: 'skeleton',
    },
    transformationSplit: {
      src: '/assets/generated/transformation-split.webp',
      fallbackSrc: '/assets/generated/transformation-split.jpg',
      purpose: 'Human-to-Skeleton molten crimson rift fallback artwork',
      placement: 'TransitionEngine LOW / Mobile CSS fallback overlay',
      aspectRatio: '16:9',
      resolution: '1376x768',
      format: 'WebP / JPEG',
      transparent: false,
      world: 'dual',
    },
    darkRuinsBackdrop: {
      src: '/assets/generated/dark-ruins-backdrop.webp',
      fallbackSrc: '/assets/generated/dark-ruins-backdrop.jpg',
      purpose: 'Obsidian gothic cathedral ruins, cracked marble & blood moon stage',
      placement: 'WorldSelection & SkeletonHome atmospheric backdrop',
      aspectRatio: '16:9',
      resolution: '1376x768',
      format: 'WebP / JPEG',
      transparent: false,
      world: 'skeleton',
    },
    humanMusicStill: {
      src: '/assets/generated/human-music.webp',
      fallbackSrc: '/assets/generated/human-music.jpg',
      purpose: 'Acoustic blue guitar, headphones and sunlit window still life',
      placement: 'Part 2 My World — Music Chapter',
      aspectRatio: '4:3',
      resolution: '1200x896',
      format: 'WebP / JPEG',
      transparent: false,
      world: 'human',
    },
    humanBooksStill: {
      src: '/assets/generated/human-books.webp',
      fallbackSrc: '/assets/generated/human-books.jpg',
      purpose: 'Burgundy, cream and black clothbound books with dried crimson rose',
      placement: 'Part 2 My World — Books Chapter',
      aspectRatio: '4:3',
      resolution: '1200x896',
      format: 'WebP / JPEG',
      transparent: false,
      world: 'human',
    },
    humanPhotoBooth: {
      src: '/assets/references/sakho-human-portrait.jpg',
      purpose: 'Authentic canonical photograph of Ashok / Sakho (HS-001 identity anchor)',
      placement: 'Part 2 About Me primary archival print',
      aspectRatio: '9:10',
      resolution: '930x1024',
      format: 'JPEG',
      transparent: false,
      world: 'human',
    },
    humanWorkspaceScene: {
      src: '/assets/characters/sakho-human-workspace.jpg',
      purpose: 'Painterly illustration of Sakho at desk with rose, books, headphones & cards',
      placement: 'Part 2 Creative Archive featured workspace study',
      aspectRatio: '16:9',
      resolution: '1376x768',
      format: 'JPEG',
      transparent: false,
      world: 'human',
    },
    // Genuine User-Supplied Human World Studio Photography & Crafts (public/assets/human/*.webp)
    studioGuitar: {
      src: '/assets/human/guitar.webp',
      purpose: 'Deep-blue acoustic guitar beside open novel, blue flowers and earbuds on warm fabric',
      placement: 'Human World — 02. Personal Studio (Music & Strings)',
      aspectRatio: '3:4',
      resolution: '1084x1440',
      format: 'WebP',
      transparent: false,
      world: 'human',
    },
    studioBooks: {
      src: '/assets/human/books.webp',
      purpose: 'Five novels arranged flat on warm cloth including King of Wrath, King of Pride, Where’s Molly, Haunting Adeline, and Hunting Adeline',
      placement: 'Human World — 02. Personal Studio (Between The Pages)',
      aspectRatio: '3:4',
      resolution: '1084x1440',
      format: 'WebP',
      transparent: false,
      world: 'human',
    },
    studioArtCollage: {
      src: '/assets/human/art-collage.webp',
      purpose: 'Curated tabletop collage of seven graphite spiral-notebook drawings signed @Sakho115 flanked by pocket watches and dried crimson roses',
      placement: 'Human World — 02. Personal Studio & 05. Creative Archive (Lines, Shapes & Imperfections)',
      aspectRatio: '4:3',
      resolution: '1440x1080',
      format: 'WebP',
      transparent: false,
      world: 'human',
    },
    studioArtStudy: {
      src: '/assets/human/art-study.webp',
      purpose: 'Hand-drawn pencil study of a skeletal hand gently holding a butterfly, signed @Sakho115 on sketchbook paper',
      placement: 'Human World — 02. Personal Studio & 05. Creative Archive (Lines, Shapes & Imperfections)',
      aspectRatio: '9:16',
      resolution: '811x1440',
      format: 'WebP',
      transparent: false,
      world: 'human',
    },
    studioCards: {
      src: '/assets/human/cards.webp',
      purpose: 'Ace of Spades centered over fanned playing cards on dark woven cloth',
      placement: 'Human World — 02. Personal Studio (The Art of the Shuffle)',
      aspectRatio: '9:16',
      resolution: '810x1440',
      format: 'WebP',
      transparent: false,
      world: 'human',
    },
    studioMask: {
      src: '/assets/human/papercraft-mask.webp',
      purpose: 'Assembled numbered geometric papercraft wolf/fox mask beside its drafted wireframe study and dried flowers in afternoon sunlight',
      placement: 'Human World — 02. Personal Studio & 05. Creative Archive (Built by Hand)',
      aspectRatio: '3:4',
      resolution: '1084x1440',
      format: 'WebP',
      transparent: false,
      world: 'human',
    },
    studioBooksVertical: {
      src: '/assets/human/books-vertical.webp',
      purpose: 'Vertical full-frame film photograph of the five-novel reading table composition',
      placement: 'Human World — 05. Creative Archive vertical still life plate',
      aspectRatio: '9:16',
      resolution: '810x1440',
      format: 'WebP',
      transparent: false,
      world: 'human',
    },
    studioGuitarVertical: {
      src: '/assets/human/guitar-vertical.webp',
      purpose: 'Vertical full-frame film photograph showing the full acoustic guitar headstock, open book and blue flowers',
      placement: 'Human World — 05. Creative Archive vertical still life plate',
      aspectRatio: '9:16',
      resolution: '810x1440',
      format: 'WebP',
      transparent: false,
      world: 'human',
    },
  } satisfies Record<string, AssetSpec>,
} as const;

export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve();
      return;
    }
    const img = new Image();
    img.src = src;
    img.onload = () => resolve();
    img.onerror = () => resolve();
  });
}

export function preloadAssets(sources: string[]): Promise<void[]> {
  return Promise.all(sources.map((src) => preloadImage(src)));
}

/**
 * Predictive idle preloading for downstream World Selection assets so
 * transitions feel instantaneous without delaying initial landing paint.
 */
export function scheduleIdlePreload(sources: string[]): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return () => undefined;

  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };

  if (w.requestIdleCallback) {
    const id = w.requestIdleCallback(() => {
      void preloadAssets(sources);
    }, { timeout: 2500 });
    return () => w.cancelIdleCallback?.(id);
  }

  const timer = window.setTimeout(() => {
    void preloadAssets(sources);
  }, 1500);
  return () => window.clearTimeout(timer);
}

interface LazyAssetOptions {
  rootMargin?: string;
  threshold?: number;
}

export function useLazyAsset(src: string, options: LazyAssetOptions = {}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const elementRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (!('IntersectionObserver' in window)) {
      setIsLoaded(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const img = new Image();
          img.src = src;
          img.onload = () => setIsLoaded(true);
          img.onerror = () => setError(new Error(`Failed to load asset: ${src}`));
          observer.unobserve(element);
        }
      },
      {
        rootMargin: options.rootMargin || '180px',
        threshold: options.threshold || 0.01,
      }
    );

    observer.observe(element);
    return () => {
      observer.unobserve(element);
    };
  }, [src, options.rootMargin, options.threshold]);

  return { elementRef, isLoaded, error };
}
