import { PART1_ASSETS } from '@/shared/assets/AssetLoader';

/**
 * SAKHO115 — Human World Editorial Content Schema & Copy
 * Keeps copy personal, grounded, and genuine. Never fabricates achievements,
 * reading lists, favourite songs, or unfinished placeholder labels in the UI.
 */

export const humanIntroduction = {
  kicker: 'Human World · Ashok R.',
  title: 'ASHOK R.',
  aliasLine: 'Known as Sakho.',
  headline: 'A LIFE BETWEEN CREATION AND CURIOSITY.',
  primaryQuote:
    "I'm interested in the things that make us create — ideas, music, art, technology, and everything in between.",
  secondaryStatement:
    'Not everything I create is made of code. Some things are written, some are played, some are drawn, and some are simply left unfinished.',
  identityMeta: {
    name: 'Ashok R.',
    handle: 'Sakho / Sakho115',
    academic: 'Information Technology Undergraduate — PACET',
    location: 'Pollachi / Coimbatore, India',
    instagram: '@stxr.light.11',
    instagramUrl: 'https://instagram.com/stxr.light.11',
    githubHandle: 'Sakho115',
    githubUrl: 'https://github.com/Sakho115',
  },
  ctaLabel: 'EXPLORE MY WORLD',
} as const;

export const personIdentityPlate = {
  kicker: '01 · The Person Behind the Studio',
  title: 'The Quiet Half of One Identity',
  lead: 'Before the pseudonym or technical architecture, there is simply a person learning, observing, and making sense of what sparks curiosity.',
  caption: 'Ashok R. · HS-001 Ground Truth Portrait',
  details: [
    {
      label: 'Grounded In',
      value: 'Pollachi & Coimbatore, India — Information Technology undergraduate at PACET.',
    },
    {
      label: 'Outside Screens',
      value: 'Guitar strings, fiction pages, graphite sketches, card flourishes, and folded paper.',
    },
  ],
} as const;

export interface StudioSubject {
  id: string;
  roman: string;
  title: string;
  tagline: string;
  description: string;
  note?: string;
  imageSrc: string;
  imageAlt: string;
  secondaryImageSrc?: string;
  secondaryImageAlt?: string;
  aspectClass: string;
}

export const personalStudioSection = {
  kicker: '02 · The Personal Studio',
  title: 'THE THINGS THAT STAY.',
  subtitle: 'Some interests never become projects. They remain because they make life interesting.',
  music: {
    id: 'music',
    roman: 'I',
    title: 'MUSIC & STRINGS',
    tagline: 'Acoustic Resonance',
    description:
      'Some things are easier to feel than explain. Music has always been one of those things.',
    imageSrc: PART1_ASSETS.artwork.studioGuitar.src,
    imageAlt:
      'Deep-blue acoustic guitar resting beside an open book, blue roses, and earbuds on warm woven fabric',
    aspectClass: 'aspect-[3/4]',
  } satisfies StudioSubject,
  books: {
    id: 'books',
    roman: 'II',
    title: 'BETWEEN THE PAGES',
    tagline: 'Reading Room',
    description:
      'Books offer a different kind of exploration. Ideas, perspectives and entire worlds can exist between a few pages.',
    note: 'Reserved margin for passages that stay longer than expected.',
    imageSrc: PART1_ASSETS.artwork.studioBooks.src,
    imageAlt:
      'Five novels flat-layed on textured cloth, pairing ivory and obsidian covers including gothic skull artwork and delicate calligraphy',
    aspectClass: 'aspect-[3/4]',
  } satisfies StudioSubject,
  art: {
    id: 'art',
    roman: 'III',
    title: 'LINES, SHAPES & IMPERFECTIONS',
    tagline: 'Graphite & Notebook Pages',
    description:
      'Not every idea needs a screen. Sometimes the best way to explore something is to put a line on paper and see where it goes.',
    imageSrc: PART1_ASSETS.artwork.studioArtCollage.src,
    imageAlt:
      'Flat-lay spread of seven spiral-notebook ink and graphite drawings signed @Sakho115 beside antique pocket watches and crimson roses',
    secondaryImageSrc: PART1_ASSETS.artwork.studioArtStudy.src,
    secondaryImageAlt:
      'Pencil study in a spiral sketchbook signed @Sakho115 showing a butterfly resting on a skeletal fingertip',
    aspectClass: 'aspect-[4/3]',
  } satisfies StudioSubject,
  cards: {
    id: 'cards',
    roman: 'IV',
    title: 'THE ART OF THE SHUFFLE',
    tagline: 'Precision & Muscle Memory',
    description:
      'Patterns, precision and repetition. There is something satisfying about practising a movement until it finally feels effortless.',
    imageSrc: PART1_ASSETS.artwork.studioCards.src,
    imageAlt:
      'Ace of Spades centered cleanly atop fanned playing cards scattered on dark rustic cloth',
    aspectClass: 'aspect-[9/16]',
  } satisfies StudioSubject,
  craft: {
    id: 'craft',
    roman: 'V',
    title: 'BUILT BY HAND',
    tagline: 'Polygonal Papercraft',
    description:
      'An appreciation for things that take patience. Folding, assembling, adjusting and slowly turning separate pieces into something recognizable.',
    imageSrc: PART1_ASSETS.artwork.studioMask.src,
    imageAlt:
      'Numbered geometric papercraft wolf mask photographed in warm afternoon light beside its original drafted wireframe study',
    aspectClass: 'aspect-[3/4]',
  } satisfies StudioSubject,
} as const;

