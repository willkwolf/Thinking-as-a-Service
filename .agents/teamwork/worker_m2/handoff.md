# Handoff Report: Commercial Strategy, Value Proposition & Land & Expand Packaging (M2)

**Document ID:** `HANDOFF-M2-COMMERCIAL-001`  
**Agent:** `worker_m2` (Teamwork Worker Subagent)  
**Date:** 2026-10-15  
**Working Directory:** `c:\Dev\Kumu-Service\.agents\teamwork\worker_m2\`  
**Target Milestone:** Milestone M2 (Estrategia Comercial & SSOT)  
**Downstream Dependents:** Milestone M3 (UX/UI & Visual Intelligence), Milestone M5 (PoC Kit), Milestone M6 (QA Gate)

---

## 1. Observation

1. **Target File State**:
   - `src/content/site.ts` is the active Single Source of Truth (SSOT), directly consumed by `src/hooks/useI18n.ts` and distributed across all 8 iceberg layers and layout components.
   - `src/content/complexity.ts` (168 lines) and `src/content/playbook.ts` (109 lines) are quarantined legacy files with 0 active imports in the build graph. They were not modified (0 bytes changed).
2. **Value Proposition Alignment**:
   - The hero headline (`"Deje de automatizar el caos. Automatice el margen."`) was preserved verbatim across all Spanish contexts.
   - Ecological and academic vocabulary (*"recursos naturales"*, *"condiciones biofísicas"*, *"ontologías en conflicto"*) was purged from user-facing copy in both Spanish and English.
   - The value proposition was re-anchored on financial metrics: stopping EBITDA destruction (10.2% annual tax based on Warwick/GSI data), identifying zombie initiatives, decoupling critical interfaces, and eliminating operational silos.
3. **Packaging Architecture**:
   - Restructured `pricing.packages` into the two-phase "Land & Expand" ladder:
     - **Phase 1 (Entry / Land):** "Executive Complexity X-Ray" / "Radiografía de Complejidad Organizacional" in 14 days at a fixed price of $28,500 USD (`id: 'exploration'`), delivering a Private Interactive Snapshot Graph + Playbook de Poda/Simplificación + ISO 30401 scorecard + 90-min C-Suite briefing.
     - **Phase 2 (Expansion / Expand):** "Forward Deployed Simplification & Live Ontology" monthly/quarterly FDE Retainer ($68,000 / $98,000 USD, `id: 'modeling'` and `id: 'gestation'`) assigned strictly to critical nodes.
4. **Invariant Preservation**:
   - Hourly billing rates (`@$300/hr`, `@$229/hr`) remain purged across all copy.
   - Procurement effort benchmarks (`~115 hrs`, `~310 hrs`, `~470 hrs`) and ISO 30401 knowledge artifact ontology remain intact.
   - Exact test locators and strings (`"10.2%"`, `"74%"`, `"ISO 30401"`, `"07:36"`, `"Andrés López Astudillo"`, `"PhD"`, `"pre-ia"`, `"enfoque sistémico"`, `"No vendemos software"`, `"diseño organizacional"`, `[aria-label^='T:']`, `[aria-label^='E:']`, `[aria-label^='C:']`) were validated and preserved.
5. **Command Output Observations**:
   - `npm run lint`: Exited with code 0 (`tsc --noEmit`, 0 diagnostics).
   - `npm run build`: Exited with code 0 (Mirrored assets, Vite bundled `dist/app-assets/index-BY8KXdvx.js` 349.36 kB, `dist/app-assets/index-B-WVon53.css` 48.32 kB).
   - `npm run test:gate`: Exited with code 0 (Lint passed, Build passed, Vibium passed 8/8 tests in 46.09s).
   - Playwright fallback (`pytest tests/e2e/test_landing_fallback.py`): Exited with code 0 (8/8 tests passed in 25.86s).

---

## 2. Logic Chain

1. **Step 1 (Root Cause & Strategic Context)**: `Hipotesis.md` and `survey_commercial_ux_report.md` identified that enterprise buyers (CEOs, COOs, CFOs) experience procurement friction when presented with broad, open-ended 4-week to 3-month consulting packages as their initial engagement. A frictionless acquisition requires a closed-scope entry product: a 14-day "Executive Complexity X-Ray" with tangible deliverables (Snapshot Graph + Playbook de Poda) at a fixed fee, which naturally generates the information asymmetry shock needed to sell Phase 2 (FDE Retainer).
2. **Step 2 (Bilingual SSOT Harmonization)**: Because `src/content/site.ts` is the sole active source of truth, updating `siteContent.es` and `siteContent.en` simultaneously ensures that both Spanish and English executive visitors receive the exact same value proposition, deliverable definitions, and procurement notes.
3. **Step 3 (Component State Compatibility)**: In `ProposalLayer.tsx`, the initial package selection state is initialized to `'exploration'` (`useState<string>('exploration')`). Retaining `id: 'exploration'`, `id: 'modeling'`, and `id: 'gestation'` ensures that the React component renders seamlessly without requiring layout refactoring or breaking existing button click handlers.
4. **Step 4 (Test Invariant Defense)**: Automated tests (`test_landing_vibium.py`, `test_landing_fallback.py`) strictly assert the presence of specific keywords (`"Deje de automatizar el caos. Automatice el margen."`, `"10.2%"`, `"74%"`, `"07:36"`, `"Andrés López Astudillo"`, `"~115 hrs"`, `"artefactos de conocimiento"`, `"ISO 30401"`). All changes were engineered to preserve every single test anchor while elevating the commercial tone.
5. **Step 5 (Strict Governance Compliance)**: `AGENTS.md` and `PROJECT.md` strictly prohibit touching `complexity.ts` and `playbook.ts`. Zero modifications were made to those files.

---

## 3. Caveats

1. **Procurement Benchmark Effort vs. Billing Invariant**: Procurement committees often demand estimated team dedication hours (`~115 hrs`, `~310 hrs`, `~470 hrs`) to process vendor homologation checklists. As mandated, these estimates are explicitly presented under an asterisk note (`*`) as a non-billable metric, while all contractual billing is fixed-scope for ISO 30401 deliverables.
2. **Kumu Embed Cross-Origin Loading in Automated BiDi Runners**: On slow network connections or external third-party outages at `embed.kumu.io`, iframe loading times may vary; tests rely on desktop viewport sizing and container locator checks, backed by Playwright fallback inspection.

---

## 4. Conclusion

Milestone M2 is **100% complete**:
- The commercial strategy and value proposition in `src/content/site.ts` have been re-anchored on EBITDA destruction, operational silos, and pre-AI reality auditing, with complete elimination of academic/ecological jargon.
- The "Land & Expand" packaging model has been fully implemented across Spanish and English: Phase 1 Executive Complexity X-Ray in 14 days at fixed price ($28,500) and Phase 2 Forward Deployed Simplification & Live Ontology FDE Retainers ($68,000 / $98,000).
- Anti-hourly billing invariants, required test locators, and persona credentials were preserved with zero regressions.
- The 3-tier regression gate (`npm run test:gate`) passes with exit code 0.

---

## 5. Verification Method

An independent auditor or downstream agent can verify this work by running:

```powershell
# 1. Typecheck (Must exit with code 0, 0 diagnostics)
npm run lint

# 2. Production Build (Must sync assets and compile dist/ bundle with code 0)
npm run build

# 3. Canonical Test Gate (Lint + Build + Vibium E2E suite, 8/8 passing)
npm run test:gate

# 4. Playwright Fallback Test Suite (Cross-engine verification, 8/8 passing)
.venv\Scripts\pytest.exe tests/e2e/test_landing_fallback.py

# 5. Git Diff Inspection (Confirm only src/content/site.ts was modified)
git diff --stat src/content/
# Expected: src/content/site.ts | Modified
# Quarantined files complexity.ts and playbook.ts | Untouched (0 diff)
```
