# Inventario Tipográfico Normalizado — Catálogo de Familias, Fundidoras y Atributos Ópticos en Interfaces de Inteligencia Artificial (N=92)

**Subtítulo**: Catálogo Exhaustivo de Familias Tipográficas, Mapeo de Fundidoras Comerciales vs. Código Abierto, Características Anatómicas y Frecuencias Desagregadas por Universo y Rol de Interfaz  
**Autoría**: Equipo Multiagente de Investigación Canónica & Integración Estratégica  
**Fecha de Publicación**: 17 de Octubre de 2026  
**Ubicación Canónica**: `openwiki/ai-typography-convergence/inventario-tipografico.md`  
**Clasificación**: OpenWiki — Technical Typography Catalog (Artefacto C)  
**Estado**: Canónico Aprobado (SSOT)  

---

## 1. Introducción y Metodología de Normalización

Este catálogo documenta e inventaría de forma exhaustiva la totalidad de las familias tipográficas detectadas y renderizadas efectivamente en la muestra empírica de **92 interfaces web** auditadas en los Universos A, B, C y D ([dataset-investigacion.json](./dataset-investigacion.json)).

A diferencia de inventarios comerciales superficiales que se limitan a listar nombres comerciales, este catálogo normaliza cada familia conforme a:
1. **Fundidora de Origen y Modelo de Licenciamiento**: Distinguiendo fundidoras independientes comerciales de alta gama, fundidoras corporativas de Big Tech, distribuciones de código abierto (Google Fonts / GitHub) y pilas nativas del sistema operativo.
2. **Clasificación Morfológica y Anatómica**: Contraste de trazo, eje de modulación, proporción de altura de la x (*x-height* respecto a las mayúsculas), apertura de contrapunzones y tipo de remates.
3. **Capacidades OpenType y Formatos de Entrega**: Presencia de ejes de fuentes variables (`wght`, `opsz`, `ital`), cifras tabulares para finanzas y telemetría (`tnum`), variantes de corte alternativo (`cvXX`, `ssXX`) y formato de compresión (`.woff2` autohospedado vs CDN externo).

---

## 2. Catálogo Maestro de Familias Tipográficas Observadas

### 2.1 Fundidoras Comerciales Independientes de Élite (Alta Autoridad y Foso Marcarial)

