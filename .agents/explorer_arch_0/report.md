# IN-DEPTH ARCHITECTURAL SURVEY & BASELINE AUDIT
**Repository**: `Thinking-as-a-Service` (`c:\Dev\Kumu-Service`)  
**Investigator**: Software Architect Explorer (`explorer_arch_0`)  
**Target Requirements**: R1 (Baseline Audit & Agent Governance), R3 (Stack Evaluation & Decision), R5 (Architectural Model ANTES → AHORA → JUSTIFICACIÓN & 10 Onboarding Questions)  
**Date**: 2026-09-17  

---

## EXECUTIVE SUMMARY

A rigorous, read-only architectural investigation was conducted across the `Thinking-as-a-Service` repository. The codebase has undergone a partial migration from a legacy static site (v1) to a modern SPA built with **React 19.1.0, TypeScript 5.8.2, and Vite 6.2.3**. 

While the application builds cleanly into `dist/` (`index.html`, 437 KB unminified JS bundle, 38 KB CSS bundle), the audit identified **four critical structural defects and governance blind spots**:
1. **Unmounted Floating CTA (`FloatingCta.tsx`)**: The component `FloatingCta.tsx` (rendering `#floating-cta`) exists in the repository and is targeted by E2E tests, but it is **never imported or mounted in `App.tsx`**.
2. **Severely Divergent E2E Test Suite (`tests/e2e/test_landing.py`)**: The existing Playwright tests reflect v1 expectations that fail on the v2 React 19 app (e.g., looking for `.team-member` [0 found, replaced by single advisor card], looking for `"ruido"` in `h1` [h1 is now `"Deje de automatizar el caos. Automatice el margen."`], and looking for `#floating-cta` [unmounted]).
3. **Dead Code & Contradictory Content Sources**: `src/content/complexity.ts` and `src/content/playbook.ts` are 100% unreferenced dead files, yet `FRONTEND.md` designates them as "Contenido editable". The true runtime source of truth is `src/content/site.ts`.
4. **Phantom Dark Mode ("Rest Mode")**: Documented in `FRONTEND.md` as automatic time-based dark mode, `useThemeMode.ts` is actually hardcoded to `'day'`, and `tokens.css` defines identical light color values under `[data-time-mode='rest']`.

Below is the structured evidence chain and analysis addressing R1, R3, and R5 in full detail.

---

## 1. REPOSITORY BASELINE MAPPING (R1)

### 1.1 Technology Stack & Core Runtimes
- **Framework**: React 19.1.0 (`react`, `react-dom`)
- **Language / Typing**: TypeScript ~5.8.2, configured in `tsconfig.json` with project references to `tsconfig.app.json` (ES2022 target, `react-jsx`, `strict: true`, `noUncheckedSideEffectImports: true`) and `tsconfig.node.json`.
- **Build Bundler**: Vite ^6.2.3 using `@vitejs/plugin-react` ^4.3.4.
- **Node.js Environment**: Node.js 22 specified in GitHub Actions CI (`.github/workflows/deploy-pages.yml:25`).
- **Python Runtime (Testing)**: Python >=3.13 (`pyproject.toml`, `.python-version`: 3.13) with `uv.lock`.

### 1.2 Dependency Inventory
#### Production Dependencies (`package.json` lines 13-18):
| Package | Version | Purpose | Observations |
|---|---|---|---|
| `react` | `^19.1.0` | UI Library | Modern React 19 architecture |
| `react-dom` | `^19.1.0` | DOM Renderer | Client rendering via `createRoot` |
| `d3` | `^7.9.0` | Data Visualization | **Monolithic import**: Bundles entire D3 library; only used in 2 files (`useD3Background.ts`, `CemstwoGraph.tsx`). |
| `framer-motion` | `^12.6.3` | Animation Library | **Underutilized**: Only imported in `src/components/ui/Reveal.tsx` for a simple fade/translate animation. |

