# Changes Report: Commercial Strategy, Semantic Positioning & Land & Expand Packaging (M2)

**Subagent**: `worker_m2` (Teamwork Worker Subagent)  
**Date**: 2026-10-15  
**File Owned & Modified**: `src/content/site.ts`  
**Quarantined Files Preserved (0 touches)**: `src/content/complexity.ts`, `src/content/playbook.ts`  
**Quality Verification**: `npm run test:gate` (`lint` + `build` + `test`) exited with code 0 (8/8 tests passing).

---

## 1. Summary of Modifications in `src/content/site.ts`

### 1.1 Redefinition of Value Proposition (EBITDA Destruction & Operational Silos)
- **Eliminated Academic & Ecological Jargon**:
  - Purged terms such as *"recursos naturales"*, *"condiciones biofísicas"*, and *"ontologías en conflicto"* from the front-end facing copy.
  - Replaced abstract conceptual analogies (e.g., airplane engineering) with business-grounded operational terminology: linear manufacturing/IT pipelines vs. adaptive human networks with informal silos and unmapped bottlenecks.
- **Financial & Operational Anchors**:
  - Re-anchored the core value proposition on stopping EBITDA erosion (10.2% annual tax based on Warwick/GSI data), identifying zombie initiatives, decoupling critical interfaces, and dissolving unproductive committees before committing capital to AI or software.
- **Hero Subcopy**:
  - **Spanish**: *"No vendemos software ni bolsas de horas de ingeniería. Entregamos artefactos de conocimiento estandarizados (ISO 30401) mediante una Radiografía de Complejidad en 14 días para mapear la red real de decisiones, erradicar silos operacionales y detener la destrucción de EBITDA. Asumimos la complejidad de su organización mediante un enfoque sistémico para que la dirección elimine cuellos de botella antes de automatizar con IA, garantizando que la tecnología corra sobre un margen protegido y un sistema limpio."*
  - **English**: *"We do not sell software or open-ended engineering hours. We deliver standardized knowledge artifacts (ISO 30401) through a 14-day Executive Complexity X-Ray to map real decision networks, dismantle operational silos, and stop EBITDA destruction. We tackle organizational complexity through a systemic approach so leadership can eliminate bottlenecks before automating with AI, ensuring technology runs on protected margins and a clean system."*

### 1.2 "Land & Expand" Packaging Architecture
Transformed `pricing.packages` and `playbook.items` in both Spanish (`es`) and English (`en`) to mirror the two-phase ladder established in `Hipotesis.md`:

#### Phase 1: Entry / Land (Conquista de Alcance Cerrado)
- **Package ID**: `exploration` (Preserved to maintain component state compatibility).
- **Naming**:
  - USA: `Fase 1: Executive Complexity X-Ray (14 Días / Fixed Scope)` / `Phase 1: Executive Complexity X-Ray (14 Days / Fixed Scope)`
  - Canada: `Phase 1: Executive Complexity X-Ray (14-Day Reality Audit)`
  - LATAM: `Fase 1: Radiografía de Complejidad Organizacional (14 Días)` / `Phase 1: Organizational Complexity X-Ray (14 Days)`
- **Cycle Duration**: `Fase 1 · 14 Días (Sprint de Entrada)` / `Phase 1 · 14 Days (Entry Sprint)`
- **Fixed Price**: `$28,500 USD` (Fixed-scope with guaranteed executive deliverables).
- **Procurement Benchmark**: `~115 hrs` estimated multidisciplinary dedication (`*` procurement benchmark).
- **Tangible Deliverables**:
  1. *Grafo Snapshot Interactivo Privado* (Topología real de decisiones y silos / Private Interactive Snapshot Graph).
  2. *Playbook de Poda y Simplificación Operativa* (Ranking matemático de qué eliminar / Pruning & Operational Simplification Playbook).
  3. *Scorecard de Exposición y Deuda Estructural* (ISO 30401 / Structural Exposure & Knowledge Debt Scorecard).
  4. *Matriz de Vulnerabilidad Pre-IA y Fugas de Margen* (Pre-AI Vulnerability & Margin Drain Matrix).
  5. *Sesión de Lectura Ejecutiva C-Suite* (90 min con Sponsor Ejecutivo / C-Suite Executive Readout Session).

#### Phase 2: Expansion / Expand (Retención & Forward Deployed Engineering)
- **Package 2 (`modeling`)**:
  - Name: `Fase 2: Forward Deployed Simplification & Live Ontology (Retainer FDE)` / `Phase 2: Forward Deployed Simplification & Live Ontology (FDE Retainer)`.
  - Duration: `Fase 2 · 8 Semanas (Retainer Mensual FDE)` / `Phase 2 · 8 Weeks (Monthly FDE Retainer)`.
  - Base Price: `$68,000 USD`.
  - Procurement Benchmark: `~310 hrs`.
  - Deliverables: Asignación técnica de Forward Deployed Engineer (FDE) en nodos críticos, mantenimiento continuo de la ontología viva, protocolos de poda operativa y desacoplamiento de interfaces, vetting técnico y auditoría pre-IA de nuevas herramientas/agentes, monitoreo continuo de latencia decisional y blindaje de margen (ISO 30401).