export interface MonologueTheme {
  id: string;
  index: string;
  heading: string;
  marginNote: string;
  body: string;
}

export const innerMonologueContent = {
  kicker: '03 · The Inner Monologue',
  title: 'THE INNER MONOLOGUE.',
  subtitle: "Thoughts that don't always become projects.",
  notebookMarginalia: 'Open notebook · Revised slowly · Unhurried observations',
  themes: [
    {
      id: 'learning-vs-mastery',
      index: 'I',
      heading: 'Learning vs Mastery',
      marginNote: 'On starting without knowing enough',
      body: 'Most things worth understanding begin clumsily. Looking closely, imitating what works, breaking it apart, and sitting with the discomfort of being a beginner teaches more than rushing to look finished.',
    },
    {
      id: 'ambition-vs-peace',
      index: 'II',
      heading: 'Ambition vs Peace',
      marginNote: 'Two speeds in one day',
      body: 'Part of me wants to build relentlessly and test every hypothesis late into the night. Another part only wants quiet afternoons, unhurried music, and conversations that go nowhere in particular. Both belong.',
    },
    {
      id: 'value-of-experiments',
      index: 'III',
      heading: 'The Value of Experiments',
      marginNote: 'Drafts never meant for applause',
      body: 'Half-finished sketches, folded templates, scrapped experiments, and notebooks filled with loose questions are not wasted detours. They are where curiosity learns its own vocabulary.',
    },
    {
      id: 'becoming',
      index: 'IV',
      heading: 'Becoming',
      marginNote: 'Still in revision',
      body: 'Identity does not arrive as a single blueprint. It settles layer by layer — through what holds your attention when nobody asks you to perform, and what you return to even after fatigue sets in.',
    },
  ] satisfies MonologueTheme[],
} as const;

export const mechanicalEquilibriumCopy = {
  kicker: '04 · Kinetic Installation',
  title: 'MECHANICAL EQUILIBRIUM',
  subtitle: 'THE ART OF HOLDING OPPOSING FORCES TOGETHER.',
  leadQuote:
    'Balance is not the absence of movement. It is the result of opposing forces finding stability.',
  supportingCopy:
    'Somewhere between structure and imagination, ambition and stillness, there is a point where different parts of a person learn to coexist.',
  instructionDesktop: 'Drag to orbit · Scroll or +/- to zoom · Automatic rotation resumes at rest',
  instructionTouch: 'Drag to inspect sculpture · Pinch to zoom · Tap pause/reset anytime',
} as const;

export type ArchiveCategory = 'All' | 'Drawing' | 'Paper Craft' | 'Photography' | 'Studio';

export interface ArchiveExhibitItem {
  id: string;
  catalogCode: string;
  title: string;
  category: Exclude<ArchiveCategory, 'All'>;
  medium: string;
  description: string;
  imageSrc: string;
  aspectClass: string;
  spanClass: string;
}