#### Development Dependencies (`package.json` lines 19-26):
| Package | Version | Purpose |
|---|---|---|
| `@types/d3` | `^7.4.3` | TypeScript definitions for D3 |
| `@types/react` | `^19.1.0` | React 19 type declarations |
| `@types/react-dom` | `^19.1.0` | ReactDOM type declarations |
| `@vitejs/plugin-react` | `^4.3.4` | Vite React fast refresh plugin |
| `typescript` | `~5.8.2` | TypeScript compiler |
| `vite` | `^6.2.3` | Development server and bundler |

#### Python E2E Testing Dependencies (`pyproject.toml` lines 7-11):
| Package | Version | Purpose |
|---|---|---|
| `playwright` | `>=1.58.0` | Browser automation engine |
| `pytest` | `>=9.0.3` | Python test runner |
| `pytest-playwright` | `>=0.7.2` | Playwright plugin for pytest |

#### Absent Dependencies (Confirmed via Grep):
- **Tailwind CSS**: Zero references in `package.json`, CSS, or TSX. Styling uses vanilla CSS custom properties (`var(--...)`) with BEM conventions.
- **Lucide Icons**: Zero references. Icons are custom inline SVGs (e.g. Hero journey SVG, Tarot sword SVG, CEMSTWO graph) or Unicode/emoji characters.

### 1.3 Canonical Scripts & Tooling
- `npm run sync-assets`: Executes `node scripts/sync-assets.mjs`, copying `Assets/` into `public/Assets/`.
- `npm run dev`: Executes `npm run sync-assets && vite`. Launches local dev server on `http://localhost:5173/Thinking-as-a-Service/`.
- `npm run build`: Executes `npm run sync-assets && tsc -p tsconfig.app.json --noEmit && vite build`.
- `npm run preview`: Executes `vite preview`. Serves production bundle on port 4173.
- `npm run lint`: Executes `tsc --noEmit`. **Note: No linter (ESLint / Biome / Oxlint) is configured**. Only compiler typechecking runs.

### 1.4 Directory Topology & Asset Analysis
```
c:\Dev\Kumu-Service\
├── .agents/                      # Multi-agent collaboration workspaces
├── .github/workflows/            # CI/CD: deploy-pages.yml (builds on node 22, deploys to GitHub Pages)
├── Assets/                       # Raw heavy media (Videos: 44.8MB, 8.8MB; Team photos: ~2.4MB)
├── css/                          # [LEGACY v1] styles.css (19.1 KB) - UNUSED in v2
├── dist/                         # Vite build output:
│   ├── Assets/
│   │   ├── index-C7z2_Vc7.css    # 37.9 KB bundled styles
│   │   ├── index-oGYsMuq2.js     # 436.9 KB bundled JavaScript
│   │   └── [media & images]      # Synced static files
│   ├── index.html                # Transformed SPA entry point (base /Thinking-as-a-Service/)
│   └── .nojekyll                 # Bypass Jekyll on GitHub Pages
├── js/                           # [LEGACY v1] data.js (1KB), main.js (7.5KB) - UNUSED in v2
├── legacy/                       # [LEGACY v1] index.static.html (161B)
├── public/                       # Vite public directory: Assets/ (duplicated from root Assets/), logos/
├── scripts/                      # sync-assets.mjs (file sync utility)
├── src/                          # TypeScript / React 19 source code:
│   ├── components/
│   │   ├── layout/               # FloatingCta, IcebergProgress, IcebergProgressMobile
│   │   ├── sections/             # 8 Iceberg layers (HeroSurface, DiagnosisLayer, EvidenceLayer, etc.)
│   │   └── ui/                   # CemstwoGraph, KumuEmbed, LogoCarousel, PlaybookCards, Reveal, etc.
│   ├── content/                  # site.ts (active), iceberg.ts (partial), complexity.ts (dead), playbook.ts (dead)
│   ├── hooks/                    # useD3Background, useI18n, useIcebergDepth, useReveal, useThemeMode
│   ├── styles/                   # global.css (365 lines), tokens.css (70 lines)
│   ├── App.tsx                   # Root component assembling layout and sections
│   └── main.tsx                  # StrictMode createRoot bootstrap
├── tests/
│   └── e2e/test_landing.py       # Python Playwright test suite (7 test cases)
├── index.html                    # Root template
├── package.json                  # Node project manifest
├── pyproject.toml                # Python project manifest
└── vite.config.ts                # Vite config (base: '/Thinking-as-a-Service/')
```

