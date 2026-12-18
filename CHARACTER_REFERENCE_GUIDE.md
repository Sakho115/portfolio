# SAKHO115 — Character Consistency & Master Reference Guide

> **Identity**: **SAKHO115 — Skeleton, Blood & Roses**  
> **Art Direction Principle**: **Human Sakho** and **Skeleton Sakho** are two opposing expressions of the same person—never unrelated stock characters or inconsistent AI generations.  
> **Governance**: You (the Art Director / Creator) supply and approve the canonical master character references before any secondary poses, world scenes, or transformation frames are generated.

---

## 1. Existing Verified Character Anchors in Repository

Before generating new character artwork, note the canonical character files already present in the workspace (`public/assets/`):

| Existing File | Role in Repo | Visual Anchor Value |
| :--- | :--- | :--- |
| `public/assets/references/sakho-human-portrait.jpg` | Real photographic portrait of Ashok (Phone booth natural light study) | **Primary likeness ground truth** for Human Sakho facial proportions, hair, glasses, and expression |
| `public/assets/references/sakho-human-reference.jpg` | Existing Human Sakho stylized/artistic reference | Secondary styling & tone reference |
| `public/assets/characters/sakho-human-workspace.jpg` | Painterly workspace scene with Human Sakho, desk, rose under glass, headphones, cards | Environmental & warm lighting reference for Part 2 Human World |
| `public/assets/generated/human-sakho-portrait.webp` | Current Part 1D Human World card portrait | Must stay visually aligned with `sakho-human-portrait.jpg` |
| `public/assets/generated/skeleton-hero.webp` | Current Part 1A landing illustration (hooded skeleton with thorny vines & crimson roses) | **Primary garment & motif anchor** for Skeleton Sakho |
| `public/assets/generated/skeleton-world-portrait.webp` | Current Part 1D Skeleton World card portrait (crimson blood moon) | Secondary dramatic lighting reference for Skeleton World |

> **Critical Rule**: Do **not** overwrite or invent unapproved facial features, hairstyles, or wardrobe changes across secondary scenes. All future poses must reference the locked Master Reference Sheets (`HS-001` and `SK-001`).

---

## 2. Character Identity Profiles

### A. Human Sakho (Light Mode — Creation · Life · Art)
- **Represents**: Ashok's personal, reflective, artistic, everyday self—music, acoustic guitar, reading, sketching, cardistry, quiet mornings/golden-hour warmth.
- **Confirmed Baseline Visual Anchors** *(Art Director confirms/refines on Master Sheet `HS-001`)*:
  - **Facial Likeness**: Grounded strictly in `public/assets/references/sakho-human-portrait.jpg`—thick wavy dark hair, rectangular eyeglasses, neat mustache and light beard, thoughtful composed gaze.
  - **Apparel Direction**: Relaxed, tactile, editorial everyday wear (warm ivory, sand, muted charcoal/beige knitwear or soft linen/cotton crewneck; subtle blue or crimson thread accents when appropriate—never sterile corporate suits or futuristic armor).
  - **Body Proportions**: Naturalistic, grounded human proportions (realistic head-to-shoulder ratio, expressive hands for guitar fretting, sketching, and cardistry flourishes).
  - **Palette & Lighting**: Warm natural afternoon sunlight, soft dust motes, warm bone-white (`#F9F4E9`) and parchment (`#E8DBC7`) highlights, taupe shadows (`#8B6B57`), subtle dried-blood red (`#7A1E20`) motifs (e.g., a single crimson rose or book spine nearby).

### B. Skeleton Sakho (Dark Mode — Systems · Logic · Obsession)
- **Represents**: The stripped-back, relentless, analytical engineering architect—the structural framework beneath the flesh.
- **Confirmed Baseline Visual Anchors** *(Art Director confirms/refines on Master Sheet `SK-001`)*:
  - **Anatomical & Skull Form**: Aged ivory/bone skull (`#C9B6A4` / `#E6E1D6`) with realistic anatomical eye sockets, cheekbone crevices, and exposed bone hands/ribcage hints where appropriate—matching `public/assets/generated/skeleton-hero.webp`.
  - **Signature Garment**: Distressed off-white/bone-toned heavyweight hoodie patterned with organic **black thorny botanical vines** and **deep crimson roses** woven across the fabric and hood (`skeleton-hero.webp`). Never replace this signature hoodie with generic sci-fi cyberware or generic black cloaks without thorns/roses.
  - **The Rare Identity Signal**: Restrained `#38BDF8` **blue-flame spark** used exclusively as a tiny focal ember inside one eye socket or core crest—never flooding the scene like cyberpunk neon.
  - **Palette & Lighting**: Obsidian void (`#0B0B0B`), dramatic chiaroscuro rim lighting in crimson (`#7A1E20` / `#A8282B`) and cold moonlight ash (`#E6E1D6`), subtle drifting ash and crimson ink atmosphere.

