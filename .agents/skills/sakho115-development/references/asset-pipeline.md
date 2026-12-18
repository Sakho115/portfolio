# SAKHO115 — Asset Pipeline & Quality Standards

## 1. Directory Organization & Naming
- **`design-system/references/`**: Offline concept boards ONLY (`sakho115-design-system-spec.jpg`, `sakho115-part1-spec.jpg`). **Never** import, display, or crop these into website UI.
- **`public/assets/generated/`**: Bespoke high-resolution WebP assets (with JPEG source backups) using kebab-case names (`skeleton-hero.webp`, `human-sakho-portrait.webp`, `human-music.webp`).
- **`public/assets/intro/`**: Finished cinematic intro video (`skeleton_intro.mp4` HEVC + `skeleton_intro_h264.mp4` universal fallback) and poster/keyframe stills (`intro-poster.jpg`).
- **`public/assets/references/` & `characters/`**: Authenticated personal photography (`sakho-human-portrait.jpg`) and painterly workspace art (`sakho-human-workspace.jpg`).

## 2. Format, Resolution & Transparency Rules
- **Images**: Serve **WebP** (`-quality 88–90`) as primary format:
  - Portraits (`3:4`): `896x1200` (~130–250 KB)
  - Still-life chapters (`4:3`): `1200x900` (~120–170 KB)
  - Widescreen backdrops (`16:9`): `1376x768` (~90–160 KB)
  - Emblems/motifs (`1:1`): `1024x1024` (~100–145 KB)
- **Transparent Assets**: Parchment-overlay illustrations (`skeleton-hero.webp`, `skeleton-crest.webp`, `botanical-roses.webp`, `gothic-arch.webp`) **must** use true `srgba` alpha transparency so no lighter cream square borders appear over textured backgrounds.
- **Vector Diagrams**: Prefer inline SVG (`PersonalPlates.tsx`, `ProjectVisualPlate.tsx`, thorny edge vines) for diagrams and botanical linework—infinitely sharp at ~1–3 KB.

## 3. Character Consistency & Asset Hygiene
- **Human Sakho**: Always match Ashok's likeness (thick wavy dark hair, rectangular glasses, neat mustache and light beard, relaxed knit/casual attire).
- **Skeleton Sakho**: Always match the distressed bone-white hoodie patterned with black thorny vines, crimson roses, ribcage motif, and optional restrained `#38BDF8` blue-flame eye accent.
- **No Unchecked Reuse**: Never paste the same portrait across every section; assign each world chapter and flagship project its own dedicated visual asset or bespoke diagram.

## 4. Video & Future 3D Asset Optimization
- **Intro Video**: Keep `preload="none"` with `poster="/assets/intro/intro-poster.jpg"` so the 12–16 MB video never blocks initial landing paint. Provide dual `<source>` tags (H.264 + HEVC) and a static error fallback.
- **Future 3D Models & Textures**: Use `.glb` with Draco or Meshopt compression (`< 2 MB` target per scene), clamp texture dimensions to `1024x1024` (`512x512` on mobile), and prefer `KTX2` / WebP over uncompressed PNGs.

## 5. Lazy Loading & Registration
- Register every asset in `src/shared/assets/AssetLoader.ts` (`PART1_ASSETS` / manifest) with purpose, placement, aspect ratio, resolution, format, transparency, and world ownership.
- Use `loading="lazy"` on below-the-fold `<img>` tags and `useLazyAsset()` IntersectionObserver for heavy media.
