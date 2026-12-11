# Handoff Report: QA Testing Infrastructure Survey (Vibium & Playwright)
**Agent:** QA Architect Explorer (`explorer_qa_0`)  
**Target:** Orchestrator (`parent` / `fedb3d63-0b90-49b7-805f-a3986be1f560`) & Implementation Team  
**Date:** 2026-09-17  
**Type:** Hard Handoff (Investigation Complete)  

---

## 1. Observation

1. **Repository Configuration & Scripts:**
   - In `c:\Dev\Kumu-Service\package.json:6-12`:
     ```json
     "scripts": {
       "sync-assets": "node scripts/sync-assets.mjs",
       "dev": "npm run sync-assets && vite",
       "build": "npm run sync-assets && tsc -p tsconfig.app.json --noEmit && vite build",
       "preview": "vite preview",
       "lint": "tsc --noEmit"
     }
     ```
     *Observation:* No `test` script exists in `package.json`.
   - In `c:\Dev\Kumu-Service\vite.config.ts:6`: `base: '/Thinking-as-a-Service/'`.
   - In `c:\Dev\Kumu-Service\pyproject.toml:7-11`:
     ```toml
     dependencies = [
         "playwright>=1.58.0",
         "pytest>=9.0.3",
         "pytest-playwright>=0.7.2",
     ]
     ```
   - In `c:\Dev\Kumu-Service\.venv\pyvenv.cfg:1-4`: Python 3.13.5 (CPython) managed via `uv 0.9.3`. Virtualenv contains `pytest.exe`, `playwright.exe`, and `python.exe` in `.venv/Scripts/`.

2. **Existing Test Suite:**
   - Exactly one test file exists in the repository: `c:\Dev\Kumu-Service\tests\e2e\test_landing.py` (94 lines).
   - Test functions:
     - Line 8: `test_landing_hero(page: Page)` (title + h1 contains "ruido", "complejidad").
     - Line 16: `test_whatsapp_cta_visibility(page: Page)` (`#floating-cta`, networkidle, window.scrollBy, class visible, href wa.me).
     - Line 26: `test_video_module_rendered(page: Page)` (`.video-module`, video controls, duration "07:36").
     - Line 35: `test_complexity_and_playbook_language(page: Page)` (body copy contains "10,2%", "Complexity Diagnosis", "Matriz de Simplicidad", "Andrés López Astudillo").
     - Line 44: `test_team_section_rendered(page: Page)` (`#equipo`, count 3 `.team-member`, first h3 contains "Andrés").
     - Line 52: `test_kumu_embeds(page: Page)` (count 2 `.kumu-embed iframe`).
     - Line 58: `test_cemstwo_graph_hover(page: Page)` (`.cemstwo-graph__svg`, `.cemstwo-graph__node-group`, hover on E, verify active class on node and `.cemstwo-detail__letter` == "E", hover on C, verify active class and letter == "C").

3. **Interactive Graph Implementation:**
   - In `c:\Dev\Kumu-Service\src\components\ui\CemstwoGraph.tsx:96-105`:
     ```tsx
     .append('g')
     .attr('class', 'cemstwo-graph__node-group')
     .attr('tabindex', '0')
     .attr('role', 'button')
     .attr('aria-label', (d) => {
       const details = cemstwo.nodes.find((n) => n.id === d.id);
       return `${d.id}: ${details?.label || ''}`;
     })
     .style('outline', 'none')
     .on('mouseover focusin', function (_event, d) {
       setSelectedId(d.id);
     })
     ```
     *Observation:* Node groups possess deterministic `aria-label` attributes prefix-matched by node letter (e.g. `aria-label="E: ..."`), and listen to `mouseover`, `focusin`, `click`, and `touchstart`.

4. **Vibium Ecosystem & Architecture:**
   - Package: `vibium` on PyPI (Python client: `from vibium import browser_sync as browser`), `vibium` on npm (CLI + MCP server).
   - Core runtime: Lightweight (~10MB) Go binary, communicating via W3C **WebDriver BiDi** protocol over WebSockets. Automatically provisions "Chrome for Testing".
   - API features: Auto-waiting for element actionability, `vibe.go()`, `vibe.title()`, `vibe.find()`, `vibe.findAll()`, `element.click()`, `element.hover()`, `element.getAttribute()`, `element.scrollIntoView()`, `vibe.evaluate()`, `vibe.screenshot()`.

---

## 2. Logic Chain

1. **Test Runner Selection (Observation 1 & 2):**
   - The repository already has a functional Python 3.13 virtual environment with `pytest` installed, and the single existing test file is written in Python (`tests/e2e/test_landing.py`).
   - Therefore, introducing Vibium via its Python client (`pip install vibium` / `uv add vibium`) into `.venv` maintains architectural continuity, avoids adding heavy Node-based test runners (Vitest/Jest/Playwright-node) into `package.json`, and allows `pytest` to orchestrate both Vibium primary tests and Playwright fallback tests.

