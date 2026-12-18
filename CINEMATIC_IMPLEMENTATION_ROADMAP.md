# SAKHO115 — Cinematic Implementation Roadmap

> **Governance**: Do **not** begin asset-dependent visual implementation (Phases 3–7) until the Art Director supplies and validates the required custom assets in `ASSET_REQUIREMENTS.md`.  
> **Sequencing**: Phases execute strictly in dependency order—never concurrently across unready asset layers.

---

## Roadmap Overview

```text
[Phase 0: Audit] (DONE)
      │
      ▼
[Phase 1: Visual & Arch Hygiene] ──> Fix favicon, clean Part 4 tokens, refactor MotionSystem parallax, Zustand bridge
      │
      ▼
[Phase 2: Asset Creation (USER)] ──> Master Sheets (HS-001, SK-001) -> Hero Cuts -> Worlds -> Masks -> Projects
      │
      ▼
[Phase 3: Cinematic Intro]       ──> GSAP 9-step landing + quickTo depth + predictive preload
      │
      ▼
[Phase 4: Human World]           ──> Layered sunlit hero + Cardistry spring + Lightbox + Lenis/ScrollTrigger
      │
      ▼
[Phase 5: Transformation Engine] ──> GLSL Crimson Ink / Rift Dissolve Canvas + Tier-3/Reduced-Motion fallback
      │
      ▼
[Phase 6: Skeleton World]        ──> Obsidian ruins depth + Custom PR-01..PR-12 plates + Scroll spine
      │
      ▼
[Phase 7: Part 4 Convergence]    ──> Dual-World Equilibrium 3D/2.5D centerpiece + Polarity contact dispatch
      │
      ▼
[Phase 8: Adaptive Performance]  ──> QualityTierContext, GPU benchmarking, disposal audit, bundle budget check
      │
      ▼
[Phase 9: Final Polish & QA]     ──> Desktop (1440x900) & Mobile (390x844) browser audit, a11y, zero errors
```

---

## Phase-by-Phase Execution Plan

### PHASE 0 — AUDIT & PLANNING *(Current Stage — Complete)*
- **Goals**: Inspect full codebase, verify installed 15-library ecosystem, establish responsibility matrix, author planning & asset specifications.
- **Tasks**: Complete codebase/dependency audit; write `CINEMATIC_EXPERIENCE_PLAN.md`, `ASSET_REQUIREMENTS.md`, `CHARACTER_REFERENCE_GUIDE.md`, `ASSET_PIPELINE.md`, `CINEMATIC_IMPLEMENTATION_ROADMAP.md`.
- **Acceptance Criteria**: All 5 planning documents approved by user; zero source code regressions.

---

### PHASE 1 — VISUAL & ARCHITECTURAL FOUNDATION *(Safe Code Prep — No Custom Visual Assets Needed)*
- **Goals**: Fix existing structural bugs and prepare shared performance/motion/state bridges before new assets arrive.
- **Tasks**:
  1. Fix missing `/assets/generated/skeleton-crest.png` favicon in `index.html` (point to valid crest asset).
  2. Fix stale font tokens (`font-cinzel` / `font-playfair` / `font-inter`) in `src/parts/part4-connection/ConnectionSection.tsx`.
  3. Refactor `useParallax` in `src/shared/motion/MotionSystem.ts` to eliminate per-frame React `setState` re-renders (use CSS custom properties or GSAP `quickTo` ref targets).
  4. Consolidate duplicate `src/shared/assets/useLazyAsset.ts` stub into `AssetLoader.ts` and scaffold typed asset registries (`PART2_ASSETS`, `PART3_ASSETS`, `TRANSITION_ASSETS`, `TEXTURE_ASSETS`).
  5. Introduce lightweight `src/shared/state/experienceStore.ts` (`zustand`) syncing `worldMode`, `qualityTier`, and `transitionProgress` for future transient WebGL reads.
  6. Implement `src/shared/performance/QualityTierContext.tsx` (`HIGH`, `MEDIUM`, `LOW`, `MOBILE`).
- **Dependencies**: Phase 0 approval.
- **Required Assets**: None.
- **Technologies**: React `18.3.1`, TypeScript, GSAP (`quickTo`), Zustand.
- **Skills to Activate**: `frontend-architecture-quality`, `webgl-performance-engineer`, `cinematic-motion-director`.
- **Acceptance Criteria**: `npm run build` exits 0; initial landing JS gzip remains `<= 150 KB`; zero mouse-move re-renders in React DevTools.
- **Risks**: Breaking existing `WorldModeController` persistence (`localStorage`). **Mitigation**: Keep `WorldModeController` as authoritative UI Context and mirror changes one-way into Zustand.
- **Complexity**: Low–Medium.

