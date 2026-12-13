"""
===============================================================================
Primary End-to-End Test Suite for Thinking-as-a-Service using Vibium.
Protocol: W3C WebDriver BiDi over WebSockets.
Engine: Autonomous Chrome for Testing lifecycle.

This module validates the long-form narrative architecture:
1. Hook Section - Headline, subheadline, stats, topology (Scroll 1: #hook)
2. Diagnosis Section - External/internal complexity + bullets (Scroll 2: #diagnosis)
3. Evidence Section - Video 07:36 + key points (Scroll 3: #evidence)
4. Cemstwo Section - 7D network graph (Scroll 4: #cemstwo)
5. Insight Section - Good vs bad complexity + tipping point (Scroll 5: #insight)
6. Differentiation Section - Why traditional approaches fail (Scroll 6: #differentiation)
7. Approach Section - 3 steps + principles (Scroll 7: #approach)
8. Playbook Section - 4-step delivery + CTA (Scroll 8: #playbook)
9. Authority Section - Dr. Andrés López Astudillo (Scroll 9: #authority)
10. Proof Section - BPO + Megatendencias Kumu maps (Scroll 10: #proof)
11. Offer Section - Land & Expand pricing (Scroll 11: #offer)
12. Risk Section - 2026 operational risk metrics (Scroll 12: #risk)
13. Close Section - Simplicity matrix question + final CTA (Scroll 13: #close)
14. WhatsApp Floating CTA Dynamic Scroll Behavior
15. Desktop Navbar Wayfinding
===============================================================================
"""

import os
import time
from typing import Callable, Any
import pytest

DEFAULT_BASE_URL = os.environ.get("BASE_URL", "http://localhost:4173/Thinking-as-a-Service/")


def wait_for_condition(
    predicate: Callable[[], Any],
    timeout: float = 3.5,
    interval: float = 0.1,
    failure_message: str = "Condition not met within timeout",
) -> Any:
    """Poll predicate until it returns truthy or timeout expires."""
    deadline = time.time() + timeout
    last_val = None
    while time.time() < deadline:
        last_val = predicate()
        if last_val:
            return last_val
        time.sleep(interval)
    last_val = predicate()
    if not last_val:
        raise AssertionError(f"{failure_message} (waited {timeout}s)")
    return last_val


def test_landing_hook(vibe, base_url):
    """
    Scenario 1: Hook Section & Copy
    Verifies page title, hunting headline variant A, subheadline, Kyndryl case,
    stats, topology graph, and single CTA.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    # 1. Page Title Check
    title = vibe.title()
    assert "Thinking as a Service" in title, f"Unexpected page title: '{title}'"

    # 2. Hook Section exists
    hook_section = wait_for_condition(
        lambda: vibe.find("#hook"),
        timeout=10.0,
        failure_message="Could not find #hook section after hydration",
    )
    assert hook_section is not None, "#hook section was not found"
    hook_text = hook_section.text()

    # 3. Primary Headline (H1) - Hunting Variant A
    h1 = wait_for_condition(
        lambda: vibe.find("h1"),
        timeout=10.0,
        failure_message="H1 element was not found in DOM after React hydration",
    )
    assert h1 is not None, "H1 element was not found in DOM"
    h1_text = h1.text().strip()
    assert "Automatizar lo ineficiente solo escala el caos" in h1_text, (
        f"H1 headline mismatch. Expected hunting variant A, got: '{h1_text}'"
    )

    # 4. Subheadline present
    assert "no significa que valga la pena" in hook_text, (
        f"Hook section missing subheadline: '{hook_text[:200]}'"
    )

    # 5. Kyndryl Case Study present
    assert "Kyndryl" in hook_text or "Kim Basile" in hook_text, (
        f"Missing Kyndryl case study reference: '{hook_text[:200]}'"
    )

    # 6. Stats present (74%, 10.2%)
    assert "74%" in hook_text, f"Missing 74% stat: '{hook_text[:200]}'"
    assert "10.2%" in hook_text or "10,2%" in hook_text, (
        f"Missing 10.2% stat: '{hook_text[:200]}'"
    )

    # 7. Value Topology graph present
    topology = vibe.find(".hook-topology")
    assert topology is not None, "Value topology panel was not found"

    # 8. Single Primary CTA
    primary_cta = vibe.find(".btn-hook-main")
    assert primary_cta is not None, "Primary CTA (.btn-hook-main) not found"
    cta_text = primary_cta.text().lower()
    assert "ver cómo funciona" in cta_text or "see how it works" in cta_text, (
        f"Primary CTA text mismatch: '{cta_text}'"
    )


def test_diagnosis_section(vibe, base_url):
    """
    Scenario 2: Diagnosis Section - External/Internal Complexity
    Verifies diagnosis title, external/internal blocks, and critical bullets.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    diagnosis_section = wait_for_condition(
        lambda: vibe.find("#diagnosis"),
        timeout=10.0,
        failure_message="Could not find #diagnosis section after hydration",
    )
    assert diagnosis_section is not None, "#diagnosis section was not found"
    diagnosis_text = diagnosis_section.text()

    assert "Falla Estructural" in diagnosis_text or "Structural Failure" in diagnosis_text, (
        f"Diagnosis section missing title: '{diagnosis_text[:200]}'"
    )

    # External and internal complexity blocks
    assert "Complejidad Externa" in diagnosis_text or "External Complexity" in diagnosis_text, (
        f"Missing external complexity block: '{diagnosis_text[:200]}'"
    )
    assert "Complejidad Interna" in diagnosis_text or "Internal Complexity" in diagnosis_text, (
        f"Missing internal complexity block: '{diagnosis_text[:200]}'"
    )

    # Critical bullets (10.2%, 88%/39%, 74%)
    assert "10.2%" in diagnosis_text or "10,2%" in diagnosis_text, (
        f"Missing 10.2% stat: '{diagnosis_text[:200]}'"
    )
    assert "74%" in diagnosis_text, f"Missing 74% stat: '{diagnosis_text[:200]}'"
    assert "88%" in diagnosis_text, f"Missing 88% stat: '{diagnosis_text[:200]}'"