- **Package 3 (`gestation`)**:
  - Name: `Fase 2: Forward Deployed Enterprise Shield (Quarterly FDE Retainer)` / `Phase 2: Forward Deployed Enterprise Shield (Quarterly FDE Retainer)`.
  - Duration: `Fase 2 · 12 Semanas (Retainer Trimestral Enterprise)` / `Phase 2 · 12 Weeks (Enterprise Quarterly Retainer)`.
  - Base Price: `$98,000 USD`.
  - Procurement Benchmark: `~470 hrs`.
  - Deliverables: Célula FDE dedicada para rediseño sistémico continuo, gobernanza y sincronización multi-grafo de la red organizacional, auditoría pre-adquisición de copilotos y agentes IA, comité quincenal de inteligencia decisional con Junta Directiva, y protección continua del EBITDA operativo frente a la re-acumulación de complejidad.

### 1.3 CEMSTWO Network Science Nodes (Back-End Engine Refined)
Preserved exact node keys (`C`, `E`, `M`, `S`, `T`, `W`, `O`) and `label` prefix formatting required by accessibility and BiDi selectors (`[aria-label^='T:']`, `[aria-label^='E:']`, `[aria-label^='C:']`):
- `C (Composición / Composition)`: Focused on key leaders, operating teams, legacy systems, and real capabilities.
- `E (Entorno activo / Active Environment)`: Focused on commercial pressures, customers, competitors, and regulatory shifts impacting operating margins.
- `M (Mecanismo / Mechanism)`: Focused on decision processes and handoff interfaces where operational rework and friction are generated.
- `S (Estructura / Structure)`: Focused on actual topology of cross-departmental dependencies, operational silos, and single points of failure (SPOF).
- `T (Transformación / Transformation)`: Focused on the core value flow converting labor and capital into operating EBITDA and measurable market outcomes.
- `W (Weltanschauung)`: Focused on shared leadership assumptions and management orthodoxies legitimizing bureaucracy or preserving zombie initiatives.
- `O (Ownership)`: Focused on real executive authority to approve spend, veto changes, or prune processes.

### 1.4 Playbook Items & Agile Closure Alignment
- Item 1 (`filter`): *El Filtro Anti-Desperdicio* (Highlights the 74% AI failure rate caused by automating human disorder and disconnected silos; mandates auditing the real network before spending capital).
- Item 2 (`radiography`): *Radiografía de la Estructura Real* (Contrasts fictional PDF org charts against informal day-to-day interactions and mathematical topology).
- Item 3 (`simplification`): *El Playbook de Poda y Simplificación Operativa* (Pruning plan to eliminate redundant interfaces, streamline handoffs, and kill zombie initiatives).
- Item 4 (`methodology`): *Cierre Metodológico: Modelo Land & Expand* (Details Phase 1 14-day X-Ray, Phase 2 FDE Retainer, and Phase 3 Operational Autonomy under ISO 30401).

### 1.5 Diagnostic Intake Modal (`intakeModal`)
- Updated badge: `Fase 1: Executive Complexity X-Ray` / `Phase 1: Executive Complexity X-Ray`.
- Updated title: `Solicitud de Radiografía de Complejidad Organizacional (14 Días)` / `Executive Complexity X-Ray Request (14 Days)`.
- Updated subtitle: Confidential fixed-price executive assessment to map real decision networks, eradicate operational silos, and protect EBITDA before investing in AI.

---

## 2. Invariant & Governance Verification Matrix

| Invariant / Locator / Assertion | Verification Target | Verification Result |
|---|---|---|
| **H1 Headline** | `"Deje de automatizar el caos. Automatice el margen."` | PASS (`test_landing_hero`) |
| **Hero Narrative Anchor** | `"enfoque sistémico"` or `"No vendemos software"` | PASS (`test_landing_hero`) |
| **Hero Editorial Branding** | `"diseño organizacional"` or `"ciencia de redes"` | PASS (`test_landing_hero`) |
| **Pre-AI Category Locator** | `.hero-category-tag` contains `"pre-ia"` / `"pre-ai"` | PASS (`test_landing_hero`) |
| **Proof Strip Metrics** | `.hero-proof-strip` contains `"10.2%"` and `"74%"` | PASS (`test_landing_hero`) |
| **Floating CTA Locator** | `#floating-cta` acquires `.visible` on scroll >45% | PASS (`test_whatsapp_floating_cta`) |
| **Video Player Duration** | `.video-module__duration` contains `"07:36"` | PASS (`test_video_player_module`) |
| **Advisor Panel Credentials** | `#equipo` contains `"Andrés López Astudillo"` + `"PhD"` | PASS (`test_team_executive_advisor`) |
| **Kumu Embed Desktop** | Exactly 2 iframes targeting `embed.kumu.io` | PASS (`test_kumu_embeds`) |
| **CEMSTWO Interactive Graph** | Node groups `T:`, `E:`, `C:` synchronize detail letter | PASS (`test_cemstwo_interactive_svg_graph`) |
| **Anti-Hourly Rates Invariant** | Purged `@$300/hr` and `@$229/hr` across all copy | PASS (`test_pricing_and_methodology_copy_integrity`) |
| **Procurement Benchmark** | Contains `~115 hrs` and `"artefactos de conocimiento"` | PASS (`test_pricing_and_methodology_copy_integrity`) |
| **Legacy Code Quarantine** | `complexity.ts` and `playbook.ts` untouched (0 diff) | PASS (Verified via `git status`) |
| **Strict Type Safety** | `npm run lint` (`tsc --noEmit`) | PASS (Exit code 0, 0 errors) |
| **Production Build** | `npm run build` | PASS (Exit code 0, clean `dist/` bundle) |
| **Primary Test Gate** | `npm run test:gate` | PASS (Lint, Build, Test 8/8 passed) |
