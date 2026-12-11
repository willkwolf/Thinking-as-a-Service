---
type: reference
title: Architectural Decision Records (ADRs)
description: Canonical logs of major architectural decisions, technology stack selections, and testing framework evaluations.
tags: [adr, decisions, architecture, tech-stack, vite, react19, vibium]
---

# Architectural Decision Records (ADRs)

> **Document Classification:** Canonical Architectural Records  
> **Source Directory:** `docs/adr/`  
> **Parent Hub:** [OpenWiki Master Hub](index.md)

---

## Index of Architectural Decisions

| ADR ID | Decision Title | Status | Date | Primary Drivers |
|---|---|---|---|---|
| **ADR-001** | Core Technology Stack & Bundler Selection | **Accepted** | 2026-03-10 | React 19 + TypeScript + Vite 6 + Native CSS Custom Properties. |
| **ADR-002** | Testing Protocol: Vibium BiDi over Pure Playwright | **Accepted** | 2026-03-12 | Deterministic W3C BiDi protocol, elimination of flaky async waits. |
| **ADR-003** | React–D3 Isolation Boundary Pattern | **Accepted** | 2026-03-14 | Zero virtual DOM conflict on SVG nodes; hook-driven state syncing. |
| **ADR-004** | Single Source of Truth in `src/content/site.ts` | **Accepted** | 2026-03-15 | Eradication of scattered hardcoded copy; bilingual parity engine. |
| **ADR-005** | Authority Hierarchy & 2-Phase Land-and-Expand Delivery | **Accepted** | 2026-10-15 | 4-tier canon, 14-day fixed-fee X-Ray, Zero-IT reliance, Clock-Stop policy. |

---

## ADR-001: Core Technology Stack & Bundler Selection

### Context
The original v1 application was an unstructured static HTML/JS site (`legacy/index.static.html`, `css/`, `js/`). It suffered from state desynchronization, fragile DOM queries, and lack of type safety when rendering complex interactive graphs.

### Decision
1. **React 19.1.0:** Adopted as the UI declarative framework.
2. **TypeScript ~5.8.2 (`strict: true`):** Compile-time validation across all component props, content stores, and D3 node schemas.
3. **Vite ^6.2.3:** Replaced legacy Webpack/Gulp setups for sub-second HMR and deterministic production bundling.
4. **Native CSS Custom Variables (Zero Tailwind):** Total rejection of utility CSS classes in favor of structured BEM naming and custom variables in `tokens.css`.

### Consequences
- **Positive:** Strict type safety, clean bundle output in `dist/`, consistent design token inheritance.
- **Negative / Constraints:** Requires manual asset mirroring via `scripts/sync-assets.mjs` before dev and build.

---

## ADR-002: Deterministic Testing via Vibium (W3C BiDi)

### Context
Traditional end-to-end tests relying on synthetic browser automation often suffer from timing flakes, especially when interacting with heavy D3 SVG force graphs and iframe embeds.

### Decision
Implement **Vibium** (`tests/e2e/test_landing_vibium.py`) as the primary test runner using the **W3C BiDi WebDriver** protocol through Python `pytest`. Maintain an isolated Playwright test (`test_landing_fallback.py`) strictly as an engine edge-case fallback.

### Consequences
- **Positive:** Direct bidirectional event stream with browser processes; 100% deterministic test execution.
- **Negative / Constraints:** Requires a configured Python environment (`.venv`) and pytest runner.

---

## ADR-003: React–D3 Isolation Boundary

### Context
D3.js requires direct, imperative manipulation of SVG geometry, while React expects complete declarative control over the DOM. Allowing both to manipulate the same SVG nodes causes reconciliation crashes.

### Decision
React manages only the outer container reference (`<svg ref={svgRef}>`) and reactive state (`selectedId`). D3 imperatively builds and manipulates simulation nodes inside `useEffect()`. When a user clicks a node, D3 calls a React state setter, which in turn renders the HTML detail drawer declaratively.

---

## ADR-004: Single Source of Truth (SSOT) Content Governance

### Context
Site copy was historically duplicated across several markdown and script files, leading to divergent pricing figures and dead copy files.

### Decision
Consolidate all user-facing content into `src/content/site.ts`. Formally declare `src/content/complexity.ts` and `src/content/playbook.ts` as dead legacy files and prohibit their modification.

---

## ADR-005: Authority Hierarchy & 2-Phase Land-and-Expand Delivery

### Context
Initial consulting sales suffered from high friction, long procurement cycles (>6 months), and unbounded scope creep caused by selling multi-domain, hourly-billed engagements ($28,500–$98,000 USD) with heavy academic systems terminology (Checkland, Capra, Beer). Furthermore, committing to rapid diagnostic sprints without data boundary definitions risked failure due to client IT bureaucracy.

### Decision
1. **Canonical 4-Tier Authority Hierarchy:** PlayBook (canon operativo en campo) > OpenWiki (gobernanza del repo) > KUMU (diferenciación visual / moat) > CEMSTWO (metodología analítica back-end).
2. **Back-End Invariant for CEMSTWO:** CEMSTWO operates strictly in diagnostic analysis; all customer-facing commercial narrative must be translated into EBITDA preservation, decision latency, and silo eradication.
3. **2-Phase Land & Expand Model:**
   - **Fase 1 (Wedge):** "Executive Complexity X-Ray" — 14-day fixed-price engagement delivering (1) Private Interactive Graph and (2) Simplification Playbook, priced below corporate RFP thresholds ($18,500 – $28,500 USD).
   - **Fase 2 (Expansion):** "Forward Deployed Simplification & Live Ontology" — recurring monthly FDE subscription focused strictly on unblocking Phase 1 critical nodes.
4. **Zero-IT Reliance & Contractual Clock-Stop:** Phase 1 uses zero corporate IT permissions (active ONA micro-surveys + 3–5 interviews). The SOW enforces a strict Clock-Stop clause freezing the 14-day timeline upon client delays >24h.

### Consequences
- **Positive:** Dramatic reduction in sales cycle (<15 days); clear C-Suite understanding; elimination of scope creep; building proprietary complexity benchmark data moat.
- **Negative / Constraints:** Requires strict adherence to Zero-IT intake and proactive SPOC management during Week 1.

---

## Cross-References

- Complete system architecture: [System Architecture](architecture.md)
- Governance and command matrix: [Governance & Agents](governance-and-agents.md)
- Epistemic classification of Hipotesis.md: [Hipótesis Estratégicas](strategic-hypotheses.md)
- 14-day viability assessment & Clock-Stop: [Evaluación de Viabilidad de 14 Días](viability-14-days.md)
- Complete H0-H6 Traceability Matrix: [Matriz de Trazabilidad](traceability-matrix.md)
- Testing and quality gate details: [Testing & QA](testing-and-qa.md)
