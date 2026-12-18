---
name: threejs-scene-architect
description: >-
  Architects modular, React-18-compatible 3D scenes for SAKHO115 using Three.js, React Three Fiber
  (v8), and Drei (v9). Enforces lazy-loaded Canvas boundaries, clean scene graphs, proper GPU
  disposal, mobile simplification, and non-WebGL static fallbacks.
---

# SAKHO115 — Three.js Scene Architect

Build purposeful, atmospheric 3D scenes for **SAKHO115** only where spatial depth genuinely elevates the experience (such as a Part 4 centerpiece or interactive dual-world portal).

## When to Activate
- Designing or implementing any interactive 3D canvas, camera rig, lighting setup, `.glb` model loader, or spatial portal using `three`, `@react-three/fiber`, or `@react-three/drei`.

## When Not to Activate
- Standard 2D UI, SVG architectural diagrams, or CSS transitions (keep those lightweight in 2D).
- Custom GLSL shader math inside materials (collaborate with `shader-effects-engineer`).

---

## Compatibility & Architecture Rules
- **React 18 Pinning**: Project runs React `18.3.1`. Always target `@react-three/fiber@^8` and `@react-three/drei@^9` (never v9/v10 without upgrading React).
- **Strict Separation**: Keep 3D scene components inside isolated modules (e.g., `src/parts/.../scene/`), separate from React UI state and content files.
- **Lazy Loading Mandatory**: Never import Three.js or `@react-three/fiber` in the initial landing bundle. Wrap `<Canvas>` scenes in `React.lazy(() => import(...))` + `<Suspense fallback={<StaticFallback />}>`.

## Workflow
1. **Justify 3D**: Confirm 2D SVG/CSS/WebP cannot achieve the goal more cleanly for low-end devices.
2. **Design Scene Graph**: Group logical entities (`<group name="skeleton-shrine">`), configure `PerspectiveCamera` with tight `near`/`far` planes, and clamp `<Canvas dpr={[1, 1.5]}>`.
3. **Lighting & Materials**: Prefer baked/unlit or lightweight `MeshStandardMaterial` over expensive `MeshPhysicalMaterial` transmission; keep shadow maps `<= 1024` or use `ContactShadows`.
4. **Render Loop Hygiene**: Mutate refs inside `useFrame((state, delta) => ...)`—**never** call React `setState` in `useFrame`. Use Zustand `getState()` for transient state reads.
5. **Cleanup & Fallback**: Dispose manually created `BufferGeometry`, `Material`, and `Texture` instances on unmount; provide a WebGL-unavailable / reduced-motion static image fallback.

---

## Performance & Accessibility
- Use `InstancedMesh` for repeated petals, ash, or bone fragments.
- Disable raycasting (`raycast={() => null}`) on non-interactive atmospheric layers.
- Pair every 3D scene with keyboard-accessible DOM controls (`immersive-interaction-architect`) and static fallback under `prefers-reduced-motion`.

## Quality Checklist
- [ ] Scene is lazy-loaded via `React.lazy` + `<Suspense>`.
- [ ] React 18 compatible package versions (`@react-three/fiber@^8`, `@react-three/drei@^9`).
- [ ] Zero `setState` calls inside `useFrame`.
- [ ] Explicit GPU resource disposal verified; WebGL fallback renders cleanly.

## References
- `.agents/skills/sakho115-development/references/library-catalog.md`
- `.agents/skills/sakho115-development/references/project-architecture.md`