| Familia Tipográfica | Fundidora / Diseñador | Clasificación Vox-ATypI | Contraste de Trazo | Aperturas / Remates | Características OpenType | Entidades que la Utilizan (Casos Empíricos) |
|---|---|---|---|---|---|---|
| **Söhne** (Buch, Kraft, Mono) | Klim Type Foundry (Kris Sowersby) | Neo-grotesque | Nulo / Mínimo ($1:1$) | Horizontales planas, aperturas cerradas, gran x-height ($0.73$). | Ejes estáticos (`wght`), `tnum`, slashed zero (`zero`). | `UA-001` (OpenAI ChatGPT: Display, Body, Mono). |
| **Tiempos Text** | Klim Type Foundry (Kris Sowersby) | Transitional Serif | Medio-Alto ($2.5:1$) | Serifas afiladas con cartela, terminales en gota, remates clásicos. | Cifras de estilo antiguo (`onum`), ligaduras estándar (`liga`). | `UA-002` (Anthropic Claude: Párrafos de mensaje). |
| **The Future** | Klim Type Foundry (Kris Sowersby) | Geometric Sans | Nulo | Círculos perfectos en 'O', vértices triangulares en 'A' y 'M'. | Variable (`wght`), alternativas estilísticas geométricas. | `UC-019` (Together AI: Display y Body). |
| **TWK Ghost** | Swiss Typefaces / WELTKERN | Didone / Modern Serif | Extremo ($8:1$) | Filetes filiformes sin cartela, eje vertical estricto ($90^\circ$). | Alternativas ornamentales, cortes de exhibición de lujo. | `UC-008` (Harvey AI: Display y Titulares). |
| **ABC Diatype** | Dinamo (Johannes Breyer & Fabian Harb) | Neo-grotesque | Mínimo | Terminaciones horizontales, x-height generoso, gran estabilidad en pantalla. | Variable (`wght`, `ital`), cifras tabulares (`tnum`). | `UC-008` (Harvey AI: Body text institucional). |
| **abcNormal** | Dinamo | Neo-grotesque | Mínimo | Trazos robustos, ángulos funcionales, estética editorial contemporánea. | Variable (`wght`), conjuntos estilísticos contemporáneos. | `UC-005` (Runway ML: Display y Body). |
| **Waldenburg** (Light 300) | Dinamo | Display / Hybrid | Bajo en corte fino | Peso ultra-ligero (300), contrastes sutiles, elegancia minimalista. | Ligaduras discrecionales, diseño de exhibición a gran escala. | `UC-006` (ElevenLabs: Hero Display H1/H2). |
| **ABC ROM** | Dinamo | Neo-grotesque | Mínimo | Geometría equilibrada, aperturas semicerradas, neutralidad activa. | `tnum`, ligaduras contextuales. | `UC-011` (Jasper AI: Párrafos y UI). |
| **Feature** | Commercial Type (Christian Schwartz) | Transitional Serif | Medio-Alto | Remates refinados, eje casi vertical, autoridad editorial clásica. | Cifras proporcionales y tabulares, versalitas (*small caps*). | `UC-011` (Jasper AI: Display y Hero). |
| **Styrene B** | Commercial Type (Berton Hasebe) | Geometric Sans | Nulo | Proporciones condensadas, 'a' de un solo piso, terminales angulares. | Alternativas estilísticas, mayúsculas imponentes. | `UA-002` (Anthropic Claude: Display y Navegación). |
| **GT Alpina** | Grilli Type (Reto Moser) | Transitional Serif | Medio-Alto | Serifas dinámicas, ritmo caligráfico contemporáneo, gran calidez. | Variable (`wght`, `opsz`, `ital`), terminales suaves. | `UA-014` (Pi.ai / Inflection: Display). |
| **GT Planar** | Grilli Type (Noël Leu) | Neo-grotesque Cinética | Mínimo | Eje oblicuo variable único, estética cinética de ingeniería. | Variable con eje de inclinación bidireccional (`slnt`). | `UC-013` (Pinecone: Display y Body). |
| **Chirp** (Chirp Display, Chirp Mono)| Grilli Type (Custom para X / xAI) | Neo-grotesque | Mínimo | Aperturas dinámicas, terminaciones planas, alta legibilidad. | Cifras tabulares, glifos de código optimizados. | `UA-004` (xAI Grok: Display, Body y Mono). |
| **FK Grotesk** / **FK Display** | Florian Karsten | Neo-grotesque con trampas de tinta | Mínimo en cuerpo; acentuado en display | Trampas de tinta profundas en vértices, diseño brutalista/suizo. | Ejes ópticos, cifras tabulares, soporte multilingüe extendido. | `UA-005`, `UC-024` (Perplexity AI: Display y UI). |
| **CohereText** / **CohereMono** | NaN.xyz / Pentagram | Display Híbrido / Mono | Variable | Micro-cortes bio-algorítmicos en uniones, Voronoi cuts a >36px. | Diseñada a medida, cifras monoespaciadas exactas. | `UA-009`, `UC-025` (Cohere Coral & Marketing). |
| **PP Editorial Old** | Pangram Pangram (Mathieu Desjardins) | Didone / Editorial Serif | Extremo ($7:1$) | Filetes afilados, gotas circulares, atmósfera de revista parisina. | Ligaduras decorativas de exhibición, cursivas dramáticas. | `UA-006` (Mistral Le Chat: Display y Títulos). |
| **PP Neue Montreal Mono** | Pangram Pangram | Monospace | Nulo | Ancho fijo estricto ($1\text{ch}$), caracteres técnicos expandidos. | Glifos matemáticos y de programación. | `UC-019` (Together AI: Telemetría y Código). |
| **Berkeley Mono** | US Graphics (Neil Patel) | Monospace | Mínimo | Ancho fijo ($1\text{ch}$), diseño para programadores y tipógrafos. | Cifras tabulares, ligaduras de código, `zero` tachado. | `UA-005` (Perplexity), `UB-004` (Cursor), `UC-001` (Linear). |
| **Aeonik** / **Aeonik Mono** | CoType Foundry (Mark Bloom) | Geometric Sans | Nulo | Círculos abiertos, terminales perpendiculares a $90^\circ$. | Cifras tabulares, variantes monoespaciadas idénticas. | `UC-007` (Scale AI: Display, Body y Código). |
| **Selecta** | Maxitype | Neo-grotesque | Mínimo | Proporciones cuadrangulares sutiles, neutralidad técnica. | Soporte multilingüe, cifras tabulares. | `UC-009` (Hebbia: Display y Párrafos). |
| **Basier Square** | atipo foundry | Neo-grotesque | Mínimo | Cuadrada, ángulos limpios, excelente rendimiento en pantallas. | Variantes Mono y Proporcional, cifras tabulares. | `UC-010` (Synthesia: Display y UI). |
| **RB Freigeist Neue** | René Bieder | Neo-grotesque Expresiva | Bajo | Contrapunzones cálidos, personalidad contemporánea distintiva. | Alternativas de estilo, pesos Display dedicados. | `UC-026` (Replicate: Display y Titulares). |
| **Matter** | Displaay Type Foundry (Martin Vácha) | Neo-grotesque | Mínimo | Eje vertical estricto, proporciones mecánicas y limpias. | Variable (`wght`), alternativas estilísticas. | `UC-026` (Replicate: Párrafos de lectura). |
| **Pangea** (Duck Sans) | Fontwerk (Christoph Koeberlin) | Geometric Sans | Nulo | Construcción geométrica compacta, excelente en micro-tamaños. | Variable (`wght`, `slnt`), amplias funciones OpenType. | `UA-017` (DuckDuckGo AI Chat: Display y UI). |
| **Polysans** (Median, Neutral) | Gradient (Miloš Mitrović) | Neo-grotesque | Mínimo | Esquinas sutilmente redondeadas en vértices interiores. | Cifras tabulares, ligaduras sutiles. | `UC-022` (Glean: Display y Body). |
| **NB International Pro** | Neubau Laden (Stefan Gandl) | Neo-grotesque | Mínimo | Racionalismo suizo puro, proporciones frías de alta ingeniería. | Sistema monoespaciado complementario. | `UB-007` (Devin / Cognition: Display y UI). |

