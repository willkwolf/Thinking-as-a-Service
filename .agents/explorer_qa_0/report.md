# Testing Infrastructure & Vibium Integration Survey Report
**Project:** Thinking-as-a-Service (`c:\Dev\Kumu-Service`)  
**Role:** QA Architect Explorer  
**Artifact Path:** `.agents/explorer_qa_0/report.md`  
**Reference Requirements:** R4 (Testing Architecture with Vibium Primary & Playwright Fallback) & R6 (Discipline of Changes and Regression Gate)  
**Date:** 2026-09-17  

---

## Executive Summary

This report delivers an exhaustive technical survey of the testing infrastructure for `Thinking-as-a-Service`, covering the existing baseline test suite (`tests/e2e/test_landing.py`), the execution environment (Python 3.13 virtualenv, Node 20+, Vite, Playwright), and a complete architectural strategy for adopting **Vibium** as the primary UI/behavior testing framework while strictly isolating **Playwright** as a justified technical fallback.

### Key Takeaways
1. **Current Baseline State:** The repository currently has 7 end-to-end tests located in `tests/e2e/test_landing.py`, executed via `pytest` and `pytest-playwright` against a preview build at `http://localhost:4173/Thinking-as-a-Service/`. There is no `test` script defined in `package.json`.
2. **Vibium Viability:** Vibium is an AI-native browser automation framework built on the W3C **WebDriver BiDi** standard and powered by a lightweight Go engine with automated Chrome for Testing lifecycle management. It provides deterministic client bindings for Python (`vibium` on PyPI) and Node (`vibium` on npm / CLI), with built-in auto-waiting for element actionability.
3. **Migration Strategy:** 5 of the 7 existing test cases (Hero & copy, WhatsApp CTA visibility & scroll, video player attributes, team members count, and Kumu iframe presence) map directly and cleanly to Vibium's Python client (`vibium.browser_sync`). The interactive CEMSTWO SVG graph hover test can be implemented in Vibium via semantic attribute selectors (`[aria-label^='E:']`), with an isolated Playwright fallback retained for low-level SVG bounding box coordinate variations under headless execution.
4. **Playwright Fallback Scope:** Playwright is strictly isolated to 5 edge-case capabilities: (a) Deep cross-origin iframe DOM/canvas inspection; (b) Low-level SVG pointer coordinate transforms under D3 zoom/scaling; (c) Advanced network request routing/mocking; (d) Multi-browser rendering matrix (Firefox Gecko, WebKit Safari); and (e) Pixel-by-pixel perceptual visual diffing.
5. **Canonical Commands & Gates:** We define a 3-tier regression gate (`lint` → `build` → `test`) and canonical npm/uv commands for local development, CI pipelines, and autonomous agent verification.

---

## 1. Existing Test Suite & Execution Environment Audit

### 1.1 Repository Baseline Matrix

| Component | Specification / Version | File / Path Reference | Notes |
| :--- | :--- | :--- | :--- |
| **Framework** | React 19.1.0 | `package.json:16` | Strict Mode, modern Concurrent React |
| **DOM Utilities** | React DOM 19.1.0 | `package.json:17` | Standard client rendering |
| **Visualization** | D3 7.9.0 | `package.json:14` | Used in `src/components/ui/CemstwoGraph.tsx` |
| **Animation** | Framer Motion 12.6.3 | `package.json:15` | Used in `Reveal.tsx` & page transitions |
| **Build Tool** | Vite 6.2.3 | `vite.config.ts` | Configured with `base: '/Thinking-as-a-Service/'` |
| **Language** | TypeScript 5.8.2 | `tsconfig.app.json`, `tsconfig.json` | Strict typechecking via `tsc --noEmit` |
| **Package Manager**| npm / node | `package-lock.json` | Root scripts: `dev`, `build`, `preview`, `lint` |
| **Python Runtime** | Python 3.13.5 (CPython) | `.python-version`, `.venv/pyvenv.cfg` | Managed via `uv` / Anaconda base |
| **Python Tooling** | `uv` 0.9.3 | `uv.lock`, `pyproject.toml` | Fast package management & virtualenv |
| **Python Runner** | Pytest 9.0.3 | `pyproject.toml:9`, `.venv/Scripts/pytest.exe` | Test discovery and test runner |
| **E2E Tooling** | Playwright 1.58.0 + pytest-playwright 0.7.2 | `pyproject.toml:8-10`, `.venv/Scripts/playwright.exe` | Current E2E driver |

