---
name: cinematic-motion-director
description: >-
  Choreographs purposeful, restrained cinematic animation sequences for SAKHO115 using GSAP,
  ScrollTrigger, Motion, React Spring, Lenis, and the shared MotionSystem. Enforces timeline
  planning, cleanup, non-conflicting libraries, and strict reduced-motion alternatives.
---

# SAKHO115 — Cinematic Motion Director

Design and implement restrained, story-driven motion sequences that elevate **Skeleton, Blood & Roses** without turning the portfolio into an animation demo or taxing low-end hardware.

## When to Activate
- Designing entrance reveals, world-to-world transitions, scroll-driven storytelling, or interactive UI/physics motion.
- Evaluating whether to introduce `gsap`, `motion`, `@react-spring/web`, or `lenis`.

## When Not to Activate
- Static typography/layout tweaks where existing CSS transitions (`duration-300 ease-cinematic`) suffice.
- Custom GLSL fragment/vertex shaders (use `shader-effects-engineer`).

---

## Library Ownership & Decision Rules
Avoid conflicting animation systems on the same DOM element:
- **Simple UI & Existing Reveals**: Use CSS transitions (`cubic-bezier(0.22, 1, 0.36, 1)`) and `src/shared/motion/MotionSystem.ts` (`LANDING_REVEAL_DELAYS`, `getRevealStyle`, `useParallax`).
- **GSAP + ScrollTrigger** *(Primary Cinematic Orchestration)*: Multi-element sequenced timelines, pinned storytelling chapters, and scroll-scrubbed transitions.
- **Motion** *(Primary React UI Animation)*: `AnimatePresence` modal/drawer transitions, `layoutId` active tab underlines, and hover/tap micro-interactions.
- **React Spring** *(Physics-Only)*: Continuous damped pointer follow, cursor-reactive tilt, or cardistry fan inertia.
- **Lenis** *(Optional Scroll Normalization)*: Only when synced with `ScrollTrigger.update` via `gsap.ticker`; must disable under `prefers-reduced-motion`.

### Core Rules
- **Animation must have purpose**: Never animate every element simultaneously or add random continuous floating loops.
- **Transform & Opacity Only**: Animate `transform` (`translate3d`, `scale`, `rotate`) and `opacity`—never `top`, `left`, `width`, `height`, or large `filter: blur()`.
- **Cleanup & Interruptions**: Wrap GSAP timelines in `gsap.context()` / `useGSAP()` inside React `useEffect`; handle mid-transition interruptions cleanly (e.g., clicking Skip during a reveal).

---

## Animation Plan Template (Required Before Complex Sequences)
Before writing complex animation code, document:
1. **Trigger & Goal**: Mount, scroll threshold, click, or world switch.
2. **Start / Middle / End States**: Exact `opacity` and `transform` values + `cubic-bezier(0.22, 1, 0.36, 1)` timing (`300ms–700ms`).
3. **Stagger & Synchronization**: Sequential order (e.g., parchment → thorns → roses → skeleton → wordmark → CTA).
4. **Interruption & Cleanup**: Timer clearing, `gsap.context().revert()`, `ScrollTrigger.refresh()`.
5. **Reduced-Motion Alternative**: Instant or `250ms` opacity fade with zero translation/pinning.

---

## Accessibility & Performance Considerations
- Always read `prefersReducedMotion` from `useAccessibility()` and respect `@media (prefers-reduced-motion: reduce)` in `src/styles.css`.
- Disable pointer parallax and scroll pinning on mobile (`< 1024px` via `useResponsive()`).

## Quality Checklist
- [ ] Animation plan defined (start/mid/end, cleanup, reduced-motion fallback).
- [ ] No two animation libraries fighting over the same element's `transform`.
- [ ] All timers, listeners, and GSAP contexts cleaned up on unmount.
- [ ] Zero continuous heavy loops on low-end/mobile devices.

## References
- `.agents/skills/sakho115-development/references/library-catalog.md`
- `.agents/skills/sakho115-development/references/dependency-strategy.md`
