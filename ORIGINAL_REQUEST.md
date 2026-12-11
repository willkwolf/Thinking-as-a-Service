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


## 2026-10-15T06:19:29Z

# Teamwork Project: Transformación Comercial, Metodológica y Operativa de Thinking-as-a-Service

Transformar el repositorio y la landing page de `Thinking-as-a-Service` (Kumu-Service) en la infraestructura comercial, metodológica y operativa de una consultora boutique especializada en inteligencia visual para complejidad estratégica C-Suite, alineando gobernanza (OpenWiki/PlayBook), empaquetado de oferta (Fase 1 Snapshot en 14 días / Fase 2 FDE retención según `Hipotesis.md`), UX/UI interactivo, ingeniería de software (React 19 / TypeScript / Vite / BiDi tests) y un kit documental operativo para PoCs sin fricción burocrática.

Working directory: c:\Dev\Kumu-Service
Integrity mode: development

## Reference Materials
- Strategic Hypothesis & Market Feedback: `c:\Dev\Kumu-Service\Hipotesis.md`
- Governance Manual: `c:\Dev\Kumu-Service\AGENTS.md`
- System Architecture: `c:\Dev\Kumu-Service\ARCHITECTURE.md`
- Knowledge Base / Evidence Index: `c:\Dev\Kumu-Service\openwiki/`

---

## 0. Misión y Premisas de Ejecución

Actúa como un equipo multiagente interdisciplinario responsable de transformar el sitio web y el repositorio existentes en la infraestructura comercial, metodológica y operativa de una consultora empresarial especializada en inteligencia visual aplicada a problemas de complejidad estratégica.

Alinea 5 dimensiones críticas:
1. Gobernanza del conocimiento: OpenWiki, PlayBook, reglas metodológicas y fuentes canónicas.
2. Posicionamiento comercial: propuesta de valor, semántica, descubrimiento y comprensión por parte de decisores de compra.
3. Experiencia visual: arquitectura de información, interfaces, navegación y demostración de capacidades.
4. Ingeniería de producto: calidad del repositorio, arquitectura, mantenibilidad, pruebas y despliegue.
5. Preparación operativa: artefactos comerciales, legales y documentales para ejecutar pruebas de concepto (PoC) con clientes.

### Clasificación de premisas
- A. Invariantes canónicos: PlayBook como canon operativo, OpenWiki como gobernanza, ejemplos de KUMU como diferenciación por inteligencia visual.
- B. Preferencias iniciales: gobierno visual "Crema Editorial", iceberg conceptual, distribución Vibium/Playwright.
- C. Hipótesis por investigar: viabilidad de 14 días (evaluar Escenarios 1, 2 y 3), landing de página única vs multipágina, rol de CEMSTWO (back-end vs frontend), feedback de `Hipotesis.md`.

---

## Requirements

### R1. Gobernanza y Actualización Canónica del Conocimiento (OpenWiki & PlayBook)
- Auditar y actualizar la jerarquía de autoridad: PlayBook (canon operativo), OpenWiki (gobernanza), KUMU (diferenciación por inteligencia visual), CEMSTWO (metodología back-end, no sobrecarga de frontend).
- Incorporar y clasificar los hallazgos de `Hipotesis.md` en OpenWiki distinguiendo evidencias, hipótesis, interpretaciones y decisiones aprobadas.
- Mantener la matriz de trazabilidad de decisiones y el registro de hitos (Hito 0 a Hito 6).
- Realizar la evaluación de viabilidad objetiva de los 14 días (Escenario 1: Viable 14 días, Escenario 2: Viable con alcance reducido / marcha blanca, Escenario 3: No viable 14 días con justificación de dependencias).

