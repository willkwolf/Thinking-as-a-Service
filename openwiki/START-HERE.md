---
type: spike-hub
title: "Spike de Rediseño — Entrada Maestra (START-HERE)"
description: "Punto de entrada maestro y registro de estado para el Spike exploratorio no destructivo de rediseño del portal Thinking-as-a-Service."
tags: [spike, redesign, etapa-0, discovery, reverse-engineering, governance]
last_updated: 2026-11-02
status: "Etapa 0 Completada"
---

# Spike de Rediseño del Sitio Web — Entrada Maestra (START-HERE)

> **Clasificación:** Spike Exploratorio No Destructivo / Documentación Interna OpenWiki  
> **Repositorio:** `Thinking-as-a-Service` (`c:\Dev\Kumu-Service`)  
> **Invariante de Salvaguarda:** Cero modificaciones en código de producción (`src/`), configuraciones de empaquetado o dependencias de producción.  
> **Desacoplamiento Canónico:** Este spike reside de forma aislada en `openwiki/START-HERE.md` y `openwiki/spike-etapa-0/`. Si el spike fuera cancelado o revertido, la eliminación de estos archivos y de la sección referencial en `openwiki/index.md` restituye la base canónica al 100% sin efectos secundarios.

---

## 1. Misión y Objetivos del Spike

El presente Spike tiene como objetivo ejecutar la **Etapa 0 (Descubrimiento, Mapeo y Preparación del Entorno)** para el rediseño integral de la plataforma web de `Thinking-as-a-Service`. 

El rediseño persigue elevar la propuesta de valor hacia un posicionamiento C-Suite y Board Advisory de alto impacto ($28,500 – $98,000+ USD), sintetizando:
1. **La sobriedad editorial y el rigor académico de Lumena Partners** (`https://lumena-partners.com/`): paleta cálida ecru, tipografía suiza, citas empíricas (Hackman, McKinsey, Bain, MIT Sloan) y arquitectura tripartita de servicios.
2. **La densidad de visualización y modelado de complejidad de Option Peppermint / Axiom Research** (`https://axiom.peppermint.id/`): telemetría en tiempo real, dinámica de atractores, simulación de campos y taxonomía de sistemas complejos (Coherencia, Atractores, Bifurcaciones).
3. **La disciplina cognitiva y artefactos tangibles de Action PaperMind**: codificación de conocimiento estructurada según ISO 30401, basada en el Action Method (Action Steps, References, Backburners) como contrapeso pragmático al software de simulación.
4. **Los estándares de artesanía web de `morluto/rea`** (`https://github.com/morluto/rea`): arquitectura vanilla sin sobrecarga de dependencias, terminales de agentes para interacción con IA, comparación de estados por pasos y política Anti-Slop estricta.

---

## 2. Tablero de Estado del Spike

| Dimensión | Estado Actual | Evidencia / Referencia |
|---|---|---|
| **Fase Activa** | **Etapa 0 Finalizada (Transición a Etapa 1)** | Requerimientos R1, R2, R3 y R4 satisfechos al 100%. |
| **Integridad de Producción** | **100% Intacta (Zero Touch a `src/`)** | `git status --porcelain` reporta 0 archivos modificados en `src/`. |
| **Suite de Tipos & Lint** | **0 Diagnósticos / Exit Code 0** | `npm run lint` (`tsc --noEmit`) verificado. |
| **Compilación de Producción** | **Exit Code 0 (4.05s)** | `npm run build` genera bundle sin advertencias. |
| **Suite de Pruebas** | **Dual Engine Operativo** | Vibium (W3C BiDi) + Playwright (5 justificaciones técnicas). |
| **Repositorio Externo Clonado** | **`references/rea` Aislado** | Clon local verificado, 0 contaminación en árbol de dependencias. |
| **Próximo Hito / Entrada** | **Etapa 1: Arquitectura & Wireframes** | Definición de layout, árbol de componentes React y prototipado. |

---

## 3. Catálogo de Documentación del Spike (Etapa 0)

La investigación exhaustiva de la Etapa 0 se encuentra desglosada en cuatro artefactos detallados dentro del directorio `openwiki/spike-etapa-0/`:

