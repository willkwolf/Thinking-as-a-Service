# Base de Conocimiento Interna (Confidencial / No Pública)

> **Clasificación de Seguridad:** Restringido / Uso Interno Exclusivo  
> **Repositorio:** `Thinking-as-a-Service` (`c:\Dev\Kumu-Service`)  
> **Aislamiento en Git:** Este directorio (`docs/internal/`) y su contenido están explícitamente excluidos en `.gitignore` y **nunca** deben subirse ni sincronizarse a repositorios públicos como GitHub.

---

## Propósito y Alcance

Este directorio constituye la **Base de Conocimientos Estratégica y Arquitectónica Interna** de `Thinking-as-a-Service`. Alberga la investigación de mercado, auditorías competitivas de posicionamiento, especificaciones de codificación de productos y el roadmap técnico de mejoramiento continuo que guía la evolución de la plataforma digital y del modelo de negocio.

---

## Índice de Documentos Canónicos

| ID de Documento | Archivo | Título / Tema | Descripción y Propósito |
|---|---|---|---|
| **KB-STRAT-AUDIT-001** | [`strategic-audit-taas.md`](./strategic-audit-taas.md) | **Strategic Audit: Thinking-as-a-Service** | Diagnóstico ejecutivo integral, análisis de modelo de negocio, mapa competitivo frente a agentes AI-native / Big 4, análisis DAFO/SWOT, evaluación de foso defensivo (*moat*) y arquitectura de información recomendada. |
| **KB-STRAT-PROD-002** | [`product-codification-analysis.md`](./product-codification-analysis.md) | **Análisis de Codificación de Producto y Evidencia de Mercado 2026** | Evidencia empírica sobre sprints diagnósticos de alcance/precio fijo en el mercado de consultoría de IA (BCG, West Monroe, Slalom, Anthropic/Blackstone JV) y especificación del activo de datos de benchmark cross-cliente. |
| **ROADMAP-TECH-KB-001** | [`technical-improvement-roadmap.md`](./technical-improvement-roadmap.md) | **Roadmap Técnico de Mejoramiento (Iterativo)** | Plan de ingeniería y arquitectura frontend/backend por fases (Sprint 0 al 4): eliminación de tarifas por hora, calculador interactivo de ROI/EBITDA, modal de intake y calificación de C-Suite, componentes de prueba de casos, esquemas TypeScript en `site.ts` y suites de prueba en Vibium. |

---

## Protocolo de Mantenimiento y Refinamiento

1. **Confidencialidad Estricta:** Ningún dato financiero sensible, tarifas internas, registros de clientes o benchmarks cuantitativos de este directorio debe exponerse en componentes públicos o commits rastreados de Git.
2. **Refinamiento Continuo:** El roadmap técnico (`ROADMAP-TECH-KB-001`) debe refinarse tras cada ciclo de retroalimentación comercial, validación con compradores C-Suite y avances en las fases técnicas del desarrollo.
3. **Sincronización con el Código:** Los cambios aprobados en las especificaciones de producto se reflejan en el código fuente de la aplicación siguiendo el flujo de gobernanza estipulado en `AGENTS.md` y `ARCHITECTURE.md`.
