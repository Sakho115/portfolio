# SAKHO115 — Master Visual Asset Requirements Specification

> **Identity**: **SAKHO115 — Skeleton, Blood & Roses**  
> **Governance**: Do **not** substitute generic stock photos or cropped concept boards (`design-system/references/`). Every asset below has an exact placement, format, transparency rule, animation target, and copy-paste image generation prompt.  
> **Master Rule**: Generate and lock `HS-001` (Human Master) and `SK-001` (Skeleton Master) **first** per `CHARACTER_REFERENCE_GUIDE.md` before producing secondary character scenes.

---

## Priority Overview & Quick Index

| Priority | Asset IDs |
| :--- | :--- |
| **CRITICAL** | `HS-001`, `HS-002`, `HS-003`, `SK-001`, `SK-002`, `SK-003`, `HW-005`, `CN-001`, `TR-001`, `TX-003`, `PR-001`, `PR-002` |
| **HIGH** | `HW-001`, `HW-002`, `HW-003`, `HW-004`, `SW-001`, `SW-002`, `TR-002`, `TR-003`, `PR-003`, `PR-004`, `TX-001`, `TX-002`, `TX-004` |
| **MEDIUM** | `HS-004`, `SK-004`, `HW-006`, `HW-008`, `SW-003`, `SW-004`, `TR-004`, `PR-005`, `PR-006`, `PR-007`, `PR-008`, `PR-009`, `PR-010`, `TX-005` |
| **OPTIONAL** | `HW-007`, `PR-011`, `PR-012`, `TX-006` |

---

## CATEGORY A — CHARACTER IDENTITY

