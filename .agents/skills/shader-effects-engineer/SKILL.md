---
name: shader-effects-engineer
description: >-
  Engineers custom GLSL vertex/fragment shaders and GPU effects for SAKHO115—including crimson ink
  dissolves, human-to-skeleton reveals, parchment distortion, rose petal dissolves, and subtle
  blue-flame accents—with clear parameter documentation and low-end GPU fallbacks.
---

# SAKHO115 — Shader Effects Engineer

Craft bespoke, restrained GLSL `ShaderMaterial` effects tailored to **Skeleton, Blood & Roses** while protecting GPU frame budgets across low-end laptops and mobile devices.

## When to Activate
- Creating custom `ShaderMaterial` / `RawShaderMaterial` effects, UV distortions, procedural noise masks, dissolve transitions, or selective atmospheric shaders.

## When Not to Activate
- Standard CSS gradients, `opacity` fades, or SVG illustrations that already achieve the visual goal at zero GPU shader cost.

---

## SAKHO115 Signature Effect Palette
- **Crimson Ink Dissolve**: Simplex/value noise threshold (`smoothstep`) with burning `#7A1E20` / `#A8282B` edge rim revealing Skeleton World beneath Human parchment.
- **Human → Skeleton Rift**: Split UV displacement with glowing crimson seam and subtle `#38BDF8` blue-flame spark.
- **Moonlight / Parchment Distortion**: Gentle low-amplitude UV wave or radial vignette mask.
- **Smoke / Ash / Blue Flame Wisps**: Layered FBM noise (max 2–3 octaves on mobile!) with alpha falloff.

---

## Decision Rules & Shader Workflow
1. **Understand Before Writing**: Define the exact mathematical mapping (UV space, noise octaves, `smoothstep` edge width, blend mode) before generating GLSL.
2. **Simplicity First**: Start with analytical gradients and 2D value noise before 3D simplex/FBM loops. Avoid branching (`if/else`) and expensive `pow()`/`sin()` chains inside tight loops.
3. **Document Uniforms**: Clearly type and document every uniform (`uTime`, `uProgress`, `uMouse`, `uResolution`, `uColorPrimary`, `uIntensity`) in TypeScript.
4. **Update Without Re-renders**: Update `material.uniforms.uProgress.value` inside `useFrame` or GSAP `onUpdate`, never via React props on every frame.
5. **Mandatory Fallback**: If WebGL fails, GPU tier is low, or `prefers-reduced-motion` is active, fall back cleanly to `TransitionEngine`'s CSS/WebP sequence.

---

## Performance & Accessibility
- Keep fragment FBM octaves `<= 3` (or `2` on mobile); pre-bake complex static noise into a tiny `256x256` tileable texture rather than computing per-pixel every frame.
- Avoid stacking multiple full-screen postprocessing passes on top of heavy fragment shaders.

## Quality Checklist
- [ ] Every uniform is typed, bounded, and documented.
- [ ] Noise octaves and texture lookups minimized for integrated GPUs.
- [ ] Static / CSS fallback provided for non-WebGL and `prefers-reduced-motion`.
- [ ] Shader visually serves the SAKHO115 identity rather than generic sci-fi/cyberpunk tropes.

## References
- `.agents/skills/sakho115-development/references/library-catalog.md`
- `.agents/skills/sakho115-development/references/visual-design-system.md`
