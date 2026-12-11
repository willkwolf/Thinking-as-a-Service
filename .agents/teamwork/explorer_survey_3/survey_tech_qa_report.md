# Comprehensive Survey Report: Software Engineering (R4) & Testing/QA (R6) Architecture
**Repository:** `Thinking-as-a-Service`  
**Agent:** `explorer_survey_3`  
**Date:** 2026-10-15  
**Working Directory:** `c:\Dev\Kumu-Service\.agents\teamwork\explorer_survey_3\`  
**Scope:** R4 (Software Engineering, Sub-path Hosting, Repo Sanitation) & R6 (Testing Architecture, Vibium BiDi, Playwright Fallback, Test Gates, Invariant Verification).

---

## 1. Executive Summary

This survey provides a forensic technical inspection of the software engineering, build pipeline, sub-path hosting mechanics, repository hygiene, and end-to-end automated testing architecture of `Thinking-as-a-Service`.

### Key Conclusions:
1. **Core Engineering Health:** The application possesses an exceptionally clean, modern foundation: **React 19.1.0**, **TypeScript ~5.8.2** (`strict: true`), **Vite 6.2.3** (running v6.4.2), and **D3.js 7.9.0**. Zero Tailwind, zero Lucide icons, and zero external state managers keep bundle sizes minimal (`346 kB` uncompressed JS, `107 kB` gzip). Both `npm run lint` and `npm run build` exit cleanly with code `0`.
2. **Sub-Path Hosting Robustness:** The SPA correctly targets GitHub Pages under `base: '/Thinking-as-a-Service/'`. Asset URLs in `src/content/site.ts` strictly utilize `${import.meta.env.BASE_URL}Assets/...`, and Vite automatically rewrites preload and script paths in `dist/index.html`. Internal navigation is hash-based (`#iceberg-...`), completely avoiding client-side routing hazards.
3. **Repository Sanitation Findings:** 
   - Directories `css/` (`styles.css`, 19 KB), `js/` (`data.js`, `main.js`, 8.5 KB total), and `legacy/` (`index.static.html`, 161 B) are fossil remnants of the static v1 site. Zero files in `src/` import them.
   - Files `src/content/complexity.ts` (168 lines) and `src/content/playbook.ts` (109 lines) are dead code with 0 active imports.
   - In `Assets/`, an unreferenced 44.8 MB video (`El_Colapso_de_la_Incertidumbre.mp4`) and unused PNG diagrams inflate the `dist/` bundle to ~55 MB, of which ~46 MB is dead media.
4. **Testing Architecture & Discovery:**
   - The dual-engine testing strategy is well-conceived: **Vibium (W3C WebDriver BiDi)** serves as primary functional runner (`test_landing_vibium.py`, 7/7 passing in ~23s), while **Playwright** acts as isolated fallback for CDP/engine edge cases (`test_landing_fallback.py`, 5/5 passing in ~10s).
   - **Crucial Bug Identified:** An obsolete test file `tests/e2e/test_landing.py` remains in the tree. Running `pytest` or `npm run test:all` fails 2 out of 7 tests due to case mismatch and SVG pointer event dispatching.
   - **Coverage Gaps Identified:** Neither test suite currently validates: (a) mobile responsive layout <= 768px (`MobileKumuFallback` rendering and iframe unmounting), (b) dynamic region currency toggle in `#iceberg-proposal` (`usa`/`canada`/`latam` chips), or (c) HTTP 200 asset link verification.
   - **CI/CD Gap:** GitHub Pages workflow (`.github/workflows/deploy-pages.yml`) runs lint and build, but completely omits testing gates (`test:vibium` or `test:gate`) because Python is not provisioned.

---

## 2. Software Engineering & Build Architecture (R4)

### 2.1 Configuration Analysis

#### `package.json`
- **Identity & Type:** `"name": "thinking-as-a-service"`, `"version": "2.0.0"`, `"type": "module"`.
- **Runtime Dependencies:**
  - `react`: `^19.1.0`
  - `react-dom`: `^19.1.0`
  - `d3`: `^7.9.0`
