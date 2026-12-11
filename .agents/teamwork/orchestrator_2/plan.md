# Operational Plan: AI Typography & Visual Pattern Convergence Research

## Mission Objective
Ejecutar la investigación empírica exhaustiva sobre el estado del arte de las familias tipográficas y patrones de diseño visual en el ecosistema web IA, produciendo una muestra >=80 casos verificados en 4 universos (A, B, C, D), normalización cuantitativa, taxonomía MECE en 7 dimensiones, framework de Alignment Assessment (0-4) y los 9 entregables en `openwiki/ai-typography-convergence/`.

## Team Architecture & Specialization

### Agente 1: Investigador Empírico & Auditor CSS — Universos A & B
- **Rol**: Explorer / Spec Miner
- **Misión**: Auditar con inspección técnica directa (CSS `font-family`, webfonts cargados, network, repositorios oficiales y configs) al menos 40 casos representativos:
  - **Universo A (>=20 casos)**: Interfaces oficiales de productos LLM (OpenAI/ChatGPT, Anthropic/Claude, Google Gemini, xAI Grok, Perplexity AI, Mistral Le Chat, Meta AI, DeepSeek, Cohere Coral, Poe by Quora, Microsoft Copilot, GitHub Copilot Web, Character.ai, Pi.ai, Phind, You.com, DuckDuckGo AI, Hugging Face Chat, Kagi Assistant, Groq Chat).
  - **Universo B (>=20 casos)**: Builders y generadores de interfaces web con IA (v0 by Vercel, Lovable.dev, Bolt.new by StackBlitz, Cursor.com, Windsurf / Codeium, Replit Agent, Devin by Cognition, Magic.dev, Marblism, Create.xyz, Softgen, Tempo Labs, vly.ai, Relume, Framer AI, Webflow AI, Uizard, Locofy, TeleportHQ, Builder.io AI).
- **Entregable**: `investigacion_universo_ab.md` con tabla estructurada de evidencia técnica y CSS verificado.

### Agente 2: Investigador Empírico & Auditor CSS — Universos C & D
- **Rol**: Explorer / Spec Miner
- **Misión**: Auditar con inspección técnica directa al menos 40 casos representativos:
  - **Universo C (>=20 casos)**: Sitios web en producción de empresas que declaran uso intensivo de IA (Linear, Notion AI, Supabase, Midjourney, Runway ML, ElevenLabs, Scale AI, Harvey AI, Hebbia, Synthesia, Jasper, Copy.ai, Pinecone, Weaviate, LangChain, LlamaIndex, Weights & Biases, Modal, Together AI, Cerebras).
  - **Universo D (>=20 casos)**: Sistemas de diseño, frameworks y bibliotecas de componentes (Tailwind CSS defaults, shadcn/ui typography, Radix UI Themes, Next.js starter templates, Tremor, Aceternity UI, Magic UI, Chakra UI v3, Mantine, Ant Design, MUI, Geist Design System / Vercel, IBM Carbon, Atlassian Design System, Shopify Polaris, GitHub Primer, Apple HIG Web, Google Material 3 Web, Base UI, Nuxt UI).
- **Entregable**: `investigacion_universo_cd.md` con tabla estructurada de evidencia técnica y CSS verificado.

### Agente 3: Especialista Tipográfico & Modelador Estadístico
- **Rol**: Worker / Analytical Specialist
- **Misión**:
  - Normalizar tipográficamente todas las fuentes identificadas (clasificación Vox-ATypI / Bringhurst modernizada: Neo-grotescas, Geométricas, Humanistas, Serifs de transición, Didonas, Slabs, Mono, Display).
  - Análisis cuantitativo riguroso: cálculo de frecuencias absolutas y relativas por rol (display, headings, body, mono, nav) y por universo/industria.
  - Métricas de concentración: Herfindahl-Hirschman Index (HHI), Ratio de Concentración CR4 y CR8, Coeficiente de Gini o Entropía de Shannon.
  - Evaluación y test de hipótesis de convergencia: ¿Hay convergencia estética real hacia un monocultivo (e.g. Inter/Geist)? Contrastar explicaciones causales: defaults de Tailwind/Next.js/shadcn vs sesgos de entrenamiento en LLMs vs legibilidad en pantallas retina vs inercia de diseño.
