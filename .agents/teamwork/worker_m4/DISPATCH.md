## 2026-10-15T06:36:43Z
You are worker_m4, a Teamwork Worker subagent.
Your Working Directory: c:\Dev\Kumu-Service\.agents\teamwork\worker_m4\
Original Request path: c:\Dev\Kumu-Service\.agents\teamwork\ORIGINAL_REQUEST.md
Survey Report: c:\Dev\Kumu-Service\.agents\teamwork\explorer_survey_3\survey_tech_qa_report.md
PROJECT document: c:\Dev\Kumu-Service\.agents\teamwork\orchestrator_1\PROJECT.md

Exclusive File Ownership: You own `scripts/sync-assets.mjs` (and build scripts if needed).

Tasks:
1. Optimize `scripts/sync-assets.mjs` to mirror necessary assets while avoiding copying unreferenced heavy media (`El_Colapso_de_la_Incertidumbre.mp4`, 44.8 MB) to `dist/Assets/` during build/sync, while keeping the raw file safe in root `Assets/`.
2. Verify repository hygiene: ensure `css/`, `js/`, and `legacy/` remain isolated and not imported.
3. Verify that `npm run lint` (`tsc --noEmit`) and `npm run build` exit with code 0.
4. Verify that all asset URLs and preload paths respect the sub-path `/Thinking-as-a-Service/`.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_preview_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Write your changes report to `c:\Dev\Kumu-Service\.agents\teamwork\worker_m4\changes.md` and handoff report to `c:\Dev\Kumu-Service\.agents\teamwork\worker_m4\handoff.md`.
Notify me when done using send_message.