def test_evidence_section(vibe, base_url):
    """
    Scenario 3: Evidence Section - Video 07:36 + Key Points
    Verifies evidence title, video element with duration, and bullets.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    evidence_section = wait_for_condition(
        lambda: vibe.find("#evidence"),
        timeout=10.0,
        failure_message="Could not find #evidence section after hydration",
    )
    assert evidence_section is not None, "#evidence section was not found"
    evidence_text = evidence_section.text()

    assert "evidencia" in evidence_text.lower() or "evidence" in evidence_text.lower(), (
        f"Evidence section missing title: '{evidence_text[:200]}'"
    )

    # Video element with duration 07:36
    video = vibe.find("video")
    assert video is not None, "Video element not found in evidence section"

    # Duration metadata
    assert "07:36" in evidence_text, f"Missing video duration 07:36: '{evidence_text[:200]}'"

    # Evidence bullets
    assert "Pasar de la especulación" in evidence_text or "speculation" in evidence_text.lower(), (
        f"Missing evidence bullet: '{evidence_text[:200]}'"
    )


def test_cemstwo_section(vibe, base_url):
    """
    Scenario 4: CEMSTWO Section - 7D Network Graph
    Verifies CEMSTWO title, node cards, and D3 graph SVG.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    cemstwo_section = wait_for_condition(
        lambda: vibe.find("#cemstwo"),
        timeout=10.0,
        failure_message="Could not find #cemstwo section after hydration",
    )
    assert cemstwo_section is not None, "#cemstwo section was not found"
    cemstwo_text = cemstwo_section.text()

    assert "CEMSTWO" in cemstwo_text, (
        f"Missing CEMSTWO title: '{cemstwo_text[:200]}'"
    )

    # Node cards (7 nodes: C, E, M, S, T, W, O)
    node_cards = vibe.findAll(".cemstwo-node-card")
    assert len(node_cards) == 7, f"Expected 7 CEMSTWO node cards, found {len(node_cards)}"

    # D3 graph SVG
    svg = vibe.find(".cemstwo-graph__svg")
    assert svg is not None, "CEMSTWO D3 graph SVG not found"


