# Handoff Report: Software Engineering (R4) & Testing/QA (R6) Survey
**Agent:** `explorer_survey_3`  
**Handoff Type:** Hard Handoff (Phase 0 Survey Complete)  
**Date:** 2026-10-15  
**Working Directory:** `c:\Dev\Kumu-Service\.agents\teamwork\explorer_survey_3\`  
**Target Milestone / Next Agents:** `orchestrator_1`, `lead_m4_eng`, `lead_m6_qa`  

---

## 1. Observation

1. **Build and Type Checking:**
   - Command: `npm run lint` (`tsc --noEmit`) exited with code `0`, reporting 0 diagnostics.
   - Command: `npm run build` (`sync-assets && tsc -p tsconfig.app.json --noEmit && vite build`) exited with code `0` in `3.60s`, generating:
     - `dist/index.html` (1.28 kB)
     - `dist/app-assets/index-B-WVon53.css` (48.32 kB)
     - `dist/app-assets/index-CLNcG0CN.js` (346.46 kB)
     - `dist/Assets/` (mirrored from `public/Assets/`)
   - `vite.config.ts:6-9` configures `base: '/Thinking-as-a-Service/'` and `assetsDir: 'app-assets'`.
   - In `dist/index.html:19-21`, Vite automatically rewrote preload and bundle URLs to `/Thinking-as-a-Service/Assets/visual-mapping-poster.jpg` and `/Thinking-as-a-Service/app-assets/...`.

2. **Automated E2E Testing Runs:**
   - Command: `npm test` (`.venv\Scripts\pytest.exe tests/e2e/test_landing_vibium.py`) exited with code `0`. All 7 tests in `test_landing_vibium.py` passed in `23.01s` (up to `42.64s` on first cold run).
   - Command: `npm run test:playwright` (`.venv\Scripts\pytest.exe tests/e2e/test_landing_fallback.py`) exited with code `0`. All 5 tests passed in `10.19s`.
   - Command: `npm run test:gate` (`npm run lint && npm run build && npm run test`) executed all 3 stages sequentially with exit code `0`.
   - Command: `& .venv\Scripts\pytest.exe tests/e2e/test_landing.py` exited with code `1`. Two tests failed:
     - `test_complexity_and_playbook_language`: `AssertionError: Missing 'Matriz de Simplicidad' or 'Simplicity Matrix' in body copy` (line 44, case mismatch).
     - `test_cemstwo_graph_hover`: `AssertionError: Locator expected to have class 're.compile('\\bcemstwo-graph__node-group--active\\b')'` (line 85, pointer event on dynamic SVG `<g>` node failed without bounding-box calculation).

3. **Sub-path Hosting & Asset Handling:**
   - Dynamic asset URLs in `src/content/site.ts` (lines 307-308, 373, 834-835, 900) use `${import.meta.env.BASE_URL}Assets/...`.
   - All in-page navigation uses hash fragments (`#iceberg-...`), e.g. `App.tsx:37-44`, `DepthLayer.tsx:191`, `FloatingCta.tsx:9`.
   - Total payload in `Assets/` is `55.2 MB`, dominated by `El_Colapso_de_la_Incertidumbre.mp4` (`44.87 MB`), which is not referenced anywhere in `src/`.

4. **Dead Code & Hygiene:**
   - Directories `css/` (`styles.css`, 19 KB), `js/` (`data.js`, `main.js`, 8.5 KB), and `legacy/` (`index.static.html`, 161 B) have zero incoming imports across `src/` and `index.html`.
   - Files `src/content/complexity.ts` (168 lines) and `src/content/playbook.ts` (109 lines) have zero incoming imports in `src/`.
   - `main.py` (90 bytes) is a root scaffold remnant from `uv init`.

5. **CI/CD Pipeline (`.github/workflows/deploy-pages.yml`):**
   - Lines 28-30 execute `npm install`, `npm run lint`, and `npm run build`.
   - No Python runtime is set up; `npm test` or `npm run test:gate` is NOT executed in GitHub Actions.

---

## 2. Logic Chain

1. **From Observation 1 & 3 to Sub-Path Hosting Robustness:**
   - Because `vite.config.ts` sets `base: '/Thinking-as-a-Service/'`, `assetsDir: 'app-assets'`, and all dynamic URLs in `src/content/site.ts` interpolate `import.meta.env.BASE_URL`, asset paths do not break on GitHub Pages sub-path hosting.
   - Because internal navigation uses HTML hash fragments, no server-side rewrites or SPA history fallback hacks are required.