```
openwiki/
├── START-HERE.md                                 # [Este documento] Puerta de entrada y estado maestro
├── index.md                                      # Hub canónico con sección referencial complementaria (Sección 4)
└── spike-etapa-0/                                # Contenedor desacoplado del Spike Etapa 0
    ├── mapa-repositorio.md                       # Topología local, módulos activos vs legados, puntos de entrada
    ├── inventario-capacidades.md                 # Runtimes, dependencias, scripts canónicos, suite dual de tests
    ├── inventario-referencias-activos.md         # Auditoría morluto/rea, Lumena Partners, Peppermint, tokens y activos
    └── distinciones-peppermint-papermind.md      # Matriz empírica en 9 dimensiones: Peppermint vs PaperMind
```

### Resumen de Documentos Específicos

1. [**Mapa del Repositorio y Topología de Código (`mapa-repositorio.md`)**](spike-etapa-0/mapa-repositorio.md):
   * Mapeo integral de 21 subdirectorios y 30 archivos raíz.
   * Segregación estricta entre módulos activos (`src/`, `tests/`, `docs/`, `openwiki/`, `Assets/`) y código muerto v1 (`legacy/`, `css/`, `js/`, `src/content/complexity.ts`, `src/content/playbook.ts`).
   * Verificación empírica con comandos `grep` de 0 imports en el grafo de compilación para archivos legados.
   * Puntos de entrada de la aplicación (`index.html` → `src/main.tsx` → `src/App.tsx`) y las 8 capas secuenciales del Iceberg.

2. [**Inventario de Capacidades Operativas y Dual-Testing (`inventario-capacidades.md`)**](spike-etapa-0/inventario-capacidades.md):
   * Matriz de versiones locales: Node v22.19.0, npm 10.9.3, Python 3.13.5, uv 0.9.3.
   * Dependencias de frontend (React 19.1.0, D3 7.9.0, Vite 6.2.3, TypeScript 5.8.2) y suite de pruebas (Vibium 0.1.0, Playwright 1.58.0, Pytest 9.0.3).
   * Matriz de scripts canónicos (`npm run dev`, `npm run build`, `npm run lint`, `npm test`, `npm run test:gate`).
   * Arquitectura de pruebas dual: Vibium (W3C WebDriver BiDi) como estándar primario, y las 5 justificaciones técnicas formales para el fallback en Playwright.
   * Pipeline de sincronización de assets (`scripts/sync-assets.mjs`) y exclusión deliberada de video pesado.

3. [**Inventario de Referencias Externas y Catálogo de Activos (`inventario-referencias-activos.md`)**](spike-etapa-0/inventario-referencias-activos.md):
   * Auditoría de ingeniería inversa de `morluto/rea` (CLI/MCP v6.8.0, web estática vanilla, Catppuccin Mocha, terminales de agentes, comparación de código/notas y navegación reactiva).
   * Análisis exhaustivo de Lumena Partners (`lumena-partners.com`): identidad suiza de asesoría C-Suite, tipografía TWK Lausanne, paleta ecru `#f6f4e9`, y citas de Hackman, McKinsey, Bain y MIT Sloan.
   * Análisis exhaustivo de Option Peppermint / Axiom Research (`axiom.peppermint.id`): laboratorio conceptual de inteligencia por Peppermint Tech LLC, paleta obsidiana `#0c0c0d`, cursor de partículas ámbar, y taxonomía de sistemas complejos.
   * Matriz comparativa de tokens de diseño entre Lumena, Option Peppermint y la base actual de Kumu-Service.
   * Catálogo completo de activos (figuras SVG técnicas, favicons adaptativos, tipografías e interactivos).

4. [**Distinciones Empíricas: Option Peppermint vs. Action PaperMind (`distinciones-peppermint-papermind.md`)**](spike-etapa-0/distinciones-peppermint-papermind.md):
   * Fundamentación del paradigma Action PaperMind a partir del Action Method de Scott Belsky (*Making Ideas Happen*) y cuadernos físicos de Behance.
   * Matriz empírica comprobable de 9 dimensiones: Entidad y Origen, Propósito Primario, Postura Epistemológica, Medio Técnico, Lenguaje Visual, Tipografía, Mecánicas Espaciales, Audiencia Objetivo y Rol en `Thinking-as-a-Service`.
   * Vía de síntesis arquitectónica para el rediseño: Lujo editorial exterior (Lumena) + Telemetría y ciencia de redes interior (Option Peppermint) + Entregables estructurados de consultoría (Action PaperMind).

---

## 4. Decisiones Arquitectónicas Vigentes del Spike

