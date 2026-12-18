# SAKHO115 — Digital Asset Pipeline & File Organization

> **Baseline**: React `18.3.1` · Vite `6.1.0` · TypeScript `5.6.3` · Tailwind CSS `3.4.17`  
> **Primary Objective**: Ensure rich, bespoke visual storytelling without exceeding initial bundle budgets or breaking low-end laptops and mobile connections.

---

## 1. Current Asset Footprint & Existing Issues

### Existing Directory Audit (`public/` & `design-system/`)
- `design-system/references/`: Offline design boards (`sakho115-design-system-spec.jpg`, `sakho115-part1-spec.jpg`). **Must remain offline-only.**
- `public/assets/generated/`: 10 WebP/JPG pairs (`botanical-roses`, `dark-ruins-backdrop`, `gothic-arch`, `human-books`, `human-music`, `human-sakho-portrait`, `skeleton-crest`, `skeleton-hero`, `skeleton-world-portrait`, `transformation-split`).
- `public/assets/intro/`: `skeleton_intro.mp4` (HEVC), `skeleton_intro_h264.mp4`, `intro-poster.jpg`, and 11 storyboard/keyframe stills (`frame-*.jpeg`, `intro-*.jpg`).
- `public/assets/references/` & `public/assets/characters/`: `sakho-human-portrait.jpg`, `sakho-human-reference.jpg`, `sakho-human-workspace.jpg`.
- `public/assets/icons/`: Currently empty directory.
- `public/references/sakho-reference.jpg` & `public/assets/sakho-anime-scene.jpg`: Legacy early reference files (do not move/delete yet without verifying unused references).

### Bugs & Mismatches Found During Audit
1. **Broken Favicon Path**: `index.html` line 5 references `/assets/generated/skeleton-crest.png`, which **does not exist** (`skeleton-crest.webp` and `skeleton-crest.jpg` exist, not `.png`).
2. **Manifest Conflict**: `design-system/ASSET_MANIFEST.md` documents `skeletonCrest` and `botanicalRoses` as `900x900` with `mix-blend-multiply` over `#F9F4E9`, whereas `src/shared/assets/AssetLoader.ts` documents them as `1024x1024` with `WebP (RGBA) transparent: true`. Standardize strictly on true RGBA WebP (`srgba`) going forward.
3. **Duplicate `useLazyAsset` File**: `src/shared/assets/useLazyAsset.ts` is a 1-line re-export stub duplicating `AssetLoader.ts`. Keep `AssetLoader.ts` as the single canonical asset registry and loader.

---

## 2. Target `public/assets/` Directory Structure

Preserve all existing working paths (do **not** break `PART1_ASSETS` links during planning/asset prep), and organize all newly supplied cinematic, texture, shader, project, and audio assets under this target structure:

```text
public/assets/
├── characters/                  # Master Human & Skeleton Sakho cutouts, poses & turntable sheets
│   ├── human/                   # e.g., human-sakho-master-sheet.png, human-sakho-guitar-desktop.webp
│   └── skeleton/                # e.g., skeleton-sakho-master-sheet.png, skeleton-sakho-throne-desktop.webp
├── human-world/                 # Part 2 layered scenes, hobby cutouts & editorial illustrations
│   └── mobile/                  # Optional cropped/downscaled <= 800px variants
├── skeleton-world/              # Part 3 gothic ruins, ash/smoke layers, Convergence Part 4 visuals
│   └── mobile/
├── projects/                    # Bespoke visual plates for ARC-01 through ARC-12
├── transitions/                 # Dissolve masks, human-to-skeleton rift alphas, rose petal sprite sheets
├── textures/                    # Tileable noise maps, parchment grain, dark marble, displacement/roughness maps
├── models/                      # Future Draco/Meshopt compressed .glb 3D assets (< 2 MB each, optional)
├── intro/                       # Existing intro video streams + poster (skeleton_intro.mp4, _h264.mp4)
├── audio/                       # Future subtle ambient loops & micro-interaction stems (.webm / .mp3)
├── generated/                   # Existing Part 1-2 generated WebPs (kept in place for backward compatibility)
└── references/                  # Authenticated personal photography
```

---

## 3. Naming Conventions

Every new asset placed in `public/assets/` **must** follow strict lowercase `kebab-case` naming:

`<category>-<subject>-<variant>-<device>.<ext>`

### Approved Examples
- `human-sakho-master-sheet.png` (archival master reference)
- `human-sakho-guitar-desktop.webp` / `human-sakho-guitar-mobile.webp`
- `skeleton-sakho-fullbody-transparent.webp`
- `transition-human-to-skeleton-mask.webp`
- `texture-crimson-ink-displacement.webp`
- `project-arc01-blackwall-monolith.webp`
- `project-arc02-trace-graph.webp`

### Prohibited Naming
- No spaces, uppercase letters, timestamps, or generic names (`final_v2_REAL.png`, `image (1).jpg`, `untitled.webp`).

---

## 4. File Format, Resolution & Compression Rules

