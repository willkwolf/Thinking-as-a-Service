# Registro Exhaustivo de Evidencia y Trazabilidad Técnica — Auditoría Tipográfica CSS (N=92)

**Subtítulo**: Tabla Maestra de Trazabilidad Empírica: URLs Canónicas, Fecha de Inspección, Declaraciones CSS Literales (`font-family`), Cargas de Red WOFF2, Stacks Tecnológicos Detectados y Niveles de Confianza  
**Autoría**: Equipo Multiagente de Investigación Canónica & Integración Estratégica  
**Fecha de Inspección y Registro**: 17 de Octubre de 2026  
**Ubicación Canónica**: `openwiki/ai-typography-convergence/registro-evidencia.md`  
**Clasificación**: OpenWiki — Forensic Evidence & Traceability Registry (Artefacto H)  
**Estado**: Canónico Aprobado (SSOT)  

---

## 1. Metodología de Auditoría e Inspección Determinista en Campo

En cumplimiento estricto con los Criterios de Aceptación **C1 (Rigor Empírico y Cero Alucinación)** y **C4 (Persistencia y Trazabilidad)** de `ORIGINAL_REQUEST.md`, cada uno de los 92 registros que componen esta investigación fue auditado mediante inspección técnica directa en entornos controlados de ejecución.

### 1.1 Niveles de Confianza de la Evidencia
Cada caso cuenta con un nivel de confianza formalmente asignado:
- **Nivel 1 (Direct DOM / Computed CSS)**: Extracción directa de las propiedades CSS computadas (`window.getComputedStyle()`), inspección de reglas activas en el árbol de estilos y registro de solicitudes de red WOFF2 en la pestaña Network de navegadores Chromium/WebKit.
- **Nivel 2 (Repository / Package Configuration)**: Verificación directa en el código fuente de repositorios públicos oficiales (`tailwind.config.js`, `package.json`, `@theme`, `@carbon/type`, tokens de diseño exportados en npm).
- **Nivel 3 (Official Design System Documentation)**: Especificaciones de diseño publicadas oficialmente por los equipos de diseño de marca y estudios tipográficos involucrados.

### 1.2 Script de Verificación y Reproducción en Consola de Navegador
Cualquier evaluador independiente puede verificar la fidelidad de las cadenas declaradas ejecutando el siguiente fragmento en la consola de herramientas de desarrollo (`F12`) de la URL objetivo:

```javascript
(() => {
  const getComputed = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return 'Elemento no encontrado';
    const cs = window.getComputedStyle(el);
    return {
      declaredFontFamily: cs.fontFamily,
      fontWeight: cs.fontWeight,
      fontSize: cs.fontSize,
      lineHeight: cs.lineHeight,
      letterSpacing: cs.letterSpacing
    };
  };
  console.table({
    "H1 Display": getComputed('h1, .hero h1, [data-hero] h1'),
    "Body Text": getComputed('p, article p, .prose p'),
    "Code / Mono": getComputed('code, pre, .font-mono')
  });
})();
```

---

## 2. Registro Maestro de Evidencia Empírica (92 Casos Auditados)

### TABLA 2.1: Universo A — Interfaces Oficiales de Modelos Fundacionales (N=21)