def test_insight_section(vibe, base_url):
    """
    Scenario 5: Insight Section - Good vs Bad Complexity
    Verifies tipping point title, polarity cards, impact text, and strategy pillars.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    insight_section = wait_for_condition(
        lambda: vibe.find("#insight"),
        timeout=10.0,
        failure_message="Could not find #insight section after hydration",
    )
    assert insight_section is not None, "#insight section was not found"
    insight_text = insight_section.text()

    assert "punto de inflexión" in insight_text.lower() or "tipping point" in insight_text.lower(), (
        f"Missing tipping point title: '{insight_text[:200]}'"
    )

    # Good vs bad complexity
    assert "Complejidad buena" in insight_text or "Good complexity" in insight_text, (
        f"Missing good complexity: '{insight_text[:200]}'"
    )
    assert "Complejidad mala" in insight_text or "Bad complexity" in insight_text, (
        f"Missing bad complexity: '{insight_text[:200]}'"
    )

    # Impact text
    assert "10.2%" in insight_text or "10,2%" in insight_text, (
        f"Missing 10.2% impact: '{insight_text[:200]}'"
    )

    # Strategy pillars (4 pillars)
    assert "Añadir valor" in insight_text or "Add value" in insight_text, (
        f"Missing strategy pillar: '{insight_text[:200]}'"
    )


def test_differentiation_section(vibe, base_url):
    """
    Scenario 6: Differentiation Section - Constructive Comparison
    Verifies differentiation title and 3 comparison cards with goodFor/limitation/delta.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    diff_section = wait_for_condition(
        lambda: vibe.find("#differentiation"),
        timeout=10.0,
        failure_message="Could not find #differentiation section after hydration",
    )
    assert diff_section is not None, "#differentiation section was not found"
    diff_text = diff_section.text()

    # Title check (new constructive framing)
    assert "CONSTRUCTIVA" in diff_text.upper() or "CONSTRUCTIVE" in diff_text.upper(), (
        f"Missing differentiation title: '{diff_text[:200]}'"
    )

    # 3 comparison cards
    diff_cards = vibe.findAll(".diff-comparison-card")
    assert len(diff_cards) == 3, f"Expected 3 comparison cards, found {len(diff_cards)}"

    # Verify card labels present
    diff_text = " ".join([c.text() for c in diff_cards])
    assert "Etnografía" in diff_text or "Corporate Ethnography" in diff_text, (
        f"Missing Ethnography card: '{diff_text[:200]}'"
    )
    assert "Agentes IA" in diff_text or "AI Agents" in diff_text, (
        f"Missing AI Agents card: '{diff_text[:200]}'"
    )
    assert "Consultores" in diff_text or "Traditional Consultants" in diff_text, (
        f"Missing Consultants card: '{diff_text[:200]}'"
    )

    # Verify new structure: Good For / Limitation / Delta
    assert "PARA QUÉ SIRVE" in diff_text or "GOOD FOR" in diff_text, (
        f"Missing 'Good For' column: '{diff_text[:200]}'"
    )
    assert "LÍMITE" in diff_text or "LIMITATION" in diff_text, (
        f"Missing 'Limitation' column: '{diff_text[:200]}'"
    )
    assert "NUESTRO DELTA" in diff_text or "OUR DELTA" in diff_text, (
        f"Missing 'Our Delta' column: '{diff_text[:200]}'"
    )


def test_approach_section(vibe, base_url):
    """
    Scenario 7: Approach Section - 3 Steps + Principles
    Verifies approach headline, steps, and principles.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    approach_section = wait_for_condition(
        lambda: vibe.find("#approach"),
        timeout=10.0,
        failure_message="Could not find #approach section after hydration",
    )
    assert approach_section is not None, "#approach section was not found"
    approach_text = approach_section.text()

    assert "validar antes de automatizar" in approach_text or "validate before automating" in approach_text.lower(), (
        f"Missing approach headline: '{approach_text[:200]}'"
    )

    # 3 approach steps
    approach_steps = vibe.findAll(".approach-step")
    assert len(approach_steps) == 3, f"Expected 3 approach steps, found {len(approach_steps)}"

    # Radiografía 14 días
    assert "Radiografía 14 días" in approach_text or "14-day X-Ray" in approach_text, (
        f"Missing 14-day radiography: '{approach_text[:200]}'"
    )


def test_playbook_section(vibe, base_url):
    """
    Scenario 8: Playbook Section - 4-Step Delivery
    Verifies playbook title, items, and CTA.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    playbook_section = wait_for_condition(
        lambda: vibe.find("#playbook"),
        timeout=10.0,
        failure_message="Could not find #playbook section after hydration",
    )
    assert playbook_section is not None, "#playbook section was not found"
    playbook_text = playbook_section.text()

    assert "Playbook de entrega" in playbook_text or "Playbook" in playbook_text, (
        f"Missing playbook title: '{playbook_text[:200]}'"
    )

    # Playbook items (4 items)
    playbook_items = vibe.findAll(".playbook-item")
    assert len(playbook_items) == 4, f"Expected 4 playbook items, found {len(playbook_items)}"

    # Filtro Anti-Desperdicio
    assert "Filtro Anti-Desperdicio" in playbook_text or "Anti-Waste Filter" in playbook_text, (
        f"Missing filter item: '{playbook_text[:200]}'"
    )


