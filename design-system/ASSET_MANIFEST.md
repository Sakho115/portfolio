# SAKHO115 — Master Asset Manifest

> **Identity Governance**: Canonical user-supplied master reference sheets live offline in `design-system/references/` and are never cropped into UI. Runtime hero cutouts preserving exact facial identity and approved Skeleton hoodie details live in `public/assets/characters/`.

## 1. Offline Canonical Master Sheets (`design-system/references/`)
| File | ID | Dimensions | Purpose |
| :--- | :--- | :--- | :--- |
| `design-system/references/hs-001-human-master-sheet.jpg` | `HS-001` | `1024×682` (RGB JPEG) | Human Sakho canonical master sheet (face, glasses, hair, outfit palette & hobbies) |
| `design-system/references/sk-001-skeleton-master-sheet.jpg` | `SK-001` | `1024×682` (RGB JPEG) | Skeleton Sakho canonical master sheet (skull proportions, hoodie, vines, roses, blue flame) |
| `design-system/references/sk-002-checkerboard-ref.jpg` | `SK-002` Ref | `682×1024` (RGB JPEG) | Checkerboard matte reference export used cleanly for perimeter fringe verification |
| `design-system/references/sakho115-design-system-spec.jpg` | Spec v1.0 | `1024×682` (RGB JPEG) | Primary visual design board |
| `design-system/references/sakho115-part1-spec.jpg` | Part 1 Spec | `1024×576` (RGB JPEG) | Entrance & UI flow design board |

## 2. Active Runtime Assets (`public/assets/`)
| Asset Key (`PART1_ASSETS`) | File Path (`public/...`) | Dimensions & Format | Transparency | Experience Placement |
| :--- | :--- | :--- | :--- | :--- |
| `introVideo` | `/assets/intro/skeleton_intro.mp4` (+ `_h264.mp4`) | `1440×810` @ 60fps MP4 | Opaque | Part 1 Stage 4 full-viewport (`100vw×100vh`) playerless intro |
| `introPoster` | `/assets/intro/intro-poster.jpg` | `1440×810` JPEG | Opaque | Autoplay-blocked / loading poster fallback |
| `hs002HumanHero` | `/assets/characters/human/hs-002-human-hero.webp` (+ `.png` orig) | `682×1024` WebP / PNG | True `RGBA` | Part 1D Human World Card + Part 2 `HumanHome` sunlit portrait |
| `sk002SkeletonHero` | `/assets/characters/skeleton/sk-002-skeleton-hero.webp` | `682×1024` WebP | True `RGBA` | Part 1A Entrance Landing, Part 1D Skeleton Card, Part 3 `SkeletonHome` |
| `sk002SkeletonHeroBlack` | `/assets/characters/skeleton/sk-002-skeleton-hero-black.jpg` | `682×1024` JPEG | Opaque `#000000` | Preserved original approved Skeleton Hero asset |
| `humanPhotoBooth` | `/assets/references/sakho-human-portrait.jpg` | `930×1024` JPEG | Opaque | Authentic canonical photograph (`AboutMe`) |
| `humanWorkspaceScene` | `/assets/characters/sakho-human-workspace.jpg` | `1376×768` JPEG | Opaque | Part 2 `CreativeGallery` featured scene |
| `skeletonCrest` | `/assets/generated/skeleton-crest.webp` (+ `.jpg`) | `1024×1024` WebP | True `RGBA` | Favicon & Part 1A `BrandReveal` emblem |
| `gothicArch` | `/assets/generated/gothic-arch.webp` (+ `.jpg`) | `896×1200` WebP | True `RGBA` | Part 1A Entrance Landing architectural depth plane |
| `botanicalRoses` | `/assets/generated/botanical-roses.webp` (+ `.jpg`) | `1024×1024` WebP | True `RGBA` | Part 1A Entrance & Part 2 `HumanHome` rose overlay |
| `darkRuinsBackdrop` | `/assets/generated/dark-ruins-backdrop.webp` (+ `.jpg`) | `1376×768` WebP | Opaque | Part 1D `WorldSelection` & Part 3 `SkeletonHome` cathedral ruins |
| `transformationSplit` | `/assets/generated/transformation-split.webp` (+ `.jpg`) | `1376×768` WebP | Opaque | `LOW` / `MOBILE` CSS transition fallback image |
| `humanMusicStill` | `/assets/generated/human-music.webp` (+ `.jpg`) | `1200×896` WebP | Opaque | Part 2 `MyWorld` Music chapter |
| `humanBooksStill` | `/assets/generated/human-books.webp` (+ `.jpg`) | `1200×896` WebP | Opaque | Part 2 `MyWorld` Books chapter |

## 3. Documented Unsupplied Assets (Handled Gracefully Without Fabrication)
- **Project Artwork (`PR-001`–`PR-012`) & Hobby Photography (`HW-003` Drawing, `HW-004` Cardistry, `HW-006` Gaming)**: Styled using custom interactive architectural SVGs (`ProjectVisualPlate.tsx` interactive Blackwall containment & TRACE graph diagrams) and interactive `@react-spring/web` spring cards (`PersonalPlates.tsx`) until bespoke raster renders are supplied.
- **Duplicate Legacy Files Noted** (preserved untouched per non-destructive baseline rules): `public/assets/references/sakho-human-reference.jpg` and `public/references/sakho-reference.jpg` match `sakho-human-portrait.jpg` (`360,761 B`).
