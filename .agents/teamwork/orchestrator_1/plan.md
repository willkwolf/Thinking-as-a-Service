# Project Orchestration Plan: Transformación Comercial, Metodológica y Operativa de Thinking-as-a-Service

## Objective
Coordinate and execute the complete transformation of `Thinking-as-a-Service` across all 6 requirements (R1-R6) according to `ORIGINAL_REQUEST.md`, `AGENTS.md`, and `ARCHITECTURE.md`.

## Workflow Phases
- **Phase 0: Survey & Scope Mapping**
  - Spawn 3 parallel Explorers:
    1. `explorer_survey_gov_biz`: Explore governance, OpenWiki, Hipotesis.md, PlayBook, commercial packaging, SOW/PoC kit needs.
    2. `explorer_survey_ui_ux`: Explore frontend architecture, sections, tokens, Crema Editorial, responsive breakpoints, Kumu embeds, CEMSTWO D3 graph.
    3. `explorer_survey_eng_qa`: Explore codebase layout, dead code (`css/`, `js/`, `legacy/`), build pipeline, tests (Vibium / Playwright), assets, types.
  - Synthesize reports into `PROJECT.md` Feature Inventory and Architecture.

- **Phase 1: Decomposition & Dual Track Setup**
  - Track A: Implementation Track (Milestones M1 to M5)
    - M1: Gobernanza & OpenWiki (Hierarchy, Hipotesis.md classification, traceability Hito 0-6, 14-day viability assessment).
    - M2: Estrategia Comercial & SSOT (EBITDA positioning, Land & Expand, update `src/content/site.ts` ES/EN, preserve dead files intact).
    - M3: UX/UI & Visual Intelligence (Single page vs multi-page decision, section audit, Kumu embeds, CEMSTWO D3 no hairballs, responsive).
    - M4: Software Engineering & Repo Sanitation (Isolate/clean dead code, sub-path verification, lint & build clean).
    - M5: Kit Operativo, Comercial y Legal PoC (Discovery, SOW, 14-day schedule, NDA with legal disclaimer, RACI, Phase 2 close).
  - Track B: E2E Testing Track (Milestone M6 Test Suite & Infra)
    - Test infra, runner, Tiers 1-4 test cases, publish `TEST_READY.md`.

- **Phase 2: Execution & Gating**
  - Dispatch sub-orchestrators / workers per milestone.
  - Reviewer, Challenger, and Forensic Auditor checks for each milestone.
  - Final Milestone: Pass 100% of E2E test suite + Phase 2 Adversarial coverage hardening.

- **Phase 3: Final Synthesis & Victory Claim**
  - Human report, handoff.md, verify all acceptance criteria satisfied.
