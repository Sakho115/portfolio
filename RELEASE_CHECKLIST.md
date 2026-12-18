# SAKHO115 — Production Release Checklist

Status reflects verified checks run against the latest codebase and production build (`npx tsc --noEmit`, `npm run build`, `vite preview` multi-viewport QA on `2026-12-15`). Items requiring repository owner environment configuration or live Vercel credentials remain explicitly marked open (`[ ]`).

---

## Codebase, Content & Experience Quality

- [x] Complete codebase audit & dead scaffolding cleanup (`WorldIntegrationPlaceholder.tsx` and duplicated `TechnicalSkills.tsx` removed)
- [x] Zero remaining temporary `[Editable ...]` or placeholder markers across `src/` (verified via `rg` scan)
- [x] Entrance landing (`SAKHO115`, `Skeleton, Blood & Roses`, `Enter My World`, `Skip Intro`) verified
- [x] Intro Video wired to `VideoController` (Play/Pause, Mute, Seek Progress, Fullscreen, Skip) + mobile landscape Fullscreen API & `ScreenOrientation` lock attempt with non-stretching portrait fallback
- [x] Human World completed (`ASHOK R. — Known as Sakho.`, `Personal Studio` real imagery, `Inner Monologue`, preserved WebGL 2 `Mechanical Equilibrium` GlassCube, `Creative Archive`, clean empty-folio `Journal`, `StoryTeaser`, `/story` 12-chapter chronicle)
- [x] Skeleton World completed (`Systems, Structure & The Things That Live Beneath The Surface.`, all 12 verified project dossiers with distinct status labels and separated `Project Red` experiments, consolidated `Engineering Ledger`, `Chronicle`, 6-track `Research Laboratory`, clean empty-state `Builder's Archive`, and `Convergence`)
- [x] Interactive Neural Cosmos Observatory preserved and verified (`BLACKWALL`, `TRACE`, `NEXAVERSE` gaze lock, 6-strand conduits, crown cascade, mobile stack)

## Forms, Security & Environment

- [x] Correspondence forms include validation, rate-limit cadence guard, hidden honeypot field, loading indicator, and honest unconfigured state messaging
- [x] Vercel serverless handler [`api/contact.ts`](api/contact.ts) strict TypeScript check passed (`npx tsc --noEmit`)
- [x] `.env.example` created without exposing private credentials
- [ ] Owner Action: Configure live `BREVO_API_KEY` / `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (or `VITE_CONTACT_ENDPOINT`) in Vercel Environment Variables and verify live email delivery

## SEO, Sitemap & Vercel Infrastructure

- [x] Dynamic per-route SEO metadata, Open Graph, Twitter Card (`transformation-split.jpg` `1376x768`), conditional canonical links, and valid Schema.org JSON-LD (`SeoManager.tsx` & `index.html`)
- [x] `vercel.json` configured with SPA route rewrites preserving `/assets/*`, `/api/*`, `/sitemap.xml`, `/robots.txt`
- [x] `public/sitemap.xml` and `public/robots.txt` validated inside `dist/`
- [x] Build hook cleanly substitutes `VITE_SITE_URL` into `sitemap.xml`, `robots.txt`, and `index.html` when provided at build time
- [ ] Owner Action: Set canonical `VITE_SITE_URL=https://<your-domain>` in Vercel Environment Variables before final production publish (currently defaults to `https://YOUR_DOMAIN` when unset locally)

## Build, Verification & Multi-Viewport QA

- [x] TypeScript validation (`npx tsc --noEmit`) exited with code `0`
- [x] Production build (`npm run build`) succeeded (`dist/` emitted in `17.56s`)
- [x] Verified live preview (`http://localhost:4173/`) at Desktop `1920x1080`, `1440x900`, `1280x800` (`0` console errors, `0` WebGL errors, `0` horizontal overflow)
- [x] Verified live preview at Mobile Portrait `390x844`, Landscape `844x390`, and Small Mobile `360x640` (`0px` overflow across all tested screens)
- [x] Verified direct URL loads & route navigation on `/`, `/intro`, `/choose-world`, `/human`, `/skeleton`, `/story`, `/skeleton/observatory`, `/sitemap.xml`, `/robots.txt`
- [ ] Owner Action: Initialize/push Git repository to GitHub, deploy to Vercel, and run post-deploy verification checks against the live public URL
