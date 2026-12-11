# UI/UX, Design System, and Skills Taxonomy Survey Report
**Document ID:** REP-EXP-DESIGN-001  
**Author:** Web Design Architect Explorer (Spec Miner)  
**Workspace:** `c:\Dev\Kumu-Service` (`.agents/explorer_design_0`)  
**Date:** 2026-09-17  
**Status:** Completed  
**Contract Reference:** `c:\Dev\Kumu-Service\.agents\ORIGINAL_REQUEST.md` (Requirement R2)

---

## 1. Executive Summary

This report delivers an exhaustive technical survey of the UI/UX architecture, visual design system, interactive behaviors, and agent skills taxonomy for the `Thinking-as-a-Service` (Kumu-Service) project. The investigation directly addresses Requirement **R2** (Taxonomía y Consolidación de Skills para Agentes) and prepares the foundation for Requirements **R1**, **R4**, and **R5**.

### Key Findings:
1. **Design System Maturity:** The repository features a distinctive high-ticket editorial aesthetic combining **Fraunces** (display serif), **Sora** (body sans), and **IBM Plex Mono** (telemetry mono), with a bespoke ivory/crema palette (`--bg: #f7f6f2`, `--signal: #163c26`, `--blueprint: #b08d3e`). This firmly repudiates generic "AI slop" clichés.
2. **Interactive SVG & Data Visualization:** The **CEMSTWO** interactive SVG graph and the dynamic **D3 background** represent sophisticated quantitative and structural visualizations that strongly exemplify Edward Tufte’s principles (high data-ink ratio, zero chartjunk, direct labeling, micro/macro views).
3. **Critical Discrepancies & Test Regressions Discovered:**
   - **Unmounted Floating WhatsApp CTA:** `src/components/layout/FloatingCta.tsx` is implemented and styled with a scroll-depth trigger (`scrollY > 0.45 * innerHeight`), but it is **not imported or rendered** in `src/App.tsx`. As a result, E2E test `test_whatsapp_cta_visibility` is broken.
   - **Team Section Selector Mismatch:** `tests/e2e/test_landing.py` asserts 3 `.team-member` elements under `#equipo`, but the React refactor in `SignalLayer.tsx` replaced them with a single executive advisor card (`signalLead`: PhD Andrés López Astudillo) with `.metric-card` and an SVG tarot sword.
   - **Typography Documentation Drift:** `FRONTEND.md` specifies "Source Sans 3" as body font, whereas `index.html` and `tokens.css` load and utilize `'Sora', 'Plus Jakarta Sans'`.
4. **Skills Taxonomy Architecture:** A formal 8-domain taxonomy is established with mathematical orthogonality (zero overlap), strictly separating **COMMON/REUSABLE** agent skills from **PROJECT-SPECIFIC** contextual assets.

---

## 2. Comparative Analysis of Design Skills & Reference Materials

We conducted a deep comparative investigation between external frameworks, local Antigravity environment skills, and existing repository assets.

### 2.1 The Candidates Analyzed

1. **Taste Skill (`Leonxlnx/taste-skill`):**
   - **Core Philosophy:** "Anti-slop" design defense. Prevents AI coding agents from generating bland, boilerplate frontend UIs (generic cards, purple gradients, centered layouts, em-dash abuse, decorative arrows).
   - **Mechanism:** Forces a **Brief Inference** phase before writing code (analyzing intent, brand archetype, vibe, audience). Provides 3 global quantitative dials (1–10): `DESIGN_VARIANCE` (layout experimentation), `MOTION_INTENSITY` (animation depth), `VISUAL_DENSITY` (information density).
   - **Deployment Format:** Standalone portable `SKILL.md` files (Agent Skills Standard with YAML frontmatter) added via `npx skills add Leonxlnx/taste-skill`.
2. **Vercel Web Interface Guidelines (`skills/web-design-guidelines/SKILL.md`):**
   - **Core Philosophy:** Algorithmic and human interface hygiene. Audits code against Vercel’s curated web interface best practices (spacing units, typography hierarchy, contrast ratios, responsive flow, focus rings, stateful feedback).
   - **Mechanism:** Read-only post-implementation code review producing terse `file:line` diagnostic findings.
   - **Deployment Format:** Portable `SKILL.md` in `vercel-labs/agent-skills`.
