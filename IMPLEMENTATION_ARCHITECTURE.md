# SAKHO115 — Cinematic Implementation Architecture & Engineering Record

> **Stack Baseline**: React `18.3.1` · TypeScript `5.9.3` · Vite `6.4.6` · Tailwind CSS `3.4.19`  
> **Architecture Identity**: **Skeleton, Blood & Roses** — Unified Dual-World Portfolio

---

## 1. Architecture Overview & Shared Systems

All four portfolio chapters (`src/parts/part1-entrance` through `part4-connection`) share a centralized orchestration layer under `src/shared/`:

- **State & Persistence**:
  - `WorldModeController.tsx`: Authoritative source of truth for `'human' | 'skeleton'` mode, HTML class switching (`.human-world` / `.dark.skeleton-world`), and `localStorage` persistence. Mirrored one-way into Zustand (`experienceStore.ts`).
  - `experienceStore.ts` (`zustand`): Transient high-frequency state (`transitionProgress`, `transitionVisualStyle`, `transitionOriginX/Y`, `sourceWorld`, `targetWorld`, `capturedScrollY`, `blueFlareIntensity`, `petalWindForce`, `scrollProgress`, `qualityTier`, `webglContextLost`, `isTabHidden`) read directly via `.getState()` inside `rAF`, `useFrame`, and `DualWorldCompositor`.
  - `IntroController.tsx`: Coordinates `#/` (Stage 1 Darkness → Identity) → `#/intro` (Fullscreen Playerless Video) → `#/choose-world` (Dual-World Selection) → `#/world/human` or `#/world/skeleton`.
- **Performance & Hardware Tiering (`QualityTierContext.tsx`)**:
  - Classifies runtime hardware into **`HIGH`**, **`MEDIUM`**, **`LOW`**, and **`MOBILE`** using breakpoint (`< 1024px`), `hardwareConcurrency`, `deviceMemory`, `saveData`, WebGL detection, `document.hidden`, and `prefers-reduced-motion`.

---

## 2. "The World Beneath" — Dual-Layer World Transition Compositor

### Human → Skeleton (`burn`)
1. Clicking any world-switch trigger (`WorldSwitcher`, `ConnectionSection` Cross World) captures button coordinates `(originX, originY)` and `window.scrollY`.
2. **`DualWorldCompositor.tsx`** mounts **both worlds simultaneously**:
   - **Bottom Layer (`z-0`)**: Target **Skeleton World** mounted live beneath from frame 0.
   - **Top Layer (`z-20`)**: Source **Human World** frozen at `-capturedScrollY`, rendered as `isSnapshot` (`disabled` Lenis & observers).
3. **`burnFieldGenerator.ts`** precomputes a 4-octave FBM + ahead-of-front satellite perforation noise grid (`192×108`) in `< 3ms`. Every GSAP frame paints two canvases:
   - `maskImage` alpha cutout carving ragged charred holes straight through the top Human parchment layer so the live Skeleton World reveals continuously beneath.
   - `edgeCanvasRef` (`z-[25]`) painting dark soot (`#140707`), molten blood-crimson (`#7A1E20`), and glowing orange-crimson ember edges right along the burning perimeter.
4. `FallingPetals` surges wind upward while spawning transient glowing embers & scorched petals; a delayed subtle `#38BDF8` pinpoint blue-flame flare appears near Phase 5 (`progress > 0.68`) as Skeleton Sakho emerges.

### Reverse Transition: Skeleton → Human (`ash-dissolve`)
- Uses a distinct **cellular Voronoi fracture & wind-shear disintegration** field (`buildBurnField(..., 'ash-dissolve')`).
- Top Obsidian Skeleton layer darkens (`brightness(1 -> 0.55)`) and shatters outward in jagged ash fragments, revealing warm sunlit Human World parchment beneath.

### Reduced-Motion & Fallback Rules
- Works cleanly even when WebGL is disabled/blocked (canvas CSS masking + 2D rim works identically across `HIGH`/`MEDIUM`/`LOW`/`MOBILE`).
- Under `prefers-reduced-motion: reduce`, burning flashes & particle surges disable automatically in favor of a clean `340ms` opacity crossfade.

