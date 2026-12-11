---
type: technical-discovery
title: "Inventario de Referencias Externas y Catálogo de Activos (Etapa 0)"
description: "Ingeniería inversa de morluto/rea, análisis de referencias Lumena Partners y Option Peppermint, matriz comparativa de tokens y catálogo exhaustivo de activos."
tags: [spike, references, rea, lumena, peppermint, axiom, design-tokens, assets]
last_updated: 2026-11-02
status: "Etapa 0 Completada"
---

# Inventario de Referencias Externas y Catálogo de Activos (Etapa 0)

> **Clasificación:** Descubrimiento de Referencias / Ingeniería Inversa y Catálogo de Activos  
> **Repositorio:** `Thinking-as-a-Service` (`c:\Dev\Kumu-Service`)  
> **Ámbito:** Etapa 0 — Spike Exploratorio No Destructivo (Requerimiento R2)  
> **Principio Rector:** Análisis empírico con evidencia verificable, trazabilidad de tokens y estricta prohibición de afirmaciones no fundamentadas.

---

## 1. Auditoría de Ingeniería Inversa: `morluto/rea`

El repositorio de referencia `https://github.com/morluto/rea` fue clonado e inspeccionado de manera aislada en el directorio local `c:\Dev\Kumu-Service\references\rea` (commit base verificado en la v6.8.0).

```
references/rea/
├── package.json                  # CLI & MCP Server v6.8.0 (TypeScript 7, Turbo, Vitest, Node >=22/24/26)
├── native/windows/               # Addons C++ nativos Node-API para sandboxing en Windows
├── bridge/                       # Puentes de ingeniería inversa (Python para Hopper/pwntools, Java para Ghidra/JADX)
├── docs/                         # Documentación en VitePress 1.6.4 (npm run docs:build)
└── website/                      # [SUBSISTEMA WEB DE REFERENCIA]
    ├── README.md                 # Arquitectura web vanilla sin frameworks ni npm
    ├── style-guide.md            # Guía formal de diseño editorial y directrices Anti-Slop
    ├── public/assets/
    │   ├── styles.css            # Hoja de estilo única (3,045 líneas, variables nativas, Catppuccin)
    │   ├── main.js               # Comparación de pasos data-step-comparison y copiado accesible
    │   ├── home.js               # Menú adaptativo [data-home-nav] con details nativo
    │   ├── theme.js              # Gestor síncrono de temas zero-FOUC con sincronización storage
    │   └── figures/              # 5 diagramas técnicos SVG con dark-mode embebido
    └── templates/                # Plantillas HTML generadas estáticamente mediante Python
```

### 1.1 Arquitectura del Sitio Web de `rea`
De acuerdo con `references/rea/website/README.md:10-15`:
> *"The site uses HTML, CSS and small scripts for copying code, following code comparisons and playing the dinosaur speed reconstruction. Small Python commands maintain shared HTML, prepare downloads and check the site. There is no frontend framework, bundler or npm dependency. A build generates all editions in `website/_site/`. The resulting files work as ordinary static files; language switching needs no JavaScript."*

Esta arquitectura demuestra que la elegancia técnica y la presentación de alto nivel no requieren pilas complejas de dependencias, coincidiendo plenamente con los principios de gobernanza de `AGENTS.md`.

### 1.2 Sistema de Diseño y Tokens de Color
El archivo `styles.css` (3,045 líneas) implementa una paleta dual gobernada por variables CSS nativas:
- **Modo Claro (Editorial Clásico):**
  * Fondo de página: `--page: #ffffff`
  * Tinta principal: `--ink: #20252b`
  * Texto atenuado: `--muted: #5b6570`
  * Líneas y bordes: `--line: #e0e5e9`
  * Superficie suave: `--soft: #f4f6f8`
  * Acento primario: `--accent: #294f82` (Azul zafiro editorial)
- **Modo Oscuro (Catppuccin Mocha):**
  * Fondo de página: `--page: #1e1e2e` (Catppuccin Mocha Base)
  * Tinta principal: `--ink: #cdd6f4` (Catppuccin Mocha Text)
  * Texto atenuado: `--muted: #a6adc8` (Catppuccin Mocha Subtext0)
  * Líneas y bordes: `--line: #45475a` (Catppuccin Mocha Surface1)
  * Superficie suave: `--soft: #181825` (Catppuccin Mocha Mantle)
  * Acento primario: `--accent: #89b4fa` (Catppuccin Mocha Blue)