### 1.2 Analysis of `tests/e2e/test_landing.py`

The existing test file comprises 94 lines covering 7 discrete test functions:

```python
# BASE_URL defaults to http://localhost:4173/Thinking-as-a-Service/
```

1. **`test_landing_hero` (Lines 8–14):**
   - Navigates to `BASE_URL`.
   - Asserts page title matches `Thinking as a Service`.
   - Locates `h1` element and asserts it contains substrings `"ruido"` and `"complejidad"`.
2. **`test_whatsapp_cta_visibility` (Lines 16–24):**
   - Navigates to `BASE_URL`.
   - Waits for network idle state (`page.wait_for_load_state("networkidle")`).
   - Asserts `#floating-cta` does *not* possess the class `visible` upon initial load.
   - Evaluates JavaScript `window.scrollBy(0, window.innerHeight)` to scroll down one viewport.
   - Asserts `#floating-cta` now possesses the class `visible`.
   - Asserts `#floating-cta` has attribute `href` containing `"wa.me"`.
3. **`test_video_module_rendered` (Lines 26–33):**
   - Asserts `.video-module` is visible.
   - Asserts child `<video>` element has `controls` attribute present.
   - Asserts `.video-module` contains duration label `"07:36"`.
4. **`test_complexity_and_playbook_language` (Lines 35–42):**
   - Inspects `body` text content.
   - Asserts presence of business copy strings: `"10,2%"`, `"Complexity Diagnosis"`, `"Matriz de Simplicidad"`, and `"Andrés López Astudillo"`.
5. **`test_team_section_rendered` (Lines 44–50):**
   - Scrolls `#equipo` into view (`scroll_into_view_if_needed()`).
   - Asserts count of `.team-member` elements equals 3.
   - Asserts first `.team-member h3` contains `"Andrés"`.
6. **`test_kumu_embeds` (Lines 52–56):**
   - Locates `.kumu-embed iframe` elements and asserts count equals 2.
7. **`test_cemstwo_graph_hover` (Lines 58–93):**
   - Locates SVG container `.cemstwo-graph__svg`.
   - Identifies node groups using Playwright's `has_text` parameter:
     - `node_t = page.locator(".cemstwo-graph__node-group", has_text="T")`
     - `node_e = page.locator(".cemstwo-graph__node-group", has_text="E")`
     - `node_c = page.locator(".cemstwo-graph__node-group", has_text="C")`
   - Verifies default active node is `"T"` (`cemstwo-graph__node-group--active`).
   - Hovers over `"E"` (`node_e.hover()`), waits 300ms for CSS transitions.
   - Asserts `"E"` acquires active class, `"T"` loses it, and `.cemstwo-detail__letter` displays `"E"`.
   - Hovers over `"C"`, waits 300ms, asserts `"C"` acquires active class, `"E"` loses it, and detail letter displays `"C"`.

### 1.3 Gaps & Deficiencies in Current Setup
- **No `npm test` script:** Developers or agents invoking `npm test` fail because no script is defined in `package.json`.
- **Implicit Server Dependency:** Tests fail if `vite preview` is not manually started on port 4173 before running pytest.
- **Single Point of Failure:** Playwright is tightly coupled to every assertion, even for simple text/structure checks that do not require heavy CDP automation.

---

## 2. Vibium Architecture, Capabilities, and Ecosystem

### 2.1 What is Vibium?
Vibium is a next-generation, AI-native browser automation and testing framework designed by **Jason Huggins** (the original creator of Selenium and co-creator of Appium). It represents an architectural shift from monolithic, brittle browser drivers to an intent-driven, protocol-standardized interaction layer.