- **DevDependencies:**
  - `@types/d3`: `^7.4.3`
  - `@types/react`: `^19.1.0`
  - `@types/react-dom`: `^19.1.0`
  - `@vitejs/plugin-react`: `^4.3.4`
  - `typescript`: `~5.8.2`
  - `vite`: `^6.2.3`
- **Scripts:**
  ```json
  "scripts": {
    "sync-assets": "node scripts/sync-assets.mjs",
    "dev": "npm run sync-assets && vite",
    "build": "npm run sync-assets && tsc -p tsconfig.app.json --noEmit && vite build",
    "preview": "vite preview",
    "lint": "tsc --noEmit",
    "test": "npm run test:vibium",
    "test:vibium": ".venv\\Scripts\\pytest.exe tests/e2e/test_landing_vibium.py",
    "test:playwright": ".venv\\Scripts\\pytest.exe tests/e2e/test_landing_fallback.py",
    "test:all": ".venv\\Scripts\\pytest.exe tests/e2e/",
    "test:gate": "npm run lint && npm run build && npm run test"
  }
  ```
- **Observations:**
  - The dependency footprint is deliberately ultra-lean. Prohibited libraries (Tailwind, Lucide icons, styled-components, Redux/Zustand) are completely absent.
  - Scripts explicitly prepend `npm run sync-assets` to both `dev` and `build`, ensuring asset synchronization is deterministic.

#### `vite.config.ts`
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Thinking-as-a-Service/',
  build: {
    assetsDir: 'app-assets',
  },
});
```
- **Base URL:** Explicitly configured as `/Thinking-as-a-Service/`.
- **`assetsDir: 'app-assets'`:** Bundled JavaScript chunks and CSS stylesheets are output to `dist/app-assets/` rather than the default `dist/assets/`. This is a deliberate, high-leverage architectural decision that eliminates namespace collisions with the static `dist/Assets/` media folder.

#### TypeScript Configuration (`tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`)
- **`tsconfig.json`:** Uses project references (`tsconfig.app.json` and `tsconfig.node.json`).
- **`tsconfig.app.json`:**
  - `target`: `ES2022`, `lib`: `["ES2022", "DOM", "DOM.Iterable"]`
  - `module`: `ESNext`, `moduleResolution`: `bundler`
  - `strict`: `true`, `noEmit`: `true`, `jsx`: `react-jsx`
  - `allowImportingTsExtensions`: `true`
  - `verbatimModuleSyntax`: `true`
  - `noUnusedLocals`: `true`, `noUnusedParameters`: `true`, `noFallthroughCasesInSwitch`: `true`
  - `include`: `["src"]`
- **`tsconfig.node.json`:** Targets `ES2023`, `include`: `["vite.config.ts"]`.
- **Verdict:** Strict TypeScript compiler configuration enforces zero type escape hatches (`any`), unused variables, or fallthrough cases.

---

### 2.2 Sub-path Hosting (`/Thinking-as-a-Service/`) Mechanics

The application is deployed to GitHub Pages under the repository sub-path `https://willkwolf.github.io/Thinking-as-a-Service/`.

#### Evidence of Sub-path Invariant Compliance:
1. **Dynamic Content Asset References (`src/content/site.ts`):**
   - Lines 307-308:
     ```typescript
     poster: `${import.meta.env.BASE_URL}Assets/visual-mapping-poster.jpg`,
     src: `${import.meta.env.BASE_URL}Assets/visual-mapping-full.mp4`,
     ```
   - Line 373:
     ```typescript
     photo: `${import.meta.env.BASE_URL}Assets/equipo/espada.png`,
     ```
   - Lines 834-835 and 900 repeat this pattern for English locale slices.
   - None of the active components hardcode absolute paths like `/Assets/...`.