---

### PHASE 2 — MASTER CHARACTER & VISUAL ASSET CREATION *(Art Director / User Phase)*
- **Goals**: Generate, art-direct, optimize (`WebP` + `srgba`), and validate all CRITICAL & HIGH-priority assets listed in `ASSET_REQUIREMENTS.md`.
- **Tasks**: Follow the exact dependency-ordered sequence in `CHARACTER_REFERENCE_GUIDE.md` & `ASSET_REQUIREMENTS.md` (`HS-001` → `SK-001` → `HS-003`/`SK-003` alignment → Hero cutouts → World scenes → Masks/Textures → Project plates → Part 4 Emblem).
- **Dependencies**: Phase 0 specifications delivered.
- **Skills to Activate**: `gothic-art-direction` (review/validation only).
- **Acceptance Criteria**: Assets match exact aspect ratios, `srgba` transparency without cream/black halos, and likeness consistency; registered into `public/assets/` per `ASSET_PIPELINE.md`.
- **Risks**: Inconsistent character faces or opaque box backgrounds. **Mitigation**: Validate Master Sheets `HS-001` & `SK-001` before generating downstream poses.
- **Complexity**: Creative / Art Direction.

---

### PHASE 3 — CINEMATIC INTRO UPGRADE (`part1-entrance`)
- **Goals**: Elevate Landing (`1A`), Video transition (`1B`), and World Selection (`1D`) into a seamless choreographed sequence.
- **Tasks**:
  1. Replace fixed CSS reveal delays in `EntranceLanding.tsx` & `BrandReveal.tsx` with a clean `gsap.context()` 9-step timeline supporting instant skip-ahead interruption.
  2. Integrate GSAP `quickTo` 3-layer pointer depth across `gothicArch`, `skeletonHero` (`SK-002`), and `botanicalRoses` (`HW-005`).
  3. Add predictive idle preloading of `transformation-split`, `HS-003`, `SK-003`, and `TR-001` masks while the user watches `IntroVideo.tsx`.
  4. Upgrade `WorldSelection.tsx` with subtle dual-card atmospheric rim highlights and smooth petal drift.
- **Dependencies**: Phase 1 (`MotionSystem`, `QualityTierContext`), Phase 2 (`SK-002`, `HW-005`, updated `intro` visuals if supplied).
- **Technologies**: GSAP, `AssetLoader`, CSS `translate3d`.
- **Skills to Activate**: `cinematic-motion-director`, `gothic-art-direction`, `immersive-interaction-architect`.
- **Acceptance Criteria**: 60fps desktop reveal; clicking `Skip Intro` mid-reveal cancels timers/tweens cleanly without flash; mobile shows zero horizontal overflow; reduced motion settles in `<= 250ms`.
- **Risks**: GSAP double-execution in React StrictMode. **Mitigation**: Mandatory `gsap.context()` return cleanup.
- **Complexity**: Medium.

---

### PHASE 4 — HUMAN WORLD IMMERSION (`part2-human`)
- **Goals**: Transform Human World from static editorial sections into a sunlit, tactile personal journal experience.
- **Tasks**:
  1. Integrate `Lenis` smooth scrolling synced with `gsap.ticker` and `ScrollTrigger` (desktop `HIGH`/`MEDIUM` only; auto-disabled under `prefers-reduced-motion` and touch mobile).
  2. Upgrade `HumanHome` with multi-layer portrait (`HS-002`), rose stem foreground (`HW-005`), and gentle warm sunbeam (`TX-001` / light overlay) depth.
  3. Upgrade `MyWorld` chapters with bespoke photography/illustrations (`HW-001`..`HW-007`) replacing generic SVG-only chapter slots where specified.
  4. Build interactive **Cardistry Spread** (`@react-spring/web`) for Chapter IV (`HW-004`).
  5. Upgrade `CreativeGallery` category filters & lightbox using `motion` (`LazyMotion` + `AnimatePresence` + `layoutId`) and custom gallery artwork (`HW-008`, `HS-004`).
- **Dependencies**: Phase 1, Phase 2 (`HS-002`, `HW-001`–`HW-008`).
- **Technologies**: GSAP + `ScrollTrigger`, `lenis`, `motion`, `@react-spring/web`.
- **Skills to Activate**: `gothic-art-direction`, `cinematic-motion-director`, `immersive-interaction-architect`, `frontend-architecture-quality`.
- **Acceptance Criteria**: Lazy-loaded Part 2 chunk remains performant; Cardistry cards respond tactilely to pointer & keyboard/tap; `CreativeGallery` lightbox closes on `Escape`.
- **Risks**: `Lenis` fighting native anchor `scrollIntoView` in `HumanWorldNavigation`. **Mitigation**: Route navigation jumps through `lenis.scrollTo('#id')` when Lenis is active.
- **Complexity**: Medium–High.

