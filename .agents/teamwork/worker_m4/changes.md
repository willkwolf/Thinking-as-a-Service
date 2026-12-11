# Changes Report: Software Engineering & Pipeline Optimization (M4)

**Agent:** `worker_m4`  
**Milestone:** M4 (Software Engineering, Pipeline Optimization & Repository Hygiene)  
**Date:** 2026-10-15  
**Working Directory:** `c:\Dev\Kumu-Service\.agents\teamwork\worker_m4\`

---

## 1. Summary of Changes

In accordance with dispatch instructions and `PROJECT.md` specifications, worker_m4 has optimized the asset synchronization pipeline, verified complete isolation of legacy static code, verified sub-path hosting compliance, and confirmed strict TypeScript typecheck and clean production bundling.

### Files Modified

| File Path | Nature of Modification | Rationale / Design Decision |
|---|---|---|
| `scripts/sync-assets.mjs` | Optimized sync logic with exclusion filter & cache pruning | Prevents bundling unreferenced heavy media (`El_Colapso_de_la_Incertidumbre.mp4`, 44.87 MB) into `public/Assets/` and `dist/Assets/`, reducing deployment payload by 78.3% while preserving raw master file intact in root `Assets/`. |

---

## 2. Detailed Code Modifications

### `scripts/sync-assets.mjs`

#### Code Diff Summary
```javascript
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { basename } from 'node:path';

if (!existsSync('Assets')) {
  console.log('sync-assets: no Assets/ folder, skipping');
  process.exit(0);
}

// Heavy media files kept safe in root Assets/ but excluded from deployment bundles
const EXCLUDED_ASSETS = new Set([
  'El_Colapso_de_la_Incertidumbre.mp4',
]);

// Clean public/Assets before sync to prevent stale or excluded assets from persisting
if (existsSync('public/Assets')) {
  rmSync('public/Assets', { recursive: true, force: true });
}
mkdirSync('public/Assets', { recursive: true });

// Also prune from dist/Assets if present from legacy builds
for (const excludedFile of EXCLUDED_ASSETS) {
  const distFile = `dist/Assets/${excludedFile}`;
  if (existsSync(distFile)) {
    rmSync(distFile, { force: true });
    console.log(`sync-assets: purged stale ${distFile}`);
  }
}

let skippedCount = 0;

cpSync('Assets', 'public/Assets', {
  recursive: true,
  filter: (source) => {
    const filename = basename(source);
    if (EXCLUDED_ASSETS.has(filename)) {
      console.log(`sync-assets: excluding unreferenced heavy media '${filename}'`);
      skippedCount++;
      return false;
    }
    return true;
  },
});

