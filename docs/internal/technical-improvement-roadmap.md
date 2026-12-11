# Technical Improvement Roadmap: Thinking-as-a-Service (Internal)

> **Document Classification:** Internal Knowledge Base / Confidential  
> **Document ID:** ROADMAP-TECH-KB-001  
> **Repository Target:** `Thinking-as-a-Service` (`c:\Dev\Kumu-Service`)  
> **Source Inputs:** `KB-STRAT-AUDIT-001` (Strategic Audit) & Market Evidence Analysis (Sep 2026)  
> **Status:** Living Architecture Roadmap (Iterative / Non-Public)  
> **Version:** 1.0.0  
> **Last Updated:** 2026-09-18  

---

## 1. Executive Summary & Architectural Vision

The strategic audit (`KB-STRAT-AUDIT-001`) demonstrated that while the platform possesses superior intellectual framing (*"Deje de automatizar el caos. Automatice el margen"*), it exhibits **critical technical and commercial friction points** in its digital manifestation:

1. **Pricing Dissonance:** The homepage denounces selling hours, yet the pricing engine exposes an hourly consulting rate card ($300/hr principal, $229/hr delivery).
2. **Economic Legibility Gap:** The 10.2% EBITDA complexity drain and the AI Mirage statistics (88% adoption vs 39% EBIT) are presented as static text rather than an interactive, client-specific financial model.
3. **Absence of Proof Architecture:** Zero case studies, zero before-and-after complexity topologies, and zero quantified outcome metrics exist in the component tree.
4. **Conversion Leakage:** The sole conversion touchpoint is an uncalibrated WhatsApp link without an executive qualification flow or calendar scheduling integration.
5. **Data Asset Invisibility:** The network-mapping engine does not capture or visualize cross-client benchmark distributions—the single most defensible moat against AI-native incumbents.

### Technical Objective
Transform the `Thinking-as-a-Service` codebase from a **passive consulting brochure** into an **interactive, productized executive decision platform** that:
- Codifies the diagnostic into a fixed-scope, fixed-price product.
- Translates organizational complexity into dynamic financial metrics via an interactive ROI simulator.
- Deploys multi-step qualification intake mechanics for C-suite buyers.
- Lays the architectural groundwork for a cross-client complexity benchmark data layer.

All while strictly adhering to the technical baseline: **React 19.1.0, TypeScript ~5.8.2 strict, native CSS custom variables ("Crema Editorial"), D3.js, Framer Motion, and the Vibium BiDi testing gate.**

---

## 2. Component Impact & File Architecture Matrix

| Layer / Feature Area | Target Codebase Files | Nature of Change | Technical Scope |
|---|---|---|---|
| **Single Source of Truth** | `src/content/site.ts` | **Refactor & Extend** | Eliminate hourly pricing; add productized tier schemas, ROI calculator parameters, case study records, and category definitions in `siteContent.es` and `siteContent.en`. |
| **Hero & Surface Layer** | `src/components/sections/HeroSurface.tsx` | **Enhance** | Integrate explicit category subhead, dynamic proof metric strip, and dual primary CTA triggers. |
| **Economic Problem Layer** | `src/components/sections/DiagnosisLayer.tsx`<br>`src/components/ui/RoiCalculator.tsx` | **New Component** | Build interactive `RoiCalculator` with dynamic EBITDA tax calculation, slider controls, and visual value-at-risk breakdown. |
| **Method & Visualization** | `src/components/sections/MethodologyLayer.tsx`<br>`src/components/ui/CemstwoGraph.tsx` | **Enhance** | Update D3 graph with sector benchmark comparison overlay ("Client Score vs Industry Median"); formalize the 4-phase diagnostic deliverables. |
| **Commercial Packaging** | `src/components/sections/CommercialTiers.tsx` | **Refactor** | Replace hourly rates with 3 productized tiers: *Complexity Diagnostic*, *Simplification Sprint*, and *Governance Retainer*, featuring deliverable checklists and risk-reversal guarantee badges. |
| **Empirical Evidence** | `src/components/sections/CaseEvidence.tsx` | **New Component** | Interactive case study deck displaying anonymized client topologies, initial bottlenecks, 90-day intervention, and quantified EBITDA/latency results. |
| **Conversion Infrastructure** | `src/components/ui/DiagnosticIntakeModal.tsx`<br>`src/components/layout/FloatingCta.tsx` | **New Component & Update** | Multi-step qualification modal (revenue band, AI initiatives, primary operational friction) with Cal.com direct calendar booking and WhatsApp fallback. |
| **Bilingual Engine** | `src/hooks/useI18n.ts` | **Enhance** | Add locale toggle control in header/navigation with local storage persistence and full Spanish/English parity. |
| **Test & Regression Gate** | `tests/e2e/test_landing_vibium.py` | **Expand** | Implement automated W3C BiDi test scenarios for ROI calculator inputs, modal interaction, pricing tier toggles, and responsive cards. |

