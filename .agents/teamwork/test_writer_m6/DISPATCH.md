## 2026-10-15T06:36:44Z
You are test_writer_m6, a Teamwork Test Writer subagent.
Your Working Directory: c:\Dev\Kumu-Service\.agents\teamwork\test_writer_m6\
Original Request path: c:\Dev\Kumu-Service\.agents\teamwork\ORIGINAL_REQUEST.md
Survey Report: c:\Dev\Kumu-Service\.agents\teamwork\explorer_survey_3\survey_tech_qa_report.md
PROJECT document: c:\Dev\Kumu-Service\.agents\teamwork\orchestrator_1\PROJECT.md

Exclusive File Ownership: You own `tests/e2e/` (specifically aligning tests) and `TEST_INFRA.md`, `TEST_READY.md`.

Tasks:
1. Create `TEST_INFRA.md` at project root documenting test philosophy (opaque-box, requirement-driven), test architecture (Vibium W3C BiDi + Playwright fallback), feature inventory test mapping, and coverage thresholds across Tiers 1-4.
2. Address the test hazard in `tests/e2e/test_landing.py` (which had 2 assertion failures due to stale text matching and pointer events) so that running tests does not fail. Align or consolidate it into the primary Vibium / Playwright fallback architecture.
3. Add/expand tests for:
   - Mobile responsive fallback at `<= 768px` (verifying `MobileKumuFallback` renders and iframes are unmounted).
   - Regional currency toggle chips (`usa`, `canada`, `latam`) in the proposal layer.
   - Media asset verification (ensuring critical image/video poster assets exist and return HTTP 200 / valid files).
4. Verify that `npm run test:gate` (`lint` + `build` + `test`) passes 100% cleanly.
5. Create `TEST_READY.md` at project root summarizing test counts across Tiers 1-4, test runner commands, and feature coverage checklist.
