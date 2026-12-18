---
name: webgl-performance-engineer
description: >-
  Protects frame rate, memory, and initial load performance across desktop, low-end laptops,
  tablets, and mobile devices for SAKHO115. Governs GPU/CPU budgets, draw calls, texture
  compression, instancing, lazy loading, WebGL cleanup, and adaptive quality tiers.
---

# SAKHO115 — WebGL & Frontend Performance Engineer

Ensure **SAKHO115** runs smoothly on low-end integrated GPUs and mobile browsers without sacrificing visual craft.

## When to Activate
- Before adding any 3D scene, post-processing pass, particle system, large video/image asset, or heavy runtime dependency.
- Profiling or optimizing bundle size, draw calls, memory leaks, or mobile frame drops.

## When Not to Activate
- Pure copy updates or non-visual TypeScript type edits.

---

## Pre-Build Cost Assessment (Mandatory for Major Visual/3D Features)
Before implementing any 3D or heavy visual feature, evaluate and document:
1. **GPU Cost**: Fragment shader complexity, overdraw, post-processing passes.
2. **CPU Cost**: Per-frame JS math, raycasting, physics ticks.
3. **Memory Cost**: Texture dimensions (`width * height * 4`), geometry buffers, WASM binaries.
4. **Draw Calls**: Target `< 30` draw calls on mobile, `< 60` on desktop; merge static meshes or use `InstancedMesh`.
5. **Loading Cost**: Initial gzip JS budget (`<= 150 KB` initial), lazy chunk splitting (`React.lazy`).
6. **Mobile Impact**: Adaptive tiering (`useResponsive()` / `useDetectGPU`) reducing DPR, particles, and shadows.

---

## Hard Performance Rules
- **Never load 3D scenes at startup**: Dynamically import WebGL canvases only when their section/world becomes active.
- **Keep textures small & compressed**: Max `1024x1024` (`512x512` mobile); use WebP or KTX2/Basis—never uncompressed multi-megabyte PNGs.
- **Avoid expensive postprocessing & blur**: Disable `EffectComposer` on mobile/low-end tiers; avoid large CSS `backdrop-blur` over animating layers.
- **Clamp Particle Counts**: Max `20–40` particles on mobile; `<= 100` on desktop; prefer CSS-animated petals for lightweight atmospheric drift.
- **Lifecycle Cleanup**: Dispose Three.js geometries, materials, textures, and `WebGLRenderTarget`s on unmount; pause off-screen canvases with `frameloop="demand"` or `IntersectionObserver`.
- **Fallback & Reduced Motion**: Always provide a static WebP/SVG fallback and disable heavy effects under `prefers-reduced-motion`.

## Quality Checklist
- [ ] Initial landing JS remains lightweight (`<= 150 KB` gzip target).
- [ ] Heavy 3D/video assets lazy-loaded (`preload="none"` for intro video).
- [ ] Mobile tier reduces DPR, particles, and disables costly postprocessing.
- [ ] Explicit disposal verified with zero WebGL context leaks.

## References
- `.agents/skills/sakho115-development/references/dependency-strategy.md`
- `.agents/skills/sakho115-development/references/asset-pipeline.md`
