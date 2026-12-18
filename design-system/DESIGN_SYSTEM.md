# SAKHO115 — Skeleton, Blood & Roses: Design System Specification v1.0

> Visual Source of Truth: `public/assets/concept/sakho115-design-system-spec.jpg`
> Brand Identity: **Skeleton, Blood & Roses** — Dual-identity portfolio blending creativity & technology.

---

## 1. Concept Overview

The SAKHO115 digital experience is organized around two complementary visual worlds:
1. **Human World (Light Mode)**: Creation, life, craft, editorial elegance, personal narrative, creative thinking.
   - Tone: Warm parchment, bone white, artisanal ink, crimson accents.
2. **Skeleton World (Dark Mode)**: Systems, architecture, logic, obsession, depth, precision engineering.
   - Tone: Deep obsidian void, dark stone, crimson blood, bone structure highlights.

---

## 2. Color Palette & Token System

### Human World (Light Mode)
| Token Name | Hex Code | Description / Usage |
| :--- | :--- | :--- |
| `--human-bone-white` | `#F9F4E9` | Main background, parchment canvas |
| `--human-parchment`  | `#E8DBC7` | Secondary surfaces, card backgrounds, elevated blocks |
| `--human-sand`       | `#D4B79F` | Borders, subtle dividers, muted badges |
| `--human-taupe`      | `#8B6B57` | Tertiary text, muted labels, secondary icons |
| `--human-crimson`    | `#7A1E20` | Primary accent, CTA buttons, active state, roses |
| `--human-ink`        | `#1A1A1A` | Primary typography, high-contrast headings, icons |

### Skeleton World (Dark Mode)
| Token Name | Hex Code | Description / Usage |
| :--- | :--- | :--- |
| `--skeleton-void`    | `#0B0B0B` | Deepest background canvas, obsidian void |
| `--skeleton-night`   | `#1A0F0F` | Card backgrounds, ambient panel surfaces |
| `--skeleton-blood`   | `#2B1113` | Deep crimson containers, active glows, borders |
| `--skeleton-crimson` | `#7A1E20` | Accent elements, glowing highlights, primary CTA |
| `--skeleton-bone`    | `#C9B6A4` | Secondary text, structural borders, bone patina |
| `--skeleton-ash`     | `#E6E1D6` | Primary headlines, readable high-contrast text |

---

## 3. Typography Hierarchy

### Font Families
- **Display / Headings / Titles**: `Cinzel`, `Trajan Pro`, serif
  - Letter-spacing: `0.05em` to `0.15em`
  - Style: Regal, architectural, engraved, cinematic
- **Subheadings / Editorial Highlights**: `Playfair Display`, serif
  - Style: Italicized editorial touches, evocative narrative quotes
- **Body / UI / Code / Paragraphs**: `Inter`, `Manrope`, sans-serif
  - Style: Crisp legibility, modern system UI, tabular data

### Scale
- **Display 1 (Hero Title)**: `3.5rem` – `5rem` (56px – 80px), Line Height: `1.05`, Letter Spacing: `0.08em`
- **Heading 1 (Section Titles)**: `2.25rem` – `3rem` (36px – 48px), Line Height: `1.15`, Letter Spacing: `0.05em`
- **Heading 2 (Card / Subsection Titles)**: `1.5rem` – `1.875rem` (24px – 30px), Line Height: `1.25`
- **Heading 3 (Component Headers)**: `1.125rem` – `1.25rem` (18px – 20px), Line Height: `1.35`
- **Body Large**: `1.125rem` (18px), Line Height: `1.6`
- **Body Base**: `1rem` (16px), Line Height: `1.5`
- **Body Small / Captions**: `0.875rem` (14px), Line Height: `1.4`
- **Micro / Badge**: `0.75rem` (12px), Line Height: `1.3`, Letter Spacing: `0.1em` uppercase

---

## 4. Spacing System (8px Base Grid)