- **Entregable**: `analisis_cuantitativo_convergencia.md`.

### Agente 4: Arquitecto Ontológico & Taxónomo MECE
- **Rol**: Worker / Ontologist
- **Misión**:
  - Diseñar la Taxonomía Multidimensional MECE en 7 dimensiones formales con árboles de decisión y reglas operativas inequívocas.
  - Dimensiones:
    1. Procedencia del sitio (A, B, C, D)
    2. Rol tipográfico en la interfaz
    3. Clasificación técnica de la familia
    4. Arquetipo de diseño visual (criterios observables: Dark Luxury, Swiss Minimalist, Neo-brutalist, Tech Dense, Playful Consumer, etc.)
    5. Industria y modelo de negocio
    6. Contexto de audiencia y posicionamiento
    7. Infraestructura técnica y frameworks compartidos
  - Protocolo para casos límite y reglas de desambiguación.
- **Entregable**: `taxonomia_mece_formal.md`.

### Agente 5: Metodólogo de Evaluación & Alignment Framework
- **Rol**: Worker / Evaluation Specialist
- **Misión**:
  - Diseñar el Framework ontológico de Alignment Assessment: coherencia entre propuesta de valor / marca y el sistema tipográfico-visual.
  - Definir preguntas diagnósticas, indicadores observables de campo y riesgos de desalineación por dimensión.
  - Diseñar la rúbrica operativa de 0 a 4 (0: Incompatible, 1: Débil, 2: Parcial, 3: Sólido, 4: Sólido y Diferenciado; + No Evaluable) con descriptores observables.
  - Formular la función de ponderación no ciega que impida ocultar fallas críticas (e.g., falla en legibilidad o contraste) bajo un promedio superficial.
- **Entregable**: `framework_alignment_rubrica.md`.

### Agente Integrador: Redactor Canónico & Ensamblador de Entregables
- **Rol**: Worker / Lead Integrator
- **Misión**:
  - Consolidar toda la evidencia de los Agentes 1 a 5 y escribir los 9 entregables en `openwiki/ai-typography-convergence/`:
    - A. `informe-ejecutivo.md`
    - B. `estado-del-arte.md`
    - C. `inventario-tipografico.md`
    - D. `dataset-investigacion.csv` y `dataset-investigacion.json`
    - E. `matriz-mece.md`
    - F. `matriz-alineamiento.md`
    - G. `guia-buenas-practicas.md`
    - H. `registro-evidencia.md`
    - I. `fuente-de-verdad.md`
  - Garantizar coherencia cruzada, enlaces relativos funcionales, metadatos y versionado formal.

### Verificación y Auditoría
- **Reviewers**: Doble revisión independiente de completitud y rigor metodológico.
- **Challengers**: Verificación adversarial de consistencia matemática y empírica.
- **Forensic Auditor**: Auditoría forense de integridad (cero alucinación, evidencia verificable, trazabilidad) con veto binario.

## Schedule & Phases
- **Fase 1**: Despacho paralelo de Agente 1 (Universos A & B) y Agente 2 (Universos C & D).
- **Fase 2**: Despacho de Agente 3 (Estadística y Tipografía), Agente 4 (Taxonomía MECE) y Agente 5 (Alignment Assessment Framework).
- **Fase 3**: Despacho de Agente Integrador para ensamble y creación canónica de los 9 entregables en `openwiki/ai-typography-convergence/`.
- **Fase 4**: Despacho de Reviewers, Challenger y Forensic Auditor.
- **Fase 5**: Evaluación del Gate y Handoff final al Sentinel.