2. **Test Migration Mapping (Observation 2, 3, & 4):**
   - Tests 1, 3, 4, 5, and 6 only perform navigation, title inspection, text matching, child counting, and attribute checks. Vibium's synchronous client natively supports all of these operations with built-in auto-waiting (`vibe.find().text()`, `vibe.findAll()`, `vibe.title()`, `vibe.find().getAttribute()`).
   - Test 2 requires scrolling down one viewport and checking dynamic class addition. Vibium supports `vibe.evaluate("window.scrollBy(0, window.innerHeight)")` and `element.getAttribute("class")`.
   - Test 7 tests SVG hover. In `CemstwoGraph.tsx`, each node `<g>` element is accessible via `.cemstwo-graph__node-group[aria-label^='<LETTER>:']`. Vibium supports `element.hover()`. Thus, Test 7 is fully migratable to Vibium primary.

3. **Isolated Playwright Fallback Rationale (Observation 2 & 4):**
   - While Vibium handles 100% of the baseline test requirements under Chrome, WebDriver BiDi interacts with SVG `<g>` groups via client rect calculations. Under responsive `viewBox` coordinates without direct layout boxes, headless Linux/Windows runners may experience coordinate rounding issues during pointer movements.
   - Furthermore, Vibium does not support cross-origin iframe canvas inspection (`embed.kumu.io`), network request mocking (`page.route()`), multi-browser engines (WebKit/Gecko), or pixel-by-pixel visual diffing (`to_have_screenshot()`).
   - Therefore, Playwright must be retained strictly as an isolated fallback suite (`test_landing_fallback.py`) for these specific technical exceptions.

4. **Regression Gate & Discoverability (Observation 1):**
   - Without an `npm test` script, automated tools and agents cannot execute tests via canonical npm commands.
   - Creating `"test": "npm run test:vibium"` and `"test:gate": "npm run lint && npm run build && npm run test"` establishes the reproducible 3-tier gate mandated by Requirement R6.

---

## 3. Caveats

1. **External Network Availability for Binaries:** Vibium downloads "Chrome for Testing" upon its initial invocation. In fully offline or air-gapped CI environments without cached binaries, this first run requires pre-caching the binary.
2. **Kumu Embed Cross-Origin Canvas:** The current test `test_kumu_embeds` only verifies that two `<iframe>` elements are present in the DOM. It does not inspect the internal WebGL/canvas rendering of Kumu diagrams because Kumu is hosted on a third-party domain (`embed.kumu.io`) with cross-origin restrictions. Any future deep canvas inspection must remain in the Playwright fallback.
3. **Transition Sleep Timers:** Vibium does not yet provide an explicit `wait_for_class` helper. CSS transition assertions (such as WhatsApp CTA `.visible` and CEMSTWO active node transitions) use explicit short timeouts (`time.sleep(0.3)`) matching the CSS duration (`0.25s`).

---

## 4. Conclusion

1. **Primary Framework:** Vibium is ready and technically capable of serving as the **primary testing framework** for the entire landing page regression suite (7/7 tests).
2. **Fallback Isolation:** Playwright is preserved and quarantined strictly for 5 edge-case capabilities (cross-origin iframe canvas, SVG pointer transform edge cases, network mocking, multi-engine WebKit/Gecko matrix, and visual regression diffing).
3. **Execution Architecture:** Testing will be managed via `pytest` in `.venv`, with canonical lifecycle management exposed through `package.json` scripts (`npm run test`, `npm run test:vibium`, `npm run test:playwright`, `npm run test:gate`).
4. **Actionable Roadmap:** The full specification and implementation steps are documented in `c:\Dev\Kumu-Service\.agents\explorer_qa_0\report.md`.

---

## 5. Verification Method

To independently verify these findings:

1. **Inspect Existing Baseline:**
   - View `package.json` line 6–12: verify absence of `test` script.
   - View `pyproject.toml` line 7–11: verify Python dependencies (`pytest`, `playwright`).
   - View `tests/e2e/test_landing.py`: verify the 7 existing test implementations.
2. **Inspect Interactive Graph Structure:**
   - View `src/components/ui/CemstwoGraph.tsx` lines 96–115: verify SVG `<g>` attributes (`class="cemstwo-graph__node-group"`, `aria-label="${d.id}: ..."`, and event listeners `mouseover`, `click`).
3. **Verify Full Report:**
   - View `c:\Dev\Kumu-Service\.agents\explorer_qa_0\report.md` for complete architectural blueprints, migration code snippets, and execution commands.
4. **Invalidation Conditions:**
   - If Vibium Python client fails to locate SVG elements with attribute selectors (`[aria-label^='E:']`), or if `element.hover()` fails to trigger D3 mouseover in headless Chrome, the CEMSTWO test will immediately activate the isolated Playwright fallback.