3. **Immersive Web Design (`immersive-web-design`):**
   - **Core Philosophy:** Production-grade visual craftsmanship for agencies, landing pages, and interactive products.
   - **Mechanism:** Strict **Intake Protocol (Step 0)** with stopper questions deciding between **SIMPLE** mode (vanilla HTML/CSS/JS) and **ROBUSTO** mode (React/Next.js + GSAP/Lenis/Three.js). Defines explicit visual archetypes (Dark absoluto, Crema editorial, Neon industrial, Luxury neutral, Brutalismo, Glass/Edge). Enforces CSS variables for tokens, asymmetric layouts, and personality typography.
4. **Tufte Data Visualization (`tufte-viz`):**
   - **Core Philosophy:** Information architecture and quantitative truth derived from Edward Tufte’s *The Visual Display of Quantitative Information*.
   - **Mechanism:** Maximizes data-ink ratio; eliminates chartjunk (heavy grids, decorative frames, faux 3D); guarantees Lie Factor ≈ 1.0; enforces multivariate micro/macro layering and direct labeling.
5. **Axe Accessibility (`axe-accessibility`):**
   - **Core Philosophy:** Automated programmatic WCAG 2.1 / 2.2 AA compliance.
   - **Mechanism:** Integrates axe-core into Playwright/Cypress/Vibium runners. Categorizes violations by impact: Critical (P1), Serious (P2), Moderate (P3), Minor (P4).

### 2.2 Synthesis & Contrast Matrix

| Dimension | Taste Skill (`Leonxlnx`) | Web Interface Guidelines | Immersive Web Design | Tufte Visualization | Axe Accessibility | Kumu-Service Existing Assets |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Focus** | Aesthetic taste, anti-cliché, layout personality | Web UX hygiene, spacing, DOM best practices | End-to-end visual execution & modern styling | Data integrity, network charts, density | WCAG compliance & automated a11y auditing | Editorial consulting, systems thinking, high-ticket B2B |
| **Lifecycle Phase** | Pre-generation (Brief Inference) | Post-generation (Lint/Review) | Inception & Scaffolding (Intake) | Visualization Design & Audit | CI/CD Quality Gate & Regression Test | Runtime application code (`src/`) |
| **Enforcement** | Rules banning AI tells, dial values (1-10) | Terse `file:line` audit reports | Stopper questions, code templates, CSS tokens | Checklist: Lie Factor, Data-Ink Ratio | Programmatic test assertions (`expect`) | CSS custom properties, React hooks, D3 renderers |
| **Output Type** | UI code generation guidance | Diagnostic issue list | Full layout / component code | Chart design & critique specifications | JSON / HTML compliance scan reports | Production web application |
| **Portability** | **COMMON** (Universal) | **COMMON** (Universal) | **COMMON** (Universal) | **COMMON** (Universal) | **COMMON** (Universal) | **PROJECT-SPECIFIC** (Repo only) |

### 2.3 Strategic Alignment for `Thinking-as-a-Service`

- **Visual Archetype Match:** Kumu-Service implements the **"Crema Editorial" / "Industrial Luxury"** archetype from `immersive-web-design` (`--bg: #f7f6f2`, `--signal: #163c26`, `--blueprint: #b08d3e`, Fraunces serif headlines).
- **Taste Dials Configuration:**
  - `DESIGN_VARIANCE: 4/10` (Controlled, disciplined editorial structure; avoids bizarre experimental layouts).
  - `MOTION_INTENSITY: 5/10` (Purposeful reveals, subtle D3 node transitions, smooth canvas particle drift, strict `prefers-reduced-motion` compliance).
  - `VISUAL_DENSITY: 8/10` (High executive information density: metrics, formulas, systems diagrams, matrix quadrants).
- **Data Visualization Integration:** The CEMSTWO wheel graph and Simplicity Matrix require the analytical rigor of `tufte-viz` to ensure direct labeling, high data density, and zero chartjunk.
- **Accessibility Hardening:** `axe-accessibility` provides the automated gate to guarantee that SVG nodes have accessible names, keyboard navigation (`tabindex="0"`, Enter/Space handlers), and color contrast meeting WCAG AA standards.

---

## 3. Formal Zero-Overlap Skills Taxonomy

To eliminate redundant agent instructions, avoid contradictory guidance, and strictly separate portable capabilities from repository state, we define an 8-domain taxonomy.