### R2. Estrategia Comercial, Semántica y Empaquetado de Oferta
- Redefinir la arquitectura de mensajes y la propuesta de valor eliminando la jerga académica/ecológica del front-end comercial y traduciéndola al lenguaje financiero del decisor (destrucción de EBITDA por complejidad y silos).
- Modelar la oferta en dos niveles ("Land & Expand" de `Hipotesis.md`):
  - **Fase 1 (Entrada de alcance cerrado):** "Executive Complexity X-Ray" / Radiografía de Complejidad Organizacional en 14 días a precio fijo y entregable tangible (Grafo Snapshot interactivo privado + Playbook de Poda/Simplificación).
  - **Fase 2 (Expansión/Retainer):** "Forward Deployed Simplification & Live Ontology" (suscripción FDE sobre nodos críticos).
- Actualizar el Single Source of Truth (`src/content/site.ts`) en español e inglés sin tocar archivos legados (`complexity.ts`, `playbook.ts`).

### R3. UX/UI, Arquitectura de Información e Inteligencia Visual
- Evaluar la arquitectura del sitio (Landing optimizada de página única vs. arquitectura multipágina en GitHub Pages) priorizando la claridad comercial y bajo costo de navegación.
- Auditar y depurar cada sección de la landing actual (conservar, simplificar, reubicar o eliminar) preservando el gobierno visual "Crema Editorial", la paleta y la metáfora conceptual del iceberg.
- Demostrar el moat mediante artefactos visuales interactivos (KUMU embeds y fallback interactivo/D3 sin hairballs, explicando el problema, estructura revelada y utilidad estratégica).

### R4. Ingeniería de Software, Saneamiento y Resiliencia Técnica
- Limpiar y estabilizar el repositorio separando código activo de archivos obsoletos (`css/`, `js/`, `legacy/`), verificando dependencias innecesarias y respetando la base de hosting en sub-path (`/Thinking-as-a-Service/`).
- Mantener cero errores de tipado TypeScript (`npm run lint`), compilación limpia (`npm run build`) y sincronización de assets (`scripts/sync-assets.mjs`).

### R5. Kit Operativo, Comercial y Legal para Pruebas de Concepto (PoC)
- Construir un kit documental modular y reutilizable para habilitar PoCs inmediatas con baja fricción administrativa:
  1. Descubrimiento: Ficha de cualificación y diagnóstico inicial.
  2. Propuesta Comercial: SOW modular, alcance cerrado, entregables y criterios de éxito.
  3. Ejecución: Cronograma de 14 días, dependencias de datos del cliente y protocolo de entrega.
  4. Confidencialidad y Datos: Borrador de NDA, política de anonimización y manejo seguro de datos con advertencia explícita de revisión jurídica requerida.
  5. Gobierno: Matriz RACI y escalamiento de bloqueos.
  6. Cierre: Evaluación de criterios y puerta de decisión para Fase 2 (Retainer).

### R6. Aseguramiento de Calidad, Marcha Blanca y Verificación
- Ejecutar la estrategia de pruebas sin duplicación inútil: Vibium para pruebas funcionales rápidas / W3C BiDi, Playwright para regresiones y flujos completos.
- Ejecutar la batería de verificación de marcha blanca (enlaces, assets, responsivo <=768px, selector de monedas/regiones, CTA flotante, ausencia de credenciales o secretos en repo público).

---

## Acceptance Criteria

### Compilación e Integridad de Código
- [ ] `npm run lint` (`tsc --noEmit`) finaliza con código de salida 0 y cero diagnósticos de error.
- [ ] `npm run build` sincroniza assets y genera el paquete de producción en `dist/` con código de salida 0.
- [ ] Ningún asset utiliza rutas absolutas que rompan el sub-path base (`/Thinking-as-a-Service/`).

### Calidad de Pruebas Automatizadas
- [ ] `npm run test:gate` (o `npm run test:vibium` + validaciones de regresión) se ejecuta con código de salida 0.
- [ ] Las pruebas verifican que los elementos críticos de la landing funcionen: CTA flotante con activación en scroll (>45%), reproductor de video (duración 07:36), nodos interactivos CEMSTWO / grafos y selector responsive de Kumu / fallback móvil en <= 768px.

