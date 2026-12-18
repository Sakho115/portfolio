# SAKHO115 — Library Knowledge Base (15 Modules)

This catalog documents the 15 advanced 3D, shader, animation, scroll, physics, and state modules evaluated for **SAKHO115: Skeleton, Blood & Roses**.

> **Current Runtime Baseline**: React `18.3.1`, TypeScript `5.6.3`, Vite `6.1.0`, Tailwind CSS `3.4.17`.  
> **None** of the 15 modules below are installed yet; all are documented for deliberate, feature-driven adoption.

---

## 01. Three.js
- **Package**: `three` (plus `@types/three` for TypeScript)
- **Role**: Low-level WebGL / WebGPU 3D rendering engine.
- **Core Knowledge**:
  - **Scene Graph**: Hierarchical `THREE.Scene` containing `Object3D`, `Group`, `Mesh`, `Points`, and `Light` nodes; transforms cascade from parent to child.
  - **Camera**: `PerspectiveCamera` (FOV, aspect, near/far clipping planes; keep near `>= 0.1` and far tight to avoid depth-fighting) or `OrthographicCamera` for flat/shader planes.
  - **Lights & Shadows**: `AmbientLight` / `HemisphereLight` for base fill; `DirectionalLight` / `SpotLight` for rim highlights and shadows (`shadow.mapSize` kept `<= 1024` on low-end GPUs).
  - **Materials**: `MeshStandardMaterial` (PBR), `MeshPhysicalMaterial` (costly — avoid on mobile), `MeshBasicMaterial` (unlit/fast), `ShaderMaterial` / `RawShaderMaterial` (custom GLSL).
  - **Geometry & Textures**: `BufferGeometry`, `InstancedMesh` for repeated petals/particles/spores, `WebGLRenderTarget` for offscreen passes, compressed KTX2/Basis textures or resized WebP/JPEG (`<= 1024px`).
  - **Model Loading**: `GLTFLoader` + `DRACOLoader` / Meshopt compression for `.glb` assets.
  - **Render Lifecycle & Performance**: Explicit `requestAnimationFrame` loop or on-demand rendering (`frameloop="demand"`). Always call `.dispose()` on geometries, materials, textures, and render targets on unmount to prevent WebGL memory leaks.

## 02. React Three Fiber (R3F)
- **Package**: `@react-three/fiber` (`^8.x` for **React 18**; `v9` requires React 19)
- **Role**: Declarative React renderer for Three.js.
- **Core Knowledge**:
  - **Canvas**: `<Canvas dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: 'high-performance' }}>` mounts the WebGL context. Clamp `dpr` on mobile/high-DPI laptops to protect frame rate.
  - **Scene Components**: JSX elements map directly to Three.js classes (`<mesh>`, `<shaderMaterial>`, `<group>`) with automatic disposal on unmount.
  - **Render Loop**: `useFrame((state, delta) => ...)` runs every frame outside React's reconciler. **Never** call `setState` inside `useFrame`—mutate Three.js refs (`meshRef.current.rotation.y += delta`) or Zustand transient stores directly.
  - **Hooks & State**: `useThree()` accesses `camera`, `gl`, `scene`, `size`, `viewport`.
  - **Interactions**: Pointer events (`onPointerOver`, `onPointerOut`, `onClick`) use raycasting—keep raycastable meshes simple or disable raycasting (`raycast={() => null}`) on background/particle layers.

## 03. Drei
- **Package**: `@react-three/drei` (`^9.x` for R3F v8 / React 18)
- **Role**: Curated helpers, abstractions, and loaders for React Three Fiber.
- **Core Knowledge**:
  - **Camera Controls**: `OrbitControls` (restrict polar angle & zoom for portfolio framing), `PerspectiveCamera`, `CameraShake` (use sparingly).
  - **Environment & Lighting**: `<Environment>` (use lightweight procedural `<Lightformer>` or small HDRIs), `ContactShadows`, `BakeShadows` (for static scenes).
  - **Model Loading & Suspense**: `useGLTF` (with `useGLTF.preload()`), `useTexture`, wrapped in React `<Suspense>` with lightweight fallbacks.
  - **Text & Portals**: `<Text>` (Troika SDF text), `<MeshPortalMaterial>` for dual-world spatial portals, `<Html>` for DOM overlays anchored to 3D coordinates.
  - **Helpers**: `Float` (gentle bobbing), `Sparkles` (keep count low, `< 40` on mobile), `useDetectGPU` for adaptive quality tiers.

