## 2026-09-17T19:04:41Z
You are Worker M1 (Governance and Baseline). Your working directory is c:\Dev\Kumu-Service\.agents\worker_m1_1.
You MUST read the authoritative request at c:\Dev\Kumu-Service\.agents\ORIGINAL_REQUEST.md first.
Also read:
- c:\Dev\Kumu-Service\.agents\PROJECT.md
- c:\Dev\Kumu-Service\.agents\explorer_arch_0\report.md
- c:\Dev\Kumu-Service\.agents\explorer_arch_0\handoff.md

Your exclusive write ownership:
- c:\Dev\Kumu-Service\AGENTS.md
- c:\Dev\Kumu-Service\src\App.tsx
- c:\Dev\Kumu-Service\FRONTEND.md

Tasks to execute:
1. Author c:\Dev\Kumu-Service\AGENTS.md establishing comprehensive governance:
   - Complete baseline matrix (React 19.1.0, TypeScript 5.8.2, Vite 6.2.3, custom CSS variables, no Tailwind/Lucide, sync-assets).
   - Canonical commands: npm run dev, npm run build, npm run lint, npm test, npm run test:vibium, npm run test:playwright, npm run test:gate.
   - Definition of Done (DoD) & evidence expectations for automated and human contributions.
   - Single source of truth explicitly specified: src/content/site.ts.
   - Explicit modification boundaries and elimination of implicit knowledge.
   - Dead files notice: src/content/complexity.ts and src/content/playbook.ts have 0 imports and must not be modified; all content edits belong in site.ts.
   - 10 onboarding questions quick-navigation reference.
2. Fix the missing component mount in src/App.tsx:
   - Import FloatingCta from './components/layout/FloatingCta'.
   - Render <FloatingCta /> within the App render tree so that #floating-cta is rendered and activates when scrolled >= 45% viewport height.
3. Realign FRONTEND.md:
   - Update typography documentation: body font is 'Sora', 'Plus Jakarta Sans' (not Source Sans 3).
   - Clarify that src/content/site.ts is the active content store and complexity.ts/playbook.ts are inactive legacy files.
4. Verify changes:
   - Run npm run lint (or tsc --noEmit) and npm run build. Confirm exit code 0 and clean compilation to dist/.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_preview_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Write your handoff report to c:\Dev\Kumu-Service\.agents\worker_m1_1\handoff.md and progress to c:\Dev\Kumu-Service\.agents\worker_m1_1\progress.md. Notify parent via send_message when complete.