---

## 2. ARCHITECTURE, MODULARITY & STATE MANAGEMENT INSPECTION (R1, R5)

### 2.1 The 8-Layer Iceberg Architectural Paradigm
The application presents an executive strategic consulting narrative organized as an "Iceberg Model". Navigation dynamically tracks viewport depth via `useIcebergDepth`:

```
Depth 0: Surface    (#iceberg-surface)   -> HeroSurface (Chaotic noise vs. Simplicity, RiskPanel, Hero SVG)
Depth 1: Diagnosis  (#iceberg-diagnosis) -> DiagnosisLayer (External vs. Internal Complexity, EBITDA drain)
Depth 2: Evidence   (#iceberg-evidence)  -> EvidenceLayer (Visual Mapping Video module, 07:36 duration)
Depth 3: Formula    (#iceberg-formula)   -> FormulaLayer (Complexity formula, Tipping point, SimplicityMatrix)
Depth 4: CEMSTWO    (#iceberg-cemstwo)   -> CemstwoLayer (Interactive D3 network graph & active node detail)
Depth 5: Signal     (#iceberg-signal)    -> SignalLayer (Simplicity pillars, Executive advisor card, Playbook)
Depth 6: Proposal   (#iceberg-proposal)  -> ProposalLayer (Interactive pricing calculator: USA/Canada/LATAM)
Depth 7: Depth      (#iceberg-depth)     -> DepthLayer (Kumu interactive embeds / mobile fallback + Footer)
```

### 2.2 Component Modularity & Design System
- **Styling Strategy**: Component-scoped CSS files co-located with TSX (`CemstwoGraph.css`, `FloatingCta.css`, `EvidenceLayer.css`, etc.), importing CSS custom variables defined in `tokens.css`.
- **Typography Tokens**:
  - Display: `'Fraunces'` serif for high-contrast executive headings.
  - Body: `'Sora'` for high-legibility interface copy.
  - Telemetry / Monospace: `'IBM Plex Mono'` for audit metadata and status indicators.
- **Micro-Interactions**:
  - `Reveal.tsx`: Wraps sections with `framer-motion` `motion.div` triggered via IntersectionObserver (`useReveal.ts`).
  - `useD3Background.ts`: Runs an autonomous particle network simulation on an HTML5 canvas/SVG container in the background (`#d3-canvas-container`) respecting `prefers-reduced-motion`.

### 2.3 State Management & Data Flow
- **Architecture**: Pure React state (`useState`, `useCallback`, `useEffect`) and custom hooks. Zero external state management libraries (no Redux, Zustand, or React Context).
- **Localization Hook (`useI18n`)**:
  - Resolves locale (`'es'` | `'en'`) dynamically using `navigator.language` via `resolveLocale()`.
  - Subscribes to `window.addEventListener('languagechange')`.
  - Automatically updates `<html lang>`, `<title>`, and `<meta name="description">`.
- **Depth Observer Hook (`useIcebergDepth`)**:
  - Queries DOM elements `#iceberg-${layer.id}`.
  - Instantiates an `IntersectionObserver` with multiple thresholds and a focal point at `window.innerHeight * 0.35` to determine `activeLayer`.
