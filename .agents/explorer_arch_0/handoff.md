# Handoff Report — Software Architect Explorer (R1, R3, R5)
**Agent**: `explorer_arch_0`  
**Working Directory**: `c:\Dev\Kumu-Service\.agents\explorer_arch_0`  
**Date**: 2026-09-17  
**Type**: Hard Handoff (Investigation Complete)  

---

## 1. Observation

1. **Framework & Dependencies Baseline (`package.json:1-28`)**:
   - `react`: `^19.1.0`, `react-dom`: `^19.1.0`
   - `d3`: `^7.9.0`
   - `framer-motion`: `^12.6.3`
   - Dev: `typescript`: `~5.8.2`, `vite`: `^6.2.3`, `@vitejs/plugin-react`: `^4.3.4`
   - Scripts: `"sync-assets"`, `"dev"`, `"build"`, `"preview"`, `"lint"` (`tsc --noEmit`).
   - Grep search for `tailwind` and `lucide` returned 0 results across the entire repository.
2. **Built Artifacts (`dist/`)**:
   - `dist/index.html` contains:
     `<script type="module" crossorigin src="/Thinking-as-a-Service/assets/index-oGYsMuq2.js"></script>`
     `<link rel="stylesheet" crossorigin href="/Thinking-as-a-Service/assets/index-C7z2_Vc7.css">`
   - `dist/Assets/index-oGYsMuq2.js` measures 436,938 bytes (~437 KB uncompressed JS).
   - `dist/Assets/index-C7z2_Vc7.css` measures 37,903 bytes (~38 KB CSS).
   - `dist/.nojekyll` exists.
3. **Unmounted Floating CTA Component (`src/components/layout/FloatingCta.tsx:18-29` vs `src/App.tsx:1-42`)**:
   - `FloatingCta.tsx` defines:
     ```tsx
     return (
       <a
         id="floating-cta"
         className={`floating-cta${visible ? ' visible' : ''}`}
         href={href}
         target="_blank"
         rel="noopener noreferrer"
       >
         {ui.floatingCta}
       </a>
     );
     ```
   - In `src/App.tsx`, `FloatingCta` is neither imported nor rendered. App only mounts:
     `IcebergProgress`, `IcebergProgressMobile`, `HeroSurface`, `DiagnosisLayer`, `EvidenceLayer`, `FormulaLayer`, `CemstwoLayer`, `SignalLayer`, `ProposalLayer`, `DepthLayer`.
4. **Outdated E2E Test Suite (`tests/e2e/test_landing.py`)**:
   - Line 11-13 (`test_landing_hero`):
     ```python
     h1 = page.locator("h1")
     expect(h1).to_contain_text("ruido")
     expect(h1).to_contain_text("complejidad")
     ```
     Actual `h1` in `src/content/site.ts:79` is `'Deje de automatizar el caos. Automatice el margen.'`.
   - Line 18-23 (`test_whatsapp_cta_visibility`):
     `cta = page.locator("#floating-cta")` — element does not exist in live DOM due to Observation 3.
   - Line 46-49 (`test_team_section_rendered`):
     ```python
     page.locator("#equipo").scroll_into_view_if_needed()
     team_members = page.locator(".team-member")
     expect(team_members).to_have_count(3)
     ```
     `SignalLayer.tsx:41-92` renders `#equipo` as `<article className="signal-lead panel" id="equipo">` with 1 advisor card and tarot sword SVG. Zero `.team-member` elements exist.
5. **Dead Files and Content Ambiguity (`src/content/`)**:
   - `src/content/complexity.ts` (172 lines) and `src/content/playbook.ts` (109 lines) have 0 import statements pointing to them across `src/`.
   - `src/content/site.ts` is the active content store used by `useI18n.ts`.
   - `FRONTEND.md:29-31` explicitly claims `complexity.ts`, `playbook.ts`, and `iceberg.ts` are editable content files.
6. **Phantom Theme Mode (`src/hooks/useThemeMode.ts:5-19` and `src/styles/tokens.css:33-52`)**:
   - `useThemeMode.ts` sets `mode` to `'day'` unconditionally and ignores the time of day.
   - `tokens.css` defines `:root[data-time-mode='rest']` with identical light theme values (`--bg: #f7f6f2`, `--ink: #121614`).