export const creativeArchiveSection = {
  kicker: '05 · The Creative Archive',
  title: "THINGS I'VE MADE.",
  subtitle: 'Not everything needs a roadmap. Some things begin with curiosity.',
  items: [
    {
      id: 'arc-papercraft-mask',
      catalogCode: 'ARC // 01',
      title: 'Faceted Paper Mask & Wireframe',
      category: 'Paper Craft',
      medium: 'Scored paper · Wireframe sketch',
      description:
        'Assembled numbered polygon mask photographed beside its preliminary geometric study in late afternoon window light.',
      imageSrc: PART1_ASSETS.artwork.studioMask.src,
      aspectClass: 'aspect-[3/4]',
      spanClass: 'md:col-span-5',
    },
    {
      id: 'arc-sketch-spread',
      catalogCode: 'ARC // 02',
      title: 'Seven-Study Sketchbook Spread',
      category: 'Drawing',
      medium: 'Graphite & ink on spiral sheets',
      description:
        'Seven hand-drawn studies arranged together — skeletal fingers, winged skull, pocket-watch fragments, quiet coffee study, and line vignettes.',
      imageSrc: PART1_ASSETS.artwork.studioArtCollage.src,
      aspectClass: 'aspect-[4/3]',
      spanClass: 'md:col-span-7',
    },
    {
      id: 'arc-hand-butterfly',
      catalogCode: 'ARC // 03',
      title: 'Skeletal Hand & Butterfly Study',
      category: 'Drawing',
      medium: 'Graphite pencil on paper',
      description:
        'Direct pencil drawing exploring fragility and bone geometry inside a spiral notebook.',
      imageSrc: PART1_ASSETS.artwork.studioArtStudy.src,
      aspectClass: 'aspect-[9/16]',
      spanClass: 'md:col-span-4',
    },
    {
      id: 'arc-guitar-still',
      catalogCode: 'ARC // 04',
      title: 'Acoustic Study & Open Pages',
      category: 'Photography',
      medium: 'Full-frame still life photograph',
      description:
        'Blue acoustic guitar resting alongside an open paperback, blue flowers, and earbuds across warm cloth.',
      imageSrc: PART1_ASSETS.artwork.studioGuitarVertical.src,
      aspectClass: 'aspect-[9/16]',
      spanClass: 'md:col-span-4',
    },
    {
      id: 'arc-books-still',
      catalogCode: 'ARC // 05',
      title: 'Five Paperbacks — Still Study',
      category: 'Photography',
      medium: 'Full-frame flat-lay photograph',
      description:
        'Quiet tabletop arrangement of well-read paperbacks photographed in soft indoor shadow.',
      imageSrc: PART1_ASSETS.artwork.studioBooksVertical.src,
      aspectClass: 'aspect-[9/16]',
      spanClass: 'md:col-span-4',
    },
    {
      id: 'arc-workspace-scene',
      catalogCode: 'ARC // 06',
      title: 'Late-Evening Desk Atmosphere',
      category: 'Studio',
      medium: 'Illustrated workspace study',
      description:
        'Visual study of the desk where notebooks, cards, headphones, books, and solitary late hours converge.',
      imageSrc: PART1_ASSETS.artwork.humanWorkspaceScene.src,
      aspectClass: 'aspect-[16/9]',
      spanClass: 'md:col-span-8 md:col-start-3',
    },
  ] satisfies ArchiveExhibitItem[],
} as const;

export type JournalCategory =
  | 'Notes to Self'
  | "Things I'm Learning"
  | 'Observations'
  | 'Unfinished Ideas'
  | 'Personal Reflections';

export interface JournalEntryData {
  id: string;
  title: string;
  date: string;
  category: JournalCategory;
  excerpt: string;
  content: string;
  image?: {
    src: string;
    alt: string;
  };
  tags?: string[];
}

export const JOURNAL_CATEGORIES: readonly ('All' | JournalCategory)[] = [
  'All',
  'Notes to Self',
  "Things I'm Learning",
  'Observations',
  'Unfinished Ideas',
  'Personal Reflections',
] as const;

export const journalSectionCopy = {
  kicker: '06 · The Journal',
  title: 'A RECORD OF THOUGHTS.',
  subtitle: 'An ongoing collection of things noticed, learned and left unfinished.',
  editorialIntro:
    'These pages are reserved for dated reflections, quiet observations, reading marginalia, and half-formed thoughts written honestly over time.',
  emptyHeading: 'Quiet Folio — New Notes Soon',
  emptyDescription:
    'No dated entries are published here yet. Rather than filling these margins with generic text, each leaf waits for a real observation worth keeping.',
} as const;

/**
 * Add published personal entries here using the structured schema above.
 * Intentionally starts empty until real authored entries are ready.
 */
export const journalEntries: JournalEntryData[] = [];

export const correspondenceCopy = {
  kicker: '07 · Correspondence',
  title: 'A LETTER, PERHAPS?',
  subtitle:
    'If something here caught your attention, an idea crossed your mind, or you simply want to talk, leave a message.',
  sealNote: 'Warm parchment · Direct correspondence',
  staticNotice:
    'Configure VITE_CONTACT_ENDPOINT or Vercel email secrets (BREVO_API_KEY / RESEND_API_KEY + CONTACT_TO_EMAIL) before public release to enable live inbox dispatch.',
} as const;

export const enterSkeletonCopy = {
  kicker: '08 · Enter Skeleton World',
  title: 'THE OTHER SIDE OF THE STORY.',
  subtitle: "You've seen the person behind the ideas. Now explore the things those ideas became.",
  ctaLabel: 'ENTER SKELETON WORLD',
} as const;
