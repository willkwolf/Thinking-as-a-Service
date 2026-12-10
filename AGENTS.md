# AGENTS.md — Autonomous Agent & Contributor Governance Manual
**Repository**: `Thinking-as-a-Service`  
**Version**: 2.0.0  
**Last Updated**: 2026-09-17  
**Scope**: Governance, baseline matrix, modification boundaries, canonical workflows, and Definition of Done.

---

## 1. PURPOSE & APPLICABILITY

This document establishes the mandatory architectural governance framework for **all autonomous agents and human engineers** contributing to the `Thinking-as-a-Service` codebase. 

Every agent operating within this repository must adhere to the rules, boundaries, and verification protocols defined herein. **Zero implicit knowledge is assumed**: any behavior not explicitly documented here or in `ARCHITECTURE.md` is considered non-canonical.

<!-- OPENWIKI:START -->

## OpenWiki (Internal Knowledge Base)

This workspace contains an internal `openwiki/` evidence index for local agents and contributors (untracked in public git). It provides just-in-time context for domain methodology, architectural decisions, and product execution horizons:

### Business Logic & Delivery Governance (Canonical — TAS-BIZ-DELIVERY-001)
- Documentation Register: `openwiki/documentation-register.md`
- Business Model & Offer: `openwiki/business-model-and-offer.md`
- Delivery Governance: `openwiki/delivery-governance.md`
- Delivery Units Specification: `openwiki/delivery-units.md`
- Delivery Cost Model: `openwiki/delivery-cost-model.md` (RESTRICTED)
- Capacity Allocation: `openwiki/capacity-allocation.md` (RESTRICTED)
- Fieldwork & Evidence Protocol: `openwiki/fieldwork-and-evidence-protocol.md`
- Commercial Contracting: `openwiki/commercial-contracting.md`
- ISQDM Diagnostic Module: `openwiki/isqdm-diagnostic-module.md`

### Methodology & Architecture
- Architecture & Lifecycles: `openwiki/architecture.md`
- Systems Methodology & CEMSTWO: `openwiki/methodology-cemstwo.md`
- Content SSOT & i18n: `openwiki/content-and-i18n.md`

### Strategy & Market
- Strategic Audit & Defensibility: `openwiki/strategic-audit.md`
- 2026 Market Benchmarks: `openwiki/market-evidence-2026.md`
- Execution Horizon & Productization: `openwiki/execution-horizon-aligned.md`

### Quality & Testing
- Deterministic Testing & Quality Gate: `openwiki/testing-and-qa.md`

### Design & Frontend
- Design Tokens & Anti-Slop: `openwiki/frontend-design-system.md`

Treat source code and tests as authoritative. The `openwiki/` directory is maintained locally for internal consultation.

<!-- OPENWIKI:END -->

---

## 2. REPOSITORY BASELINE MATRIX

The technical foundation of this repository is strictly versioned and constrained as follows:

| Dimension | Specification | Reference / Source |
|---|---|---|
| **Core Framework** | React 19.1.0 (`react`, `react-dom`) | `package.json` |
| **Language / Type Engine** | TypeScript ~5.8.2 (`strict: true`, ES2022 target, `react-jsx`) | `tsconfig.json`, `tsconfig.app.json` |
| **Build Bundler** | Vite ^6.2.3 via `@vitejs/plugin-react` ^4.3.4 | `vite.config.ts` |
| **Styling Architecture** | 100% Native CSS Custom Variables (BEM naming convention) | `src/styles/tokens.css`, `src/styles/global.css` |
| **Design Language** | "Crema Editorial / Industrial Luxury" (Warm cream palette) | `src/styles/tokens.css` (`--bg: #f7f6f2`, `--ink: #121614`) |
| **Typography Hierarchy** | Display: `'Fraunces'` \| Body: `'Sora'`, `'Plus Jakarta Sans'` \| Telemetry: `'IBM Plex Mono'` | `src/styles/tokens.css:20-22` |
| **Prohibited Dependencies** | **Zero Tailwind CSS** (do not install utility classes) \| **Zero Lucide Icons** (use inline SVG) | Baseline Audit |
| **Data Visualization** | D3.js ^7.9.0 (`useD3Background.ts`, `CemstwoGraph.tsx`) | `src/components/ui/CemstwoGraph.tsx` |
| **Animation Library** | Framer Motion ^12.6.3 (`Reveal.tsx`) | `src/components/ui/Reveal.tsx` |
| **Asset Pipeline** | `sync-assets.mjs` mirrors `Assets/` into `public/Assets/` before dev/build | `scripts/sync-assets.mjs` |
| **Hosting Target** | GitHub Pages SPA under sub-path `/Thinking-as-a-Service/` | `vite.config.ts`, `.github/workflows/deploy-pages.yml` |
| **Testing Architecture** | **Vibium** (Primary BiDi W3C WebDriver) + Isolated Playwright (Fallback) | `tests/e2e/`, `pyproject.toml` |
| **Python Runtime (Tests)** | Python >= 3.13 via `.venv` / `uv` | `pyproject.toml`, `.python-version` |

