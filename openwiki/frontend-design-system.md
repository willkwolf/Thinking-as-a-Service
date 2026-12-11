---
type: design-system
title: Frontend Design System & Editorial Tokens
description: Crema Editorial / Industrial Luxury design system, native CSS custom variables, typography hierarchy, taste dials, and anti-slop rules.
tags: [frontend, design-system, css, typography, tokens, editorial]
---

# Frontend Design System & Editorial Tokens

> **Aesthetic Archetype:** "Crema Editorial / Industrial Luxury"  
> **Source Files:** `src/styles/tokens.css`, `src/styles/global.css`, `FRONTEND.md`  
> **Parent Hub:** [OpenWiki Master Hub](index.md)

---

## 1. Design Language & Palette Standards

The visual language communicates high-ticket, sober executive consulting. It avoids generic tech agency tropes (dark neon glows, purple gradients, cookie-cutter cards) in favor of a warm, disciplined, academic luxury aesthetic.

### Core Color Palette (`src/styles/tokens.css`)

```css
:root {
  /* Surface & Base */
  --bg: #f7f6f2;              /* Warm cream / Italian paper tone */
  --bg-subtle: #f0eee6;       /* Slightly deeper cream for nested cards */
  --ink: #121614;             /* Deep soot black for authoritative typography */
  --ink-muted: #525a55;       /* Editorial graphite for secondary body copy */
  --ink-faint: #8a948e;       /* Light stone for telemetry and metadata */

  /* Accents & Brand Signals */
  --accent-gold: #c89d5c;     /* Brushed gold accent for primary highlights */
  --accent-olive: #3d4a3e;    /* Deep olive green for systems grounding */
  --accent-crimson: #8b322c;  /* Warning signal / Value-at-Risk indicators */

  /* Structural Rules & Borders */
  --border-editorial: rgba(18, 22, 20, 0.12);
  --border-focus: rgba(200, 157, 92, 0.6);
}
```

> **STRICT BAN:** **Zero Tailwind CSS.** All styles must use BEM-structured CSS and custom properties defined in `tokens.css`.

---

## 2. Typography Hierarchy

The typographic stack balances classical serif authority with Swiss sans clarity and monospace telemetry:

| Level | Font Family | CSS Variable | Usage in UI |
|---|---|---|---|
| **Display / Headlines** | `'Fraunces', serif` | `--font-display` | Hero headline (*"Deje de automatizar el caos"*), section titles, iceberg depth names. |
| **Body / Narrative** | `'Sora', sans-serif` | `--font-body` | Explanatory text, diagnostic descriptions, playbook steps. |
| **Secondary Body** | `'Plus Jakarta Sans', sans-serif` | `--font-body-alt` | Card descriptions, pricing details, executive bios. |
| **Telemetry / Code** | `'IBM Plex Mono', monospace` | `--font-mono` | Depth indexes (`[01/08]`), video timestamps (`07:36`), financial metrics, node IDs. |

---

## 3. Quantitative Taste Dials (`SPEC-SKILL-TAX-001`)

The frontend visual output is calibrated against 3 quantitative dials specifically tuned for C-Suite advisory:

```
DESIGN VARIANCE:   [■■■■░░░░░░] 4/10  (Disciplined editorial consistency; zero decorative randomness)
MOTION INTENSITY:  [■■■■■░░░░░] 5/10  (Functional, dignified kinematics; smooth opacity & subtle drift)
VISUAL DENSITY:    [■■■■■■■■░░] 8/10  (High data-ink ratio; analytical density; Tufte compliant)
```

### The Anti-Slop Forbidden Inventory
The following elements are **strictly forbidden** in UI generation:
1. ❌ Floating neon gradients or purple/cyan "AI slop" glows.
2. ❌ Generic Lucide/FontAwesome icons (all iconography must be custom, precise inline SVGs).
3. ❌ Meaningless bouncing, spinning, or continuous looping animations that distract from text.
4. ❌ Low-contrast gray-on-white text that fails WCAG 2.1 AA legibility.
5. ❌ Generic card grids with equal height that ignore the hierarchy of content.

---

## 4. Responsive Strategy & Breakpoints

The design uses a primary threshold at **768px** (`--breakpoint-md`):

### Desktop (> 768px)
- Fixed left-aligned vertical ruler (`IcebergProgress.tsx`) tracing user scroll through the 8 depth layers.
- Full D3 interactive force-directed graph (`CemstwoGraph.tsx`) with draggable nodes and click-to-inspect drawers.
- Interactive Kumu embeds in full responsive iframes.

### Mobile (<= 768px)
- Fixed top progress bar (`IcebergProgressMobile.tsx`).
- Heavy Kumu iframes are unmounted to conserve device memory and replaced with static `MobileKumuFallback` cards.
- Horizontal scrollable or accordion-style layouts for complex matrices.

---

## 5. Cross-References

- Component tree and DOM architecture: [System Architecture](architecture.md)
- Content strings and localized copy: [Content & i18n](content-and-i18n.md)
- Multi-agent skills and visual dials: [Skills Taxonomy](skills-taxonomy.md)