## 04. React Three Postprocessing
- **Package**: `@react-three/postprocessing` (`^2.x` for R3F v8) + `postprocessing`
- **Role**: Composited screen-space post-processing effects via `EffectComposer`.
- **Core Knowledge**:
  - **Effects**: `Bloom` (`mipmapBlur` + high `luminanceThreshold` for selective crimson/blue-flame glow), `Vignette`, `Noise` (film grain), `ChromaticAberration` (use subtly during transitions only), `DepthOfField`, `ToneMapping` / `ColorGrading`.
  - **Selective Effects**: Avoid blooming the entire scene; use `emissiveIntensity > 1` with `toneMapped={false}` on specific materials (e.g., blue flame eye or crimson rift).
  - **Performance Tradeoffs**: Each pass adds full-screen shader bandwidth cost. Disable `EffectComposer` entirely on low-tier/mobile GPUs (`multisampling={0}` if enabled) and fall back to CSS vignettes.

## 05. GSAP
- **Package**: `gsap`
- **Role**: Primary cinematic timeline and multi-element animation orchestrator.
- **Core Knowledge**:
  - **Timelines & Sequencing**: `gsap.timeline({ defaults: { ease: 'power3.out' } })` coordinates multi-step entrance choreography, label markers, and overlapping offsets (`-=0.3`).
  - **Easing**: Custom cubic-beziers or `power3.out` / `expo.out` matching SAKHO115's `cubic-bezier(0.22, 1, 0.36, 1)`.
  - **Lifecycle & Cleanup**: Inside React, always wrap animations in `gsap.context(() => { ... }, containerRef)` or `@gsap/react`'s `useGSAP()` so StrictMode double-mounts and unmounts revert cleanly.
  - **Synchronization & Reduced Motion**: Use `gsap.matchMedia()` to gate desktop/mobile timelines and automatically simplify or disable positional tweens under `(prefers-reduced-motion: reduce)`.

## 06. GSAP ScrollTrigger
- **Package**: `gsap/ScrollTrigger` (bundled inside `gsap`)
- **Role**: Scroll-driven pinning, scrubbing, and section storytelling.
- **Core Knowledge**:
  - **Triggering & Scrubbing**: `scrollTrigger: { trigger, start: 'top 80%', end: 'bottom 20%', scrub: 0.6 }` binds timeline progress smoothly to scroll position.
  - **Pinning**: `pin: true` locks a focal visual (e.g., transformation split or project diagram) while narrative text scrolls beside it—avoid pinning on narrow mobile viewports where address bars resize.
  - **Refresh & Cleanup**: Call `ScrollTrigger.refresh()` after lazy-loaded images/fonts settle; revert automatically via `gsap.context()` / `useGSAP()`.

## 07. Motion (Framer Motion)
- **Package**: `motion` (formerly `framer-motion`; v11 supports React 18)
- **Role**: Primary React UI component animation library.
- **Core Knowledge**:
  - **Layout Transitions**: `layout` and `layoutId` animate tab underlines, filter pills, and card expansions smoothly via FLIP transforms.
  - **AnimatePresence**: Coordinates mount/unmount transitions for modals (`ProjectDetailModal`, lightbox), drawers, and stage switches.
  - **Gestures & Springs**: `whileHover`, `whileTap`, and spring configs (`stiffness`, `damping`) for tactile micro-interactions.
  - **Accessibility**: Wrap app root in `<MotionConfig reducedMotion="user">` so all Motion components respect `prefers-reduced-motion` automatically.

## 08. React Spring
- **Packages**: `@react-spring/web`, `@react-spring/three` (`^9.x` for React 18)
- **Role**: Physics-driven spring interpolation for continuous pointer/momentum interactions.
- **Core Knowledge**:
  - **Physics vs Duration**: Springs react dynamically to velocity and interruption without fixed durations.
  - **Use Cases**: Subtle cursor-tracking tilt on Skeleton Sakho, cardistry card fan inertia, or damped 3D camera/object follow (`@react-spring/three`).
  - **Performance**: `animated.div` and `useSpringValue` update DOM styles or Three.js properties directly without React re-renders.

