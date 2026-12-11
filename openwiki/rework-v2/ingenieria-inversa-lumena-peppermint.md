---
type: reverse-engineering
title: "Ingeniería Inversa Profunda: Lumena Partners vs. Option Peppermint"
description: "Auditoría empírica con extracción de DOM, tokens, CSS computado, screenshots completos y comportamiento de interacción (Skill clone-website)."
tags: [rework-v2, reverse-engineering, lumena, peppermint, axiom, parallax, attractors, webgl]
last_updated: 2026-11-02
status: "Completada mediante clone-website & Playwright"
---

# Ingeniería Inversa Profunda: Lumena Partners vs. Option Peppermint

> **Método:** Extracción automatizada con Playwright según directrices de `clone-website` (skillfish).
> **Evidencia:** Screenshots de página completa (1440px y 390px) en `docs/design-references/`, especificaciones computadas en `docs/research/`.

---

## 1. Referencia A: Lumena Partners (`https://lumena-partners.com/`)

### 1.1 Identidad y Arquitectura de Información
* **Propósito:** Asesoría de liderazgo C-Suite y Juntas Directivas para desbloquear rendimiento sostenible.
* **Scroll Height:** 19,966px (diseño editorial de gran respiración vertical con Lenis Smooth Scroll activo).
* **Paleta Cromática:**
  - Lienzo / Fondo: `rgb(246, 244, 233)` (`#f6f4e9` - Ecru / Crema Editorial).
  - Tinta Principal: `rgb(0, 0, 0)` / `rgb(29, 29, 29)` (Charcoal profundo).
  - Acentos de Contraste: `rgb(255, 244, 176)` (Oro suave) y `rgb(112, 98, 107)` (Pizarra neutra).
* **Tipografía y Escala:**
  - H2 Titular: `72px`, peso `400`.
  - Cita Ejecutiva Principal: `56px`, peso `400`.
  - Títulos de Sección Mayores (`Advisory`, `Back to Human`, `Keynotes`): `112px`, peso `400`.
  - Áreas de Práctica (`Architecting the Modern Organization`, `Team Effectiveness`): `48px`, peso `400`.
* **Estructura Narrativa:**
  1. `Hero Intro`: Declaración de valor con canvas sutil de respaldo.
  2. `Executive Claim`: Cita filosófica de gran tamaño con firma de fundador (*Florian Pollner, PhD*).
  3. `Fact-Based Insights`: 4 tarjetas de datos que desacreditan mitos corporativos (*The Agile Illusion, The North Star Effect, The Location Premium, The Decision Cliff*).
  4. `Advisory Practices`: Estructura repetitiva y rigurosa en cada práctica: **Approach** (Enfoque) + **Outcome** (Resultado medible).
  5. `Human-Centric Closure`: Cierre reflexivo y formulario sobrio de contacto.

### 1.2 Extracción de Código Fuente Vía Anima Workspace (`BSItAK4mlltyJrK4iO0lVA`)
* **Evidencia:** 44 archivos fuente React/TypeScript extraídos directamente del DOM de Anima playground (`div.text-sm.h-full.overflow-y-auto` y `.cm-content`) y estructurados en `references/lumena_anima_structured/`.
* **Componentes Clave Analizados:**
  - `AdvisoryAccordion.tsx` & `AdvisoryItem.tsx`: Estructura bipartita serializable con `approachIntroduction`, `approachItems: string[]`, `outcomeTitle`, `outcomeDescription`.
  - `DesktopWhyNavigation.tsx`: Menú lateral anclado sticky con números parentizados `( 01 ) Lumen`, `( 02 ) Human`, `( 03 ) Balance`.
  - `ContactPanel.tsx` & `ContactForm.tsx`: Panel deslizable lateral para captación de leads de nivel Board sin fricción de e-commerce.
  - `InsightCard.tsx`: Módulo de datos numéricos con micro-etiqueta superior, titular provocador y evidencia cuantitativa.

---

## 2. Referencia B: Option Peppermint (Axiom Research — `https://axiom.peppermint.id/`)

### 2.1 Identidad y Experiencia Sensorial
* **Propósito:** Instituto para el estudio de la inteligencia como fenómeno físico y sistemas adaptativos.
* **Scroll Height:** 7,361px (scroll archivístico controlado con parallax y contenedores sticky).
* **Paleta Cromática:**
  - Lienzo / Fondo: `rgb(12, 12, 13)` (`#0c0c0d` - Obsidiana pura).
  - Partículas y Acento de Foco: `rgb(218, 132, 10)` (Ámbar cinético).
  - Módulos Invertidos de Contenido: `rgb(242, 242, 242)` con texto negro `rgb(0, 0, 0)`.
