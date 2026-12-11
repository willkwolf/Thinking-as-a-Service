# Project: Thinking-as-a-Service Software Architecture & Governance Transformation

## Architecture
- **Application Core**: SPA built on React 19.1.0 + TypeScript 5.8.2 + Vite 6.2.3.
- **Styling & Aesthetics**: High-ticket editorial design ("Crema Editorial" / "Industrial Luxury"), 100% custom CSS variables (`src/styles/tokens.css`), typography (Fraunces serif display, Sora sans body, IBM Plex Mono telemetry). Zero Tailwind, zero Lucide.
- **Interactive Visualizations**:
  - CEMSTWO Systems Wheel: SVG with D3 reactive hover/selection and synchronized detail panel (`src/components/ui/CemstwoGraph.tsx`).
  - D3 Dynamic Background Canvas (`src/components/canvas/D3Background.tsx`).
  - Kumu Iframe Embeds with responsive mobile fallback (`src/components/ui/KumuEmbed.tsx`).
- **Testing Architecture**:
  - Primary Framework: Vibium (W3C WebDriver BiDi over WebSockets) for deterministic UI/behavior testing (`tests/e2e/test_landing_vibium.py`).
  - Fallback Framework: Playwright, strictly quarantined for 5 documented edge-case capabilities (cross-origin iframe canvas, SVG pointer hit-test edge cases, network route mocking, multi-engine WebKit/Gecko matrix, visual diffing) in `tests/e2e/test_landing_fallback.py`.
  - Runner: `pytest` in `.venv` (Python 3.13) invoked via canonical `npm` scripts.

## Feature Inventory
| # | Feature | Description | Milestone | Status | Source |
|---|---------|-------------|-----------|--------|--------|
| 1 | Baseline Matrix & Package Scripts | Extract accurate dependency, build, and script matrix; add canonical test scripts (`npm test`, `npm run test:vibium`, `npm run test:playwright`, `npm run test:gate`). | M1 | DONE | ORIGINAL_REQUEST §R1 |
| 2 | Agent Governance Specification | Author `AGENTS.md` with canonical commands, Definition of Done (DoD), modification boundaries, and single source of truth. | M1 | DONE | ORIGINAL_REQUEST §R1 |
| 3 | Mount Floating CTA Component | Import and render `<FloatingCta />` in `src/App.tsx` so WhatsApp floating button appears on scroll depth >= 45%. | M1 | DONE | Survey Finding (Explorer Arch & Design) |
| 4 | Frontend Documentation Realignment | Update `FRONTEND.md` to eliminate contradictions (Source Sans 3 -> Sora; dead files complexity/playbook clarification). | M1 | DONE | Survey Finding (Explorer Arch) |
| 5 | Skills Taxonomy Specification | Design formal 8-domain taxonomy without overlap, strictly separating COMMON/REUSABLE vs PROJECT-SPECIFIC context. | M2 | DONE | ORIGINAL_REQUEST §R2 |
| 6 | Taste Skill & Guidelines Integration | Synthesize `Leonxlnx/taste-skill` dials, Vercel Web Interface Guidelines, `tufte-viz`, and `axe-accessibility`. Author `docs/skills-taxonomy.md`. | M2 | DONE | ORIGINAL_REQUEST §R2 |
| 7 | Tech Stack Assessment & ADR | Comprehensive CURRENT vs PROPOSED evaluation (longevity, maintenance, performance, bundle size, reversibility). Author `docs/adr/001-tech-stack-decision.md`. | M3 | DONE | ORIGINAL_REQUEST §R3 |
| 8 | Vibium Primary Testing Framework Setup | Install & configure Vibium client (`vibium`) in `.venv` and configure preview server fixture. | M4 | DONE | ORIGINAL_REQUEST §R4 |
| 9 | Landing Page E2E Migration to Vibium | Migrate 7 landing page test scenarios to `tests/e2e/test_landing_vibium.py` (Hero, WhatsApp CTA, video player, team/advisor, Kumu embeds, CEMSTWO SVG hover). | M4 | DONE | ORIGINAL_REQUEST §R4 |
| 10 | Quarantined Playwright Fallback Suite | Establish `tests/e2e/test_landing_fallback.py` with explicit technical justifications for unsupported Vibium edge cases. | M4 | DONE | ORIGINAL_REQUEST §R4 |
| 11 | Architectural Model ANTES → AHORA | Author `ARCHITECTURE.md` with ANTES → AHORA → JUSTIFICACIÓN → EVIDENCIA → DEUDA RESTANTE. | M5 | DONE | ORIGINAL_REQUEST §R5 |
| 12 | 10 Onboarding Questions Answers | Fully document verified, evidence-backed answers to the 10 fundamental onboarding questions in `ARCHITECTURE.md`. | M5 | DONE | ORIGINAL_REQUEST §R5 |
| 13 | 3-Tier Regression Gate & Final Verification | Validate `npm run lint`, `npm run build`, and `npm run test` with zero regressions, followed by review, challenge, and forensic audit. | M6 | DONE | ORIGINAL_REQUEST §R6 |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M1 | Baseline Audit & Agent Governance | `AGENTS.md`, `src/App.tsx` (mount FloatingCta), `FRONTEND.md` realignment, canonical commands | none | DONE |
| M2 | Skills Taxonomy & Consolidation | `docs/skills-taxonomy.md`, 8-domain taxonomy, Taste Skill & Guidelines integration, COMMON vs PROJECT-SPECIFIC | none | DONE |
| M3 | Tech Stack Evaluation & Decision | `docs/adr/001-tech-stack-decision.md`, CURRENT vs PROPOSED analysis, reversibility strategy | M1 | DONE |
| M4 | Testing Architecture with Vibium Primary | Vibium setup, `test_landing_vibium.py`, `test_landing_fallback.py`, `package.json` test scripts | M1 | DONE |
| M5 | Architectural Model & Onboarding Q&As | `ARCHITECTURE.md` (ANTES → AHORA → JUSTIFICACIÓN), 10 onboarding questions | M1, M2, M3, M4 | DONE |
| M6 | Regression Gate & Final Verification | Run Tier 1-3 gates (`lint`, `build`, `test`), Reviewers, Challengers, Forensic Auditor | M1, M2, M3, M4, M5 | DONE |