## 09. Theatre.js
- **Packages**: `@theatre/core`, `@theatre/r3f`
- **Role**: Visual keyframe choreography & timeline studio for complex 3D camera/object sequences.
- **Core Knowledge**:
  - **Authoring**: `@theatre/studio` (dev-only) edits Bezier curves for camera paths, lights, and shader uniforms, exporting static JSON state for production.
  - **3D Scene Choreography**: `sheet.sequence.play()` drives deterministic cinematic sequences (e.g., Part 4 closing camera flythrough) synchronized with audio or scroll (`sequence.position`).
  - **Bundle Hygiene**: Never ship `@theatre/studio` in production builds; import only `@theatre/core` + exported state JSON.

## 10. Lenis
- **Package**: `lenis`
- **Role**: Lightweight, smooth scroll normalization engine.
- **Core Knowledge**:
  - **GSAP Integration**: Sync via `lenis.on('scroll', ScrollTrigger.update)` and drive `lenis.raf(time * 1000)` inside `gsap.ticker.add(...)` with `gsap.ticker.lagSmoothing(0)`.
  - **Accessibility & Reduced Motion**: Disable Lenis completely when `prefers-reduced-motion: reduce` is active, and respect native anchor scrolling (`#section`) and modal scroll locking (`lenis.stop()` / `lenis.start()` when modals open).

## 11. Rive
- **Package**: `@rive-app/react-canvas` (or `@rive-app/react-webgl2`)
- **Role**: Interactive, state-machine-driven vector animations.
- **Core Knowledge**:
  - **State Machines & Triggers**: `.riv` binaries contain inputs (booleans, numbers, triggers) driven from React (`useStateMachineInput`) for interactive crests, blooming roses, or hover emblems.
  - **Performance**: Tiny binary payloads (10–50 KB) rendered to Canvas at 60fps with minimal CPU/GPU cost—ideal alternative to heavy 3D for stylized 2D gothic emblems.

## 12. Lottie
- **Package**: `lottie-react`
- **Role**: Playback of exported After Effects / vector JSON animations.
- **Core Knowledge**:
  - **When to Use**: Linear or simple loop decorative vectors (e.g., subtle ink line flourishes, loading sigils) when interactive state machines (Rive) or 3D depth (Three.js) are unnecessary.
  - **Performance**: Prefer Canvas/SVG renderer appropriately; keep JSON under 100 KB, pause when off-screen via IntersectionObserver, and freeze on a static frame under `prefers-reduced-motion`.

## 13. Rapier
- **Package**: `@react-three/rapier` (`^1.x` for R3F v8 / React 18)
- **Role**: Rust/WASM rigid-body 3D physics engine for R3F.
- **Core Knowledge**:
  - **Rigid Bodies & Colliders**: `<Physics>`, `<RigidBody type="dynamic" | "fixed" | "kinematicPosition">`, colliders (`cuboid`, `ball`, `hull`).
  - **Performance**: Ships a ~1–2 MB WASM binary. **Avoid** unless a scene genuinely needs real collisions/forces (e.g., interactive scattered cards or falling bones); use simple analytical math or springs for decorative petals.

## 14. React Three Scroll Rig
- **Package**: `@14islands/r3f-scroll-rig`
- **Role**: Synchronizes DOM layout rectangles with WebGL 3D viewports/shaders on a single shared `<GlobalCanvas>`.
- **Core Knowledge**:
  - **DOM–3D Sync**: `<UseCanvas>` and `useTracker()` attach WebGL meshes/shaders directly to scrolling HTML elements without creating multiple WebGL contexts (avoids browser 8–16 context limit).
  - **Spatial Experiences**: Ideal for turning DOM image frames into GLSL-dissolving parchment/blood portals as the user scrolls.

## 15. Zustand
- **Package**: `zustand`
- **Role**: Minimal, hook-based global & transient state store.
- **Core Knowledge**:
  - **Shared World / Transition / Scene State**: Cleanly bridges React UI (`WorldModeController`, `TransitionEngine`) with R3F `useFrame` loops via `useStore.getState()` without triggering React re-renders at 60fps.
  - **Simplicity Rule**: Keep `WorldModeController` (Context) as the canonical source unless high-frequency 3D/scroll state needs transient subscriptions.