2. **From Observation 2 to Dual-Runner Test Role Validation:**
   - Vibium (W3C WebDriver BiDi) is fast, reliable, and deterministically validates all 7 core user journeys in `test_landing_vibium.py`.
   - Playwright in `test_landing_fallback.py` successfully validates specialized browser engine edge cases (SVG bounding-box pointer dispatch, cross-origin iframes, network route mocking, layout stability).
   - Therefore, the architectural division of testing labor between Vibium (primary) and Playwright (quarantined fallback) is sound and fully operational.

3. **From Observation 2 to Test Suite Hazard Discovery:**
   - Because `tests/e2e/test_landing.py` fails on lines 44 and 85, any command running all tests in `tests/e2e/` (such as `npm run test:all` or bare `pytest`) will fail with exit code 1.
   - `test_landing.py` is an unmigrated legacy prototype that was superseded by `test_landing_vibium.py` and `test_landing_fallback.py`.
   - Therefore, `test_landing.py` represents a test hazard that must be retired or aligned with the fallback architecture in Milestone M6.

4. **From Observation 2 & Source Review to QA Coverage Gaps:**
   - In `DepthLayer.tsx:98`, `isMobile = window.innerWidth <= 768` swaps Kumu iframes for `MobileKumuFallback`. However, existing E2E tests only execute at desktop viewport (1280x800).
   - In `ProposalLayer.tsx:30`, region chips (`usa`, `canada`, `latam`) toggle dynamic pricing. However, existing E2E tests only verify static copy presence without clicking the chip buttons.
   - Therefore, tests for mobile responsive fallback and regional price toggles are critical coverage gaps that must be implemented in Milestone M6.

5. **From Observation 3 & 4 to Asset & Repo Hygiene Action Plan:**
   - `Assets/` contains `44.87 MB` of dead video (`El_Colapso_de_la_Incertidumbre.mp4`) that `scripts/sync-assets.mjs` unconditionally mirrors to `dist/Assets/`.
   - Legacy directories `css/`, `js/`, and `legacy/` are completely isolated and read-only.
   - Therefore, Milestone M4 should optimize `scripts/sync-assets.mjs` to eliminate unreferenced assets from `dist/` without touching protected legacy code.

---

## 3. Caveats

- **CI/CD Testing in Windows vs Linux:** Local tests were verified on Windows 11 with PowerShell pwsh and Python 3.12/3.13. If tests are added to GitHub Actions (`ubuntu-latest`), headless Chrome and BiDi WebSocket drivers must be tested on Linux.
- **`test_landing.py` Deletion Constraint:** AGENTS.md establishes strict modification boundaries and read-only preservation of baseline files. Modifying or deleting `test_landing.py` requires coordination with the orchestrator or milestone lead to ensure baseline compliance.
- **Hourly Billing Purge Assumption:** Tests assert `@$300/hr` and `@$229/hr` are purged. The current copy in `src/content/site.ts` satisfies this invariant; future content updates in Milestone M2 must preserve it.

---

## 4. Conclusion

The technical foundation of `Thinking-as-a-Service` is exceptionally sound:
1. **Engineering (R4):** Zero type errors, clean Vite compilation, robust sub-path asset prefixing, and strict adherence to prohibited dependencies. Recommended M4 work: optimize asset synchronization to eliminate 44.8 MB of dead media from the deployment bundle.
2. **Quality Assurance (R6):** The 3-tier regression gate (`npm run test:gate`) passes 100% cleanly in ~31s. Recommended M6 work:
   - Quarantine or fix `tests/e2e/test_landing.py` so `npm run test:all` succeeds.
   - Implement tests for mobile fallback (<= 768px) and regional price toggles (`usa`/`canada`/`latam`).
   - Add automated 404 crawler for all media assets.
   - Integrate test gate into GitHub Actions workflow.

---

## 5. Verification Method

To independently verify all findings in this report, execute the following commands in order:

```powershell
# 1. Verify strict type checking (must exit code 0, 0 diagnostics)
npm run lint

# 2. Verify asset sync and production build (must exit code 0)
npm run build

# 3. Verify primary Vibium BiDi E2E test suite (must pass 7/7)
npm run test:vibium

# 4. Verify isolated Playwright fallback test suite (must pass 5/5)
npm run test:playwright

# 5. Verify the canonical 3-tier regression gate (must exit code 0)
npm run test:gate

# 6. Verify the failure in the obsolete test_landing.py (demonstrating GAP-01)
& .venv\Scripts\pytest.exe tests/e2e/test_landing.py
```

### Invalidation Conditions:
- If `npm run test:gate` fails with non-zero exit code.
- If any active asset in `src/` fails to load under `/Thinking-as-a-Service/`.
- If `test_landing_vibium.py` fails on any of the 7 core user-journey assertions.