### 1.3 Reglas de Artesanía Anti-Slop de `rea`
En `references/rea/website/style-guide.md:275-276` se formula una directriz que coincide directamente con la Sección 9 de `AGENTS.md`:
> *"Decorative gradients, large shadows and scroll effects do not help explain the examples. They make the pages feel like templates and get in the way of reading code and terminal output."*

Cada elemento visual en `rea` funciona como portador de evidencia, descartando ornamentos artificiales.

### 1.4 Componentes de Interacción Reutilizables Identificados
1. **Terminal de Agente (`.agent-terminal`):**
   * Emulador visual de terminal de comandos con marco estilo macOS (`.terminal-header`, `.terminal-dots i`).
   * Símbolo de prompt especializado (`.prompt-symbol`) y cursor parpadeante accesible.
   * Botón de copiado (`data-copy="id"`) con soporte ARIA para lectores de pantalla (`role="status"`, `aria-live="polite"`).
2. **Comparador por Pasos Sincronizado (`data-step-comparison`):**
   * Grupo de pestañas accesibles (`role="group"`, `aria-pressed="true|false"`).
   * Vincula interactivamente el resaltado de código ensamblador (`.code-step.is-active`) con las notas de análisis del especialista (`[data-step-note]`).
3. **Tabla de Contenidos Adaptativa (`[data-home-nav]`):**
   * Basada en el elemento HTML nativo `<details class="home-page-nav">` sin dependencias externas.
   * Alterna dinámicamente: barra lateral persistente fija en pantallas amplias (`position: fixed`), o menú sticky plegable en dispositivos móviles.
4. **Cargador de Tema Síncrono Zero-FOUC (`theme.js`):**
   * Se ejecuta de forma bloqueante en `<head>` para evitar parpadeos visuales al renderizar la página.
   * Lee `localStorage["rea-theme"]` o la consulta de medios del sistema `matchMedia("(prefers-color-scheme: dark)")`.
   * Sincroniza pestañas en tiempo real escuchando el evento `window.addEventListener("storage", ...)`.

---

## 2. Referencia A: Lumena Partners (`https://lumena-partners.com/`)

Lumena Partners representa el estándar de excelencia para la arquitectura web de **asesoría estratégica C-Suite de alto ticket**.

```
Lumena Partners (Zurich, Suiza)
├── Identidad: Boutique global de asesoría organizacional para CEOs, comités y juntas directivas
├── Fundador: Dr. Florian Pollner (PhD SDA Bocconi, ex-Socio de McKinsey, Head de McKinsey Academy EMEA)
├── Desarrollo: Cocota® Studio (cocotastudio.com)
├── Tipografía: TWK Lausanne (Nouvelle Noire) + Roboto Mono
├── Paleta: Ecru (#f6f4e9), Tinta (#0e0e0e), Verde Abeto (#073B3A), Oro (#FFF4B0), Pizarra (#7D8CA3)
└── Evidencia: Citas empíricas (Hackman 2002, McKinsey 2024, Bain 2010, MIT Sloan 2020)
```

### 2.1 Posicionamiento y Tono de Comunicación
- **Titular Principal:** *"Global Organization and Leadership Advisory: Lumena Partners helps CEOs, executive leaders and boards unlock performance: creating strategic clarity, shaping modern, human-centric organizations, and guiding leaders in transition."*
- **Tesis Central:** *"Exceptional performance and humanity are not opposing forces—they are the dual outcomes of strategic clarity, intentional design, and courageous leadership."* — Florian Pollner.
- **Sobriedad Absoluta:** Ausencia total de tácticas agresivas de venta directa (cero popups, cero cuentas regresivas, cero falsas alertas de escasez). La conversión se produce a través de la credibilidad, la descarga de la biografía ejecutiva formal (`Lumena_Florian-Pollner_bio-1.pdf`) y un selector modal refinado.