* **Tipografía y Escala:**
  - Título Hero: `Funnel Display` en `164px` (tracking negativo ultra-ajustado).
  - Titulares de Sistemas: `40px` - `48px` (*Field Coherence in Cognitive Drift, Attractor Formation in Abstract Reasoning, Bifurcation Points in Decision Systems*).
  - Telemetría: `Space Mono` / `IBM Plex Mono` en `12px` - `16px` mayúsculas.
* **Motor Visual e Interactivo:**
  - **Canvas Dinámico de Atractores (1440x900):** Simulación de física de partículas donde los atractores extraños convergen, se dispersan y sufren bifurcaciones matemáticas en respuesta a la posición del scroll y el cursor.
  - **Efecto Parallax Multi-Capa:** El contenedor de archivo (`#archive`, 3,200px) desplaza capas a diferentes velocidades relativas respecto al scroll del viewport.
  - **Métricas de Telemetría en Tiempo Real:** *FieldDensity*, *SignalLatency*, *CriticalThreshold*.

### 2.2 Extracción de Código Fuente Vía Anima Workspace (`yS0vVQ3-d7BVMQd6FY3mcw`)
* **Evidencia:** 30 archivos fuente React/TypeScript extraídos directamente del DOM de Anima playground (`div.text-sm.h-full.overflow-y-auto` y `.cm-content`) y estructurados en `references/peppermint_anima_structured/`.
* **Componentes Clave Analizados:**
  - `Header/components/SystemStatus.tsx`: HUD de telemetría en tiempo real (`AX-FIELD / STATE: ACTIVE`, `OBSERVATION MODE: PASSIVE`, `SYSTEM DRIFT: DETECTED`) renderizado en tipografía monoespaciada con etiquetas a 60% de opacidad.
  - `Hero/index.tsx`: Titular masivo *"Axiom Research"* en `Funnel Display` (`164px` / `-6.56px` tracking) acompañado del subtítulo institucional *"Institute for the study of intelligence as a physical phenomenon"* y el indicador de scroll (`scroll.svg`).
  - `ResearchPhilosophy/index.tsx`: Declaración de observación sobre sistemas (`"We do not build systems. We observe them."`).
  - `ResearchArchive/components/DesktopArchive.tsx` & `ResearchCard.tsx`: Track de scroll sticky de `3,200px` con tarjetas invertidas de `520px` en `bg-zinc-100` (`#f4f4f5`) que contrastan sobre el fondo obsidiana (`#0c0c0d`).
  - `SignalConditions/components/SignalConditionCard.tsx`: Indicadores de estado de campo (`FieldDensity`, `SignalLatency`, `CriticalThreshold`) con numeración `( 01 )`, `( 02 )` y separador `border-l border-neutral-950/20`.
  - `Manifesto/index.tsx`: Tesis ontológica (*"Intelligence is not something we build. It is something we encounter."*).
  - `Footer/components/AccessForm.tsx` & `RequestAccessButton.tsx`: Solicitud selectiva de acceso sin fricción comercial abierta.

---

## 3. Matriz de Síntesis Arquitectónica para el Rework desde Cero

| Dimensión | Enfoque Anterior (Descartado) | Nueva Arquitectura Híbrida desde Cero |
|---|---|---|
| **Estructura** | Secciones apiladas sobre la plantilla vieja | **Arquitectura C-Suite Lumena:** Hero editorial masivo, manifiesto ejecutivo, tarjetas Insight con Approach/Outcome. |
| **Experiencia Visual** | Grafo SVG estático básico | **Canvas de Atractores Parallax (Peppermint):** Simulación matemática de atractores extraños (Lorenz / Clifford) que reaccionan al scroll y cursor. |
| **Modo Visual** | Un solo bloque continuo plano | **Transición Parallax Día/Noche:** Superficie editorial ecru (`#f6f4e9`) que se sumerge en la cámara de resonancia obsidiana (`#0c0c0d`) de ciencia de redes y reemerge en los entregables. |
| **Entregables** | Lista de texto simple | **Action PaperMind:** Células ejecutables divididas en Pasos de Acción (verbos), Referencias e Iniciativas en Reserva. |