2. **Preload and Script Rewriting in `dist/index.html`:**
   - Input `index.html:19`:
     ```html
     <link rel="preload" href="/Assets/visual-mapping-poster.jpg" as="image" />
     ```
   - Output `dist/index.html:19-21`:
     ```html
     <link rel="preload" href="/Thinking-as-a-Service/Assets/visual-mapping-poster.jpg" as="image" />
     <script type="module" crossorigin src="/Thinking-as-a-Service/app-assets/index-CLNcG0CN.js"></script>
     <link rel="stylesheet" crossorigin href="/Thinking-as-a-Service/app-assets/index-B-WVon53.css">
     ```
   - Vite's HTML transform plugin automatically prefixes absolute URLs inside `index.html` with `base`.
3. **Navigation & Deep Linking:**
   - All in-page navigation relies on standard hash fragments (`href="#iceberg-surface"`, `href="#iceberg-diagnosis"`, etc.).
   - Hash navigation is path-agnostic and functions identically under root `/` or sub-path `/Thinking-as-a-Service/`.
   - The application does not require `react-router` or complex SPA history fallbacks (`404.html` hacks).
4. **GitHub Pages Jekyll Bypass:**
   - `public/.nojekyll` is copied to `dist/.nojekyll`, preventing GitHub Pages from executing Jekyll processing (which ignores files starting with underscores or specific asset structures).

---

### 2.3 Asset Pipeline & Synchronization (`scripts/sync-assets.mjs`)

#### Mechanics
`scripts/sync-assets.mjs` contains:
```javascript
import { cpSync, existsSync, mkdirSync } from 'node:fs';

if (!existsSync('Assets')) {
  console.log('sync-assets: no Assets/ folder, skipping');
  process.exit(0);
}

mkdirSync('public/Assets', { recursive: true });
cpSync('Assets', 'public/Assets', { recursive: true });
console.log('sync-assets: copied Assets/ → public/Assets/');
```

#### Asset Architecture:
1. **Source of Truth:** Root `Assets/` (tracked in Git).
2. **Intermediate Mirror:** `public/Assets/` (generated, git-ignored via `.gitignore:3`).
3. **Build Target:** `dist/Assets/` (generated by Vite from `public/`, git-ignored).
4. **Zero Manual Copying:** Synchronized automatically before `dev` and `build`.

#### Asset Inventory & Payload Optimization Analysis:
Forensic audit of `Assets/` reveals **55.2 MB** of total assets:
- `visual-mapping-full.mp4`: **8.81 MB** — **ACTIVE** (Video module in Evidence layer).
- `visual-mapping-poster.jpg`: **42.8 KB** — **ACTIVE** (Video poster).
- `equipo/espada.png`: **677 KB** — **ACTIVE** (Dr. Andrés López Astudillo portrait).
- `equipo/ermitano.png`: **855 KB** — INACTIVE (Reserved for team expansion).
- `equipo/mago.png`: **867 KB** — INACTIVE (Reserved for team expansion).
- `visual-mapping-loop.mp4`: **153 KB** — INACTIVE in `src/`.
- `visual-mapping-loop.webm`: **289 KB** — INACTIVE in `src/`.
- `complexity_vs_performance.png`: **390 KB** — INACTIVE in `src/`.
- `complexity_vs_performance_mobile.png`: **321 KB** — INACTIVE in `src/`.
- `El_Colapso_de_la_Incertidumbre.mp4`: **44.87 MB** — **INACTIVE in `src/`!**

> **Optimization Opportunity for M4:** `El_Colapso_de_la_Incertidumbre.mp4` accounts for 81% of the entire repository asset weight. It is not referenced anywhere in `src/` (only mentioned in `ARCHITECTURE.md:355`). If kept in `Assets/`, it is copied to `public/Assets/` and `dist/Assets/`, bloating GitHub Pages deployment from ~10 MB to 55 MB.

---

### 2.4 Repository Hygiene & Dead Code Audit

