# Matriz MECE de 7 Dimensiones — Taxonomía Formal, Criterios Operativos y Mapeo Canónico del Ecosistema Tipográfico de IA (N=92)

**Subtítulo**: Formalización Ontológica Mutuamente Excluyente y Colectivamente Exhaustiva (MECE), Árboles de Decisión Deterministas, Protocolos de Desempate y Mapeo Integral de 92 Casos  
**Autoría**: Equipo Multiagente de Investigación Canónica & Integración Estratégica  
**Fecha de Publicación**: 17 de Octubre de 2026  
**Ubicación Canónica**: `openwiki/ai-typography-convergence/matriz-mece.md`  
**Clasificación**: OpenWiki — Formal MECE Taxonomic Matrix (Artefacto E)  
**Estado**: Canónico Aprobado (SSOT)  

---

## 1. Fundamentos Matemáticos y Ontológicos de la Partición MECE

Para erradicar la subjetividad, la ambigüedad taxonómica y el solapamiento de categorías en la auditoría de interfaces de software, esta taxonomía se formula bajo el principio formal **MECE (Mutuamente Excluyente y Colectivamente Exhaustivo)**.

Sea $\Omega$ el universo de estudio que contiene todas las entidades, hojas de estilo CSS y declaraciones tipográficas del ecosistema digital de IA. Definimos una familia de 7 dimensiones ortogonales:
$$\mathcal{D} = \{D_1, D_2, D_3, D_4, D_5, D_6, D_7\}$$

Para cada dimensión $D_m$, el conjunto de categorías $\mathcal{S}_m = \{C_{m,1}, C_{m,2}, \dots, C_{m,k_m}\}$ constituye una **partición MECE válida** sobre el dominio dimensional $\Omega_m$ si y solo si cumple dos axiomas matemáticos:

1. **Axioma de Exclusión Mutua (Mutual Exclusivity)**:
   $$\forall i, j \in \{1, \dots, k_m\}, \quad i \neq j \implies C_{m,i} \cap C_{m,j} = \emptyset$$
   Bajo las reglas de asignación operativa, ningún elemento puede ser clasificado simultáneamente en dos categorías primarias dentro de la misma dimensión.
2. **Axioma de Exhaustividad Colectiva (Collective Exhaustiveness)**:
   $$\bigcup_{i=1}^{k_m} C_{m,i} = \Omega_m$$
   Toda entidad, token o rol observable en la muestra empírica posee una asignación definida, sin categorías residuales no controladas ("otros" ambiguos).

---

## 2. Especificación Operativa de las 7 Dimensiones Taxonómicas

```
========================================================================================
                         ARQUITECTURA TAXONÓMICA MECE EN 7 DIMENSIONES
========================================================================================
  [D1: Procedencia del Sitio]        --> U_A (LLMs) | U_B (Builders) | U_C (SaaS) | U_D (Sistemas)
  [D2: Rol en Interfaz]              --> R1 Display | R2 Títulos | R3 Cuerpo | R4 Mono | R5 Controles
  [D3: Clasificación Técnica]        --> T1 Neo-grotesca | T2 Geométrica | T3 Humanista | T4 Serif Trans. |
                                         T5 Didona | T6 Slab | T7 Monoespaciada | T8 Display/Híbrida
  [D4: Arquetipo Visual]             --> A1 Dark Luxury | A2 Minimal Suizo | A3 Hacker | A4 Editorial |
                                         A5 Modern SaaS | A6 IDE Denso | A7 Playful
  [D5: Industria y Modelo]           --> M1 Foundation Lab | M2 AI Builder | M3 Infra / MLOps |
                                         M4 Media Creativo | M5 Vertical SaaS | M6 Dev Tools & DS
  [D6: Audiencia y Posicionamiento]  --> AUD1 Desarrolladores | AUD2 C-Suite | AUD3 Creadores |
                                         AUD4 Consumo Masivo | AUD5 Open Source & Research
  [D7: Infraestructura Técnica]      --> S1 Tailwind/shadcn | S2 Next.js/Geist | S3 Enterprise Token |
                                         S4 Sistema Nativo | S5 Alternativos / Headless CMS
========================================================================================
```

---

### 2.1 Dimensión 1: Procedencia del Sitio (Site Origin / Ecosystem Universe)