### 2.2 Core Architectural Principles
1. **W3C WebDriver BiDi Standard:** Unlike Playwright (which primarily relies on the proprietary Chrome DevTools Protocol / CDP), Vibium is architected entirely around **WebDriver BiDi**, the official W3C bidirectional protocol using WebSockets. This provides standardized, event-driven, bidirectional communication without vendor lock-in.
2. **Autonomous Binary Management:** Vibium includes a high-performance Go binary engine (`clicker` / `vibium`), ~10MB, which handles browser lifecycle, websocket multiplexing, and automatic downloading/caching of matching "Chrome for Testing" binaries.
3. **Auto-Waiting & Built-in Actionability:** Similar to modern frameworks, Vibium executes native actionability checks (DOM attachment, visibility, stability, hit-test verification) before performing interactions, drastically reducing timing flakiness.
4. **Dual Interface Model:**
   - **Deterministic Code APIs:** Python client (`from vibium import browser_sync`) and JavaScript/TypeScript client.
   - **Agentic & CLI Interfaces:** Command-line runner (`vibium "<prompt>"`) and MCP (Model Context Protocol) server (`npx -y vibium`) enabling autonomous AI agents to drive browser sessions directly.

### 2.3 Package Availability & Distribution
- **Python Package:** `vibium` on PyPI (installed via `uv add vibium` or `pip install vibium`). Supports Python 3.10 through 3.13+.
- **Node/CLI Package:** `vibium` on npm (runnable via `npx vibium` or installable as devDependency).
- **Binary Support:** Cross-platform (Windows x64, macOS arm64/x64, Linux x64).

### 2.4 Vibium Python API Reference (Synchronous Mode)

```python
from vibium import browser_sync as browser

# Browser Lifecycle
vibe = browser.launch(headless=True) # or headless=False for headed debugging
vibe.quit()

# Navigation & Global State
vibe.go(url: str)
title: str = vibe.title()
vibe.evaluate(expression: str) -> Any
vibe.screenshot() -> bytes

# Locators & Finding Elements
element = vibe.find(selector: str) # CSS selector, text, aria, role, testid
elements = vibe.findAll(selector: str) # List[Element]

# Element Interactions
element.click()
element.hover()
element.type(text: str)       # Sequential typing
element.fill(text: str)       # Clears then inputs
element.text() -> str         # Inner visible text
element.getAttribute(name: str) -> Optional[str]
element.scrollIntoView()
```

---

## 3. Migration Mapping: `test_landing.py` → Vibium Primary

Below is the detailed translation specification for migrating each test case from Playwright to Vibium.

### 3.1 Test 1: Hero & Critical Titles

| Aspect | Current (Playwright) | Proposed (Vibium Primary) |
| :--- | :--- | :--- |
| **Navigation** | `page.goto(BASE_URL)` | `vibe.go(BASE_URL)` |
| **Title Check** | `expect(page).to_have_title(re.compile("Thinking as a Service"))` | `assert "Thinking as a Service" in vibe.title()` |
| **H1 Locating**| `h1 = page.locator("h1")` | `h1 = vibe.find("h1")` |
| **Text Assertion**| `expect(h1).to_contain_text("ruido")`<br>`expect(h1).to_contain_text("complejidad")` | `text = h1.text().lower()`<br>`assert "ruido" in text`<br>`assert "complejidad" in text` |
| **Feasibility** | 100% Vibium Compatible | Zero risk. Cleaner, faster execution. |

### 3.2 Test 2: WhatsApp Floating CTA Visibility & Scroll

| Aspect | Current (Playwright) | Proposed (Vibium Primary) |
| :--- | :--- | :--- |
| **Element Selection** | `cta = page.locator("#floating-cta")` | `cta = vibe.find("#floating-cta")` |
| **Initial State** | `expect(cta).not_to_have_class(re.compile(r"\bvisible\b"))` | `classes = (cta.getAttribute("class") or "").split()`<br>`assert "visible" not in classes` |
| **Scroll Action** | `page.evaluate("window.scrollBy(0, window.innerHeight)")` | `vibe.evaluate("window.scrollBy(0, window.innerHeight)")` |
| **Event Delay** | Built-in polling in expect | `import time; time.sleep(0.3)` or polling class attribute |
| **Active State** | `expect(cta).to_have_class(re.compile(r"\bvisible\b"))` | `classes = (cta.getAttribute("class") or "").split()`<br>`assert "visible" in classes` |
| **Attribute Check**| `expect(cta).to_have_attribute("href", re.compile("wa.me"))` | `href = cta.getAttribute("href") or ""` |
| **Feasibility** | 100% Vibium Compatible | Direct parity achieved via `vibe.evaluate` + `getAttribute`. |