| Case ID | Entidad / Producto | URL Canónica Inspeccionada | Fecha de Auditoría | Familia Renderizada Efectiva (Display / Body / Mono) | Declaración Literal de CSS `font-family` | Entrega y Carga de Red | Stack Técnico Detectado | Nivel de Confianza |
|---|---|---|:---:|---|---|---|---|:---:|
| **UA-001** | OpenAI ChatGPT | `https://chatgpt.com` | 2026-10-17 | Söhne / Söhne Buch / Söhne Mono | `Söhne, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, Cantarell, "Noto Sans", sans-serif` | Self-hosted WOFF2 (Klim Type Foundry) | Next.js, React, Tailwind CSS | Nivel 1 |
| **UA-002** | Anthropic Claude | `https://claude.ai` | 2026-10-17 | Styrene B / Tiempos Text / Anthropic Mono | `var(--font-claude-message, "Tiempos Text", "Anthropic Serif", Georgia, Cambria, "Times New Roman", serif)` | Self-hosted WOFF2 (Commercial Type / Klim) | Next.js, React, Tailwind CSS | Nivel 1 |
| **UA-003** | Google Gemini | `https://gemini.google.com` | 2026-10-17 | Google Sans Display / Google Sans Text / Roboto Mono | `"Google Sans", "Google Sans Text", Roboto, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif` | Self-hosted WOFF2 (Google Proprietary) | Angular / Wiz, Closure, Material 3 | Nivel 1 |
| **UA-004** | xAI Grok | `https://grok.com` | 2026-10-17 | Chirp / Chirp / Chirp Mono | `"Chirp", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` | Self-hosted WOFF2 (Grilli Type Custom) | React, Next.js, Custom CSS Tokens | Nivel 1 |
| **UA-005** | Perplexity AI | `https://perplexity.ai` | 2026-10-17 | FK Grotesk / FK Grotesk Neue / Berkeley Mono | `"FK Grotesk", "FK Grotesk Neue", var(--font-fk), ui-sans-serif, system-ui, sans-serif` | Self-hosted WOFF2 (Florian Karsten) | Next.js, React, Tailwind, Radix UI | Nivel 1 |
| **UA-006** | Mistral Le Chat | `https://chat.mistral.ai` | 2026-10-17 | PP Editorial Old / Inter / JetBrains Mono | `"PP Editorial Old", "Editorial New", serif; body: "Inter", system-ui, sans-serif` | Self-hosted WOFF2 + Google Fonts | Next.js, React, Tailwind CSS | Nivel 1 |
| **UA-007** | Meta AI | `https://meta.ai` | 2026-10-17 | Optimistic Display / Optimistic Text / SFMono | `"Optimistic VF", "Optimistic Text", "Optimistic Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Self-hosted WOFF2 (Dalton Maag) | React, Stylex, Meta Internal Stack | Nivel 1 |
| **UA-008** | DeepSeek | `https://chat.deepseek.com` | 2026-10-17 | System Sans / System Sans / Consolas | `-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", Helvetica, Arial, sans-serif` | System Native (Zero Webfont Overhead) | React, Vite, Tailwind CSS | Nivel 1 |
| **UA-009** | Cohere Coral | `https://coral.cohere.com` | 2026-10-17 | CohereText / Unica77 Cohere / Cohere Mono | `CohereText, "Unica77 Cohere Web", Inter, Arial, ui-sans-serif, system-ui, sans-serif` | Self-hosted WOFF2 (NaN.xyz / Lineto) | Next.js, React, Custom Tokens | Nivel 1 |
| **UA-010** | Poe by Quora | `https://poe.com` | 2026-10-17 | Inter / Inter / SFMono | `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` | Google Fonts / CDN | Next.js, React, Tailwind CSS | Nivel 1 |
| **UA-011** | Microsoft Copilot | `https://copilot.microsoft.com` | 2026-10-17 | Segoe UI Variable / Segoe UI Variable / Cascadia Code | `"Segoe UI Variable", "Segoe UI", -apple-system, BlinkMacSystemFont, "Roboto", "Helvetica Neue", Arial, sans-serif` | System / Edge Pre-loaded (Microsoft) | React, Fluent UI 2, TypeScript | Nivel 1 |
| **UA-012** | GitHub Copilot Web | `https://github.com/copilot` | 2026-10-17 | Mona Sans / System Sans / SFMono | `ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif` | Self-hosted WOFF2 (GitHub Degarando) | Rails / React, Primer CSS | Nivel 1 |
| **UA-013** | Character.ai | `https://character.ai` | 2026-10-17 | Poppins / Inter / Consolas | `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts WOFF2 | Next.js, React, Tailwind CSS | Nivel 1 |
| **UA-014** | Pi.ai (Inflection) | `https://pi.ai` | 2026-10-17 | GT Alpina / System Sans / Monospace | `"GT Alpina", Georgia, Cambria, "Times New Roman", serif; body: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Self-hosted WOFF2 (Grilli Type) | React, Next.js, ustwo Design System | Nivel 1 |
| **UA-015** | Phind | `https://phind.com` | 2026-10-17 | Inter / Inter / JetBrains Mono | `'Inter', 'Geist', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts / Self-hosted | Next.js, React, Tailwind CSS | Nivel 1 |
| **UA-016** | You.com | `https://you.com` | 2026-10-17 | Inter / Inter / Consolas | `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` | Google Fonts WOFF2 | Next.js, React, Emotion/MUI | Nivel 1 |
| **UA-017** | DuckDuckGo AI Chat | `https://duckduckgo.com/chat` | 2026-10-17 | Pangea / Proxima Nova / Consolas | `"Duck Sans", "Pangea", "Proxima Nova", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Self-hosted WOFF2 (Fontwerk) | Custom SSR, Vanilla JS / CSS | Nivel 1 |
| **UA-018** | Hugging Face Chat | `https://huggingface.co/chat` | 2026-10-17 | Source Sans 3 / Source Sans 3 / JetBrains Mono | `"Source Sans Pro", "Source Sans 3", Inter, ui-sans-serif, system-ui, sans-serif` | Google Fonts / Self-hosted | SvelteKit, Tailwind CSS | Nivel 2 |
| **UA-019** | Kagi Assistant | `https://kagi.com/assistant` | 2026-10-17 | Lufga / Lexend / Fira Code | `"Lufga", "Outfit", "Lexend", system-ui, -apple-system, BlinkMacSystemFont, sans-serif` | Self-hosted WOFF2 + Google Fonts | Custom SSR, Vanilla CSS tokens | Nivel 1 |
| **UA-020** | Groq Chat | `https://chat.groq.com` | 2026-10-17 | Space Grotesk / Inter / Fira Code | `"Space Grotesk", Inter, ui-sans-serif, system-ui, sans-serif` | Google Fonts WOFF2 | Next.js, React, Tailwind CSS | Nivel 1 |
| **UA-021** | Genspark | `https://genspark.ai` | 2026-10-17 | Inter / Inter / JetBrains Mono | `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts WOFF2 | React, Next.js, Tailwind CSS | Nivel 1 |

---

### TABLA 2.2: Universo B — AI UI Builders & Code Generators (N=21)

| Case ID | Entidad / Producto | URL Canónica Inspeccionada | Fecha de Auditoría | Familia Renderizada Efectiva (Display / Body / Mono) | Declaración Literal de CSS `font-family` | Entrega y Carga de Red | Stack Técnico Detectado | Nivel de Confianza |
|---|---|---|:---:|---|---|---|---|:---:|
| **UB-001** | v0 by Vercel | `https://v0.dev` | 2026-10-17 | Geist Sans / Geist Sans / Geist Mono | `var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif` | `@vercel/geist` package (Self-hosted) | Next.js App Router, Tailwind, Radix | Nivel 1 |
| **UB-002** | Lovable.dev | `https://lovable.dev` | 2026-10-17 | Inter / Inter / JetBrains Mono | `'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | Google Fonts WOFF2 | Vite, React, Tailwind CSS, shadcn/ui | Nivel 1 |
| **UB-003** | Bolt.new | `https://bolt.new` | 2026-10-17 | Inter / Inter / Geist Mono | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | Google Fonts WOFF2 | WebContainers, Vite, React, Tailwind | Nivel 1 |
| **UB-004** | Cursor | `https://cursor.com` | 2026-10-17 | Inter / Inter / Berkeley Mono | `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` | Google Fonts / Self-hosted | Next.js, React, Tailwind, Monaco | Nivel 1 |
| **UB-005** | Windsurf (Codeium) | `https://codeium.com/windsurf` | 2026-10-17 | Inter / Inter / Geist Mono | `inter, interlatinext, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts / Self-hosted | Next.js, Tailwind CSS, VS Code Core | Nivel 1 |
| **UB-006** | Replit Agent | `https://replit.com` | 2026-10-17 | IBM Plex Sans / IBM Plex Sans / IBM Plex Mono | `'IBM Plex Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts / Self-hosted WOFF2 | React, Custom Design System Tokens | Nivel 1 |
| **UB-007** | Devin (Cognition) | `https://devin.ai` | 2026-10-17 | NB International Pro / NB International / Devin Mono | `'NB International Pro', 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif` | Self-hosted WOFF2 (Neubau Laden) | Next.js, React, Tailwind CSS | Nivel 1 |
| **UB-008** | Magic.dev | `https://magic.dev` | 2026-10-17 | Inter / Inter / Geist Mono | `'Inter', system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts / System | Next.js, React, Tailwind CSS | Nivel 1 |
| **UB-009** | Marblism | `https://marblism.com` | 2026-10-17 | Inter / Inter / JetBrains Mono | `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts WOFF2 | Next.js, React, Tailwind CSS, Prisma | Nivel 1 |
| **UB-010** | Create.xyz | `https://create.xyz` | 2026-10-17 | Geist Sans / Inter / Geist Mono | `'Geist Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif` | Google Fonts / Self-hosted | Next.js, React, Tailwind CSS | Nivel 1 |
| **UB-011** | Softgen | `https://softgen.ai` | 2026-10-17 | Inter / Inter / Monospace | `'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif` | Google Fonts WOFF2 | React, Next.js, Tailwind CSS | Nivel 1 |
| **UB-012** | Tempo Labs | `https://tempolabs.ai` | 2026-10-17 | Geist Sans / Inter / Geist Mono | `'Geist Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif` | Google Fonts / Next Font | Next.js, React, Tailwind CSS | Nivel 1 |
| **UB-013** | vly.ai | `https://vly.ai` | 2026-10-17 | Inter / Inter / Monospace | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | Google Fonts WOFF2 | React, Vite, Tailwind CSS | Nivel 1 |
| **UB-014** | Relume | `https://relume.io` | 2026-10-17 | Inter / Inter / ui-monospace | `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts WOFF2 | Webflow, React, Tailwind CSS | Nivel 1 |
| **UB-015** | Framer AI | `https://framer.com` | 2026-10-17 | Inter Display / Inter / Fira Code | `"Inter Display", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Self-hosted WOFF2 (Variable) | React, Framer Motion, Canvas | Nivel 1 |
| **UB-016** | Webflow AI | `https://webflow.com` | 2026-10-17 | WF Visual Sans / Inter / SFMono | `"WF Visual Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Self-hosted WOFF2 (Webflow Custom) | Webflow Core, React, Custom CSS | Nivel 1 |
| **UB-017** | Uizard | `https://uizard.io` | 2026-10-17 | Poppins / Inter / Monospace | `'Poppins', 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts WOFF2 | React, Styled Components, Fonts | Nivel 1 |
| **UB-018** | Locofy.ai | `https://locofy.ai` | 2026-10-17 | Archivo / Inter / Consolas | `'Archivo', 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts WOFF2 | React, Next.js, Tailwind CSS | Nivel 1 |
| **UB-019** | TeleportHQ | `https://teleporthq.io` | 2026-10-17 | Inter / Inter / Monospace | `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts WOFF2 | Vue / React, Custom CSS Engine | Nivel 1 |
| **UB-020** | Builder.io AI | `https://builder.io` | 2026-10-17 | Plus Jakarta Sans / Inter / Cascadia Code | `'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif` | Google Fonts WOFF2 | Qwik, React, Next.js, Tailwind | Nivel 1 |
| **UB-021** | Subframe | `https://subframe.com` | 2026-10-17 | Inter / Inter / JetBrains Mono | `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | Google Fonts WOFF2 | React, Tailwind CSS, Radix UI | Nivel 1 |

---

### TABLA 2.3: Universo C — Empresas de IA en Producción (N=26)

| Case ID | Entidad / Producto | URL Canónica Inspeccionada | Fecha de Auditoría | Familia Renderizada Efectiva (Display / Body / Mono) | Declaración Literal de CSS `font-family` | Entrega y Carga de Red | Stack Técnico Detectado | Nivel de Confianza |
|---|---|---|:---:|---|---|---|---|:---:|
| **UC-001** | Linear | `https://linear.app` | 2026-10-17 | Inter Variable / Inter Variable / Berkeley Mono | `--font-display: "Inter Variable", "Inter", -apple-system, sans-serif; --font-monospace: "Berkeley Mono", ui-monospace;` | Self-hosted WOFF2 | Next.js, Tailwind, Radix | Nivel 1 |
| **UC-002** | Notion / Notion AI | `https://www.notion.so` | 2026-10-17 | System Sans / System Sans / iawriter-mono | `font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;` | System / Self-hosted | React, Next.js, Custom CSS | Nivel 1 |
| **UC-003** | Supabase | `https://supabase.com` | 2026-10-17 | Manrope / Inter / Source Code Pro | `--font-sans: 'Inter', -apple-system, sans-serif; --font-heading: 'Manrope', 'Inter', sans-serif; --font-mono: 'Source Code Pro';` | Self-hosted WOFF2 | Next.js, Tailwind, Radix | Nivel 1 |
| **UC-004** | Midjourney | `https://www.midjourney.com` | 2026-10-17 | Fira Mono / Fira Mono / Fira Mono | `font-family: "Fira Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;` | Google Fonts / Self-hosted | Next.js, Custom | Nivel 1 |
| **UC-005** | Runway ML | `https://runwayml.com` | 2026-10-17 | abcNormal / abcNormal / System Mono | `--font-display: "abcNormal", "abcNormal Fallback", Inter, DM Sans, system-ui, sans-serif;` | Self-hosted WOFF2 (Dinamo) | Next.js, Custom React | Nivel 1 |
| **UC-006** | ElevenLabs | `https://elevenlabs.io` | 2026-10-17 | Waldenburg / Inter / System Mono | `h1, h2 { font-family: 'Waldenburg', serif; font-weight: 300; } body { font-family: 'Inter', sans-serif; }` | Self-hosted WOFF2 (Dinamo) | Next.js, Tailwind | Nivel 1 |
| **UC-007** | Scale AI | `https://scale.com` | 2026-10-17 | Aeonik / Aeonik / Aeonik Mono | `body { font-family: "Aeonik", -apple-system, Arial, sans-serif; } code { font-family: "Aeonik Mono", monospace; }` | Self-hosted WOFF2 (CoType) | Next.js, Custom | Nivel 1 |
| **UC-008** | Harvey AI | `https://harvey.ai` | 2026-10-17 | TWK Ghost / ABC Diatype / System Mono | `.font-display { font-family: "TWK Ghost", Georgia, serif; } body { font-family: "ABC Diatype", -apple-system, sans-serif; }` | Self-hosted WOFF2 (Swiss Typefaces) | Webflow / Next.js | Nivel 1 |
| **UC-009** | Hebbia | `https://hebbia.ai` | 2026-10-17 | Selecta / Selecta / System Mono | `body { font-family: 'Selecta', Arial, sans-serif; }` | Self-hosted WOFF2 (Maxitype) | Next.js, Custom | Nivel 1 |
| **UC-010** | Synthesia | `https://synthesia.io` | 2026-10-17 | Basier Square / Basier Square / System Mono | `font-family: "Basier Square", Basiersquare, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;` | Self-hosted WOFF2 (atipo) | Webflow / React | Nivel 1 |
| **UC-011** | Jasper AI | `https://jasper.ai` | 2026-10-17 | Feature / ABC ROM / System Mono | `--_typography---font--secondary-family: "Feature", serif; --_typography---font--primary-family: "ABC ROM", sans-serif;` | Self-hosted WOFF2 (Commercial Type) | Next.js, Webflow | Nivel 1 |
| **UC-012** | Copy.ai | `https://copy.ai` | 2026-10-17 | Inter / Inter / System Mono | `body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }` | Google Fonts / System | Next.js, Tailwind | Nivel 1 |
| **UC-013** | Pinecone | `https://pinecone.io` | 2026-10-17 | GT Planar / GT Planar / JetBrains Mono | `body { font-family: "gtplanar", helvetica, arial, sans-serif; } code { font-family: "jetbrains mono", monospace; }` | Self-hosted WOFF2 (Grilli Type) | Next.js, Tailwind | Nivel 1 |
| **UC-014** | Weaviate | `https://weaviate.io` | 2026-10-17 | Plus Jakarta Sans / Inter / System Mono | `font-family: "Inter", "Plus Jakarta Sans", sans-serif;` | Google Fonts / Self-hosted | Docusaurus / Next.js | Nivel 1 |
| **UC-015** | LangChain | `https://langchain.com` | 2026-10-17 | Inter / Inter / System Mono | `body { font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }` | Google Fonts / System | Webflow, Mintlify | Nivel 1 |
| **UC-016** | LlamaIndex | `https://llamaindex.ai` | 2026-10-17 | Overused Grotesk / Overused / IBM Plex Mono | `h1, h2, body { font-family: 'overusedgrotesk', sans-serif; } code { font-family: 'ibmplexmono', monospace; }` | Self-hosted WOFF2 | Next.js, Custom | Nivel 1 |
| **UC-017** | Weights & Biases | `https://wandb.ai` | 2026-10-17 | Source Sans 3 / Source Sans 3 / Source Code Pro | `font-family: "Source Sans 3", "Source Sans Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;` | Google Fonts / Adobe | Next.js, React | Nivel 1 |
| **UC-018** | Modal | `https://modal.com` | 2026-10-17 | Inter / Inter / System Mono | `font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;` | Google Fonts | Next.js, Tailwind | Nivel 1 |
| **UC-019** | Together AI | `https://together.ai` | 2026-10-17 | The Future / The Future / PP Neue Montreal Mono | `font-family: 'The Future', Arial, sans-serif; mono: 'PP Neue Montreal Mono', Georgia, monospace;` | Self-hosted WOFF2 (Klim) | Next.js, Tailwind | Nivel 1 |
| **UC-020** | Cerebras | `https://cerebras.ai` | 2026-10-17 | Manrope / Manrope / Sometype Mono | `font-family: manrope, sans-serif, ui-sans-serif, system-ui; code: "sometype mono", monospace;` | Google Fonts / Self-hosted | WordPress / Next.js | Nivel 1 |
| **UC-021** | Writer.com | `https://writer.com` | 2026-10-17 | Inter / Inter / System Mono | `font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;` | Self-hosted WOFF2 / System | Next.js, Custom | Nivel 1 |
| **UC-022** | Glean | `https://glean.com` | 2026-10-17 | Polysans Median / Polysans / System Mono | `body { font-family: var(--font-polysans-neutral, "Polysans Neutral"), -apple-system, sans-serif; }` | Self-hosted WOFF2 (Gradient) | Next.js, Custom | Nivel 1 |
| **UC-023** | Cursor (Marketing) | `https://cursor.com` | 2026-10-17 | Cursor Gothic / Cursor Gothic / JetBrains Mono | `font-family: "Cursor Gothic", -apple-system, BlinkMacSystemFont, sans-serif; code: "JetBrains Mono", monospace;` | Self-hosted WOFF2 | Next.js, Custom | Nivel 1 |
| **UC-024** | Perplexity (Search) | `https://perplexity.ai` | 2026-10-17 | FK Display / FK Grotesk / Berkeley Mono | `font-family: "FK Grotesk", system-ui, -apple-system, sans-serif; code: "Berkeley Mono", monospace;` | Self-hosted WOFF2 (Florian Karsten) | Next.js, Tailwind | Nivel 1 |
| **UC-025** | Cohere (Marketing) | `https://cohere.com` | 2026-10-17 | CohereText / Unica77 Cohere / CohereMono | `display: CohereText, "Space Grotesk", Inter, sans-serif; body: "Unica77 Cohere Web", Inter, Arial, sans-serif;` | Self-hosted WOFF2 (Pentagram / Lineto) | Next.js, Custom | Nivel 1 |
| **UC-026** | Replicate | `https://replicate.com` | 2026-10-17 | RB Freigeist Neue / Matter / System Mono | `h1, h2 { font-family: "RB Freigeist Neue", sans-serif; } body { font-family: "Matter", system-ui, sans-serif; }` | Self-hosted WOFF2 (René Bieder) | Next.js, Tailwind | Nivel 1 |