---

### 2.2 Familias Open Source y de Distribución Abierta (Google Fonts / GitHub)

| Familia Tipográfica | Autor / Organización | Clasificación | Características Técnicas | Cuota en Muestra N=92 | Entidades Emblemáticas de la Muestra |
|---|---|---|---|:---:|---|
| **Inter** / **Inter Display** | Rasmus Andersson | Neo-grotesque | Diseñada específicamente para pantallas digitales. Gran x-height, aperturas amplias, variante Variable con ejes `wght` y `slnt`. Incluye variante dedicada `Inter Display` con tracking condensado para titulares. | **42.39% en Body (39/92)**<br>**27.17% en Display (25/92)** | `UB-002` (Lovable), `UB-003` (Bolt), `UB-004` (Cursor), `UC-001` (Linear), `UD-006` (Aceternity), `UD-022` (Flowbite). |
| **Geist Sans** / **Geist Mono** | Vercel & Basement Studio | Neo-grotesque / Mono | Creada por Vercel como estándar del ecosistema Next.js. Racionalismo suizo, proporciones matemáticas, interletrado optimizado para pantallas oscuras y código denso. | **12.50% en Univ D (3/24)**<br>**23.81% en Univ B (5/21)** | `UB-001` (v0.dev), `UB-010` (Create.xyz), `UB-012` (Tempo Labs), `UD-002` (shadcn), `UD-004` (Geist System). |
| **Plus Jakarta Sans** | Tokotype (Gumpita Rahayu) | Geometric Sans Híbrida | Construcción geométrica con contrapunzones amplios inspirados en humanismo moderno. Extremadamente legible en interfaces densas. | **4.35% en Display (4/92)** | `UB-020` (Builder.io), `UC-014` (Weaviate), `Kumu-Service` (Thinking-as-a-Service Token). |
| **IBM Plex Sans** / **Mono** | Bold Monday / Mike Abbink (IBM) | Humanist Sans / Monospace | Diseñada para IBM como sistema corporativo integral. Modulación orgánica en Sans; robustez técnica de terminal en Mono. | **4.35% en Muestra (4/92)** | `UB-006` (Replit Agent), `UD-012` (IBM Carbon), `Kumu-Service` (Mono Token). |
| **JetBrains Mono** | Philipp Nurullin (JetBrains) | Monospace | Altura de x aumentada, signos de puntuación ampliados, ligaduras de programación avanzadas (`->`, `!=`, `===`). | **16.30% en Mono (15/92)** | `UA-006` (Mistral), `UB-002` (Lovable), `UC-013` (Pinecone), `UC-023` (Cursor). |
| **Fira Code** / **Fira Mono** | Nikita Prokopov (sobre Fira de Mozilla) | Monospace | Monoespaciada con ligaduras de código para operadores y símbolos matemáticos. | **5.43% en Mono (5/92)** | `UA-019` (Kagi), `UA-020` (Groq), `UB-015` (Framer AI), `UC-004` (Midjourney). |
| **Source Sans 3** / **Code Pro** | Paul D. Hunt (Adobe) | Humanist Sans / Monospace | Primera familia de código abierto de Adobe. Alta legibilidad ergonómica en textos largos y dashboards científicos. | **3.26% en Muestra (3/92)** | `UA-018` (Hugging Face), `UC-017` (Weights & Biases), `UC-003` (Supabase Mono). |
| **Manrope** | Mikhail Sharanda | Geometric Sans | Geometría moderna semirredondeada, números perfectamente alineados, dígitos tabulares nativos. | **2.17% en Display (2/92)** | `UC-003` (Supabase), `UC-020` (Cerebras). |
| **Space Grotesk** | Florian Karsten | Geometric Grotesque | Derivada de Space Mono; proporciones mecánicas peculiares, aire ciberindustrial. | **1.09% en Display (1/92)** | `UA-020` (Groq Chat). |
| **Poppins** | Indian Type Foundry | Geometric Sans | Círculos puros, estilo jovial y accesible, amplio uso en prototipos rápidos. | **2.17% en Display (2/92)** | `UA-013` (Character.ai), `UB-017` (Uizard). |
| **Overused Grotesk** | RandomMaerks | Neo-grotesque | Homenaje directo a la Helvetica suiza con cortes limpios para pantallas web modernas. | **1.09% en Muestra (1/92)** | `UC-016` (LlamaIndex: Display y Body). |
| **DM Sans** | Colophon Foundry / Google | Geometric Sans | Trazos de bajo contraste para cuerpos pequeños y titulares limpios. | **1.09% en Muestra (1/92)** | `UD-019` (Nuxt UI). |