- **Interactive Graphs (`CemstwoGraph`)**:
  - Manages `selectedId` ('C' | 'E' | 'M' | 'S' | 'T' | 'W' | 'O').
  - Separates static graph mounting (D3 enter/append) from dynamic state updates (class toggling without tearing down SVG DOM).

---

## 3. DEFECT AUDIT & IMPLICIT KNOWLEDGE IDENTIFICATION

### Defect 1: Unmounted Floating CTA Component (`FloatingCta.tsx`)
- **Observation**: `src/components/layout/FloatingCta.tsx` defines `<a id="floating-cta">`, which listens to scroll and links to WhatsApp. In `src/App.tsx`, lines 5-16 import `IcebergProgress`, `IcebergProgressMobile`, and the section layers. `FloatingCta` is **completely absent from `App.tsx` imports and JSX**.
- **Impact**: The floating WhatsApp CTA is never rendered in the live application.
- **E2E Test Failure**: `tests/e2e/test_landing.py:16-24` (`test_whatsapp_cta_visibility`) specifically asserts on `page.locator("#floating-cta")`. In the current build, this test fails or times out.

### Defect 2: Outdated E2E Test Expectations (`test_landing.py`)
- **Observation**: The Python Playwright test suite has diverged from the React 19 v2 implementation:
  1. `test_landing_hero` (`line 11-13`): Asserts `h1` contains `"ruido"` and `"complejidad"`. The actual `h1` rendered by `HeroSurface.tsx` is `{hero.title}` = `"Deje de automatizar el caos. Automatice el margen."`.
  2. `test_team_section_rendered` (`line 44-50`): Asserts `page.locator(".team-member")` count equals 3. In `SignalLayer.tsx`, the team grid was replaced by a single executive advisor card (`#equipo` / `.signal-lead`) highlighting PhD Andrés López Astudillo. There are zero `.team-member` elements in the DOM.
  3. `test_complexity_and_playbook_language` (`line 39`): Asserts `body` contains `"Complexity Diagnosis"`. In the default Spanish locale (`es`), this copy was localized to `"1. El Filtro Anti-Desperdicio"` and `"Diagnóstico de Complejidad"`.

### Defect 3: Dead Content Files & Documentation Contradiction
- **Observation**:
  - `src/content/complexity.ts` (172 lines) has **0 incoming imports**.
  - `src/content/playbook.ts` (109 lines) has **0 incoming imports**.
  - `src/content/iceberg.ts` is only partially imported by `useIcebergDepth.ts` for `icebergLayers`, which duplicates the `icebergLayers` in `src/content/site.ts`.
  - `FRONTEND.md:27-32` instructs developers:
    ```markdown
    ## Contenido editable
    - `src/content/complexity.ts`
    - `src/content/playbook.ts`
    - `src/content/iceberg.ts`
    ```
- **Impact**: Any agent or developer attempting to edit copy in `complexity.ts` or `playbook.ts` will observe zero changes in the running application. The true runtime content store is `src/content/site.ts`.

### Defect 4: Stubbed Theme Switching ("Rest Mode")
- **Observation**:
  - `FRONTEND.md:23-25` claims: `src/hooks/useThemeMode.ts — automático 06:00–18:59 día, 19:00–05:59 descanso; override en localStorage.`
  - In `src/hooks/useThemeMode.ts`, `mode` is hardcoded to `'day'`:
    ```ts
    export function useThemeMode() {
      const [mode, setModeState] = useState<ThemeMode>('day');
      const setMode = useCallback((_next: ThemeMode, _persist = false) => {
        setModeState('day');
      }, []);
      ...
    }
    ```
  - In `src/styles/tokens.css`, lines 33-52 define `:root[data-time-mode='rest']` with identical hex color values as day mode.

### Defect 5: Leftover Legacy Files
- **Observation**: `css/styles.css` (19.1 KB), `js/main.js` (7.5 KB), `js/data.js` (1 KB), and `legacy/index.static.html` remain in the root directory. Neither `index.html` nor any Vite module references them.
- **Impact**: Pollutes repository search queries and creates confusion for autonomous agents.

