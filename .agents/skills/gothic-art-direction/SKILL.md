---
name: gothic-art-direction
description: >-
  Visual art director for SAKHO115 (Skeleton, Blood & Roses). Enforces gothic editorial design,
  dark romanticism, dual-world color theory, deliberate typography hierarchy, negative space,
  character consistency, and bespoke asset standards across Human World and Skeleton World.
---

# SAKHO115 — Gothic Art Direction

Act as the visual art director for **SAKHO115: Skeleton, Blood & Roses**. Every page, section, and visual composition must feel like a curated independent artist's publication or dark-romantic engineering archive—never a generic SaaS or AI portfolio template.

## When to Activate
- Designing or refining any section, layout, hero composition, modal, or visual state in Parts 1–4.
- Selecting typography, color tokens, borders, textures, or creating/assigning visual assets.
- Reviewing UI for visual consistency, negative space, or character fidelity.

## When Not to Activate
- Pure TypeScript state logic, data schema refactoring, or build tooling with no visual surface.

---

## Visual Identity & Palette
- **Human World (Light Mode)**: Bone white (`#F9F4E9`), warm ivory, aged parchment (`#E8DBC7`), sand (`#D4B79F`), taupe (`#8B6B57`), ink black (`#1A1A1A`), and deliberate dried-blood crimson (`#7A1E20`).
- **Skeleton World (Dark Mode)**: Void black (`#0B0B0B`), obsidian night (`#1A0F0F`), blood (`#2B1113`), bone (`#C9B6A4`), ash (`#E6E1D6`), crimson (`#7A1E20` / `#A8282B`), and **rare `#38BDF8` blue flame accents**.

### Strict Aesthetic Prohibitions
- Never use generic cyberpunk, neon glows, purple AI gradients, green matrix rain, or sterile `#FFFFFF` backgrounds.
- Never scatter random decorative objects or wrap everything in glassmorphic cards.
- **Never** display or randomly crop concept boards (`design-system/references/`) into website UI.
- **Never** reuse a single portrait across unrelated sections.
- Preserve **Human Sakho** (thick wavy dark hair, rectangular glasses, neat mustache & light beard) and **Skeleton Sakho** (bone-white distressed hoodie with black thorny vines, crimson roses, ribcage detail).

---

## 9-Step Design Workflow (Mandatory Before Coding UI)
Before implementing any section, explicitly define:
1. **Purpose**: What story, identity facet, or system does this section communicate?
2. **Visual Hierarchy**: Primary focal element, secondary support, tertiary metadata.
3. **Composition**: Asymmetric editorial balance, negative space, mobile recomposition.
4. **Typography**: Strict role separation (`font-logo` `Instrument Serif` ONLY for `SAKHO115`; `font-editorial` `Cormorant Garamond` for headings & long-form prose; `font-signature` `Pinyon Script` for 1–2 restrained margin accents; `font-ui` `Space Grotesk` for uppercase controls; `font-mono` `JetBrains Mono` for coordinates/codes).
5. **Color**: Human parchment vs. Skeleton obsidian; crimson used strategically as focal signal.
6. **Assets**: Dedicated high-res WebP (`srgba` transparent on parchment) or bespoke SVG plate—no rectangular box seams.
7. **Interaction**: Meaningful hover depth, dossier inspection, or world switching.
8. **Motion**: Hand off choreography to `cinematic-motion-director` and `MotionSystem.ts`.
9. **Responsive Behavior**: Recompose grid spans cleanly for `< 768px` without shrinking typography to illegibility.

---

## Accessibility & Performance Rules
- Maintain >= 4.5:1 contrast on body text (`#1A1A1A` on `#F9F4E9`, `#E6E1D6` on `#0B0B0B`); never place dark text directly over busy crimson leaves or dark gradients without a scrim.
- Use procedural CSS/SVG paper grain (`sakho-paper-noise`) instead of heavy raster textures.

## Quality Checklist
- [ ] Zero generic AI/cyberpunk/SaaS card-grid patterns.
- [ ] Concept boards untouched; every visible image has a defined role in `AssetLoader.ts`.
- [ ] Transparent parchment illustrations have true alpha channels (`srgba`) with zero box seams.
- [ ] Typography roles strictly respected; no decorative font overuse.

## References
- `.agents/skills/sakho115-development/references/visual-design-system.md`
- `.agents/skills/sakho115-development/references/asset-pipeline.md`
