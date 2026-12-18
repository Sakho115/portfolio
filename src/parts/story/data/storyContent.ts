import { PART1_ASSETS } from '@/shared/assets/AssetLoader';

export interface StoryTeaserSpec {
  kicker: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  ctaLabel: string;
  metadata: string;
}

export const STORY_TEASER_DATA: StoryTeaserSpec = {
  kicker: 'Personal Chronicle · Stage One',
  title: 'THE BOY BEHIND THE BONES',
  subtitle: 'An unfinished story of curiosity, code, and becoming.',
  paragraphs: [
    'I started with a curious mind, a little too much free time, and an internet connection that barely lasted the day.',
    "From Discord communities of 12,000 people to writing my first lines of code, from building a social platform on a mobile phone to experimenting with AI, I've always found something new to create.",
    "Somewhere along the way, I discovered that learning wasn't enough. I wanted to build, break, experiment, and build again.",
    'College brought unexpected challenges, hackathons, new friendships, and eventually LUVION — a startup where passionate minds could experiment with software and technology.',
    'Then came another identity. One that started as a name from my Discord days and evolved into something much bigger.',
    'But how did Ashok become Sakho115?',
    "That's a story worth opening.",
  ],
  ctaLabel: 'ENTER THE STORY',
  metadata: 'ARCHIVE // XII CHAPTERS · ASHOK R. TO SAKHO115',
};

export interface StoryBookArtifact {
  label: string;
  title: string;
  coverLines: string[];
  topics: string[];
  art: 'sunrise' | 'lamp' | 'path' | 'days';
  colors: { cover: string; type: string; spine: string };
  chapter: string;
  chapterTitle: string;
  text: string;
  targetId: string;
}

export const STORY_HERO_BOOKS: StoryBookArtifact[] = [
  {
    label: 'Chapter I – III',
    title: 'Before The Code',
    coverLines: ['BEFORE', 'THE', 'CODE'],
    topics: ['2007', 'Discord · 12K'],
    art: 'sunrise',
    colors: { cover: '#E8DBC7', type: '#1A1A1A', spine: '#7A1E20' },
    chapter: 'Chapter I',
    chapterTitle: 'Free Time & The Internet',
    text: 'A child born in 2007, a little too much free time, and a Discord community of 12,000 people that sparked my first lines of code.',
    targetId: 'chapter-01',
  },
  {
    label: 'Chapter IV – V',
    title: '700 MB A Day',
    coverLines: ['700 MB', 'A DAY'],
    topics: ['Sparrow', 'Mobile Build'],
    art: 'days',
    colors: { cover: '#F4EDE0', type: '#1A1A1A', spine: '#A8282B' },
    chapter: 'Chapter IV',
    chapterTitle: '48 Hours On A Phone',
    text: 'Not a laptop. Not a desktop. I built and deployed Sparrow from a mobile phone on roughly 700 MB of daily data.',
    targetId: 'chapter-04',
  },
  {
    label: 'Chapter VI – IX',
    title: 'LUVION & Hyderabad',
    coverLines: ['LUVION', '& THE', 'RESET'],
    topics: ['PACET', 'Agentathon'],
    art: 'path',
    colors: { cover: '#2B1113', type: '#F9F4E9', spine: '#7A1E20' },
    chapter: 'Chapter VIII',
    chapterTitle: 'Building Beyond Myself',
    text: 'A 24-hour hackathon spark, founding LUVION in second year, and a 3 AM registration that led straight to Hyderabad.',
    targetId: 'chapter-08',
  },
  {
    label: 'Chapter X – XII',
    title: 'Skeleton, Blood & Roses',
    coverLines: ['SECOND', 'WORLD'],
    topics: ['Ashok', 'Sakho115'],
    art: 'lamp',
    colors: { cover: '#1A1415', type: '#F9F4E9', spine: '#A8282B' },
    chapter: 'Chapter X',
    chapterTitle: 'The Making of Sakho',
    text: 'Ashok can live quietly. Sakho can build relentlessly. Two halves of one identity protecting the same dream.',
    targetId: 'chapter-10',
  },
];

export const STORY_HERO_LETTER = {
  eyebrow: 'Folio · Margin Letter',
  greeting: 'Dear reader,',
  stamp: 'Unfinished',
  postmark: 'SAKHO 115',
  seal: '115',
  sealing: 'Archived for',
  counter: 'Folio',
  messages: [
    'This began with 700 MB of mobile data, a phone screen, and too many ideas for one notebook.',
    'Being able to learn something fast is never the same as earning mastery through failure.',
    'Ashok deserves a quiet, ordinary life. Sakho115 refuses to let any dream gather dust.',
    'Like a tomb guardian standing watch over something precious — the build is still ongoing.',
  ],
};