| Item / Path | Classification | Size / Extent | Active Imports | Risk / Remediation Strategy |
|---|---|---|---|---|
| `css/styles.css` | Legacy v1 CSS | 19,111 bytes (942 lines) | 0 | Fossil artifact from pre-React landing. Governed by AGENTS.md Q6 as read-only. Do not touch or import. |
| `js/main.js` | Legacy v1 JS | 7,526 bytes | 0 | Fossil artifact from pre-React landing. Governed by AGENTS.md Q6 as read-only. Do not touch or import. |
| `js/data.js` | Legacy v1 Data | 1,061 bytes | 0 | Fossil artifact from pre-React landing. Governed by AGENTS.md Q6 as read-only. Do not touch or import. |
| `legacy/index.static.html` | Legacy v1 HTML | 161 bytes (3 lines) | 0 | Stub comment file pointing to `index.html`. Read-only. |
| `src/content/complexity.ts` | Dead content file | 5,618 bytes (168 lines) | 0 | Dead code. Strict prohibition against editing in AGENTS.md 4.2. Retain without modification to avoid breaking git blame, or isolate into a quarantine documentation directory if authorized. |
| `src/content/playbook.ts` | Dead content file | 3,741 bytes (109 lines) | 0 | Dead code. Strict prohibition against editing in AGENTS.md 4.2. Retain without modification. |
| `src/content/iceberg.ts` | Ancillary config | 1,533 bytes (39 lines) | 1 (`useIcebergDepth.ts`) | Active import for layer IDs. Must remain synchronized with `site.ts`. |
| `main.py` | Scaffold artifact | 90 bytes (7 lines) | 0 | Root `main.py` created by `uv init`. Harmless, but non-essential. |
| `tests/e2e/test_landing.py` | Obsolete test file | 3,774 bytes (102 lines) | N/A | **Active hazard!** Causes `npm run test:all` to fail. Needs quarantine or retirement. |

---

### 2.5 Build and Lint Verification Evidence

#### Verbatim Execution Output: `npm run lint`
```
> thinking-as-a-service@2.0.0 lint
> tsc --noEmit

[Exit code: 0]
```
- Total diagnostics: 0 errors, 0 warnings.
- Strict typecheck verification confirmed.

#### Verbatim Execution Output: `npm run build`
```
> thinking-as-a-service@2.0.0 build
> npm run sync-assets && tsc -p tsconfig.app.json --noEmit && vite build

> thinking-as-a-service@2.0.0 sync-assets
> node scripts/sync-assets.mjs

sync-assets: copied Assets/ → public/Assets/
vite v6.4.2 building for production...
transforming...
✓ 634 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                       1.28 kB │ gzip:   0.66 kB
dist/app-assets/index-B-WVon53.css   48.32 kB │ gzip:   9.03 kB
dist/app-assets/index-CLNcG0CN.js   346.46 kB │ gzip: 107.23 kB
✓ built in 3.60s

[Exit code: 0]
```
- Asset synchronization succeeded.
- Typecheck under `tsconfig.app.json` passed with 0 errors.
- Bundle output verified: `dist/index.html`, `dist/app-assets/`, `dist/Assets/`.

---

## 3. Testing & Quality Assurance Architecture (R6)

### 3.1 Python Runtime & Environment

#### Dependencies (`pyproject.toml`)
```toml
[project]
name = "kumu-service"
version = "0.1.0"
description = "Add your description here"
readme = "README.md"
requires-python = ">=3.13"
dependencies = [
    "playwright>=1.58.0",
    "pytest>=9.0.3",
    "pytest-playwright>=0.7.2",
    "vibium>=0.1.0",
]
```

#### Installed Packages Inventory (`.venv` via `uv`):
- `vibium`: `0.1.0` (WebDriver BiDi client)
- `playwright`: `1.58.0` (CDP and multi-engine driver)
- `pytest`: `9.0.3`
- `pytest-playwright`: `0.7.2`
- `pytest-base-url`: `2.1.0`
- `requests`: `2.33.1`, `urllib3`: `2.6.3`
- Python runtime: Python 3.12 / 3.13 compatible.

