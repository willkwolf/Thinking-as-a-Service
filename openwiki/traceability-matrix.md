---
type: matrix
title: Complete Traceability Matrix (Hito 0 to Hito 6)
description: Master 12-dimensional execution matrix tracking all project tasks, dependencies, risks, evidence, and acceptance criteria from baseline audit to final verification.
tags: [traceability, matrix, hitos, milestones, governance, execution, risk-management]
---

# Complete Traceability Matrix: Hito 0 to Hito 6

> **Document ID:** `KB-TRACE-MATRIX-001`  
> **Governance Standard:** `AGENTS.md` v2.0.0, `PROJECT.md`  
> **Scope:** Full-lifecycle governance across all 12 operational dimensions  
> **Parent Hub:** [OpenWiki Master Hub](index.md)

---

## 1. The 12-Dimensional Governance Framework

To eliminate implicit knowledge, avoid orphan tasks, and ensure that every action taken by autonomous agents or human engineers is 100% auditable, the project uses a **12-dimensional tracking standard**:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      THE 12 GOVERNANCE DIMENSIONS                           │
├─────┬───────────────────────────┬───────────────────────────────────────────┤
│  1  │ ID                        │ Identificador único de tarea (T-00 a T-17)│
│  2  │ Hito                      │ Fase del proyecto (Hito 0 a Hito 6)       │
│  3  │ Tarea                     │ Alcance operativo específico y delimitado │
│  4  │ Agente responsable        │ Rol o subagente ejecutor asignado         │
│  5  │ Dependencia               │ Prerrequisito inmediato en el grafo       │
│  6  │ Estado                    │ COMPLETO | EN_CURSO | PENDIENTE           │
│  7  │ Evidencia                 │ Archivo verificable, comando o log CLI    │
│  8  │ Riesgo                    │ Modo de falla técnico, legal o comercial  │
│  9  │ Criterio de aceptación    │ Definición de Hecho (DoD) verificable     │
│ 10  │ Fecha objetivo            │ Cronograma relativo de ejecución (Día 1-6)│
│ 11  │ Bloqueo                   │ Impedimento activo o "Ninguno"            │
│ 12  │ Decisión                  │ Mandato o política vinculante adoptada    │
└─────┴───────────────────────────┴───────────────────────────────────────────┘
```

---

## 2. Complete 12-Dimensional Traceability Matrix

The table below maps the entire transformation of `Thinking-as-a-Service` across all 6 milestones:

| ID | Hito | Tarea | Agente responsable | Dependencia | Estado | Evidencia | Riesgo | Criterio de aceptación | Fecha objetivo | Bloqueo | Decisión |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **T-00** | **H0** | Auditoría forense de gobernanza y jerarquía de autoridad (`AGENTS.md`, `openwiki/`, `ARCHITECTURE.md`) | `explorer_survey_1` | Ninguna | **COMPLETO** | `survey_governance_report.md` | Desalineación de fuentes documentales | Jerarquía de 4 niveles delimitada y documentada | Día 1 | Ninguno | Canon: PlayBook > OpenWiki > KUMU > CEMSTWO (back-end). |
| **T-01** | **H0** | Clasificación epistemológica de `Hipotesis.md` (Evidencias, Hipótesis, Interpretaciones, Decisiones) | `explorer_survey_1` | T-00 | **COMPLETO** | `openwiki/strategic-hypotheses.md` | Mezcla de teoría y práctica comercial | 12 tesis categorizadas bajo estándar OpenWiki | Día 1 | Ninguno | Modelo Land & Expand y foco en EBITDA aprobados. |
| **T-02** | **H0** | Evaluación de viabilidad del sprint de 14 días (Escenarios 1, 2 y 3) y Clock-Stop policy | `explorer_survey_1` | T-01 | **COMPLETO** | `openwiki/viability-14-days.md` | Promesa irreal a clientes y quiebre de plazos | 3 escenarios modelados; protocolo Zero-IT y Clock-Stop redactados | Día 1 | Ninguno | Estrategia híbrida: 14 días comercial con salvaguarda Clock-Stop. |
| **T-03** | **H0** | Especificación arquitectónica del Kit Operativo y Legal para PoCs (R5) | `explorer_survey_1` | T-02 | **COMPLETO** | `survey_governance_report.md:180-254` | Fricción burocrática y contingencia jurídica | Arquitectura de 6 documentos modulares con descargo legal explícito | Día 1 | Ninguno | Carpeta `docs/poc-kit/` designada como destino único. |
| **T-04** | **H0** | Construcción de la matriz maestra de trazabilidad Hito 0 a Hito 6 | `explorer_survey_1` | T-00 | **COMPLETO** | `openwiki/traceability-matrix.md` | Tareas huérfanas o duplicación de esfuerzos | 12 dimensiones completas; cobertura total de R1 a R6 | Día 1 | Ninguno | Matriz canónica vinculante integrada en OpenWiki. |
| **T-05** | **H1** | Actualización y codificación canónica en `openwiki/` (Jerarquía, Hipótesis, Viabilidad, Trazabilidad) | `worker_m1` (Gov Worker) | T-00, T-01, T-02, T-04 | **COMPLETO** | `openwiki/` (`governance-and-agents.md`, `strategic-hypotheses.md`, `viability-14-days.md`, `traceability-matrix.md`) | Desincronización entre wiki y código | 4 documentos actualizados/creados; enlaces y referencias bidireccionales limpios | Día 2 | Ninguno | OpenWiki ratificado como SSOT de gobernanza agéntica. |
| **T-06** | **H2** | Redefinición semántica del Hero y propuesta de valor hacia destrucción de EBITDA en `site.ts` | `worker_copy` (Track A) | T-01, T-05 | **PLANIFICADO** | `src/content/site.ts` | Ruptura de tipado bilingüe o pérdida de contexto | Hero enfocado en margen; eliminación de jerga académica | Día 3 | Ninguno | Preservar invariante: cero tarifas horarias ($300/hr, $229/hr). |
| **T-07** | **H2** | Empaquetado comercial Land & Expand (X-Ray 14 días + Retainer FDE) en `site.ts` (ES/EN) | `worker_copy` (Track A) | T-06 | **PLANIFICADO** | `src/content/site.ts` | Inconsistencia de paquetes entre idiomas | Fase 1 a precio cerrado y Fase 2 configuradas con asterisco de procurement (`*`) | Día 3 | Ninguno | Mantener `complexity.ts` y `playbook.ts` como código muerto intocado. |
| **T-08** | **H3** | Evaluación arquitectónica: Confirmación de Single-Page App (SPA) vs Multipágina | `worker_ui` (Track A) | T-00 | **PLANIFICADO** | `openwiki/architecture.md` | Rotura de navegación en sub-path de GitHub Pages | SPA confirmada con navegación por anclas hash y estado desacoplado | Día 2 | Ninguno | Mantener SPA con carga diferida y metáfora del Iceberg. |
| **T-09** | **H3** | Auditoría y depuración de capas del Iceberg preservando "Crema Editorial" | `worker_ui` (Track A) | T-07, T-08 | **PLANIFICADO** | `src/components/sections/` | Regresión estética o introducción de slop | Paleta editorial cálida intacta; cero Tailwind, cero Lucide | Día 4 | Ninguno | Cumplir estrictamente con tokens en `tokens.css`. |
| **T-10** | **H3** | Encuadre narrativo del Moat visual: Kumu embeds y fallback D3 sin hairballs | `worker_visual` (Track A) | T-09 | **PLANIFICADO** | `KumuEmbed.tsx`, `CemstwoGraph.tsx`, `MobileKumuFallback.tsx` | Caída de memoria en móvil por WebGL/iframes pesados | Estructura Problema->Topología->Acción; fallback en <=768px | Día 4 | Ninguno | Separación React-D3 sin reconciliación DOM cruzada. |
| **T-11** | **H4** | Saneamiento y cuarentena estricta de archivos obsoletos (`css/`, `js/`, `legacy/`) | `worker_eng` (Track A) | T-00 | **PLANIFICADO** | Árbol de archivos y build log | Importación accidental de código no tipado | Cero imports desde legacy en el bundle de Vite | Día 2 | Ninguno | Mantener archivos en cuarentena sin eliminarlos para historial. |
| **T-12** | **H4** | Optimización de pipeline de assets y exclusión de video huérfano (44.8 MB) | `worker_eng` (Track A) | T-11 | **PLANIFICADO** | `scripts/sync-assets.mjs`, `dist/Assets/` | Sobrecarga de tamaño en despliegue de GitHub Pages | Bundle de producción ligero; sincronización limpia de assets | Día 3 | Ninguno | Solo assets referenciados activamente se copian a `dist/`. |
| **T-13** | **H4** | Verificación estricta de compilación y tipado TypeScript (`lint` + `build`) | `worker_eng` (Track A) | T-06, T-07, T-12 | **PLANIFICADO** | Salida CLI de `npm run build` | Errores de tipado TypeScript | `npm run lint` y `npm run build` finalizan con exit code 0 | Día 5 | Ninguno | Requisito innegociable pre-merge. |
| **T-14** | **H5** | Creación y redacción de los 6 documentos del Kit PoC en `docs/poc-kit/` | `worker_kit` (Track A) | T-02, T-03 | **PLANIFICADO** | Archivos en `docs/poc-kit/` (01 a 06) | Inconsistencia jurídica o ambigüedad contractual | Ficha Discovery, SOW, Timeline 14d, NDA con disclaimer, RACI, Cierre | Día 4 | Ninguno | Incluir obligatoriamente la advertencia de revisión legal en NDA. |
| **T-15** | **H6** | Saneamiento de test suite obsoleta y expansión de Vibium E2E (W3C BiDi) | `worker_qa` (Track B) | T-00, T-09, T-10 | **PLANIFICADO** | `tests/e2e/test_landing_vibium.py` | Flakiness de pruebas asíncronas en browser | Pruebas deterministas de CTA flotante (>45%), video 07:36, D3 y responsive | Día 4 | Ninguno | Vibium como runner primario; Playwright como fallback. |
| **T-16** | **H6** | Verificación integral de marcha blanca y ejecución del Quality Gate (`test:gate`) | `worker_qa` (Track B) | T-13, T-14, T-15 | **PLANIFICADO** | `TEST_READY.md`, log de `npm run test:gate` | Falla oculta en integración final | 100% de la suite de pruebas pasando; cero regresiones | Día 5 | Ninguno | Aprobación final para cierre de proyecto. |
| **T-17** | **H6** | Hardening de cobertura adversarial y pruebas de estrés de interfaz | `worker_qa` (Track B) | T-16 | **PLANIFICADO** | Reporte adversarial QA | Vulnerabilidades de borde ante payloads o viewport anómalo | Suite resistente ante eventos fuera de distribución | Día 6 | Ninguno | Verificación complementaria de robustez final. |

---

## 3. Arquitectura de Hitos y Dependencias

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    GRAFO DE DEPENDENCIAS Y RUTA CRÍTICA                     │
└─────────────────────────────────────────────────────────────────────────────┘

 [H0: Survey & Gobernanza Base] (T-00 a T-04) ───► COMPLETO
                 │
                 ▼
 [H1: OpenWiki Canonicalization] (T-05) ─────────► COMPLETO
                 │
         ┌───────┴───────────────────────────────┐
         ▼                                       ▼
 [H2: Estrategia Comercial & SSOT]       [H5: Kit PoC en docs/]
      (T-06, T-07)                            (T-14)
         │                                       │
         ├───────────────────────┐               │
         ▼                       ▼               │
 [H3: UI/UX & Moat Visual]  [H4: Software Eng]   │
      (T-08, T-09, T-10)       (T-11, T-12, T-13)│
         │                       │               │
         └───────────┬───────────┘               │
                     ▼                           │
              [H6: Quality Assurance Track] ◄────┘
                   (T-15, T-16, T-17)
                     │
                     ▼
              [PRODUCCIÓN / GATE FINAL]
```