---

### PHASE 5 — HUMAN → SKELETON TRANSFORMATION ENGINE (`shared/transitions`)
- **Goals**: Build the signature **Skeleton, Blood & Roses** GLSL shader transformation between worlds and out of the intro video.
- **Tasks**:
  1. Create lazy-loaded `src/shared/transitions/ShaderTransitionCanvas.tsx` (`@react-three/fiber@^8`) driven by Zustand `transitionProgress` (zero React re-renders per frame).
  2. Author `src/shared/transitions/shaders/crimsonRiftShader.ts` implementing simplex/texture noise dissolve (`TX-003`), crimson burning seam (`#7A1E20`), `#38BDF8` blue-flame accent spark, and aligned morph between `HS-003` and `SK-003`.
  3. Synchronize GSAP timeline scrubbing `uProgress: 0 → 1` (`1.9s` cinematic / `0.6s` fast switch) and triggering `onMidpoint` world swap invisibly behind the full-crimson/obsidian peak.
  4. Retire redundant `WorldTransitionOverlay.tsx` so `WorldSwitcher` and `IntroController` share one unified engine.
  5. Wire Tier-3 (`LOW`) and `MOBILE` fallback using CSS `clip-path` + `transformation-split.webp`, and `prefers-reduced-motion` `250ms` opacity fade.
- **Dependencies**: Phase 1 (`QualityTierContext`, Zustand), Phase 2 (`HS-003`, `SK-003`, `TR-001`, `TX-003`).
- **Technologies**: `@react-three/fiber@^8`, `three`, GLSL, GSAP, Zustand.
- **Skills to Activate**: `shader-effects-engineer`, `threejs-scene-architect`, `webgl-performance-engineer`, `cinematic-motion-director`.
- **Acceptance Criteria**: Smooth transition with 0 WebGL context leaks (explicit `.dispose()` verified across 10 consecutive world toggles); clean CSS fallback when WebGL is blocked/disabled.
- **Risks**: Unmounted `<Canvas>` flashing or lagging on first load. **Mitigation**: Pre-compile shader material silently during idle/video stage or warm offscreen on desktop `HIGH`/`MEDIUM`.
- **Complexity**: High.

---

### PHASE 6 — SKELETON WORLD CINEMATIC ARCHIVE (`part3-skeleton`)
- **Goals**: Elevate Skeleton World into a deep dark-romantic engineering cathedral showcasing all 12 real projects with distinct visual identities.
- **Tasks**:
  1. Upgrade `SkeletonHome` with layered gothic obsidian ruins (`SW-001`), Skeleton Sakho centerpiece (`SK-002`), subtle `#38BDF8` eye/crest flicker, and bounded ash particles (`<= 35` desktop, off mobile).
  2. Integrate custom bespoke project visuals (`PR-001`–`PR-012`) into `ProjectArchive` cards and `ProjectDetailModal`, keeping inline `ProjectVisualPlate.tsx` SVGs as clean diagram schematics inside the technical tabs.
  3. Add `ScrollTrigger`-scrubbed crimson timeline spine (`ExperienceTimeline.tsx`) and `motion` `layoutId` category tabs.
  4. Preserve every verified factual note and editable placeholder in `skeletonContent.ts` without fabricating metrics.
- **Dependencies**: Phase 1, Phase 2 (`SW-001`–`SW-004`, `PR-001`–`PR-012`), Phase 5.
- **Technologies**: GSAP `ScrollTrigger`, `motion`, optional instanced ash/petals.
- **Skills to Activate**: `gothic-art-direction`, `immersive-interaction-architect`, `webgl-performance-engineer`, `frontend-architecture-quality`.
- **Acceptance Criteria**: Every project `ARC-01`–`ARC-12` renders its unique visual identity; modal traps focus and dismisses on `Escape`; `< 30` draw calls if ambient particles use WebGL.
- **Risks**: Heavy 12-image grid hurting mobile LCP/memory. **Mitigation**: `loading="lazy"` + WebP `<= 160 KB` per project plate + `useLazyAsset`.
- **Complexity**: Medium–High.

---