### Defect 6: Asset Sync Redundancy (50MB+ Duplication)
- **Observation**: `scripts/sync-assets.mjs` executes `cpSync('Assets', 'public/Assets', { recursive: true })`.
- **Impact**: Copies two video files (`El_Colapso_de_la_Incertidumbre.mp4` [44.8 MB] and `visual-mapping-full.mp4` [8.8 MB]) into `public/Assets/`, inflating repository footprint and disk usage unnecessarily.

---

## 4. GAPS FOR AGENTS.MD & ARCHITECTURE.MD GOVERNANCE (R1)

To establish robust human-agent governance, `AGENTS.md` and `ARCHITECTURE.md` must resolve the following specific gaps:

### 4.1 Required Content for `AGENTS.md`
1. **Canonical Source of Truth**:
   - Explicitly declare `src/content/site.ts` as the sole canonical copy and configuration file for the site.
   - Forbid modifying `src/content/complexity.ts` or `src/content/playbook.ts` (or schedule their formal deprecation/cleanup).
2. **Strict Modification Boundaries**:
   - **Prohibited Zones (Read-Only)**:
     - `dist/` (build output; never edit manually).
     - `public/Assets/` (dynamically synced from `Assets/`).
     - `legacy/`, `css/`, `js/` (legacy v1 artifacts; do not touch unless executing an explicit archival phase).
     - `.github/workflows/deploy-pages.yml` (production deployment pipeline).
   - **Allowed Modification Zones**:
     - `src/components/`, `src/hooks/`, `src/styles/`, `src/content/site.ts`.
     - `tests/` (test suite migration to Vibium).
     - Project documentation (`AGENTS.md`, `ARCHITECTURE.md`, `README.md`).
3. **Canonical Command Matrix**:
   - Build: `npm run build` (must exit 0).
   - Typecheck / Lint: `npm run lint` (`tsc --noEmit`, must exit 0).
   - Dev Server: `npm run dev` (port 5173).
   - Preview Server: `npm run preview` (port 4173).
   - Test Command: Canonical invocation for Vibium test runner (and Playwright fallback).
4. **Definition of Done (DoD)**:
   - Codebase builds cleanly (`npm run build` exit code 0).
   - TypeScript compiler reports 0 errors (`npm run lint` exit code 0).
   - Critical user flows pass E2E verification:
     - Hero and value proposition rendered.
     - WhatsApp CTA visible upon scrolling past 45% viewport height.
     - Video player rendered with correct metadata (`07:36`).
     - CEMSTWO graph interactive with node hover state synchronization.
     - Responsive behavior verified (desktop iframe vs. mobile console card at 768px).
   - Zero console errors or unhandled promise rejections.
5. **Agent Evidence Requirements**:
   - Include CLI command output with exit codes.
   - Include DOM inspection evidence or test execution reports for any behavioral changes.

### 4.2 Required Content for `ARCHITECTURE.md`
1. **Formal Architectural Framework**:
   - Model: `ANTES → AHORA → JUSTIFICACIÓN → EVIDENCIA → DEUDA RESTANTE`.
2. **Data & Component Flow Diagram**:
   - Hierarchy: `App.tsx` -> `[IcebergProgress, IcebergProgressMobile, FloatingCta]` + `main.scroll-container` -> `[8 Layer Sections]`.
   - IntersectionObserver lifecycle binding viewport scroll to navigation telemetry.
3. **D3-React Integration Pattern**:
   - React handles component lifecycle and SVG container refs.
   - D3 handles math, scales, and element transitions imperatively.
   - Explicit cleanup in `useEffect` return functions (`cancelAnimationFrame`, removing event listeners).