### C. Shared Anatomical Continuity (The Dual-Identity Bridge)
For the **Human → Skeleton Transformation** (Part 1C & World Switch), both characters must align spatially:
1. **Shared Silhouette & Head Angle**: Master side/three-quarter poses (`HS-003` and `SK-003`) should match eye-line height, shoulder slope, and cranial tilt so a GLSL UV split/dissolve shader (`uProgress: 0 → 1`) transitions seamlessly across the same anatomical geometry.
2. **Signature Prop Echoes**: Crimson roses (`#7A1E20`) appear in both worlds—alive and sunlit in Human World; dark-inked, thorny, or shedding petals in Skeleton World.

---

## 3. Strict Consistency Rules

### What MUST Remain Consistent Across All Generations
1. Facial likeness & glasses of Human Sakho (matched to `sakho-human-portrait.jpg`).
2. Hooded bone skull + distressed bone-white hoodie with black thorns and crimson roses for Skeleton Sakho (matched to `skeleton-hero.webp`).
3. Realistic editorial/dark-romantic semi-painterly & photographic fidelity (never switch abruptly to chibi anime, low-poly cartoon, or glossy plastic 3D).
4. Unified color discipline (no purple/cyan neon gradients, no sterile `#FFFFFF` backdrops).

### What CAN Deliberately Change Per Scene
- **Pose & Action**: Playing blue acoustic guitar (`HW`), holding/flourishing a deck of playing cards, sketching at desk, standing among gothic ruins (`SW`), seated analytical silhouette.
- **Camera Framing**: Close-up detail (hands on cards/guitar/bone fingers), 3/4 editorial portrait, or wide environmental silhouette.
- **Layer Isolation**: Hero elements rendered with clean transparent alpha (`srgba`) or maskable silhouettes for parallax and shader dissolves.

---

## 4. Master Reference Creation Workflow (Step-by-Step Sequence)

Do **not** generate secondary scenes or transformations until Step 3 passes Art Director sign-off:

```text
[Step 1] Lock Human Sakho Master Sheet (HS-001)
   │     Upload `sakho-human-portrait.jpg` as primary face/likeness reference.
   │     Generate turnaround/hero master portrait + approve proportions & palette.
   ▼
[Step 2] Lock Skeleton Sakho Master Sheet (SK-001)
   │     Upload `skeleton-hero.webp` as primary hoodie/skull motif reference.
   │     Generate canonical full/upper-body master + approve skull, vines & roses.
   ▼
[Step 3] Dual-Identity Alignment Check (HS-003 + SK-003)
   │     Verify matching head angle, eye-line height, and shoulder alignment
   │     for shader transformation compatibility (`transformation-split`).
   ▼
[Step 4] Secondary Character Poses (Guitar, Desk, Cardistry, Ruins, Convergence)
   │     Always feed locked HS-001 or SK-001 as image-to-image / character ref.
   ▼
[Step 5] Layer Extraction & WebP Conversion
         Cut out foreground characters (`srgba` WebP) cleanly for parallax & GLSL.
```

---

## 5. Prompting Conventions for Image Generation Tools

Every prompt in `ASSET_REQUIREMENTS.md` follows a 7-part structured formula to preserve consistency:

1. **Reference Anchor Directive**: Explicit instruction referencing `[ATTACH HS-001 / sakho-human-portrait.jpg]` or `[ATTACH SK-001 / skeleton-hero.webp]`.
2. **Subject & Action**: Exact pose, expression, hands, garment textures, and props.
3. **Composition & Negative Space**: Exact screen quadrant placement so editorial typography (`SAKHO115`, pull quotes, buttons) has clean breathing room.
4. **Lighting & Color Palette**: Explicit hex-aligned tone cues (bone-white parchment `#F9F4E9`, dried-blood crimson `#7A1E20`, obsidian `#0B0B0B`, rare `#38BDF8` spark).
5. **Style & Medium**: Gothic editorial photography, tactile oil-and-ink painterly illustration, filmic 35mm grain—consistent with approved concept boards.
6. **Camera & Aspect Ratio**: Focal length feel (`50mm` / `85mm` editorial, shallow depth of field), ratio (`3:4`, `16:9`, `1:1`).
7. **Strict Negative Exclusions (`DO NOT INCLUDE`)**:
   - *"Do NOT include purple/magenta AI gradients, neon cyberpunk grids, glowing sci-fi HUD overlays, text or watermarks, extra fingers, distorted glasses, or modern futuristic armor."*

---

## 6. Art Director Validation Checklist (Before Submitting Any Character Asset to Code)

- [ ] **Likeness Check**: Does Human Sakho unmistakably match Ashok in `sakho-human-portrait.jpg` (hair texture, rectangular glasses frame, facial hair)?
- [ ] **Garment Check**: Does Skeleton Sakho wear the distressed bone hoodie with black thorny vines and crimson roses from `skeleton-hero.webp`?
- [ ] **Typography Breathing Room**: Does the frame leave clean negative space where overlaid editorial headlines or navigation sit?
- [ ] **No Fake Cropping**: Is this a dedicated original composition rather than a cropped collage from `design-system/references/`?
- [ ] **Format & Alpha Check**: If meant to float over parchment or obsidian (`transparent: true`), is the background genuinely alpha-transparent (`srgba`) with zero white/cream halo?
