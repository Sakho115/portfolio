# SAKHO115 — Cinematic Experience Architecture & Engineering Plan

> **Project**: **SAKHO115 — Skeleton, Blood & Roses**  
> **Scope**: Full technical & creative engineering blueprint covering codebase audit, skills governance, installed library responsibility matrix, Parts 1–4 cinematic strategy, effects inventory, adaptive performance tiers, and accessibility standards.  
> **Current Baseline**: React `18.3.1` · TypeScript `5.9.3` (compiled) / `^5.6.3` (`package.json`) · Vite `6.4.6` · Tailwind CSS `3.4.19`.

---

## 1. Comprehensive Current Project Audit

### 1.1 Project Structure & Routing State
- **Root Mount (`src/App.tsx`)**: Wraps `EntranceSection` inside `AccessibilityProvider` → `WorldModeControllerProvider` → `TransitionEngineProvider` → `IntroControllerProvider`, alongside `WorldTransitionOverlay`.
- **Hash-Based Stage Machine (`src/shared/intro/IntroController.tsx`)**: Manages `landing` (`#/`), `video` (`#/intro`), `world-selection` (`#/choose-world`), and `world-active` (`#/world/human` or `#/world/skeleton`).
- **Four Part Modules (`src/parts/`)**:
  - **Part 1 (`part1-entrance/`)**: `EntranceLanding.tsx`, `BrandReveal.tsx`, `IntroVideo.tsx`, `IntroControls.tsx`, `SkipIntro.tsx`, `WorldSelection.tsx`, `WorldCard.tsx`. Functionally complete as an interactive 2D CSS-driven flow.
  - **Part 2 (`part2-human/`)**: Lazy-loaded (`~10.3 kB` gzip). Six complete editorial chapters (`HumanHome`, `AboutMe`, `MyWorld`, `CreativeGallery`, `Journal`, `Philosophy`) driven by structured data in `data/humanContent.ts`. Visually restrained and readable, but relies largely on static layouts and inline SVG plates (`PersonalPlates.tsx`) for Drawing, Cardistry, Gaming, and Curiosities.
  - **Part 3 (`part3-skeleton/`)**: Lazy-loaded (`~14.2 kB` gzip). Six structured technical sections (`SkeletonHome`, `ProjectArchive`, `EngineeringDomains`, `TechnicalSkills`, `ExperienceTimeline`, `ResearchArchive`) plus `ProjectDetailModal`. All 12 project archive slots (`ARC-01` BLACKWALL through `ARC-12`) use inline geometric SVG diagrams (`ProjectVisualPlate.tsx`)—none have custom bespoke dark-romantic/technical artwork or interactive depth yet.
  - **Part 4 (`part4-connection/`)**: Contains only `ConnectionSection.tsx`—a generic unmounted contact form stub that uses **stale legacy typography classes** (`font-cinzel`, `font-playfair`, `font-inter` instead of `tailwind.config.js`'s `font-editorial`, `font-ui`, `font-logo`). It is currently disconnected from `App.tsx`, `EntranceSection.tsx`, `HumanWorldLayout.tsx`, and `SkeletonWorldLayout.tsx`.

### 1.2 Shared Systems & Motion Audit (`src/shared/`)
| System | Current Implementation | Status | Verdict & Action |
| :--- | :--- | :--- | :--- |
| `WorldModeController.tsx` | Context + `localStorage` toggling `.human-world` / `.dark.skeleton-world` on `<html>` | Working | **Preserve & Bridge**: Keep as canonical world source; optionally bridge state into Zustand for 60fps WebGL `useFrame` reads without React re-renders. |
| `IntroController.tsx` & `VideoController.ts` | Manages intro stages, hash sync, HTML5 `<video>` play/pause/mute/seek/skip/fallback | Working | **Preserve & Extend**: Connect future audio-ducking or post-video WebGL/GSAP transition triggers. |
| `MotionSystem.ts` | CSS timing constants (`LANDING_REVEAL_DELAYS`), `getRevealStyle()`, and `useParallax()` | Partially Flawed | **Refactor**: `useParallax` calls React `useState` on `pointermove`, forcing component tree re-renders on desktop pointer movement. Replace internal DOM updates with GSAP `quickTo` or `MotionValue` / CSS vars. |
| `TransitionEngine.tsx` | `setTimeout`-driven CSS opacity + floating `<span>` petals + `transformationSplit` image | Basic / Visual Gap | **Upgrade**: Replace timer-orchestrated CSS overlay with GSAP timelines + custom GLSL crimson-ink/rift dissolve canvas (keeping CSS fade as Tier-3/Reduced-Motion fallback). |
| `WorldTransitionOverlay.tsx` | Separate CSS radial pulse triggered only by legacy `WorldToggle` | Redundant | **Consolidate**: Unify header switches cleanly inside `TransitionEngine`. |
| `Navigation.tsx` & `WorldToggle.tsx` | Legacy root header & pill toggle (`WorldContext.tsx` re-export) | Unused / Superseded | **Retire/Clean in Later Refactor**: `HumanWorldNavigation` and `SkeletonWorldNavigation` + `WorldSwitcher` superseded them. |
| `EditorialSection.tsx` | `IntersectionObserver` CSS reveal wrapper | Working | **Preserve / Complement**: Keep for standard content; reserve GSAP `ScrollTrigger` for flagship narrative sequences. |
| `AssetLoader.ts` & `useLazyAsset.ts` | `PART1_ASSETS` registry + `IntersectionObserver` hook | Duplicate Stub | **Extend**: Consolidate `useLazyAsset.ts` into `AssetLoader.ts` and register Part 2/3/4/Texture/Transition assets. |
| `AccessibilityContext.tsx` & `useResponsive.ts` | Media query listeners for `prefers-reduced-motion` and breakpoints | Working | **Preserve**: Essential foundation for all adaptive tiers. |

### 1.3 Existing Bugs & Gaps Discovered
1. **Missing Favicon File**: `index.html` line 5 points to `/assets/generated/skeleton-crest.png`, which does not exist on disk (only `.webp` and `.jpg` exist).
2. **Part 4 Disconnected & Typography Drift**: `ConnectionSection.tsx` is never rendered in either world and uses legacy non-existent font classes (`font-cinzel`, `font-playfair`, `font-inter`).
3. **Mouse-Move React Re-renders**: `useParallax` in `MotionSystem.ts` triggers `setOffset` React state updates on mouse move across `EntranceLanding`, `WorldSelection`, `HumanHome`, and `SkeletonHome`.
4. **Placeholder Imagery Reuse in Part 2**: `creativeGalleryItems` in `humanContent.ts` reuses `humanBooksStill` and `humanMusicStill` for placeholder gallery entries, and chapters III–VI rely solely on small SVG plates.
5. **Skill Reference Staleness**: `.agents/skills/sakho115-development/references/library-catalog.md` and `dependency-strategy.md` still state "None of the 15 modules are installed yet", though all 15 are now in `package.json`; furthermore `.agents/skills/sakho115-development/SKILL.md` does not exist (only `references/*.md` exist).

---

## 2. Specialized Development Skills Audit (`.agents/skills/`)

All 7 active skills contain compliant YAML frontmatter and clear activation criteria. Notice that `.agents/skills/sakho115-development/` holds the 5 reference guides without a parent `SKILL.md`.

| Skill | Expertise & Scope | Key Rules, Constraints & Recommendations | Upcoming Phase Application |
| :--- | :--- | :--- | :--- |
| **`gothic-art-direction`** | Visual director for *Skeleton, Blood & Roses*. | Enforces dual palette (`#F9F4E9` vs `#0B0B0B`, rare `#38BDF8` blue flame), strict 5-font role separation, 9-step pre-UI workflow, character likeness rules, and bans cyberpunk/neon/AI gradients/cropped concept boards. | Governs every new asset brief, World composition, and Part 4 convergence aesthetic. |
| **`cinematic-motion-director`** | Sequenced timelines, scroll choreography, micro-motion. | Owns GSAP + `ScrollTrigger` (timelines/scroll), `motion` (React UI mount/unmount), `@react-spring/web` (physics), `lenis` (synced via `gsap.ticker`). Animates `transform` & `opacity` only; requires `gsap.context()` cleanup and reduced-motion swaps. | Orchestrates Landing → Video → Transformation morph, Part 2/3 scroll chapters, and Part 4 culmination. |
| **`threejs-scene-architect`** | Spatial WebGL scenes with Three.js, R3F & Drei. | Pins `@react-three/fiber@^8` & `@react-three/drei@^9` for React 18. Mandates isolated `scene/` modules, `React.lazy` + `<Suspense>` fallbacks, DPR clamping `[1, 1.5]`, `InstancedMesh`, zero `setState` in `useFrame`, and explicit `.dispose()`. | Architects optional atmospheric depth portals, Part 4 Dual-Identity Equilibrium centerpiece, and 3D rose/monolith views where justified. |
| **`shader-effects-engineer`** | Custom GLSL vertex/fragment shaders. | Defines signature effects (Crimson Ink Dissolve, Human → Skeleton Rift, Moonlight Distortion, Smoke/Blue-Flame Wisps). Mandates typed uniforms, `<= 2–3` FBM octaves on mobile, pre-baked `256x256` noise textures, and CSS/WebP fallbacks. | Powers the Part 1C / WorldSwitcher Human ↔ Skeleton dissolve shader and subtle atmospheric vignettes. |
| **`webgl-performance-engineer`** | GPU/CPU/Memory & bundle governance. | Sets hard targets: `<= 150 KB` initial gzip JS, `< 30` mobile / `< 60` desktop draw calls, `<= 1024px` textures (`512px` mobile), `<= 20–40` mobile particles, no `EffectComposer` on mobile/low-tier, `frameloop="demand"` off-screen. | Audits every Phase before coding; enforces 4-tier quality degradation (`HIGH`, `MEDIUM`, `LOW`, `MOBILE`). |
| **`immersive-interaction-architect`** | Tactile, accessible interactive systems. | Separates Human (editorial inspection, margins) vs. Skeleton (analytical dossiers, domain cross-links) feel. Forbids clickable `<div>`s, enforces `focus-visible` crimson rings, `Escape` modal dismissal, and disables hover-only traps on touch devices. | Designs Cardistry interactions, Book/Archive inspection, interactive World Switcher, and Part 4 communication controls. |
| **`frontend-architecture-quality`** | Code integrity, modularity & QA verification. | Protects `src/shared/` against duplicate controllers; enforces typed `data/*.ts` separation; forbids fabricated metrics/storytelling; requires `npm run build` (`tsc`) and desktop (`1440x900`) + mobile (`390x844`) zero-overflow, zero-console-error QA. | Guards every commit across Phases 1–9. |

---

## 3. Installed Library Ecosystem Audit (`package.json` & `npm ls`)

All 15 requested ecosystems are now installed in `package.json`, and `npm run build` (`tsc && vite build`) compiles cleanly with 0 TypeScript errors and zero bundle leakage into the landing chunk (`index.js` remains `22.36 kB` gzip because none of the new libraries are statically imported yet).

### Resolved Versions & Compatibility Assessment
| Package | Installed Version | Compatibility & Risk Notes |
| :--- | :--- | :--- |
| `react` / `react-dom` | `18.3.1` | Core UI baseline. |
| `three` / `@types/three` | `0.187.0` | **Watchpoint**: Very new Three.js minor release (`r187`). Some internal `@react-three/drei@9.122.0` helpers (like `stats-gl` which peers `0.170.0`) or deprecated Three chunks may behave differently. Smoke-test each Drei helper before shipping. |
| `@react-three/fiber` | `8.18.0` | Correctly pinned to v8 for React 18. |
| `@react-three/drei` | `9.122.0` | Correctly pinned to v9 for R3F v8. |
| `@react-three/postprocessing` | `2.19.1` | Correctly pinned to v2 (`postprocessing@6.39.6`). Reserve strictly for Desktop `HIGH` tier. |
| `@react-three/rapier` | `1.5.0` | Correctly pinned to v1 for R3F v8. Downloads a `~1.5 MB` WASM payload—**exclude from initial bundle and mobile tiers**. |
| `gsap` | `3.15.1` | Includes `ScrollTrigger`. Zero React version lock conflicts. |
| `motion` | `14.14.0` | React 18 compatible. Prefer `LazyMotion` (`domAnimation`) to trim bundle footprint. |
| `@react-spring/web` & `@react-three/spring` (`@react-spring/three`) | `10.1.2` | Note: `@react-three/drei` internally nests `@react-spring/three@9.7.5` alongside top-level `10.1.2`. Avoid importing `@react-spring/three` heavily unless physics springs inside R3F are essential; prefer ref-mutated `useFrame` damping (`maath/easing`) to avoid two spring bundles. |
| `@theatre/core` & `@theatre/r3f` | `0.7.2` | Compatible with R3F `^8.13.6`. Note: `@theatre/studio` is an optional peer dependency (not installed)—only needed if visual keyframe editing UI is launched in dev. |
| `lenis` | `1.3.29` | Lightweight (`~5 KB` gzip). Must disable under `prefers-reduced-motion`. |
| `@14islands/r3f-scroll-rig` | `8.15.0` | Compatible with R3F v8 / Drei v9. **High architectural coupling**—only use if shared DOM-synced WebGL viewport tracking is strictly adopted across a whole World; otherwise GSAP `ScrollTrigger` + localized `<Canvas>` is cleaner and lighter. |
| `@rive-app/react-canvas` | `4.41.0` | Installed correctly (replacing nonexistent `@rive-app/react`). Loads Rive WASM; reserve for interactive state-machine emblems (e.g., blooming rose/crest). |
| `lottie-react` | `3.1.2` | Heavy `lottie-web` runtime (`~60 KB` gzip). Avoid if inline SVG + CSS/GSAP suffices. |
| `zustand` | `5.1.0` | Fully compatible with React 18 (`useSyncExternalStore`). Ideal 1 KB bridge for transient WebGL/shader state. |

> **Offline Note**: `npm audit --omit=dev` could not reach `registry.npmjs.org` from the offline environment (`EAI_AGAIN`); run an audit check in a networked CI/dev shell prior to final deployment.

---

## 4. Technology Responsibility Matrix (Anti-Chaos Rules)

To prevent overlapping libraries fighting over the same DOM node or frame loop, every technology has a strict lane:

| Technology | Ideal Role | Use in SAKHO115 | Do NOT Use For | Potential Conflict & Rule |
| :--- | :--- | :--- | :--- | :--- |
| **CSS / Tailwind + `MotionSystem`** | Base styling, token shifts, lightweight hover/focus, reduced-motion defaults | Global theme cross-fade (`600ms`), button sheen, simple SVG stroke hovers | Multi-stage staggered choreography or scroll-scrubbed timelines | Never run CSS `transition` on an element actively animated by GSAP or `motion`. |
| **GSAP (`gsap`)** | Master timeline sequencer | Landing 9-step choreography, Human → Skeleton transition timeline, fast pointer `gsap.quickTo` | Simple CSS hover borders or React modal unmount transitions | Wrap every React mount in `gsap.context()` / `useGSAP()` to avoid StrictMode double-triggers. |
| **GSAP `ScrollTrigger`** | Scroll-linked timelines & pinning | Part 2 narrative chapter reveals, Part 3 technical architecture scroll steps, scrubbed shader `uProgress` | Continuous physics-driven scroll smoothing (use Lenis) or 100% static sections (`EditorialSection`) | Disable `pin: true` on `< 1024px` mobile and `prefers-reduced-motion`. |
| **Motion (`motion`)** | Declarative React state & layout transitions | `ProjectDetailModal`, Gallery Lightbox `AnimatePresence`, category filter `layoutId` pills, mobile drawer | Heavy 3D render loops or multi-step entrance timelines | Do not apply `motion` transforms on containers controlled by GSAP `ScrollTrigger`. |
| **React Spring** (`@react-spring/web`) | Continuous velocity-preserving pointer physics | Part 2 Cardistry card fan spring dispersion, tactile portrait card tilt | Sequenced page intros or modal fades | Keep scoped strictly to tactile pointer/drag cards; avoid `@react-spring/three` duplication where `useFrame` lerp suffices. |
| **Lenis (`lenis`)** | Smooth inertia scroll normalization | Smooth vertical glide inside Part 2 (editorial) & Part 3 (archive) on desktop mouse/trackpad | Mobile touch scrolling (`smoothTouch: false`), reduced motion, or locked modals | Must bind via `gsap.ticker.add(...)` + `lenis.on('scroll', ScrollTrigger.update)` and strip `scroll-behavior: smooth` on `<html>` when active. |
| **Three.js + R3F (`@react-three/fiber`)** | Isolated declarative WebGL 3D & shader stages | Lazy-loaded Human ↔ Skeleton GLSL dissolve canvas, Part 4 Convergence centerpiece, optional Skeleton hero depth stage | Standard 2D typography, cards, forms, or landing critical path | **Never** import in initial bundle; **never** call `setState` in `useFrame`. |
| **Drei (`@react-three/drei`)** | Curated R3F helpers | `useGLTF`, `useTexture`, `useDetectGPU`, `Environment` (`Lightformer`), `Float` (sparingly) | Heavy runtime text if DOM HTML suffices, unbounded `<Sparkles>` | Verify all used exports against `three@0.187.0`. |
| **Postprocessing** | Screen-space optical finishing | Subtle selective `Bloom` (`toneMapped={false}`) on `#38BDF8` blue-flame ember & crimson seam | Full-screen blur/bloom on mobile or low-end integrated GPUs | Gated strictly behind `tier === 'HIGH'`. |
| **GLSL Shaders** | Custom pixel/vertex visual alchemy | Crimson ink spread, human-to-skeleton rift, subtle parchment/moonlight noise distortion | Replacing simple CSS radial gradients | Pre-bake heavy noise into `256x256` textures (`TX-003`); bound fragment octaves `<= 3`. |
| **Theatre.js** | Authored keyframe camera choreography | **Reserved strictly** if Part 4 gets an authored multi-beat 3D camera flythrough | Standard DOM scroll or UI interactions | Keep studio tooling out of production bundles. |
| **R3F Scroll Rig** | Unified single-canvas DOM-to-WebGL sync | **Reserved/Avoid by default**: Prefer localized lazy `<Canvas>` + GSAP `ScrollTrigger` unless full-page persistent WebGL becomes essential | Initial architecture (adds tight DOM coupling) | Conflicts with independent Part 2 / Part 3 lazy code-splitting if mounted globally. |
| **Rive (`@rive-app/react-canvas`)** | State-machine interactive vector art | Optional interactive `Skeleton Crest` / blooming rose emblem responding to hover/world state | Static icons (`lucide-react`) or complex raster illustrations | Only load when user interacts or crest enters view; keep `.riv` file `< 100 KB`. |
| **Lottie (`lottie-react`)** | Pre-authored timeline vector JSON | **Avoid unless supplied a specific After Effects export**—CSS/GSAP SVG is ~50 KB lighter | Simple spinners, borders, or botanical lines | Prefer GSAP + inline SVG over `lottie-web`. |
| **Rapier (`@react-three/rapier`)** | Rigid-body 3D physics | **Optional Desktop `HIGH` experiment only** (e.g., interactive scattering playing cards or falling rose petals in an optional playground) | Core navigation, transitions, or mobile | `~1.5 MB` WASM cost—never required for core portfolio flow. |
| **Zustand (`zustand`)** | Transient high-frequency shared store | Syncing `worldMode`, `transitionProgress`, `scrollVelocity`, `qualityTier`, and `audioMuted` between DOM, GSAP, and R3F `useFrame` | Replacing existing React `Context` APIs where low-frequency state works fine | Read via `useStore.getState()` inside `useFrame` to ensure zero React re-renders. |

---

## 5. Complete Cinematic Experience Design (Parts 1–4)

### PART 1 — THE ENTRANCE & IDENTITY (`#/`, `#/intro`, `#/choose-world`)
- **Opening Visual & Atmosphere**: Bone-white parchment (`#F9F4E9`) framed by hairline sand borders (`#D4B79F`), thorny SVG edge vines, lower-left crimson botanical roses (`srgba`), translucent gothic arch fragment on the left, and right-weighted Skeleton Sakho hoodie plate.
- **Typography Reveal**: Upgraded from CSS delays to a synchronized **GSAP Timeline** inside `gsap.context()` so the 9 editorial beats (Parchment → Grain → Thorns → Roses → Arch & Skeleton → Crest → `SAKHO115` compressed `Instrument Serif` → Tagline → `Enter My World` gothic plaque) feel cohesive, interruptible (if the user clicks `Skip Intro` or `Enter My World` mid-reveal), and ultra-crisp.
- **Depth & Pointer Motion**: Replace `useState`-based `useParallax` with `gsap.quickTo` driving subtle counter-parallax on the 3 depth planes (Back Arch `0.2x`, Mid Skeleton `0.45x`, Fore Roses `0.7x`) on desktop `>= 1024px`.
- **Centerpiece Intro Video (`#/intro`)**: Preserve `IntroVideo.tsx` + `preload="none"` + dual HEVC/H.264 `<source>` + keyboard shortcuts (`Space`/`K`, `M`, `Esc`/`S`). Add a subtle ambient crimson progress rail and smooth pre-warming of the transformation mask texture during playback.
- **Human → Skeleton Transformation (`1C`) & World Selection (`1D`)**: Upgrade `TransitionEngine` so completing/skipping the intro runs a **GLSL Crimson Ink Dissolve / Rift Shader** (`TR-001` + `TX-003`) morphing Human Sakho (`HS-003`) into Skeleton Sakho (`SK-003`) with glowing crimson edges and a single `#38BDF8` flame spark before revealing the **Choose Your World** dark obsidian cathedral stage (`dark-ruins-backdrop`). Mobile & reduced-motion gracefully degrade to CSS clip-path/crossfade.

### PART 2 — HUMAN WORLD (`#/world/human`)
*Theme: Tactile, sunlit, quiet editorial monograph — "A life beyond the screen."*

| Section | Purpose | Visual Composition & Assets | Interaction & Animation | Tech & Perf Concern |
| :--- | :--- | :--- | :--- | :--- |
| **01. HumanHome** | Intimate magazine cover intro (`ASHOK — KNOWN AS SAKHO`). | Asymmetric 7/5 split: compressed editorial typography left; layered sunlit portrait (`HS-002`) + overlapping foreground botanical rose (`HW-005`) right. | GSAP staggered headline mask reveal + mouse `quickTo` depth between portrait and rose cutout. | Desktop parallax only; zero `useState` re-renders. |
| **02. AboutMe** | Origin fragments & personal tension between code and art. | Two-column editorial spread pairing real portrait (`sakho-human-portrait.jpg`) with annotated margin quote (`Pinyon Script`) and paper rule lines. | `ScrollTrigger` subtle margin-note ink reveal + hairline rule draw (`scaleX`). | Pure CSS/GSAP transforms; zero heavy images added. |
| **03. MyWorld** | 6 intimate hobby chapters (Music, Books, Drawing, Cardistry, Gaming, Curiosities). | Chapter-by-chapter alternating editorial plates: **Music** (`HW-001` blue guitar/window), **Books** (`HW-002` dark-romance clothbound stack), **Drawing** (`HW-003` graphite sketchbook study), **Cardistry** (`HW-004` tactile fan cards), **Gaming** (`HW-006`), **Curiosities** (`HW-007`). | Interactive **Cardistry Card Spread** (`@react-spring/web` gentle fan/tilt on hover/tap); subtle sunlit beam drift over guitar/books; lightbox preview on click. | Lazy-load chapter images via `useLazyAsset`; keep interactive spring physics strictly on the Cardistry plate. |
| **04. CreativeGallery** | Curated artist monograph & sketch showcase. | Asymmetric masonry-editorial grid mixing `16:9` workspace study (`sakho-human-workspace.jpg`) with dedicated original artwork slots (`HW-003`, `HW-008`, etc.). | `Motion` `layoutId` category tabs + accessible `<dialog>` lightbox with `Escape`/arrow navigation. | Only mount lightbox DOM when open; serve `<= 200 KB` WebPs. |
| **05. Journal** | Dated reflections & margin observations. | Aged-parchment ledger cards with expandable editorial notes (`Motion` smooth height/opacity or CSS grid-template-rows). | Click/Enter to expand margin notes; tactile paper hover lift. | Pure typographic layout—minimal GPU impact. |
| **06. Philosophy** | Core creative creed leading naturally toward the threshold of Part 4. | High negative-space triptych with crimson rose separator & subtle transition bridge into Convergence (`Part 4`). | `ScrollTrigger` slow typographic opacity cadence. | Zero layout shift. |

### PART 3 — SKELETON WORLD (`#/world/skeleton`)
*Theme: Obsidian architecture, crimson precision, analytical obsession — "I build systems."*

| Section | Purpose | Visual Composition & Assets | Interaction & Animation | Tech & Perf Concern |
| :--- | :--- | :--- | :--- | :--- |
| **01. SkeletonHome** | Dominant dark identity & flagship entry point. | Left-aligned monolithic `SAKHO115` wordmark + quick links (`ARC-01..03`); right layered Skeleton Sakho (`SK-002`) over obsidian ruins (`SW-001`) with single `#38BDF8` eye spark. | Subtle ambient drifting ash CSS/canvas particles (`<= 35` desktop, off mobile) + optional subtle R3F atmospheric plane (`HIGH` tier only) + `quickTo` depth. | Clamp particle count; pause off-screen loops via `IntersectionObserver`. |
| **02. ProjectArchive** | Showcase of all 12 real projects (`ARC-01`–`ARC-12`). | Architectural dossier grid pairing bespoke project visuals (`PR-001`..`PR-012` custom dark plates + interactive SVG overlays) with `ProjectDetailModal`. | `Motion` `layoutId` filter bar (`All`, `AI / ML`, `Security`, `Systems`, `Web3`, `Research`, `Applications`, `Experiments`) + keyboard-trapped modal dossier. | Lazy-load non-featured project plates; retain inline SVG fallback until custom `PR-*` renders are supplied. |
| **03. EngineeringDomains** | 6 technical pillars cross-linked to projects. | Structured crimson-ruled architectural grid (`01 AI & ML` through `06 Development`). | Hovering/focusing a domain highlights linked `ARC-XX` project badges; click jumps directly to project modal. | Lightweight CSS border transitions; zero WebGL overhead. |
| **04. TechnicalSkills** | Categorized capability matrix tied to real builds. | Clean obsidian taxonomy matrix with `JetBrains Mono` coordinate headers. | Interactive highlight linking language/tool pills to matching project records. | Zero heavy animations—speed and legibility first. |
| **05. ExperienceTimeline** | Verified milestones (PACET, LUVION, Google Cloud Hack2Skill, GDG Hyderabad, Hackxelerate, SIH). | Vertical crimson spine with bone milestone markers & verified tags. | `ScrollTrigger` progressive crimson spine draw (`scaleY`) synchronized with milestone fade-ins. | Single scrubbed `scaleY` transform—zero layout reflow. |
| **06. ResearchArchive** | `LAB-01`–`LAB-04` experimental questions & builder logs. | Classified research dossiers (`IN DEVELOPMENT`, `RESEARCH`, `EXPLORING`, `IDEA`). | Expandable inquiry notes & subtle ember hover rim. | Pure DOM/CSS architecture. |

### PART 4 — CONNECTION & CONCLUSION (`#connection`)
**Concept: *The Convergence — Where Flesh Meets Structure***
Rather than a generic footer form, Part 4 serves as the unified architectural epilogue accessible at the end of **both** Human World and Skeleton World (adapting its surface polarity dynamically while visualizing the unity of both realms):
1. **The Dual-Identity Equilibrium Centerpiece (Hero Visual)**:
   - **Desktop `HIGH`/`MEDIUM` Tier (Lazy R3F `<Canvas>`)**: A clean, restrained 3D spatial emblem (`CN-001` / procedural obsidian-bone ring or dual-sided floating card/rose artifact) framed inside a circular astrolabe of thorns, rotating gently with pointer inertia (`useFrame` ref mutation). On one pole: warm bone parchment & crimson rose; on the opposite pole: dark skeletal obsidian & a single `#38BDF8` ember. Clicking/toggling the centerpiece lets visitors feel the synthesis or bridge directly to the opposite World.
   - **Desktop `LOW` / Mobile / Reduced-Motion Fallback**: Layered 2D WebP composition (`CN-001` static emblem + SVG thorn astrolabe) with crisp zero-lag rendering.
2. **Unified Statement & Synthesis Philosophy**: Typographic dialogue pairing Human expression with Skeleton rigor.
3. **Interactive Transmission Terminal / Correspondence Letter**:
   - Styled like a **parchment wax-sealed letter** when visited from Human World, or a **classified obsidian architectural dispatch** when visited from Skeleton World—preserving 100% shared form logic and keyboard/screen-reader accessibility.
   - Connects directly to verified channels (`github.com/Sakho115`, email/social links).
4. **Loop Closure ("Return to the Beginning")**:
   - A deliberate closing action allowing the visitor to either cross into the opposite World, return to `Choose Your World` (`#/choose-world`), or replay the `Entrance & Intro` (`#/`).

---

## 6. Cinematic Effects Inventory

| Effect Name | What User Sees | Story Justification | Tech / Library | Required Assets | Complexity | Desktop vs. Mobile | Perf Risk | Reduced-Motion Alternative | Classification |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **9-Step Editorial Landing Reveal** | Parchment → thorns → roses → skeleton → `SAKHO115` → CTA sequence | Establishes gothic publication ritual before action | GSAP Timeline (`gsap.context`) | Existing Part 1 WebPs + SVGs | Low | Faster timings on mobile; interruptible via Skip | Low | Instant opacity fade (`250ms`), zero slide | **ESSENTIAL** |
| **3-Plane Pointer Depth Parallax** | Subtle physical separation between back ruins/arch, character, and foreground roses | Creates tactile diorama depth on flat parchment/void | GSAP `quickTo` + CSS `translate3d` | Transparent cutouts (`srgba`) | Low | Active `>= 1024px` mouse only; **off on mobile/touch** | Low (once `useState` is removed) | Disabled (`0,0` offset) | **ESSENTIAL** |
| **Human ↔ Skeleton Crimson Ink Dissolve** | Organic ink/noise wipe burning from `#7A1E20` rim into obsidian with a `#38BDF8` spark | Visually embodies the transformation between Ash/Art and Logic/Bone | R3F + Custom GLSL `ShaderMaterial` + GSAP | `HS-003`, `SK-003`, `TR-001`, `TX-003` | High | GLSL Canvas on Desktop `HIGH`/`MEDIUM`; CSS `clip-path` wipe on `LOW`/Mobile | Medium | Fast (`250ms`) cross-dissolve opacity fade | **ESSENTIAL** |
| **Lenis Inertial Scroll + ScrollTrigger Spine** | Silky editorial scrolling & progressive crimson timeline draw | Elevates long-form monograph pacing in Parts 2 & 3 | `lenis` + `gsap/ScrollTrigger` | None (DOM transforms) | Medium | Desktop `HIGH`/`MEDIUM`; native touch scroll on Mobile | Low–Medium | Native scroll, zero scroll-linked pins | **ESSENTIAL** |
| **Cardistry Tactile Fan Spread** | Playing cards fan smoothly with spring momentum on hover/tap | Honors Ashok's real cardistry hobby tactilely | `@react-spring/web` | `HW-004` card layers / SVG deck | Medium | Pointer tilt desktop; tap-to-fan cycle mobile | Low | Static clean fan spread on mount | **OPTIONAL** (High Value) |
| **Floating Rose Petals & Obsidian Ash Drift** | 3–6 subtle drifting crimson petals or obsidian embers | Bridges organic romance and gothic ruins without clutter | CSS `translate3d` (Low/Med) or `InstancedMesh` (High) | `TR-004` petal sprite / alpha WebP | Low–Med | Max 35 instanced High, 8 CSS Med, 0–3 Mobile | Low (if capped) | Hidden completely | **OPTIONAL** |
| **Part 4 Dual-World Equilibrium Emblem** | Slow-orbiting 3D rose/bone astrolabe reacting subtly to world polarity & cursor | Gives Part 4 an unforgettable conclusion instead of a plain footer | Lazy R3F + Drei (`Lightformer`) + selective `Bloom` | `CN-001` (or `models/*.glb` / layered 2.5D fallback) | High | Lazy 3D on Desktop `HIGH`/`MEDIUM`; crisp 2D WebP plate on `LOW`/Mobile | Medium–High | Static centered editorial emblem (`CN-001`) | **ESSENTIAL** |
| **Ambient Paper Grain & Light Vignette** | Subtle filmic paper texture & moonlight falloff | Eliminates sterile digital flatness across worlds | CSS gradients + inline SVG `<feTurbulence>` / `TX-001` | `TX-001`, `TX-002` | Low | Reduced opacity on low-DPI mobile | Very Low | Preserved static (zero motion) | **ESSENTIAL** |
| **Full-Body 3D Physics Collisions (`Rapier`)** | Real-time colliding 3D petals/cards | Tactile physics sandbox | `@react-three/rapier` | 3D meshes + WASM (`1.5 MB`) | Very High | Desktop `HIGH` experimental opt-in only | High | Omitted | **UNNECESSARY** (For Core) |
| **Heavy Multi-Pass `EffectComposer` (DoF + Chromatic + Noise)** | Cinematic camera lens bokeh & aberration | Film lens atmosphere | `@react-three/postprocessing` | None | Medium | **Bloom-only selective pass on `HIGH` desktop**; off elsewhere | High | Omitted | **UNNECESSARY** (Keep selective bloom only) |

---

## 7. Adaptive Performance Strategy (Low-End Hardware Safe)

Because SAKHO115 must run cleanly on low-end laptops with integrated Intel UHD/Iris GPUs and mid-tier phones, performance tiering is architectural—not an afterthought.

### 7.1 Runtime Device Capability Detector (`src/shared/performance/QualityTierContext.tsx` — Planned)
Evaluates on mount (and allows user override in future settings if desired):
- `navigator.hardwareConcurrency` (cores `<= 4` flags constrained CPU)
- `navigator.deviceMemory` (`<= 4 GB` caps texture tiers)
- `@react-three/drei`'s `useDetectGPU()` inside lazy 3D boundaries (GPU benchmark tier `0–3`)
- `useResponsive()` (`isMobile`, `isTablet`, `isDesktop`) & `AccessibilityContext` (`prefersReducedMotion`)
- `navigator.connection?.saveData` (skips heavy preloads on metered connections)

### 7.2 Four-Tier Quality Matrix
| Capability Tier | Target Hardware | Max DPR | Postprocessing | 3D / Shader Mode | Particles / Petals | Scroll Engine |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **`HIGH`** | Dedicated GPU / Apple Silicon / High-end Desktop (`>= 1024px`) | `[1, 1.5]` | Selective `Bloom` (`mipmapBlur`, `multisampling={0}`) | Full R3F `<Canvas>` + GLSL Shaders + 3D Part 4 Emblem | Up to `35` instanced or CSS petals | Lenis + GSAP `ScrollTrigger` |
| **`MEDIUM`** | Standard Laptop / Integrated GPU (`Intel Iris` / `UHD`) | `1.0` | **Disabled** (CSS radial glow fallback) | Simplified GLSL shader (`<= 2` noise octaves, `256x256` lookup texture) + `frameloop="demand"` when idle | Max `10` lightweight CSS petals | Lenis + GSAP `ScrollTrigger` |
| **`LOW`** | Constrained Low-RAM Laptop / Battery Saver / WebGL Context Lost | N/A (No WebGL) | **Disabled** | **2D WebP + CSS `clip-path` & `transform` Fallback** | `<= 4` static or gentle CSS petals | Native scroll + GSAP reveals |
| **`MOBILE`** | Phones & Tablets (`< 1024px`) | N/A (`<= 1.0` if 2D canvas) | **Disabled** | **2D WebP + CSS Transitions** (zero WebGL context overhead, zero pointer parallax) | `<= 3` simple petals or off | Native touch scroll + `IntersectionObserver` |

### 7.3 Hard Lifecycle & Memory Guarantees
- **Initial Bundle Ceiling**: Keep entry bundle `<= 150 KB` gzip. All Three.js / R3F / Postprocessing / Shader chunks live behind `React.lazy(() => import(...))` boundaries.
- **Zero Offscreen Burn**: Any mounted `<Canvas>` uses `IntersectionObserver` to switch `frameloop` between `"always"` (visible) and `"never"` (scrolled out of view).
- **Mandatory GPU Disposal**: Every geometry, material, texture, and render target executes `.dispose()` on world switch or unmount.

---

## 8. Accessibility Strategy

1. **Non-Negotiable Content Parity**: Every story beat, hobby card, project dossier (`ARC-01`–`ARC-12`), and Part 4 contact form remains 100% accessible via keyboard (`Tab`, `Enter`, `Space`, `Escape`) and screen readers regardless of animation or WebGL support.
2. **Reduced Motion (`prefers-reduced-motion: reduce`)**:
   - Forces `QualityTier` to static `250ms` opacity transitions.
   - Disables `Lenis`, GSAP pinning/scrubbing, pointer parallax, WebGL canvas animations, and floating petals.
   - Skips GLSL fracture wipes in favor of an immediate clean cross-fade.
3. **Typography & Contrast Compliance**: Maintain WCAG AA contrast across `#F9F4E9` / `#1A1A1A` (Human) and `#0B0B0B` / `#E6E1D6` (Skeleton). Avoid placing low-contrast `#8B6B57` text atop noisy imagery without parchment/obsidian backing scrims.
4. **User Agency**: Keep `Skip Intro` permanently visible during Landing and Video; keep `WorldSwitcher` and `Worlds` return navigation pinned and unmistakable at the top of both Worlds.
