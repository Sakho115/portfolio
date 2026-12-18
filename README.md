# SAKHO115 — Skeleton, Blood & Roses

> **Personal Portfolio & Interactive Dual-World Digital Experience by Ashok R. (Sakho / Sakho115)**

SAKHO115 presents two complementary expressions of one identity rather than a conventional software résumé template:

- **Human World (`/human`)**: Warm bone-white and parchment studio featuring music and guitar photography, books, graphite art studies, cardistry, papercraft, an inner monologue, the interactive WebGL 2 **Mechanical Equilibrium GlassCube**, an empty-folio **Journal**, and **Correspondence**.
- **Skeleton World (`/skeleton`)**: Obsidian and crimson engineering archive spanning the **Project Vault** (all 12 verified project dossiers), the consolidated **Engineering Ledger**, verified **Chronicle**, **Research Laboratory**, open **Builder's Archive**, and **Convergence**.
- **The Neural Cosmos (`/skeleton/observatory`)**: Interactive 3D Three.js solar system observatory built from a node-only crowned anatomical skull (sampled from hidden GLB geometry references) orbited by 12 distinct project globes with skull gaze tracking and multi-strand conduits.
- **Chronicle (`/story`)**: Complete 12-chapter interactive biography, *"The Boy Who Built A Second World"*.

---

## Architecture Overview

```text
├── api/
│   └── contact.ts                  # Optional Vercel Serverless API endpoint (Brevo / Resend dispatch)
├── public/
│   ├── assets/                     # Curated WebP/JPEG artwork, human studio photos, intro MP4/frames, GLB models
│   ├── robots.txt                  # Crawler directives referencing /sitemap.xml
│   └── sitemap.xml                 # Indexable canonical route manifest
├── src/
│   ├── App.tsx                     # Root provider stack + SeoManager + EntranceSection
│   ├── main.tsx                    # React 18 entry
│   ├── parts/
│   │   ├── part1-entrance/         # EntranceLanding, BrandReveal, IntroVideo (Fullscreen + Orientation API), WorldSelection
│   │   ├── part2-human/            # HumanHome, AboutMe, StoryTeaser, MyWorld, Philosophy, HumanEquilibrium, CreativeGallery, Journal, HumanConvergence
│   │   ├── part3-skeleton/         # SkeletonHome, ProjectArchive, EngineeringDomains (Engineering Ledger), ExperienceTimeline, ResearchArchive, ProjectDetailModal
│   │   ├── part4-connection/       # ConnectionSection, AstrolabeCanvas (lazy R3F), GlassCubeStage / GlassCube
│   │   ├── observatory/            # Lazy 3D Neural Cosmos (node-only skull, gothic crown, 12 NeuralGlobes, shaders, adaptive FPS guard)
│   │   └── story/                  # /story editorial biography experience
│   ├── shared/
│   │   ├── a11y/                   # AccessibilityProvider (prefers-reduced-motion)
│   │   ├── assets/                 # Centralized asset manifest & idle preloader
│   │   ├── contact/                # correspondenceService (validation, cooldown, honeypot, honest error handling)
│   │   ├── intro/                  # IntroController (clean URL + legacy hash sync) & VideoController
│   │   ├── motion/                 # GSAP, ScrollTrigger & Lenis motion integration
│   │   ├── performance/            # QualityTierContext (hardware probe, DPR, WebGL/WebGL2 guards)
│   │   ├── seo/                    # siteConfig & dynamic SeoManager (Open Graph, canonical, Schema.org JSON-LD)
│   │   └── transitions/            # DualWorldCompositor & custom GLSL dissolve shaders
│   └── remotion/                   # Offline Remotion intro video composition
├── .env.example                    # Documented environment variable template
├── DEPLOYMENT.md                   # Complete Vercel production release workflow
├── RELEASE_CHECKLIST.md            # Verified pre-release & deployment checklist
├── vercel.json                     # SPA rewrites preserving static/API routes + cache/security headers
└── vite.config.ts                  # Vite bundler + conditional VITE_SITE_URL SEO synchronization
```

---

## Technology Stack

- **Core**: React `18.3`, TypeScript `5.6`, Vite `6.x`, Tailwind CSS `3.4`
- **3D / WebGL**: Three.js, `@react-three/fiber` v8, `@react-three/drei` v9, `@react-three/postprocessing` (selective HIGH-tier bloom/vignette), custom WebGL 2 **GlassCube** (`GlassCubeStage`), custom GLSL dissolve/burn shaders
- **Motion & Interaction**: GSAP + ScrollTrigger, Lenis, Motion, `@use-gesture/react`
- **Accessibility & Performance**: Route-level `React.lazy` splitting (`ObservatoryPage`, `StoryPage`, `HumanWorldLayout`, `SkeletonWorldLayout`, `AstrolabeCanvas`, `GlassCubeStage`), `QualityTierContext`, rolling FPS watchdog, `prefers-reduced-motion` support, keyboard navigation, and non-WebGL fallbacks.

---

## Installation & Development Commands

```bash
# 1. Install dependencies
npm install

# 2. Optional: create local env overrides from template
cp .env.example .env.local

# 3. Start local development server (port 5173)
npm run dev

# 4. Run strict TypeScript validation
npx tsc --noEmit

# 5. Build production bundle (`dist/`)
npm run build

# 6. Preview production bundle locally (port 4173)
npm run preview
```

---

## Route Structure

Both clean HTTP paths (handled via `vercel.json` in production) and legacy hash routes are supported:

| Path | Experience |
| :--- | :--- |
| `/` | Part 1 Entrance & Identity (`SAKHO115 — Skeleton, Blood & Roses`) |
| `/intro` | Fullscreen intro cinema player with mobile landscape support |
| `/choose-world` | Dual-world portal selector (`Human World` vs `Skeleton World`) |
| `/human` | Human World (`Personal Studio`, `Inner Monologue`, `Mechanical Equilibrium`, `Journal`, `Correspondence`) |
| `/skeleton` | Skeleton World (`Project Vault`, `Engineering Ledger`, `Chronicle`, `Research Lab`, `Builder's Archive`, `Convergence`) |
| `/skeleton/observatory` | 3D Neural Cosmos Observatory |
| `/story` | *"The Boy Who Built A Second World"* Interactive Biography |
| `/contact` | Direct link to Correspondence & Channels |

*(Legacy hashes `#/world/human`, `#/world/skeleton`, `#/choose-world`, `#/story`, and `#/skeleton/observatory` also continue routing cleanly.)*

---

## Environment Variables & Asset Conventions

- See [.env.example](.env.example) and [DEPLOYMENT.md](DEPLOYMENT.md) for setting `VITE_SITE_URL` (required for canonical tags, `sitemap.xml`, and `robots.txt` domain replacement) and email dispatch credentials (`VITE_CONTACT_ENDPOINT` or Vercel serverless `BREVO_API_KEY` / `RESEND_API_KEY` + `CONTACT_TO_EMAIL`).
- Public runtime images, WebP cutouts, video streams (`public/assets/intro/`), and hidden anatomical GLB reference meshes (`public/assets/models/`) live under `public/assets/`. Never commit secrets or API keys.
