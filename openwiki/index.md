---
type: index
title: Thinking-as-a-Service OpenWiki Knowledge Hub
description: Authoritative internal knowledge base for autonomous agents and human software engineers.
tags: [hub, overview, sitemap, architecture, governance]
---

# Thinking-as-a-Service — OpenWiki Hub

> **Security Classification:** Confidential / Internal Engineering Knowledge Base  
> **Repository Target:** `Thinking-as-a-Service` (`c:\Dev\Kumu-Service`)  
> **Source of Truth Rule:** The executable codebase (`src/`, `tests/`, `package.json`) is the definitive truth. This wiki codifies the architecture, governance, and strategy driving it.

Welcome to the internal OpenWiki repository documentation hub. This knowledge base consolidates engineering architecture, multi-agent governance, design system invariants, systems thinking methodology, strategic audits, market benchmarks, and the product execution roadmap into an interconnected graph.

---

## Knowledge Map & Core Navigation

```
                       ┌────────────────────────────────┐
                       │       OPENWIKI MASTER HUB       │
                       │          (index.md)            │
                       └───────────────┬────────────────┘
                                       │
        ┌──────────────────────────────┼──────────────────────────────┐
        ▼                              ▼                              ▼
┌──────────────────┐          ┌──────────────────┐          ┌──────────────────┐
│ TECHNICAL CORE   │          │ PRODUCT & MARKET │          │ METHODOLOGY & AI │
├──────────────────┤          ├──────────────────┤          ├──────────────────┤
│ architecture.md  │          │ strategic-audit  │          │ methodology-cem  │
│ governance-and-a │          │ strategic-hypoth │          │ skills-taxonomy  │
│ traceability-mat │          │ viability-14-day │          │ decision-records │
│ frontend-design  │          │ market-evidence  │          │ testing-and-qa   │
│ content-and-i18n │          │ execution-horizo │          │                  │
└──────────────────┘          └──────────────────┘          └──────────────────┘
```

---

## 1. Technical Core & Codebase Architecture

Essential systems engineering documentation mapping directly to source code:

- [**System Architecture & Runtime Lifecycle**](architecture.md)  
  *Component hierarchy, 8 Iceberg depth layers, React 19 / Vite bundler, React-D3 boundary isolation, state synchronization via custom hooks.*
- [**Autonomous Agent Governance & Definition of Done**](governance-and-agents.md)  
  *Mandatory governance manual (`AGENTS.md`), 4-level Canonical Authority Hierarchy, modification boundaries, 3-tier regression gate, baseline matrix, and implicit knowledge eradication.*
- [**Master Traceability Matrix: Hito 0 to Hito 6**](traceability-matrix.md)  
  *Full-lifecycle 12-dimensional execution matrix tracking all project tasks, dependencies, risks, evidence, and acceptance criteria from baseline audit to final verification.*
- [**Frontend Design System & Editorial Tokens**](frontend-design-system.md)  
  *The "Crema Editorial / Industrial Luxury" warm palette, 100% native CSS custom variables, strict typography scale (`Fraunces` / `Sora` / `IBM Plex Mono`), motion kinematics, and anti-slop rules.*
- [**Content Architecture & Bilingual Engine (SSOT)**](content-and-i18n.md)  
  *Single Source of Truth in `src/content/site.ts`, active vs dead files notice (`complexity.ts` / `playbook.ts`), `useI18n` localization hook, and layer schemas.*
- [**Deterministic Testing Architecture & Quality Gates**](testing-and-qa.md)  
  *Primary Vibium W3C BiDi automation suite, isolated Playwright fallback, behavioral assertions, and the mandatory 3-stage pre-commit gate.*

---

## 2. Commercial Strategy & 2026 Product Horizon

Strategic audits, market evidence, and productization specifications:

- [**Strategic Commercial Audit & Positioning Diagnosis**](strategic-audit.md)  
  *Executive diagnosis (*"Deje de automatizar el caos. Automatice el margen"*), reconstructed business model, Gartner-style positioning quadrant, comprehensive SWOT, value-capture continuum, and defensibility audit.*
- [**Epistemic Classification & Strategic Audit of Hipotesis.md**](strategic-hypotheses.md)  
  *Classification of the 12 theses into Evidence, Hypotheses, Interpretations, and Decisions; Land & Expand two-phase commercial engine, EBITDA focus, and complexity benchmark moat.*
- [**14-Day Viability Assessment & Delivery Architecture**](viability-14-days.md)  
  *Objective evaluation of the 14-day diagnostic sprint across 3 operational scenarios (Zero-IT, Marcha Blanca, Enterprise IT dependencies) and specification of the contractual Clock-Stop policy.*
- [**2026 Enterprise AI Consulting Market Evidence**](market-evidence-2026.md)  
  *Market shifts: West Monroe, Slalom, BCG variable fee models, Anthropic/Blackstone $1.5B JV, OpenAI $4B Deployment Co, and the imperative for paid 3-week diagnostic sprints.*
- [**Product Horizon Comparison & Strategic Critique**](product-horizon-comparison.md)  
  *Iterative comparative analysis between the initial roadmap and the 2026 product codification thesis: why labeling failed and how product specification succeeds.*
- [**Aligned 90-Day Technical & Product Execution Horizon**](execution-horizon-aligned.md)  
  *The authoritative, synthesized execution plan: 5 standardized deliverables, fixed pricing architecture ($18k–$28k USD), cross-client complexity data moat, interactive ROI engine, and associate workbench.*

---

## 3. Systems Thinking Methodology & Agent Foundations

Academic foundations, systemic frameworks, and agent orchestration:

- [**Methodology: Soft Systems, CEMSTWO & Network Science**](methodology-cemstwo.md)  
  *Checkland's Soft Systems Methodology, CATWOE vs CEMSTWO 7 dimensions, back-end analytical invariant (zero front-end academic slop), organizational graph topology, Kumu embeddings, and the 10.2% EBITDA complexity tax.*
- [**Multi-Agent Skills Architecture & Taste Taxonomy**](skills-taxonomy.md)  
  *Zero-overlap 8-domain taxonomy (`SPEC-SKILL-TAX-001`), Taste Skill dials (`DESIGN_VARIANCE: 4/10`, `MOTION_INTENSITY: 5/10`, `VISUAL_DENSITY: 8/10`), and forbidden inventory.*
- [**Architectural Decision Records (ADRs)**](decision-records.md)  
  *Canonical decision logs: React 19 adoption, Vite bundler selection, native CSS token architecture, Vibium BiDi testing protocol, and ADR-005 Authority Hierarchy & Land & Expand.*

---

## Exploration & Graph Visualization

To explore this knowledge base as an interactive force-directed node graph:

```bash
# Start local OpenWiki loopback server
openwiki visualize openwiki --port 4321

# Or export static standalone bundle
openwiki visualize openwiki --export openwiki/.visualizer
```

---

## 4. Spike Exploratorio: Rediseño del Sitio Web

> **Aislamiento Arquitectónico:** Este spike exploratorio es 100% no destructivo y desacoplado de la base canónica del repositorio. Si el spike se descarta, la eliminación de esta referencia y de la carpeta `spike-etapa-0/` preserva el núcleo canónico íntegro.

- [**Spike Master Hub: Rediseño del Sitio Web (START-HERE)**](START-HERE.md)  
  *Punto de entrada maestro a la Etapa 0: Ingeniería inversa, descubrimiento de capacidades, auditoría de `morluto/rea`, benchmarks de referencia (Lumena Partners, Option Peppermint / Axiom Research, Action PaperMind), y matriz de distinciones empíricas.*