#### Test Fixtures & Server Auto-Spawning (`tests/conftest.py`)
- `preview_server` fixture:
  1. Checks if preview server port `4173` is listening.
  2. If not, checks if dev server port `5173` is listening.
  3. If neither is active, executes `subprocess.Popen([npm, "run", "preview", "--", "--port", "4173", "--host", "127.0.0.1"])` and polls `wait_for_server` for up to 12.0s.
  4. Automatically terminates the server process at session teardown.
- `base_url` fixture: yields `http://localhost:4173/Thinking-as-a-Service/`.
- `vibe` fixture: launches `vibium.browser_sync.launch(headless=True)`. Quits session cleanly in teardown.
- `browser_context_args` fixture: forces desktop viewport `{ width: 1280, height: 800 }` for Playwright fallback tests.

---

### 3.2 Dual Test Runners: Vibium BiDi vs Isolated Playwright

The repository implements a clear division of testing responsibilities:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        AUTOMATED E2E TEST MATRIX                       │
├───────────────────────────────────┬────────────────────────────────────┤
│         PRIMARY RUNNER            │         FALLBACK RUNNER            │
│         Vibium (W3C BiDi)         │           Playwright               │
├───────────────────────────────────┼────────────────────────────────────┤
│ File: test_landing_vibium.py      │ File: test_landing_fallback.py     │
│ Protocol: WebDriver BiDi (WS)     │ Protocol: Chrome DevTools / Driver │
│ Command: npm run test:vibium      │ Command: npm run test:playwright   │
│ Tests: 7 passed in 23-42s         │ Tests: 5 passed in 10s             │
│ Target: Functional user journeys, │ Target: Deep CDP introspection,    │
│ reactive hydration, copy, D3 sync │ SVG bounding-boxes, offline mock,  │
│ and pricing assertions.           │ cross-engine layouts, screenshots. │
└───────────────────────────────────┴────────────────────────────────────┘
```

#### The 5 Explicit Justifications for Isolated Playwright (`test_landing_fallback.py`):
1. **Cross-Origin Iframe DOM Introspection:** Vibium BiDi traverses top-level DOM; Playwright's `frame_locator()` inspects sandboxed cross-origin embeds (`embed.kumu.io`) without security violations.
2. **Sub-pixel Dynamic SVG Pointer Dispatching:** The CEMSTWO D3 wheel has dynamic `viewBox="0 0 100 80"`. Playwright calculates `element.bounding_box()` and dispatches CDP `page.mouse.move(x, y)` to prevent sub-pixel rounding misses.
3. **Network Route Interception & Offline Simulation:** Playwright's `page.route()` aborts non-critical tracking/analytics to prove the core landing page is fully self-contained and resilient.
4. **Cross-Engine Layout & Typography Invariants:** Verifies CSS variables (`--bg`, `--ink`) and layout stability across non-Chromium engines (WebKit / Gecko).
5. **Perceptual Visual Regression Snapshots:** Captures exact PNG buffers of interactive components (`.cemstwo-graph__svg`, `.video-module`) to guard against blank canvas regressions.

---

### 3.3 The Orphan / Legacy Test Hazard (`tests/e2e/test_landing.py`)

During our forensic audit, we ran `test_landing.py` independently to evaluate all test files in `tests/e2e/`:

```
Command: & .venv\Scripts\pytest.exe tests/e2e/test_landing.py
Result: 2 FAILED, 5 PASSED in 19.18s
```

#### Detailed Breakdown of Failures in `test_landing.py`:
1. **Failure 1 (`test_complexity_and_playbook_language`):**
   ```python
   assert ("Matriz de Simplicidad" in body_text or "Simplicity Matrix" in body_text)
   E AssertionError: Missing 'Matriz de Simplicidad' or 'Simplicity Matrix' in body copy
   ```
   - *Cause:* Exact case sensitivity. In `test_landing_vibium.py:352`, the assertion uses case-insensitive matching: `assert ("matriz de simplicidad" in body_text.lower() or "simplicity matrix" in body_text.lower())`.
2. **Failure 2 (`test_cemstwo_graph_hover`):**
   ```python
   node_e = page.locator(".cemstwo-graph__node-group", has_text="E")
   node_e.hover()
   expect(node_e).to_have_class(re.compile(r"\bcemstwo-graph__node-group--active\b"))
   E AssertionError: Locator expected to have class '...cemstwo-graph__node-group--active...'
   E Actual value: cemstwo-graph__node-group
   ```
   - *Cause:* Calling Playwright's default `.hover()` on an SVG `<g>` node without calculating its bounding box fails to dispatch the pointer event properly on dynamic SVG geometry. (This is the exact reason `test_landing_fallback.py` was created with `element.bounding_box()` and `page.mouse.move()`).

#### Architectural Impact:
- `package.json` contains `"test:all": ".venv\\Scripts\\pytest.exe tests/e2e/"`.
- If an automated pipeline or contributor runs `npm run test:all`, it triggers `test_landing.py` and **fails with exit code 1**.
- **Recommendation for M4/M6:** `test_landing.py` is an unquarantined legacy test file. It should either be updated to use the proven patterns of `test_landing_fallback.py`, or moved into an archive/quarantine folder (`tests/legacy/` or `tests/archive/`) with pytest configuration updated to exclude it from default test discovery.

---

### 3.4 White-box & Black-box Coverage Audit

We audited the 7 canonical user-journey invariants required by the project specifications:

| # | Invariant | Source Implementation (White-Box) | Test Verification (Black-Box) | Verification Status | Gaps & Next Steps |
|---|---|---|---|---|---|
| **1** | **Floating CTA >45% scroll** | `src/components/layout/FloatingCta.tsx:12`: `window.scrollY > window.innerHeight * 0.45` sets `visible`. | `test_whatsapp_floating_cta`: checks initial hidden state, scrolls 1 viewport height, asserts `.visible` class and `wa.me` href. | **VERIFIED (100%)** | Fully covered in Vibium suite. |
| **2** | **Video Module (07:36)** | `src/components/sections/EvidenceLayer.tsx:29`: `<strong className="video-module__duration">07:36</strong>`. | `test_video_player_module`: asserts `.video-module`, `controls` attribute, and `'07:36'` text. | **VERIFIED (100%)** | Fully covered in Vibium and Playwright screenshot tests. |
| **3** | **CEMSTWO D3 Graph** | `src/components/ui/CemstwoGraph.tsx`: 7 nodes (C, E, M, S, T, W, O), React-D3 boundary, D3 events update `selectedId`. | `test_cemstwo_interactive_svg_graph`: asserts default T active, hovers node E -> letter updates to 'E', hovers node C -> letter updates to 'C'. | **VERIFIED (100%)** | Fully covered in Vibium and Playwright fallback (bounding box mouse moves). |
| **4** | **Executive Advisor Card** | `src/components/sections/SignalLayer.tsx`: renders Dr. Andrés López Astudillo, PhD under `.signal-lead #equipo`. | `test_team_executive_advisor`: scrolls to `#equipo`, verifies `.signal-lead`, "Andrés López Astudillo", and "PhD"/"Dr.". | **VERIFIED (100%)** | Fully covered in Vibium and Playwright layout tests. |
| **5** | **Responsive Kumu Fallback (<=768px)** | `src/components/sections/DepthLayer.tsx:98`: `window.innerWidth <= 768` renders `MobileKumuFallback` instead of `KumuEmbed` iframes. | Desktop test validates 2 iframes. **NO test sets viewport width <= 768px** to verify fallback rendering. | **COVERAGE GAP** | **Action required for M6:** Add test setting mobile viewport (e.g. 375x812 or 768x1024), asserting `.kumu-mobile-fallback` is visible and `iframe` count is 0. |
| **6** | **Currency & Regional Pricing Selector** | `src/components/sections/ProposalLayer.tsx:30`: Region chips (`usa`, `canada`, `latam`) toggle dynamic pricing ($28.5k–$98k USD). | `test_pricing_and_methodology_copy_integrity` checks static pricing text. **NO test clicks regional chips** to assert dynamic pricing recalculation. | **COVERAGE GAP** | **Action required for M6:** Add test clicking `canada` and `latam` chips, asserting dynamic update of pricing display and WhatsApp proposal text. |
| **7** | **Asset Link & Secret Hygiene** | `src/content/site.ts`: `${import.meta.env.BASE_URL}Assets/...`; `.gitignore` masks `.env`, `openwiki/`, `.agents/`. | Manual Git audit confirms zero secrets or keys tracked. No 404 crawler test currently exists. | **AUDITED CLEAN** | Add automated test crawling all `<img src>` and `<source src>` ensuring HTTP 200 responses. |