### Análisis de la Ruta Crítica:
1. **Paso Clave Inicial (H0 -> H1):** Completado. La clasificación epistémica de `Hipotesis.md`, la jerarquía de 4 niveles y la evaluación de viabilidad de 14 días quedaron formalmente codificadas en `openwiki/`.
2. **Paso Intermedio (H2 & H5 en Paralelo):** Permite que la redacción de contratos (`docs/poc-kit/`) avance sin bloquear la actualización de textos en `src/content/site.ts`.
3. **Paso Técnico (H3, H4 & H6):** La optimización de assets (`sync-assets.mjs`) y el saneamiento de tests (`test_landing.py`) aseguran que el bundle en `dist/` se mantenga ligero y que `npm run test:gate` verifique la aplicación real.

---

## 4. Matriz de Roles y Responsabilidades (RACI de Ejecución)

| Hito | Responsable de Ejecución | Accountable (Aprobador) | Consultado | Informado |
|---|:---:|:---:|:---:|:---:|
| **H0: Survey Base** | `explorer_survey_1` | Orquestador | `explorer_survey_2`, `_3` | Todo el equipo |
| **H1: OpenWiki Canon** | `worker_m1` (Gov) | Orquestador | `worker_copy`, `worker_eng` | Todo el equipo |
| **H2: Estrategia Comercial** | `worker_copy` | Suborquestador Track A | `worker_m1`, `worker_visual` | C-Suite |
| **H3: UI/UX & Visual Moat** | `worker_ui`, `worker_visual`| Suborquestador Track A | `worker_copy`, `worker_qa` | Todo el equipo |
| **H4: Software Engineering**| `worker_eng` | Suborquestador Track A | `worker_qa` | Orquestador |
| **H5: Kit PoC Modular** | `worker_kit` | Suborquestador Track A | Asesor Legal (Externo) | C-Suite |
| **H6: QA & Quality Gate** | `worker_qa` | Suborquestador Track B | `worker_eng`, `worker_ui` | Orquestador |

---

## 5. Referencias Cruzadas

- Clasificación de Hipótesis: [Hipótesis Estratégicas](strategic-hypotheses.md)
- Viabilidad del Sprint de 14 Días: [Evaluación de Viabilidad de 14 Días](viability-14-days.md)
- Manual de Gobernanza Agéntica: [Gobernanza & Agentes](governance-and-agents.md)
- Horizonte de Ejecución y Hoja de Ruta: [Execution Horizon](execution-horizon-aligned.md)
- Registro de Decisiones de Arquitectura: [ADRs](decision-records.md)