- **Definición Operativa**: El rol económico e ingenieril del sitio dentro de la cadena de suministro del software de inteligencia artificial, evaluado en función del entregable accesible en la URL canónica.
- **Clases MECE ($\mathcal{S}_1$)**:
  - **`U_A` (Interfaces Oficiales de Modelos Fundacionales)**: Superficies conversacionales directas proporcionadas por creadores de modelos frontera para interactuar con sus propios LLMs. *Criterio*: URL aloja un chat interactivo directo operado por el laboratorio de IA. *Anclas*: `UA-001` (ChatGPT), `UA-002` (Claude), `UA-003` (Gemini), `UA-006` (Mistral).
  - **`U_B` (AI UI Builders & Code Generators)**: Plataformas y entornos de desarrollo cuya propuesta de valor es la generación automática de código, componentes o aplicaciones web completas a partir de prompts o lienzos visuales. *Criterio*: El entregable final es código fuente interactivo o scaffolding editable. *Anclas*: `UB-001` (v0), `UB-002` (Lovable), `UB-003` (Bolt), `UB-004` (Cursor), `UB-007` (Devin).
  - **`U_C` (Empresas de IA en Producción)**: Sitios web corporativos y de producto de organizaciones consolidadas que comercializan servicios de software, infraestructura o flujos de trabajo potenciados por IA. *Criterio*: Comercialización de servicios B2B/B2C con pricing o producto funcional delimitado. *Anclas*: `UC-001` (Linear), `UC-007` (Scale AI), `UC-008` (Harvey AI), `UC-013` (Pinecone).
  - **`U_D` (Design Systems, Frameworks y Bibliotecas de Componentes)**: Sistemas de diseño públicos, registros de componentes UI y frameworks de CSS que distribuyen tokens y establecen estándares por defecto para la comunidad. *Criterio*: Distribución de paquetes npm o especificaciones de estilos para terceros desarrolladores. *Anclas*: `UD-001` (Tailwind), `UD-002` (shadcn/ui), `UD-004` (Geist System), `UD-012` (IBM Carbon).
- **Árbol de Decisión Algorítmico (ASCII)**:
```
¿El artefacto primario es un paquete/framework de UI para desarrolladores externos?
├── SÍ ──> U_D (Design Systems & Frameworks)
└── NO
    ├── ¿La superficie ejecuta un bucle directo de chat con un modelo fundacional propio?
    │   ├── SÍ ──> U_A (Interfaces Oficiales LLM)
    │   └── NO
    │       ├── ¿La herramienta genera aplicaciones web completas o código editable vía prompts?
    │       │   ├── SÍ ──> U_B (AI UI Builders & Code Generators)
    │       │   └── NO  ──> U_C (Empresas de IA en Producción)
```

---

### 2.2 Dimensión 2: Rol Tipográfico en la Interfaz (Typographic Interface Role)

- **Definición Operativa**: La función estructural y ergonómica desempeñada por la tipografía en la jerarquía visual del DOM, comprobada mediante tamaño de fuente computado, interlineado y etiquetas HTML.
- **Clases MECE ($\mathcal{S}_2$)**:
  - **`R1` (Display / Hero)**: Título principal de portada y encabezados de máximo impacto. Tamaño computado $\ge 36\text{px}$ (típicamente $40\text{px}-80\text{px}$), `line-height` ceñido ($1.05-1.20$), contenedor `.hero`, `header h1`.
  - **`R2` (Headings H1–H3 / Secciones Estructurales)**: Encabezados de sección, títulos de tarjetas y modales. Tamaño entre $18\text{px}$ y $35\text{px}$, etiquetas `h2`, `h3`, `h4`, `font-weight: 600-700`.
  - **`R3` (Body / Párrafos de Lectura Continua)**: Texto corrido, respuestas de chat y documentación. Tamaño entre $14\text{px}$ y $16\text{px}$, `line-height` ergonómico ($1.50-1.65$), etiquetas `p`, `article`, `.prose`.
  - **`R4` (Monospace / Código y Telemetría)**: Bloques de código fuente, consolas, latencia, métricas financieras y chips numéricos. Ancho de glifo constante ($1\text{ch}$), etiquetas `pre`, `code`, `.font-mono`.
  - **`R5` (Microcopy / Navegación y Controles)**: Botones, barras de navegación, badges, pestañas y campos de formulario. Tamaño $\le 13\text{px}$ o elementos interactivos (`button`, `input`, `nav a`), tracking positivo.

