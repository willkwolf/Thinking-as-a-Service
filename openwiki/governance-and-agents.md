---
type: governance
title: Autonomous Agent Governance & Definition of Done
description: Governance manual for autonomous agents, modification matrix, canonical commands, and Definition of Done.
tags: [governance, agents, rules, definition-of-done, commands]
---

# Autonomous Agent Governance & Definition of Done

> **Governance Standard:** `AGENTS.md` v2.0.0  
> **Scope:** Mandatory protocol for all human and autonomous contributors.  
> **Parent Hub:** [OpenWiki Master Hub](index.md)

---

## 1. Governance Principles & Epistemic Boundaries

Every agent operating within `Thinking-as-a-Service` must adhere to strict behavioral rules. **Zero implicit knowledge is assumed**: any behavior not documented in this wiki or in the codebase is non-canonical.

### Directory Ownership Matrix

```
c:\Dev\Kumu-Service\
├── src/                          # [READ/WRITE] Core application source code
│   ├── components/layout/        # Layout elements (IcebergProgress, FloatingCta)
│   ├── components/sections/      # 8 Iceberg depth layers
│   ├── components/ui/            # UI components (CemstwoGraph, KumuEmbed, etc.)
│   ├── content/site.ts           # [READ/WRITE] Sole content store
│   ├── hooks/                    # Custom React hooks (useI18n, useIcebergDepth)
│   └── styles/                   # Global tokens and CSS
├── tests/                        # [READ/WRITE] Vibium & Playwright test suites
├── openwiki/                     # [READ/WRITE] Canonical OpenWiki knowledge base
├── docs/                         # [READ/WRITE] Architecture ADRs and taxonomy
├── dist/                         # [READ-ONLY] Bundler build output. NEVER EDIT.
├── public/Assets/                # [READ-ONLY] Mirrored assets. Edit in root Assets/.
├── legacy/, css/, js/            # [READ-ONLY] Dead v1 legacy artifacts. DO NOT IMPORT.
└── .github/                      # [RESTRICTED] CI/CD workflows. Requires sign-off.
```

---

## 2. Canonical Authority Hierarchy of the Knowledge Architecture

To guarantee strict epistemic alignment between systems theory, field operations, repository code, and commercial conversion, the repository establishes the following immutable 4-level authority hierarchy:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1. PLAYBOOK DE ENTREGA (Canon Operativo)                                    │
│    • Máxima autoridad procedimental en campo ante clientes y operaciones.   │
│    • Estandariza protocolos de intake, entrevistas, matrices y poda.        │
├─────────────────────────────────────────────────────────────────────────────┤
│ 2. OPENWIKI (Gobernanza del Conocimiento & Memoria Agéntica)                │
│    • Repositorio institucional de arquitectura, ADRs y benchmarks 2026.     │
│    • Establece los límites epistémicos, estándares de prueba y anti-slop.   │
├─────────────────────────────────────────────────────────────────────────────┤
│ 3. KUMU & INTELIGENCIA VISUAL (Diferenciador / Moat de Demostración)        │
│    • Motor visual de choque: asimetría informativa vs. PDFs muertos Big 4.  │
│    • Topología interactiva privada como entregable tangible de Fase 1.      │
├─────────────────────────────────────────────────────────────────────────────┤
│ 4. CEMSTWO & PENSAMIENTO SISTÉMICO (Metodología Analítica Back-End)         │
│    • Lente ontológico interno (7 dimensiones: Clientes a Owners).           │
│    • REGLA CARDINAL: Opera 100% en el BACK-END; jamás abruma el FRONT-END. │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Operational Rules & Conflict Resolution Mechanism
1. **Nivel 1 — PlayBook (Canon Operativo):** Rige la ejecución del servicio en campo ante clientes. Define los límites de entrega (Fase 1 Snapshot en 14 días a precio cerrado; Fase 2 Retainer FDE), las fichas de descubrimiento, los SOWs y las matrices de responsabilidad. Si una teoría académica contradice la viabilidad procedimental del PlayBook, prevalece el PlayBook.
2. **Nivel 2 — OpenWiki (Gobernanza del Repositorio):** Rige las decisiones técnicas, arquitectónicas y de diseño en el repositorio. Todo agente autónomo e ingeniero humano debe consultar `openwiki/` antes de realizar modificaciones. Si un documento narrativo contradice el código ejecutable (`src/`, `tests/`), el código gobierna (`openwiki/INSTRUCTIONS.md`) y la wiki debe actualizarse.
3. **Nivel 3 — KUMU (Moat Visual de Demostración):** Es el activo tangible de diferenciación frente a la consultoría tradicional. El cliente C-Suite no compra abstracciones; compra la revelación visual e interactiva de su red real de cuellos de botella y costos ocultos.
4. **Nivel 4 — CEMSTWO (Metodología Analítica Back-End):** Proporciona el rigor lógico (Checkland SSM, Cibernética de Beer, Ecología de Sistemas) para formular preguntas de diagnóstico y estructurar matrices de red. **Regla Inquebrantable:** CEMSTWO opera exclusivamente en el motor analítico de fondo. El front-end comercial y los copys de cara al cliente deben traducirse al 100% en términos de impacto financiero (destrucción de EBITDA, latencia de decisión, silos operativos, iniciativas zombis).