---

### 2.3 Familias Propietarias de Big Tech y Plataformas

| Familia | Empresa Matriz | Clasificación | Justificación Estratégica y Arquitectura | Casos Empíricos |
|---|---|---|---|---|
| **Google Sans** (Display, Text) | Google Inc. | Geometric Sans | Reemplazo de Roboto para marcas de Google; proyecta accesibilidad amigable y geometría humanizada. | `UA-003` (Gemini), `UD-017` (Material 3). |
| **SF Pro** (Display, Text) / **SF Mono** | Apple Inc. | Neo-grotesque / Mono | Sistema tipográfico unificado de Apple; eje óptico adaptativo nativo en WebKit sin descarga externa. | `UD-016` (Apple HIG). |
| **Segoe UI Variable** | Microsoft Corporation | Humanist Sans Variable | Ejes ópticos continuos (`opsz`) optimizados para Fluent UI 2 desde microcopy de Windows hasta pantallas 4K. | `UA-011` (Microsoft Copilot). |
| **Optimistic VF** (Text, Display) | Meta Platforms (Dalton Maag) | Humanist / Neo-grotesque | Diseñada para comunicar cercanía social y neutralidad en interfaces de consumo masivo. | `UA-007` (Meta AI). |
| **Mona Sans** / **Hubot Sans** | GitHub (Degarando) | Neo-grotesque Variable | Tipografía industrial de código abierto creada para GitHub; condensada para alta densidad de código. | `UA-012` (GitHub Copilot), `UD-015` (Primer). |
| **Atlassian Sans** / **Charlie** | Atlassian | Neo-grotesque | Diseñada para agilidad y herramientas de gestión de proyectos (Jira, Confluence). | `UD-013` (Atlassian Design System). |

---

### 2.4 Pilas Nativas del Sistema Operativo (*System Font Stacks*)

Una fracción significativa de frameworks y plataformas ($35.87\%$ en código monoespaciado y $8.70\%$ en texto corrido) no descarga archivos webfont externos, delegando el renderizado en las fuentes locales instaladas por el fabricante del sistema operativo:

```css
/* Pila de Sistema Neo-grotesca Canónica (Tailwind / Radix / Mantine) */
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji";

/* Pila de Sistema Monoespaciada Canónica */
font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
```

- **Ventajas de Ingeniería**:
  - **Tiempo de Descarga Cero ($0\text{KB}$)**: Elimina el 100% de la latencia de red asociada a fuentes.
  - **Cero Cumulative Layout Shift ($CLS = 0.00$)**: No hay reemplazo de glifos tras la carga.
- **Desventaja Estratégica**: Cero diferenciación marcaria. El software luce exactamente igual al sistema operativo anfitrión.

---

## 3. Matriz de Frecuencias y Distribución Cruzada (N=92)

### TABLA 3.1: Familias Más Utilizadas por Rol de Interfaz