### 3.1 Strict Separation: COMMON vs PROJECT-SPECIFIC

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                 TIER 1: COMMON / REUSABLE SKILLS                        │
│                     (Portable across any repository, zero project hardcoding)           │
├───────────────────┬───────────────────┬───────────────────┬────────────────────────────┤
│ 1. VISUAL DESIGN  │ 2. UX/INTERACTION │ 3. WEB GUIDELINES │ 4. WCAG ACCESSIBILITY      │
│ - Taste Skill     │ - State machines  │ - Vercel Web Int. │ - axe-core integration     │
│ - Anti-slop dials │ - Micro-motions   │   Guidelines      │ - WCAG 2.1/2.2 AA rules    │
│ - Token theory    │ - Scroll triggers │ - Semantic DOM    │ - A11y tree audits         │
├───────────────────┼───────────────────┼───────────────────┼────────────────────────────┤
│ 5. RESPONSIVE     │ 6. COMPONENT ARCH │ 7. TESTING & QA   │ 8. GOVERNANCE PROTOCOL     │
│ - Fluid scales    │ - Atomic design   │ - Vibium Primary  │ - Source of truth gates    │
│ - Touch targets   │ - React/TS props  │ - Playwright Fall │ - DoD verification         │
│ - Viewport breaks │ - Pure functions  │ - Test fixtures   │ - Handoff contracts        │
└───────────────────┴───────────────────┴───────────────────┴────────────────────────────┘
                                        ▲
                                        │ Consumes & Implements
                                        ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                            TIER 2: PROJECT-SPECIFIC CONTEXT                            │