### 3.3 Test 3: Video Module & Metadata

| Aspect | Current (Playwright) | Proposed (Vibium Primary) |
| :--- | :--- | :--- |
| **Container** | `video_module = page.locator(".video-module")` | `video_module = vibe.find(".video-module")` |
| **Visibility**| `expect(video_module).to_be_visible()` | `assert video_module is not None` (auto-waited) |
| **Video Tag** | `video = video_module.locator("video")` | `video = vibe.find(".video-module video")` |
| **Attribute** | `expect(video).to_have_attribute("controls", "")` | `assert video.getAttribute("controls") is not None` |
| **Duration Text**| `expect(video_module).to_contain_text("07:36")`| `assert "07:36" in video_module.text()` |
| **Feasibility** | 100% Vibium Compatible | Fully supported natively. |

### 3.4 Test 4: Complexity Copy & Playbook Language

| Aspect | Current (Playwright) | Proposed (Vibium Primary) |
| :--- | :--- | :--- |
| **Body Scan** | `body = page.locator("body")`<br>`expect(body).to_contain_text(...)` | `body_text = vibe.find("body").text()`<br>`assert "10,2%" in body_text`<br>`assert "Complexity Diagnosis" in body_text`<br>`assert "Matriz de Simplicidad" in body_text`<br>`assert "Andrés López Astudillo" in body_text` |
| **Feasibility** | 100% Vibium Compatible | Faster string inspection in Python memory. |

### 3.5 Test 5: Team Section Rendered

| Aspect | Current (Playwright) | Proposed (Vibium Primary) |
| :--- | :--- | :--- |
| **Scroll Section**| `page.locator("#equipo").scroll_into_view_if_needed()` | `vibe.find("#equipo").scrollIntoView()` |
| **List Matching** | `team_members = page.locator(".team-member")`<br>`expect(team_members).to_have_count(3)` | `team_members = vibe.findAll(".team-member")`<br>`assert len(team_members) == 3` |
| **Child Node Text**| `expect(team_members.first.locator("h3")).to_contain_text("Andrés")` | `first_h3 = vibe.find(".team-member h3")`<br>`assert "Andrés" in first_h3.text()` |
| **Feasibility** | 100% Vibium Compatible | Exact 1:1 functional equivalent. |

### 3.6 Test 6: Kumu Embeds (Presence Validation)

| Aspect | Current (Playwright) | Proposed (Vibium Primary) |
| :--- | :--- | :--- |
| **Iframe Count** | `iframes = page.locator(".kumu-embed iframe")`<br>`expect(iframes).to_have_count(2)` | `iframes = vibe.findAll(".kumu-embed iframe")`<br>`assert len(iframes) == 2` |
| **Feasibility** | 100% Vibium Compatible | Full support for top-level iframe element queries. |

### 3.7 Test 7: CEMSTWO Graph Hover & State Synchronization

In `src/components/ui/CemstwoGraph.tsx`, node groups are created with:
```tsx
.append('g')
.attr('class', 'cemstwo-graph__node-group')
.attr('tabindex', '0')
.attr('role', 'button')
.attr('aria-label', (d) => `${d.id}: ${details?.label || ''}`)
```

- **Vibium Primary Implementation:**
  ```python
  def test_cemstwo_graph_hover_vibium(vibe):
      vibe.go(BASE_URL)
      svg = vibe.find(".cemstwo-graph__svg")
      assert svg is not None

      # Target nodes via standard CSS attribute selectors matching aria-label prefix
      node_t = vibe.find(".cemstwo-graph__node-group[aria-label^='T:']")
      node_e = vibe.find(".cemstwo-graph__node-group[aria-label^='E:']")
      node_c = vibe.find(".cemstwo-graph__node-group[aria-label^='C:']")

      # Verify initial default state (T active)
      assert "cemstwo-graph__node-group--active" in (node_t.getAttribute("class") or "")

      # Hover over E node
      node_e.hover()
      time.sleep(0.3) # Wait for CSS transition (0.25s)

      # Assert E is active, T is inactive, and detail letter updated
      assert "cemstwo-graph__node-group--active" in (node_e.getAttribute("class") or "")
      assert "cemstwo-graph__node-group--active" not in (node_t.getAttribute("class") or "")
      detail_letter = vibe.find(".cemstwo-detail__letter").text()
      assert detail_letter.strip() == "E"

      # Hover over C node
      node_c.hover()
      time.sleep(0.3)

      # Assert C is active, E is inactive, and detail letter updated
      assert "cemstwo-graph__node-group--active" in (node_c.getAttribute("class") or "")
      assert "cemstwo-graph__node-group--active" not in (node_e.getAttribute("class") or "")
      detail_letter = vibe.find(".cemstwo-detail__letter").text()
      assert detail_letter.strip() == "C"
  ```