```
+----------------------------------------------------------------------------------------------------+
|                                    FAMILIAS TOP POR ROL DE INTERFAZ                                 |
+----------------------------------------------------------------------------------------------------+
| 1. DISPLAY / HERO (H1):                                                                            |
|    - Inter / Inter Display: 25 / 92 (27.17%)                                                       |
|    - System Sans (Nativa):  7 / 92 (7.61%)                                                         |
|    - Geist Sans:            6 / 92 (6.52%)                                                         |
|    - Plus Jakarta Sans:     4 / 92 (4.35%)                                                         |
|    - Google Sans Display:   2 / 92 (2.17%)                                                         |
|    - Manrope:               2 / 92 (2.17%)                                                         |
|    - Poppins:               2 / 92 (2.17%)                                                         |
|    - Familias Boutique Independientes (1 a 1): 47 familias únicas ($HHI = 956.99$)                 |
|                                                                                                    |
| 2. CUERPO DE TEXTO (BODY / PÁRRAFOS):                                                              |
|    - Inter / Inter Variable: 38 / 92 (41.30%)                                                      |
|    - System Sans (Nativa):   11 / 92 (11.96%)                                                      |
|    - Geist Sans:             4 / 92 (4.35%)                                                        |
|    - IBM Plex Sans:          3 / 92 (3.26%)                                                        |
|    - Source Sans 3 / Pro:    2 / 92 (2.17%)                                                        |
|    - Familias Boutique y Propietarias: 34 casos dispersos ($HHI = 1,923.44$)                      |
|                                                                                                    |
| 3. TELEMETRÍA Y CÓDIGO (MONOSPACE):                                                                |
|    - System Monospace:      33 / 92 (35.87%)                                                       |
|    - JetBrains Mono:        15 / 92 (16.30%)                                                       |
|    - Geist Mono:            11 / 92 (11.96%)                                                       |
|    - Consolas:               7 / 92 (7.61%)                                                        |
|    - Berkeley Mono:          5 / 92 (5.43%)                                                        |
|    - Fira Code / Fira Mono:  5 / 92 (5.43%)                                                        |
|    - IBM Plex Mono:          4 / 92 (4.35%)                                                        |
+----------------------------------------------------------------------------------------------------+
```

---

## 4. Conclusiones del Inventario y Recomendación para *Thinking-as-a-Service*

1. **La Hegemonía de Inter es un Subproducto de la Cadena de Suministro**: El 41.3% de penetración de Inter en el cuerpo se concentra de forma asimétrica en el Universo B (85.71%). No representa una decisión consciente de identidad, sino la aceptación pasiva del token `--font-sans` de Tailwind y shadcn/ui.
2. **El Valor Estratégico de la Pila Crema Editorial en Kumu-Service**:
   - `Fraunces` (Display): Se sitúa en la prestigiosa clase de serifs de alta gama (junto a *TWK Ghost*, *Feature* y *Tiempos*), estableciendo un foso visual inmediato frente al 90.5% de competidores clonados.
   - `Plus Jakarta Sans` / `Sora` (Body): Evita el cliché de Inter sin sacrificar la legibilidad geométrica en pantallas.
   - `IBM Plex Mono` (Métricas): Se consolida como un estándar probado de ingeniería y telemetría de datos.

---

## 5. Enlaces Cruzados a los Demás Entregables

- [Informe Ejecutivo Canónico](./informe-ejecutivo.md): Síntesis ejecutiva, métricas econométricas y conclusiones estratégicas.
- [Estado del Arte y Revisión Crítica](./estado-del-arte.md): Genealogía tipográfica, renderizado Retina y la trampa de los defaults.
- [Dataset Maestro (JSON)](./dataset-investigacion.json) y [Dataset Maestro (CSV)](./dataset-investigacion.csv): Acceso a los 92 registros originales.
- [Matriz MECE de 7 Dimensiones](./matriz-mece.md): Ontología formal y mapeo caso por caso.
- [Matriz de Alignment Assessment](./matriz-alineamiento.md): Rúbrica 0–4 y evaluación algorítmica NBWA.
- [Guía Práctica de Buenas Prácticas](./guia-buenas-practicas.md): Recomendaciones técnicas y optimización de rendimiento web.
- [Registro Exhaustivo de Evidencia](./registro-evidencia.md): Hojas de estilo e inspección CSS.
- [Fuente de Verdad (SSOT)](./fuente-de-verdad.md): Índice maestro y metadatos de versión.

---
*Fin del Inventario Tipográfico Normalizado (openwiki/ai-typography-convergence/inventario-tipografico.md)*