---

## 3. CANONICAL COMMAND MATRIX

Agents must execute tasks using only these canonical scripts. No ad-hoc, untracked commands are permitted in automation pipelines.

| Canonical Command | Execution Target | Purpose / Expected Output |
|---|---|---|
| `npm run sync-assets` | `node scripts/sync-assets.mjs` | Synchronizes raw media from `Assets/` to `public/Assets/`. Automatically executed prior to `dev` and `build`. |
| `npm run dev` | `npm run sync-assets && vite` | Launches local development server at `http://localhost:5173/Thinking-as-a-Service/` with Fast Refresh enabled. |
| `npm run build` | `npm run sync-assets && tsc -p tsconfig.app.json --noEmit && vite build` | Full production compilation: syncs assets, executes strict TypeScript typecheck, and bundles SPA into `dist/`. **Must exit with code 0**. |
| `npm run lint` | `tsc --noEmit` | Strict typecheck across all project files including tests and configs. **Must exit with code 0 and 0 errors**. |
| `npm run preview` | `vite preview` | Serves compiled production bundle from `dist/` on `http://localhost:4173/Thinking-as-a-Service/`. |
| `npm test` | `npm run test:vibium` | Executes the primary deterministic E2E test suite via Vibium. |
| `npm run test:vibium` | `.venv\Scripts\pytest.exe tests/e2e/test_landing_vibium.py` | Runs primary UI and behavioral regression tests using Vibium (W3C BiDi protocol). |
| `npm run test:playwright` | `.venv\Scripts\pytest.exe tests/e2e/test_landing_fallback.py` | Runs isolated Playwright fallback tests for explicitly justified browser engine edge cases. |
| `npm run test:gate` | `npm run lint && npm run build && npm test` | Mandatory 3-tier regression gate. All three stages must pass sequentially with exit code 0 before code merge. |

---

## 4. SINGLE SOURCE OF TRUTH (SSOT) & CONTENT GOVERNANCE

### 4.1 The Active Content Store: `src/content/site.ts`
All user-facing copy, section metadata, pricing tiers, and interactive element labels belong **exclusively** in:
```
src/content/site.ts
```
- **Bilingual Structure**: Contains `siteContent.es` (Spanish, default) and `siteContent.en` (English).
- **Consuming Hooks**: Subscribed to by `src/hooks/useI18n.ts`, which injects localized content throughout the React component tree.
- **Type Definitions**: Exports canonical interfaces: `Locale`, `IcebergLayerId`, `IcebergLayer`, `CemstwoNode`, `SimplicityArchetype`, `PlaybookItem`.
- **UI Copy**: Includes floating CTA text (`siteContent.es.ui.floatingCta`), hero headlines, video duration metadata (`07:36`), and pricing options.

### 4.2 Inactive & Dead Files Notice (STRICT PROHIBITION)
The following files are **dead legacy code** with zero active imports in the build graph:
- ❌ `src/content/complexity.ts` (168 lines, 0 incoming imports) — **DO NOT MODIFY**.
- ❌ `src/content/playbook.ts` (109 lines, 0 incoming imports) — **DO NOT MODIFY**.

