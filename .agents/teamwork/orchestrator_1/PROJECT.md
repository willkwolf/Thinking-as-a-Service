# Project: Etapa 0 — Spike Exploratorio No Destructivo: Descubrimiento, Mapeo y Preparación del Entorno
**Repository**: `Thinking-as-a-Service` (`c:\Dev\Kumu-Service`)  
**Scope**: Etapa 0 Discovery & Reverse Engineering Spike  
**Authoritative Request**: `.agents/teamwork/ORIGINAL_REQUEST.md`  
**Governance Framework**: `AGENTS.md` and `openwiki/`

---

## Architecture of the Spike Documentation in OpenWiki

To ensure 100% non-destructive isolation per Requirement R3 and R4:
1. **Master Entry Point (`openwiki/START-HERE.md`)**:
   - Primary entry door for the redesign spike.
   - Summarizes: Objective, Current Status ("Etapa 0 Completada"), Active Stage (Etapa 0), Completed Stages, Next Entry Point (Etapa 1), Catalog of Spike Documents, Active Decisions, and Decoupled Rollback Protocol.
2. **Complementary Reference Link in Master Hub (`openwiki/index.md`)**:
   - The master hub `openwiki/index.md` remains 100% intact in its pre-existing structure (lines 1 to 103).
   - Complementary Section 4 (`## 4. Spike Exploratorio: Rediseño del Sitio Web`) appended linking to `openwiki/START-HERE.md`.
3. **Dedicated Spike Storage (`openwiki/spike-etapa-0/`)**:
   - `openwiki/spike-etapa-0/mapa-repositorio.md`: Complete repository mapping, active modules (`src/`, `tests/`, `docs/`, `openwiki/`, `Assets/`) vs dead/legacy modules (`legacy/`, `css/`, `js/`, `src/content/complexity.ts`, `src/content/playbook.ts`).
   - `openwiki/spike-etapa-0/inventario-capacidades.md`: Operational capabilities, runtime versions (Node 22, Python 3.13, uv 0.9.3), canonical scripts, compiler flags, and dual-engine testing architecture (Vibium W3C BiDi + Playwright fallback with 5 justifications).
   - `openwiki/spike-etapa-0/inventario-referencias-activos.md`: Full catalog of external reference repository (`morluto/rea` in `references/rea`), Lumena Partners (`lumena-partners.com`), Option Peppermint (`axiom.peppermint.id`), and Action PaperMind, including complete design token comparison and asset inventory.
   - `openwiki/spike-etapa-0/distinciones-peppermint-papermind.md`: Empirical 9-dimensional distinction matrix contrasting Option Peppermint vs Action PaperMind with verbatim evidence and citations.

---

## Feature Inventory (Merged Survey Findings)

Every finding from the 3 Explorers (`explorer_env_1`, `explorer_rea_1`, `explorer_refs_1`) is assigned to its respective documentation deliverable:

| # | Finding / Feature | Category | Source | Assigned Deliverable | Status |
|---|---|---|---|---|---|
| 1 | FIND-ENV-001: Subdirectorios legacy/, css/, js/ son código muerto v1 | HECHO | explorer_env_1 | `mapa-repositorio.md` | DONE |
| 2 | FIND-ENV-002: complexity.ts y playbook.ts tienen 0 imports en src/ | HECHO | explorer_env_1 | `mapa-repositorio.md` | DONE |
| 3 | FIND-ENV-003: site.ts es el único SSOT bilingüe activo | HECHO | explorer_env_1 | `mapa-repositorio.md` | DONE |
| 4 | FIND-ENV-004: iceberg.ts exclusivo para IDs estructurales en useIcebergDepth | HECHO | explorer_env_1 | `mapa-repositorio.md` | DONE |
| 5 | FIND-ENV-005: Stack frontend React 19.1.0, React-DOM 19.1.0, D3 7.9.0 | HECHO | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 6 | FIND-ENV-006: Bundler Vite 6.2.3, TypeScript 5.8.2 | HECHO | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 7 | FIND-ENV-007: Suite de pruebas Python 3.13, Vibium 0.1.0, Playwright 1.58.0 | HECHO | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 8 | FIND-ENV-008: Versiones CLI locales: Node v22.19.0, npm 10.9.3, Python 3.13.5 | OBSERVACIÓN | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 9 | FIND-ENV-009: Base URL '/Thinking-as-a-Service/' para GitHub Pages SPA | HECHO | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 10 | FIND-ENV-010: Asset pipeline sync-assets.mjs excluye video 44.8 MB | HECHO | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 11 | FIND-ENV-011: TypeScript strict: true, noUnusedLocals, noUnusedParameters | HECHO | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 12 | FIND-ENV-012: Jerarquía de entrada: index.html -> main.tsx -> App.tsx | HECHO | explorer_env_1 | `mapa-repositorio.md` | DONE |
| 13 | FIND-ENV-013: Diseño Crema Editorial: 100% CSS Custom Properties, 0 Tailwind | HECHO | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 14 | FIND-ENV-014: 8 capas canónicas del Iceberg en App.tsx | HECHO | explorer_env_1 | `mapa-repositorio.md` | DONE |
| 15 | FIND-ENV-015: Arquitectura de pruebas dual Vibium BiDi + Playwright | HECHO | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 16 | FIND-ENV-016: 5 justificaciones técnicas explícitas para Playwright | HECHO | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 17 | FIND-ENV-017: git status reporta solo ?? references/; src/ limpio | OBSERVACIÓN | explorer_env_1 | `START-HERE.md` | DONE |
| 18 | FIND-ENV-018: npm run build y npm run lint pasan con exit code 0 | OBSERVACIÓN | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 19 | FIND-ENV-019: GitHub Actions deploy-pages.yml en Node 22 | HECHO | explorer_env_1 | `inventario-capacidades.md` | DONE |
| 20 | FIND-ENV-020: Prohibido modificar src/ en Etapa 0 | DECISIÓN | explorer_env_1 | `START-HERE.md` | DONE |
| 21 | FIND-REA-001: morluto/rea es CLI/MCP v6.8.0 en TypeScript 7 | HECHO | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 22 | FIND-REA-002: morluto/rea website/ es HTML5/CSS3/ESM estático sin npm | HECHO | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 23 | FIND-REA-003: Tokens CSS de morluto/rea y paleta Catppuccin Mocha | HECHO | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 24 | FIND-REA-004: Guía de estilo de rea prohíbe gradientes decorativos y sombras | HECHO | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 25 | FIND-REA-005: data-step-comparison alterna código y notas de análisis | OBSERVACIÓN | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 26 | FIND-REA-006: theme.js síncrono en head previene FOUC y sincroniza storage | OBSERVACIÓN | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 27 | FIND-REA-007: [data-home-nav] con details nativo alterna sidebar y drawer | OBSERVACIÓN | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 28 | FIND-REA-008: 5 figuras técnicas SVG con estilos dark-mode embebidos | OBSERVACIÓN | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 29 | FIND-REA-009: Filosofía rea coincide con Anti-Slop de AGENTS.md | INFERENCIA | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 30 | FIND-REA-010: .agent-terminal ergonómico para interacción con IA | INFERENCIA | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 31 | FIND-REA-011: Adopción de data-step-comparison para contraste Caos vs Margen | HIPÓTESIS | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 32 | FIND-REA-012: Implementar AgentTerminal en componentes React futuros | RECOMENDACIÓN | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 33 | FIND-REA-013: Catppuccin Mocha para futuro modo oscuro accesible | RECOMENDACIÓN | explorer_rea_1 | `inventario-referencias-activos.md` | DONE |
| 34 | FIND-REA-014: references/rea preservado como solo lectura aislado | DECISIÓN | explorer_rea_1 | `START-HERE.md` | DONE |
| 35 | FIND-REF-001: Lumena Partners es boutique suiza de asesoría C-Suite | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 36 | FIND-REF-002: Lumena Partners desarrollado por Cocota Studio | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 37 | FIND-REF-003: Tipografía TWK Lausanne y Roboto Mono en Lumena | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 38 | FIND-REF-004: Paleta ecru #f6f4e9, spruce green #073B3A, oro #FFF4B0 | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 39 | FIND-REF-005: Citas académicas Hackman, McKinsey, Bain, MIT Sloan | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 40 | FIND-REF-006: Estructura tripartita: Dilema -> Enfoque -> Resultado | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 41 | FIND-REF-007: Sobriedad ejecutiva sin tácticas direct-response | OBSERVACIÓN | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 42 | FIND-REF-008: Axiom Research creado por Peppermint Tech LLC (Awwwards HM 2026) | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 43 | FIND-REF-009: Stack Axiom: Next.js, Turbopack, Tailwind, Canvas WebGL | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 44 | FIND-REF-010: Tipografía Funnel Display (164px) y Space Mono | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 45 | FIND-REF-011: Paleta obsidiana #0c0c0d, cursor ámbar rgb(218,132,10) | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 46 | FIND-REF-012: Cursor ámbar flotante, reloj CEST y tags de telemetría | HECHO | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 47 | FIND-REF-013: Taxonomía de complejidad: Coherencia, Atractores, Bifurcaciones | HECHO | explorer_refs_1 | `distinciones-peppermint-papermind.md` | DONE |
| 48 | FIND-REF-014: Origen de Action PaperMind en Action Method de Scott Belsky | HECHO | explorer_refs_1 | `distinciones-peppermint-papermind.md` | DONE |
| 49 | FIND-REF-015: Distinción epistemológica: Digital/Especulativo vs Analógico/Ejecutable | HECHO | explorer_refs_1 | `distinciones-peppermint-papermind.md` | DONE |
| 50 | FIND-REF-016: Alineación de Kumu-Service con las 3 referencias | OBSERVACIÓN | explorer_refs_1 | `distinciones-peppermint-papermind.md` | DONE |
| 51 | FIND-REF-017: Cumplimiento Anti-Slop en Lumena y Axiom | INFERENCIA | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 52 | FIND-REF-018: Vía de síntesis: ecru exterior + telemetría D3 interior | HIPÓTESIS | explorer_refs_1 | `distinciones-peppermint-papermind.md` | DONE |
| 53 | FIND-REF-019: Mantener Crema Editorial diurno (--bg: #f7f6f2) | RECOMENDACIÓN | explorer_refs_1 | `inventario-referencias-activos.md` | DONE |
| 54 | FIND-REF-020: Documentación en OpenWiki desacoplada sin tocar src/ | DECISIÓN | explorer_refs_1 | `START-HERE.md` | DONE |

---

## Milestones

| # | Name | Scope | Dependencies | Status |
|---|---|---|---|---|
| M1 | Spike Hub & Non-Destructive Index Integration | Crear `openwiki/START-HERE.md` y agregar sección referencial complementaria en `openwiki/index.md` | Survey complete | DONE |
| M2 | Local Environment & Capabilities Documentation | Redactar `openwiki/spike-etapa-0/mapa-repositorio.md` y `openwiki/spike-etapa-0/inventario-capacidades.md` | M1 | DONE |
| M3 | External References & Distinction Matrix Documentation | Redactar `openwiki/spike-etapa-0/inventario-referencias-activos.md` y `openwiki/spike-etapa-0/distinciones-peppermint-papermind.md` | M1 | DONE |
| M4 | Gate Verification & Safeguard Audit | Reviewer 1 & 2, Challenger 1 & 2, Forensic Auditor veredictos en `GATE_STATUS.md` | M1, M2, M3 | DONE (Gate PASSED) |

---

## Interface & File Contracts
- `openwiki/index.md`: Conserva íntegramente sus 103 líneas previas. Solo admite la adición de una sección al final `## 4. Spike Exploratorio: Rediseño del Sitio Web` con enlace hacia `START-HERE.md`.
- `openwiki/START-HERE.md`: Punto de entrada unificado para el Spike.
- `openwiki/spike-etapa-0/*`: Todos los documentos analíticos de la Etapa 0 aislados en esta carpeta.
- `src/*`: MODIFICACIÓN ESTRICTAMENTE PROHIBIDA (Zero-touch invariant: 0 files modified).