4. **Responsive Strategy & Breakpoint Guidelines**:
   - Mobile breakpoint: 768px (`window.innerWidth <= 768` and `@media (max-width: 768px)`).
   - Heavy embeds (Kumu iframes) are conditionally unmounted on mobile and replaced with lightweight SVG/telemetry cards (`MobileKumuFallback`) to prevent mobile memory crashes.

---

## 5. CURRENT VS. PROPOSED STACK TRADE-OFF EVALUATION (R3)

| Dimension | Current Stack | Proposed Stack | Trade-off Analysis | Recommendation |
|---|---|---|---|---|
| **Core Framework** | React 19.1.0 + TypeScript 5.8.2 + Vite 6.2.3 | React 19.1.0 + TypeScript 5.8.2 + Vite 6.2.3 | React 19 & Vite 6 represent the industry standard for high-performance SPAs. Outstanding longevity, DX, and agent compatibility. | **MAINTAIN** (Solidify baseline) |
| **Animation Engine** | `framer-motion` 12.6.3 | Native CSS Transitions + `useReveal` Observer | `framer-motion` adds ~38 KB gzipped to the bundle but is only used for `opacity: 0->1, y: 16->0` in `Reveal.tsx`. | **INCREMENTAL REPLACEMENT**: Replace `Reveal.tsx` with pure CSS transitions to shed ~38KB bundle overhead; zero visual loss. |
| **Data Visualization** | Monolithic `d3` (v7.9.0) | Modular D3 packages (`d3-selection`, `d3-scale`, `d3-shape`) | Importing `* as d3 from 'd3'` pulls 30+ unneeded D3 packages (d3-geo, d3-zoom, etc.), bloating `dist/Assets/index-*.js` to 437 KB. | **MODULARIZE**: Refactor `CemstwoGraph.tsx` and `useD3Background.ts` to import only specific sub-packages. |
| **Styling Architecture** | Custom CSS Variables + BEM scoped files | Keep Custom CSS vs. Tailwind CSS | Existing CSS tokens (`tokens.css`) are clean, semantic, and well-structured. Migrating to Tailwind would be expensive, risky, and introduce zero functional value. | **MAINTAIN & REFINE**: Keep CSS variables; formalize tokens matching Web Design Guidelines. |
| **E2E Testing Framework** | Python `pytest-playwright` (`test_landing.py`) | **Vibium** (Primary) + Isolated Playwright (Fallback) | Python test runner forces a dual runtime (Node + Python 3.13 / uv). Tests are currently out-of-date and broken against v2. Vibium provides agent-first declarative testing with Playwright as a fallback. | **ADOPT VIBIUM (R4)**: Migrate primary E2E suite to Vibium with unified npm scripts. |

---

## 6. THE 10 FUNDAMENTAL ONBOARDING QUESTIONS (R5)

Evaluating how incoming agents can answer these questions today vs. the documentation needed:

### Q1: ¿Cuál es el propósito del repositorio y a qué usuario final sirve?
- **Current State**: Explained in `README.md` and `FRONTEND.md`. Strategic consulting landing page for executive C-Suite leaders aiming to reduce systemic complexity before investing in AI automation.
- **Documentation Need**: Formalize target personas (CEO, COO, VP Strategy) and the high-ticket consulting packages ($7,500 - $37,000 USD) in `AGENTS.md`.

### Q2: ¿Cuál es el único Source of Truth para el contenido y los textos del sitio?
- **Current State**: Highly ambiguous. `FRONTEND.md` falsely points to `complexity.ts` and `playbook.ts`.
- **Verified Truth**: `src/content/site.ts` is the sole source of truth for both Spanish (`es`) and English (`en`) copy, pricing, layers, and metadata.

### Q3: ¿Cuáles son los comandos canónicos para compilar, verificar tipos y ejecutar localmente?
- **Current State**: Dispersed in `package.json`.
- **Verified Truth**:
  - Dev: `npm run dev` (`http://localhost:5173/Thinking-as-a-Service/`)
  - Build: `npm run build`
  - Typecheck: `npm run lint` (`tsc --noEmit`)
  - Preview: `npm run preview` (`http://localhost:4173/Thinking-as-a-Service/`)