> **CRITICAL WARNING FOR AGENTS**: Editing `complexity.ts` or `playbook.ts` will produce **ZERO changes** in the running application and in `dist/`. Any task instructing changes to site copy, frameworks, or playbooks must target `src/content/site.ts`.

### 4.3 Ancillary Content Files
- `src/content/iceberg.ts`: Referenced only by `useIcebergDepth.ts` for structural layer ID arrays. User-facing labels must remain in sync with `site.ts`.

---

## 5. MODIFICATION BOUNDARIES & IMPLICIT KNOWLEDGE ELIMINATION

### 5.1 Directory Ownership & Permissions Matrix

```
c:\Dev\Kumu-Service\
├── src/                          # [READ/WRITE] Core application source code
│   ├── components/layout/        # Layout elements (IcebergProgressMobile, FloatingCta)
│   ├── components/sections/      # 8 Iceberg layers (HeroSurface, DiagnosisLayer, etc.)
│   ├── components/ui/            # UI components (CemstwoGraph, KumuEmbed, Reveal, etc.)
│   ├── content/site.ts           # [READ/WRITE] Sole content store
│   ├── hooks/                    # Custom React hooks (useI18n, useIcebergDepth, etc.)
│   └── styles/                   # Global tokens and CSS
├── tests/                        # [READ/WRITE] Vibium & Playwright test suites
├── docs/                         # [READ/WRITE] Architectural ADRs and taxonomy specifications
├── AGENTS.md                     # [GOVERNANCE] This document
├── ARCHITECTURE.md               # [ARCH] System architecture documentation
├── FRONTEND.md                   # [DESIGN] Frontend design tokens and layout guide
├── dist/                         # [READ-ONLY] Bundler build output. NEVER EDIT MANUALLY.
├── public/Assets/                # [READ-ONLY] Mirrored assets. Edit in root Assets/ only.
├── legacy/                       # [READ-ONLY] Dead v1 artifacts. Do not import.
├── css/                          # [READ-ONLY] Dead v1 CSS. Do not import.
├── js/                           # [READ-ONLY] Dead v1 JS. Do not import.
├── .github/                      # [RESTRICTED] CI/CD workflows. Requires human sign-off.
└── .agents/                      # [METADATA ONLY] Agent scratchpad. NEVER put source/tests here.
```

### 5.2 Elimination of Implicit Knowledge (Known Gotchas)

1. **Sub-path Hosting (`/Thinking-as-a-Service/`)**:
   - The Vite config uses `base: '/Thinking-as-a-Service/'`.
   - Never use absolute root paths (e.g., `<img src="/Assets/image.png">`).
   - Always use relative paths or `import.meta.env.BASE_URL` (e.g., `${import.meta.env.BASE_URL}Assets/image.png`).

2. **Floating CTA Mount (`FloatingCta.tsx`)**:
   - The WhatsApp floating button (`#floating-cta`) must always be mounted in `src/App.tsx`.
   - It activates dynamically when the user scrolls past 45% of the viewport height (`window.scrollY > window.innerHeight * 0.45`).

3. **React-D3 Boundary (`CemstwoGraph.tsx`)**:
   - React manages container refs and state (`selectedId`).
   - D3 imperatively manipulates SVG geometry inside `useEffect`.
   - Never allow React to reconcile inner DOM nodes created by D3, and never allow D3 to mutate React-managed DOM nodes.

4. **Responsive Strategy & Embed Protection (768px Breakpoint)**:
   - On screens `<= 768px`, `IcebergProgressMobile` activates for drawer wayfinding.
   - Heavy Kumu iframes are unmounted and replaced with `MobileKumuFallback` cards to prevent mobile browser memory exhaustion.

5. **Color Mode Standard**:
   - The application is standardized on the "Crema Editorial" day palette (`--bg: #f7f6f2`, `--ink: #121614`).
   - `useThemeMode.ts` defaults to `'day'`.