### Coherencia Comercial y de Contenido
- [ ] `src/content/site.ts` refleja la propuesta de valor sin jerga académica abstracta en su hero comercial, incorporando el concepto de Radiografía de Complejidad en 14 días a precio cerrado y la retención FDE en español e inglés.
- [ ] Los archivos muertos (`src/content/complexity.ts`, `src/content/playbook.ts`) permanecen sin importaciones activas o han sido gestionados según la política canónica.

### Evidencia de Gobernanza y Operación
- [ ] OpenWiki contiene el registro de auditoría de `Hipotesis.md`, documentando la clasificación de hipótesis y la resolución de la propuesta Land & Expand.
- [ ] Existe la matriz de hitos (`ID | Hito | Tarea | Agente responsable | Dependencia | Estado | Evidencia | Riesgo | Criterio de aceptación | Fecha objetivo | Bloqueo | Decisión`) con trazabilidad completa de Hito 0 a Hito 6.
- [ ] Se incluye el informe de evaluación de viabilidad que fundamenta la adopción de uno de los 3 escenarios (14 días completos, alcance reducido para marcha blanca, o calendario ajustado por dependencias).
- [ ] El kit documental para PoC (Descubrimiento, SOW, Cronograma, NDA con disclaimer legal, Matriz RACI, Cierre) está creado y disponible en una carpeta estructurada y accesible.


## 2026-10-17T04:56:40Z

Investigar, documentar y sistematizar empíricamente el estado del arte de las familias tipográficas y los patrones de diseño visual en el ecosistema web generado por IA, builders y sistemas LLM, produciendo un corpus verificado (objetivo: >=80 casos), una taxonomía MECE multidimensional y un framework ontológico de Alignment Assessment con rúbrica operativa de 0 a 4.

Working directory: openwiki/ai-typography-convergence
Integrity mode: development
Requested team: Multi-agent research and synthesis team (Agente 1 a 5 + Agente Integrador)

## Requirements

### R1. Muestreo Estratificado Multiverso y Auditoría Empírica (>=80 casos)
Construir y auditar una muestra estratificada de al menos 80 casos representativos divididos estrictamente en cuatro universos no agregados:
- Universo A: Interfaces oficiales de productos LLM (OpenAI, Anthropic, Google, etc.).
- Universo B: Builders y generadores de interfaces web con IA (v0, Lovable, Bolt, Cursor/Windsurf templates, etc.).
- Universo C: Sitios web en producción de empresas que declaran uso de IA.
- Universo D: Sistemas de diseño, frameworks y bibliotecas de componentes (Tailwind, shadcn/ui, Radix, Next.js templates).
La auditoría debe fundamentarse en declaraciones CSS reales (`font-family`), archivos webfont cargados y recursos en red, distinguiendo fuentes efectivamente renderizadas de meros fallbacks y recomendaciones textuales.

### R2. Normalización Tipográfica y Medición Cuantitativa
Normalizar familias tipográficas conforme a clasificaciones tipográficas estándar (Sans serif neo-grotescas, geométricas, humanistas; Serifs de transición, didonas; Slab; Monoespaciadas; Display). Calcular frecuencias por sitio, por rol (display, títulos, cuerpo, navegación, datos, código) y por estrato de industria. Evaluar matemáticamente el grado de concentración vs. dispersión y someter a prueba la hipótesis de convergencia estética mediante análisis de explicaciones alternativas (dependencias compartidas, defaults de bibliotecas, sesgos de entrenamiento y restricciones técnicas).

### R3. Taxonomía Multidimensional MECE
Diseñar una taxonomía multidimensional formal cuyas dimensiones sean mutuamente excluyentes y colectivamente exhaustivas:
1. Procedencia del sitio.
2. Rol tipográfico en la interfaz.
3. Clasificación técnica de la familia tipográfica.
4. Arquetipo de diseño visual (con criterios observables).
5. Industria y modelo de negocio.
6. Contexto de audiencia y posicionamiento.
7. Infraestructura técnica y frameworks compartidos.
Cada dimensión debe contar con definiciones operativas, reglas de asignación y tratamiento de casos límite.