| ID Decisión | Título | Enunciado y Justificación |
|---|---|---|
| **FIND-ENV-020** | **Salvaguarda de Código de Producción (Zero-Touch Invariant)** | Queda terminantemente prohibido modificar `src/`, `package.json` o cualquier componente activo durante la fase exploratoria. Todo ajuste de copy futuro se centralizará en `src/content/site.ts`. |
| **FIND-REA-014** | **Aislamiento de Repositorio de Referencia** | El directorio local `references/rea` se mantiene estrictamente como referencia de solo lectura. No se ejecutarán scripts de instalación interna para evitar contaminación de paquetes o colisiones de dependencias con la raíz. |
| **FIND-REF-020** | **Desacoplamiento Estricto en OpenWiki** | La documentación del Spike reside en una rama conceptual independiente en `openwiki/spike-etapa-0/`. El índice maestro `openwiki/index.md` solo contiene un enlace complementario en su sección 4, asegurando reversibilidad instantánea sin huella en el núcleo. |
| **FIND-REF-019** | **Preservación del Canvas Crema Editorial** | Se rechaza transformar el portal en un sitio genérico de modo oscuro (dark-mode completo). Se mantiene el lienzo `--bg: #f7f6f2` ("Crema Editorial") para preservar la sobriedad ejecutiva, limitando el lenguaje de telemetría oscura a visores específicos de grafos. |

---

## 5. Bloqueos y Validaciones Pendientes

- **Bloqueos Activos:** Ninguno.
- **Validaciones del Entorno:**
  * Node.js v22.19.0 y npm 10.9.3: Operativos.
  * Python 3.13.5 y uv 0.9.3: Operativos con `.venv` activo.
  * Compilación (`npm run build`) y tipado (`npm run lint`): Verificados con exit code 0.
  * Git workspace: Limpio (únicamente `references/` y `.agents/` presentes sin rastreo en git).
- **Autorización de Transición:**
  * La Etapa 0 cuenta con todos los entregables requeridos por `ORIGINAL_REQUEST.md` (R1 a R4) documentados con rigor científico y evidencia comprobable.
  * El entorno está preparado para recibir la especificación de la **Etapa 1 (Concepto, Arquitectura y Wireframes)**.

---

## 6. Protocolo de Desacoplamiento y Rollback

En caso de que los órganos directivos o el comité técnico decidan descartar los hallazgos de este Spike o postergar el rediseño:
1. Eliminar la carpeta `openwiki/spike-etapa-0/` y el archivo `openwiki/START-HERE.md`.
2. Remover la sección `## 4. Spike Exploratorio: Rediseño del Sitio Web` del final de `openwiki/index.md` (restituyendo el archivo exactamente a sus 103 líneas originales).
3. Eliminar la carpeta `references/rea`.
4. El repositorio y el sitio web en producción permanecerán en su estado canónico idéntico al commit base `4e5662d`.

---

## 7. Matriz de Hallazgos Fundacionales del Spike (Taxonomía Estricta)

| ID | Tipo de Hallazgo | Ubicación / Fuente | Descripción Técnica | Nivel de Confianza |
|---|---|---|---|---|
| **FIND-ENV-017** | **OBSERVACIÓN** | `git status --porcelain=v1` | El árbol de trabajo de Git se encuentra limpio; `src/` no ha sufrido alteraciones y el único elemento nuevo no rastreado es `references/`. | Alta (100%) |
| **FIND-ENV-020** | **DECISIÓN** | `AGENTS.md:4.1-4.2`, `ORIGINAL_REQUEST.md:R4` | Se establece el invariante de Zero-Touch para `src/` durante la Etapa 0; el contenido activo se mantendrá estrictamente en `src/content/site.ts`. | Alta (100%) |
| **FIND-REA-014** | **DECISIÓN** | `references/rea` | Preservar `references/rea` como solo lectura para prevenir colisiones de paquetes nativos con el entorno de pruebas local. | Alta (100%) |
| **FIND-REF-019** | **RECOMENDACIÓN** | `AGENTS.md:5.2`, `AGENTS.md:8.1` | Mantener el lienzo diurno "Crema Editorial" (`--bg: #f7f6f2`) en el rediseño para sostener la credibilidad y sobriedad de consultoría high-ticket. | Alta (95%) |
| **FIND-REF-020** | **DECISIÓN** | `openwiki/` | Estructurar la documentación del Spike de forma modular y desacoplada en `openwiki/spike-etapa-0/` para permitir rollback inmediato sin degradar el wiki canónico. | Alta (100%) |