---

### 2.3 Dimensión 3: Clasificación Técnica de la Familia Tipográfica (Vox-ATypI Digital)

- **Definición Operativa**: Morfología y arquitectura de los glifos conforme a la anatomía tipográfica de pantalla.
- **Clases MECE ($\mathcal{S}_3$)**:
  - **`T1` (Neo-grotesque)**: Eje vertical estricto ($90^\circ$), contraste nulo, aperturas cerradas, terminaciones planas horizontales. Ejemplos: *Inter*, *Söhne*, *Geist Sans*, *SF Pro*, *Diatype*.
  - **`T2` (Geometric Sans)**: Basada en figuras geométricas puras (círculo, triángulo), 'a' de un piso, vértices pronunciados. Ejemplos: *Google Sans*, *Aeonik*, *The Future*, *Manrope*, *Poppins*.
  - **`T3` (Humanist Sans)**: Proporciones clásicas renacentistas, modulación de trazo orgánica, contrapunzones abiertos, 'g' y 'a' caligráficas. Ejemplos: *Source Sans 3*, *Segoe UI Variable*, *Optimistic*, *IBM Plex Sans*.
  - **`T4` (Transitional Serif)**: Remates con cartela triangular redondeada, contraste medio-alto, eje casi vertical. Ejemplos: *Tiempos Text*, *GT Alpina*, *Feature*, *Anthropic Serif*, *Fraunces* (TaaS).
  - **`T5` (Didone / Modern Serif)**: Contraste extremo entre trazos gruesos y filetes filiformes sin cartela, eje estrictamente vertical. Ejemplos: *TWK Ghost*, *PP Editorial Old*.
  - **`T6` (Slab Serif / Mecana)**: Serifas gruesas y cuadrangulares con grosor similar a las astas principales. (0% en la muestra de producción de IA contemporánea).
  - **`T7` (Monospaced / Ancho Fijo)**: Todos los caracteres comparten exactamente el mismo ancho de avance horizontal ($1\text{ch}$). Ejemplos: *Berkeley Mono*, *JetBrains Mono*, *IBM Plex Mono*, *Fira Code*.
  - **`T8` (Display / Híbrida Experimental)**: Cortes de computación Voronoi, trampas de tinta sobredimensionadas o ligaduras ornamentales para $\ge 32\text{px}$. Ejemplos: *CohereText*, *Waldenburg Light 300*, *RB Freigeist Neue*.

---

### 2.4 Dimensión 4: Arquetipo de Diseño Visual (Visual Design Archetype)

- **Definición Operativa**: El lenguaje visual global expresado en tokens de color de fondo, luminancia, tratamiento de bordes y densidad de layout.
- **Clases MECE ($\mathcal{S}_4$)**:
  - **`A1` (Dark Luxury / Linear-Style)**: Fondo obsidiana/carbón (`#080808` a `#121212`, luminancia $<0.05$), bordes finos semitransparentes (`1px rgba(255,255,255,0.08)`), micro-resplandores radiales, Neo-grotesca afilada con monoespaciada de autor.
  - **`A2` (Swiss Minimalist)**: Fondo blanco puro o gris claro neutro (`#ffffff`, `#f8f9fa`, luminancia $>0.90$), ausencia de sombras decorativas, asimetría de cuadrícula, Neo-grotesca estricta.
  - **`A3` (Neo-brutalist / Hacker)**: Alto contraste monocromático, bordes sólidos gruesos (o radio $0\text{px}$), estética de terminal de comandos, presencia dominante de tipografía monoespaciada en titulares.
  - **`A4` (Editorial Authority)**: Paleta cálida institucional ("Crema Editorial" `#f7f6f2` o terciopelo oscuro), líneas clásicas de encuadre, ritmo pausado de lectura, fuentes Serif de transición o Didonas en titulares.
  - **`A5` (Clean Modern SaaS)**: Fondo claro pizarra (`#fcfcfd`), esquinas redondeadas (`rounded-lg`), sombras suaves multinivel, botones con colores primarios saturados (azul, violeta).
  - **`A6` (High-Density IDE)**: Paneles divididos redimensionables, pestañas de navegación, barras de estado, micro-espaciado ($4-8\text{px}$), ocupación $>85\%$ del viewport por lienzos de código o previsualización.
  - **`A7` (Playful Consumer)**: Colores pastel vivos o saturados, tarjetas tipo burbuja, radios en píldora completa (`rounded-full`), tipografías geométricas amigables con remates redondeados.