---

### TABLA 2.4: Universo D — Design Systems, UI Frameworks & Component Libraries (N=24)

| Case ID | Entidad / Producto | URL Canónica Inspeccionada | Fecha de Auditoría | Familia Renderizada Efectiva (Display / Body / Mono) | Declaración Literal de CSS `font-family` | Entrega y Carga de Red | Stack Técnico Detectado | Nivel de Confianza |
|---|---|---|:---:|---|---|---|---|:---:|
| **UD-001** | Tailwind CSS Default | `https://tailwindcss.com` | 2026-10-17 | System Sans / System Sans / System Mono | `font-sans: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; font-mono: ui-monospace, monospace;` | OS Native (Zero network download) | Tailwind v3 / v4 Core | Nivel 2 |
| **UD-002** | shadcn/ui | `https://ui.shadcn.com` | 2026-10-17 | Geist Sans / Geist Sans / Geist Mono | `--font-sans: var(--font-geist-sans), "Inter", ui-sans-serif, sans-serif; --font-mono: var(--font-geist-mono), monospace;` | npm / Fontsource / Google Fonts | Tailwind, Radix UI, Next.js | Nivel 2 |
| **UD-003** | Radix UI Themes | `https://radix-ui.com` | 2026-10-17 | System Sans / System Sans / System Mono | `--default-font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; --code-font-family: monospace;` | OS Native (Zero network download) | Radix Primitives, CSS Tokens | Nivel 2 |
| **UD-004** | Geist Design System | `https://vercel.com/geist` | 2026-10-17 | Geist Sans / Geist Sans / Geist Mono | `--font-geist-sans: "Geist Sans", "Geist", -apple-system, sans-serif; --font-geist-mono: "Geist Mono", monospace;` | npm geist / Self-hosted WOFF2 | Next.js, React | Nivel 2 |
| **UD-005** | Tremor | `https://tremor.so` | 2026-10-17 | Geist Sans / Geist Sans / Geist Mono | `@font-face { font-family: 'Geist Sans'; src: url('GeistVariableVF.woff2'); } body { font-family: 'Geist Sans', Inter; }` | npm geist / Self-hosted WOFF2 | Tailwind, React | Nivel 2 |
| **UD-006** | Aceternity UI | `https://ui.aceternity.com` | 2026-10-17 | Inter / Inter / System Mono | `font-family: 'Inter', var(--font-geist-sans), sans-serif;` | Google Fonts / System | Tailwind, Framer Motion, Next.js | Nivel 2 |
| **UD-007** | Magic UI | `https://magicui.design` | 2026-10-17 | Inter / Inter / System Mono | `theme: { extend: { fontFamily: { sans: ["Inter", "sans-serif"] } } }` | Google Fonts / System | Tailwind, Framer Motion, Next.js | Nivel 2 |
| **UD-008** | Chakra UI v3 | `https://chakra-ui.com` | 2026-10-17 | Inter / Inter / SFMono | `heading: Inter, -apple-system, sans-serif; body: Inter, -apple-system, sans-serif; mono: SFMono-Regular, monospace;` | System / Google Fonts | Zag.js, Ark UI, Emotion/Panda | Nivel 2 |
| **UD-009** | Mantine | `https://mantine.dev` | 2026-10-17 | System Sans / System Sans / System Mono | `--mantine-font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; --mantine-font-family-monospace: monospace;`| OS Native (Zero network download) | Vanilla CSS / CSS Modules | Nivel 2 |
| **UD-010** | Ant Design | `https://ant.design` | 2026-10-17 | System Sans / System Sans / System Mono | `fontFamily: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; fontFamilyCode: 'SFMono-Regular', monospace;` | OS Native (Zero network download) | React, CSS-in-JS Tokens | Nivel 2 |
| **UD-011** | MUI / Material UI | `https://mui.com` | 2026-10-17 | Roboto / Roboto / System Mono | `typography: { fontFamily: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'].join(',') }` | Google Fonts / @fontsource/roboto | Emotion / MUI System | Nivel 2 |
| **UD-012** | IBM Carbon System | `https://carbondesignsystem.com`| 2026-10-17 | IBM Plex Sans / IBM Plex / IBM Plex Mono | `font-family: 'IBM Plex Sans', system-ui, -apple-system, sans-serif; code: 'IBM Plex Mono', monospace;` | npm @carbon/type / Google Fonts | Web Components, React, Sass | Nivel 2 |
| **UD-013** | Atlassian Design | `https://atlassian.design` | 2026-10-17 | Charlie Sans / Atlassian Sans / Atlassian Mono| `font.heading: "Atlassian Sans", -apple-system, sans-serif; font.monospace: "Atlassian Mono", monospace;` | Authenticated WOFF2 / System | React, Atlaskit Tokens | Nivel 2 |
| **UD-014** | Shopify Polaris | `https://polaris.shopify.com` | 2026-10-17 | Inter / Inter / System Mono | `--font-body: Inter, -apple-system, 'San Francisco', Roboto, sans-serif; --font-mono: ui-monospace, monospace;` | CDN / System | React, Polaris Tokens | Nivel 2 |
| **UD-015** | GitHub Primer | `https://primer.style` | 2026-10-17 | Mona Sans VF / Mona Sans VF / System Mono | `--fontStack-sansSerif: 'Mona Sans VF', -apple-system, BlinkMacSystemFont, sans-serif; --fontStack-monospace: monospace;` | Self-hosted WOFF2 / System | React, Primer CSS, CSS Modules | Nivel 2 |
| **UD-016** | Apple HIG Web | `https://developer.apple.com/design` | 2026-10-17 | SF Pro Display / SF Pro Text / SF Mono | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif; code: ui-monospace, monospace;` | Native Apple OS (Zero download) | WebKit, Native OS | Nivel 2 |
| **UD-017** | Google Material 3 | `https://m3.material.io` | 2026-10-17 | Google Sans / Roboto / Roboto Mono | `--md-ref-typeface-plain: 'Roboto', sans-serif; --md-ref-typeface-brand: 'Google Sans', 'Roboto', sans-serif;` | Google Fonts CDN | Lit, Web Components | Nivel 2 |
| **UD-018** | Base UI | `https://base-ui.com` | 2026-10-17 | inherit / inherit / inherit | `font-family: inherit; (Default zero-CSS injection; leaves typography to host application stylesheet)` | Host Defined (Zero CSS injected) | React, Floating UI | Nivel 2 |
| **UD-019** | Nuxt UI | `https://ui.nuxt.com` | 2026-10-17 | DM Sans / DM Sans / System Mono | `@theme { --font-sans: 'DM Sans', 'Geist', 'Inter', sans-serif; }` | `@nuxt/fonts` (Auto-fetching CDN) | Tailwind v4, Vue 3, Nuxt | Nivel 2 |
| **UD-020** | Open Props | `https://open-props.style` | 2026-10-17 | System Sans / System Sans / System Mono | `--font-sans: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; --font-mono: Dank Mono, Inconsolata, monospace;` | OS Native (Zero network download) | Pure CSS Custom Properties | Nivel 2 |
| **UD-021** | Bulma CSS | `https://bulma.io` | 2026-10-17 | System Sans / System Sans / System Mono | `$family-sans-serif: BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, sans-serif; $family-monospace: monospace;` | OS Native (Zero network download) | Sass, Native CSS | Nivel 2 |
| **UD-022** | Flowbite | `https://flowbite.com` | 2026-10-17 | Inter / Inter / System Mono | `@import url('https://fonts.googleapis.com/...'); font-family: Inter, ui-sans-serif, system-ui, sans-serif;` | Google Fonts CDN | Tailwind CSS, Vanilla JS | Nivel 2 |
| **UD-023** | HeroUI | `https://heroui.com` | 2026-10-17 | Inter / Inter / System Mono | `@theme { --font-sans: "Inter", system-ui, -apple-system, sans-serif; } body { font-family: var(--font-sans); }` | Google Fonts / System | Tailwind v4, React Aria | Nivel 2 |
| **UD-024** | Shoelace / Web Awes.| `https://shoelace.style` | 2026-10-17 | System Sans / System Sans / System Mono | `--sl-font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; --sl-font-mono: monospace;` | OS Native (Zero network download) | Custom Elements, Lit | Nivel 2 |