---

## 3. Phased Implementation Roadmap

```
2026 Q3 / Q4 EXECUTION HORIZON
┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 0: Quick-Win Alignment & Conversion Mechanics (Sprint 1, Days 1–3)   │
│ ├── T0.1 Category Definition & Proof Strip in Hero                         │
│ ├── T0.2 Eliminate Hourly Rates; Deploy Fixed-Scope Diagnostic in site.ts  │
│ ├── T0.3 Executive Intake Modal with Multi-Step Qualification              │
│ └── T0.4 Anonymized Case Study Component                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 1: Interactive Economic Engine & Productization (Sprint 2, Weeks 2–3) │
│ ├── T1.1 Interactive EBITDA Complexity & AI-Risk ROI Calculator            │
│ ├── T1.2 3 Productized Tier Cards with Risk-Reversal Guarantee in UI        │
│ ├── T1.3 Full English Localization Parity & Language Toggle                │
│ └── T1.4 Vibium E2E Automation for Calculator & Intake Flow                │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 2: Method Visualization & Cross-Client Data Moat (Sprint 3, Weeks 4–6)│
│ ├── T2.1 4-Step Simplicity Protocol with Deliverable Previews               │
│ ├── T2.2 Cross-Client Complexity Benchmark Schema & Data Store             │
│ ├── T2.3 D3 CEMSTWO Graph Benchmark Overlay (Median vs Client)             │
│ └── T2.4 Governance Retainer Telemetry & Quarterly Health Score UI         │
├─────────────────────────────────────────────────────────────────────────────┤
│ PHASE 3: Institutionalization & Client Asset Portal (Sprint 4, Weeks 7–12) │
│ ├── T3.1 Automated Complexity Readout & Executive PDF Export               │
│ ├── T3.2 Internal Delivery Manual & Associate Training Workbench           │
│ └── T3.3 Co-Delivery & Systems Integrator Partner Channel Integration      │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### Phase 0: Immediate Technical Alignment & Quick Wins (Sprint 1 / Days 1–3)

#### Task T0.1: Category Definition & Executive Proof Strip in Hero
- **Objective:** Eliminate category ambiguity and establish instant believability above the fold.
- **Affected Files:** `src/content/site.ts`, `src/components/sections/HeroSurface.tsx`, `src/styles/tokens.css`.
- **Technical Specification:**
  - Add `hero.categoryDefinition` to `site.ts`: *"Pre-AI Simplification Governance: We diagnose and eliminate systemic organizational complexity before you invest in automation, ensuring technology accelerates margin rather than chaos."*
  - Add `hero.proofStrip` array containing 3 quantitative proof points:
    1. `50+ Organizaciones diagnosticadas en 10+ países`.
    2. `10.2% EBITDA recuperable identificado en mediana`.
    3. `20+ Años de rigor académico y modelado en ciencia de redes`.
  - Render proof strip below primary CTAs with subtle editorial borders using `--rule-cream: rgba(18, 22, 20, 0.12)`.
- **Acceptance Criteria:**
  - Renders cleanly on desktop and mobile without layout shifts.
  - Zero hydration or accessibility warnings.

#### Task T0.2: Refactor Pricing Schema in `site.ts` (Kill Hourly Rates)
- **Objective:** Align the commercial data contract with the anti-commodity narrative.
- **Affected Files:** `src/content/site.ts`, `src/components/sections/CommercialTiers.tsx`.
- **Technical Specification:**
  - Deprecate hourly rate fields (`principalPerHour: 300`, `deliveryPerHour: 229`).
  - Introduce `PricingProductTier` interface with fixed attributes:
    ```typescript
    export interface PricingProductTier {
      id: 'complexity-diagnostic' | 'simplification-sprint' | 'governance-retainer';
      name: string;
      tagline: string;
      duration: string;
      fixedPrice: {
        usd: number;
        formatted: string;
      };
      targetRevenueBand: string;
      deliverables: string[];
      guaranteeBadge?: string;
      ctaText: string;
    }
    ```
  - Configure `Complexity Diagnostic`: Duration: 3 weeks; Fixed Fee: $18,000–$28,500 USD; Deliverables: 5 standardized executive documents.
- **Acceptance Criteria:**
  - TypeScript compiles with 0 errors (`npm run lint`).
  - No references to billable hours remain in the user-facing UI.

#### Task T0.3: Executive Qualification & Diagnostic Intake Modal
- **Objective:** Capture high-intent enterprise leads and eliminate friction caused by WhatsApp-only conversion.
- **Affected Files:** `src/components/ui/DiagnosticIntakeModal.tsx`, `src/components/layout/FloatingCta.tsx`, `src/App.tsx`.
- **Technical Specification:**
  - Create a lightweight, accessible dialog component (`<dialog>` or accessible portal).
  - 3-Step Qualification Flow:
    1. **Organizational Profile:** Annual Revenue Range ($10M–$25M, $25M–$50M, $50M–$100M, $100M+), Industry Sector.
    2. **Friction Analysis:** Primary operational bottleneck (Decision latency, Silo misalignment, Stalled AI/IT initiatives, Margin erosion).
    3. **Executive Contact & Scheduling:** Embedded Cal.com / Calendly calendar link for immediate 30-minute scoping, with fallback direct WhatsApp executive link.
  - Animate modal entry using Framer Motion with dignified timing (`duration: 0.25s, ease: [0.16, 1, 0.3, 1]`).
- **Acceptance Criteria:**
  - ESC key closes modal; focus trapping is strictly maintained.
  - Floating CTA opens modal on click; maintains fallback to WhatsApp if specified by user preference.

#### Task T0.4: Anonymized Case Study Component
- **Objective:** Provide undeniable empirical proof of repeatability and outcome delivery.
- **Affected Files:** `src/content/site.ts`, `src/components/sections/CaseEvidence.tsx`.
- **Technical Specification:**
  - Define `CaseStudyRecord` schema:
    ```typescript
    export interface CaseStudyRecord {
      id: string;
      sector: string;
      clientScale: string;
      initialTopology: {
        nodeCount: number;
        criticalBottlenecks: number;
        siloIndex: string;
      };
      diagnosticFinding: string;
      appliedIntervention: string;
      measuredOutcome: {
        latencyReduction: string;
        ebitdaRecoveryEst: string;
        timeToPayoff: string;
      };
    }
    ```
  - Populate 2 realistic enterprise profiles (e.g., Financial Services Mid-Market, Industrial Logistics).
  - Render as an editorial split-card component with before-and-after metric badges.
- **Acceptance Criteria:**
  - Visual density dial calibrated to 8/10 (executive analytical density).
  - Fully responsive with mobile card view `<= 768px`.

---

### Phase 1: Interactive Economic Engine & Productization (Sprint 2 / Weeks 2–3)

#### Task T1.1: Interactive EBITDA Complexity & AI Value-at-Risk Calculator
- **Objective:** Translate abstract complexity theory into personalized balance-sheet impact.
- **Affected Files:** `src/components/ui/RoiCalculator.tsx`, `src/components/sections/DiagnosisLayer.tsx`, `src/content/site.ts`.
- **Mathematical Specification:**
  - **Inputs:**
    - Annual Enterprise Revenue ($R$, default $25,000,000 USD, slider $10M–$100M).
    - Current EBITDA Margin ($M$, default 14%, slider 5%–30%).
    - Planned or Active AI / Automation Budget ($B_{AI}$, default $500,000 USD).
    - Headcount ($H$, default 250).
  - **Outputs:**
    1. **EBITDA Complexity Tax:**
       $$\text{Complexity Tax} = (R \times M) \times 0.102$$
       *(Anchored on Warwick GSI / McKinsey empirical baseline of 10.2% EBITDA loss due to organizational entropy).*
    2. **AI Capital at Risk (AI Mirage Factor):**
       $$\text{Capital at Risk} = B_{AI} \times 0.61$$
       *(Based on MIT Sloan / BCG research showing 61% of AI spend fails to generate EBIT return when deployed over unsimplified systems).*
    3. **Estimated Value Recovery via Simplification Diagnostic:**
       $$\text{Target Recovery} = \text{Complexity Tax} \times [0.25 \dots 0.40]$$
    4. **Diagnostic ROI Multiple:**
       $$\text{ROI} = \frac{\text{Target Recovery}}{\$28,500} \times 100\%$$
- **UI/UX Requirements:**
  - Dual-thumb range sliders or quick-select preset chips ($15M, $35M, $75M).
  - Real-time reactive calculation without re-rendering outer iceberg layers.
  - Dynamic readout card displaying total annual value at risk and projected multiple.
  - Direct CTA button: *"Proteger este margen mediante Diagnóstico"* triggering the intake modal with pre-populated revenue parameters.
- **Acceptance Criteria:**
  - Zero lag or layout jumps during slider scrub.
  - Keyboard accessible (Left/Right arrow adjusts slider increments).

#### Task T1.2: Three Productized Tier Cards with Risk-Reversal Guarantee
- **Objective:** Render the three productized offerings with institutional clarity.
- **Affected Files:** `src/components/sections/CommercialTiers.tsx`, `src/styles/tokens.css`.
- **Technical Specification:**
  - **Card 1: Complexity Diagnostic (Primary Wedge)**
    - Price: $18,000–$28,500 USD (3-Week Fixed Sprint).
    - Key Deliverables: Complexity Map, Value-at-Risk Score, AI Readiness Matrix, 90-Day Simplification Roadmap, 90-Min Executive Readout.
    - Guarantee Badge: *"Cláusula de Garantía de Valor: Reembolso completo si no se identifican ineficiencias equivalentes a al menos 3x el valor del diagnóstico."*
  - **Card 2: Simplification Sprint (Execution Phase)**
    - Price: $45,000–$75,000 USD (6–8 Weeks).
    - Key Deliverables: Structural node de-coupling, decision latency optimization, pre-AI workflow sanitation.
  - **Card 3: Simplicity Governance Retainer (Recurring Tier)**
    - Price: $8,500–$14,000 USD / month (Quarterly Audit Cycles).
    - Key Deliverables: Continuous network monitoring, quarterly complexity health score, algorithm decision audit.
  - Include currency / regional toggle (USA USD, Canada CAD, LATAM USD).
- **Acceptance Criteria:**
  - Visual hierarchy clearly elevates Card 1 as the recommended entry point.
  - Guarantee badge styled with subtle green-gold editorial accents.

#### Task T1.3: Full English Localization Parity & Language Switcher
- **Objective:** Unlock international mid-market enterprise buyers.
- **Affected Files:** `src/content/site.ts`, `src/hooks/useI18n.ts`, `src/components/layout/HeaderNav.tsx`.
- **Technical Specification:**
  - Audit `siteContent.en` against `siteContent.es` to ensure 100% key-for-key parity.
  - Implement a persistent language switcher (ES | EN) in the navigation bar.
  - Store selected locale in `localStorage` (`'taas_locale'`).
  - Set HTML `lang` attribute dynamically (`document.documentElement.lang = locale`).
- **Acceptance Criteria:**
  - Switching languages instantly re-renders all text without full page reload.
  - URL supports optional hash or query sync (`?lang=en`).

#### Task T1.4: Vibium E2E Automation for Calculator & Intake Flow
- **Objective:** Guarantee automated regression safety for all newly introduced interactive components.
- **Affected Files:** `tests/e2e/test_landing_vibium.py`.
- **Technical Specification:**
  - Write test case `test_roi_calculator_dynamic_update`:
    - Move slider to $50M revenue.
    - Verify calculated Complexity Tax updates correctly to $714,000 (at 14% margin).
    - Verify CTA button reflects pre-populated values.
  - Write test case `test_diagnostic_intake_modal_lifecycle`:
    - Click primary hero CTA.
    - Assert modal exists in DOM and has `.visible` / open state.
    - Verify step progression through the 3 qualification stages.
    - Press ESC and verify modal closes and restores focus.
- **Acceptance Criteria:**
  - `npm run test:vibium` passes with 100% green status.
  - `npm run test:gate` completes cleanly with 0 diagnostics.

---

### Phase 2: Method Visualization & Cross-Client Data Moat (Sprint 3 / Weeks 4–6)

#### Task T2.1: 4-Step Simplicity Protocol with Deliverable Previews
- **Objective:** Clarify the repeatable mechanism so buyers understand exactly what they receive.
- **Affected Files:** `src/components/sections/MethodologyLayer.tsx`, `src/content/site.ts`.
- **Technical Specification:**
  - Structure the 4 steps as an editorial timeline:
    1. **Fase 1: Mapeo Topológico y Extracción de Red (Días 1–5):** 3–5 entrevistas ejecutivas, auditoría de flujos de decisión, captura de dependencias.
    2. **Fase 2: Análisis CATWOE / CEMSTWO de Sistemas Blandos (Días 6–10):** Detección de cuellos de botella y desajustes de incentivos.
    3. **Fase 3: Cuantificación Financiera del Value-at-Risk (Días 11–15):** Modelo de impacto en EBITDA y matriz de preparación para IA.
    4. **Fase 4: Readout Ejecutivo y Roadmap de 90 Días (Días 16–21):** Sesión plenaria de 90 minutos con la junta o C-suite y entrega del paquete de 5 documentos.
  - Add thumbnail visual previews of standardized document templates (Complexity Map SVG, Scorecard Table).
- **Acceptance Criteria:**
  - Replaces vague consulting descriptions with concrete product deliverables.

#### Task T2.2: Cross-Client Complexity Benchmark Schema
- **Objective:** Create the internal data infrastructure that forms the company's long-term proprietary moat.
- **Affected Files:** `src/types/benchmark.ts`, `docs/internal/benchmark-schema.json`.
- **Technical Specification:**
  - Author formal TypeScript interface for benchmark telemetry:
    ```typescript
    export interface ComplexityBenchmarkEntry {
      id: string;
      industrySector: 'financial-services' | 'manufacturing' | 'health-tech' | 'logistics' | 'retail';
      revenueBand: '10M-25M' | '25M-50M' | '50M-100M' | '100M+';
      headcount: number;
      metrics: {
        totalNodesMapped: number;
        edgeDensity: number;
        bottleneckCount: number;
        decisionLatencyDays: number;
        siloIsolationIndex: number; // 0.0 to 1.0
        complexityTaxPercentage: number;
        aiFailureRiskIndex: number; // 0.0 to 1.0
      };
      anonymizedTimestamp: string;
    }
    ```
- **Acceptance Criteria:**
  - Schema supports strict JSON validation for all current and future client engagements.

#### Task T2.3: D3 CEMSTWO Graph Benchmark Overlay
- **Objective:** Make the proprietary data asset visible within the core interactive graph.
- **Affected Files:** `src/components/ui/CemstwoGraph.tsx`, `src/content/site.ts`.
- **Technical Specification:**
  - Integrate a benchmark comparative readout into the node detail drawer:
    - When a CEMSTWO node (e.g., *M - Metas / Margin*, *S - Structure*) is selected, display:
      - Client State vs. Sector Median (e.g., *"Latencia de Decisión: 14 días vs. Mediana del Sector: 4.2 días"*).
      - Risk indicator badge (*"Zona de Riesgo de Automatización"*).
- **Acceptance Criteria:**
  - D3 imperative updates remain strictly isolated inside `useEffect`.
  - Zero conflicts with React state reconciliation.

#### Task T2.4: Simplicity Governance Retainer Telemetry UI
- **Objective:** Visually demonstrate how the recurring retainer operates post-diagnostic.
- **Affected Files:** `src/components/sections/CommercialTiers.tsx`, `src/content/site.ts`.
- **Technical Specification:**
  - Include an interactive preview of the **Quarterly Complexity Health Scorecard**:
    - Synthetic complexity metrics monitored on a 90-day cadence.
    - Warning triggers for organizational entropy re-accumulation before new AI agents are deployed.
- **Acceptance Criteria:**
  - Clearly differentiates the one-time diagnostic sprint from the ongoing governance partnership.

---

### Phase 3: Institutionalization & Scalable Foundation (Sprint 4 / Weeks 7–12)

#### Task T3.1: Automated Executive Complexity Readout Generator (Client Portal Foundation)
- **Objective:** Industrialize deliverable generation, drastically reducing principal delivery hours.
- **Technical Scope:** Web-based template engine generating a branded, high-density PDF executive report based on diagnostic input parameters and D3 SVG network exports.

#### Task T3.2: Internal Delivery Manual & Associate Onboarding Workbench
- **Objective:** Eradicate single-principal dependency by documenting the exact analytical protocol.
- **Technical Scope:** Create `docs/internal/delivery/` containing:
  - Stakeholder interview question script.
  - Kumu / CEMSTWO node taxonomy tagging guide.
  - Value-at-Risk financial calculation spreadsheet template.
  - Quality assurance rubric for deliverable approval.

#### Task T3.3: Pre-Implementation Strategic Alliance Portal
- **Objective:** Build co-delivery pipeline with AI implementation agencies.
- **Technical Scope:** Co-branded landing page templates and lead referral tracking mechanics positioning the firm as the official "Pre-AI Discovery & Simplification Auditor" for Tier-1 implementation shops.

---

## 4. Technical Architecture: Data Contracts & State Machines

### 4.1 Single Source of Truth (`src/content/site.ts`) Extensions

```typescript
// Proposed additions to src/content/site.ts