---

### 2.5 Dimensión 5: Industria y Modelo de Negocio (Industry & Business Model)

- **Definición Operativa**: Modelo económico, valor entregable y esquema de monetización del producto.
- **Clases MECE ($\mathcal{S}_5$)**:
  - **`M1` (Foundation Model Lab)**: Investigación y entrenamiento de modelos frontera. Venta de tokens de inferencia vía API y suscripciones pro ($20/mes).
  - **`M2` (AI Builder & Code Generator)**: Aceleración del desarrollo de software mediante generación automática de código y aplicaciones web. Venta de créditos de computación o asientos de desarrollo.
  - **`M3` (Enterprise AI & Data Infrastructure)**: Bases de datos vectoriales, pipelines de MLOps, servidores de inferencia y chips de aceleración. Facturación por consumo de infraestructura en la nube.
  - **`M4` (Generative Media & Creative AI)**: Síntesis audiovisual de alta fidelidad (vídeo generativo, síntesis de voz, clonación de avatares). Suscripciones creativas mensuales.
  - **`M5` (Enterprise AI SaaS & Vertical Workflow)**: Automatización de flujos de trabajo corporativos especializados (legal tech, analítica financiera, búsqueda empresarial). Contratos anuales de alto valor (ACV $10k–$100k+).
  - **`M6` (Developer Tools & Design System Ecosystem)**: Bibliotecas de código abierto, frameworks de componentes y motores de utilidades tipográficas. Distribución libre o modelo open-core.

---

### 2.6 Dimensión 6: Contexto de Audiencia y Posicionamiento Cognitivo

- **Definición Operativa**: El perfil profesional del decisor o usuario al que se dirige la interfaz, verificado por los verbos de llamada a la acción (CTA) y las métricas de valor comunicadas.
- **Clases MECE ($\mathcal{S}_6$)**:
  - **`AUD1` (Developers & Technical Architects)**: Ingenieros de software, CTOs técnicos, científicos de datos. Métricas: latencia en milisegundos, SDKs, control de versiones. CTAs: *"npm i"*, *"Read docs"*, *"Deploy"*.
  - **`AUD2` (C-Suite & Enterprise Decision Makers)**: CEOs, CFOs, Directores de Operaciones y Comités de Compras. Métricas: margen de EBITDA, reducción de riesgos, certificación ISO/SOC2, retorno de inversión (ROI). CTAs: *"Book Executive Briefing"*, *"Talk to Sales"*.
  - **`AUD3` (Creative Professionals & Content Teams)**: Directores de arte, cineastas, redactores publicitarios. Métricas: fidelidad visual, control de encuadre, texturas sensoriales. CTAs: *"Start creating"*, *"Generate audio"*.
  - **`AUD4` (General Consumers & Mass Market)**: Usuarios cotidianos, estudiantes, público general. Métricas: facilidad de uso inmediata, respuestas rápidas sin fricción. CTAs: *"Ask anything"*, *"Sign up free"*.
  - **`AUD5` (Open Source & Research Community)**: Investigadores académicos, desarrolladores independientes y colaboradores de repositorios abiertos. Métricas: pesos abiertos, reproducibilidad, benchmarks transparentes. CTAs: *"Download weights"*, *"Join Discord"*.

---

### 2.7 Dimensión 7: Infraestructura Técnica y Frameworks Compartidos

- **Definición Operativa**: El stack de desarrollo cliente y el mecanismo de entrega que inyecta las reglas CSS de tipografía en el navegador.
- **Clases MECE ($\mathcal{S}_7$)**:
  - **`S1` (Tailwind CSS + Radix / shadcn)**: Generación de estilos vía clases de utilidad atómicas (`font-sans`), tokens de variables CSS y componentes de Radix/shadcn.
  - **`S2` (Next.js App Router + Vercel Geist)**: Arquitectura de servidor Next.js que inyecta automáticamente `@vercel/geist` o `next/font` con optimización de subconjuntos.
  - **`S3` (Enterprise Custom Design System)**: Monorrepositorios corporativos con sistemas propietarios de tokens tipográficos (IBM Carbon, GitHub Primer, Microsoft Fluent, Meta Stylex).
  - **`S4` (Native OS System Font Stack)**: Cero descarga de fuentes de red; consumo directo de las tipografías nativas del sistema operativo (`-apple-system`, `Segoe UI`, `PingFang`).
  - **`S5` (Alternative Frameworks & Headless CMS)**: Entornos basados en SvelteKit, Vue/Nuxt, Webflow visual engine o Docusaurus.