---

### 3.5 4-Tier Test Architecture & Test Gate (`npm run test:gate`) Design

#### Current Test Gate Performance (`npm run test:gate`):
Executing `npm run test:gate` sequentially runs:
1. `npm run lint` (`tsc --noEmit`) -> **Exit code 0** (~4s)
2. `npm run build` (`sync-assets && tsc -p tsconfig.app.json --noEmit && vite build`) -> **Exit code 0** (~4s)
3. `npm test` (`npm run test:vibium`) -> **7/7 passed** (~23s)
- **Total Duration:** ~31s
- **Overall Result:** **PASSED WITH ZERO ERRORS**

#### Proposed 4-Tier Automated Quality Architecture for Phase 2:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        4-TIER REGRESSION GATE                          │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
    ┌───────────────────────────────┼───────────────────────────────┐
    ▼                               ▼                               ▼
 TIER 1                          TIER 2                          TIER 3
Static Quality Gate             Production Build Gate           Primary Functional Gate
npm run lint                    npm run build                   npm test (Vibium BiDi)
- tsc --noEmit                  - sync-assets.mjs               - 7 core user journeys
- Strict type checking          - tsconfig.app.json             - Hero & copy integrity
- Zero compiler errors          - Vite production bundle        - Dynamic CTA scroll
- Zero unused variables         - dist/ generated               - Video 07:36 & advisor
                                - Base URL prefixing            - CEMSTWO D3 hover sync
                                                                - [+ Mobile 768px test]
                                                                - [+ Regional chip test]
    │                               │                               │
    └───────────────────────────────┼───────────────────────────────┘
                                    │
                                    ▼
                                 TIER 4
                        Engine Fallback & Resilience Gate
                        npm run test:playwright
                        - Cross-origin Kumu iframe audit
                        - CDP SVG bounding-box hover
                        - Network route interception & offline resilience
                        - Multi-engine rendering & custom property audit
                        - Perceptual visual screenshot buffer assertions