---

## 3. Libraries Actively Used & Explicit Responsibilities

| Installed Library | Where Used | Responsibility |
| :--- | :--- | :--- |
| **`gsap` & `ScrollTrigger`** | `EntranceLanding.tsx`, `WorldSelection.tsx`, `HumanHome.tsx`, `MyWorld.tsx`, `SkeletonHome.tsx`, `ExperienceTimeline.tsx`, `TransitionEngine.tsx`, `MotionSystem.ts` | Choreographed entrance timelines, zero-rerender `gsap.quickTo` depth parallax, continuous dual-layer compositor timing, and lazy-chunked `ScrollTrigger` spine choreography (excluded from initial landing bundle). |
| **`lenis`** | Dynamically imported inside `MotionSystem.ts` (`useSmoothScroll`) | Desktop (`HIGH`/`MEDIUM`) inertial smooth scroll synchronized with `gsap.ticker` & lazily loaded `ScrollTrigger.update`. Disabled automatically on mobile/low tiers and reduced motion. |
| **`motion`** | `HumanWorldNavigation.tsx`, `CreativeGallery.tsx`, `Journal.tsx`, `SkeletonWorldNavigation.tsx`, `ProjectArchive.tsx`, `ProjectDetailModal.tsx` | `LazyMotion` + `domAnimation` for shared `layoutId` indicators, modal `AnimatePresence`, and folding journal notes. |
| **`@react-spring/web`** | `PersonalPlates.tsx` (`CardistryPlate`) | Spring inertia physics (`useSprings`) for the interactive Human World Cardistry deck spread. |
| **`three`, `@react-three/fiber@^8`** | Lazy-loaded `AstrolabeCanvas.tsx` | Isolated Part 4 3D Gothic Equilibrium Astrolabe using lightweight procedural `PMREMGenerator` environment lighting, `Points` bone dust, adaptive segment detail, clamped `dpr`, `frameloop="never"` when offscreen/tab-hidden, and explicit `.dispose()` cleanup (zero `@react-three/drei` / `three-stdlib` loader overhead). |
| **`@react-three/postprocessing@^2`** | Lazy-loaded `AstrolabeBloomPass.tsx` (`HIGH` tier only) | Nested dynamic chunk isolating `EffectComposer` + selective `Bloom` targeting `#38BDF8`; never downloaded on `MEDIUM`, `LOW`, or `MOBILE` tiers. |
| **`zustand`** | `experienceStore.ts` | Zero-rerender transient bridge between GSAP compositor timelines, `FallingPetals`, and R3F `useFrame`. |

---

## 4. Reusable Atmospheric Systems & Distinct World Treatments

- **Global `FallingPetals` Canvas (`src/shared/atmosphere/FallingPetals.tsx`)**: Mounted once inside `EntranceSection.tsx` across Stage 1–5 and both Worlds (disabled during fullscreen `IntroVideo`). Renders asymmetrical curved rose petals (`human-petals` `36/24/11/7` counts by tier), gothic ash (`skeleton-petals-ash`), and glowing transition embers during world switches.
- **Fullscreen Playerless Cinema (`IntroVideo.tsx`)**: Edge-to-edge `100vw × 100vh` `object-cover` with zero play/pause/timeline/volume controls, keyboard `Esc`/`S` skip, and auto-advancing poster fallback.
- **Part 2 Distinct Editorial Chapters (`MyWorld.tsx`)**: Non-uniform compositions—Music widescreen conservatory, Books open stitched spine spread with drop cap, Drawing framed atelier studio mat, Cardistry centered `@react-spring/web` deck, and Gaming/Curiosities paired cabinet diptych.
- **Part 3 Artifacts & Interactive Containment (`ProjectArchive.tsx`, `ProjectVisualPlate.tsx`)**: Chamfered corner-clamped relics featuring interactive perimeter vector deflection for `BLACKWALL` (`ARC-01`) and interactive graph traversal stages for `TRACE` (`ARC-02`).