---

## 3. Protocolos de Desempate y Tratamiento de Casos Límite

Para garantizar que múltiples auditores clasifiquen cualquier interfaz de forma reproducible, se aplican las siguientes reglas canónicas de resolución de ambigüedades:

1. **Protocolo de Conglomerados Multi-Producto (Regla de la URL Específica)**:
   - *Caso Límite*: Vercel opera el framework Next.js, el constructor v0 y el sistema Geist.
   - *Resolución*: La unidad de análisis es estrictamente la URL auditada: `v0.dev` se asigna a `U_B` (AI Builder); `vercel.com/geist` se asigna a `U_D` (Design System); `vercel.com` comercial se asigna a `U_C`.
2. **Protocolo de Arquitectura de Doble/Triple Pila (Regla de Desacoplamiento por Rol)**:
   - *Caso Límite*: Sitios que combinan Serif en Display y Neo-grotesca en Body (ej. Anthropic Claude, Harvey AI, *Thinking-as-a-Service*).
   - *Resolución*: Se prohíbe promediar familias entre roles. La clasificación técnica de la fuente (Dimensión 3) se evalúa estrictamente por rol: Display se registra como `T4` o `T5`, mientras que Body se registra como `T1` o `T3`.
3. **Protocolo de Modos de Color Oscuro / Claro Alternables (Regla del Estado Inicial No Autenticado)**:
   - *Caso Límite*: Plataformas que disponen de botón para conmutar entre tema oscuro y tema claro (ej. Notion, Docusaurus).
   - *Resolución*: La clasificación del arquetipo visual (Dimensión 4) evalúa el estado predeterminado por omisión que se renderiza en una sesión de navegación de incógnito sin cookies previas.
4. **Protocolo de Fuentes Híbridas (Regla de Esqueleto Morfológico Prioritario)**:
   - *Caso Límite*: Tipografías con mezcla de rasgos geométricos y aperturas humanistas (*Plus Jakarta Sans*).
   - *Resolución*: Se inspecciona la construcción de las mayúsculas 'O', 'G', 'C'. Si la 'O' describe un círculo perfecto ($aspect\text{ }ratio \approx 1.0$), la categoría primaria es `T2 (Geometric Sans)`.

---

## 4. Mapeo Canónico Integral: Proyección de los 92 Casos Auditados

La siguiente matriz presenta la proyección determinista de los 92 casos de la muestra empírica sobre las 7 dimensiones MECE:

### TABLA 4.1: Universo A — Interfaces Oficiales de Modelos Fundacionales (N=21)