## Interface Contracts
### Governance ↔ Testing Track
- `package.json` exposes:
  - `"test"`: `"npm run test:vibium"`
  - `"test:vibium"`: `".venv\\Scripts\\pytest.exe tests/e2e/test_landing_vibium.py"`
  - `"test:playwright"`: `".venv\\Scripts\\pytest.exe tests/e2e/test_landing_fallback.py"`
  - `"test:all"`: `".venv\\Scripts\\pytest.exe tests/e2e/"`
  - `"test:gate"`: `"npm run lint && npm run build && npm run test"`
- `src/App.tsx` mounts `<FloatingCta />`, rendering `#floating-cta` in DOM.
- `dist/` synchronized and contains compiled `FloatingCta`.
- `SignalLayer.tsx` and test assertions agree on `.signal-lead` advisor structure.

### Source of Truth Contract
- Single runtime source of truth for site copy and metadata: `src/content/site.ts`.
- Dead content files (`complexity.ts`, `playbook.ts`) remain untouched; prohibited from modifications.

## Code Layout
- `src/`: React 19 source code (components, content, hooks, styles, utils)
- `tests/e2e/`: End-to-end test suites (`test_landing_vibium.py`, `test_landing_fallback.py`, `conftest.py`, `test_landing.py`)
- `docs/`: Technical documentation (`skills-taxonomy.md`, `adr/001-tech-stack-decision.md`)
- Root: `AGENTS.md`, `ARCHITECTURE.md`, `FRONTEND.md`, `package.json`, `pyproject.toml`, `vite.config.ts`, `tsconfig.json`
- `.agents/`: Agent coordination metadata ONLY (never code or production tests)