### R4. Framework de Alignment Assessment Ontológico
Crear un marco de evaluación sistemático y reutilizable para auditar la coherencia entre la identidad corporativa/propuesta de valor de un producto y su sistema tipográfico-visual. Desarrollar:
- Preguntas diagnósticas, indicadores observables y riesgos de desalineación por cada dimensión.
- Evaluación desagregada por roles de interfaz (títulos, cuerpo, microcopy, controles).
- Rúbrica operativa de 0 a 4 (0: Incompatible; 1: Débil; 2: Parcial; 3: Sólido; 4: Sólido y Diferenciado; más opción "No Evaluable").
- Ponderación metodológicamente justificada que evite ocultar fallas críticas bajo promedios ciegos.

### R5. Persistencia y Corpus Canónico de 9 Entregables
Estructurar, enlazar y guardar el corpus completo de investigación en el directorio canónico `openwiki/ai-typography-convergence/`, asegurando trazabilidad entre fuentes, datos y conclusiones a través de los siguientes artefactos:
- A. `informe-ejecutivo.md`: Síntesis de hallazgos, hipótesis confirmadas/refutadas y recomendaciones estratégicas.
- B. `estado-del-arte.md`: Revisión crítica de literatura técnica, informes de industria y debates contemporáneos.
- C. `inventario-tipografico.md`: Catálogo normalizado de familias observadas, roles y procedencia.
- D. `dataset-investigacion.csv` o `.json`: Registro tabular con diccionario de datos y criterios de registro.
- E. `matriz-mece.md`: Taxonomía formal en 7 dimensiones con ejemplos y reglas de inclusión.
- F. `matriz-alineamiento.md`: Rúbrica operativa y protocolo de auditoría para futuros proyectos.
- G. `guia-buenas-practicas.md`: Criterios contextuales para selección y diferenciación tipográfica.
- H. `registro-evidencia.md`: Trazabilidad completa con URLs, CSS inspeccionado y niveles de confianza.
- I. `fuente-de-verdad.md`: Documento maestro canónico con versionado, metadatos y enlaces cruzados a los artefactos A–H.

## Acceptance Criteria

### Criterio 1: Rigor Empírico y Cero Alucinación
- [ ] La recolección de datos se basa en inspección directa de código, CSS y fuentes de red, no en capturas o inferencias no contrastadas.
- [ ] Los 4 universos de análisis (A, B, C, D) se presentan analíticamente separados sin mezclas estadísticas indebidas.
- [ ] La muestra alcanza el objetivo inicial de >= 80 casos distribuidos entre herramientas, productos y frameworks.

### Criterio 2: Validez Metodológica y Causal
- [ ] Se distingue expresamente entre correlación observada, hipótesis plausible y causalidad probada.
- [ ] Todos los porcentajes y métricas de concentración reportan denominadores claros.
- [ ] Se documentan las limitaciones de muestreo, sesgos y condiciones de frontera.

### Criterio 3: Operatividad de la Rúbrica de Alignment
- [ ] La rúbrica de 0 a 4 incluye descriptores cuantitativos o comportamentales observables que permiten a evaluadores independientes llegar a veredictos consistentes.
- [ ] El sistema distingue adecuadamente entre la función técnica/ergonómica (legibilidad, accesibilidad) y la diferenciación marcaria.

### Criterio 4: Persistencia y Trazabilidad en Disco
- [ ] Todos los 9 artefactos obligatorios (A a I) existen en `openwiki/ai-typography-convergence/` con enlaces cruzados funcionales.
- [ ] El archivo maestro `fuente-de-verdad.md` incluye fecha de versión, metodología, diccionario y referencias completas.