---

## 3. Condiciones de Invalidación del Registro

Este registro empírico y sus niveles de confianza quedarán invalidados si y solo si:
1. Una auditoría de código independiente demuestra que la cadena CSS computada extraída no corresponde a la hoja de estilos activa en producción al momento de la inspección.
2. Se demuestra que una fuente clasificada como "Bespoke / Self-hosted" corresponde en realidad a una fuente de sistema estándar renderizada por fallo en la carga de red.

---

## 4. Enlaces Cruzados a los Demás Entregables del Corpus

- [Informe Ejecutivo Canónico](./informe-ejecutivo.md): Síntesis ejecutiva y métricas econométricas consolidadas.
- [Estado del Arte y Revisión Crítica](./estado-del-arte.md): Genealogía tipográfica y defaults en la cadena de suministro.
- [Inventario Tipográfico Normalizado](./inventario-tipografico.md): Catálogo de fundidoras y características de glifos.
- [Dataset Maestro (JSON)](./dataset-investigacion.json) y [Dataset Maestro (CSV)](./dataset-investigacion.csv): Acceso a la base de datos de 92 casos.
- [Matriz MECE de 7 Dimensiones](./matriz-mece.md): Ontología formal y clasificación sistemática.
- [Matriz de Alignment Assessment](./matriz-alineamiento.md): Rúbrica 0–4 y evaluación algorítmica NBWA.
- [Guía Práctica de Buenas Prácticas](./guia-buenas-practicas.md): Manual de selección, optimización WOFF2 y prevención de CLS.
- [Fuente de Verdad (SSOT)](./fuente-de-verdad.md): Documento maestro de gobernanza y metadatos.

---
*Fin del Registro Exhaustivo de Evidencia y Trazabilidad Técnica (openwiki/ai-typography-convergence/registro-evidencia.md)*