### 2.2 Citas Académicas y Evidencia Empírica ("Fact-Based Insights")
Lumena fundamenta su práctica en literatura y benchmarks empíricos consolidados:
1. **Hackman, 2002:** *“6 fundamental conditions account for up to 80% of team effectiveness: Stable membership, Compelling Direction, Right People, Sound Structure, Supportive Context, Team Coaching.”*
2. **McKinsey Future Operating Model Survey, 2024:** *“90% organizations still operate on 'Traditional' structures. True 'Enterprise Agile' or 'Decentralized' models make up less than 10% of the market. The revolution hasn't happened yet.”*
3. **Blenko, Mankins & Rogers, Bain & Company, 2010:** *“7 people is the peak of decision-making groups. Each person added beyond this reduces effectiveness by 10%, reaching near-zero at 17+.”*
4. **MIT Sloan, 2020:** *“40% higher engagement can be achieved by articulating a clear purpose... Shared purpose isn't soft—it's structural.”*

### 2.3 Estructura Tripartita de Oferta de Servicios
Las 5 áreas de práctica de Lumena siguen una disciplina de redacción idéntica en tres tiempos:
- **Dilema / Contexto:** La tensión estructural u organizativa que enfrenta el CEO.
- **Enfoque / Intervención:** El método de consultoría aplicado.
- **Resultado / Valor Capturado:** El impacto medible en gobernanza y rendimiento.

---

## 3. Referencia B: Option Peppermint / Axiom Research (`https://axiom.peppermint.id/`)

Option Peppermint (cuyo proyecto de referencia es **Axiom Research**, accesible en `axiom.peppermint.id` y `axiomresearch.io`) constituye el referente visual para la **representación matemática y telemetría de sistemas complejos**.

```
Axiom Research (Peppermint Tech LLC, Dover, DE)
├── Reconocimientos: Awwwards Honorable Mention (2026), CSSDA Special Kudos (2026)
├── Fundadores: Ilya Utkin & Serge Abrosimov (peppermint.id / peppermint.global)
├── Stack Técnico: Next.js, Turbopack, Tailwind CSS, HTML5 Canvas WebGL, telemetría reactiva
├── Tipografía: Funnel Display (164px, Google Fonts) + Space Mono (12px uppercase)
├── Paleta: Obsidiana (#0c0c0d), Blanco (#ffffff), Caja Invertida (#f2f2f2), Partícula Ámbar (rgb(218, 132, 10))
└── Taxonomía de Complejidad: Coherencia de Campos, Formación de Atractores y Puntos de Bifurcación
```

