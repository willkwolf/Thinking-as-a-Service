# Original User Request

## 2026-09-17T18:56:13Z

# Teamwork Project Prompt — Draft

> Status: Launched
> Goal: Craft prompt → get user approval → delegate to teamwork_preview
> Requested team: Full team (Arquitecto de Diseño Web, Arquitecto de Software y QA Architect)

Auditoría integral y transformación de la arquitectura de software, gobernanza para agentes, framework de testing (con Vibium como framework primario y Playwright como fallback justificado) y taxonomía de skills en el repositorio `Thinking-as-a-Service`.

Working directory: c:\Dev\Kumu-Service
Integrity mode: development

Reference materials:
- Repositorio de referencia Taste Skill: https://github.com/Leonxlnx/taste-skill
- Recurso de diseño: `skills/web-design-guidelines/SKILL.md`

## Requirements

### R1. Auditoría de Baseline y Gobernanza de Agentes (Fases 0 y 1)
- Levantar la matriz BASELINE del repositorio: framework (React 19, TypeScript, Vite), dependencias (D3, Framer Motion), build system, scripts canónicos, estructura de directorios y pruebas existentes.
- Diseñar e implementar el marco de gobernanza para agentes y humanos (`AGENTS.md` y `ARCHITECTURE.md`), estableciendo:
  - Source of truth del proyecto y límites explícitos de modificación.
  - Comandos canónicos y reproducibles de ejecución, linting, build y test.
  - Definition of Done (DoD) y expectativas de evidencia para contribuciones automatizadas.
  - Resolución de ambigüedades y eliminación de conocimiento implícito.

### R2. Taxonomía y Consolidación de Skills para Agentes (Fase 2)
- Investigar y contrastar la propuesta de https://github.com/Leonxlnx/taste-skill con `skills/web-design-guidelines/SKILL.md` y los skills del entorno.
- Diseñar una taxonomía formal de responsabilidades sin solapamientos (Diseño visual/Design system, UX/Interacción, Web guidelines, Accesibilidad WCAG, Responsive, Arquitectura de componentes, Testing/QA, Gobernanza).
- Aplicar la regla de separación estricta: COMMON/REUSABLE SKILLS vs. PROJECT-SPECIFIC CONTEXT.

### R3. Evaluación y Decisión sobre el Stack Tecnológico (Fase 3)
- Evaluar comparativamente CURRENT STACK vs. PROPOSED STACK bajo criterios de longevidad, mantenimiento, performance, compatibilidad de agentes, ecosistema y costo de migración.
- Emitir dictamen justificado (mantener, actualizar incrementalmente, o preparar migración futura) con estrategia de reversibilidad y mitigación de riesgos.

### R4. Arquitectura de Testing con Vibium como Framework Primario (Fase 4)
- Configurar e integrar Vibium como el framework principal de pruebas de interfaz de usuario y comportamiento del repositorio.
- Migrar y adaptar la suite de pruebas E2E actual (`tests/e2e/test_landing.py`) para que sea ejecutada primariamente con Vibium, validando:
  - Hero, titulares y contenido crítico.
  - Visibilidad y comportamiento interactivo del CTA flotante (WhatsApp).
  - Reproductor/módulo de video y metadatos.
  - Sección de equipo y embeds de Kumu.
  - Interacciones SVG del grafo CEMSTWO (hover, nodos activos, sincronización de panel de detalle).
- Aislar el uso de Playwright estrictamente a modo fallback para cualquier capacidad específica no soportada actualmente por Vibium, documentando la justificación técnica de la excepción.

### R5. Modelo Arquitectónico ANTES → AHORA → JUSTIFICACIÓN (Fase 5 y 6)
- Estructurar la comparación formal ANTES vs. AHORA vs. JUSTIFICACIÓN con evidencias empíricas (reducción de deuda, cobertura de comportamiento crítico, reproducibilidad, discoverability).
- Asegurar que cualquier agente entrante pueda responder a las 10 preguntas fundamentales de onboarding del repositorio sin fricción ni ambigüedad.

### R6. Disciplina de Cambios y Regression Gate (Fase 7)
- Ejecutar la transformación de forma modular y verificable por fases.
- Validar tras cada fase que el build (`npm run build`), lint/typecheck (`npm run lint`) y los tests no sufran regresiones respecto al baseline inicial.

## Acceptance Criteria

### Baseline & Build Stability
- [ ] `npm run build` compila con código de salida 0 y genera los artefactos en `dist/` sin errores de TypeScript.
- [ ] `npm run lint` pasa sin advertencias críticas o errores de tipos no resueltos.
- [ ] Todas las funcionalidades críticas del sitio actual (grafo CEMSTWO interactivo, embeds, navegación, video, CTAs) permanecen operativas sin degradación funcional ni visual.

### Governance & Discoverability
- [ ] Existe un documento centralizado de gobernanza (`AGENTS.md`) en la raíz del repositorio con comandos canónicos, DoD, reglas de modificación y guía de navegación para agentes autónomos.
- [ ] Existe documentación de arquitectura del sistema con el modelo ANTES → AHORA → JUSTIFICACIÓN → EVIDENCIA → DEUDA RESTANTE.

### Skills System Architecture
- [ ] La taxonomía de skills está definida con alcances delimitados, sin duplicidades ni solapamientos funcionales.
- [ ] Se documenta la orquestación e integración de Taste Skill y Web Design Guidelines, asegurando portabilidad multi-repo para componentes reutilizables.

### Testing Architecture with Vibium
- [ ] Vibium está instalado, configurado y documentado con un comando canónico ejecutable en el repositorio.
- [ ] Las pruebas críticas de regresión de la aplicación web se ejecutan exitosamente bajo Vibium.
- [ ] Todo uso residual de Playwright está catalogado y justificado técnicamente como fallback aislado.