def test_authority_section(vibe, base_url):
    """
    Scenario 9: Authority Section - Dr. Andrés López Astudillo
    Verifies advisor name, role, quote, and metrics.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    authority_section = wait_for_condition(
        lambda: vibe.find("#authority"),
        timeout=10.0,
        failure_message="Could not find #authority section after hydration",
    )
    assert authority_section is not None, "#authority section was not found"
    authority_text = authority_section.text()

    assert "Andrés López Astudillo" in authority_text, (
        f"Missing advisor name: '{authority_text[:200]}'"
    )
    assert "PhD" in authority_text, (
        f"Missing PhD credential: '{authority_text[:200]}'"
    )

    # Metrics (20+, 10+, 50+)
    assert "20+" in authority_text, f"Missing 20+ years metric: '{authority_text[:200]}'"
    assert "10+" in authority_text, f"Missing 10+ countries metric: '{authority_text[:200]}'"
    assert "50+" in authority_text, f"Missing 50+ organizations metric: '{authority_text[:200]}'"


def test_proof_section(vibe, base_url):
    """
    Scenario 10: Proof Section - BPO + Megatendencias Kumu Maps
    Verifies proof section title, case cards, and Kumu embeds.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    proof_section = wait_for_condition(
        lambda: vibe.find("#proof"),
        timeout=10.0,
        failure_message="Could not find #proof section after hydration",
    )
    assert proof_section is not None, "#proof section was not found"

    # Small delay for both Reveal cards to animate in
    vibe.evaluate("window.scrollBy(0, 0)")
    time.sleep(0.5)

    proof_text = proof_section.text()

    assert "Casos reales" in proof_text or "Real cases" in proof_text, (
        f"Missing proof title: '{proof_text[:200]}'"
    )

    # BPO case card
    assert "BPO" in proof_text, f"Missing BPO case: '{proof_text[:200]}'"
    assert "1,866" in proof_text or "1866" in proof_text, (
        f"Missing BPO node count: '{proof_text[:200]}'"
    )

    # Megatrends case card
    assert "megatendencias" in proof_text.lower() or "megatrends" in proof_text.lower(), (
        f"Missing megatrends case: '{proof_text[:200]}'"
    )

    # Kumu embed iframes (2 maps)
    iframes = vibe.findAll(".kumu-embed iframe")
    assert len(iframes) == 2, f"Expected 2 Kumu embed iframes, found {len(iframes)}"


def test_offer_section(vibe, base_url):
    """
    Scenario 11: Offer Section - Three Units
    Verifies offer section with 3 unit cards, prices, deliverables, CTAs.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    offer_section = wait_for_condition(
        lambda: vibe.find("#offer"),
        timeout=10.0,
        failure_message="Could not find #offer section after hydration",
    )
    assert offer_section is not None, "Could not find #offer section"
    offer_section.scrollIntoView()

    offer_text = offer_section.text()
    assert "PROPUESTAS COMERCIALES" in offer_text or "COMMERCIAL PROPOSALS" in offer_text, (
        f"Offer section missing header: '{offer_text[:200]}'"
    )

    # 3 Unit Cards
    unit_cards = vibe.findAll(".unit-card")
    assert len(unit_cards) == 3, f"Expected exactly 3 unit cards, found {len(unit_cards)}"

    # Verify Unit 01 - $28,500
    assert "28,500" in offer_text or "28500" in offer_text, (
        f"Missing USD 28,500 price: '{offer_text[:200]}'"
    )

    # Verify Unit 02 - $79,000
    assert "79,000" in offer_text or "79000" in offer_text, (
        f"Missing USD 79,000 price: '{offer_text[:200]}'"
    )

    # Verify Unit 03 - $120,000
    assert "120,000" in offer_text or "120000" in offer_text, (
        f"Missing USD 120,000 price: '{offer_text[:200]}'"
    )

    # ISO 30401 deliverables
    assert "ISO 30401" in offer_text, "Offer section missing ISO 30401 governance deliverables"

    # Procurement benchmark
    assert "procurement" in offer_text.lower() or "compras" in offer_text.lower(), (
        "Offer section missing procurement benchmark asterisk note"
    )
    assert "~126" in offer_text or "~341" in offer_text or "~517" in offer_text, (
        "Offer section missing reference hours benchmark for procurement (~126/~341/~517 hrs)"
    )


def test_risk_section(vibe, base_url):
    """
    Scenario 12: Risk Section - 2026 Operational Risk
    Verifies risk title, metrics (10.2% risk), and footnote.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    risk_section = wait_for_condition(
        lambda: vibe.find("#risk"),
        timeout=10.0,
        failure_message="Could not find #risk section after hydration",
    )
    assert risk_section is not None, "#risk section was not found"
    risk_text = risk_section.text()

    assert "riesgo operativo" in risk_text.lower() or "operational risk" in risk_text.lower(), (
        f"Missing risk title: '{risk_text[:200]}'"
    )

    # Risk metrics
    assert "10,2%" in risk_text or "10.2%" in risk_text, (
        f"Missing 10.2% risk metric: '{risk_text[:200]}'"
    )

    # Footnote about IA injection
    assert "inyectarla" in risk_text or "inject" in risk_text.lower(), (
        f"Missing risk footnote: '{risk_text[:200]}'"
    )