### 3.1 Manifiesto y Ruptura Epistemológica
- **Titular y Enfoque:** *"Axiom Research: Institute for the study of intelligence as a physical phenomenon."*
- **Declaración Fundamental (#statement):**
  > *"We stopped designing interfaces that explain. We started creating environments that can be observed."*
- **Postura No-Utilitaria (#about):**
  > *"We do not build systems. We observe them. Axiom Research is a conceptual laboratory dedicated to the study of intelligence as a system of forces, trajectories and states. Free from commercial pressure, we focus on what precedes application: the structure of thinking itself."*

### 3.2 Taxonomía de la Complejidad y Dinámica de Atractores
Axiom modela la complejidad no como un diagrama estático, sino como un archivo dinámico de scroll continuo (3,200px) que clasifica los fenómenos sistémicos:
1. **Coherencia de Campo en Deriva Cognitiva:** En sistemas distribuidos, la coherencia emerge como una estabilización temporal de trayectorias sin control centralizado.
2. **Formación de Atractores en Razonamiento Abstracto:** Los patrones de pensamiento orbitan estados persistentes; lo que aparenta ser razonamiento suele ser recurrencia dentro de la inestabilidad.
3. **Puntos de Bifurcación en Sistemas de Decisión:** Variaciones mínimas en umbrales críticos desencadenan divergencias irreversibles en el comportamiento sistémico.
4. **Condiciones Ambientales de Emergencia:** Densidad de Campo, Latencia de Señal y Umbral Crítico.

### 3.3 Mecánicas Visuales de Telemetría
- **Cursor de Partículas Dinámico:** En resoluciones de escritorio (`min-width: 1200px`), el cursor nativo se oculta (`*{cursor: none!important}`) y se reemplaza por una partícula ámbar flotante: `<div class="size-2.5 rounded-full" style="background: rgb(218, 132, 10)">`.
- **Cabecera de Telemetría en Tiempo Real:** Reloj dinámico de zona horaria (`CEST --:-- AM`) junto a indicadores de estado en tipografía monoespaciada: `AX-FIELD / STATE:`, `OBSERVATION MODE:`, `SYSTEM DRIFT:`.
- **Fondo de Física WebGL:** Canvas continuo de fondo que renderiza simulaciones de partículas atraídas por campos matemáticos.

---

## 4. Matriz Comparativa de Tokens de Diseño

La siguiente matriz contrasta los sistemas de tokens de las dos referencias con la base canónica actual de `Thinking-as-a-Service`:

| Dimensión de Diseño | Lumena Partners | Option Peppermint (Axiom) | Kumu-Service Baseline (`src/styles/tokens.css`) |
|---|---|---|---|
| **Lienzo / Fondo Principal** | `#f6f4e9` (Ecru cálido editorial) | `#0c0c0d` (Negro obsidiana profundo) | `--bg: #f7f6f2` (Crema Editorial diurno) |
| **Color de Tinta / Texto** | `#0e0e0e`, `#111111`, `#1d1d1d` | `#ffffff` (Blanco puro) | `--ink: #121614` (Charcoal profundo) |
| **Superficie de Tarjetas** | Blanco o translúcido con borde sutil | `#f2f2f2` (Caja blanca invertida) | `--surface: #ffffff`, `--surface-muted: #eeecea` |
| **Acento Primario** | `#073B3A` / `#035654` (Verde petróleo) | `rgb(218, 132, 10)` (Partícula ámbar) | `--accent: #1f3d32` (Verde bosque profundo) |
| **Acento Secundario** | `#FFF4B0` (Oro suave mantequilla) | `#f5e100` (Amarillo eléctrico) | `--accent-gold: #c59b27` / `--accent-soft: #2e5d4c` |
| **Líneas y Bordes** | `rgba(0, 0, 0, 0.15)` | `rgba(255, 255, 255, 0.16)` | `--border: #dedbd2`, `--border-subtle: #eae7de` |
| **Tipografía Display** | `TWK Lausanne` (Nouvelle Noire) | `Funnel Display` (164px, Google Fonts) | `'Fraunces', Georgia, serif` |
| **Tipografía de Texto** | `TWK Lausanne` (Variable) | `Space Mono` / Sans de sistema | `'Sora', 'Plus Jakarta Sans', sans-serif` |
| **Tipografía Telemetría** | `Roboto Mono` (`robo.woff2`) | `Space Mono` (Google Fonts) | `'IBM Plex Mono', monospace` |
| **Mecánica de Espaciado** | Fluid clamps (`--padgrid: 4rem`) | Viewport scaling (`--sw-s`, `--sw-base`) | 12 columnas BEM con contenedor centrado |
| **Cinemática de Movimiento** | CSS scroll-timeline suave | WebGL Canvas + cursor ámbar | Framer Motion (`Reveal.tsx`) + D3 canvas suave |

---

## 5. Catálogo Completo de Activos de Referencia

### 5.1 Figuras Técnicas SVG (`references/rea/website/public/assets/figures/`)
1. `analyst-thinking.svg` (1,130 bytes): Ilustración vectorial en línea continua que representa el ciclo cognitivo de razonamiento analítico.
2. `ctf-mask-equation.svg` (7,935 bytes): Representación vectorial de una ecuación matemática de filtrado con estilos CSS embebidos para modo oscuro.
3. `dx-ball-sound-pan-investigation.svg` (3,683 bytes): Diagrama de flujo que conecta instrucciones en lenguaje ensamblador con cálculos estereófonicos.
4. `rea-investigation-flow.svg` (3,552 bytes): Flujograma metodológico de un proceso de ingeniería inversa.
5. `th04-bullet-ring.svg` (8,525 bytes): Diagrama de trigonometría radial para cálculos de trayectorias en sistemas complejos.

### 5.2 Activos de Marca y Vectoriales
- `website/public/assets/favicon.svg` (359 bytes): Favicon vectorial reactivo con consultas de medios para modo claro y oscuro.
- `website/public/assets/social-card.svg` (2,033 bytes): Plantilla OpenGraph para redes y previsualizaciones.
- `docs/assets/rea-showcases.svg` (8,870 bytes) y `rea-showcases-dark.svg` (8,870 bytes): Tableros interactivos vectoriales en SVG.

### 5.3 Activos Descargables y Tipografías Externas
- **Lumena Partners:** Folleto biográfico en PDF del socio fundador (`Lumena_Florian-Pollner_bio-1.pdf`), fuentes WOFF2 para `TWK Lausanne` y `Roboto Mono`.
- **Option Peppermint (Axiom):** Archivo de datos de simulación WebGL, fuentes web `Funnel Display` y `Space Mono`.

---

## 6. Evaluación de Cumplimiento Anti-Slop (AGENTS.md:Section 9)

La inspección cruzada de Lumena Partners, Option Peppermint y `morluto/rea` frente a las 11 restricciones obligatorias de `AGENTS.md` arroja los siguientes resultados:

1. **Cero Estética SaaS por Defecto:** Ninguno de los tres sitios utiliza plantillas genéricas tipo Stripe o Tailwind UI.
2. **Cero Gradientes Neón o Púrpuras:** Prohibidos en `morluto/rea` (`style-guide.md:275`), ausentes en Lumena (`#f6f4e9` ecru) y ausentes en Axiom (`#0c0c0d` obsidiana).
3. **Cero Relleno de Iconos (Sin Lucide ni Emojis):** Lumena y `rea` utilizan texto claro o diagramas técnicos en lugar de tarjetas genéricas de 3 características con iconos vacíos.
4. **Cero Testimonios o Métricas Inventadas:** Lumena cita investigaciones formales (Hackman, Bain, McKinsey, MIT) con año y autor; Axiom presenta formulaciones teóricas verificables sin atribuirse clientes ficticios.
5. **Tipografía con Propósito:** Uso de fuentes de autor (`TWK Lausanne`, `Fraunces`, `Funnel Display`) que comunican identidad propia y elegancia editorial.

---

## 7. Matriz de Hallazgos de Referencias y Activos (Taxonomía Estricta)

| ID | Tipo de Hallazgo | Ubicación / Fuente | Descripción Técnica | Nivel de Confianza |
|---|---|---|---|---|
| **FIND-REA-001** | **HECHO** | `package.json:2-4, 46-48` | El repositorio principal `morluto/rea` es una herramienta CLI y servidor MCP v6.8.0 construida sobre TypeScript 7, Node.js >=22/24/26 y npm 11.16. | Alta (100%) |
| **FIND-REA-002** | **HECHO** | `website/README.md:10-15` | El subsistema de sitio web (`website/`) es 100% estático, modularizado en HTML5 semántico, CSS3 nativo y ES Modules, sin frameworks React/Vue ni dependencias npm. | Alta (100%) |
| **FIND-REA-003** | **HECHO** | `website/public/assets/styles.css:1-16, 2798-2806` | El sistema de diseño se basa estrictamente en variables CSS nativas con paleta clara editorial y paleta oscura Catppuccin Mocha (`--page: #1e1e2e`, `--ink: #cdd6f4`, `--line: #45475a`, `--accent: #89b4fa`). | Alta (100%) |
| **FIND-REA-004** | **HECHO** | `website/style-guide.md:275-276` | La guía de estilo prohíbe formalmente gradientes decorativos, sombras prominentes y efectos de scroll innecesarios, priorizando la legibilidad editorial y la evidencia. | Alta (100%) |
| **FIND-REA-005** | **OBSERVACIÓN** | `website/public/assets/main.js:48-79` | El componente `data-step-comparison` permite alternar estados sincrónicos entre bloques de código y notas cognitivas de análisis mediante atributos ARIA (`aria-pressed`). | Alta (100%) |
| **FIND-REA-006** | **OBSERVACIÓN** | `website/public/assets/theme.js:1-75` | El cargador de tema se ejecuta de forma síncrona y bloqueante en `<head>`, previniendo el Flash of Unstyled Content (FOUC) y sincronizando cambios entre pestañas vía el evento `storage`. | Alta (100%) |
| **FIND-REA-007** | **OBSERVACIÓN** | `website/public/assets/home.js:60-138` | El menú de navegación en página (`[data-home-nav]`) utiliza la etiqueta nativa `<details>`, alternando dinámicamente entre barra lateral fija (`position: fixed`) y menú sticky plegable según el espacio del viewport. | Alta (100%) |
| **FIND-REA-008** | **OBSERVACIÓN** | `website/public/assets/figures/` | Las 5 figuras técnicas son SVGs puros con estilos embebidos compatibles con modo oscuro (`@media (prefers-color-scheme: dark)`), sin depender de fuentes de iconos externas. | Alta (100%) |
| **FIND-REA-009** | **INFERENCIA** | `website/style-guide.md` vs `AGENTS.md:9` | La filosofía de diseño de `morluto/rea` es un análogo técnico directo de la política Anti-Slop de `Thinking-as-a-Service`, demostrando que la credibilidad de alto nivel se fundamenta en la sobriedad y la evidencia matemática. | Alta (95%) |
| **FIND-REA-010** | **INFERENCIA** | `website/public/assets/styles.css:220-245` | La terminal de agente (`.agent-terminal`) proporciona un patrón ergonómico ideal para presentar interacciones estructuradas con agentes de IA y modelos de razonamiento. | Alta (95%) |
| **FIND-REA-011** | **HIPÓTESIS** | `references/rea/website/` | La adopción del patrón de comparación por pasos (`data-step-comparison`) en la capa de Diagnóstico o Fórmula de `Thinking-as-a-Service` incrementará la retención y comprensión del C-Suite respecto a la reducción de complejidad. | Media (80%) |
| **FIND-REA-012** | **RECOMENDACIÓN** | `src/components/ui/` | Implementar en el rediseño de `Thinking-as-a-Service` un componente React `AgentTerminal` inspirado en `.agent-terminal` de `rea`, adaptado a la paleta "Crema Editorial" para ilustrar diagnósticos ejecutivos de IA. | Alta (90%) |
| **FIND-REA-013** | **RECOMENDACIÓN** | `src/styles/tokens.css` | Evaluar la incorporación de los tokens de Catppuccin Mocha observados en `rea` como la especificación oficial para el modo nocturno del portal, garantizando contraste accesible (WCAG AAA). | Alta (90%) |
| **FIND-REA-014** | **DECISIÓN** | Etapa 0 Spike | Preservar el directorio `references/rea` como repositorio de referencia de solo lectura, excluido de cualquier empaquetado o proceso de build de producción. | Alta (100%) |
| **FIND-REF-001** | **HECHO** | `https://lumena-partners.com/` | Lumena Partners es una firma boutique suiza de asesoría para CEOs y juntas directivas con sede en Herrliberg (Zurich), fundada por el Dr. Florian Pollner. | Alta (100%) |
| **FIND-REF-002** | **HECHO** | `https://lumena-partners.com/` | El sitio web de Lumena fue diseñado y desarrollado por Cocota® Studio (`cocotastudio.com`). | Alta (100%) |
| **FIND-REF-003** | **HECHO** | `https://lumena-partners.com/assets/main.css` | El sistema tipográfico de Lumena emplea TWK Lausanne (`TWK-b.woff2`) y Roboto Mono (`robo.woff2`). | Alta (100%) |
| **FIND-REF-004** | **HECHO** | `https://lumena-partners.com/assets/main.css` | La paleta de Lumena se estructura en ecru cálido (`#f6f4e9`), tinta charcoal (`#0e0e0e`), verde abeto (`#073B3A`) y oro suave (`#FFF4B0`). | Alta (100%) |
| **FIND-REF-005** | **HECHO** | `https://lumena-partners.com/` (Lines 28-65) | Lumena fundamenta sus tesis en citas académicas formales: Hackman (2002), McKinsey (2024), Bain (2010) y MIT Sloan (2020). | Alta (100%) |
| **FIND-REF-006** | **HECHO** | `https://lumena-partners.com/` (Lines 66-148) | La oferta de servicios de Lumena utiliza una estructura tripartita canónica: Dilema/Contexto → Enfoque → Resultado. | Alta (100%) |
| **FIND-REF-007** | **OBSERVACIÓN** | `https://lumena-partners.com/` (Lines 310-334) | Lumena mantiene una sobriedad ejecutiva total, prescindiendo de tácticas agresivas direct-response y facilitando contacto mediante modales limpios y descarga de biografía en PDF. | Alta (100%) |
| **FIND-REF-008** | **HECHO** | `https://peppermint.id/`, `https://axiom.peppermint.id/` | Axiom Research (`axiom.peppermint.id`) fue creado por Peppermint Tech LLC (Dover, DE; 2023), obteniendo Awwwards HM (2026) y CSSDA Special Kudos (2026). | Alta (100%) |
| **FIND-REF-009** | **HECHO** | `https://axiom.peppermint.id/` (Head scripts) | La arquitectura técnica de Axiom Research opera sobre Next.js, Turbopack, Tailwind CSS, escalado dinámico por viewport y simulación física en Canvas WebGL. | Alta (100%) |
| **FIND-REF-010** | **HECHO** | `https://axiom.peppermint.id/` (CSS chunks) | La tipografía de Axiom combina `Funnel Display` (164px, tracking -6.56px) con `Space Mono` (12px uppercase). | Alta (100%) |
| **FIND-REF-011** | **HECHO** | `https://axiom.peppermint.id/` (CSS chunks) | La paleta de Axiom utiliza negro obsidiana (`#0c0c0d`), blanco puro (`#ffffff`), cajas claras invertidas (`#f2f2f2`) y cursor de partículas ámbar (`rgb(218, 132, 10)`). | Alta (100%) |
| **FIND-REF-012** | **HECHO** | `https://axiom.peppermint.id/` | Axiom suprime el cursor estándar en escritorio, renderizando una partícula ámbar flotante, reloj dinámico CEST y etiquetas de telemetría en tiempo real (`AX-FIELD`, `SYSTEM DRIFT`). | Alta (100%) |
| **FIND-REF-017** | **INFERENCIA** | `AGENTS.md:Section 9` vs Referencias | Tanto Lumena Partners como Axiom Research cumplen rigurosamente los mandatos Anti-Slop: cero bento slop genérico, cero gradientes neón, y cero credenciales artificiales. | Alta (95%) |
| **FIND-REF-019** | **RECOMENDACIÓN** | `AGENTS.md:5.2`, `AGENTS.md:8.1` | Preservar el canvas "Crema Editorial" diurno (`--bg: #f7f6f2`) en `Thinking-as-a-Service`, reservando vistas oscuras de telemetría exclusivamente para visores de grafos o simulaciones. | Alta (95%) |

---

## 8. Métodos de Verificación Independiente

1. **Verificar clon e integridad de `morluto/rea`**:
   ```powershell
   Get-ChildItem -Path "c:\Dev\Kumu-Service\references\rea"
   ```
   *Condición esperada*: 18 subdirectorios, incluyendo `website/` y `package.json`.

2. **Verificar citas académicas en Lumena Partners**:
   ```powershell
   .venv\Scripts\python.exe -c "import urllib.request; h = urllib.request.urlopen('https://lumena-partners.com/').read().decode('utf-8', errors='ignore'); print('Citas detectadas:', [w for w in ['Hackman', 'McKinsey', 'Bain', 'MIT Sloan'] if w in h])"
   ```
   *Salida esperada*: Todas las 4 instituciones detectadas en el HTML activo.

3. **Verificar titular y telemetría de Option Peppermint / Axiom Research**:
   ```powershell
   .venv\Scripts\python.exe -c "import urllib.request, re; h = urllib.request.urlopen('https://axiom.peppermint.id/').read().decode('utf-8', errors='ignore'); print('Title:', re.findall(r'<title>(.*?)</title>', h)); print('Telemetry tags:', 'AX-FIELD' in h or 'STATE:' in h)"
   ```
   *Salida esperada*: Título Axiom Research y presencia de etiquetas de telemetría.