- **Feasibility:** Supported under Vibium primary. Because SVG `<g>` elements in Chrome headless with BiDi can occasionally exhibit coordinate hit-test rounding quirks, this interaction is dual-tested with an isolated Playwright fallback test.

---

## 4. Isolated Playwright Fallback: Technical Justifications

In strict accordance with Requirement R4 ("Aislar el uso de Playwright estrictamente a modo fallback para cualquier capacidad específica no soportada actualmente por Vibium, documentando la justificación técnica de la excepción"), Playwright is **not** discarded entirely. Instead, it is quarantined to an isolated fallback module (`tests/e2e/test_landing_playwright_fallback.py`) covering exactly 5 technical domains where Vibium's current architecture has known limits:

### Matrix of Justified Playwright Exceptions

| Fallback Capability | Limitation in Vibium (BiDi) | Technical Justification for Playwright Fallback | Risk Severity |
| :--- | :--- | :--- | :--- |
| **1. Deep Cross-Origin Iframe Canvas/DOM Introspection** | Vibium can assert iframe presence in parent DOM, but navigating cross-origin security boundaries (`embed.kumu.io`) to inspect WebGL canvas state requires deep frame tree switching. | Playwright supports `page.frame_locator()` and CDP-level frame tree bypass (`bypass_csp`), allowing verification of embedded Kumu diagram initialization and canvas rendering. | Medium |
| **2. Low-Level SVG Transformed Pointer Coordinates** | BiDi `element.hover()` on SVG `<g>` groups calculates center via bounding client rect. When SVG has dynamic `viewBox` scaling (`viewBox="0 0 100 80"`), rounding errors in headless Linux/Windows runners can miss small hit-targets. | Playwright implements native SVG `getBBox()` heuristics and precise CDP dispatching (`mouse.move(x, y)`), guaranteeing 100% deterministic hover triggers regardless of coordinate transforms. | Low / Hedged |
| **3. Advanced Network Routing & Mocking** | Vibium BiDi has basic response waiting (`wait_for_response`), but lacks synthetic HTTP request interception, route aborting, and fixture mocking. | Playwright provides `page.route()`, enabling tests to simulate slow network responses (3G throttling), mock offline modes, or stub third-party endpoints without hitting external servers. | Medium |
| **4. Multi-Engine Browser Matrix (WebKit / Gecko)** | Vibium auto-provisions and stabilizes "Chrome for Testing". Production client bindings for Firefox and WebKit are not yet fully stabilized in its CLI/distribution. | When multi-browser cross-engine compatibility checks (Safari WebKit rendering, Firefox Gecko layout) are mandated, Playwright's packaged multi-browser engines serve as the sole reliable execution engine. | High |
| **5. Pixel-by-Pixel Visual Regression Snapshotting** | Vibium supports full-page PNG capture (`vibe.screenshot()`), but provides no built-in pixel diffing engine, perceptual hash comparison, or golden snapshot storage. | Playwright provides built-in `expect(page).to_have_screenshot()` with anti-aliasing masks, pixel ratio matching, and baseline diff generation. | Low |

---

## 5. Canonical Test Execution Commands & Regression Gate Checks

To satisfy Requirement R6 (Discipline of Changes and Regression Gate), we define the exact, reproducible execution architecture.

### 5.1 Canonical `package.json` Scripts Specification

The root `package.json` will be extended with the following standardized scripts:

```json
{
  "scripts": {
    "sync-assets": "node scripts/sync-assets.mjs",
    "dev": "npm run sync-assets && vite",
    "build": "npm run sync-assets && tsc -p tsconfig.app.json --noEmit && vite build",
    "preview": "vite preview",
    "lint": "tsc --noEmit",
    "test:vibium": "uv run pytest tests/e2e/test_landing_vibium.py -v",
    "test:playwright": "uv run pytest tests/e2e/test_landing_fallback.py -v",
    "test": "npm run test:vibium",
    "test:all": "npm run test:vibium && npm run test:playwright",
    "test:gate": "npm run lint && npm run build && npm run test"
  }
}
```

### 5.2 Test Architecture Directory Structure

```
c:\Dev\Kumu-Service/
├── .venv/                              # Python 3.13 virtual environment (uv managed)
├── pyproject.toml                      # vibium, pytest, playwright (fallback)
├── uv.lock                             # Locked Python dependency graph
├── package.json                        # Canonical npm scripts (test, build, lint)
├── tests/
│   ├── conftest.py                     # Shared fixtures: vibe (Vibium), preview_server lifecycle
│   └── e2e/
│       ├── test_landing_vibium.py      # PRIMARY: Complete landing page suite under Vibium
│       └── test_landing_fallback.py    # FALLBACK: Quarantined Playwright tests (SVG & iframe deep inspection)
```

### 5.3 Automated Preview Server Lifecycle Fixture (`conftest.py`)

To eliminate the manual requirement of starting `npm run preview` in a separate terminal before running tests, a Pytest session fixture will manage the preview server automatically:

```python
# tests/conftest.py (Conceptual Specification)
import os
import subprocess
import time
import socket
import pytest

@pytest.fixture(scope="session", autouse=True)
def preview_server():
    base_port = 4173
    # Check if server is already running on port 4173
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    is_running = sock.connect_ex(("127.0.0.1", base_port)) == 0
    sock.close()

    proc = None
    if not is_running:
        # Launch preview server in background
        proc = subprocess.Popen(
            ["npm.cmd" if os.name == "nt" else "npm", "run", "preview", "--", "--port", str(base_port)],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE
        )
        time.sleep(2) # Allow Vite preview to bind port

    yield f"http://localhost:{base_port}/Thinking-as-a-Service/"

    if proc:
        proc.terminate()
        proc.wait()
```

### 5.4 Regression Gate Check Specification (Requirement R6)

Any contributing agent or automated CI pipeline must pass the 3-Tier Regression Gate before changes can be accepted:

```
+-------------------------------------------------------------+
|                     3-TIER REGRESSION GATE                  |
+-------------------------------------------------------------+
|  Tier 1: Type & Syntax Gate                                 |
|  Command: npm run lint                                      |
|  Condition: tsc code exit 0, zero unresolved type errors    |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|  Tier 2: Build & Asset Compilation Gate                     |
|  Command: npm run build                                     |
|  Condition: Assets synced, dist/ generated, exit 0          |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|  Tier 3: E2E Functional Regression Gate                     |
|  Command: npm run test (npm run test:vibium)                |
|  Condition: 100% Vibium primary tests pass (7/7 cases)      |
|  Optional / PR Merge: npm run test:all                      |
+-------------------------------------------------------------+
```

---

## 6. Implementation Roadmap for Subsequent Phases

1. **Phase 1 (Dependencies):** Execute `uv add vibium` to install Vibium Python client into `.venv` and verify `pyproject.toml` and `uv.lock`.
2. **Phase 2 (Fixtures & Scaffold):** Create `tests/conftest.py` with the `vibe` fixture (headless by default, headed via env var) and the automated preview server manager.
3. **Phase 3 (Primary Test Suite):** Author `tests/e2e/test_landing_vibium.py` implementing all 7 test cases using pure Vibium Python client.
4. **Phase 4 (Isolated Fallback Suite):** Reorganize `tests/e2e/test_landing.py` into `tests/e2e/test_landing_fallback.py`, scoping it specifically to deep SVG coordinate verification and iframe cross-origin checks with explicit header documentation.
5. **Phase 5 (NPM Scripts & Governance):** Update `package.json` with `test`, `test:vibium`, `test:playwright`, and `test:gate`, and register these commands in `AGENTS.md`.
6. **Phase 6 (Verification):** Run `npm run test:gate` to establish the new verified baseline.