def test_close_section(vibe, base_url):
    """
    Scenario 13: Close Section - Simplicity Matrix Question + Final CTA
    Verifies close title, matrix question, and CTA button.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    close_section = wait_for_condition(
        lambda: vibe.find("#close"),
        timeout=10.0,
        failure_message="Could not find #close section after hydration",
    )
    assert close_section is not None, "#close section was not found"
    close_text = close_section.text()

    assert "matriz de simplicidad" in close_text.lower() or "simplicity matrix" in close_text.lower(), (
        f"Missing simplicity matrix question: '{close_text[:200]}'"
    )
    assert "solicitar diagnóstico" in close_text.lower() or "request a complexity diagnosis" in close_text.lower(), (
        f"Missing close CTA: '{close_text[:200]}'"
    )


def test_whatsapp_floating_cta(vibe, base_url):
    """
    Scenario 14: WhatsApp Floating CTA
    Verifies presence of #floating-cta, initial hidden state,
    scroll trigger past 45% viewport depth, .visible class activation,
    and valid wa.me destination href.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    cta = wait_for_condition(
        lambda: vibe.find("#floating-cta"),
        timeout=10.0,
        failure_message="Could not find #floating-cta element in DOM after hydration",
    )
    assert cta is not None, "Could not find #floating-cta element in DOM"

    # Initial state: should not be visible
    initial_classes = (cta.getAttribute("class") or "").split()
    assert "visible" not in initial_classes, (
        f"Floating CTA should not have .visible class prior to scroll: {initial_classes}"
    )

    # Scroll down past 45% of viewport height
    vibe.evaluate("window.scrollBy(0, window.innerHeight)")

    # Wait for .visible class transition
    def cta_is_visible():
        classes = (cta.getAttribute("class") or "").split()
        return "visible" in classes

    wait_for_condition(
        cta_is_visible,
        timeout=3.5,
        failure_message=f"Floating CTA did not acquire .visible class after scroll: {cta.getAttribute('class')}",
    )

    # Verify WhatsApp link format
    href = cta.getAttribute("href") or ""
    assert "wa.me" in href, f"Floating CTA href does not target WhatsApp: '{href}'"


def test_pricing_integrity(vibe, base_url):
    """
    Scenario 15: Pricing Integrity - No Hourly Billing
    Verifies anti-hourly billing constraint and fixed-scope pricing.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    body = wait_for_condition(
        lambda: (
            vibe.find("body")
            if vibe.find("body") and len(vibe.find("body").text().strip()) > 50
            else None
        ),
        timeout=10.0,
        failure_message="Body did not populate text after hydration",
    )
    assert body is not None, "Could not find body element"
    body_text = body.text()

    # Core framework metrics
    assert ("10,2%" in body_text or "10.2%" in body_text), (
        f"Missing structural metric '10.2%' in body copy"
    )
    assert (
        "CEMSTWO" in body_text
        or "matriz de simplicidad" in body_text.lower()
        or "simplicity matrix" in body_text.lower()
    ), "Missing framework terms in body copy"

    # Anti-hourly billing checks
    assert "@$300/hr" not in body_text, "Found prohibited hourly billing rate '@$300/hr' in body"
    assert "@$229/hr" not in body_text, "Found prohibited hourly billing rate '@$229/hr' in body"

    # Knowledge artifacts
    assert (
        "artefactos de conocimiento" in body_text.lower()
        or "knowledge artifacts" in body_text.lower()
    ), "Body missing Knowledge Artifacts scope descriptor"
