# SAKHO115 — Project Architecture Reference

## 1. Project Framework & Build Stack
- **UI Runtime**: React `18.3.1` + React DOM `18.3.1`
- **Language**: TypeScript `5.6.3` (strict mode, `@/*` and `@design-system/*` aliases)
- **Bundler**: Vite `6.1.0` (`@vitejs/plugin-react`), manual chunking (`vendor`, `lucide`) + `React.lazy` route splitting per World
- **Styling**: Tailwind CSS `3.4.17` (`darkMode: 'class'`) + custom CSS variables in `src/styles.css`
- **Offline Video Composition**: Remotion `4.0.547` (`src/remotion/`) kept isolated from runtime app bundle

## 2. Directory Structure
```text
/home/focus/sakho/skeleton/
├── .agents/skills/                 # SAKHO115 Agent Skills & Reference Knowledge Base
├── design-system/                  # Canonical tokens, ASSET_MANIFEST.md, DESIGN_SYSTEM.md, offline references/
├── public/assets/                  # Served static assets (generated/, intro/, references/, characters/)
├── src/
│   ├── App.tsx                     # Root provider stack + EntranceSection mount
│   ├── styles.css                  # CSS variables, parchment grain, gothic CTA, keyframes, reduced-motion
│   ├── shared/                     # Cross-world reusable systems (never duplicated in parts/)
│   │   ├── a11y/                   # AccessibilityContext (prefers-reduced-motion, highContrast)
│   │   ├── assets/                 # AssetLoader (PART1_ASSETS registry, preloadImage, useLazyAsset)
│   │   ├── intro/                  # IntroController (stage state machine & hash sync) + VideoController
│   │   ├── motion/                 # MotionSystem (LANDING_REVEAL_DELAYS, getRevealStyle, useParallax)
│   │   ├── navigation/             # Global shared Navigation primitive
│   │   ├── responsive/             # useResponsive (mobile, tablet, desktop, wide)
│   │   ├── transitions/            # TransitionEngine (human-to-skeleton, enter-human, enter-skeleton, world-switch)
│   │   ├── ui/                     # Button, EditorialSection, cn()
│   │   └── world/                  # WorldModeController, WorldSwitcher, WorldToggle
│   ├── parts/                      # Four independent, modular experience parts
│   │   ├── part1-entrance/         # EntranceLanding, BrandReveal, IntroVideo, IntroControls, SkipIntro, WorldSelection, WorldCard
│   │   ├── part2-human/            # HumanWorldLayout, HumanWorldNavigation, data/, components/, sections/ (6 chapters)
│   │   ├── part3-skeleton/         # SkeletonWorldLayout, SkeletonWorldNavigation, data/, components/, sections/ (7 archives)
│   │   └── part4-connection/       # ConnectionSection placeholder (ready for Part 4)
│   └── remotion/                   # Offline Remotion intro composition
```

## 3. Shared Systems & State Architecture
- **World State (`WorldModeController`)**: Persists `mode` (`'human' | 'skeleton'`) and `selectedWorld` in `localStorage` (`sakho115_world_mode`, `sakho115_selected_world`), toggling `.human-world` and `.dark.skeleton-world` on `document.documentElement`.
- **Stage & Hash Routing (`IntroController`)**: Coordinates `landing` (`#/`) → `video` (`#/intro`) → `world-selection` (`#/choose-world`) → `world-active` (`#/world/human` or `#/world/skeleton`).
- **Transitions (`TransitionEngine`)**: Decoupled overlay provider executing `ink-spread` → `morph` → `settle` callbacks (`onMidpoint` swaps underlying route/world invisibly mid-transition).
- **Content Separation**: Part 2 (`humanContent.ts`) and Part 3 (`skeletonContent.ts`) isolate all copy, project dossiers, and editable placeholders from UI components.

## 4. 3D Architecture Policy (Future / Part 4)
- Any future Three.js / R3F scene must live in its own lazy-loaded module (`React.lazy` + `Suspense`), read world/transition state without causing 60fps React re-renders, clamp DPR (`[1, 1.5]`), dispose GPU resources on unmount, and provide a static WebP/SVG fallback when WebGL is unavailable or `prefers-reduced-motion` is enabled.

## 5. Performance, Responsive & Accessibility Strategy
- **Performance**: Part 2 (`~10.3 kB` gzip) and Part 3 (`~14.2 kB` gzip) load on demand; `skeleton_intro.mp4` uses `preload="none"`; animations target `transform` and `opacity` only.
- **Responsive**: `useResponsive` + Tailwind breakpoints (`< 768px` mobile, `768–1023px` tablet, `>= 1024px` desktop); `useParallax` auto-disables below `1024px`.
- **Accessibility**: Semantic landmarks, `<button>` controls, `aria-expanded`, `role="dialog"` with `Escape` close, `focus-visible` crimson rings, and strict `prefers-reduced-motion` bypasses.
