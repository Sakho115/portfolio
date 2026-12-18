# SAKHO115 — Visual Design System Reference

> **Identity**: **SKELETON · BLOOD · ROSES**  
> **Core Aesthetic**: Gothic Editorial · Dark Romanticism · Dual-Identity · Cinematic Storytelling

---

## 1. Dual-World Color System

### Human World (Light Mode — `Creation · Life · Art`)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `human-bone-white` | `#F9F4E9` | Primary parchment canvas |
| `human-parchment` | `#E8DBC7` | Secondary surfaces, editorial cards, subtle badges |
| `human-sand` | `#D4B79F` | Hairline borders, dividers, framing lines |
| `human-taupe` | `#8B6B57` | Muted metadata, secondary editorial text |
| `human-crimson` | `#7A1E20` | Deliberate accent, active states, botanical rose highlights |
| `human-ink` | `#1A1A1A` | Primary display and body typography |

### Skeleton World (Dark Mode — `Systems · Logic · Obsession`)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `skeleton-void` | `#0B0B0B` | Deepest obsidian background canvas |
| `skeleton-night` | `#1A0F0F` | Elevated archive panels, project dossier cards |
| `skeleton-blood` | `#2B1113` | Structural borders, subtle depth containers |
| `skeleton-crimson` | `#7A1E20` / `#A8282B` | Active project states, risk highlights, crimson rift |
| `skeleton-bone` | `#C9B6A4` | Secondary labels, technical descriptions |
| `skeleton-ash` | `#E6E1D6` | Primary headlines and high-contrast readable copy |
| `brand-blue-flame` | `#38BDF8` | **Rare identity accent only** (crest spark, skeleton eye, core node) |

### Forbidden Visual Anti-Patterns
- Never use neon cyberpunk, purple AI gradients, green matrix rain, generic glassmorphism everywhere, or pure `#FFFFFF` sterile SaaS backgrounds.

---

## 2. Deliberate Typography Hierarchy

| Role | Font Family | Usage |
| :--- | :--- | :--- |
| **Logo (`font-logo`)** | `Instrument Serif` | Compressed (`scale-x-[0.9]`), tight tracking (`-0.02em`) exclusively for `SAKHO115` |
| **Display & Editorial (`font-editorial`)** | `Cormorant Garamond` | Major headings, section titles, long-form narrative, pull quotes (`italic`) |
| **Accent / Signature (`font-signature`)** | `Pinyon Script` | Restrained personal margin notes and 1–2 signature phrases only |
| **UI & Controls (`font-ui`)** | `Space Grotesk` | Uppercase tracked (`0.2em–0.26em`) navigation, buttons, category tabs |
| **Technical (`font-mono`)** | `JetBrains Mono` | Timestamps (`00:00 / 00:50`), archive codes (`ARC-01`), route tags (`#/world/human`) |

---

## 3. Spacing, Borders & Textures
- **8px Base Grid**: `4px` (micro), `8px` (sm), `16px` (base), `24px` (md), `32px` (lg), `48px` (xl), `64px` (xxl).
- **Borders & Radii**: Thin `1px` hairline borders, `12px–16px` editorial radii, ornamental inner inset frames (`inset-[4px]`).
- **Textures**: Procedural SVG `fractalNoise` (`sakho-paper-noise`) + warm vignette (`sakho-parchment-grain`)—lightweight, infinite resolution, zero extra HTTP requests.

---

## 4. Motion & Responsive Visual Principles
- **Easing & Durations**: `cubic-bezier(0.22, 1, 0.36, 1)` over `300ms–700ms`.
- **Restraint**: Sequential storytelling reveals (`LANDING_REVEAL_DELAYS`), subtle hover depth, zero continuous particle storms or scroll hijacking.
- **Mobile**: Recompose columns rather than shrinking text; disable pointer parallax (`< 1024px`); keep CTAs thumb-accessible and clear of decorative vines/roses.