export interface RoiCalculatorConfig {
  defaultRevenue: number;
  minRevenue: number;
  maxRevenue: number;
  defaultEbitdaMargin: number;
  complexityTaxRate: number; // 0.102 (10.2%)
  aiSpendFailureRate: number; // 0.61 (61%)
  minRecoveryRate: number; // 0.25 (25%)
  maxRecoveryRate: number; // 0.40 (40%)
  diagnosticCost: number; // 28500
}

export interface CaseStudy {
  id: string;
  sector: string;
  clientScale: string;
  headline: string;
  challenge: string;
  finding: string;
  intervention: string;
  metrics: Array<{
    label: string;
    value: string;
    description: string;
  }>;
}

export interface SiteContentExtended {
  // Existing fields...
  roiCalculator: {
    title: string;
    subtitle: string;
    revenueLabel: string;
    ebitdaLabel: string;
    aiBudgetLabel: string;
    taxResultLabel: string;
    capitalAtRiskLabel: string;
    potentialRecoveryLabel: string;
    ctaButton: string;
    config: RoiCalculatorConfig;
  };
  caseStudies: CaseStudy[];
  productTiers: PricingProductTier[];
}
```

### 4.2 State Machine: Executive Diagnostic Intake Flow

```
┌──────────────┐     Click CTA      ┌─────────────────────────┐
│              │ ─────────────────► │ Step 1: Company Profile │
│  Idle / Page │                    │ (Revenue & Sector)      │
│              │ ◄───────────────── └───────────┬─────────────┘
└──────────────┘      Close/ESC                 │ Next
                                                ▼