console.log(`sync-assets: successfully mirrored Assets/ → public/Assets/ (${skippedCount} heavy unreferenced media excluded, raw source intact in Assets/)`);
```

#### Key Implementation Details
1. **Safety of Master Assets**: The raw file `Assets/El_Colapso_de_la_Incertidumbre.mp4` (44,869,918 bytes) is left completely untouched in root `Assets/`.
2. **Selective Filtering**: `fs.cpSync` evaluates every item with `filter: (source) => ...`. When the filename matches `EXCLUDED_ASSETS`, copying is aborted for that file.
3. **Stale Cache Elimination**: Before copying, `public/Assets/` is cleanly reset with `rmSync(..., { recursive: true, force: true })`, preventing older builds or unpruned git clones from retaining excluded files.
4. **Post-Build Prune Guard**: Stale copies in `dist/Assets/` from previous runs are explicitly purged if present.

---

## 3. Quantitative Payload Verification

Forensic measurements of directory payloads before and after optimization:

| Directory | Pre-Optimization Size | Post-Optimization Size | Delta / Reduction | Status |
|---|---|---|---|---|
| Root `Assets/` | 54.63 MB (57,288,574 B) | 54.63 MB (57,288,574 B) | 0 B (Preserved) | **SAFE & INTACT** |
| `public/Assets/` | 54.63 MB (57,288,574 B) | 11.84 MB (12,418,656 B) | -42.79 MB (-78.3%) | **OPTIMIZED** |
| `dist/Assets/` | 54.63 MB (57,288,574 B) | 11.84 MB (12,418,656 B) | -42.79 MB (-78.3%) | **OPTIMIZED** |

Specific file existence checks:
- `Assets/El_Colapso_de_la_Incertidumbre.mp4`: `true`
- `public/Assets/El_Colapso_de_la_Incertidumbre.mp4`: `false`
- `dist/Assets/El_Colapso_de_la_Incertidumbre.mp4`: `false`

Active media files (`visual-mapping-full.mp4` 8.81 MB, `visual-mapping-poster.jpg` 42.8 KB, `equipo/espada.png` 677 KB, and team portraits) remain 100% mirrored and operational.

---

## 4. Repository Hygiene Audit Findings

Forensic verification of legacy and dead code isolation:

1. **`css/` Directory (`css/styles.css`, 19.1 KB)**:
   - Zero active imports across `src/` and `index.html`.
   - Confirmed absent from Vite bundle output `dist/`.
   - Maintained in strict read-only quarantine.
2. **`js/` Directory (`js/data.js` 1 KB, `js/main.js` 7.5 KB)**:
   - Zero active imports across `src/` and `index.html`.
   - Confirmed absent from Vite bundle output `dist/`.
   - Maintained in strict read-only quarantine.
3. **`legacy/` Directory (`legacy/index.static.html`, 161 B)**:
   - Zero incoming references in build configuration or application code.
   - Preserved as historical placeholder per AGENTS.md Q6.
4. **Dead Content Files (`src/content/complexity.ts` & `src/content/playbook.ts`)**:
   - Audited: 0 incoming imports in `src/`.
   - Preserved without modification per strict prohibition in AGENTS.md § 4.2.

---

## 5. Sub-path Hosting (`/Thinking-as-a-Service/`) Compliance

1. **Active Content Store (`src/content/site.ts`)**:
   - All asset URLs utilize dynamic base URL interpolation:
     - Line 307: `${import.meta.env.BASE_URL}Assets/visual-mapping-poster.jpg`
     - Line 308: `${import.meta.env.BASE_URL}Assets/visual-mapping-full.mp4`
     - Line 373: `${import.meta.env.BASE_URL}Assets/equipo/espada.png`
     - Lines 834, 835, 900 (English locale mirror).
   - Zero hardcoded root paths (`/Assets/...`) in active application code.
2. **HTML Preload & Script Injection**:
   - `index.html:19` preload `<link rel="preload" href="/Assets/visual-mapping-poster.jpg" as="image" />` is automatically transformed by Vite into `<link rel="preload" href="/Thinking-as-a-Service/Assets/visual-mapping-poster.jpg" as="image" />` in `dist/index.html:19`.
   - Scripts and styles are isolated to `dist/app-assets/` prefixed with `/Thinking-as-a-Service/`.
3. **Internal Navigation**:
   - Pure hash fragments (`#iceberg-surface`, `#iceberg-diagnosis`, etc.) ensuring identical routing behavior under GitHub Pages sub-path or local dev server.

---

## 6. Verbatim Build & Quality Gate Execution

### 1. `npm run lint`
- **Command:** `tsc --noEmit`
- **Exit Code:** `0`
- **Output:** Clean, 0 diagnostics, 0 warnings.

### 2. `npm run build`
- **Command:** `npm run sync-assets && tsc -p tsconfig.app.json --noEmit && vite build`
- **Exit Code:** `0`
- **Output:**
  ```
  sync-assets: excluding unreferenced heavy media 'El_Colapso_de_la_Incertidumbre.mp4'
  sync-assets: successfully mirrored Assets/ → public/Assets/ (1 heavy unreferenced media excluded, raw source intact in Assets/)
  vite v6.4.2 building for production...
  ✓ 634 modules transformed.
  dist/index.html                       1.28 kB │ gzip:   0.66 kB
  dist/app-assets/index-B-WVon53.css   48.32 kB │ gzip:   9.03 kB
  dist/app-assets/index-CLNcG0CN.js   346.46 kB │ gzip: 107.23 kB
  ✓ built in 13.41s
  ```

### 3. `npm test` (`npm run test:vibium`)
- **Command:** `.venv\Scripts\pytest.exe tests/e2e/test_landing_vibium.py`
- **Exit Code:** `0`
- **Output:** `7 passed in 39.40s`

### 4. `npm run test:playwright`
- **Command:** `.venv\Scripts\pytest.exe tests/e2e/test_landing_fallback.py`
- **Exit Code:** `0`
- **Output:** `5 passed in 16.80s`

### 5. `npm run test:gate`
- **Command:** `npm run lint && npm run build && npm test`
- **Exit Code:** `0`
- **Output:** Sequential execution of all 3 tiers passed with 0 errors.
