## 2026-09-17T19:28:01Z

You are Worker Remediation and Gate Hardening. Your working directory is c:\Dev\Kumu-Service\.agents\worker_remediation_1.
You MUST read the authoritative request at c:\Dev\Kumu-Service\.agents\ORIGINAL_REQUEST.md first.
Also read:
- c:\Dev\Kumu-Service\.agents\challenger_gate_1\handoff.md (CRITICAL: Full evidence of the 6 blocking findings)
- c:\Dev\Kumu-Service\.agents\reviewer_arch_1\handoff.md (Advisory finding on Q1 pricing tiers)
- c:\Dev\Kumu-Service\.agents\orchestrator_1\GATE_STATUS.md

Your exclusive write ownership:
- c:\Dev\Kumu-Service\tests\e2e\test_landing_vibium.py
- c:\Dev\Kumu-Service\tests\e2e\test_landing.py
- c:\Dev\Kumu-Service\tests\conftest.py
- c:\Dev\Kumu-Service\AGENTS.md
- c:\Dev\Kumu-Service\ARCHITECTURE.md
- c:\Dev\Kumu-Service\dist (via npm run build)

Tasks to execute:
1. Fix assertion trap A in tests/e2e/test_landing_vibium.py:
   Change line ~140 from `assert duration_text == "07:36"` to `assert "07:36" in duration_text`.
2. Fix assertion trap B in tests/e2e/test_landing_vibium.py:
   Change lines ~284-285 to handle bilingual copy:
   `assert ("Complexity Diagnosis" in body_text or "Diagnóstico de Complejidad" in body_text), "Missing 'Complexity Diagnosis' or 'Diagnóstico de Complejidad' in body copy"`
   `assert ("Matriz de Simplicidad" in body_text or "Simplicity Matrix" in body_text), "Missing 'Matriz de Simplicidad' or 'Simplicity Matrix' in body copy"`
3. Fix tests/conftest.py subprocess pipe deadlock:
   In line 61-65, change `stdout=subprocess.PIPE, stderr=subprocess.PIPE` to `stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL` to prevent Windows pipe buffer blocking.
4. Update legacy test tests/e2e/test_landing.py to align with live React 19 v2 DOM:
   - Update h1 assertion to check "margen" or "caos" (matching site.ts title "Deje de automatizar el caos. Automatice el margen.").
   - Update team section assertion from .team-member count=3 to .signal-lead (or #equipo containing "Andrés").
   - Update body copy checks to support Spanish locale ("Diagnóstico de Complejidad" or "Complexity Diagnosis").
5. Install vibium in the Python virtualenv:
   Run `uv add vibium` or `.venv\Scripts\pip.exe install vibium` so that `from vibium import browser_sync` succeeds.
6. Rebuild dist/ bundle:
   Run `npm run build`. Confirm exit code 0 and confirm that dist/ is regenerated with FloatingCta included.
7. Align Q1 in AGENTS.md and ARCHITECTURE.md:
   Update Q1 to clearly reference both the strategic consulting packages ($28,500–$98,000 USD) and diagnostic/playbook tiers ($7,500–$37,000 USD).
8. Verify:
   Run `npm run lint` and `npm run build`.
