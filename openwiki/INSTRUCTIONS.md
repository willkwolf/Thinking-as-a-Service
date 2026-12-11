# OpenWiki Instructions & Agent Brief

> **Classification:** Internal / Strictly Confidential / Non-Public  
> **Repository:** `Thinking-as-a-Service` (`c:\Dev\Kumu-Service`)  
> **Target Audience:** Autonomous Coding Agents & Human Software Engineers  
> **Status:** Active / Authoritative  

---

## 1. Core Purpose & Epistemic Rules

This directory (`openwiki/`) constitutes the **canonical unified knowledge base** for the `Thinking-as-a-Service` platform. It serves as:
1. **Durable Agent Memory:** Autonomous coding agents read this wiki to understand architecture, boundaries, invariants, design tokens, and product strategy before taking any modifying action.
2. **Interactive Human Explorer:** Engineers and stakeholders explore this knowledge base as a living graph using the OpenWiki visualizer (`openwiki visualize openwiki`).

### The Source of Truth Invariant
> **THE CODE IS THE ULTIMATE SOURCE OF TRUTH.**  
> Any architectural claim, design decision, or technical specification documented in this wiki must cite verifiable evidence in the codebase (e.g., `src/`, `tests/`, `package.json`, `vite.config.ts`). If the code and this wiki diverge, the code governs and the wiki must be updated.

### Epistemic Classification
Every factual statement in this wiki adheres to a 3-tier standard:
- `[Observed]`: Explicitly verifiable in source code, configuration, or test suites.
- `[Inference]`: Logical architectural deduction derived directly from observed code structure.
- `[Hypothesis]`: Commercial, strategic, or product assumption requiring external validation.

---

## 2. Technical Baseline Matrix

All contributors must respect the rigid baseline defined in the codebase:

| Dimension | Specification | Source in Codebase |
|---|---|---|
| **Core Framework** | React 19.1.0 (`react`, `react-dom`) | `package.json` |
| **Type Engine** | TypeScript ~5.8.2 (`strict: true`, ES2022, `react-jsx`) | `tsconfig.json`, `tsconfig.app.json` |
| **Build Bundler** | Vite ^6.2.3 via `@vitejs/plugin-react` ^4.3.4 | `vite.config.ts` |
| **Styling Architecture** | 100% Native CSS Custom Variables (BEM naming convention) | `src/styles/tokens.css`, `src/styles/global.css` |
| **Design Language** | "Crema Editorial / Industrial Luxury" (`--bg: #f7f6f2`, `--ink: #121614`) | `src/styles/tokens.css` |
| **Typography Hierarchy** | Display: `'Fraunces'` \| Body: `'Sora'`, `'Plus Jakarta Sans'` \| Telemetry: `'IBM Plex Mono'` | `src/styles/tokens.css:20-22` |
| **Forbidden Dependencies** | **Zero Tailwind CSS** (native CSS only) \| **Zero Lucide Icons** (inline SVG only) | Baseline Architecture Audit |
| **Data Visualization** | D3.js ^7.9.0 (`useD3Background.ts`, `CemstwoGraph.tsx`) | `src/components/ui/CemstwoGraph.tsx` |
| **Animation Library** | Framer Motion ^12.6.3 (`Reveal.tsx`) | `src/components/ui/Reveal.tsx` |
| **Subpath Base** | GitHub Pages SPA under `/Thinking-as-a-Service/` | `vite.config.ts` |
| **Testing Protocol** | **Vibium** (W3C BiDi protocol) + Isolated Playwright (Fallback) | `tests/e2e/`, `pyproject.toml` |

---

## 3. Modification Boundaries & Governance

Contributors and agents are restricted by the directory matrix:

- **Permitted Modifications:**
  - `src/` (Components, hooks, content, styles)
  - `tests/` (Vibium and Playwright E2E suites)
  - `openwiki/` (Internal knowledge base)
  - `docs/` (Architecture decision records)
- **Strictly Prohibited:**
  - `dist/` (Automated build output; never edit manually)
  - `public/Assets/` (Mirrored by `scripts/sync-assets.mjs`; edit in `Assets/` only)
  - `legacy/`, `css/`, `js/` (Dead v1 artifacts; do not import or modify)
  - `.github/` (CI/CD workflows; requires human sign-off)

---

## 4. Single Source of Truth for Content (`src/content/site.ts`)

- All user-facing copy, pricing data, and interactive labels reside exclusively in `src/content/site.ts`.
- Subscribed to via `src/hooks/useI18n.ts` supporting bilingual structure (`siteContent.es` and `siteContent.en`).
- **Dead files warning:** `src/content/complexity.ts` and `src/content/playbook.ts` have 0 incoming imports. Do not modify them.

---

## 5. Visualizer Usage

To explore this wiki as an interactive node graph:
```bash
openwiki visualize openwiki --no-open
```
Or export a static bundle:
```bash
openwiki visualize openwiki --export openwiki/.visualizer
```