---

## 3. Canonical Command Matrix

All automation, testing, and compilation tasks must use these canonical scripts:

| Canonical Command | Execution Target | Purpose / Expected Output |
|---|---|---|
| `npm run sync-assets` | `node scripts/sync-assets.mjs` | Mirrors media from `Assets/` to `public/Assets/`. Runs automatically before `dev` and `build`. |
| `npm run dev` | `npm run sync-assets && vite` | Launches local dev server at `http://localhost:5173/Thinking-as-a-Service/`. |
| `npm run build` | `npm run sync-assets && tsc -p tsconfig.app.json --noEmit && vite build` | Full production build: syncs assets, checks types, bundles to `dist/`. **Must exit with code 0.** |
| `npm run lint` | `tsc --noEmit` | Strict typecheck across all project files. **Must exit with 0 errors.** |
| `npm run preview` | `vite preview` | Serves compiled `dist/` on `http://localhost:4173/Thinking-as-a-Service/`. |
| `npm test` | `npm run test:vibium` | Executes primary deterministic E2E test suite via Vibium (W3C BiDi). |
| `npm run test:vibium` | `.venv\Scripts\pytest.exe tests/e2e/test_landing_vibium.py` | Primary UI and behavioral regression tests using Vibium. |
| `npm run test:playwright` | `.venv\Scripts\pytest.exe tests/e2e/test_landing_fallback.py` | Isolated Playwright fallback for engine edge cases. |
| `npm run test:gate` | `npm run lint && npm run build && npm test` | **Mandatory 3-tier regression gate.** All three stages must pass sequentially with code 0 before code merge. |

---

## 4. The 5 Cardinal Invariants (Eradication of Implicit Knowledge)

1. **Sub-Path Awareness:** Base URL is `/Thinking-as-a-Service/`. Never write `<a href="/...">` or `<img src="/...">`. Always prepend `import.meta.env.BASE_URL`.
2. **Floating CTA Mount:** `#floating-cta` must always be mounted in `App.tsx` and dynamically gains `.visible` when scrolled past 45% viewport height.
3. **React-D3 Separation:** React manages refs and state; D3 imperatively builds geometry inside `useEffect`. No virtual DOM reconciliation on D3 SVG nodes.
4. **Responsive Strategy (768px Breakpoint):**
   - Screen `<= 768px`: Desktop `IcebergProgress` ruler is hidden; mobile progress bar activates.
   - Heavy Kumu iframes are unmounted and replaced with `MobileKumuFallback` cards to prevent memory crash on mobile.
5. **Color Mode Standard:** The application is standardized on the "Crema Editorial" day palette (`--bg: #f7f6f2`, `--ink: #121614`).

---

## 5. Definition of Done (DoD)

A task or pull request is marked as complete **only** when all of the following criteria are satisfied:

1. **Compilation Check:** `npm run build` exits with code 0, producing a clean `dist/` bundle without errors.
2. **Strict Type Safety:** `npm run lint` passes with 0 diagnostics under TypeScript strict mode.
3. **Behavioral Integrity:**
   - Hero section renders headline: *"Deje de automatizar el caos. Automatice el margen."*
   - Floating CTA renders in DOM and gains `.visible` on scroll >= 45% viewport height.
   - Video player in `#iceberg-evidence` displays duration `07:36`.
   - CEMSTWO graph renders 7 interactive nodes; clicking or hovering updates the detail card.
   - Pricing calculator toggles between regional tiers with correct pricing.
   - Kumu section displays iframes on desktop (>768px) and fallback cards on mobile (<=768px).
4. **Regression Gate:** `npm run test:gate` passes sequentially.
5. **Zero Pollution:** No untracked files in `dist/`, `.agents/`, or legacy directories.

---

## 6. Cross-References

- Architecture and runtime flow: [System Architecture](architecture.md)
- Epistemic classification and Land & Expand: [Hipótesis Estratégicas](strategic-hypotheses.md)
- 14-day sprint evaluation and Clock-Stop policy: [Evaluación de Viabilidad de 14 Días](viability-14-days.md)
- Complete H0-H6 project roadmap: [Matriz de Trazabilidad](traceability-matrix.md)
- Testing commands and test runner configuration: [Testing & QA](testing-and-qa.md)
- Multi-agent skills and contracts: [Skills Taxonomy](skills-taxonomy.md)
- Product and execution roadmap: [Execution Horizon](execution-horizon-aligned.md)