| Case ID | Entidad / Producto | D1: Origen | D2: Roles UI | D3: Clasif. Primaria | D4: Arquetipo | D5: Modelo Negocio | D6: Audiencia | D7: Tech Stack |
|---|---|---|---|---|---|---|---|---|
| **UA-001** | OpenAI ChatGPT | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Söhne) | `A2_SWISS_MINIMALIST` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UA-002** | Anthropic Claude | `U_A` | R1 Display / R3 Body | `T4_TRANSITIONAL_SERIF` (Tiempos) | `A4_EDITORIAL_AUTHORITY` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UA-003** | Google Gemini | `U_A` | R1 Display / R3 Body | `T2_GEOMETRIC` (Google Sans) | `A5_CLEAN_MODERN_SAAS` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S3_ENTERPRISE_SYSTEM` |
| **UA-004** | xAI Grok | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Chirp) | `A3_NEOBRUTALIST_HACKER` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S3_ENTERPRISE_SYSTEM` |
| **UA-005** | Perplexity AI | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (FK Grotesk) | `A2_SWISS_MINIMALIST` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UA-006** | Mistral Le Chat | `U_A` | R1 Display / R3 Body | `T5_DIDONE_MODERN` (PP Editorial) | `A4_EDITORIAL_AUTHORITY` | `M1_FOUNDATION_LAB` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UA-007** | Meta AI | `U_A` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (Optimistic) | `A5_CLEAN_MODERN_SAAS` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S3_ENTERPRISE_SYSTEM` |
| **UA-008** | DeepSeek | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System UI) | `A2_SWISS_MINIMALIST` | `M1_FOUNDATION_LAB` | `AUD5_OPEN_SOURCE` | `S4_NATIVE_SYSTEM` |
| **UA-009** | Cohere Coral | `U_A` | R1 Display / R3 Body | `T8_DISPLAY_HYBRID` (CohereText) | `A1_DARK_LUXURY` | `M1_FOUNDATION_LAB` | `AUD2_CSUITE` | `S3_ENTERPRISE_SYSTEM` |
| **UA-010** | Poe by Quora | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UA-011** | Microsoft Copilot | `U_A` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (Segoe UI) | `A5_CLEAN_MODERN_SAAS` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S3_ENTERPRISE_SYSTEM` |
| **UA-012** | GitHub Copilot Web | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Mona Sans) | `A3_NEOBRUTALIST_HACKER` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UA-013** | Character.ai | `U_A` | R1 Display / R3 Body | `T2_GEOMETRIC` (Poppins) | `A7_PLAYFUL_CONSUMER` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UA-014** | Pi.ai (Inflection) | `U_A` | R1 Display / R3 Body | `T4_TRANSITIONAL_SERIF` (GT Alpina)| `A4_EDITORIAL_AUTHORITY` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UA-015** | Phind | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A6_HIGH_DENSITY_IDE` | `M5_ENTERPRISE_SAAS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UA-016** | You.com | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UA-017** | DuckDuckGo AI Chat | `U_A` | R1 Display / R3 Body | `T2_GEOMETRIC` (Pangea) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UA-018** | Hugging Face Chat | `U_A` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (Source Sans 3)| `A3_NEOBRUTALIST_HACKER` | `M3_ENTERPRISE_INFRA` | `AUD5_OPEN_SOURCE` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UA-019** | Kagi Assistant | `U_A` | R1 Display / R3 Body | `T2_GEOMETRIC` (Lufga) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UA-020** | Groq Chat | `U_A` | R1 Display / R3 Body | `T2_GEOMETRIC` (Space Grotesk) | `A1_DARK_LUXURY` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UA-021** | Genspark | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |

---

### TABLA 4.2: Universo B — AI UI Builders & Code Generators (N=21)

| Case ID | Entidad / Producto | D1: Origen | D2: Roles UI | D3: Clasif. Primaria | D4: Arquetipo | D5: Modelo Negocio | D6: Audiencia | D7: Tech Stack |
|---|---|---|---|---|---|---|---|---|
| **UB-001** | v0 by Vercel | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist Sans) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S2_NEXT_GEIST` |
| **UB-002** | Lovable.dev | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-003** | Bolt.new | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A6_HIGH_DENSITY_IDE` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-004** | Cursor | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-005** | Windsurf (Codeium) | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-006** | Replit Agent | `U_B` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (IBM Plex) | `A3_NEOBRUTALIST_HACKER` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UB-007** | Devin (Cognition) | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (NB Internat.) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-008** | Magic.dev | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A2_SWISS_MINIMALIST` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-009** | Marblism | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-010** | Create.xyz | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist Sans) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-011** | Softgen | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-012** | Tempo Labs | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist Sans) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-013** | vly.ai | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-014** | Relume | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A2_SWISS_MINIMALIST` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UB-015** | Framer AI | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter Disp.)| `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD3_CREATIVE_PROS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UB-016** | Webflow AI | `U_B` | R1 Display / R3 Body | `T2_GEOMETRIC` (WF Visual Sans)| `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD3_CREATIVE_PROS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UB-017** | Uizard | `U_B` | R1 Display / R3 Body | `T2_GEOMETRIC` (Poppins) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD3_CREATIVE_PROS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UB-018** | Locofy.ai | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Archivo) | `A6_HIGH_DENSITY_IDE` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-019** | TeleportHQ | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UB-020** | Builder.io AI | `U_B` | R1 Display / R3 Body | `T2_GEOMETRIC` (Jakarta Sans) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-021** | Subframe | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |

---

### TABLA 4.3: Universo C — Empresas de IA en Producción (N=26)

| Case ID | Entidad / Producto | D1: Origen | D2: Roles UI | D3: Clasif. Primaria | D4: Arquetipo | D5: Modelo Negocio | D6: Audiencia | D7: Tech Stack |
|---|---|---|---|---|---|---|---|---|
| **UC-001** | Linear | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter Var.) | `A1_DARK_LUXURY` | `M5_ENTERPRISE_SAAS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UC-002** | Notion / Notion AI | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans)| `A2_SWISS_MINIMALIST` | `M5_ENTERPRISE_SAAS` | `AUD2_CSUITE` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-003** | Supabase | `U_C` | R1 Display / R3 Body | `T2_GEOMETRIC` (Manrope) | `A1_DARK_LUXURY` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UC-004** | Midjourney | `U_C` | R1 Display / R3 Body | `T7_MONOSPACED` (Fira Mono) | `A3_NEOBRUTALIST_HACKER` | `M4_GENERATIVE_MEDIA` | `AUD3_CREATIVE_PROS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-005** | Runway ML | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (abcNormal) | `A1_DARK_LUXURY` | `M4_GENERATIVE_MEDIA` | `AUD3_CREATIVE_PROS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-006** | ElevenLabs | `U_C` | R1 Display / R3 Body | `T8_DISPLAY_HYBRID` (Waldenburg)| `A1_DARK_LUXURY` | `M4_GENERATIVE_MEDIA` | `AUD3_CREATIVE_PROS` | `S1_TAILWIND_SHADCN` |
| **UC-007** | Scale AI | `U_C` | R1 Display / R3 Body | `T2_GEOMETRIC` (Aeonik) | `A5_CLEAN_MODERN_SAAS` | `M3_ENTERPRISE_INFRA` | `AUD2_CSUITE` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-008** | Harvey AI | `U_C` | R1 Display / R3 Body | `T5_DIDONE_MODERN` (TWK Ghost) | `A4_EDITORIAL_AUTHORITY` | `M5_ENTERPRISE_SAAS` | `AUD2_CSUITE` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-009** | Hebbia | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Selecta) | `A4_EDITORIAL_AUTHORITY` | `M5_ENTERPRISE_SAAS` | `AUD2_CSUITE` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-010** | Synthesia | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Basier Sq.) | `A5_CLEAN_MODERN_SAAS` | `M4_GENERATIVE_MEDIA` | `AUD2_CSUITE` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-011** | Jasper AI | `U_C` | R1 Display / R3 Body | `T4_TRANSITIONAL_SERIF` (Feature) | `A4_EDITORIAL_AUTHORITY` | `M5_ENTERPRISE_SAAS` | `AUD3_CREATIVE_PROS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-012** | Copy.ai | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD3_CREATIVE_PROS` | `S1_TAILWIND_SHADCN` |
| **UC-013** | Pinecone | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (GT Planar) | `A1_DARK_LUXURY` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UC-014** | Weaviate | `U_C` | R1 Display / R3 Body | `T2_GEOMETRIC` (Jakarta Sans) | `A5_CLEAN_MODERN_SAAS` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-015** | LangChain | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-016** | LlamaIndex | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Overused) | `A3_NEOBRUTALIST_HACKER` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-017** | Weights & Biases | `U_C` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (Source Sans 3)| `A5_CLEAN_MODERN_SAAS` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-018** | Modal | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A6_HIGH_DENSITY_IDE` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UC-019** | Together AI | `U_C` | R1 Display / R3 Body | `T2_GEOMETRIC` (The Future) | `A1_DARK_LUXURY` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UC-020** | Cerebras | `U_C` | R1 Display / R3 Body | `T2_GEOMETRIC` (Manrope) | `A5_CLEAN_MODERN_SAAS` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-021** | Writer.com | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD2_CSUITE` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-022** | Glean | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Polysans) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD2_CSUITE` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-023** | Cursor (Marketing) | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Cursor Goth.)| `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-024** | Perplexity (Search) | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (FK Display) | `A4_EDITORIAL_AUTHORITY` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UC-025** | Cohere (Marketing) | `U_C` | R1 Display / R3 Body | `T8_DISPLAY_HYBRID` (CohereText)| `A4_EDITORIAL_AUTHORITY` | `M1_FOUNDATION_LAB` | `AUD2_CSUITE` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UC-026** | Replicate | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (RB Freigeist)| `A1_DARK_LUXURY` | `M3_ENTERPRISE_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |

