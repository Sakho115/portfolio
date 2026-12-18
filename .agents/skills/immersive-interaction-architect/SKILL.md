---
name: immersive-interaction-architect
description: >-
  Designs meaningful, accessible interactions for SAKHO115—cursor reactions, world switching,
  interactive project dossiers, gallery lightboxes, and scroll storytelling—while guaranteeing
  keyboard navigation, touch usability, and clear affordances.
---

# SAKHO115 — Immersive Interaction Architect

Craft tactile, rewarding interactions that deepen the **Human World** and **Skeleton World** identities without ever obscuring navigation or usability.

## When to Activate
- Designing interactive elements: world portals, cursor-reactive character layers, project archive filters, dossier modals, gallery lightboxes, or Part 4 closing interactions.
- Ensuring keyboard, screen-reader, and touch parity across custom interactive UI.

## When Not to Activate
- Purely static typography or internal build/bundling configuration.

---

## Distinct World Interaction Philosophy
- **Human World**: Warm, deliberate editorial pacing—lightbox artwork inspection, collapsible notebook margin entries, subtle sunlit portrait parallax.
- **Skeleton World**: Precise analytical inspection—category-filtered project archive, domain-to-project cross-linking, architectural dossier modals, subtle cursor response.
- **Bridge**: `WorldSwitcher` + `TransitionEngine` transforms the entire visual world (`HUMAN ↔ SKELETON`) rather than flipping a flat color token.

---

## Core Interaction Rules
1. **Purpose Over Gimmick**: Every hover, click, or cursor reaction must communicate state, reveal detail, or reward curiosity—avoid random jitter or noisy feedback.
2. **Never Hide Essential Navigation**: Primary routes (`Worlds`, section links, `WorldSwitcher`, `Skip Intro`) must always be visibly discoverable without secret gestures.
3. **Full Keyboard Parity**:
   - Use native `<button>` and `<a>` elements—never clickable `<div>`s without roles/handlers.
   - Provide `focus-visible` crimson focus rings (`focus-visible:ring-2 focus-visible:ring-brand-crimson`).
   - Support `Escape` to close modals/lightboxes, `Space`/`M`/`Esc` in video controls, and `aria-expanded` on mobile drawers.
4. **Touch Adaptation**: Hover-only reveals must have clear tap equivalents on mobile/tablet; disable pointer parallax below `1024px`.

## Quality Checklist
- [ ] All interactive controls reachable and operable via keyboard (`Tab`, `Enter`, `Space`, `Escape`).
- [ ] Clear `focus-visible` states and descriptive `aria-label` / `aria-selected` attributes.
- [ ] Touch devices receive full functionality without hover traps.
- [ ] Navigation remains unmistakable in both Human and Skeleton worlds.

## References
- `.agents/skills/sakho115-development/references/project-architecture.md`
- `.agents/skills/sakho115-development/references/visual-design-system.md`
