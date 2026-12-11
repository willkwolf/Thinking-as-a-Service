---
type: testing
title: Deterministic Testing Architecture & Quality Gates
description: Primary Vibium W3C BiDi test suite, isolated Playwright fallback, behavioral assertions, and the 3-tier pre-commit quality gate.
tags: [testing, qa, vibium, playwright, bidi, pytest, regression-gate]
---

# Deterministic Testing Architecture & Quality Gates

> **Primary Runner:** Vibium (W3C BiDi WebDriver Protocol via Python pytest)  
> **Fallback Runner:** Playwright (Isolated fallback for engine edge cases)  
> **Test Suite Directory:** `tests/e2e/`  
> **Parent Hub:** [OpenWiki Master Hub](index.md)

---

## 1. Testing Philosophy: Deterministic Behavioral Verification

The testing suite does not merely check if pages load; it enforces strict **behavioral and visual invariants** for executive presentation.

### Why Vibium as Primary?
Vibium uses the modern **W3C BiDi (Bidirectional) WebDriver** protocol. Unlike legacy CDP or pure synthetic DOM runners, BiDi provides:
- Direct bi-directional protocol communication with browser engines.
- Deterministic event synchronization (no arbitrary sleeps).
- Full compliance with W3C standards.

---

## 2. Test Suite Inventory

| Test File | Protocol / Engine | Primary Scenarios Covered |
|---|---|---|
| [`tests/e2e/test_landing_vibium.py`](file:///c:/Dev/Kumu-Service/tests/e2e/test_landing_vibium.py) | **Vibium (BiDi)** | Hero headline assertion, floating CTA mount & scroll visibility (45% viewport), CEMSTWO 7-node graph interactivity, Kumu embed presence, pricing regional toggle, video duration metadata (`07:36`), executive bio render. |
| [`tests/e2e/test_landing_fallback.py`](file:///c:/Dev/Kumu-Service/tests/e2e/test_landing_fallback.py) | **Playwright** | Isolated fallback covering browser-specific rendering edge cases (Chromium, Firefox, WebKit). |

---

## 3. The Mandatory 3-Tier Regression Gate (`npm run test:gate`)

No pull request or automated task is considered complete without passing the 3-tier sequential gate:

```bash
npm run test:gate
```

```
┌────────────────────────────────────────────────────────┐
│                   3-TIER QUALITY GATE                  │
└───────────────────────────┬────────────────────────────┘
                            │
     ┌──────────────────────┼──────────────────────┐
     ▼                      ▼                      ▼
  STAGE 1                STAGE 2                STAGE 3
npm run lint          npm run build            npm test
(tsc --noEmit)        (Assets + Vite)      (npm run test:vibium)
Exit Code: 0           Exit Code: 0           Exit Code: 0
0 Type Errors          dist/ Generated        All Tests Green
```

### Execution Details:
1. **Stage 1 (`npm run lint`):** Executes `tsc --noEmit` across all project files including tests, configs, and scripts. Exit code must be 0.
2. **Stage 2 (`npm run build`):** Synchronizes assets (`scripts/sync-assets.mjs`), runs `tsc -p tsconfig.app.json`, and bundles via Vite to `dist/`. Must exit with code 0.
3. **Stage 3 (`npm test`):** Executes pytest in `.venv`:
   ```bash
   .venv\Scripts\pytest.exe tests/e2e/test_landing_vibium.py
   ```

---

## 4. Key Behavioral Assertions

The automated test suite enforces the following critical invariants:

```python
# In tests/e2e/test_landing_vibium.py:

def test_hero_headline(browser):
    # Verifies the exact commercial wedge
    headline = browser.find_element(by="css selector", value=".hero-surface h1")
    assert "Deje de automatizar el caos. Automatice el margen." in headline.text

def test_floating_cta_activation(browser):
    # Verifies WhatsApp CTA activates past 45% viewport scroll
    cta = browser.find_element(by="css selector", value="#floating-cta")
    browser.scroll_to(y=window_height * 0.5)
    assert "visible" in cta.get_attribute("class")

def test_cemstwo_nodes_count(browser):
    # Verifies all 7 CEMSTWO nodes are rendered in D3 SVG
    nodes = browser.find_elements(by="css selector", value=".cemstwo-graph svg .node")
    assert len(nodes) == 7
```

---

## 5. Cross-References

- System architecture and runtime: [System Architecture](architecture.md)
- Multi-agent rules and Definition of Done: [Governance & Agents](governance-and-agents.md)
- Roadmap tests for interactive ROI calculator: [Execution Horizon](execution-horizon-aligned.md)