### Q4: ¿Cuáles son las fronteras de modificación permitidas para agentes autónomos?
- **Current State**: Completely undocumented.
- **Verified Truth**: Agents must strictly avoid touching `dist/`, `public/Assets/`, `legacy/`, `css/`, `js/`. Changes belong exclusively in `src/` and `tests/`.

### Q5: ¿Cómo fluyen los datos y cómo se sincroniza el estado en la aplicación?
- **Current State**: Implicit in React hooks.
- **Verified Truth**: No global state library. `useI18n` handles locale; `useIcebergDepth` monitors scroll depth via `IntersectionObserver` and syncs with `IcebergProgress`; `CemstwoGraph` manages local node selection.

### Q6: ¿Por qué existen directorios `css/`, `js/` y archivos como `legacy/index.static.html`?
- **Current State**: Undocumented baggage.
- **Verified Truth**: Remnants of the original v1 static landing page prior to the React 19 v2 migration. They are dead code and must not be imported or modified.

### Q7: ¿Cómo interactúan React y D3 en los componentes interactivos?
- **Current State**: Implemented in `CemstwoGraph.tsx` and `useD3Background.ts`.
- **Verified Truth**: React creates the DOM/SVG container ref. D3 runs imperatively inside `useEffect`. React does NOT reconcile inner D3-generated elements; selection updates modify classes directly without re-rendering SVG elements.

### Q8: ¿Cuál es la estrategia para responsive design y accesibilidad?
- **Current State**: Fragmented across media queries and hooks.
- **Verified Truth**: Breakpoint is 768px. Below 768px:
  - Desktop `IcebergProgress` ruler is hidden; mobile drawer `IcebergProgressMobile` activates.
  - Heavy Kumu iframes are replaced with `MobileKumuFallback` cards to prevent mobile lag.
  - `prefers-reduced-motion` halts D3 particle physics and reveals content immediately.

### Q9: ¿Cuál es la Definition of Done (DoD) y qué evidencia se requiere para validar un cambio?
- **Current State**: Missing from repo.
- **Verified Truth**: Must establish: Zero type errors (`npm run lint`), successful compilation (`npm run build`), all E2E test assertions passing, and verification of key elements (CTA, D3 graph, Kumu embeds).

### Q10: ¿Cómo y dónde se despliega la aplicación y qué restricciones de hosting existen?
- **Current State**: Defined in `.github/workflows/deploy-pages.yml` and `vite.config.ts`.
- **Verified Truth**: Deployed to GitHub Pages at `https://willkwolf.github.io/Thinking-as-a-Service/`. Base path `/Thinking-as-a-Service/` is mandatory. All asset references must use `import.meta.env.BASE_URL` or relative paths.

---

## 7. ACTIONABLE ARCHITECTURAL RECOMMENDATIONS

1. **Mount `FloatingCta` in `src/App.tsx`**: Add `import { FloatingCta } from './components/layout/FloatingCta';` and render `<FloatingCta />` inside `<App />`.
2. **Author `AGENTS.md` and `ARCHITECTURE.md`**: Formalize the governance rules, source of truth, canonical commands, DoD, and the ANTES → AHORA model.
3. **Clean or Archive Dead Files**: Safely mark `src/content/complexity.ts`, `src/content/playbook.ts`, and legacy v1 folders (`css/`, `js/`, `legacy/`) as deprecated or move to an archive folder.
4. **Synchronize E2E Suite with Vibium**: Adapt test assertions in R4 to reflect the actual React 19 v2 layout (e.g., advisor card in `SignalLayer`, correct `h1` copy, mounted `#floating-cta`).
5. **Optimize Bundle Size**: Plan modularization of D3 and replacement of `framer-motion` with CSS in future performance phases.