| Token | Value | Target Usage |
| :--- | :--- | :--- |
| `--space-micro` | `4px` | Borders, tight icon gaps, inline badge padding |
| `--space-sm`    | `8px` | Tight spacing, inner button vertical padding |
| `--space-base`  | `16px` | Default padding, standard element gaps |
| `--space-md`    | `24px` | Section margins, card interior padding |
| `--space-lg`    | `32px` | Component separation, grid gaps |
| `--space-xl`    | `48px` | Major section padding (mobile/tablet) |
| `--space-xxl`   | `64px` | Hero section gaps, major editorial breathing room |

---

## 5. Borders, Radii & Depth Effects

- **Border Radius**:
  - Small: `8px` (Badges, subtle inputs)
  - Medium: `12px` (Cards, modal containers, buttons)
  - Large: `16px` (Hero frames, video overlays)
- **Borders**:
  - Subtle: `1px solid var(--border-subtle)`
  - Accent: `2px solid var(--color-crimson)`
- **Glass & Depth**:
  - Blur: `8px` – `16px` backdrop filter (`backdrop-blur-md`)
  - Human Shadow: `0 8px 24px rgba(26, 26, 26, 0.08)`
  - Skeleton Shadow: `0 8px 24px rgba(0, 0, 0, 0.45), 0 0 16px rgba(122, 30, 32, 0.2)`
- **Texture Overlays**:
  - Human World: Parchment / fibrous paper noise texture (`opacity: 0.04`)
  - Skeleton World: Subtle dark stone / cracked marble grain (`opacity: 0.06`)

---

## 6. UI Components Specifications

1. **Primary Button**:
   - Background: Crimson (`#7A1E20`)
   - Text: Light Bone (`#F9F4E9`)
   - Border: 1px subtle bone or blood glow
   - Radius: 12px or pill (24px)
   - Hover: Brightness lift, subtle crimson box-glow (`0 0 16px rgba(122, 30, 32, 0.5)`), trailing arrow shift (`translateX(4px)`).

2. **Secondary Button**:
   - Background: Transparent / Subdued surface
   - Text: Ink (`#1A1A1A`) or Bone (`#E6E1D6`)
   - Border: 1px subtle (`#D4B79F` in light, `#2B1113` in dark)
   - Hover: Border color shifts to crimson, subtle surface wash.

3. **World Controller (Mode Switch)**:
   - Capsule toggle with Sun ☀️ and Moon 🌙 glyphs.
   - Smooth morphing transition between bone parchment and crimson void.
   - Accessible tooltip and `aria-label="Toggle Human / Skeleton World"`.

4. **Project Cards**:
   - Aspect ratio image thumbnail with subtle dark vignette.
   - Cinematic border (1px).
   - Expand trigger (+) and metadata badge.

5. **Icon System**:
   - Outline / minimal 1.5px stroke.
   - Icons: Home, About, Projects, Skills, Contact, World Mode.

---

## 7. Motion & Interaction Rules

- **World Transitions**:
  - Duration: `400ms` – `700ms`
  - Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (Cinematic ease-out)
  - Atmosphere Shift: Background color gradient wash + radial crimson pulse.
- **Scroll Animations**:
  - Reveal, slight upward translation (`16px`), staggered element arrival.
  - Parallax depth: Background elements move at 0.05x–0.15x scroll velocity.
- **Micro Interactions**:
  - Interactive hover tilt (`1-2deg`), subtle crimson border glow, fluid cursor trail.
- **Accessibility / Reduced Motion**:
  - Strict compliance with `prefers-reduced-motion: reduce`.
  - All positional animations fallback to instantaneous opacity fades without translation.

---

## 8. Asset & Performance Rules

- **Image Optimization**: WebP / AVIF with responsive `srcset` and JPEG fallback.
- **Lazy Loading**: Heavy video/canvas assets lazy loaded with intersection observers.
- **Intro Video**: Duration $\le$ 15 seconds, preloaded poster image (`frame-15.jpeg`), user skip button always visible immediately.
- **Low-End Fallback**: CSS-only fallback animations for devices without hardware acceleration or under power save mode.
- **Page Load Budget**: Initial JS $\le$ 150KB gzip, Initial Load $\le$ 2.5s on 4G networks.
