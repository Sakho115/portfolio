---
name: frontend-architecture-quality
description: >-
  Protects React, TypeScript, modular architecture, shared-system reuse, accessibility, and
  verification quality across SAKHO115. Prevents duplicate controllers, giant components,
  fabricated content, and unverified regressions.
---

# SAKHO115 — Frontend Architecture & Quality

Guard the structural integrity, maintainability, and factual/technical quality of the **SAKHO115** codebase across all four parts.

## When to Activate
- Structuring new parts (such as Part 4), refactoring components, adding dependencies, or performing final code/browser QA before completion.

## When Not to Activate
- Pure visual brainstorming before any code/architecture decisions are made (start with `gothic-art-direction`).

---

## Protected Shared Systems (Never Duplicate)
All parts **must** reuse the existing shared modules in `src/shared/`:
- **Design System**: `design-system/tokens.ts`, `tailwind.config.js`, `src/styles.css`
- **World State**: `src/shared/world/WorldModeController.tsx` & `WorldSwitcher.tsx`
- **Transitions**: `src/shared/transitions/TransitionEngine.tsx`
- **Motion**: `src/shared/motion/MotionSystem.ts`
- **Assets**: `src/shared/assets/AssetLoader.ts`
- **Responsive**: `src/shared/responsive/useResponsive.ts`
- **Accessibility**: `src/shared/a11y/AccessibilityContext.tsx`
- **UI Primitives**: `src/shared/ui/Button.tsx`, `EditorialSection.tsx`

---

## Engineering & Content Rules
1. **Strict Modularity**: Keep each part (`part1-entrance`, `part2-human`, `part3-skeleton`, `part4-connection`) self-contained, lazy-loaded via `React.lazy`, with small single-purpose components.
2. **Data-Driven Content**: Store copy, project dossiers, timeline records, and gallery items in typed data files (`data/*.ts`), never hardcoded inside layout JSX.
3. **Zero Fabricated Content**: Never invent user metrics, benchmarks, dates, personal stories, or unimplemented features—mark open fields as explicit editable placeholders.
4. **Strict TypeScript & Dependency Discipline**: Zero `tsc` errors; inspect `package.json` and `dependency-strategy.md` before adding any package; pin React-18-compatible versions.
5. **Resource Cleanup**: Clean up event listeners, timers, `IntersectionObserver`s, GSAP contexts, and WebGL resources on unmount.

---

## Mandatory Verification Gate Before Completion
1. Run `npm run build` (`tsc && vite build`) and confirm 0 TypeScript/bundle errors.
2. Verify in a real browser at desktop (`1440x900`) and mobile (`390x844`):
   - **0 console errors** and all images/media HTTP `200`/`206`.
   - **0 horizontal overflow** (`scrollWidth <= innerWidth`).
   - Test all interactive buttons, filters, modals, world switching, and hash navigation.
   - Verify `prefers-reduced-motion` fallbacks and loading/error states.

## References
- `.agents/skills/sakho115-development/references/project-architecture.md`
- `.agents/skills/sakho115-development/references/dependency-strategy.md`