### PHASE 7 — PART 4: CONVERGENCE & CONCLUSION (`part4-connection`)
- **Goals**: Mount and build Part 4 cleanly at the base of **both** Human World and Skeleton World as a unified, polarity-aware closing chapter.
- **Tasks**:
  1. Mount lazy-loaded `ConnectionSection.tsx` cleanly inside `HumanWorldLayout.tsx` and `SkeletonWorldLayout.tsx` (respecting active polarity: parchment wax-sealed edition vs. obsidian archive transmission).
  2. Build the **Dual-Identity Equilibrium Centerpiece**: lazy-loaded `@react-three/fiber@^8` + `@react-three/drei@^9` (`Lightformer` lighting, `<Float>`, optional `@react-three/postprocessing@^2` selective bloom on `HIGH` tier only) displaying the Convergence crest/dual rose-skull artifact (`CN-001` / `.glb` if supplied, or layered 2.5D shader-lit planes), paired with static 2D fallback (`CN-001`).
  3. Implement accessible contact transmission form with validation, status feedback, verified links (`github.com/Sakho115`), and loop-closing actions (`Switch World`, `Back to Choose World`, `Replay Entrance`).
- **Dependencies**: Phase 2 (`CN-001`, optional `.glb`), Phase 4, Phase 6.
- **Technologies**: `@react-three/fiber@^8`, `@react-three/drei@^9`, `@react-three/postprocessing@^2` (`HIGH` only), `three`, `motion`.
- **Skills to Activate**: `threejs-scene-architect`, `gothic-art-direction`, `webgl-performance-engineer`, `immersive-interaction-architect`, `frontend-architecture-quality`.
- **Acceptance Criteria**: `ConnectionSection` renders flawlessly in both Light and Dark polarity; offscreen Canvas pauses (`frameloop="demand"`/`never`); `0` unmounted WebGL memory leaks; keyboard-accessible controls.
- **Risks**: Three.js `0.187.0` edge-case incompatibility with a specific `drei@9.122.0` helper. **Mitigation**: Stick to core R3F primitives + battle-tested Drei (`OrbitControls`, `Environment` `Lightformer`, `useTexture`, `useGLTF`) and smoke-test in Vite dev server immediately.
- **Complexity**: High.

---

### PHASE 8 — SYSTEM-WIDE PERFORMANCE & BUNDLE HARDENING
- **Goals**: Verify every performance tier (`HIGH`, `MEDIUM`, `LOW`, `MOBILE`), optimize chunk splits, and confirm hardware safety on low-end laptops.
- **Tasks**:
  1. Inspect `vite build` chunk graph (`rollup-plugin-visualizer` check or Vite output): confirm landing chunk `<= 150 KB` gzip and Three/R3F/Postprocessing/Rapier strictly isolated in async Part 4 / Transition chunks.
  2. Simulate WebGL context loss (`WEBGL_lose_context`) to verify `StaticTransformationFallback` and 2D Part 4 fallback engage gracefully with zero crashes.
  3. Audit `useFrame` loops and `WebGLRenderer.info.memory` across 10 world switches to ensure 0 lingering geometries/textures.
  4. Verify `Save-Data` / slow-3G network throttling does not block Landing or navigation.
- **Dependencies**: Phases 3–7.
- **Skills to Activate**: `webgl-performance-engineer`, `frontend-architecture-quality`.
- **Acceptance Criteria**: Landing JS `<= 150 KB` gzip; `0` WebGL memory leaks; 55–60fps on desktop & integrated GPU medium tier; zero mobile frame lockups.
- **Complexity**: Medium.

---

### PHASE 9 — FINAL VISUAL POLISH & QA VERIFICATION GATE
- **Goals**: Execute exhaustive end-to-end QA across desktop (`1440x900`), tablet (`768x1024`), mobile (`390x844`), and `prefers-reduced-motion`.
- **Tasks**:
  1. Run `npm run build` (`tsc && vite build`) with 0 errors.
  2. Verify every asset returns HTTP `200`/`206` with zero broken images/404s.
  3. Verify `0` console errors/warnings across full journey: Landing → Video → Transform → Human World → Connection → Switch → Skeleton World → Project Modal → Choose World.
  4. Verify `scrollWidth <= innerWidth` (0 horizontal overflow) at every breakpoint.
  5. Audit `Tab` order, `focus-visible` crimson rings, ARIA labels, and `prefers-reduced-motion: reduce`.
- **Dependencies**: Phase 8.
- **Skills to Activate**: `frontend-architecture-quality`, `gothic-art-direction`, `immersive-interaction-architect`.
- **Acceptance Criteria**: Clean production build and 100% pass across all browser verification checks.
- **Complexity**: Medium.