---

## 6. DEFINITION OF DONE (DoD) & EVIDENCE EXPECTATIONS

An agent or contributor may mark a task or pull request as complete **only** when all of the following criteria are satisfied:

### 6.1 Objective Verification Criteria
1. **Compilation Check**: `npm run build` exits with code 0 and produces a clean `dist/` bundle without warnings or errors.
2. **Type Safety**: `npm run lint` (`tsc --noEmit`) passes with 0 diagnostics.
3. **Behavioral Integrity**:
   - Hero section renders headline: `"Deje de automatizar el caos. Automatice el margen."`
   - Floating CTA (`#floating-cta`) renders in DOM and gains `.visible` on scroll >= 45% viewport height.
   - Video player in `#iceberg-evidence` displays duration `07:36`.
   - CEMSTWO graph renders 7 interactive nodes; clicking or hovering updates the detail card.
   - Executive advisor card (`.signal-lead #equipo`) renders Dr. Andrés López Astudillo.
   - Pricing calculator toggles between USA, Canada, and LATAM tiers with correct dynamic pricing.
   - Kumu section displays iframes on desktop (>768px) and fallback cards on mobile (<=768px).
4. **Regression Gate**: `npm run test:gate` completes cleanly.
5. **No Pollution**: No files placed in `dist/`, `.agents/`, or legacy directories.

### 6.2 Evidence Delivery Requirements
All task completion reports must provide:
- Exact CLI command strings executed and verbatim exit codes.
- Line-numbered code citations for all changes.
- Logical rationale explaining why the change is minimal, correct, and non-breaking.

---

## 7. THE 10 ONBOARDING QUESTIONS — QUICK REFERENCE

Incoming agents can immediately understand repository structure using this quick reference:

| # | Question | Verified Answer & Key References |
|---|---|---|
| **Q1** | **¿Cuál es el propósito del repositorio y a qué usuario final sirve?** | Landing page de consultoría estratégica C-Suite de alto impacto. Cubre paquetes estratégicos integrales ($28,500–$98,000 USD en `site.ts:377-444`) y diagnósticos/playbooks de entrada ($7,500–$37,000 USD). Ayuda a líderes empresariales (CEOs, COOs, VPs) a diagnosticar y reducir la complejidad sistémica antes de automatizar con IA. (`README.md`, `src/content/site.ts:46-84, 377-444`). |
| **Q2** | **¿Cuál es el único Source of Truth para el contenido y textos del sitio?** | `src/content/site.ts`. Contiene todos los textos en español e inglés. Archivos como `complexity.ts` y `playbook.ts` son legados sin uso (0 imports). |
| **Q3** | **¿Cuáles son los comandos canónicos para compilar, verificar tipos y ejecutar?** | Dev: `npm run dev` \| Build: `npm run build` \| Lint: `npm run lint` \| Test: `npm test` (`npm run test:vibium`) \| Gate: `npm run test:gate`. |
| **Q4** | **¿Cuáles son las fronteras de modificación permitidas para agentes autónomos?** | Permitido: `src/`, `tests/`, `docs/`, `AGENTS.md`, `ARCHITECTURE.md`, `FRONTEND.md`. Prohibido: `dist/`, `public/Assets/`, `legacy/`, `css/`, `js/`, `.github/`. |
| **Q5** | **¿Cómo fluyen los datos y cómo se sincroniza el estado en la aplicación?** | Flujo unidireccional React sin librerías externas. `useI18n` provee copys; `useIcebergDepth` coordina navegación por IntersectionObserver; `CemstwoGraph` maneja estado local de nodos. |
| **Q6** | **¿Por qué existen directorios `css/`, `js/` y `legacy/index.static.html`?** | Residuos históricos de la versión estática v1 pre-migración a React 19. No están referenciados en ningún bundle y no deben modificarse. |
| **Q7** | **¿Cómo interactúan React y D3 en los componentes interactivos?** | React gestiona el ciclo de vida del contenedor SVG (`ref`) y estado; D3 ejecuta cálculos geométricos e interpolaciones de forma imperativa en `useEffect`. No hay reconciliación VDOM en los nodos D3. |
| **Q8** | **¿Cuál es la estrategia para responsive design y accesibilidad?** | Breakpoint en 768px. En pantallas pequeñas el menú móvil `IcebergProgressMobile` permite navegar entre capas, y los iframes de Kumu se reemplazan por `MobileKumuFallback` para evitar sobrecarga de memoria. Soporta `prefers-reduced-motion`. |
| **Q9** | **¿Cuál es la Definition of Done (DoD) y qué evidencia se requiere?** | Build limpio (`npm run build`), cero errores de tipos (`npm run lint`), suite de tests pasando (`npm test`), y evidencia verificable en handoff report. |
| **Q10** | **¿Cómo y dónde se despliega la aplicación y qué restricciones existen?** | GitHub Pages mediante `.github/workflows/deploy-pages.yml` en la ruta `/Thinking-as-a-Service/`. Todos los assets deben utilizar rutas relativas o `import.meta.env.BASE_URL`. |