---

### TABLA 4.4: Universo D — Design Systems, UI Frameworks & Component Libraries (N=24)

| Case ID | Entidad / Producto | D1: Origen | D2: Roles UI | D3: Clasif. Primaria | D4: Arquetipo | D5: Modelo Negocio | D6: Audiencia | D7: Tech Stack |
|---|---|---|---|---|---|---|---|---|
| **UD-001** | Tailwind CSS Default | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans)| `A5_CLEAN_MODERN_SAAS` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-002** | shadcn/ui | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist Sans) | `A1_DARK_LUXURY` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-003** | Radix UI Themes | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans)| `A5_CLEAN_MODERN_SAAS` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-004** | Geist Design System | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist Sans) | `A1_DARK_LUXURY` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S2_NEXT_GEIST` |
| **UD-005** | Tremor | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist Sans) | `A1_DARK_LUXURY` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-006** | Aceternity UI | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-007** | Magic UI | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-008** | Chakra UI v3 | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UD-009** | Mantine | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans)| `A2_SWISS_MINIMALIST` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UD-010** | Ant Design | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans)| `A6_HIGH_DENSITY_IDE` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-011** | MUI / Material UI | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Roboto) | `A5_CLEAN_MODERN_SAAS` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UD-012** | IBM Carbon System | `U_D` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (IBM Plex) | `A6_HIGH_DENSITY_IDE` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-013** | Atlassian Design | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Charlie) | `A5_CLEAN_MODERN_SAAS` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-014** | Shopify Polaris | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-015** | GitHub Primer | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Mona Sans) | `A3_NEOBRUTALIST_HACKER` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-016** | Apple HIG Web | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (SF Pro) | `A2_SWISS_MINIMALIST` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-017** | Google Material 3 | `U_D` | R1 Display / R3 Body | `T2_GEOMETRIC` (Google Sans) | `A5_CLEAN_MODERN_SAAS` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-018** | Base UI | `U_D` | R1 Display / R3 Body | `Unstyled / Inherit` | `A2_SWISS_MINIMALIST` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UD-019** | Nuxt UI | `U_D` | R1 Display / R3 Body | `T2_GEOMETRIC` (DM Sans) | `A1_DARK_LUXURY` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|
| **UD-020** | Open Props | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans)| `A2_SWISS_MINIMALIST` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |
| **UD-021** | Bulma CSS | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans)| `A5_CLEAN_MODERN_SAAS` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |
| **UD-022** | Flowbite | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-023** | HeroUI | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-024** | Shoelace / Web Awes. | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans)| `A5_CLEAN_MODERN_SAAS` | `M6_DEV_TOOLS_DS` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_FRAMEWORK`|

---

## 5. Enlaces Cruzados Funcionales a la Red de Entregables

- [Informe Ejecutivo Canónico](./informe-ejecutivo.md): Síntesis para C-Suite, análisis econométrico HHI y veredicto de hipótesis.
- [Estado del Arte y Revisión Crítica](./estado-del-arte.md): Marco teórico, física de pantallas y defaults de software.
- [Inventario Tipográfico Normalizado](./inventario-tipografico.md): Fichas técnicas de fundidoras y glifos.
- [Dataset Maestro (JSON)](./dataset-investigacion.json) y [Dataset Maestro (CSV)](./dataset-investigacion.csv): Acceso a la base de datos de 92 casos.
- [Matriz de Alignment Assessment y Rúbrica 0–4](./matriz-alineamiento.md): Algoritmo NBWA y auditoría de TaaS.
- [Guía Práctica de Buenas Prácticas](./guia-buenas-practicas.md): Arquitectura de optimización WOFF2 y prevención de CLS.
- [Registro Exhaustivo de Evidencia](./registro-evidencia.md): Trazabilidad de código CSS inspeccionado en DevTools.
- [Fuente de Verdad (SSOT)](./fuente-de-verdad.md): Índice maestro, metadatos y gobierno del corpus.

---
*Fin de la Matriz MECE de 7 Dimensiones (openwiki/ai-typography-convergence/matriz-mece.md)*