### `HS-001` — Master Human Sakho Character Reference Sheet
- **Asset ID**: `HS-001`
- **Asset Name**: Master Human Sakho Character Reference Sheet
- **Priority**: `CRITICAL`
- **Experience Location**: Offline Master Anchor (used to generate `HS-002`, `HS-003`, `HS-004`, and Human World scenes)
- **Purpose**: Establish the canonical, unchanging likeness, facial proportions, hair, glasses, and everyday editorial wardrobe of Human Sakho.
- **Visual Description**: Multi-view character turnaround study on clean warm parchment (`#F9F4E9`) showing Human Sakho in front view, three-quarter view, and side profile—matching Ashok's thick wavy dark hair, rectangular eyeglasses, neat mustache and light beard, wearing relaxed bone-white/oatmeal heavyweight knitwear or soft linen shirt.
- **Composition**: Clean three-panel horizontal turnaround sheet with balanced whitespace around each view; head-to-waist framing; clear silhouette separation.
- **Camera**: Eye-level, 85mm neutral portrait perspective with minimal lens distortion for accurate proportion mapping.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1536×864`
- **Format**: `PNG` (offline archival master)
- **Transparency**: Not required (`#F9F4E9` clean studio ground)
- **Layer Separation**: Single clean reference sheet
- **Character Consistency**: Must strictly match `public/assets/references/sakho-human-portrait.jpg`
- **Variants**: Desktop reference master only
- **Animation Plan**: Offline reference only; not rendered directly on site.
- **Technology**: Reference input for all downstream Image-to-Image / Character Consistency generations
- **Asset Generation Prompt**:
  > `[ATTACH public/assets/references/sakho-human-portrait.jpg as strict facial likeness reference]`. Editorial character reference sheet showing the exact young Indian man from the reference image in three aligned upper-body views: front view, three-quarter view, and clean side profile. Maintain identical thick wavy dark hair, rectangular eyeglasses, neat mustache and light beard, calm thoughtful expression, and natural proportions. Dressed in a relaxed warm oatmeal-beige heavyweight cotton long-sleeve pullover. Clean warm bone-white parchment studio backdrop (#F9F4E9), soft natural window daylight, fine editorial ink-and-photographic realism, subtle paper grain, balanced spacing between views. No text labels, no watermarks, no extra limbs, no distorted glasses, no cyberpunk elements, no neon colors, no sterile white background.

---

### `HS-002` — Human Sakho Sunlit Editorial Hero Cutout
- **Asset ID**: `HS-002`
- **Asset Name**: Human Sakho Sunlit Editorial Hero Cutout
- **Priority**: `CRITICAL`
- **Experience Location**: Part 2 — `HumanHome` right editorial plate (replaces/elevates static portrait framing)
- **Purpose**: Provide an intimate, sunlit, layered character focal point that separates cleanly from foreground roses and parchment background during GSAP pointer parallax.
- **Visual Description**: Three-quarter waist-up portrait of Human Sakho bathed in warm golden-hour window light, soft dark-taupe shadows, looking thoughtfully slightly toward the left editorial headline column.
- **Composition**: Subject anchored slightly right-of-center (`x: 55%`), leaving open upper-left breathing space for overlapping botanical roses (`HW-005`) and clean separation from background parchment.
- **Camera**: 85mm shallow depth of field (`f/2.0` editorial feel), eye-level.
- **Aspect Ratio**: `3:4`
- **Recommended Resolution**: `896×1200` (Desktop), `600×800` (Mobile)
- **Format**: `WebP` (primary `srgba`), `PNG` (offline source)
- **Transparency**: **Yes (`srgba` transparent background)** with crisp feathered hair/shoulder edges (zero cream box border)
- **Layer Separation**: Foreground Character Cutout (separate from `HW-005` rose stem and paper background)
- **Character Consistency**: `HS-001` Master Reference
- **Variants**: Desktop (`896×1200`), Mobile (`600×800`)
- **Animation Plan**: Midground plane in 3-layer GSAP `quickTo` mouse parallax (`0.4x` strength) + smooth scroll depth entry.
- **Technology**: GSAP / CSS `translate3d`
- **Asset Generation Prompt**:
  > `[ATTACH HS-001 / sakho-human-portrait.jpg as strict character reference]`. Editorial 3/4 portrait from waist up of Human Sakho, matching the exact face, thick wavy dark hair, rectangular glasses, and neat light beard of HS-001. Wearing a soft bone-ivory casual knit sweater, looking calmly toward the left with warm natural afternoon sunlight catching the side of his face and glasses. Painterly cinematic realism with tactile film grain, warm bone (#F9F4E9), sand (#D4B79F), and soft taupe (#8B6B57) lighting tones. Isolated on a completely uniform clean neutral background for clean alpha cutout, generous upper-left negative space, 3:4 aspect ratio, 85mm editorial lens feel. Do NOT include purple gradients, neon highlights, busy indoor clutter, text, watermarks, or extra fingers.

---

### `HS-003` — Human Sakho Transformation Anchor Pose
- **Asset ID**: `HS-003`
- **Asset Name**: Human Sakho Transformation Anchor Pose
- **Priority**: `CRITICAL`
- **Experience Location**: Part 1C (`TransitionEngine` / `ShaderTransitionCanvas`) & `WorldSwitcher`
- **Purpose**: Serve as the exact `uProgress = 0.0` starting texture for the Human → Skeleton GLSL rift/dissolve shader.
- **Visual Description**: Dramatic chiaroscuro close-up bust portrait of Human Sakho turned in matching three-quarter profile, illuminated by warm crimson-amber rim light against deep shadow.
- **Composition**: Skull, eye-line (`y: 42%`), chin angle, and shoulders strictly centered at fixed coordinates so pixel UV space aligns 1:1 with `SK-003`.
- **Camera**: 85mm medium close-up, straight eye-level horizon (`0°` roll).
- **Aspect Ratio**: `16:9` (or centered `1:1` UV card inside `16:9` shader viewport)
- **Recommended Resolution**: `1376×768`
- **Format**: `WebP`
- **Transparency**: Optional (dark obsidian/parchment studio vignette fade edges)
- **Layer Separation**: Character locked to identical framing grid as `SK-003`
- **Character Consistency**: `HS-001` Master Reference
- **Variants**: Unified `16:9` shader input texture
- **Animation Plan**: Bound as `uHumanTexture` in `crimsonRiftShader.ts`; dissolves into `SK-003` as `uProgress` scrubs `0.0 → 1.0`.
- **Technology**: R3F + GLSL `ShaderMaterial` + GSAP
- **Asset Generation Prompt**:
  > `[ATTACH HS-001 as strict character reference]`. Centered cinematic 16:9 medium bust portrait of Human Sakho facing right in a 3/4 dramatic profile, eyes centered vertically at ~42% frame height. Matching exact likeness, wavy dark hair, rectangular glasses, and light beard from HS-001. Dramatic directional golden-bone key light against a dark smoky obsidian-taupe shadow backdrop (#1A0F0F), subtle hint of warm parchment glow on skin. Generous dark negative space on both left and right edges, 85mm cinematic film still aesthetic, razor-sharp eyes. Do NOT include neon glow, sci-fi HUDs, text, watermarks, or distorted eyewear.

---

### `HS-004` — Human Sakho Seated Desk / Sketching Study
- **Asset ID**: `HS-004`
- **Asset Name**: Human Sakho Seated Desk / Sketching Study
- **Priority**: `MEDIUM`
- **Experience Location**: Part 2 — `AboutMe` or `CreativeGallery` featured human story plate
- **Purpose**: Depict Sakho actively immersed in quiet analog creativity rather than static posing.
- **Visual Description**: Over-the-shoulder / 3/4 candid editorial shot of Human Sakho seated at a wooden desk in warm afternoon light, sketching in an open paper notebook beside headphones and a single dark-crimson rose.
- **Composition**: Subject occupies lower-right two-thirds; sunlit window beam sweeps diagonally across top-left empty wall/parchment space.
- **Camera**: 50mm natural film perspective, gentle handheld editorial intimacy.
- **Aspect Ratio**: `4:3`
- **Recommended Resolution**: `1200×900`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single integrated editorial scene
- **Character Consistency**: `HS-001` Master Reference
- **Variants**: Desktop `1200×900`
- **Animation Plan**: Subtle scroll-linked parallax scale (`1.04 → 1.0`) via GSAP `ScrollTrigger`.
- **Technology**: GSAP `ScrollTrigger` + `useLazyAsset`
- **Asset Generation Prompt**:
  > `[ATTACH HS-001 as character reference]`. Intimate 4:3 candid editorial scene of Human Sakho seated at a warm rustic wooden desk in golden afternoon sunlight, leaning forward sketching with a wooden pencil into a thick cream paper sketchbook. Visible beside the sketchbook: matte studio headphones and a single dark dried-crimson rose (#7A1E20). Maintain exact hair, glasses, and facial likeness from HS-001. Warm bone-white (#F9F4E9), aged parchment (#E8DBC7), and natural dust motes dancing in diagonal sunlight, soft depth of field, 50mm film grain, clean uncluttered top-left background wall. Do NOT include glowing RGB keyboards, dual gaming monitors, neon lights, or text.

---

### `SK-001` — Master Skeleton Sakho Character Reference Sheet
- **Asset ID**: `SK-001`
- **Asset Name**: Master Skeleton Sakho Character Reference Sheet
- **Priority**: `CRITICAL`
- **Experience Location**: Offline Master Anchor (governs `SK-002`, `SK-003`, `SK-004`, and Skeleton World appearances)
- **Purpose**: Lock exact skull anatomy, bone patina, and the signature distressed bone-white thorny-vine & crimson-rose hoodie across all dark-world visuals.
- **Visual Description**: Three-view turnaround reference of Skeleton Sakho showing front, 3/4, and side profile in his signature distressed bone-white/ivory heavyweight hoodie embroidered/patterned with black thorny vines, deep crimson roses, and subtle ribcage weave—with one delicate `#38BDF8` blue-flame spark recessed inside the skull eye socket.
- **Composition**: Balanced horizontal three-view studio study over obsidian charcoal (`#0B0B0B` or neutral gray) so bone tones read cleanly.
- **Camera**: 85mm straight-on architectural portrait framing.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1536×864`
- **Format**: `PNG` (offline archival master)
- **Transparency**: Not required
- **Layer Separation**: Single reference sheet
- **Character Consistency**: Strictly anchored to `public/assets/generated/skeleton-hero.webp`
- **Variants**: Master offline turnaround only
- **Animation Plan**: Offline design anchor for image generation consistency.
- **Technology**: Image-to-Image master reference
- **Asset Generation Prompt**:
  > `[ATTACH public/assets/generated/skeleton-hero.webp as strict character & garment reference]`. Canonical dark-romantic character reference sheet showing Skeleton Sakho in three aligned upper-body views: front, 3/4 profile, and side profile. Aged bone skull (#C9B6A4) with realistic anatomical eye sockets and skeletal hands, wearing the exact distressed off-white bone-colored heavyweight hoodie covered in organic black thorny vines, intricate crimson blood-red roses (#7A1E20), and subtle ribcage motif from the reference. One subtle pinpoint ice-blue ember glow (#38BDF8) deep inside the shadow of one eye socket. Clean dark obsidian charcoal background (#0B0B0B), dramatic chiaroscuro rim light, dark gothic editorial engraving-meets-cinematic realism, 16:9 ratio. Do NOT include cyberpunk circuitry, neon pink/purple glows, plastic 3D textures, weapons, or text labels.

---

### `SK-002` — Skeleton Sakho Obsidian Hero Cutout
- **Asset ID**: `SK-002`
- **Asset Name**: Skeleton Sakho Obsidian Hero Cutout
- **Priority**: `CRITICAL`
- **Experience Location**: Part 3 — `SkeletonHome` hero plate & upgraded Part 1A right hero cutout (`skeleton-hero.webp`)
- **Purpose**: Provide an ultra-crisp transparent cutout of Skeleton Sakho that cleanly layers above both Part 1 bone parchment and Part 3 obsidian gothic ruins.
- **Visual Description**: Waist-up imposing 3/4 figure of Skeleton Sakho with hood drawn up, skeleton hand resting lightly near sternum/hoodie edge, crimson roses woven along shoulder and hood, subtle `#38BDF8` eye ember.
- **Composition**: Slight upward-angled monumental stature (`x: 55%`), leaving clean edge margin for left-aligned `SAKHO115` wordmark and quick-links.
- **Camera**: 85mm slight low-angle hero framing (`-5°` tilt), crisp detail across skull bone crevices and rose petals.
- **Aspect Ratio**: `3:4`
- **Recommended Resolution**: `896×1200` (Desktop), `600×800` (Mobile)
- **Format**: `WebP` (`srgba` true alpha), `PNG` offline source
- **Transparency**: **Yes (`srgba` transparent alpha background)** — mandatory zero border halo
- **Layer Separation**: Standalone character cutout layer
- **Character Consistency**: `SK-001` Master Reference
- **Variants**: Desktop (`896×1200`), Mobile (`600×800`)
- **Animation Plan**: Layered over `dark-ruins-backdrop` (`SW-001`) with GSAP `quickTo` parallax (`0.45x`) and subtle atmospheric breath float (`scale: 1 → 1.015`).
- **Technology**: GSAP / CSS `translate3d` / Optional R3F `Texture` plane
- **Asset Generation Prompt**:
  > `[ATTACH SK-001 / skeleton-hero.webp as strict character reference]`. Authoritative 3/4 waist-up dark-romantic portrait of Skeleton Sakho with deep hood raised, exposed weathered bone skull (#C9B6A4) and skeletal fingers near collar, wearing the distressed bone-ivory hoodie interlaced with dark thorny stems and velvet crimson roses (#7A1E20 / #A8282B). One tiny restrained sky-blue ember (#38BDF8) glinting in deep socket shadow. Dramatic crimson-and-moonlight rim lighting, clean isolated uniform backdrop for alpha extraction, crisp silhouette edges, 3:4 aspect ratio, high-editorial gothic craft. Do NOT include sci-fi visors, glowing laser eyes, neon purple/green accents, busy clutter, or text.

---

### `SK-003` — Skeleton Sakho Transformation Anchor Pose
- **Asset ID**: `SK-003`
- **Asset Name**: Skeleton Sakho Transformation Anchor Pose
- **Priority**: `CRITICAL`
- **Experience Location**: Part 1C (`TransitionEngine` / `ShaderTransitionCanvas`) & `WorldSwitcher`
- **Purpose**: Serve as the `uProgress = 1.0` target texture for the Human → Skeleton GLSL dissolve shader, aligned identically to `HS-003`.
- **Visual Description**: Centered bust portrait of Skeleton Sakho matching `HS-003`'s exact 3/4 head orientation and vertical eye-line (`y: 42%`), framed by smoky dark obsidian shadow and glowing crimson rose petals around the collar.
- **Composition**: Mirror-aligned craniofacial geometry with `HS-003` so eye sockets align directly behind Human Sakho's eyes during the split-rift shader pass.
- **Camera**: 85mm straight eye-level (`0°` roll), matched framing to `HS-003`.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1376×768`
- **Format**: `WebP`
- **Transparency**: No (matches `HS-003` dark obsidian shadow space)
- **Layer Separation**: Single aligned target texture
- **Character Consistency**: `SK-001` Master Reference
- **Variants**: Unified `16:9` shader target texture
- **Animation Plan**: Bound as `uSkeletonTexture` in `crimsonRiftShader.ts`, revealed progressively as crimson ink dissolves `HS-003`.
- **Technology**: R3F + GLSL `ShaderMaterial` + GSAP
- **Asset Generation Prompt**:
  > `[ATTACH SK-001 and HS-003 for exact head position & silhouette alignment]`. Centered 16:9 cinematic medium bust portrait of Skeleton Sakho facing right in exact 3/4 profile matching HS-003's eye-line height (~42%) and shoulder angle. Realistic aged bone skull (#C9B6A4) beneath the distressed bone hoodie with black thorny vines and crimson roses, a solitary pinpoint #38BDF8 blue-flame spark inside the shadow of the eye socket. Lit by moody blood-crimson rim light (#7A1E20) and cold moonlight against a deep smoky obsidian backdrop (#0B0B0B), floating ash particles in outer darkness. Do NOT include cybernetic plates, neon streaks, watermarks, or shifted head tilt.

---

### `SK-004` — Skeleton Sakho Anatomical Hands & Rose Detail
- **Asset ID**: `SK-004`
- **Asset Name**: Skeleton Sakho Anatomical Hands & Rose Detail
- **Priority**: `MEDIUM`
- **Experience Location**: Part 3 — `ResearchArchive` editorial divider / header plate
- **Purpose**: Visual anchor for research obsessions—symbolizing precision logic gripping fragile dark beauty.
- **Visual Description**: Dramatic macro study of skeletal bone fingers delicately holding a thorny crimson rose against cracked obsidian stone (`#0B0B0B`), crimson dust catching the edge light.
- **Composition**: Diagonal composition from bottom-left forearm toward upper-center rose bloom, leaving clean dark negative space on right for `LAB-01..04` titles.
- **Camera**: 100mm macro, razor-thin depth of field.
- **Aspect Ratio**: `4:3`
- **Recommended Resolution**: `1200×900`
- **Format**: `WebP`
- **Transparency**: Optional (`srgba` vignette or clean black `#0B0B0B` seamless fade)
- **Layer Separation**: Integrated plate
- **Character Consistency**: `SK-001` Master Reference (matching bone texture and rose styling)
- **Variants**: Desktop `1200×900`
- **Animation Plan**: Subtle `ScrollTrigger` slow parallax reveal (`opacity 0 → 1`, `translateY: 20px → 0`).
- **Technology**: GSAP `ScrollTrigger`
- **Asset Generation Prompt**:
  > `[ATTACH SK-001 for bone patina and crimson rose tone]`. Cinematic macro still-life of weathered skeletal bone fingers emerging from a bone-white thorny hoodie cuff, delicately holding a single dark velvet crimson rose with thorny stem against matte cracked black obsidian (#0B0B0B). Subtle crimson light edge and delicate ash motes, dramatic baroque chiaroscuro, 100mm macro lens, clean expansive dark negative space on right half for editorial text overlay. Do NOT include neon light rings, futuristic gloves, extra phalanges, or text.

---

## CATEGORY B — HUMAN WORLD (`Part 2`)

### `HW-001` — Blue Acoustic Guitar & Golden Window Still Life (Enhanced Layered Plate)
- **Asset ID**: `HW-001`
- **Asset Name**: Acoustic Guitar & Sunlit Window Chapter Plate
- **Priority**: `HIGH`
- **Experience Location**: Part 2 — `MyWorld` Chapter I (`Music`)
- **Purpose**: Elevate the existing `human-music.webp` concept with richer negative space and optional sunlight layer depth. *(Note: Current `/assets/generated/human-music.webp` can serve until an upgraded layered version is supplied.)*
- **Visual Description**: Quiet room corner bathed in late-afternoon amber sunlight: a weathered blue acoustic guitar resting near wooden windowsill, studio headphones resting on warm linen beside an open notebook.
- **Composition**: Subject grounded in lower-center/right, sunlit dust motes diagonal from upper-left; quiet breathable wall texture.
- **Camera**: 50mm eye-level still life, warm shallow focus.
- **Aspect Ratio**: `4:3`
- **Recommended Resolution**: `1200×900` (`800×600` mobile)
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single integrated plate (optional separate light-beam PNG overlay)
- **Character Consistency**: Matches `sakho-human-workspace.jpg` aesthetic
- **Variants**: Desktop (`1200×900`), Mobile (`800×600`)
- **Animation Plan**: Gentle `ScrollTrigger` subtle zoom settle (`scale: 1.05 → 1.0`) + warm dust drift CSS/SVG.
- **Technology**: GSAP `ScrollTrigger` + `useLazyAsset`
- **Asset Generation Prompt**:
  > Tactile sunlit editorial still-life photography in a quiet artist's bedroom: a deep slate-blue acoustic guitar leaning gently against warm aged plaster beside a wooden window casting golden afternoon light bars across parchment paper and matte black studio headphones. Soft dust motes floating in amber sunbeams, bone-white (#F9F4E9), sand (#D4B79F), taupe (#8B6B57), and subtle dried crimson accent, analog film grain, 50mm lens, 4:3 composition. Do NOT include glowing LEDs, electric rock amps, neon RGB strips, modern screens, or text.

---

### `HW-002` — Dark-Romance Clothbound Books & Dried Rose Plate
- **Asset ID**: `HW-002`
- **Asset Name**: Dark-Romance Books & Dried Crimson Rose Still Life
- **Priority**: `HIGH`
- **Experience Location**: Part 2 — `MyWorld` Chapter II (`Books & Reading`)
- **Purpose**: Tactile physical anchor for dark-romantic literary appreciation *(refining or confirming `/assets/generated/human-books.webp`)*.
- **Visual Description**: Stack of burgundy (`#4A1217`), bone-cream (`#F9F4E9`), and charcoal clothbound hardcover books resting on textured parchment paper, an open annotated page weighted by a dried deep-crimson rose and brass fountain pen nib.
- **Composition**: Centered asymmetric stack occupying bottom/center 60%, soft top margin space for chapter index framing.
- **Camera**: 50mm elevated 35-degree tabletop still-life view.
- **Aspect Ratio**: `4:3`
- **Recommended Resolution**: `1200×900`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Consistent with `human-books.webp`
- **Variants**: Desktop (`1200×900`)
- **Animation Plan**: Subtle hover depth shift + `EditorialSection` reveal.
- **Technology**: CSS `transform` / GSAP `ScrollTrigger`
- **Asset Generation Prompt**:
  > Moody warm editorial tabletop still-life on textured aged parchment (#F9F4E9 / #E8DBC7): a stack of clothbound vintage hardcover books in deep burgundy (#4A1217), cream linen, and matte black, one open deckle-edged book page with delicate handwritten ink margins, a dried velvet crimson rose (#7A1E20) pressed across the page, soft late-afternoon window shadow stripes, 50mm lens, natural tactile paper grain, 4:3 framing. Do NOT include legible modern book titles, glowing fantasy runes, e-readers, or bright neon colors.

---

### `HW-003` — Sketchbook Graphite & Crimson Ink Drawing Desk
- **Asset ID**: `HW-003`
- **Asset Name**: Graphite Sketchbook & Crimson Ink Study Plate
- **Priority**: `HIGH`
- **Experience Location**: Part 2 — `MyWorld` Chapter III (`Drawing & Sketching`) & `CreativeGallery`
- **Purpose**: Replace the generic inline SVG placeholder in Chapter III with authentic tactile handmade artwork photography/illustration.
- **Visual Description**: Open heavy-tooth cream sketchbook lying flat on parchment, revealing loose graphite anatomical ribcage/rose sketch lines, black fineliners, smudged charcoal dust, and a glass bottle of dark dried-blood crimson ink.
- **Composition**: Overhead flat-lay slightly angled (`15°`), balanced diagonally with open paper margins.
- **Camera**: 50mm overhead tabletop editorial lens.
- **Aspect Ratio**: `4:3`
- **Recommended Resolution**: `1200×900`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single photographic/painterly still life
- **Character Consistency**: Echoes Skeleton, Blood & Roses sketchbook origin
- **Variants**: Desktop (`1200×900`), Square `1:1` crop option for `CreativeGallery`
- **Animation Plan**: Subtle zoom & ink-reveal fade via GSAP `ScrollTrigger`; opens inside `CreativeGallery` lightbox.
- **Technology**: GSAP `ScrollTrigger` + `Motion` Lightbox
- **Asset Generation Prompt**:
  > Artisanal overhead flat-lay on warm aged parchment desk: an open textured cream watercolor sketchbook showing hand-drawn graphite pencil anatomy studies of thorny vines, a rose bloom, and loose ink crosshatching. Scattered thoughtfully around the book edges: sharpened wooden graphite pencils, a classic black ink fountain pen, charcoal dust smudges, and a small vintage glass bottle of deep crimson blood-red ink (#7A1E20). Warm directional daylight casting gentle shadows, authentic editorial craft aesthetic, 4:3 composition. Do NOT include digital drawing tablets, glowing styluses, sterile white backgrounds, or text watermarks.

---

### `HW-004` — Cardistry Playing Cards Tactile Cutout Layers
- **Asset ID**: `HW-004`
- **Asset Name**: Bespoke Crimson & Bone Playing Card Deck (Cardistry Layers)
- **Priority**: `HIGH`
- **Experience Location**: Part 2 — `MyWorld` Chapter IV (`Cardistry`) interactive flourish component
- **Purpose**: Power an interactive `@react-spring/web` tactile card fan where hovering/tapping spreads 5 individual custom cards instead of a static SVG rectangle.
- **Visual Description**: Individual custom gothic-editorial playing card back & face artwork in bone-ivory (`#F9F4E9`), fine black filigree thorns, crimson blood-rose center diamond (`#7A1E20`), and clean rounded borders (`1px` hairline).
- **Composition**: Centered symmetrical vintage playing card design (`2.5:3.5` Poker ratio) plus an optional hero still-life fan backdrop.
- **Camera**: Flat orthographic straight-on scan feel for individual card layers.
- **Aspect Ratio**: `5:7` (`Card Cutouts`) / `4:3` (`Still-Life Fallback`)
- **Recommended Resolution**: `500×700` per card face/back (`1200×900` for mobile static still-life)
- **Format**: `WebP` (`srgba` rounded corners)
- **Transparency**: **Yes (`srgba` transparent outer corners)**
- **Layer Separation**: 3–5 individual card sprites + 1 card-back sprite
- **Character Consistency**: Matches *Skeleton, Blood & Roses* gothic card motif in `sakho-human-workspace.jpg`
- **Variants**: 3 distinct face cards + 1 ornate back card (`500×700`), 1 static `4:3` fallback image
- **Animation Plan**: Stacked at center, fanned dynamically via `@react-spring/web` (`mass: 1, tension: 240, friction: 22`) on pointer move or mobile tap.
- **Technology**: `@react-spring/web` + CSS `transform3d`
- **Asset Generation Prompt**:
  > Top-down orthographic scan of a bespoke luxury dark-romantic playing card back design in aged bone-white parchment (#F9F4E9) and ink black (#1A1A1A), featuring intricate fine-line etched thorny rose vines encircling a subtle crimson (#7A1E20) geometric skull-and-rose filigree center emblem, thin sand border (#D4B79F), crisp vintage letterpress texture, 5:7 vertical playing card proportion on isolated clean dark ground. Do NOT include casino neon, glossy plastic reflections, tilted 3D perspective, or watermarks.

---

### `HW-005` — Foreground Crimson Botanical Roses & Thorny Stem Cutout
- **Asset ID**: `HW-005`
- **Asset Name**: Botanical Crimson Roses & Thorns Foreground Frame
- **Priority**: `CRITICAL`
- **Experience Location**: Part 1A (`EntranceLanding` framing) & Part 2 (`HumanHome` portrait overlay)
- **Purpose**: Guarantee genuine `srgba` alpha-transparent rose stems that can float directly over textured parchment and portrait corners without `mix-blend-mode` darkening artifacts.
- **Visual Description**: Detailed botanical ink-and-watercolor cluster of deep velvety crimson roses (`#7A1E20`, `#A8282B`) with dark crooked thorny stems and dark burgundy leaves.
- **Composition**: Sweeping L-shaped corner branch (anchored lower-left or upper-left) leaving 70% of canvas completely open and transparent.
- **Camera**: Straight-on botanical botanical plate illustration.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `1024×1024`
- **Format**: `WebP` (`srgba` alpha), `PNG` offline source
- **Transparency**: **Yes (`srgba` clean alpha channel mandatory)**
- **Layer Separation**: Standalone foreground framing layer
- **Character Consistency**: Matches roses embroidered on `SK-001` hoodie
- **Variants**: Desktop (`1024×1024`)
- **Animation Plan**: Highest parallax layer (`0.7x` GSAP `quickTo` offset) creating unmistakable foreground depth over `HS-002` and `SK-002`.
- **Technology**: GSAP `quickTo` / CSS `translate3d`
- **Asset Generation Prompt**:
  > Classic botanical ink and dark watercolor illustration of three lush deep-crimson velvet roses (#7A1E20 / #A8282B) with sharp dark-ink thorny stems and muted charcoal-olive leaves curving cleanly from the bottom-left corner upward. Rich painterly petals with subtle dried-blood shadows, crisp sharp botanical edges. Isolated cleanly on a pure solid unblemished flat background for seamless alpha extraction, large empty space across upper-right quadrant, 1:1 square plate. Do NOT include vase, pot, parchment paper grain inside the cutout, glitter, or text.

---

### `HW-006` — Atmospheric Gaming & Worldbuilding Study Plate
- **Asset ID**: `HW-006`
- **Asset Name**: Story-Driven Worlds & Quiet Night Desk Plate
- **Priority**: `MEDIUM`
- **Experience Location**: Part 2 — `MyWorld` Chapter V (`Gaming`)
- **Purpose**: Represent gaming as atmospheric worldbuilding and narrative craft rather than loud RGB esports clichés.
- **Visual Description**: Warm candlelit/desk-lamp study at dusk: matte mechanical keys or retro handheld/controller resting calmly beside an open dark-fantasy art book and steaming ceramic mug on parchment wood—soft moody dusk window in background.
- **Composition**: Warm amber foreground pool fading into deep taupe dusk shadows; clean upper negative space.
- **Camera**: 50mm moody cinematic depth of field.
- **Aspect Ratio**: `4:3`
- **Recommended Resolution**: `1200×900`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single integrated study
- **Character Consistency**: Aligns with Human World muted romantic warmth
- **Variants**: Desktop (`1200×900`)
- **Animation Plan**: Soft `EditorialSection` fade + gentle lamp-light warmth contrast hover.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Restrained cinematic dusk still-life in a quiet personal study: a matte charcoal minimalist controller resting beside a clothbound worldbuilding lore artbook and warm ceramic teacup on a weathered wooden desk under soft warm brass desk-lamp glow. Deep warm charcoal-taupe evening shadows outside a rain-misted window, subtle dried crimson bookmark ribbon, 50mm film photography, bone-cream and amber tones, 4:3 composition. Do NOT include neon RGB LEDs, glowing gaming chairs, chaotic energy-drink cans, purple sci-fi strips, or screen logos.

---

### `HW-007` — Quiet Curiosities & Collected Objects Shelf
- **Asset ID**: `HW-007`
- **Asset Name**: Artist's Open Curiosities Archive Shelf
- **Priority**: `OPTIONAL`
- **Experience Location**: Part 2 — `MyWorld` Chapter VI (`Other Curiosities`)
- **Purpose**: Replace placeholder SVG plate in Chapter VI with a poetic open archive visual.
- **Visual Description**: Wooden curio shelf holding an antique brass compass/magnifying glass, pressed crimson flower in glass frame, vintage 35mm film camera, and blank linen-bound notebooks waiting for future artifacts.
- **Composition**: Balanced horizontal shelf framing with intentional open shelf space on right symbolizing future chapters.
- **Camera**: 50mm level editorial framing.
- **Aspect Ratio**: `4:3`
- **Recommended Resolution**: `1200×900`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Matches Human World aged parchment & taupe mood
- **Variants**: Desktop (`1200×900`)
- **Animation Plan**: Static lazy-loaded editorial reveal.
- **Technology**: `useLazyAsset` + CSS
- **Asset Generation Prompt**:
  > Quiet museum-like personal wooden shelf bathed in soft diffused morning window light: a vintage matte-black 35mm analog film camera, a small pressed crimson rose specimen under glass, stacked blank cream linen journals, and polished antique brass pocket watch/compass, leaving open empty wooden space on the right shelf. Warm bone (#F9F4E9), sand (#D4B79F), and muted taupe (#8B6B57) palette, fine film grain, 4:3 editorial photography. Do NOT include sci-fi artifacts, neon signs, plastic figurines, or text.

---

### `HW-008` — Original Pencil & Crimson Ink Monograph Artwork (Gallery Slot)
- **Asset ID**: `HW-008`
- **Asset Name**: Original Sketchbook Study for Creative Gallery
- **Priority**: `MEDIUM`
- **Experience Location**: Part 2 — `CreativeGallery` (replaces duplicate placeholder `humanBooksStill` on `[Original Pencil Sketch]`)
- **Purpose**: Eliminate duplicate image reuse in `CreativeGallery` *(can be replaced by user's own real scanned sketch photo!)*.
- **Visual Description**: High-res scan/photo of a hand-drawn graphite & crimson ink study of tangled thorns blossoming around a delicate anatomical bone silhouette on aged cream cotton paper.
- **Composition**: Centered vertical ink composition with wide deckled paper margins.
- **Camera**: Flat orthographic paper scan.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `1024×1024`
- **Format**: `WebP`
- **Transparency**: No (paper ground fills tile seamlessly)
- **Layer Separation**: Single scan
- **Character Consistency**: Authentic *Skeleton, Blood & Roses* sketchbook tone
- **Variants**: `1:1` (`1024×1024`)
- **Animation Plan**: Opens cleanly inside `Motion` `AnimatePresence` lightbox on click/Enter.
- **Technology**: `Motion` Lightbox + `useLazyAsset`
- **Asset Generation Prompt**:
  > High-resolution flatbed scan of an expressive handmade graphite pencil and dark crimson ink drawing on warm textured cream cotton sketchbook paper (#F9F4E9): delicate anatomical ribcage lines entwined with thorny wild rose stems and two deep blood-red ink rose blooms (#7A1E20). Visible pencil pressure strokes, authentic smudged graphite shading, generous clean paper margins, 1:1 square scan. Do NOT include digital vectors, glowing edges, computer-generated perfection, or signatures/watermarks.

---

## CATEGORY C — SKELETON WORLD & PART 4 CONVERGENCE (`Part 3` & `Part 4`)

### `SW-001` — Obsidian Gothic Cathedral Ruins Multi-Depth Environment
- **Asset ID**: `SW-001`
- **Asset Name**: Obsidian Gothic Ruins & Blood-Moon Cathedral Layers
- **Priority**: `HIGH`
- **Experience Location**: Part 1D (`WorldSelection`), Part 3 (`SkeletonHome` hero backdrop)
- **Purpose**: Separate the distant blood moon/sky from foreground ruined gothic arches so desktop parallax (`quickTo` / `ScrollTrigger`) gives genuine architectural depth instead of one flat image.
- **Visual Description**: Two separated dark-romantic plates: **(A)** Distant stormy obsidian sky with misty crimson blood moon and faint ash horizon (`#0B0B0B`, `#2B1113`); **(B)** Cracked dark stone gothic cathedral arches & broken marble columns rising along side edges in deep silhouette (`srgba`).
- **Composition**: Open central corridor framing Skeleton Sakho (`SK-002`) cleanly in the foreground without visual noise behind typography.
- **Camera**: Wide 24mm dramatic architectural perspective looking slightly up into vaulted dark ruins.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1440×810` (`960×540` Mobile single-flattened version)
- **Format**: `WebP` (Opaque Sky `SW-001a` + `srgba` Transparent Arch Silhouette `SW-001b`)
- **Transparency**: `SW-001a`: No · `SW-001b`: **Yes (`srgba` central arch opening transparent)**
- **Layer Separation**: 2 layers (Distant Blood Moon Sky + Midground Cracked Gothic Arch)
- **Character Consistency**: Consistent with `dark-ruins-backdrop.webp`
- **Variants**: Desktop dual-layer (`1440×810`), Mobile unified fallback (`960×540`)
- **Animation Plan**: Sky moves at `0.15x` parallax, Arch moves at `0.35x` parallax; gentle `ScrollTrigger` slow drift downward into `ProjectArchive`.
- **Technology**: GSAP `ScrollTrigger` + `quickTo` (or subtle R3F parallax planes on `HIGH` tier)
- **Asset Generation Prompt (`SW-001a` Sky / `SW-001b` Ruins)**:
  > **Sky (`SW-001a`)**: Moody 16:9 dark gothic midnight atmosphere featuring a muted crimson blood moon (#7A1E20) partially veiled behind drifting obsidian storm clouds (#0B0B0B / #1A0F0F), subtle rising ember dust in deep abyssal shadows, expansive empty dark foreground, cinematic matte painting. **Ruins (`SW-001b`)**: Dramatic weathered black basalt gothic cathedral archways and cracked dark marble pillars framing the left and right edges with a completely open central void, subtle clinging thorny dark vines, dramatic crimson rim light along broken stonework, 24mm architectural wide angle. Do NOT include purple clouds, neon grids, sci-fi towers, or text.

---

### `SW-002` — Dried Black-Crimson Roses & Thorns Dark Cutout
- **Asset ID**: `SW-002`
- **Asset Name**: Dark Dried Crimson Roses & Obsidian Thorns Foreground Cutout
- **Priority**: `HIGH`
- **Experience Location**: Part 1D corner framing & Part 3 (`SkeletonHome` / `ExperienceTimeline` borders)
- **Purpose**: Dark-world counterpart to `HW-005`: withered, moody, razor-sharp dark-burgundy roses for obsidian backgrounds.
- **Visual Description**: Dried velvet crimson-black roses (`#4A1217`, `#7A1E20`) on jagged black thorny branches with subtle silver-ash rim light along petal edges.
- **Composition**: Sweeping corner cluster keeping > 65% canvas open for clean typography legibility.
- **Camera**: Straight-on botanical silhouette illumination.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `1024×1024`
- **Format**: `WebP` (`srgba` alpha), `PNG` offline source
- **Transparency**: **Yes (`srgba` clean alpha channel mandatory)**
- **Layer Separation**: Standalone foreground accent layer
- **Character Consistency**: Matches withered rose aesthetic of Skeleton World
- **Variants**: Desktop (`1024×1024`)
- **Animation Plan**: Subtle foreground parallax (`0.65x`) and gentle opacity fade on scroll.
- **Technology**: GSAP / CSS
- **Asset Generation Prompt**:
  > Gothic dark-romantic botanical illustration of dried dark burgundy-crimson roses (#4A1217 / #7A1E20) with sharp blackened thorny branches and withered charcoal petals caught in subtle cold silver-ash rim light. Hyper-detailed organic edges, deep shadow contrast, isolated cleanly on a uniform flat dark background for precise alpha cutout extraction, generous negative space, 1:1 ratio. Do NOT include glowing neon outlines, sparkles, water droplets, or text.

---

### `SW-003` — Blue-Flame Identity Crest Emblem (Interactive / High-Contrast Plate)
- **Asset ID**: `SW-003`
- **Asset Name**: Obsidian & Blue-Flame Ribcage Crest Plate
- **Priority**: `MEDIUM`
- **Experience Location**: Part 3 Footer Emblem / Part 1D Crest Detail / Optional Rive/R3F emblem face
- **Purpose**: Provide a dark-mode crisp obsidian version of `skeleton-crest` accented with restrained `#38BDF8` blue flame.
- **Visual Description**: Symmetrical gothic heraldic crest pairing an anatomical silver-bone ribcage and hooded skull medallion intertwined with crimson roses and a single delicate ice-blue flame spark (`#38BDF8`) suspended at the core sternum.
- **Composition**: Strictly centered symmetrical `1:1` crest with clean radial padding.
- **Camera**: Straight orthographic engraving/relief render.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `1024×1024`
- **Format**: `WebP` (`srgba` transparent)
- **Transparency**: **Yes (`srgba`)**
- **Layer Separation**: Isolated crest emblem
- **Character Consistency**: Directly adapts `public/assets/generated/skeleton-crest.webp` for dark `#0B0B0B` surfaces
- **Variants**: Unified `1024×1024` `srgba` WebP
- **Animation Plan**: Slow breathing glow opacity (`#38BDF8` core) or mapped onto R3F medallion plane in Part 4.
- **Technology**: CSS / R3F / Optional Rive state trigger
- **Asset Generation Prompt**:
  > `[ATTACH public/assets/generated/skeleton-crest.webp as structural layout reference]`. Centered symmetrical gothic heraldic emblem on pure isolated background for alpha extraction: intricate aged bone ribcage (#C9B6A4) cradling a small hooded skull at the apex, encircled by crimson velvet roses (#7A1E20) and sharp obsidian thorns, with one delicate crisp cobalt-cyan blue flame (#38BDF8) burning subtly at the center sternum. Fine etched metallic-bone relief lighting, 1:1 square proportion. Do NOT include bright neon rings, sci-fi holograms, or background cards.

---

### `SW-004` — Cracked Obsidian Architectural Column Vignette
- **Asset ID**: `SW-004`
- **Asset Name**: Obsidian Column & Crimson Vein Divider Plate
- **Priority**: `MEDIUM`
- **Experience Location**: Part 3 — Structural foreground parallax border between `EngineeringDomains` and `ExperienceTimeline`
- **Purpose**: Break vertical monotony across long dark engineering archives without heavy full-page 3D canvases.
- **Visual Description**: Tall vertical architectural fragment of weathered dark marble etched with fine crimson-gold hairline cracks and clinging thorn tendrils.
- **Composition**: Narrow vertical slice weighted to outer edge (`w: 35%`), leaving open void inside.
- **Camera**: Telephoto architectural detail (`135mm`) flattening texture.
- **Aspect Ratio**: `2:3`
- **Recommended Resolution**: `800×1200`
- **Format**: `WebP` (`srgba` alpha)
- **Transparency**: **Yes (`srgba`)**
- **Layer Separation**: Edge foreground plate
- **Character Consistency**: Matches `SW-001b` stone masonry
- **Variants**: Desktop only (hidden on `< 768px` mobile to protect content width)
- **Animation Plan**: Subtle vertical scrub parallax (`y: -40px → 40px`) via GSAP `ScrollTrigger`.
- **Technology**: GSAP `ScrollTrigger`
- **Asset Generation Prompt**:
  > Tall vertical architectural study of a fractured dark obsidian marble gothic column with thin hairline veins of deep dried-blood crimson (#7A1E20) and delicate creeping black thorn tendrils, subtle cold moonlight catching sharp chiseled stone edges. Isolated cleanly for alpha extraction on side margins, 2:3 vertical ratio. Do NOT include bright glowing lava cracks, neon cyan stripes, or text.

---

### `CN-001` — Part 4 Dual-World Convergence Centerpiece Emblem (2D Fallback & Texture Plate)
- **Asset ID**: `CN-001`
- **Asset Name**: Convergence — Dual-Identity Equilibrium Plate
- **Priority**: `CRITICAL`
- **Experience Location**: Part 4 — `ConnectionSection` hero focal centerpiece (renders directly on `LOW`/`MOBILE`/reduced-motion tiers and informs the 3D R3F astrolabe scene)
- **Purpose**: Visually synthesize Human World (bone parchment, living crimson rose, sunlight) and Skeleton World (obsidian stone, skeletal structure, `#38BDF8` ember) into one unified closing symbol.
- **Visual Description**: Circular gothic astrolabe/medallion divided harmoniously along a vertical organic seam: left half sculpted in warm bone-ivory parchment holding a blooming sunlit crimson rose and brass compass arc; right half sculpted in cracked obsidian holding exposed anatomical bone filigree, thorns, and a tiny `#38BDF8` flame ember—both halves clasped together by a central crimson ring.
- **Composition**: Centered symmetric `1:1` medallion floating in clean open breathing room (`40%` open periphery) so it works gracefully on both `#F9F4E9` and `#0B0B0B`.
- **Camera**: Orthographic sculptural frontal render with balanced directional light.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `1024×1024` (Desktop), `640×640` (Mobile)
- **Format**: `WebP` (`srgba` alpha), `PNG` offline source
- **Transparency**: **Yes (`srgba` true transparent background mandatory)** — must blend seamlessly onto BOTH Human parchment and Skeleton obsidian
- **Layer Separation**: Standalone medallion cutout (optionally split into inner core + outer rotating ring for 2.5D rotation)
- **Character Consistency**: Synthesizes motifs from `HS-001` & `SK-001`
- **Variants**: Unified `srgba` medallion (`1024×1024`), optional 3D `.glb` mesh if authored in Blender (`Section 8`)
- **Animation Plan**: Slow orbital rotation (`deg/s`) + pointer tilt inside R3F `<Canvas>` (`HIGH`/`MEDIUM`) or crisp CSS/GSAP slow breathing rotate on `LOW`/Mobile; stops cleanly under `prefers-reduced-motion`.
- **Technology**: `@react-three/fiber@^8` + `@react-three/drei@^9` + selective `Bloom` (`HIGH`), CSS/WebP fallback (`LOW`/`MOBILE`)
- **Asset Generation Prompt**:
  > Symbolic dark-romantic fine-art medallion sculpture suspended on a completely clean neutral background for transparent alpha cutout: a delicate circular gothic astrolabe split harmoniously down the middle. Left hemisphere crafted in warm sculpted bone-ivory and sunlit parchment intertwined with a vibrant crimson blooming rose and fine brass engraved arcs; right hemisphere forged in matte cracked obsidian stone intertwined with intricate skeletal bone rib-filigree, black thorns, and one tiny restrained sky-blue ember spark (#38BDF8). Both halves united smoothly by a central dried-blood crimson ring (#7A1E20). High-craft museum relic lighting, 1:1 centered composition with generous clear margin around outer edges. Do NOT include futuristic sci-fi HUDs, purple gradients, neon lasers, or text.

---

## CATEGORY D — TRANSITIONS (`Part 1C` & `WorldSwitcher`)

### `TR-001` — Human-to-Skeleton Molten Crimson Rift Mask & Transformation Plate
- **Asset ID**: `TR-001`
- **Asset Name**: Human-to-Skeleton Molten Crimson Rift Mask (`transformation-split` Dual Asset)
- **Priority**: `CRITICAL`
- **Experience Location**: Part 1C (`IntroController` post-video transition) & `TransitionEngine` (`human-to-skeleton`)
- **Purpose**: Provide both (1) a deterministic organic vertical fracture/ink-bleed grayscale mask (`TR-001-mask`) for the GLSL shader & CSS `mask-image` fallback, and (2) an upgraded `16:9` dual-identity centerpiece plate matching `HS-003` + `SK-003` alignment.
- **Visual Description**: **(A) Mask**: High-contrast organic black-to-white fractal ink-bleed seam radiating from vertical center outward with sharp jagged rose-thorn splinters. **(B) Fallback Split Plate**: Seamless fusion matching Human Sakho (left) fracturing into Skeleton Sakho (right) across glowing dried-crimson ink embers and subtle blood moon fog.
- **Composition**: Strict centered vertical split line (`x: 50%`) spanning `16:9` canvas.
- **Camera**: Matched `85mm` bust framing (`HS-003` / `SK-003`).
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1376×768` (Split Plate), `1024×576` (Grayscale Mask)
- **Format**: `WebP` (Split Plate) · `PNG-8` / lossless `WebP` (Grayscale Mask)
- **Transparency**: No (Mask uses pure grayscale luminance values `0..255`)
- **Layer Separation**: Separate Grayscale Mask input + Fallback Split image
- **Character Consistency**: Strictly anchored to `HS-003` (left) and `SK-003` (right)
- **Variants**: Desktop & Mobile compatible
- **Animation Plan**: Mask luminance threshold animated (`uProgress: 0 → 1`) inside `crimsonRiftShader.ts`; Split Plate shown briefly during CSS Tier-3 fallback transition.
- **Technology**: GLSL `ShaderMaterial` + GSAP (WebGL tiers) / CSS `clip-path` + `opacity` (Mobile/Low tiers)
- **Asset Generation Prompt**:
  > **Mask (`TR-001a`)**: High-contrast black and white organic ink-bleed fracture texture across 16:9 canvas: pure white (#FFFFFF) on left tapering across an intricate jagged dried-ink feathered seam down the center (`x: 50%`) with delicate botanical thorn-like ink splatters bleeding into pure black (#000000) on the right. Crisp grayscale only, zero color. **Split Plate (`TR-001b`, attach `HS-003` + `SK-003`)**: Dramatic 16:9 split portrait fusing Human Sakho (left face, glasses, wavy hair in warm amber rim light) seamlessly fracturing down the center across a glowing dried-blood crimson rift (#7A1E20 / #A8282B) and one pinpoint #38BDF8 spark into Skeleton Sakho (right skull, bone hoodie, thorny vines, crimson rose) against dark obsidian mist. Do NOT include purple cyberpunk glow or text.

---

### `TR-002` — Crimson Ink Bleed Organic Wipe Mask (`WorldSwitcher`)
- **Asset ID**: `TR-002`
- **Asset Name**: Organic Parchment-to-Obsidian Ink Spread Mask
- **Priority**: `HIGH`
- **Experience Location**: `WorldSwitcher` (`enter-human`, `enter-skeleton`, `world-switch`)
- **Purpose**: Replace plain circular CSS `radial-gradient` wipes with an authentic liquid crimson-ink watercolor bleed across paper texture.
- **Visual Description**: Radial expanding organic watercolor/ink bleed texture: dense solid black core radiating ragged feathered botanical tendrils outward toward solid white perimeter.
- **Composition**: Radial epicenter slightly off-center (`x: 50%, y: 45%`) expanding evenly to all corners.
- **Camera**: Orthographic flat ink scan.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1024×576`
- **Format**: `WebP` (lossless grayscale) or `PNG`
- **Transparency**: No (luminance ramp `0..255` used by shader/mask)
- **Layer Separation**: Single luminance texture
- **Character Consistency**: Echoes handmade fountain ink aesthetic
- **Variants**: Single `1024×576` mask (used bidirectionally by inverting threshold)
- **Animation Plan**: Shader threshold `step` / `smoothstep(uProgress)` paints crimson edge `#7A1E20` along the ink front over `600ms`.
- **Technology**: GLSL `ShaderMaterial` + GSAP (Desktop) / CSS opacity crossfade (Mobile)
- **Asset Generation Prompt**:
  > High-contrast black and white grayscale watercolor ink-bleed bloom expanding from center of a 16:9 frame on textured watercolor paper: dense pure black ink center bleeding outward in authentic capillary paper tendrils, feathering organically toward pure white edges. Pure grayscale luminance map only, zero gray vignette artifacts, zero text.

---

### `TR-003` — Floating Crimson Rose Petal Sprite Set
- **Asset ID**: `TR-003`
- **Asset Name**: Crimson Rose Petal Cutouts (`2x2` Atlas or 4 Isolated Sprites)
- **Priority**: `HIGH`
- **Experience Location**: `TransitionEngine` burst (`1C`), Part 1D (`WorldSelection`), Part 3 `SkeletonHome` (`HIGH` `InstancedMesh` particles)
- **Purpose**: Replace rounded CSS `<span>` ovals with genuine botanical crimson rose petals (`srgba` WebP) when particles are active.
- **Visual Description**: Four distinct isolated fallen dark-crimson velvet rose petals (`#7A1E20`, `#A8282B`, `#4A1217`) seen at varied curl angles (flat open, slightly cupped, curled edge, dark bruised petal).
- **Composition**: `2x2` clean grid atlas (`1024×1024`) with equal `512×512` quadrants and clean padding around every petal edge.
- **Camera**: Orthographic overhead macro photography.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `512×512` (mobile/sprite atlas) or `1024×1024`
- **Format**: `WebP` (`srgba` alpha), `PNG` offline source
- **Transparency**: **Yes (`srgba` mandatory)**
- **Layer Separation**: `2x2` UV sprite atlas (for single-draw-call `InstancedMesh` shader UV offset!)
- **Character Consistency**: Matches crimson petals of `HW-005` and `SW-002`
- **Variants**: Single `512×512` `2x2` atlas
- **Animation Plan**: Driven on GPU via `InstancedMesh` (`<= 35` petals desktop `HIGH`) or 4–6 lightweight DOM `<img>` CSS drifts (`MEDIUM`), disabled completely on `prefers-reduced-motion`.
- **Technology**: Three.js `InstancedMesh` + GLSL UV quadrant offset / CSS `translate3d`
- **Asset Generation Prompt**:
  > Clean orthographic 2x2 grid sprite atlas of four distinct isolated fallen dark-crimson velvet rose petals (#7A1E20 / #A8282B) showing natural curled organic petal veins and deep burgundy bruised shadows. Each petal centered cleanly inside its own 1/4 quadrant with ample margin separating quadrants, zero overlap, isolated on pure solid flat unblemished background for clean alpha cutout extraction, 1:1 square aspect ratio. Do NOT include stems, grid lines, water droplets, glitter, or text.

---

### `TR-004` — Atmospheric Obsidian Smoke & Ember Wisp Alpha Overlay
- **Asset ID**: `TR-004`
- **Asset Name**: Subtle Gothic Smoke & Ash Wisp Texture
- **Priority**: `MEDIUM`
- **Experience Location**: Part 1C Transition & Part 3 `SkeletonHome` background drift (`HIGH`/`MEDIUM` only)
- **Purpose**: Provide soft billowing obsidian-gray smoke depth without expensive multi-octave per-pixel FBM shader loops on integrated GPUs.
- **Visual Description**: Seamless horizontal tileable mist/smoke wisp layer in muted translucent bone-ash gray (`#C9B6A4` / `#E6E1D6` faint wisps) fading cleanly toward black transparency (`0%` alpha top and bottom).
- **Composition**: Soft wispy plumes drifting horizontally across middle 60% vertical band.
- **Camera**: Flat atmospheric plate.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1024×576`
- **Format**: `WebP` (`srgba` alpha)
- **Transparency**: **Yes (`srgba` soft smoke alpha)**
- **Layer Separation**: Standalone additive/normal alpha mist layer
- **Character Consistency**: Subtle understated gothic mist (never blinding fog)
- **Variants**: Single `1024×576` seamless horizontal plate
- **Animation Plan**: Slow horizontal UV pan (`uTime * 0.02`) in shader or gentle CSS `translateX` loop (`20%` opacity max).
- **Technology**: GLSL UV scroll / CSS `translate3d`
- **Asset Generation Prompt**:
  > Seamless horizontally tileable wispy translucent smoke tendrils in muted warm ash-gray (#C9B6A4) drifting softly across pure pitch-black void (#0B0B0B), gentle delicate cathedral incense curls, fading smoothly to zero smoke along top and bottom borders, understated moody gothic atmosphere, 16:9 texture plate. Do NOT include thick opaque white clouds, green fog, neon blue smoke, or text.

---

## CATEGORY E — PROJECT VISUALS (`Part 3: ARC-01` through `ARC-12`)

> **Important Scope Integrity Rule**: Every project ID below corresponds strictly to the actual verified projects in `src/parts/part3-skeleton/data/skeletonContent.ts`. Bespoke `16:9` dark-romantic engineering visuals (`PR-001`–`PR-012`) will elevate the Archive cards and `ProjectDetailModal` headers, while existing `ProjectVisualPlate.tsx` SVGs remain available as crisp interactive architecture schematics inside modal tabs.

### `PR-001` — `ARC-01` BLACKWALL (AI Security Firewall)
- **Asset ID**: `PR-001`
- **Asset Name**: BLACKWALL — AI Security Firewall Visual Plate
- **Priority**: `CRITICAL`
- **Experience Location**: Part 3 `ProjectArchive` Flagship Card (`ARC-01`) & `ProjectDetailModal` banner
- **Purpose**: Give the flagship AI security firewall an unforgettable visual metaphor of an impenetrable obsidian perimeter defending an AI core.
- **Visual Description**: Monumental matte-obsidian architectural monolith wall bisected by razor-thin glowing dried-crimson security strata (`#7A1E20`), deflecting fractured shards of hostile corrupted light vectors before they reach a calm glowing `#38BDF8` protected diamond core nestled deep inside the citadel vault.
- **Composition**: Symmetrical fortress-gate geometry slightly receding in deep atmospheric dark space, leaving clean lower-left corner shadow for `ARC-01 · BLACKWALL` overlay labels.
- **Camera**: 35mm dramatic low-angle architectural perspective.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single bespoke dark editorial artwork
- **Character Consistency**: Skeleton World palette (`#0B0B0B`, `#2B1113`, `#7A1E20`, pinpoint `#38BDF8`)
- **Variants**: Desktop (`1280×720`, serves mobile cleanly via `srcset`/responsive container)
- **Animation Plan**: Subtle hover `scale(1.03)` + crimson border luminescence on card hover; static inside modal.
- **Technology**: CSS / `Motion` Card + `useLazyAsset`
- **Asset Generation Prompt**:
  > Dramatic 16:9 dark architectural fine-art illustration representing an AI security monolith ("BLACKWALL"): massive matte black basalt obsidian defense slabs etched with thin vertical dried-crimson containment seams (#7A1E20) standing guard in dark mist (#0B0B0B). Hostile jagged crimson vector shards shatter harmlessly against the outer stone barrier while deep inside the sanctuary chamber glows one calm, protected geometric cobalt-blue core (#38BDF8). Moody architectural volumetric rim light, fine charcoal texture, gothic-minimalist engineering aesthetic, dark lower-left shadow corner for text legibility. Do NOT include glowing green Matrix code, cartoon padlocks, neon purple cyber grids, or text/logos.

---

### `PR-002` — `ARC-02` TRACE (Targeted Risk Analysis & Crypto Evidence)
- **Asset ID**: `PR-002`
- **Asset Name**: TRACE — Crypto Forensics & Transaction Graph Plate
- **Priority**: `CRITICAL`
- **Experience Location**: Part 3 `ProjectArchive` Flagship Card (`ARC-02`) & `ProjectDetailModal`
- **Purpose**: Visualize targeted victim-anchored wallet traversal and explainable graph forensics without generic stock blockchain clichés.
- **Visual Description**: Dark forensic obsidian slate map where delicate bone-ivory hairlines (`#C9B6A4`) trace branching nodes outward from a glowing crimson source point (`#A8282B`), illuminating suspicious clustered hops in deep blood-red ink trails while distant clean ledger nodes stay muted charcoal.
- **Composition**: Left-to-right directed graph expansion anchored around `x: 25%, y: 50%`, cascading across three temporal depth planes.
- **Camera**: Elevated oblique isometric-editorial lens (`35°` tilt), shallow depth of field fading edges into obsidian darkness.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single artwork
- **Character Consistency**: Skeleton World forensic obsidian palette
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Subtle parallax zoom on hover; paired inside modal with interactive SVG topology view (`ProjectVisualPlate.tsx`).
- **Technology**: CSS / `Motion` + `useLazyAsset`
- **Asset Generation Prompt**:
  > Refined 16:9 dark forensic visualization illustration on deep matte obsidian slate (#0B0B0B): an intricate three-dimensional constellation of crystalline bone-colored data nodes (#C9B6A4) connected by fine gossamer hairlines. From one pulsing crimson origin node (#A8282B) on the left, targeted branching blood-red risk pathways (#7A1E20) illuminate suspicious multi-hop transaction clusters leading toward an isolated dark monolith terminal on the right, subtle coordinate grid etched faintly into dark marble floor. Shallow cinematic bokeh at frame edges, gothic analytical precision. Do NOT include golden Bitcoin coins, neon cyan cyberpunk holograms, stock charts, or text.

---

### `PR-003` — `ARC-03` MIRROR (Intelligent Risk & Route Optimization)
- **Asset ID**: `PR-003`
- **Asset Name**: MIRROR — Spatial Risk & Resilient Route Topology Plate
- **Priority**: `HIGH`
- **Experience Location**: Part 3 `ProjectArchive` Card (`ARC-03`) & `ProjectDetailModal`
- **Purpose**: Depict risk-aware route optimization navigating dynamic disruption zones.
- **Visual Description**: Topographic relief carved in matte black obsidian stone (`#0B0B0B` / `#1A0F0F`) showing elevated crimson threat contours (`#7A1E20`) avoided by a razor-sharp luminous bone-white & subtle `#38BDF8` resilient path weaving safely between terrain ridges.
- **Composition**: Sweeping diagonal ridge terrain from lower-left toward upper-right horizon; clean dark top margin.
- **Camera**: High-altitude oblique cartographic lens.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Skeleton World topographic minimalism
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Gentle hover zoom & subtle border gleam.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Minimalist 16:9 dark cartographic architectural illustration: sculpted matte black obsidian topographic terrain contours (#0B0B0B) with glowing deep crimson hazard basins (#7A1E20 / #2B1113) representing risk zones. Threading gracefully around the threat valleys is one continuous crisp bone-ivory trajectory line (#E6E1D6) accented by subtle pale-blue waypoint ticks (#38BDF8). Overhead studio rim lighting accentuating paper-cut topographic layers, clean moody dark margins, architectural precision. Do NOT include cartoon GPS pins, Google Maps streets, bright neon green lines, or text.

---

### `PR-004` — `ARC-04` PHANTOM (Deception & Threat Network Analysis)
- **Asset ID**: `PR-004`
- **Asset Name**: PHANTOM — Deception Surfaces & Threat Shadow Plate
- **Priority**: `HIGH`
- **Experience Location**: Part 3 `ProjectArchive` Card (`ARC-04`) & `ProjectDetailModal`
- **Purpose**: Visually communicate honeypots, decoy labyrinths, and obscured adversary detection.
- **Visual Description**: Atmospheric dark gothic mirror-corridor of translucent obsidian glass monoliths casting doubled spectral reflections, where subtle crimson tripwire filaments reveal hidden lateral shadows weaving between decoy pillars.
- **Composition**: Centered perspective corridor fading into dark smoke.
- **Camera**: 50mm moody symmetrical architectural frame.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single artwork
- **Character Consistency**: Skeleton World chiaroscuro mood
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Hover scale reveal + modal banner.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Moody 16:9 architectural dark fine-art study depicting security deception ("PHANTOM"): staggered translucent smoked-obsidian glass monoliths arranged inside a misty pitch-black hall (#0B0B0B), subtle mirrored ghost reflections shifting between pillars, laced with gossamer crimson tripwire threads (#7A1E20) illuminated wherever a dark shadowy trace crosses between decoy planes. High-contrast noir gothic chiaroscuro, understated smoke, fine texture. Do NOT include cartoon ghosts, sci-fi lasers, neon purple reflections, or text.

---

### `PR-005` — `ARC-05` GENESIS (Next-Generation Platform Concept)
- **Asset ID**: `PR-005`
- **Asset Name**: GENESIS — Foundational Systems Core Visual Plate
- **Priority**: `MEDIUM`
- **Experience Location**: Part 3 `ProjectArchive` Card (`ARC-05`)
- **Visual Description**: Minimalist architectural foundation stone: suspended interlocking obsidian and brushed bone-metal rings orbiting a quiet dark geometric seed prism on black slate.
- **Composition**: Centered sculptural geometry with wide dark obsidian breathing room.
- **Camera**: 85mm studio sculptural lighting.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Skeleton World architectural craft
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Card hover transition + modal display.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Sculptural 16:9 dark industrial architectural illustration: interlocking matte charcoal iron and aged bone-ivory concentric rings (#C9B6A4) suspended motionless above a black basalt plinth, surrounding a small sharp obsidian prism etched with one crimson hairline seam (#7A1E20). Dramatic minimal museum spotlighting in void darkness (#0B0B0B), crisp shadows. Do NOT include glowing sci-fi portals, neon rings, generic stock planets, or text.

---

### `PR-006` — `ARC-06` XADEN (AI Interview & Career Preparation Assistant)
- **Asset ID**: `PR-006`
- **Asset Name**: XADEN — Structured Technical Dialectics Plate
- **Priority**: `MEDIUM`
- **Experience Location**: Part 3 `ProjectArchive` Card (`ARC-06`)
- **Visual Description**: Editorial study of two opposing architectural obsidian lecterns / geometric slate tablets facing across a taut crimson focal thread symbolizing structured technical dialogue, preparation, and precision.
- **Composition**: Balanced left-right symmetry over dark etched architectural grid.
- **Camera**: 50mm architectural interior view.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Skeleton World sober obsidian palette
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Hover scale + modal header.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Minimalist 16:9 dark studio architectural metaphor for technical readiness and dialogue ("XADEN"): two facing matte black stone pedestals etched with crisp white-bone structural schematics (#C9B6A4), connected across a calm void (#0B0B0B) by fine parallel crimson resonance lines (#7A1E20) and a single tiny #38BDF8 focal spark at midpoint. Clean museum lighting, sharp shadows. Do NOT include fake dashboard UI screenshots, cartoon robots, glowing speech bubbles, or text.

---

### `PR-007` — `ARC-07` NexaVerse (Technology & Product Ecosystem)
- **Asset ID**: `PR-007`
- **Asset Name**: NexaVerse — Modular Ecosystem Constellation Plate
- **Priority**: `MEDIUM`
- **Experience Location**: Part 3 `ProjectArchive` Card (`ARC-07`)
- **Visual Description**: Refined celestial-architectural orrery on obsidian slate: six orbiting modular bone-stone polyhedra linked by fine burgundy and hairline brass orbits around one dark central ring.
- **Composition**: Centered wide orbital plane (`16:9`) fading softly into dark margins.
- **Camera**: 50mm elevated studio tabletop perspective.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Skeleton World ecosystem motif
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Card hover + modal display.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Dark architectural museum study on obsidian background (#0B0B0B): a finely crafted mechanical orrery of matte charcoal iron and bone-ivory polyhedral nodes (#C9B6A4) orbiting along thin etched deep-crimson concentric tracks (#7A1E20) around a dark central ring monolith. Subtle directional rim light, tactile matte stone and metal surfaces, understated gothic engineering tone, 16:9 framing. Do NOT include neon galaxies, purple space nebulae, cartoonish glowing orbs, or text.

---

### `PR-008` — `ARC-08` Project Drishti (AI Situational Awareness)
- **Asset ID**: `PR-008`
- **Asset Name**: Project Drishti — Optical Horizon & Forecasting Aperture Plate
- **Priority**: `MEDIUM`
- **Experience Location**: Part 3 `ProjectArchive` Card (`ARC-08`)
- **Visual Description**: Precision matte-black camera/astrolabe mechanical aperture iris opening over etched predictive horizon arcs (`#C9B6A4`), framing one crisp focal risk signal in crimson and pale blue light (`#7A1E20` / `#38BDF8`).
- **Composition**: Centered circular lens framing with sharp mechanical blades extending into dark shadows.
- **Camera**: 85mm close architectural lens study.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Skeleton World dark precision aesthetic
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Card hover + modal header.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Moody 16:9 macro study of a precision matte-black mechanical optical aperture iris embedded in dark basalt slate (#0B0B0B), revealing faint etched bone-ivory forecasting coordinate arcs (#C9B6A4) inside the dark glass optics and one restrained crimson-and-pale-blue focal reflection (#7A1E20 / #38BDF8). Fine brushed gunmetal blades, dramatic rim light, gothic-technical editorial craft. Do NOT include Terminator red glowing HUD targets, neon grids, human eyeballs, or text.

---

### `PR-009` — `ARC-09` Project Harvey (Agentic Compliance & Fraud Signal)
- **Asset ID**: `PR-009`
- **Asset Name**: Project Harvey — Forensic Document & Fraud Signal Plate
- **Priority**: `MEDIUM`
- **Experience Location**: Part 3 `ProjectArchive` Card (`ARC-09`)
- **Visual Description**: Dark obsidian editorial ledger study: translucent frosted slate sheets layered cleanly over dark stone, where one hidden crimson seal anomaly fractures cleanly under an oblique beam of bone-white verification light.
- **Composition**: Overlapping diagonal planar sheets across center, generous dark margins.
- **Camera**: 50mm elevated studio still life.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Skeleton World obsidian & crimson rigor
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Card hover + modal header.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Dramatic 16:9 dark minimalist still-life symbolizing document compliance and anomaly detection: layered translucent dark smoked-slate glass plates stacked at precise angles over matte black obsidian (#0B0B0B). Beneath the crisp layers, an oblique pale-bone inspection beam highlights one hairline dried-blood crimson fracture anomaly (#A8282B). Clean austere shadows, architectural texture. Do NOT include illegible AI gibberish contracts, cartoon magnifying glasses, neon green checkmarks, or text.

---

### `PR-010` — `ARC-10` LUVION Portal (Credential Verification Registry)
- **Asset ID**: `PR-010`
- **Asset Name**: LUVION Portal — Wax Seal & Cryptographic Registry Plate
- **Priority**: `MEDIUM`
- **Experience Location**: Part 3 `ProjectArchive` Card (`ARC-10`)
- **Visual Description**: Tactile bridge between classical authenticity and modern registry systems: a deep dried-crimson geometric wax-style signet crest embossed cleanly into brushed dark obsidian slate alongside hairline bone verification ticks.
- **Composition**: Off-center right architectural seal balanced by faint coordinate rulings on left.
- **Camera**: 85mm crisp sculptural relief lighting.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Bridges rose/seal motif into Skeleton archive
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Card hover + modal header.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Austere 16:9 dark studio sculptural detail: an embossed geometric deep-crimson signet seal (#7A1E20) set flush into brushed dark charcoal obsidian slate (#1A0F0F), flanked by delicate hairline bone-ivory verification grid ticks (#C9B6A4) and soft directional rim lighting against pitch-black shadow (#0B0B0B). Tactile matte wax-and-stone texture, gothic editorial precision. Do NOT include fake certificate text, readable names, QR codes, neon borders, or watermarks.

---

### `PR-011` — `ARC-11` Nexume (AI Career & Context Intelligence)
- **Asset ID**: `PR-011`
- **Asset Name**: Nexume — Context Extraction Index Plate
- **Priority**: `OPTIONAL`
- **Experience Location**: Part 3 `ProjectArchive` Card (`ARC-11`)
- **Visual Description**: Minimalist obsidian filing monoliths arranged like architectural index tabs illuminated subtly along top edges by bone-ash rim light and a single crimson bookmark thread.
- **Composition**: Rhythmic diagonal perspective of dark vertical plates receding into shadow.
- **Camera**: 50mm architectural rhythm study.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Skeleton World architectural uniformity
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Card hover + modal banner.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Minimalist 16:9 dark architectural rhythm study: a row of thin vertical matte-obsidian archival index plates arranged neatly in oblique perspective against deep darkness (#0B0B0B), top edges illuminated by crisp pale-bone rim light (#E6E1D6) with a single crimson index separator (#7A1E20) standing slightly elevated. Fine charcoal stone grain. Do NOT include readable resume text, neon UI cards, or watermarks.

---

### `PR-012` — `ARC-12` Prepared Archive / BCI Experiment
- **Asset ID**: `PR-012`
- **Asset Name**: Classified Experimental & Neural Signal Archive Plate
- **Priority**: `OPTIONAL`
- **Experience Location**: Part 3 `ProjectArchive` Card (`ARC-12`) & `ResearchArchive` (`LAB-04` BCI visual)
- **Visual Description**: Moody abstract signal horizon: delicate bone-white etched cranial/neural wave filaments oscillating quietly across cracked dark slate, accented by one pinpoint `#38BDF8` synaptic spark in deep obsidian space.
- **Composition**: Horizontal harmonic wave spanning center third, wide dark margins.
- **Camera**: Macro orthographic studio study.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Single plate
- **Character Consistency**: Restrained dark research tone
- **Variants**: Desktop (`1280×720`)
- **Animation Plan**: Card hover + modal banner.
- **Technology**: CSS + `useLazyAsset`
- **Asset Generation Prompt**:
  > Moody 16:9 dark scientific-gothic abstraction on matte black slate (#0B0B0B): ultra-fine bone-ivory harmonic signal wave filaments (#C9B6A4) undulating subtly across the horizontal center like ancient seismograph etchings, punctuated by one tiny pale-blue spark (#38BDF8) and deep burgundy shadow glow (#2B1113). Understated museum precision. Do NOT include glowing sci-fi brains, Matrix numbers, cyberpunk helmets, or text.

---

## CATEGORY F — TEXTURES & MATERIALS (`Shaders`, `CSS`, `3D`)

### `TX-001` — Seamless Aged Parchment & Linen Grain Map
- **Asset ID**: `TX-001`
- **Asset Name**: Tileable Aged Parchment Paper Texture
- **Priority**: `HIGH`
- **Experience Location**: Human World global canvas texture & 3D Part 4 emblem light-side surface
- **Purpose**: Replace heavy multi-layer CSS SVG noise filters on scroll with a crisp, lightweight `512x512` tileable paper surface.
- **Visual Description**: Seamless warm bone-white (`#F9F4E9`) and soft parchment (`#E8DBC7`) cotton rag paper texture with delicate organic fibers and very faint tonal clouding.
- **Composition**: Flat seamless repeating tile (edge-wrapped cleanly with zero visible seams).
- **Camera**: Flat orthographic paper scan.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `512×512`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Tileable albedo/surface texture
- **Character Consistency**: Matches exact `#F9F4E9` Human World base
- **Variants**: `512×512` tile
- **Animation Plan**: Static background-repeat tile or mapped onto 3D plane material.
- **Technology**: CSS `background-image` / Three.js `RepeatWrapping`
- **Asset Generation Prompt**:
  > Seamless tileable 1:1 flat scan of luxury archival warm bone-white cotton rag parchment paper (#F9F4E9 to #E8DBC7), subtle natural handmade paper grain fibers, gentle even lighting with zero dark corner vignetting so edges repeat seamlessly in every direction. Do NOT include stains, burnt edges, fold creases, writing, or watermarks.

---

### `TX-002` — Seamless Cracked Dark Obsidian Marble Texture
- **Asset ID**: `TX-002`
- **Asset Name**: Tileable Dark Obsidian & Subtle Crimson Vein Surface
- **Priority**: `HIGH`
- **Experience Location**: Skeleton World elevated panel textures & 3D Part 4 dark-side surface
- **Purpose**: Give Skeleton World obsidian surfaces and 3D geometries tactile geological depth instead of flat `#0B0B0B` fills.
- **Visual Description**: Seamless dark charcoal-obsidian (`#0B0B0B` / `#140B0C`) honed stone texture laced with ultra-faint, restrained hairline veins of dark dried-blood burgundy (`#2B1113`).
- **Composition**: Edge-wrapped seamless tile; low contrast so foreground `#E6E1D6` text stays 100% legible.
- **Camera**: Orthographic stone slab scan.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `512×512`
- **Format**: `WebP`
- **Transparency**: No
- **Layer Separation**: Tileable albedo texture
- **Character Consistency**: Matches Skeleton World stone aesthetic
- **Variants**: `512×512` tile
- **Animation Plan**: Static CSS background / R3F `RepeatWrapping` surface.
- **Technology**: CSS / Three.js `MeshStandardMaterial`
- **Asset Generation Prompt**:
  > Seamless tileable 1:1 flat surface scan of dark honed matte black obsidian stone (#0B0B0B) with subtle charcoal mineral texture and ultra-faint hairline veins of deep dried burgundy (#2B1113). Very low visual contrast, uniform lighting with no corner vignetting so it tiles seamlessly. Do NOT include bright red glowing lava cracks, glossy mirror reflections, or text.

---

### `TX-003` — Seamless Simplex / Fractal Dissolve Noise Map
- **Asset ID**: `TX-003`
- **Asset Name**: Pre-Baked Grayscale Dissolve Noise Map (`uNoiseTexture`)
- **Priority**: `CRITICAL`
- **Experience Location**: `crimsonRiftShader.ts` (Part 1C & `WorldSwitcher` GLSL transitions)
- **Purpose**: **Critical GPU Optimization**—eliminates expensive multi-octave per-pixel 3D simplex noise loops inside fragment shaders so low-end Intel/integrated laptops run dissolves at 60fps.
- **Visual Description**: High-detail seamless grayscale multi-octave Perlin/Simplex FBM noise cloud map spanning full luminance range (`#000000` to `#FFFFFF`) with soft organic billowy gradients.
- **Composition**: Pure seamless repeating tile.
- **Camera**: Procedural flat noise output.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `256×256` (or `512×512`)
- **Format**: `PNG` (lossless 8-bit grayscale) or lossless `WebP`
- **Transparency**: No
- **Layer Separation**: Single grayscale data channel
- **Character Consistency**: N/A (mathematical shader input)
- **Variants**: Single `256×256` tile
- **Animation Plan**: Sampled twice at scrolling UV offsets (`uv + uTime * 0.04`) inside fragment shaders for zero-cost organic smoke/dissolve thresholds.
- **Technology**: GLSL `ShaderMaterial` (`sampler2D uNoiseTexture`)
- **Asset Generation Prompt / Production Method**:
  > *(Recommended: generate deterministically via Node/Python Perlin-FBM script or Photoshop/Blender cloud noise rather than photographic AI.)* Seamless tileable 256x256 square pure grayscale multi-octave fractal Brownian motion (FBM) cloud noise texture, smooth tonal gradients spanning pure black (0) to pure white (255), zero text or borders.

---

### `TX-004` — Molten Crimson Ink Displacement & Flow Map
- **Asset ID**: `TX-004`
- **Asset Name**: Organic Ink Capillary Displacement Texture
- **Priority**: `HIGH`
- **Experience Location**: `crimsonRiftShader.ts` & subtle water/ink distortion passes
- **Purpose**: Warp UV coordinates organically along the Human → Skeleton transformation seam so the split looks like liquid blood-ink bleeding into paper rather than a digital fade.
- **Visual Description**: Swirling seamless monochrome ink-diffusion streaks in water—delicate organic tendrils and soft smoke curls in grayscale.
- **Composition**: Seamless tileable organic flow patterns.
- **Camera**: Flat macro ink diffusion.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `512×512`
- **Format**: `WebP` (grayscale high-quality)
- **Transparency**: No
- **Layer Separation**: Single channel displacement map
- **Character Consistency**: Organic ink-and-paper aesthetic
- **Variants**: Single `512×512` tile
- **Animation Plan**: Drives `vec2 displacedUv = uv + (flowSample - 0.5) * uIntensity;` in GLSL.
- **Technology**: GLSL `ShaderMaterial`
- **Asset Generation Prompt**:
  > Seamless tileable 1:1 grayscale monochrome macro study of swirling black ink drops diffusing organically through clear water, soft feathery liquid curls and smooth gradient tendrils across neutral gray, even lighting, zero color, zero text.

---

### `TX-005` — Tactile 35mm Filmic Dust & Scratches Overlay
- **Asset ID**: `TX-005`
- **Asset Name**: Subtle 35mm Film Dust & Grain Texture
- **Priority**: `MEDIUM`
- **Experience Location**: `IntroVideo` frame edge & Part 2/3 editorial photography plates
- **Purpose**: Unify generated digital renders and camera photography under one analog 35mm cinema finish.
- **Visual Description**: Very subtle dark gray background speckled sparingly with tiny organic 35mm celluloid micro-dust motes and fine film grain (low density—must never distract from reading).
- **Composition**: Uniform subtle organic grain across frame.
- **Camera**: Orthographic film scan.
- **Aspect Ratio**: `16:9`
- **Recommended Resolution**: `1280×720`
- **Format**: `WebP`
- **Transparency**: Blended via subtle `opacity: 0.08–0.15` (`screen`/`overlay` on plates only, never over body copy)
- **Layer Separation**: Subtle texture overlay
- **Character Consistency**: Filmic editorial mood
- **Variants**: Single `1280×720` tile
- **Animation Plan**: Static or discrete subtle CSS step-shift (`steps(4)`) on `HIGH` tier video frame; static under reduced motion.
- **Technology**: CSS / GLSL post-pass (optional)
- **Asset Generation Prompt**:
  > Subtle authentic 35mm monochrome Kodak film grain texture on pure dark gray ground (#181818) with sparse, microscopic white analog dust specks, low contrast, soft uniform density across frame, 16:9 ratio. Do NOT include heavy thick white scratches, light leaks, timestamps, or sprocket holes.

---

### `TX-006` — Aged Bone & Roughness Map *(Optional for 3D Part 4)*
- **Asset ID**: `TX-006`
- **Asset Name**: Sculpted Bone / Stone Roughness Map
- **Priority**: `OPTIONAL`
- **Experience Location**: Part 4 3D Convergence mesh (`MeshStandardMaterial.roughnessMap`)
- **Purpose**: Give the 3D Convergence centerpiece authentic matte chalky bone vs. polished obsidian specular contrast without heavy physical materials.
- **Visual Description**: Grayscale roughness surface texture showing matte pitted porous bone zones (light gray) contrasted with smoother carved edges (dark gray).
- **Composition**: Seamless `512×512` tile.
- **Camera**: Flat texture map.
- **Aspect Ratio**: `1:1`
- **Recommended Resolution**: `512×512`
- **Format**: `WebP` / `PNG`
- **Transparency**: No
- **Layer Separation**: PBR `roughnessMap` channel
- **Character Consistency**: Matches bone/obsidian materials of `CN-001`
- **Variants**: `512×512`
- **Animation Plan**: Static material map on rotating 3D convergence object.
- **Technology**: Three.js / R3F `MeshStandardMaterial`
- **Asset Generation Prompt**:
  > Seamless tileable 1:1 grayscale surface roughness map showing subtle pitted ancient ivory bone texture with fine matte pores and softly polished smooth ridges, balanced mid-gray tonal range, zero color, zero text.

---

## 8. Assets That CANNOT Be Solved With Static Images Alone

Static generated artwork handles 80% of SAKHO115's storytelling cleanly and fast—but five specific capabilities require engineering or specialized non-raster formats:

| Requirement | Why Static Images Fail | Recommended Solution | Complexity & Performance Guardrail |
| :--- | :--- | :--- | :--- |
| **1. Part 1C Human → Skeleton Seam Transformation** | A static crossfade between two images feels flat and generic; real-time organic ink bleeding & rim burning require pixel thresholds. | **Custom GLSL `ShaderMaterial`** (`crimsonRiftShader.ts`) blending `HS-003` & `SK-003` via `TX-003` + `TX-004` masks. | Moderate GPU cost; fallback cleanly to CSS `clip-path` + `TR-001b` on `LOW` & `MOBILE` tiers. |
| **2. Part 4 Rotating Spatial Convergence Object** | A true interactive 3D emblem responds smoothly in perspective when dragged/hovered between its Human face and Skeleton face. | **Option A (Recommended Best Balance)**: Layered 2.5D parallax `CN-001` cutouts inside R3F `<Canvas>` with subtle shader glint.<br>**Option B (If User Models in Blender)**: Compact Draco-compressed `.glb` (`< 1.5 MB`, `< 25k` tris) mounted via `useGLTF`. | **Never** try to auto-generate messy AI 3D meshes; only use `.glb` if cleanly modeled/retopologized in Blender. Keep `CN-001` 2D fallback identical. |
| **3. Instanced Floating Rose Petals & Ash** | Dozens of rigid image tags stutter DOM layout and composite layers. | **`THREE.InstancedMesh`** sampling `TR-003` (`2x2` petal sprite atlas) in a single GPU draw call (`HIGH` tier `<= 35` petals), dropping to 6 CSS DOM `<img>` layers on `MEDIUM`. | Capped draw call (`1` instanced call); off under `prefers-reduced-motion`. |
| **4. Interactive Tactile Cardistry Flourish** | A flat picture of playing cards cannot fan smoothly under the visitor's cursor or tap. | **Layered `HW-004` card sprites** animated with **`@react-spring/web`** spring physics. | Zero WebGL cost; tactile 60fps CSS `transform3d` on desktop & touch. |
| **5. Crisp Architectural Schematics & Thorns** | Raster diagrams blur on 4K Retina displays and inflate transfer sizes. | **Inline SVGs** (`ProjectVisualPlate.tsx`, landing thorny vines) + optional **Rive (`.riv`)** state-machine crest if interactive vector animation is authored. | Vector SVGs stay `1–5 KB` each at infinite resolution. |
| **6. Atmospheric Audio & UI Soundscapes *(Recommended Addition)*** | Visual silence reduces impact during the post-video transform and world switches. | Compressed ambient drone stems + subtle page-turn / ink-whoosh micro-SFX in `.webm`/`.mp3` triggered **only after user click** (`Enter My World`), honoring mute state. | Stream lazily (`<= 300 KB` per stem); keep optional mute control permanently visible. |