```

#### CI/CD Gap & Recommendation:
In `.github/workflows/deploy-pages.yml`:
```yaml
      - run: npm install
      - run: npm run lint
      - run: npm run build
```
Notice that GitHub Actions builds and lints, but **does not run tests**. Because the deployment workflow uses an `ubuntu-latest` runner without Python / uv setup, running `npm run test:gate` in CI would currently fail due to missing `.venv`.
**Recommendation for M4/M6:** Add Python 3.13 setup and uv installation to `.github/workflows/deploy-pages.yml` (or create a dedicated PR validation workflow `ci.yml`) so that pull requests and merges execute `npm run test:gate` automatically.

---

## 4. Synthesis of Gaps, Risks, and Recommendations for Milestone Planning

### 4.1 Gap & Risk Matrix

| Risk / Gap ID | Category | Description | Severity | Impact | Recommended Resolution for Milestone |
|---|---|---|---|---|---|
| **GAP-01** | QA / Tests | `test_landing.py` fails 2 tests, breaking `npm run test:all` and global `pytest` discovery. | **HIGH** | Contributor or agent running `pytest` encounters false failure alerts. | **M6**: Archive or align `test_landing.py` with `test_landing_fallback.py` patterns. |
| **GAP-02** | QA / Coverage | Mobile responsive breakpoint (`<= 768px`) is unverified by automated tests. | **MEDIUM** | Risk of regression in `MobileKumuFallback` rendering or iframe unmounting on mobile. | **M6**: Implement mobile viewport test in Vibium/Playwright suite. |
| **GAP-03** | QA / Coverage | Regional currency selector chips (`usa`, `canada`, `latam`) in `#iceberg-proposal` are not clicked in tests. | **MEDIUM** | Dynamic pricing and proposal generator changes could silently regress. | **M6**: Implement interactive chip toggle test validating dynamic pricing changes. |
| **GAP-04** | Engineering / Assets | 44.8 MB video `El_Colapso_de_la_Incertidumbre.mp4` in `Assets/` is copied to `dist/Assets/` without being used on the site. | **LOW-MED** | GitHub Pages deployment artifact is inflated by 400% (55 MB vs 10 MB). | **M4**: Relocate unused large media to an archive folder or exclude from `sync-assets.mjs`. |
| **GAP-05** | CI/CD | `.github/workflows/deploy-pages.yml` omits test gate execution. | **MEDIUM** | Regressions can be deployed to production if PR gate relies only on local discipline. | **M4/M6**: Update CI workflow to install Python and execute `npm run test:vibium` or `npm run test:gate`. |
| **GAP-06** | Hygiene | Dead files `src/content/complexity.ts` and `playbook.ts` linger in `src/content/`. | **LOW** | Minor clutter; explicitly mitigated by AGENTS.md rules. | **M4**: Maintain strict non-modification policy or document isolation. |

