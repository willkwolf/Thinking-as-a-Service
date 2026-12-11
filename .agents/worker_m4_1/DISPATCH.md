## 2026-09-17T19:09:03Z

You are Worker M4 (Testing Architecture Vibium Primary & E2E Migration). Your working directory is c:\Dev\Kumu-Service\.agents\worker_m4_1.
You MUST read the authoritative request at c:\Dev\Kumu-Service\.agents\ORIGINAL_REQUEST.md first.
Also read:
- c:\Dev\Kumu-Service\.agents\PROJECT.md
- c:\Dev\Kumu-Service\.agents\explorer_qa_0\report.md
- c:\Dev\Kumu-Service\.agents\explorer_qa_0\handoff.md
- c:\Dev\Kumu-Service\AGENTS.md
- c:\Dev\Kumu-Service\tests\e2e\test_landing.py

Your exclusive write ownership:
- c:\Dev\Kumu-Service\package.json
- c:\Dev\Kumu-Service\pyproject.toml
- c:\Dev\Kumu-Service\tests\e2e\test_landing_vibium.py
- c:\Dev\Kumu-Service\tests\e2e\test_landing_fallback.py
- c:\Dev\Kumu-Service\tests\conftest.py

Tasks to execute:
1. Update c:\Dev\Kumu-Service\package.json scripts to expose canonical commands:
   - "test": "npm run test:vibium"
   - "test:vibium": ".venv\\Scripts\\pytest.exe tests/e2e/test_landing_vibium.py"
   - "test:playwright": ".venv\\Scripts\\pytest.exe tests/e2e/test_landing_fallback.py"
   - "test:all": ".venv\\Scripts\\pytest.exe tests/e2e/"
   - "test:gate": "npm run lint && npm run build && npm run test"
2. Update c:\Dev\Kumu-Service\pyproject.toml to include "vibium>=0.1.0" under dependencies.
3. Author c:\Dev\Kumu-Service\tests\e2e\test_landing_vibium.py as the PRIMARY E2E test suite:
   - Implement all 7 landing page test scenarios with Vibium:
     1. Hero Section & Copy: Title "Deje de automatizar el caos. Automatice el margen.", subheadline, editorial branding.
     2. WhatsApp Floating CTA: Verify presence of #floating-cta, scroll down past 45% of viewport, verify .visible class is added, verify href matches wa.me.
     3. Video Player Module: Verify video element, controls attribute, duration metadata "07:36".
     4. Team / Executive Advisor: Verify #equipo / .signal-lead renders PhD Andrés López Astudillo.
     5. Kumu Embeds: Verify 2 kumu-embed iframes on desktop view.
     6. CEMSTWO Interactive SVG Graph: Verify .cemstwo-graph__svg, test hover on node E using semantic attribute selector (.cemstwo-graph__node-group[aria-label^='E:']), verify node active class and detail panel synchronization (.cemstwo-detail__letter == "E"); test hover on node C and verify synchronization.
     7. Pricing / Methodology details: Verify copy integrity.
   - Include robust helper to manage preview server or base URL (http://localhost:4173/Thinking-as-a-Service/).
4. Author c:\Dev\Kumu-Service\tests\e2e\test_landing_fallback.py as the ISOLATED Playwright fallback suite:
   - Document at the top the 5 technical justifications for Playwright fallback (cross-origin iframe canvas, dynamic SVG coordinate transforms on headless runners, route mocking, multi-engine WebKit/Gecko matrix, visual diffing).
   - Implement targeted test cases covering these justified fallback areas.
5. Author c:\Dev\Kumu-Service\tests\conftest.py configuring test fixtures and base URL.
6. Verify syntax and configuration.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_preview_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Write your handoff report to c:\Dev\Kumu-Service\.agents\worker_m4_1\handoff.md and progress to c:\Dev\Kumu-Service\.agents\worker_m4_1\progress.md. Notify parent via send_message when complete.
