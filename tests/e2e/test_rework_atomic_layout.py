"""
Vibium Test Suite for the Rework v2 Atomic Design Layout.
Validates the new C-Suite layout components inspired by Lumena Partners and Option Peppermint:
1. Executive Manifesto Quote
2. Fact-Based Insights Grid (4 cards with metrics)
3. Parallax Attractor Canvas & HUD Telemetry Controls
4. Advisory Practices (Approach & Outcome Structure)
5. Action PaperMind Tripartite Deliverables
"""

import os
import time
import pytest

DEFAULT_BASE_URL = os.environ.get("BASE_URL", "http://localhost:5173/Thinking-as-a-Service/")


def test_rework_manifesto_quote(vibe, base_url):
    """Scenario 1: Executive Manifesto Quote (Lumena inspiration)"""
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    manifesto = vibe.find(".manifesto-quote-section")
    assert manifesto is not None, ".manifesto-quote-section not found in DOM"
    
    quote_text = vibe.find(".manifesto-quote__text")
    assert quote_text is not None, ".manifesto-quote__text not found"
    text = quote_text.text()
    assert "rendimiento excepcional" in text or "claridad estratégica" in text or "clarity" in text

    author_name = vibe.find(".manifesto-quote__name")
    assert author_name is not None, ".manifesto-quote__name not found"
    assert "Andrés López Astudillo" in author_name.text()


def test_rework_insights_grid(vibe, base_url):
    """Scenario 2: Fact-Based Insights Grid (Lumena inspiration)"""
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    insights_sec = vibe.find(".insights-section")
    assert insights_sec is not None, ".insights-section not found"

    cards = vibe.find_all(".insight-card")
    assert len(cards) >= 4, f"Expected at least 4 insight cards, got {len(cards)}"


def test_rework_parallax_attractor_canvas(vibe, base_url):
    """Scenario 3: Parallax Attractor Canvas & HUD (Option Peppermint inspiration)"""
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    canvas_container = vibe.find(".attractor-container")
    assert canvas_container is not None, ".attractor-container not found"

    canvas_elem = vibe.find(".attractor-canvas")
    assert canvas_elem is not None, ".attractor-canvas not found"

    hud = vibe.find(".attractor-hud")
    assert hud is not None, ".attractor-hud not found"
    assert "ATTRACTOR FIELD" in hud.text()

    # Verify mode control buttons
    mode_btns = vibe.find_all(".attractor-btn")
    assert len(mode_btns) == 3, f"Expected 3 attractor mode buttons, got {len(mode_btns)}"


def test_rework_advisory_practices(vibe, base_url):
    """Scenario 4: Advisory Practices with Approach & Outcome (Lumena inspiration)"""
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    advisory_sec = vibe.find(".advisory-section")
    assert advisory_sec is not None, ".advisory-section not found"

    practice_cards = vibe.find_all(".practice-card")
    assert len(practice_cards) >= 3, f"Expected at least 3 practice cards, got {len(practice_cards)}"


def test_rework_papermind_triad(vibe, base_url):
    """Scenario 5: Action PaperMind Tripartite Structure (PaperMind inspiration)"""
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    papermind = vibe.find(".playbook-papermind")
    assert papermind is not None, ".playbook-papermind not found in Playbook section"

    action_badge = vibe.find(".papermind-col__badge--action")
    assert action_badge is not None, "Action badge not found"

    ref_badge = vibe.find(".papermind-col__badge--ref")
    assert ref_badge is not None, "Reference badge not found"

    backburner_badge = vibe.find(".papermind-col__badge--backburner")
    assert backburner_badge is not None, "Backburner badge not found"