---

## 8. GOBERNANZA DE POSICIONAMIENTO EJECUTIVO Y HIGH-TICKET (C-SUITE & BOARD ADVISORY)

Para toda iteración, componente o ajuste en la interfaz de `Thinking-as-a-Service`, los agentes y desarrolladores deben aplicar obligatoriamente los siguientes estándares de discreción, rigor conceptual y posicionamiento High-Ticket:

### 8.1 Principios de Sobriedad y Discreción
- **Naturaleza del Servicio:** Consultoría estratégica C-Suite de alto impacto ($28,500 – $98,000+ USD). No es un producto transaccional de bajo ticket ni un software SaaS de auto-servicio.
- **Cero Tácticas Direct-Response / Low-Ticket:** Prohibido el uso de tácticas agresivas de venta directa (chips de "En activo · Q4 2026", falsas alertas de escasez o plazas limitadas, cintas de garantía de retracto de tipo infoproducto, o banners de cierre de urgencia).
- **Tratamiento del Tiempo (~14 días):** Los 14 días se presentan con sobriedad como un sprint estructurado indicativo (~14 días) para una Radiografía de Complejidad, sin sobrepromesas ni afirmaciones hiperbólicas de erradicación instantánea.
- **Simulador de Exposición como Modelo Aproximado:** El explorador/simulador de complejidad es una referencia indicativa basada en modelos de literatura [GSI/Warwick], nunca un compromiso o garantía contractual.
- **Reserva y Rigor Conceptual:** Todo texto debe mantener el tono analítico, editorial y mesurado propio de una firma de asesoría a directores generales, juntas directivas y comités de inversión.

### 8.2 Arquitectura Canónica de las 8 Capas del Iceberg
La narrativa del sitio fluye exclusivamente a través de las 8 capas canónicas del Iceberg:
1. **Superficie (`HeroSurface`):** Visión ejecutiva, contraste de ruido vs. margen, prueba sintética sin artificios de urgencia.
2. **Diagnóstico (`DiagnosisLayer`):** Falla estructural externa/interna y explorador indicativo de exposición sistémica.
3. **Evidencia (`EvidenceLayer`):** Video documental (07:36) y mapeo de realidades.
4. **Fórmula (`FormulaLayer`):** Definición matemática de complejidad y matriz de simplicidad operativa.
5. **Redes (`CemstwoLayer`):** Ciencia de redes CEMSTWO con grafo interactivo D3.js de 7 dimensiones.
6. **Estrategia (`SignalLayer`):** Liderazgo doctoral (Dr. Andrés López Astudillo, PhD) y Playbook de simplificación.
7. **Propuesta (`ProposalLayer`):** Estructura comercial Land & Expand, paquetes de alcance cerrado ISO 30401 y benchmark de procurement.
8. **Profundidad (`DepthLayer`):** Casos de estudio en Kumu, marco de gobernanza y cierre reflexivo.