export interface StoryChapterMilestone {
  era: string;
  label: string;
  detail: string;
}

export type StoryChapterVisualKind =
  | 'opening-margin'
  | 'discord-archive'
  | 'tutorial-terminal'
  | 'mobile-sparrow'
  | 'reality-oversize'
  | 'college-archive'
  | 'hackathon-clock'
  | 'luvion-monograph'
  | 'hyderabad-dispatch'
  | 'sakho-emergence'
  | 'duality-split'
  | 'unfinished-veil';

export interface StoryChapterData {
  id: string;
  roman: string;
  numberLabel: string;
  title: string;
  shortLabel: string;
  eraTag: string;
  tone: 'human' | 'dusk' | 'obsidian';
  visualKind: StoryChapterVisualKind;
  lead: string;
  paragraphs: string[];
  pullQuote?: {
    text: string;
    annotation?: string;
  };
  image?: {
    src: string;
    alt: string;
    caption: string;
    catalogCode: string;
    aspect?: 'wide' | 'portrait' | 'square';
  };
  timelineNote?: StoryChapterMilestone;
}

export const STORY_CHAPTERS: StoryChapterData[] = [
  {
    id: 'chapter-01',
    roman: 'I',
    numberLabel: '01',
    title: 'Before The Code',
    shortLabel: 'Before Code',
    eraTag: '2007 · Solitude · Early Spark',
    tone: 'human',
    visualKind: 'opening-margin',
    lead: "I don't really know where to begin this story. Perhaps when I was six or seven.",
    paragraphs: [
      "That's around the age when I started noticing something about myself. I had a fairly good memory. I could observe something, imitate it, and reach a reasonably good level at it without spending as much time as some others might.",
      'I could pick up different skills, remember details and reproduce things I had seen.',
      "I'm not going to call myself extraordinary or claim that I was born different. I simply realised that I had certain abilities, and I started putting them to use at a fairly young age.",
      "But childhood wasn't entirely exciting.",
      "I didn't have many friends I could genuinely rely on. I spent quite a bit of time by myself, and that left me with something most children don't necessarily know what to do with.",
      'Free time.',
      "Now, what does a child born in 2007 do when the adults at home are busy and there's nobody around to play with?",
      'They discover the internet.',
      'Computers, games, mobile phones, random websites, YouTube videos and everything else that could fit inside a little screen. I started exploring a world much larger than the one immediately around me.',
      'And then came something that would change the direction of my life.',
      'Discord.',
    ],
    timelineNote: {
      era: 'Childhood · Age 6–7',
      label: 'Pattern Observation & Discovery',
      detail: 'Quiet afternoons turned into curiosity across computers, YouTube, and early internet rabbit holes.',
    },
  },
  {
    id: 'chapter-02',
    roman: 'II',
    numberLabel: '02',
    title: 'The People Behind The Screen',
    shortLabel: 'Discord · 12K',
    eraTag: 'Community · ~12,000 Members · Automation',
    tone: 'human',
    visualKind: 'discord-archive',
    lead: "There's a strange thing about the internet. Sometimes, people you've never met in person become some of the most important people in your life.",
    paragraphs: [
      'I owned a Discord server. Eventually, our community grew to approximately 12,000 members. Managing everything ourselves became increasingly difficult, but the numbers were never the most important part.',
      'It was the people.',
      'Hazel, Elliana, Shharanya, Raspberry, Roman, Hades, Sai, Kalos, Kiwi, and so many others.',
      "We had a genuinely wonderful group. We spent hours together, built things, shared ideas, laughed at nonsense and created memories that I didn't realise I would miss someday.",
      "And here's the sad part. I don't remember everyone anymore.",
      "Some names remain surprisingly clear, while others have slowly disappeared into the background of my memory. It's strange to think that people who once occupied so much of your everyday life can eventually become memories you struggle to reconstruct.",
      'I wish I could remember every one of them.',
      'But those friendships gave me something else, too. They gave me a reason to build.',
      'Our servers had grown beyond what a small group of people could manage manually. We needed automation, moderation systems and tools that could do more than simply respond to commands.',
      'So I started making Discord bots.',
      'I experimented with bots that could handle different tasks, automate server management and make our communities easier to operate.',
      'Midjourney, which people now know as a major AI image-generation platform, was also accessible through a Discord bot during its earlier days. That idea fascinated me: something that looked like a simple bot could actually be the doorway to an entirely different technology.',
      'I wanted to build things like that.',
      "And that's how I found coding.",
    ],
    pullQuote: {
      text: 'Those friendships gave me a reason to build.',
      annotation: 'Hazel, Elliana, Shharanya, Raspberry, Roman, Hades, Sai, Kalos, Kiwi — and so many others.',
    },
    image: {
      src: PART1_ASSETS.artwork.humanBooksStill.src,
      alt: 'Bound volumes and dried rose symbolizing fading and preserved memories',
      caption: 'Preserving names, late-night servers, and early friendships in print.',
      catalogCode: 'LOG // DISCORD · ~12K',
      aspect: 'wide',
    },
  },
  {
    id: 'chapter-03',
    roman: 'III',
    numberLabel: '03',
    title: 'My First Line Of Code',
    shortLabel: 'First Code',
    eraTag: '2020 · Tutorials · Bio-Maths',
    tone: 'human',
    visualKind: 'tutorial-terminal',
    lead: 'My first attempt at building an assistant was something I called Sakho Assistant.',
    paragraphs: [
      "Yes, I know. The name. But I was young, and that was the best name I could come up with at the time. Let's leave it there.",
      "I started with YouTube tutorials. I'd pause videos, take screenshots, replay sections and manually type out the code.",
      "I didn't understand everything. Sometimes I didn't understand much at all. But I kept going.",
      'Every working feature felt like discovering a new possibility. Every error was an invitation to figure out what I had missed.',
      "I wasn't following a career plan. I was simply curious about what I could make a computer do.",
      'Then came 2020.',
      'Lockdown, school, examinations and the usual academic responsibilities took over. I shifted my attention towards my tenth-standard boards and eventually secured the highest mark in my school.',
      'And then came another unexpected decision.',
      'I chose Biology and Mathematics. Yes. Biology.',
      'A person who had been experimenting with Discord bots and websites somehow ended up in the Biology group. Life has a sense of humour.',
      'But the holidays that followed brought another important chapter.',
    ],
    timelineNote: {
      era: '2020 · Boards & Biology',
      label: 'School Topper → Bio-Maths Twist',
      detail: 'Paused bots for tenth-standard boards, secured the highest mark in school, then somehow stepped into Biology & Mathematics.',
    },
  },
  {
    id: 'chapter-04',
    roman: 'IV',
    numberLabel: '04',
    title: '700 MB A Day',
    shortLabel: '700 MB · Sparrow',
    eraTag: 'Mobile Phone · ~48 Hours · Sparrow',
    tone: 'human',
    visualKind: 'mobile-sparrow',
    lead: 'I built my first website. Not on a laptop. Not on a desktop. Not with an expensive development setup.',
    paragraphs: [
      'I built and deployed it using a mobile phone.',
      'Just a phone, approximately 700 MB of daily internet data, and a rather unreasonable amount of determination.',
      'I spent what must have been close to 48 hours in total working on it.',
      'The project was called Sparrow.',
      'I imagined it as a social platform that could potentially grow into something much bigger. The name came from the old Twitter bird identity. I liked the symbolism, so I used Sparrow as the name for my imagined company.',
      'Was the idea ambitious? Absolutely.',
      'Was the execution perfect? Not even close.',
      'But it existed. I had imagined something, built it using the resources I had, and put it on the internet.',
      'That feeling was difficult to replace.',
      'And then I discovered the actual developer world.',
    ],
    pullQuote: {
      text: '700 MB of daily data, one mobile phone, 48 hours — and an unreasonable amount of determination.',
      annotation: 'Project Sparrow — first live deployment.',
    },
    image: {
      src: PART1_ASSETS.artwork.humanMusicStill.src,
      alt: 'Warm window room beside headphones and instruments',
      caption: 'Same small room, long nights waiting on bars of signal.',
      catalogCode: 'BUILD // SPARROW · 48H',
      aspect: 'wide',
    },
  },
  {
    id: 'chapter-05',
    roman: 'V',
    numberLabel: '05',
    title: 'The Reality Check',
    shortLabel: 'Reality Check',
    eraTag: 'Depth vs Speed · Craft',
    tone: 'human',
    visualKind: 'reality-oversize',
    lead: "I'm not talking about Instagram, YouTube or the usual internet rabbit holes.",
    paragraphs: [
      "I'm talking about developer forums, open-source communities, technical discussions and people who had spent years mastering their craft.",
      "I encountered programmers who could build things I couldn't even understand yet. People who knew one field so deeply that their work seemed almost unreal to me.",
      'I had always been someone who enjoyed learning a little bit of everything.',
      'But suddenly, I was surrounded by people who had gone incredibly deep into one thing.',
      'It was humbling.',
      'The website I had spent so much time building suddenly seemed like one among hundreds of similar ideas already existing on the internet.',
      'For a while, that was disappointing. I started questioning what I had achieved and what I actually knew.',
      'But that experience taught me one of the most important lessons of my life:',
      "Being able to learn something quickly isn't the same as mastering it.",
      'I also began questioning the way I had understood education.',
      'Good marks, certificates and academic recognition have their place. They can open doors, provide opportunities and offer a safety net.',
      'But they cannot replace the experience of actually building something, watching it fail, understanding why it failed and eventually making it work.',
      'There is a difference between knowing an answer for an examination and knowing how to solve a problem when nobody has given you the answer.',
      'I was beginning to understand that difference.',
      'And that understanding followed me into college.',
    ],
    pullQuote: {
      text: "Being able to learn something quickly isn't the same as mastering it.",
      annotation: 'Knowing an exam answer ≠ solving an unscripted problem.',
    },
  },
  {
    id: 'chapter-06',
    roman: 'VI',
    numberLabel: '06',
    title: 'The College Chapter',
    shortLabel: 'PACET · Year I',
    eraTag: 'PACET · Mentors · ~82% Eval',
    tone: 'human',
    visualKind: 'college-archive',
    lead: 'I joined P.A. College of Engineering and Technology.',
    paragraphs: [
      'Part of the reason was familiar: my sister had studied there some years earlier. It was a place with a connection to my family, and eventually it became the setting for some of the most important experiences of my own life.',
      'My first year introduced me to new people, new opportunities and a different kind of learning.',
      "A special mention goes to Yamini Priya Ma'am, the first person who taught me coding during my first year. That introduction played an important part in my journey, and I'm genuinely grateful for it.",
      'There were also people who helped me grow beyond the classroom.',
      'My senior, Jenani, deserves a special mention for guiding me through several things, including encouraging me to study Python, introducing me to hackathons and helping me understand opportunities I might otherwise have missed.',
      "And my thanks to our first-year FA, Malathi Ma'am, and HOD Yuvaraj Sir, for trusting us and giving us opportunities.",
      'During my first year, I developed an AI assistant.',
      "It wasn't intended to be just another chatbot. I was experimenting with a bottom-up approach to personalisation: an assistant that could learn patterns from a conversation and imitate aspects of a person's communication and knowledge patterns.",
      'In my experiments, I reached approximately 82% on an online evaluation scale we used to test the behaviours.',
      'I was excited about it.',
      "But the project didn't win the competition. Some of the staff members found the idea unusually advanced for a first-year student and had difficulty believing that I had developed it myself.",
      'That experience was disappointing.',
      'For a moment, I began questioning whether I had overestimated my abilities. Perhaps I needed to slow down. Perhaps academic performance was what mattered most after all.',
      'And then, almost unexpectedly, I applied for a hackathon.',
    ],
    image: {
      src: PART1_ASSETS.artwork.humanPhotoBooth.src,
      alt: 'Authentic photograph of Ashok R. at college years',
      caption: 'First-year IT at PACET — gratitude to Yamini Priya Ma’am, Jenani, Malathi Ma’am, and HOD Yuvaraj Sir.',
      catalogCode: 'ARCHIVE // HS-001 · PACET',
      aspect: 'portrait',
    },
  },
  {
    id: 'chapter-07',
    roman: 'VII',
    numberLabel: '07',
    title: 'The Twenty-Four-Hour Reset',
    shortLabel: '24H Hackathon',
    eraTag: '24 Hours · Decentralised Social · Spark',
    tone: 'human',
    visualKind: 'hackathon-clock',
    lead: "I don't remember having some elaborate plan. I simply applied, and somehow, I got selected for the second round.",
    paragraphs: [
      "I began working on an idea I had wanted to build for a long time: a decentralised social media platform. It was one of my dream projects. I won't get into all its technical details here, but the idea meant a lot to me.",
      'And then came the hackathon.',
      'Twenty-four hours.',
      'A room full of people, ideas, deadlines, technical problems and the pressure of turning an idea into something that actually worked.',
      'During my first hackathon, I had spent so much time worrying about how skilled everyone else was.',
      'This time, something changed.',
      'I met people, exchanged ideas, worked under pressure and experienced what it meant to build alongside people who were just as interested in creating things.',
      'For the first time in a while, I felt that spark again.',
      'Those 24 hours taught me more about practical development, collaboration and problem-solving than I had expected to learn in an entire academic year.',
      "I realised that I didn't have to choose between being a student and being a builder. I could be both.",
      "And after that, I didn't really stop building.",
    ],
    timelineNote: {
      era: '24 Hours · Second Round',
      label: 'Decentralised Social Media Prototype',
      detail: 'Shipping under live room pressure restored confidence: being a student and a builder belong together.',
    },
  },
  {
    id: 'chapter-08',
    roman: 'VIII',
    numberLabel: '08',
    title: 'Building Something Beyond Myself',
    shortLabel: 'LUVION',
    eraTag: 'Year II · Startup Collective · Builders',
    tone: 'human',
    visualKind: 'luvion-monograph',
    lead: 'When I entered my second year of college, I wanted to take things a little further.',
    paragraphs: [
      'Until then, most of my work had been driven by individual curiosity. I wanted to experiment, build projects and explore ideas with people who shared the same enthusiasm.',
      'So I started LUVION.',
      'LUVION is a startup created as a space for experimenting with different software, technologies and ideas, developing projects and bringing passionate people together.',
      'I began identifying and bringing in people who genuinely enjoyed coding, experimenting and building things.',
      'I wanted a space where people could work on real projects, learn from one another and turn ideas into something tangible.',
      'The intention was never just to collect a team. It was to find people who had that same instinct to create.',
      'LUVION became another important chapter in my journey: a move from building things on my own to trying to create an environment where other people could build alongside me.',
      'There was a lot to learn about coordination, responsibility, project management and working with people.',
      'It was a different kind of challenge, and I was ready for it.',
      'Then came another unexpected night.',
    ],
    pullQuote: {
      text: 'The intention was never just to collect a team. It was to find people who had that same instinct to create.',
      annotation: 'LUVION — collaborative laboratory founded in Year II.',
    },
  },
  {
    id: 'chapter-09',
    roman: 'IX',
    numberLabel: '09',
    title: 'The Night That Led To Hyderabad',
    shortLabel: 'Hyderabad',
    eraTag: '03:00 AM · Google Agentathon · GWR Event',
    tone: 'human',
    visualKind: 'hyderabad-dispatch',
    lead: "At around 3 AM, I registered for Google's Agentathon.",
    paragraphs: [
      'Somehow, that registration turned into a trip to Hyderabad, another major hackathon experience and participation in an event associated with a Guinness World Record.',
      'This time, I noticed something different about myself.',
      "During my first hackathon, I had been intimidated by everyone else's skills. Now, I could stand among them without feeling that I didn't belong.",
      'I knew there were people better than me. There always would be. But I no longer saw that as a reason to step back.',
      'I had built things, made mistakes, learned from people and accumulated enough experience to recognise that I belonged in the room too.',
      "I didn't need to be the best person there to deserve being there.",
      'That was a significant change.',
      'But while my technical journey was growing, something else was happening internally.',
    ],
    timelineNote: {
      era: '03:00 AM Sign-Up · Hyderabad',
      label: "Google's Agentathon · Guinness World Record Event",
      detail: 'Participated in an event associated with a Guinness World Record — standing calmly among peers without feeling out of place.',
    },
  },
  {
    id: 'chapter-10',
    roman: 'X',
    numberLabel: '10',
    title: 'The Making Of Sakho',
    shortLabel: 'SAKHO115 Emerges',
    eraTag: 'Duality Shift · Alter Ego · Skeleton Form',
    tone: 'dusk',
    visualKind: 'sakho-emergence',
    lead: 'At some point, I realised that my mind was becoming crowded.',
    paragraphs: [
      'Too many interests. Too many skills. Too many projects. Too many things I wanted to pursue at the same time.',
      'I could move between different areas of work, but sometimes that constant switching made it difficult to focus.',
      'I needed a way to organise my ambitions and separate the different approaches I took towards life.',
      'During my exploration, I came across the concept of an alter ego: a deliberately developed identity or mindset that helps someone approach particular situations differently.',
      'I started experimenting with the idea. And I returned to a name from my past.',
      'SAKHO115.',
      'It was the identity I had used during my Discord days.',
      'I began treating Ashok and Sakho as two different expressions of the same person.',
      'Ashok represented the quieter side: studies, family, relationships, ordinary experiences and the peaceful things that make life meaningful.',
      'Sakho represented the builder, the experimenter, the ambitious side that wanted to explore difficult ideas, take creative risks and keep creating.',
      'Different aesthetics. Different working mindsets. Different ways of expressing myself.',
      'Not two separate souls, but two deliberately developed sides of one person.',
      'It became a personal framework that helped me organise my thoughts and approach different situations with more intention.',
      'And slowly, the identity evolved.',
      'I started building more, experimenting more and becoming increasingly involved in things around college. There were professional experiences, unexpected changes, new ambitions and plenty of lessons along the way.',
      'Eventually, Sakho evolved again. Just like a Pokémon. Except this evolution came with a skeleton.',
      'Skeleton Sakho.',
      'A character, a symbol, an aesthetic and a creative identity that brought together the things I enjoyed and the person I was trying to become.',
      "The skeleton, the roses, the blood, the bone-white world and the darker visual language weren't just random design choices. They became a way to give that identity a visual form.",
      'And that is how SAKHO115 became what it is today.',
    ],
    image: {
      src: PART1_ASSETS.artwork.humanWorkspaceScene.src,
      alt: 'Illustrated study desk with crimson rose under glass, headphones, cards, and code',
      caption: 'Where everyday creative obsessions crystallized into Skeleton, Blood & Roses.',
      catalogCode: 'SHIFT // SAKHO115 DESIGN GENESIS',
      aspect: 'wide',
    },
  },
  {
    id: 'chapter-11',
    roman: 'XI',
    numberLabel: '11',
    title: 'Two Worlds, One Story',
    shortLabel: 'Ashok ↔ Sakho',
    eraTag: 'Family · Home · Quiet Life',
    tone: 'obsidian',
    visualKind: 'duality-split',
    lead: "There are still plenty of stories I haven't included here. And then there's Ashok.",
    paragraphs: [
      'Projects, competitions, friendships, failures, strange experiments, sleepless nights and experiences that deserve their own chapters. Some are already part of this archive. Others are still being written.',
      'Ashok is still here.',
      'Studying, spending time with family, making friends, figuring things out and trying to enjoy the ordinary moments.',
      "He doesn't need to turn every day into an achievement. He deserves a peaceful life, too.",
      "I'm grateful to my parents and my sister for being part of this journey. And, as always, the biggest thanks go to my mother.",
      "A lot of what I have been able to explore comes from the support I've received at home.",
      "I don't want the ambition to build something extraordinary to make me forget the ordinary things worth living for.",
      "Perhaps that's why the two identities matter to me.",
      'Ashok can live. Sakho can build.',
      "One doesn't have to disappear for the other to exist.",
      'And perhaps that is what this entire portfolio is trying to communicate: two worlds, different expressions, one unfinished story.',
    ],
    pullQuote: {
      text: 'Ashok can live. Sakho can build.',
      annotation: 'With endless gratitude to my parents, my sister, and especially my mother.',
    },
  },
  {
    id: 'chapter-12',
    roman: 'XII',
    numberLabel: '12',
    title: 'The Unfinished Chapter',
    shortLabel: 'Epilogue',
    eraTag: 'Tomb Guardian · Still Building',
    tone: 'obsidian',
    visualKind: 'unfinished-veil',
    lead: "I don't know where this story ends. I don't even know whether it has a destination.",
    paragraphs: [
      "There are things I still want to learn, places I want to visit, people I want to meet and projects I haven't even imagined yet.",
      "I know there will be failures. There will be people far better than me. There will be ideas that never work and plans that change completely. That's fine.",
      'I no longer need to believe that I have everything figured out. I just need to keep moving, keep learning and keep creating.',
      'Ashok has a life to live. Sakho has a world to build.',
      'And while Ashok continues his quiet journey, Sakho115 has no intention of putting down the tools.',
      'Sakho115 will keep growing, exploring and finding its place among the giants.',
      'Not to destroy them. Not to prove that everyone else was wrong. But to become something worth remembering.',
      'Like a tomb guardian standing watch over something precious.',
      'Protecting Ashok’s peaceful life, while never allowing his dreams to gather dust.',
      'This is not the story of someone who has made it.',
      'This is the story of someone who started with 700 MB of internet, a mobile phone and an unreasonable number of ideas.',
      "And he's still building.",
    ],
  },
];
