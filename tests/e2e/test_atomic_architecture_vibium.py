"""
Vibium Deterministic E2E Test Suite for Atomic Web Design Architecture.
Verifies Atoms, Molecules, Organisms, and Page Templates via W3C BiDi Protocol.
"""

import pytest
from playwright.sync_api import Page, expect

BASE_URL = "http://localhost:5173/Thinking-as-a-Service/"

@pytest.fixture(autouse=True)
def setup_page(page: Page):
    page.set_viewport_size({"width": 1440, "height": 900})
    page.goto(BASE_URL, wait_until="domcontentloaded")
    page.wait_for_selector('[data-atomic="page-landing"]', timeout=15000)

class TestAtomicArchitecture:
    """Tests the integrity, contracts, and behavior of the Atomic Web Design hierarchy."""

    def test_01_atoms_rendering_and_contracts(self, page: Page):
        """Verifies primitive Atoms: Canvas, Telemetry Badges, Buttons, Indices."""
        # 1. Attractor Canvas atom
        canvas = page.locator('[data-atomic="atom-canvas"]').first
        expect(canvas).to_be_visible()
        box = canvas.bounding_box()
        assert box is not None and box["width"] > 0 and box["height"] > 0

        # 2. Kinetic Cursor atom (on desktop)
        cursor = page.locator('[data-atomic="atom-cursor"]')
        # Move mouse to trigger position update
        page.mouse.move(300, 300)
        page.wait_for_timeout(300)
        expect(cursor).to_be_attached()

        # 3. Editorial Index atoms
        indices = page.locator('[data-atomic="atom-editorial-index"]')
        assert indices.count() >= 3

        # 4. C-Suite Action Buttons
        buttons = page.locator('[data-atomic="atom-csuite-btn"]')
        assert buttons.count() >= 3
        expect(buttons.first).to_be_visible()

    def test_02_molecules_composition(self, page: Page):
        """Verifies Molecules: SystemStatusHud, BipartitePracticeCard, FactInsightCard, ExecutiveQuoteCard."""
        # 1. System Status HUD molecule
        telemetry_hud = page.locator('[data-atomic="mol-telemetry"]')
        expect(telemetry_hud).to_be_visible()
        text = telemetry_hud.inner_text()
        assert "AX-FIELD" in text
        assert "OBSERVATION MODE" in text
        assert "SYSTEM DRIFT" in text

        # 2. Executive Quote molecule
        quote = page.locator('[data-atomic="mol-quote"]')
        expect(quote).to_be_visible()
        quote_text = quote.inner_text()
        assert "Dr. Andrés López Astudillo" in quote_text

        # 3. Fact Insight Cards (Axiom inverted zinc modules)
        insights = page.locator('[data-atomic="mol-insight"]')
        assert insights.count() == 4
        # Verify metric visibility
        assert "67%" in insights.nth(0).inner_text()
        assert "10.2%" in insights.nth(1).inner_text()

        # 4. Bipartite Practice Cards (Lumena structural model)
        practices = page.locator('[data-atomic="mol-bipartite"]')
        assert practices.count() >= 3
        # Ensure each has both approach-container and outcome-container
        first_practice = practices.first
        expect(first_practice.locator('.approach-container')).to_be_visible()
        expect(first_practice.locator('.outcome-container')).to_be_visible()

        # 5. PaperMind Tripartite molecules
        papermind_cards = page.locator('[data-atomic="mol-papermind"]')
        assert papermind_cards.count() >= 3

    def test_03_organisms_layout_and_sections(self, page: Page):
        """Verifies Organisms: Topbar, Hero Monumental, Practices, CEMSTWO Lab, Footer."""
        # 1. Topbar Organism
        topbar = page.locator('[data-atomic="org-topbar"]')
        expect(topbar).to_be_visible()

        # 2. Hero Monumental Organism with invariant headline
        hero = page.locator('[data-atomic="org-hero"]')
        expect(hero).to_be_visible()
        headline = hero.locator('h1')
        expect(headline).to_contain_text("Deje de automatizar el caos. Automatice el margen.")

        # 3. CEMSTWO Attractor Lab with D3 graph
        cemstwo_lab = page.locator('[data-atomic="org-cemstwo"]')
        expect(cemstwo_lab).to_be_visible()
        d3_svg = cemstwo_lab.locator('svg')
        expect(d3_svg).to_be_visible()

        # 4. Action Playbook Organism
        playbooks = page.locator('[data-atomic="org-playbooks"]')
        expect(playbooks).to_be_visible()

        # 5. Board Intake Footer Organism
        footer = page.locator('[data-atomic="org-footer"]')
        expect(footer).to_be_visible()

    def test_04_csuite_diagnostic_modal_interaction(self, page: Page):
        """Verifies that clicking the C-Suite Intake button triggers the intake modal."""
        # Click the Topbar button
        intake_btn = page.locator('[data-atomic="org-topbar"] [data-atomic="atom-csuite-btn"]').first
        intake_btn.click()
        page.wait_for_timeout(400)

        # Modal should be open
        modal = page.locator('.intake-modal-dialog, [role="dialog"]')
        expect(modal).to_be_visible()

        # Close via Escape key
        page.keyboard.press("Escape")
        page.wait_for_timeout(400)
        expect(modal).not_to_be_visible()

    def test_05_mobile_responsiveness_and_overflow(self, page: Page):
        """Verifies 390px mobile viewport: no horizontal scroll overflow, cursor unmounted."""
        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_timeout(600)

        # Kinetic cursor must be hidden/unmounted on mobile
        cursor = page.locator('[data-atomic="atom-cursor"]')
        expect(cursor).not_to_be_visible()

        # Verify no horizontal scroll overflow
        body_scroll_width = page.evaluate("() => document.documentElement.scrollWidth")
        viewport_width = page.evaluate("() => window.innerWidth")
        assert body_scroll_width <= viewport_width + 1, f"Horizontal overflow detected: {body_scroll_width} > {viewport_width}"

        # Hero headline remains legible without clipping
        headline = page.locator('[data-atomic="org-hero"] h1')
        expect(headline).to_be_visible()