### 8.3 Mandatos de Calidad: Do's y Don'ts
- **DO: Tono Editorial de Lujo Industrial:** Tipografía cuidada, paleta Crema Editorial, espacios generosos y micro-interacciones suaves.
- **DO: Claridad Conceptual y Respaldo:** Métricas referenciadas (Warwick/GSI, MIT/BCG), estándar ontológico ISO 30401.
- **DO: Transparencia en Precios:** Inversión de alcance cerrado claramente visible y justificada por artefactos de conocimiento.
- **DON'T: Módulos de Conversión Agresiva:** Prohibido reintroducir filtros de audiencia tipo infoproducto, banners de urgencia o FAQs de objeciones comerciales masivas.
- **DON'T: Sobrepromesas:** Prohibido garantizar resultados mágicos, cero fricción instantánea o declaraciones comerciales desmedidas.
- **DON'T: Suciedad en la Gobernanza:** Mantener la documentación y el código sincronizados con el modelo canónico del Iceberg.

---

## 9. ANTI-SLOP DESIGN POLICY

### 9.1 Objective
Prevent generic, statistically average visual output from AI-generated websites. Preserve product identity, visual distinction, functional clarity, accessibility, and credibility.

### 9.2 Mandatory Constraints
1. **No Default SaaS Aesthetics:** Do not apply default SaaS aesthetics without an explicit design rationale.
2. **No AI Cliché Combos:** Do not combine multiple recognizable AI-design clichés in the same page.
3. **No Neon / Purple Gradients / Bento Slop:** Do not default to purple gradients, glassmorphism, radial orbs, neon accents, generic bento grids, or three identical feature cards.
4. **Purpose-Driven Typography:** Do not select Inter, Geist, Space Grotesk, or any typeface merely because it is common in AI-generated interfaces. Select typography based on brand, audience, language, readability, and hierarchy.
5. **No Icon Filler:** Do not use Lucide, emojis, checkmarks, or decorative icons as automatic substitutes for meaningful visual communication.
6. **Zero Fabrication:** Do not fabricate testimonials, customer logos, metrics, product interfaces, or demonstrations.
7. **Authentic Copywriting:** Do not invent pricing tiers or use generic marketing copy, repetitive em dashes, or the formula "It's not X, it's Y" as a default writing pattern.
8. **Functional Motion & Styling:** Do not add decorative animations, hover effects, shadows, colored stripes, or rounded corners without a functional or art-direction rationale.
9. **Complete State Coverage:** Do not omit loading, skeleton, empty, error, success, validation, focus, or responsive states when required by the product.
10. **Legal & Compliance Integrity:** Do not omit applicable privacy policies, terms of service, consent mechanisms, or other required disclosures.
11. **Reality Testing Beyond Screenshots:** Do not optimize for screenshots alone. Verify actual interactions, responsive layouts, accessibility, and real product content.

### 9.3 Design Requirements
- Establish a product-specific visual direction before implementation.
- Define typography, palette, spacing, radii, borders, elevation, iconography, and motion rules.
- Use real product assets and evidence wherever available.
- Vary layout according to information hierarchy, not decorative novelty.
- Preserve recognizable brand characteristics across all routes and states.
- Use semantic HTML, keyboard-accessible controls, sufficient contrast, and reduced-motion support.

### 9.4 Exception Protocol
A prohibited pattern may be retained only when:
(a) the design brief or product behavior justifies it;
(b) its use is consistent with the established design system; and
(c) it does not introduce usability, accessibility, credibility, or performance regressions.

### 9.5 Final Review Gate
Before delivery:
- Identify every remaining anti-pattern.
- Explain its purpose or replace it.
- Verify that no evidence, product behavior, or customer claim was fabricated.
- Test primary interactions and relevant responsive states.
- Compare the result against the actual product brief and visual references.

*Passing the checklist is necessary but not sufficient. The final interface must communicate a specific product identity rather than merely avoid familiar AI aesthetics.*

---

*This document is authoritative. Any modifications to this governance standard require explicit approval and alignment with `ARCHITECTURE.md`.*