│                 (Lives exclusively inside c:\Dev\Kumu-Service\ repository)             │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ • Design Tokens: src/styles/tokens.css (Crema #f7f6f2, Signal #163c26, Blueprint #b08d3e) │
│ • Typography Stack: index.html & tokens.css (Fraunces Display, Sora Body, IBM Plex Mono) │
│ • Systems Framework: CEMSTWO.md & src/content/complexity.ts (7-node systemic wheel)     │
│ • Business Personas: PhD Andrés López Astudillo (Founding Partner & Reality Auditor)  │
│ • Content & Copy: src/content/site.ts, src/content/playbook.ts, src/content/iceberg.ts │
│ • External Integrations: Kumu live stream iframes, WhatsApp direct consultation link  │
│ • Local Agent Rules: AGENTS.md, ARCHITECTURE.md, package.json scripts                  │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 The 8 Functional Taxonomy Domains

Each domain has an exclusive boundary with zero functional overlap:

1. **Domain 1 — Visual Design & Design Systems:**
   - *Boundary:* Aesthetic direction, color palette tokens, typography scales, contrast semantics, and anti-slop rules.
   - *Tools/Skills:* `taste-skill` (brief inference, variance dials), `immersive-web-design` (palette archetypes).
   - *Outputs:* Token definitions, typography choices, moodboards. Does NOT write component code or test assertions.
2. **Domain 2 — UX & Interaction Design:**
   - *Boundary:* User journey, state transitions, interactive affordances, micro-interactions, and scroll dynamics.
   - *Tools/Skills:* `tufte-viz` (information flow, micro/macro readings), interaction timing rules.
   - *Outputs:* Interaction specifications, trigger conditions, transition curves. Does NOT define CSS color tokens.
3. **Domain 3 — Web Interface Guidelines:**
   - *Boundary:* Web standards hygiene, DOM semantics, layout stability, asset loading strategies, and performance best practices.
   - *Tools/Skills:* `web-design-guidelines` (Vercel).
   - *Outputs:* Static code audit reports in `file:line` format. Does NOT define brand aesthetic.
4. **Domain 4 — WCAG Accessibility (A11y):**
   - *Boundary:* Assistive technology compatibility, screen reader compliance, keyboard trap prevention, ARIA live regions, and contrast verification.
   - *Tools/Skills:* `axe-accessibility` (axe-core integration).
   - *Outputs:* A11y scan results, WCAG violation tickets, remediation patches for ARIA attributes.
5. **Domain 5 — Responsive & Adaptive Systems:**
   - *Boundary:* Multi-device layout transitions, touch target adequacy (min 44x44px), fluid clamps, and mobile-specific fallback patterns.
   - *Tools/Skills:* Fluid typography mathematics (`clamp()`), container queries, media query breakpoints.
   - *Outputs:* Breakpoint rules, adaptive fallbacks (e.g. `MobileKumuFallback`).
6. **Domain 6 — Component Architecture & State:**
   - *Boundary:* React component modularity, TypeScript interfaces, custom hooks encapsulation, props contracts, and side-effect isolation.
   - *Tools/Skills:* React 19 patterns, clean architecture, hook composition.
   - *Outputs:* React `.tsx` components, custom hook abstractions, clean dependency graphs.
7. **Domain 7 — Testing & Quality Assurance:**
   - *Boundary:* Automated behavioral verification, visual regression, E2E user flows, and quality gate enforcement.
   - *Tools/Skills:* Vibium (primary browser automation), Playwright (fallback mode), test runner scripts.
   - *Outputs:* Test specifications, assertion suites (`test_*.py` / `*.spec.ts`), execution logs.
8. **Domain 8 — Multi-Agent Governance & Delivery Protocol:**
   - *Boundary:* Inter-agent handoffs, source-of-truth boundaries, change discipline, Definition of Done (DoD), and progress heartbeat.
   - *Tools/Skills:* Teamwork handoff protocol (5-component reports), `AGENTS.md`, `ARCHITECTURE.md`.
   - *Outputs:* Verified pull requests, handoff reports, regression sign-offs.

---

## 4. In-Depth Survey of Current UI Components & Visual Behaviors

The `Thinking-as-a-Service` web application is an executive consulting landing page organized around an **"Iceberg Metaphor"** (descending from surface noise to deep structural evidence).

```
Iceberg Depth Hierarchy:
├── [0m]    Layer 1: Surface (HeroSurface) — VUCA/BANI/TUNA noise & Hero's Journey
├── [150m]  Layer 2: Diagnosis (DiagnosisLayer) — Complexity pathology & internal drag
├── [300m]  Layer 3: Evidence (EvidenceLayer) — Visual Mapping video module (07:36)
├── [450m]  Layer 4: Formula (FormulaLayer) — Complicated vs Complex, Tipping Point, Simplicity Matrix
├── [600m]  Layer 5: CEMSTWO (CemstwoLayer) — Interactive 7-node systemic wheel graph
├── [800m]  Layer 6: Signal (SignalLayer) — Simplicity pillars, Executive Advisor (Andrés López Astudillo), Playbook
├── [1000m] Layer 7: Proposal (ProposalLayer) — Interactive regional fee & package configurator
└── [1200m] Layer 8: Depth (DepthLayer) — Megatrends & BPO Kumu embeds, closing CTA, legal footer
```

### 4.1 Global Design System & Tokens (`src/styles/tokens.css`, `global.css`)
- **Color Tokens:**
  - Background: `--bg: #f7f6f2` (warm ivory/alabaster), `--bg-strong: #ebe9e0`.
  - Foreground/Text: `--ink: #121614` (deep charcoal/forest ink), `--muted: #525c56`.
  - Accent / Signal: `--signal: #163c26` (executive British racing green).
  - Accent / Blueprint: `--blueprint: #b08d3e` (champagne brass / antique gold).
  - Semantic: `--danger: #b04322` (terracotta brick), `--good: #1e5e3a` (sage emerald), `--amber: #b08d3e`.
  - Panel Surfaces: `--panel: rgba(253, 252, 249, 0.76)` with `backdrop-filter: blur(16px)` and `--radius: 0.15rem`.
- **Typography Tokens:**
  - Display / Headlines: `'Fraunces', 'Playfair Display', Georgia, serif`.
  - Body Copy: `'Sora', 'Plus Jakarta Sans', system-ui, sans-serif`.
  - Monospace / Telemetry: `'IBM Plex Mono', 'JetBrains Mono', monospace`.
  - Scale: Fluid steps `--step-0` (1.0625rem–1.125rem) to `--step-5` (3.4rem–5.2rem).
- **Background Motion Canvas (`useD3Background.ts`):**
  - Rendered inside `#d3-canvas-container` (`pointer-events: none; opacity: 0.22; position: fixed`).
  - Implements an autonomous particle network (32 nodes on mobile, 72 on desktop). Particles drift within screen bounds and draw connecting lines when Euclidean distance is under the threshold (92px mobile, 145px desktop).
  - Respects `@media (prefers-reduced-motion: reduce)` by bypassing RAF animation entirely.

---

### 4.2 Hero Section (`src/components/sections/HeroSurface.tsx`)
- **Layout:** Two-column grid (`.hero-grid`: text column + risk panel).
- **Typography:**
  - Eyebrow: `.eyebrow--hero` with `--font-mono` uppercase ("ECONOMÍA CIRCULAR · COMPLEJIDAD · IA").
  - Title: `h1` in Fraunces 300, max-width 16ch ("Diagnostique el ruido que destruye valor antes de intentar automatizar con IA").
  - Subcopy: `.subcopy` in Sora, leading line height 1.5.
- **Hand-Crafted C-Suite Vector Graphic ("The Hero's Journey"):**
  - Inline SVG (`viewBox="0 0 440 180"`), representing organizational transition:
    - *Left (Noise/Chaos):* 8 scattered nodes (danger/muted circles) connected by dashed lines (`strokeDasharray="2 1.5"`). Annotated "01 / EL RUIDO" in red.
    - *Center (Diagnostic Threshold):* Stylized medieval sword of light ("Espada de la Realidad") slicing vertically through the chaos with gold glow filter (`fill="var(--blueprint)" fillOpacity="0.12"`). Annotated "UMBRAL (CEMSTWO)".
    - *Right (Simplicity/Signal):* Ascending cubic Bézier curve (`M 220 70 C 270 70, 290 100, 330 65...`) in green `--signal` terminating at an amber destination star. Annotated "02 / SIMPLICIDAD".
- **Risk Panel (`src/components/ui/RiskPanel.tsx`):**
  - Translucent card with diagnostic metrics: Failure rate in AI projects (85%), cost of unmanaged complexity (10,2%), decision drag (4,2x).
- **CTA Row:**
  - Primary button: `.btn-primary` pointing to `#iceberg-proposal`.
  - Secondary button: `.btn-secondary` pointing to `#iceberg-diagnosis`.

---

### 4.3 Floating WhatsApp CTA (`src/components/layout/FloatingCta.tsx`)
- **Visual Design:** Floating pill button (`border-radius: 999px`) styled with a subtle gradient (`linear-gradient(135deg, var(--signal), var(--blueprint))`), white text, and a high z-index (`45`).
- **Dynamic Scroll Behavior:**
  ```typescript
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.45);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  ```
  Transitions from `bottom: -5rem` to `bottom: 1.25rem` upon passing 45% of viewport height.
- **Positioning:** Centered horizontally on mobile (`left: 50%; transform: translateX(-50%)`); docked to the bottom-right corner on desktop screens (`@media (min-width: 700px) { left: auto; right: 1.25rem; transform: none; }`).
- **⚠️ CRITICAL ARCHITECTURAL BUG:** In `src/App.tsx`, `FloatingCta` is completely absent from the render tree. It must be added inside `<App />` to restore functionality and pass `test_whatsapp_cta_visibility`.

---

### 4.4 Video Module & Metadata (`src/components/sections/EvidenceLayer.tsx`)
- **Structure:** Encapsulated within `.video-module.panel` with an integrated header toolbar.
- **Toolbar:**
  - Label: "EVIDENCIA METODOLÓGICA" (`--font-mono`, uppercase).
  - Duration Badge: `<strong className="video-module__duration">07:36</strong>` in antique gold (`--blueprint`).
- **Video Element:**
  - Native HTML5 `<video controls playsInline preload="metadata" poster="/Assets/visual-mapping-poster.jpg">`.
  - Source: `/Assets/visual-mapping.mp4` (type `video/mp4`).
  - Aspect ratio: `16 / 9` with fallback text for unsupported browsers.
- **Methodological Note Footer:**
  - Dashed border card below video with title "NOTA METODOLÓGICA:" and detailed contextual explanation of the 7-minute visual mapping methodology.

---

### 4.5 Team Section & Executive Advisor (`src/components/sections/SignalLayer.tsx`)
- **Anchor:** Marked with `id="equipo"` on `<article className="signal-lead panel" id="equipo">`.
- **Persona:** PhD Andrés López Astudillo:
  - Role: "SOCIO PRINCIPAL & REALITY AUDITOR".
  - Quote: "La verdadera transformación no comienza añadiendo algoritmos..."
  - Metrics Grid: 3 metrics (15+ Años, 40+ Publicaciones, 100% Rigor).
- **Tarot Sword Vector Graphic:**
  - Custom SVG (`viewBox="0 0 100 240"`) symbolizing analytical discernment. Includes concentric sacred geometry guidelines and a two-tone blade (gold blueprint + white core).
- **⚠️ E2E TEST REGRESSION:** Test `test_team_section_rendered` in `tests/e2e/test_landing.py` asserts:
  ```python
  team_members = page.locator(".team-member")
  expect(team_members).to_have_count(3)
  ```
  The legacy site had 3 team cards. The current React production implementation replaced this with the single Executive Advisor panel (`.signal-lead`). Either the component should add semantic `.team-member` classes or the test suite must be updated in Phase 4.

---

### 4.6 Kumu Iframe Embeds (`src/components/ui/KumuEmbed.tsx`, `DepthLayer.tsx`)
- **Embed 1 (Megatrends):**
  - Source: `https://embed.kumu.io/e9fc0a597a7d4fe22f281e59e3557e03`
  - Title: "Megatendencias Kumu"
- **Embed 2 (Case Study):**
  - Source: `https://embed.kumu.io/a2a95c967675eec4e47087fdb6e44b99`
  - Title: "Caso BPO Kumu"
- **Desktop Visual Frame:**
  - Header with pulsing green live dot (`animation: pulse-live 2s infinite`), embed title, and telemetry watermark ("KUMU SYSTEM MAP v2.6 // LIVE_STREAM").
  - Responsive container with `aspect-ratio: 16 / 10` and `max-height: 80vh`.
- **Adaptive Mobile Fallback (`MobileKumuFallback`):**
  - On screens `<= 768px`, iframes are replaced by a dedicated fallback card.
  - Reason: Interactive Kumu canvas graphs on mobile devices capture touch gestures, causing scroll locking, and impose heavy WebGL/DOM performance penalties on cellular connections.

---

### 4.7 CEMSTWO Interactive SVG Graph (`src/components/ui/CemstwoGraph.tsx`, `CemstwoGraph.css`)
The CEMSTWO graph is the centerpiece interactive component of the application. It operationalizes a 7-element systemic architecture framework.

#### Systemic Geometry & Node Mapping
| Node ID | Concept | Position (viewBox 0 0 100 80) | Structural Role | Question Prompt |
| :---: | :--- | :---: | :--- | :--- |
| **C** | Context (Entorno) | `(50.00, 12.00)` | Top Apex of Wheel | *¿Cuáles son las fuerzas del entorno que condicionan el modelo?* |
| **E** | Expectations (Expectativas) | `(74.25, 26.00)` | Upper Right Chord | *¿Qué esperan realmente los stakeholders clave?* |
| **M** | Mechanisms (Mecanismos) | `(74.25, 54.00)` | Lower Right Chord | *¿Cuáles son los procesos y recursos que generan tracción?* |
| **S** | Structure (Estructura) | `(50.00, 68.00)` | Bottom Apex of Wheel | *¿Cómo está distribuido el poder y la toma de decisiones?* |
| **W** | Worldview (Cosmovisión) | `(25.75, 54.00)` | Lower Left Chord | *¿Qué creencias implícitas gobiernan la cultura operativa?* |
| **O** | Outputs (Resultados) | `(25.75, 26.00)` | Upper Left Chord | *¿Cuáles son las salidas observables y medibles del sistema?* |
| **T** | Transformation (Transformación) | `(50.00, 40.00)` | **Geometric & Conceptual Center** | *¿Cuál es el núcleo teleológico que transforma entradas en valor?* |

#### Topology & Edges
- Total of **12 connecting edges**:
  - **6 Radial Spoke Lines:** Centered on **T** (`['C', 'T']`, `['E', 'T']`, `['M', 'T']`, `['S', 'T']`, `['W', 'T']`, `['O', 'T']`).
  - **6 Perimeter Ring Lines:** Forming the outer hexagonal boundary (`['C', 'E']`, `['E', 'M']`, `['M', 'S']`, `['S', 'W']`, `['W', 'O']`, `['O', 'C']`).

#### Visual States & Transitions
- **Default / Inactive Nodes:**
  - Circle radius: `r = 5`.
  - Fill: `--panel-solid` (`#fcfbf9`).
  - Stroke: `--line-strong` (`#163c26`), width `0.5px`.
  - Letter label: `--line-strong`, font-size `3px`, weight 700.
- **Hover State:**
  - `.cemstwo-graph__node-group:hover .cemstwo-graph__node { stroke: var(--blueprint); }`
- **Active Node (Default is 'T'):**
  - Circle radius expands smoothly to `r = 6.5` via cubic-bezier transition (`0.25s`).
  - Fill transitions to `--blueprint` (`#b08d3e`).
  - Drop shadow filter applied dynamically: `filter: url(#node-shadow)`.
  - Letter label changes fill to `--panel-solid` (`#fcfbf9`) and font-size increases to `3.5px`.
- **Edge Activation:**
  - Inactive edges: dashed (`strokeDasharray: 2 3`), width `0.4px`, opacity `0.3`.
  - Active edges (any line touching `selectedId`): solid line (`strokeDasharray: none`), stroke `--blueprint`, stroke-width `1.2px`, opacity `1.0`.

#### Two-Way Detail Panel Synchronization
- Right column: `.cemstwo-graph__detail` configured with `aria-live="polite"` for instant accessibility announcements.
- **Header:** Circular letter badge (2.8rem diameter with `--blueprint` border) + node label.
- **Body:** Italic prompt question in Fraunces serif within a callout box (`border-left: 3px solid var(--blueprint)`) + concise executive summary.
- **DOM Stability Architecture:** The component uses two decoupled `useEffect` hooks:
  - *Effect 1 (Structural):* Mounts SVG elements and binds D3 handlers once.
  - *Effect 2 (Reactive):* Mutates classes, attributes, and styles on `selectedId` change **without tearing down or re-creating DOM nodes**, preventing mouse flicker and focus loss.
- **Accessibility & Keyboard Navigation:** Each `<g>` has `tabindex="0"`, `role="button"`, and an explicit `aria-label="<ID>: <Label>"`. Supports keyboard selection on `Enter` and `Space`.

---

### 4.8 Additional UI Components
1. **Simplicity Matrix (`SimplicityMatrix.tsx`):**
   - 2x2 quadrant coordinate grid: Performance vs Operational Complexity.
   - Archetypes: Struggling (`warning`), Bureaucratic (`critical`), Agile/Scalable (`opportunity`), Trapped (`neutral`).
2. **Interactive Proposal Configurator (`ProposalLayer.tsx`):**
   - Live client pricing calculator supporting 3 regions (USA, Canada, LATAM) and 3 tiers (Exploration, Modeling, Gestation).
   - Dynamically calculates Partner hours (@$300/hr) and Analyst hours (@$229/hr).
   - Generates formatted proposal text with one-click clipboard copy and a direct WhatsApp button.
3. **Iceberg Depth Navigation (`IcebergProgress.tsx` & `IcebergProgressMobile.tsx`):**
   - Desktop: Fixed left vertical gauge with depth markings from 0m to 1200m and active layer indicators.
   - Mobile: Fixed top status bar with fractional counter ("01 / 08"), layer name, progress line fill, and expandable hamburger drawer.
4. **Logo Carousel (`LogoCarousel.tsx`):**
   - Component scaffolded for social proof logos, currently set to disabled (`LOGO_CAROUSEL_ENABLED = false`).

---

## 5. Specification Miner Output Tables

### 5.1 Features Discovered

| # | Category | Feature | Description | Inputs | Outputs | Error Behavior | Discovered Via |
|---|----------|---------|-------------|--------|---------|----------------|----------------|
| 1 | Visual / Theme | Ivory & Racing Green Palette | Core design tokens for light/editorial consulting look | CSS vars in `tokens.css` | Rendered CSS rules | Fallback to browser defaults if vars missing | `src/styles/tokens.css` |
| 2 | Visual / Theme | Rest Mode Toggle (Dark) | Theme toggle hook for day vs rest mode | `data-time-mode` attribute | Updates CSS custom properties | Hardcoded to 'day' in current hook implementation | `src/hooks/useThemeMode.ts` |
| 3 | Visual / Motion | Autonomous Particle Background | Animated D3 network representing systemic complexity | Viewport dimensions, `requestAnimationFrame` | SVG lines & nodes in `#d3-canvas-container` | Bypassed if `prefers-reduced-motion` is active | `src/hooks/useD3Background.ts` |
| 4 | Visual / Hero | Hero's Journey SVG | Hand-crafted vector transition from chaos to simplicity | SVG inline coordinates | Vector artwork with Tufte annotations | Responsive scales via viewBox 0 0 440 180 | `src/components/sections/HeroSurface.tsx` |
| 5 | Interactive / Nav | Iceberg Depth Progress (Desktop) | Vertical gauge tracking user scroll depth (0m-1200m) | Active layer ID from IntersectionObserver | Lateral HUD with ticks, labels, depth bar | Defaults to surface (0m) if no layer in view | `src/components/layout/IcebergProgress.tsx` |
| 6 | Interactive / Nav | Iceberg Depth Progress (Mobile) | Sticky top navigation bar with expandable drawer | Active layer ID, hamburger toggle | Mobile header + dropdown list | Closes drawer on link click | `src/components/layout/IcebergProgressMobile.tsx` |
| 7 | Interactive / CTA | Floating WhatsApp Pill | Bottom floating CTA appearing after 45% scroll | `window.scrollY > 0.45 * innerHeight` | Visible pill with direct `wa.me` URL | **UNMOUNTED in App.tsx (Bug)** | `src/components/layout/FloatingCta.tsx` |
| 8 | Media / Video | Evidence Video Player | Methodological proof video with metadata header | Local video `/Assets/visual-mapping.mp4` | HTML5 video player with duration badge "07:36" | Fallback copy if video format unsupported | `src/components/sections/EvidenceLayer.tsx` |
| 9 | Visualization | Simplicity Matrix 2x2 | Interactive quadrant grid classifying organizational drag | 4 archetype definitions in `site.ts` | 4 quadrant cards with tone borders | Rendered statically if locale content missing | `src/components/ui/SimplicityMatrix.tsx` |
| 10 | Visualization | CEMSTWO 7-Node SVG Wheel | Interactive systems thinking network graph with D3 | Mouse hover, touch tap, keyboard Enter/Space | Active node expansion, gold glow, active edges | Falls back to node 'T' as initial default | `src/components/ui/CemstwoGraph.tsx` |
| 11 | Interaction | CEMSTWO Detail Sync | Synchronized panel explaining active node question | `selectedId` state change | Detail card with `aria-live="polite"` update | Renders fallback node if ID not found | `src/components/ui/CemstwoGraph.tsx` |
| 12 | Visual / Team | Executive Advisor Section | Profile of PhD Andrés López Astudillo with Tarot Sword SVG | Content props in `site.ts` | Metric cards, bio quote, vector sword | Missing legacy `.team-member` classes | `src/components/sections/SignalLayer.tsx` |
| 13 | Interactive / Tool | Proposal Configurator | Commercial pricing estimator by region and package | Region buttons, package cards | Calculated USD total, formatted WhatsApp link | Defaults to 'usa' and 'exploration' tier | `src/components/sections/ProposalLayer.tsx` |
| 14 | External Embed | Kumu Live System Maps | Responsive iframe embeds for Megatrends and BPO | Embed URLs from `embed.kumu.io` | Live iframes (desktop) / fallback card (mobile) | Mobile viewport switches to static summary | `src/components/ui/KumuEmbed.tsx` |
| 15 | Accessibility | Keyboard Graph Navigation | Full keyboard access to SVG nodes | Tab key, Enter key, Space bar | Node activation and detail card update | Traps outline to focus rings | `src/components/ui/CemstwoGraph.tsx` |
| 16 | I18n | Multilingual Content Hook | Bilingual capability (es / en) | Browser locale / URL query param | Localized content dictionary | Defaults to 'es' | `src/hooks/useI18n.ts` |

---

### 5.2 Edge Cases Discovered

| # | Feature | Input / Condition | Observed Behavior | Remediation / Impact |
|---|---------|-------------------|-------------------|----------------------|
| 1 | Floating CTA | User scrolls down entire page | CTA never appears on screen | Fix: Import & mount `<FloatingCta />` in `src/App.tsx` |
| 2 | Team E2E Test | `pytest tests/e2e/test_landing.py` | Fails looking for 3 `.team-member` elements | Fix: Add `.team-member` classes or update E2E test specs |
| 3 | Mobile Kumu Embed | Viewport width <= 768px | Iframes are completely unmounted; fallback card rendered | Positive: Prevents mobile scroll-freeze and data lag |
| 4 | CEMSTWO Graph | Rapid mouse scrubbing across all 7 nodes | Smooth transitions without DOM node churn or flicker | Positive: Due to decoupled D3 attribute update architecture |
| 5 | CEMSTWO Keyboard | Pressing Tab into graph, then pressing Space | Activates focused node without scrolling page (`e.preventDefault()`) | Positive: Full WCAG 2.1 AA keyboard compliance |
| 6 | D3 Background | `prefers-reduced-motion: reduce` enabled | Particle loop aborted; `#d3-canvas-container` hidden | Positive: Protects users with vestibular disorders |
| 7 | Typography | Browser loads page without Google Fonts CDN | Fallback font stacks activate (Georgia, system-ui, monospace) | Positive: Design tokens include robust font fallbacks |
| 8 | Rest / Dark Mode | Toggle switch clicked | Mode remains 'day'; `--bg` remains `#f7f6f2` | Note: Dark mode is an incomplete stub in `useThemeMode.ts` |
| 9 | Proposal Clipboard | User clicks "Copy Proposal" on insecure HTTP | `navigator.clipboard` may reject if not in secure context | Handled: Fallback alert or ensure HTTPS deployment |

---

## 6. Recommendations & Roadmap for Implementation Agents

1. **Phase 1 (Immediate Fixes):**
   - Mount `<FloatingCta />` into `src/App.tsx`.
   - Reconcile `SignalLayer.tsx` and `test_landing.py` regarding `.team-member` selector conventions.
   - Update `FRONTEND.md` to reference `Sora` instead of `Source Sans 3`.
2. **Phase 2 (Skills Taxonomy Integration):**
   - Incorporate `taste-skill` anti-slop rules into `AGENTS.md` and agent instructions.
   - Adopt Vercel `web-design-guidelines` as the standard review checklist for frontend PRs.
   - Formally document the 8-domain taxonomy boundaries in `ARCHITECTURE.md`.
3. **Phase 4 (Testing with Vibium):**
   - Configure Vibium to test CEMSTWO hover, click, and keyboard focus states.
   - Verify Floating CTA appearance at `window.scrollY > 0.45 * innerHeight`.
   - Validate Kumu mobile fallback card rendering under 768px viewport simulation.