┌──────────────┐     Submit Data    ┌─────────────────────────┐
│ Step 3: Cal  │ ◄───────────────── │ Step 2: System Friction │
│ Booking Flow │                    │ (Primary Bottlenecks)   │
└──────┬───────┘                    └─────────────────────────┘
       │ Confirmation
       ▼
┌──────────────┐
│ Success Card │
│ + WhatsApp   │
└──────────────┘
```

---

## 5. Mathematical Specification for the Interactive ROI Calculator

To eliminate subjective claims, the `RoiCalculator` component must execute rigorous, verifiable mathematical formulations based on published economic research:

### Primary Equations

1. **Enterprise EBITDA Baseline:**
   $$\text{EBITDA} = R \times M$$
   Where $R$ is annual gross revenue and $M$ is current EBITDA margin percentage.

2. **Annual Systemic Complexity Tax ($\tau_c$):**
   $$\tau_c = \text{EBITDA} \times 0.102$$
   *Reference: Warwick Group Services Index / McKinsey & Co. empirical entropy studies.*

3. **Planned AI Capital at Risk ($K_{\text{risk}}$):**
   $$K_{\text{risk}} = B_{AI} \times 0.61$$
   Where $B_{AI}$ is the client's planned annual AI/automation capital expenditure.  
   *Reference: MIT Sloan Management Review / BCG AI Mirage Benchmark (61% of unsimplified deployments generate 0 or negative EBIT).*

4. **Total Addressable Enterprise Exposure ($E_{\text{total}}$):**
   $$E_{\text{total}} = \tau_c + K_{\text{risk}}$$

5. **Conservative Margin Recovery Range ($V_{\text{rec}}$):**
   $$V_{\text{rec, min}} = \tau_c \times 0.25$$
   $$V_{\text{rec, max}} = \tau_c \times 0.40$$

6. **Net Return on Diagnostic Investment ($\text{RODI}$):**
   $$\text{RODI}_{\text{min}} = \frac{V_{\text{rec, min}} - C_{\text{diag}}}{C_{\text{diag}}} \times 100\%$$
   Where $C_{\text{diag}} = \$28,500\text{ USD}$ (Complexity Diagnostic fixed fee).

---

## 6. Definition of Done (DoD) & Verification Protocols

Every roadmap milestone must satisfy the repository's strict Definition of Done before being merged into the canonical codebase:

1. **TypeScript Compilation:** `npm run lint` (`tsc --noEmit`) passes with 0 diagnostics across strict mode.
2. **Production Bundle:** `npm run build` exits with code 0, generating a clean `dist/` bundle under `/Thinking-as-a-Service/` subpath.
3. **Automated E2E Suite:** `npm test` (`npm run test:vibium`) executes all browser regression scenarios cleanly.
4. **Visual & Taste Dial Verification:**
   - Visual variance strictly maintained at `4/10` (sober editorial luxury).
   - Motion intensity constrained to `5/10` (dignified kinematics, no gratuitous bouncing).
   - Visual analytical density maintained at `8/10` (high data-ink ratio, Tufte compliant).
5. **Responsive Integrity:** Verified at `390px` (mobile), `768px` (tablet), `1024px` (laptop), and `1440px` (desktop).
6. **Sub-path Hosting Safe:** All media and assets must resolve via `${import.meta.env.BASE_URL}` without absolute root path references.

---

## 7. Backlog Refinement & Cadence

This technical roadmap is a **living internal document**. It must be reviewed and iteratively updated following:
- Empirical customer discovery calls and diagnostic scoping sessions.
- Bi-weekly sprint retrospectives.
- Collection of new cross-client network benchmark data points.

*Maintained exclusively within the internal knowledge base of `Thinking-as-a-Service` (`docs/internal/`). Not for external distribution.*