7. **Legacy Files in Root**:
   - `css/styles.css` (19,111 bytes), `js/main.js` (7,526 bytes), `js/data.js` (1,061 bytes), and `legacy/index.static.html` (161 bytes) are unreferenced legacy files.

---

## 2. Logic Chain

1. **Baseline Stability (Observation 1, 2)**:
   - The production build infrastructure operates on React 19 + TypeScript + Vite. The bundler generates valid artifacts into `dist/` with base path `/Thinking-as-a-Service/`.
   - Neither Tailwind nor Lucide are present; styling is purely CSS custom variables, and icons are custom inline SVGs.
2. **Critical Broken UI / Regressions (Observation 3, 4)**:
   - Because `FloatingCta` is omitted from `App.tsx`, end users do not receive the floating WhatsApp call-to-action on scroll, and the E2E test `test_whatsapp_cta_visibility` fails.
   - The E2E test suite in `tests/e2e/test_landing.py` is coupled to an older iteration of the site (v1 or early v2). When testing the current app, tests fail because of copy updates (`h1`), architectural layout changes (team member cards consolidated into a single executive advisor panel), and the missing floating CTA.
3. **Governance & Developer Friction (Observation 5, 6, 7)**:
   - Contradictions between `FRONTEND.md` and `src/content/` create a high hazard for incoming agents: editing `complexity.ts` or `playbook.ts` will produce no visible changes in `dist/`.
   - Unused legacy directories (`css/`, `js/`, `legacy/`) pollute search queries.
   - Therefore, clear governance documents (`AGENTS.md` and `ARCHITECTURE.md`) are urgently required to establish `src/content/site.ts` as the single source of truth, define modification boundaries, and outline canonical workflows.
4. **Stack Evaluation (Observation 1, 2)**:
   - React 19 and Vite 6 are solid and should be retained.
   - `framer-motion` is over-engineered for a single `Reveal` component and contributes to bundle bloat. It should be replaced with native CSS in an incremental refactor.
   - Monolithic D3 import should be decomposed into modular D3 packages to cut bundle size from 437 KB.

---

## 3. Caveats

- Interactive shell execution timed out during permission check, so `npm run lint` and `pytest` were not executed dynamically via terminal in this turn. However, full static analysis of `tsconfig.app.json`, `package.json`, `dist/`, and code was performed.
- `Assets/` holds heavy video binaries (>50MB total) which are duplicated into `public/Assets` by `sync-assets.mjs`. Modifying or moving these media files was out of scope for this read-only exploration turn.

---

## 4. Conclusion

The repository is a functional React 19 + TypeScript + Vite SPA, but it suffers from:
1. A missing component mount (`FloatingCta` not in `App.tsx`).
2. An outdated E2E test suite (`test_landing.py`) that does not reflect v2 DOM structures.
3. Dead content files (`complexity.ts`, `playbook.ts`) and legacy v1 clutter (`css/`, `js/`).
4. Governance void (missing `AGENTS.md` and `ARCHITECTURE.md`).

Immediate next steps for implementation agents:
- Mount `FloatingCta` in `src/App.tsx`.
- Draft `AGENTS.md` and `ARCHITECTURE.md` establishing `site.ts` as the single source of truth, canonical commands, and DoD.
- Under R4, migrate and update E2E tests into Vibium (with Playwright fallback) to test the actual v2 DOM elements.

---

## 5. Verification Method

To independently verify these findings:
1. **Verify Unmounted CTA**: Inspect `src/App.tsx`. Confirm `FloatingCta` is not imported or rendered in lines 1-42. Inspect `src/components/layout/FloatingCta.tsx` line 20 to see `id="floating-cta"`.
2. **Verify Dead Content Files**: Grep for `content/complexity` and `content/playbook` across `src/`. Confirm 0 import references.
3. **Verify H1 Copy Discrepancy**: Inspect `src/content/site.ts` line 79 (`title: 'Deje de automatizar el caos. Automatice el margen.'`) and compare with `tests/e2e/test_landing.py` line 12-13.
4. **Verify Build Output**: Inspect `dist/Assets/` to confirm bundle sizes (`index-oGYsMuq2.js` ~437 KB, `index-C7z2_Vc7.css` ~38 KB).
5. **Verify Invalidation**: If someone imports `<FloatingCta />` in `App.tsx` and updates `test_landing.py` assertions to match `site.ts` titles and `.signal-lead`, the defects noted will be resolved.