| Asset Class | Primary Web Format | Fallback / Source | Target Resolution | Quality / Compression Target | Max File Size |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero / Editorial Portraits (`3:4`, `4:5`)** | WebP | JPEG (optional) | `896×1200` (desktop), `600×800` (mobile) | WebP `-q 85–88` | `<= 220 KB` |
| **Widescreen Scenes / Backdrops (`16:9`)** | WebP (or AVIF) | JPEG | `1440×810` or `1376×768` (`960×540` mobile) | WebP `-q 82–85` | `<= 250 KB` |
| **Transparent Cutouts (Roses, Skulls, Characters)** | WebP (`srgba` alpha) | PNG source kept offline | `1024×1024` or `896×1200` | WebP `-q 88 -alpha_q 95` | `<= 200 KB` |
| **Project Archive Plates (`16:9`)** | WebP or Inline SVG | SVG preferred for diagrams | `1280×720` (raster) / Infinite (SVG) | WebP `-q 85` (raster) / SVGO (SVG) | `<= 160 KB` (WebP) / `<= 15 KB` (SVG) |
| **Shader Noise / Dissolve / Displacement Maps** | WebP (grayscale/linear) or PNG-8 | Single-channel PNG | `256×256` or `512×512` tileable | Lossless or `-q 92` (avoid compression artifacts in normal/displacement maps) | `<= 60 KB` |
| **3D Textures (Diffuse / Roughness)** | KTX2 (BasisU) or WebP | PNG offline | `1024×1024` desktop, `512×512` mobile | Power-of-two dimensions (`512`, `1024`) | `<= 300 KB` |
| **3D Models** | `.glb` (Draco / Meshopt) | `.blend` offline | `< 25,000` triangles per hero mesh | Draco quantization + merged materials | `<= 1.5 MB` |
| **Cinematic Video** | `.mp4` (H.264 + HEVC dual `<source>`) | Static poster `.jpg` | `1440×810` @ 30–60fps (`720p` mobile alt optional) | 2-pass VBR `CRF 23–25` | `<= 15 MB` (`preload="none"`) |

---

## 5. Transparency & Layer Separation Rules

1. **No Light-Square Halos**: Any cutout placed atop `#F9F4E9` parchment or `#0B0B0B` obsidian **must** be exported with clean feathered `srgba` alpha transparency—never opaque cream/black rectangles blended only with CSS `mix-blend-mode`.
2. **Depth Layering Standard (2.5D Parallax & Scroll Choreography)**:
   - **Layer 0 (Background Plate)**: Atmosphere, ruins, sky, or paper base (matte/opaque).
   - **Layer 1 (Midground Subject)**: Character figure or architectural monument (transparent cutout or isolated mesh).
   - **Layer 2 (Foreground Framing)**: Hanging thorns, crimson rose stems, subtle ash/dust drift (transparent alpha, subtle blur/scale depth).

---

## 6. Loading, Preloading & Caching Strategy

1. **Critical Path Protection (`Landing`)**:
   - Initial JS bundle target remains `<= 150 KB` gzip. **Never** bundle Three.js, Rapier WASM, Theatre.js, or GSAP into the entry chunk unless needed immediately; code-split Worlds and 3D scenes via `React.lazy`.
   - `skeleton_intro.mp4` **must** keep `preload="none"` + lightweight JPEG poster so the landing screen achieves First Contentful Paint in `< 1.2s`.
2. **Predictive Idle Preloading (`AssetLoader.ts`)**:
   - Once Landing settles, preload `transformation-split.webp`, `human-sakho-portrait.webp`, and `skeleton-world-portrait.webp` during browser idle time (`requestIdleCallback`) so the Part 1C → 1D transition feels instantaneous.
   - Defer Part 2 hobby imagery (`human-music.webp`, `human-books.webp`, etc.) and Part 3 project plates (`project-arc*.webp`) until their World layout chunk mounts, then hydrate below-the-fold frames using `useLazyAsset` (`rootMargin: '200px'`).
3. **WebGL Texture & Memory Disposal**:
   - Every `THREE.Texture`, `BufferGeometry`, `ShaderMaterial`, and `WebGLRenderTarget` allocated in a lazy `<Canvas>` **must** explicitly invoke `.dispose()` in a React `useEffect` cleanup on world switch or unmount.
4. **Asset Registration Rule**:
   - Every newly supplied file in `public/assets/` must be registered in a typed manifest inside `src/shared/assets/AssetLoader.ts` (extending `PART1_ASSETS` with `PART2_ASSETS`, `PART3_ASSETS`, `TRANSITION_ASSETS`, and `TEXTURE_ASSETS`), documenting `src`, `mobileSrc`, `resolution`, `transparent`, and `world`.
5. **Versioning / Cache Busting**:
   - Static files in `public/` bypass Vite's content-hashed asset pipeline. For assets that receive major visual revisions post-deployment, append `?v=2` query parameters in `AssetLoader.ts` or bump versioned filenames (`-v2.webp`).
