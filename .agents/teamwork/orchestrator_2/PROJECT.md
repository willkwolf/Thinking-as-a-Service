# Project: AI Typography & Visual Pattern Convergence Research

## Mission Overview
Investigar, documentar y sistematizar empíricamente el estado del arte de las familias tipográficas y los patrones de diseño visual en el ecosistema web generado por IA, builders y sistemas LLM, produciendo un corpus verificado (>=80 casos), una taxonomía MECE multidimensional (7 dimensiones) y un framework ontológico de Alignment Assessment con rúbrica operativa de 0 a 4, consolidado en 9 entregables canónicos en `openwiki/ai-typography-convergence/`.

## Architecture & Work Breakdown Structure

### Feature Inventory
| # | Feature / Deliverable | Description | Milestone | Source | Status |
|---|----------------------|-------------|-----------|--------|--------|
| 1 | Muestra Estratificada (92 casos) | 4 universos (A: 21 LLM oficial, B: 21 AI builders, C: 26 AI production, D: 24 Design systems) con CSS/network verificado | M1 | ORIGINAL_REQUEST §R1 | DONE |
| 2 | Normalización y Análisis Cuantitativo | Clasificación tipográfica estándar, frecuencias por rol y sector, métricas HHI/Gini, test de hipótesis de convergencia | M2 | ORIGINAL_REQUEST §R2 | DONE |
| 3 | Taxonomía MECE (7 dimensiones) | 7 dimensiones formales, definiciones operativas, reglas de asignación y casos límite | M3 | ORIGINAL_REQUEST §R3 | DONE |
| 4 | Framework de Alignment Assessment | Rúbrica operativa 0-4, desglose por roles de UI, ponderación justificada no ciega | M4 | ORIGINAL_REQUEST §R4 | DONE |
| 5 | Corpus de 9 Entregables Canónicos | A. informe-ejecutivo.md, B. estado-del-arte.md, C. inventario-tipografico.md, D. dataset-investigacion (csv/json), E. matriz-mece.md, F. matriz-alineamiento.md, G. guia-buenas-practicas.md, H. registro-evidencia.md, I. fuente-de-verdad.md | M5 | ORIGINAL_REQUEST §R5 | DONE |
| 6 | Verificación de Calidad y Auditoría Forense | Doble revisión independiente, desafío adversarial de datos y auditoría de integridad forense con veto binario | M6 | Acceptance Criteria C1-C4 | DONE |

### Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M1 | Muestreo Empírico Estratificado | Recolección e inspección de CSS/network real para 92 casos (Universos A, B, C, D) | none | DONE |
| M2 | Normalización y Métricas de Convergencia | Normalización taxonómica, frecuencias por rol, cálculo de concentración matemática (HHI) y test de hipótesis alternativas | M1 | DONE |
| M3 | Taxonomía MECE 7 Dimensiones | Construcción formal de las 7 dimensiones MECE con árboles de decisión y reglas operativas | M1, M2 | DONE |
| M4 | Alignment Assessment Ontológico | Diseño de rúbrica 0-4, preguntas diagnósticas, indicadores y matriz de ponderación | M2, M3 | DONE |
| M5 | Ensamblaje de 9 Entregables Canónicos | Redacción, validación cruzada y persistencia de artefactos A-I en `openwiki/ai-typography-convergence/` | M1, M2, M3, M4 | DONE |
| M6 | Gate de Verificación, Desafío y Auditoría | Ejecución de Reviewers, Challengers y Forensic Auditor sobre los entregables y datos | M5 | DONE |

## Interface Contracts & Data Standards
- **Dataset Schema (`dataset-investigacion.csv` / `.json`)**:
  - `case_id`: Identificador único (`UA-001`..`UA-021`, `UB-001`..`UB-021`, `UC-001`..`UC-026`, `UD-001`..`UD-024`)
  - `name`: Nombre de la entidad / producto
  - `universe`: `Universo A (LLM Oficial)`, `Universo B (AI Builder)`, `Universo C (Empresas IA Producción)`, `Universo D (Design Systems & Frameworks)`
  - `url`: URL canónica inspeccionada
  - `primary_font_display`: Familia renderizada efectiva para Display/Hero
  - `primary_font_headings`: Familia renderizada efectiva para H1-H3
  - `primary_font_body`: Familia renderizada efectiva para texto corrido
  - `primary_font_mono`: Familia renderizada para código/telemetría
  - `font_classification_primary`: Neo-grotesca, Geométrica, Humanista, Serif Transición, Didona, Slab, Mono, Display
  - `font_source`: Webfont provider (Google Fonts, Adobe, Self-hosted, System fallback)
  - `css_font_family_raw`: Declaración literal de `font-family` en CSS
  - `ui_archetype`: Dark luxury / Linear-style, Swiss minimalist, Neo-brutalist / Hacker, Editorial Authority, Clean Modern SaaS, High-Density IDE, Playful Consumer
  - `industry_segment`: Developer tooling, Enterprise SaaS, Creative/Media, Consumer AI, Infrastructure, etc.
  - `tech_stack_detected`: Tailwind, Next.js, Radix/shadcn, custom, etc.
  - `evidence_confidence`: Level 1 (Direct DOM/CSS), Level 2 (Repository config), Level 3 (Design spec)

## Code & File Layout
- Metadata & Orchestration: `c:\Dev\Kumu-Service\.agents\teamwork\orchestrator_2\`
- Deliverables SSOT: `c:\Dev\Kumu-Service\openwiki\ai-typography-convergence\`
  - `informe-ejecutivo.md`
  - `estado-del-arte.md`
  - `inventario-tipografico.md`
  - `dataset-investigacion.csv`
  - `dataset-investigacion.json`
  - `matriz-mece.md`
  - `matriz-alineamiento.md`
  - `guia-buenas-practicas.md`
  - `registro-evidencia.md`
  - `fuente-de-verdad.md`
