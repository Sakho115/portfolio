# SAKHO115 — Dependency & Module Installation Strategy

## 1. Current Project Baseline Audit

- **React**: `18.3.1` (`react`, `react-dom`)
- **Build & Styling**: `vite` `^6.1.0`, `typescript` `^5.6.3`, `tailwindcss` `^3.4.17`
- **UI & Utilities**: `lucide-react` `^0.475.0`, `clsx` `^2.1.1`, `tailwind-merge` `^3.0.1`
- **Video Tooling**: `remotion` `^4.0.547`, `@remotion/cli` `^4.0.547` (used offline for intro composition; not bundled into the portfolio runtime)
- **Existing Motion/State**: Native React Context (`WorldModeController`, `IntroController`, `TransitionEngine`, `AccessibilityContext`) + CSS transitions/keyframes (`MotionSystem.ts`, `styles.css`).

> **Critical Compatibility Rule**: Because the project runs **React `18.3.1`**, any future R3F ecosystem packages MUST pin React-18-compatible major versions (`@react-three/fiber@^8`, `@react-three/drei@^9`, `@react-three/postprocessing@^2`, `@react-three/rapier@^1`, `@react-three/spring@^9`). Installing latest v9/v10 R3F packages will cause peer-dependency conflicts unless React is upgraded to 19.

---

## 2. Classification & Installation Policy

### CORE (Justified when building Part 4 / Advanced Choreography)

| Module | Purpose | Target Parts | Alternatives | Performance & Bundle Impact | Installed / Used |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`gsap`** (+ `ScrollTrigger`) | Primary cinematic timeline & scroll choreography | Part 1, 2, 3, 4 | CSS keyframes, `MotionSystem.ts` | ~23 KB gzip; zero runtime overhead when idle | Not installed / Not used |
| **`motion`** | React UI layout transitions, `AnimatePresence` modals, micro-interactions | Part 2, 3, 4 | CSS transitions | ~32 KB gzip (or `LazyMotion` ~16 KB) | Not installed / Not used |
| **`zustand`** | Transient state bridge between React UI, `WorldModeController`, and R3F `useFrame` | Shared / Part 4 | React Context | ~1.2 KB gzip; prevents 60fps React re-renders | Not installed / Not used |

### OPTIONAL (Install ONLY when a specific feature requires it)

| Module | Purpose | Target Parts | Alternatives | Performance & Bundle Impact | Installed / Used |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`three`** + **`@react-three/fiber`** (`^8`) | Hardware-accelerated 3D scenes & custom GLSL shader canvases | Part 4 / Optional 3D Portal | Layered 2D SVG + CSS parallax | ~160+ KB gzip; **must be lazy-loaded** via `React.lazy` with static fallback | Not installed / Not used |
| **`@react-three/drei`** (`^9`) | R3F helpers (`Environment`, `useGLTF`, `Text`, `useDetectGPU`) | Part 4 / 3D scenes | Raw Three.js helpers | Tree-shakeable, pairs with R3F v8 | Not installed / Not used |
| **`@react-three/postprocessing`** (`^2`) | Selective `Bloom` (blue flame / crimson rift), `Vignette`, `Noise` | Part 4 / Desktop high tier | CSS radial vignettes | High GPU fill-rate cost; disable on mobile/low-end | Not installed / Not used |
| **`@react-spring/web`** / **`three`** | Physics-based pointer tilt & cardistry momentum | Part 2 (Cardistry) / 3D | `MotionSystem.ts` `useParallax` | ~18 KB gzip; reserve strictly for physics feel | Not installed / Not used |
| **`lenis`** | Normalized smooth scroll synchronized with GSAP ScrollTrigger | Part 2, 3, 4 | Native `scroll-behavior: smooth` | ~5 KB gzip; disable under `prefers-reduced-motion` | Not installed / Not used |
| **`@rive-app/react-canvas`** | State-machine interactive vector emblems (blooming rose, crest) | Part 1, 2, 4 | Inline animated SVG | Small runtime + WASM/canvas; good 2D alternative to 3D | Not installed / Not used |
| **`lottie-react`** | Linear decorative vector playback | Part 1, 2 | CSS-animated SVG | ~60 KB gzip (`lottie-web`); avoid if SVG/CSS suffices | Not installed / Not used |

### EXPERIMENTAL (Isolated prototype validation required before integration)

| Module | Purpose | Target Parts | Alternatives | Performance & Bundle Impact | Installed / Used |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`@theatre/core`** (+ `@theatre/r3f`) | Visual timeline keyframe choreography for 3D camera flythroughs | Part 4 closing sequence | GSAP timeline | Studio is dev-only; runtime ~30 KB gzip | Not installed / Not used |
| **`@react-three/rapier`** (`^1`) | Rigid-body 3D physics & collisions | Experimental card/petal physics | Analytical math / springs | ~1.5+ MB WASM download; **avoid on mobile** | Not installed / Not used |
| **`@14islands/r3f-scroll-rig`** | Shared single-canvas DOM-to-WebGL shader synchronization | Experimental scroll shaders | GSAP ScrollTrigger + CSS | Adds structural coupling; test in isolation first | Not installed / Not used |

---

## 3. Non-Duplication Rules

1. **Do not install two libraries for the same job**:
   - Use **GSAP** for sequenced timelines & scroll choreography—do not mix ScrollTrigger with a second scroll-animation engine.
   - Use **Motion** for React UI mount/unmount & layout transitions—do not pull in React Spring for standard UI fades.
   - Reserve **React Spring** strictly for continuous physics-driven motion.
2. **Low-End Hardware Guardrail**:
   - Currently the entire site ships in **~22 KB** initial app JS + lazy-loaded world chunks (`10–14 KB`). Any new library must justify its gzip cost and be lazy-loaded if it exceeds 30 KB or touches WebGL.