### 4.2 Actionable Plan for Milestone M4 (Software Engineering & Sanitation)
1. **Asset Pipeline Optimization:** Modify `scripts/sync-assets.mjs` (or prune `Assets/`) to exclude unreferenced 44.8 MB video and unused PNGs from `public/Assets/` and `dist/Assets/`.
2. **Sub-Path Link Verification:** Run a verification script asserting that no files in `src/` contain root-relative asset URLs (`/Assets/...`), enforcing `import.meta.env.BASE_URL`.
3. **Hygiene Tagging:** Add explicit warning headers to `src/content/complexity.ts` and `src/content/playbook.ts` (or maintain read-only quarantine as mandated by AGENTS.md).
4. **CI/CD Hardening:** Update `.github/workflows/deploy-pages.yml` to include lint and build validation with zero warnings.

### 4.3 Actionable Plan for Milestone M6 (Quality Assurance & Verification)
1. **Quarantine or Fix `test_landing.py`:**
   - Either update `tests/e2e/test_landing.py` with case-insensitive regex and bounding-box mouse moves so `npm run test:all` exits code 0, or move it to `tests/archive/`.
2. **Add Mobile Responsive E2E Test:**
   - Add test scenario to `test_landing_vibium.py` or `test_landing_fallback.py`: set viewport `{ width: 375, height: 812 }`, navigate to `#iceberg-depth`, assert `.kumu-mobile-fallback` is rendered, assert `.kumu-embed iframe` count is 0, assert `IcebergProgressMobile` header is rendered.
3. **Add Regional Currency Toggle E2E Test:**
   - In `#iceberg-proposal`, click chip button `canada`, verify active region text updates to Canada, click `latam`, verify active region updates to Latin America, verify investment package numbers match expected USD values ($28,500, $48,500, $98,000).
4. **Automated Asset Crawler:**
   - Add test crawling all `img[src]` and `video > source[src]` verifying HTTP status 200.
5. **Enforce `npm run test:gate` as Canonical Pre-Merge Quality Barrier:**
   - Validate that all 3 stages (Lint, Build, Vibium BiDi) pass sequentially with exit code 0.
