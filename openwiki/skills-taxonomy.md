---
type: architecture
title: Multi-Agent Skills Architecture & Taste Taxonomy
description: Authoritative multi-agent skills architecture, 8 orthogonal domains, Taste Skill quantitative dials, and anti-slop standards.
tags: [skills, taxonomy, agents, multi-agent, taste-skill, architecture]
---

# Multi-Agent Skills Architecture & Taste Taxonomy

> **Document Standard:** `SPEC-SKILL-TAX-001` v1.0.0  
> **Source Document:** `docs/skills-taxonomy.md`  
> **Parent Hub:** [OpenWiki Master Hub](index.md)

---

## 1. Vision: Eliminating Skill Collisions & Generic "AI Slop"

In contemporary agentic software engineering, autonomous agents frequently suffer from:
1. **Skill Collision:** Overlapping responsibilities where a "styling agent" mutates build scripts, or a "testing agent" rewrites source text.
2. **Hallucinated State:** Agents assuming tools or directories exist without checking the codebase.
3. **Generic Visual Clichés ("AI Slop"):** Defaulting to generic neon gradients, purple cards, and meaningless particle loops.

To permanently prevent these failure modes, this architecture establishes:
- **Mathematical Orthogonality:** 8 discrete domains with strict inputs, outputs, boundaries, and veto criteria.
- **Two-Tier Separation:** Common/Reusable skills vs Project-Specific assets.
- **Deep Taste Skill Calibration:** 3 quantitative design dials tailored for high-ticket executive consulting.

---

## 2. The 8-Domain Orthogonal Taxonomy

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       THE 8 ORTHOGONAL DOMAINS                              │
├──────────────────────────┬──────────────────────────┬───────────────────────┤
│ 1. VISUAL DESIGN SYSTEM  │ 2. UX & INTERACTION      │ 3. WEB STANDARDS      │
│ - Design Tokens (CSS)    │ - State Machines         │ - Semantic DOM        │
│ - Typography Scales      │ - Scroll Trigger Logic   │ - Asset Pipelines     │
│ - Color Contrast Ratios  │ - D3-React Boundaries    │ - Subpath Routing     │
├──────────────────────────┼──────────────────────────┼───────────────────────┤
│ 4. ACCESSIBILITY (A11y)  │ 5. RIGOROUS TESTING (QA) │ 6. DATA VISUALIZATION │
│ - WCAG 2.1 AA Compliance │ - Vibium BiDi Automation │ - D3 Force Graphs     │
│ - ARIA Trees & Roles     │ - Pytest Regressions     │ - Topological Networks│
│ - Focus Traps & Modals   │ - Gate Verification      │ - Kumu Embed Renders  │
├──────────────────────────┼──────────────────────────┼───────────────────────┤
│ 7. CONTENT & i18n SSOT   │ 8. ARCHITECTURE & GOV    │                       │
│ - site.ts Content Store  │ - AGENTS.md Governance   │                       │
│ - Bilingual Locales      │ - Baseline Matrix        │                       │
│ - Pricing Card Contracts │ - Definition of Done     │                       │
└──────────────────────────┴──────────────────────────┴───────────────────────┘
```

---

## 3. Two-Tier Separation

We enforce a strict boundary between portable skills and repository-specific state:

- **Tier 1: Reusable Skills (Repo-Agnostic):** Design system principles, axe-core accessibility scanners, BiDi automation protocols, Tufte visual density guidelines.
- **Tier 2: Project-Specific Context (`c:\Dev\Kumu-Service`):** Crema editorial palette tokens (`#f7f6f2`, `#121614`), 8 iceberg layer IDs, CEMSTWO node schemas, and GitHub Pages `/Thinking-as-a-Service/` routing base.

---

## 4. Quantitative Taste Dials

To ensure consistent editorial quality across multi-agent outputs, agents must respect 3 quantitative parameters:

```
┌────────────────────┬────────┬───────────────────────────────────────────────┐
│ Dial Name          │ Value  │ Operational Meaning                           │
├────────────────────┼────────┼───────────────────────────────────────────────┤
│ DESIGN_VARIANCE    │ 4 / 10 │ Disciplined editorial consistency. Zero       │
│                    │        │ decorative randomness or jarring layouts.     │
├────────────────────┼────────┼───────────────────────────────────────────────┤
│ MOTION_INTENSITY   │ 5 / 10 │ Functional, dignified kinematics. Subtle      │
│                    │        │ opacity and drift; no gratuitous animations.  │
├────────────────────┼────────┼───────────────────────────────────────────────┤
│ VISUAL_DENSITY     │ 8 / 10 │ Executive analytical density. High data-ink   │
│                    │        │ ratio following Edward Tufte principles.      │
└────────────────────┴────────┴───────────────────────────────────────────────┘
```

---

## 5. Cross-References

- Design tokens and CSS implementation: [Frontend Design System](frontend-design-system.md)
- Agent rules and governance manual: [Governance & Agents](governance-and-agents.md)
- System architecture: [System Architecture](architecture.md)
