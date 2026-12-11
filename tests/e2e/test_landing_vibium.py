"""
Primary End-to-End Test Suite for Thinking-as-a-Service using Vibium.
Protocol: W3C WebDriver BiDi over WebSockets.
Engine: Autonomous Chrome for Testing lifecycle.

This module validates the new 3-scroll architecture:
1. Hero/Problem Section & Copy Integrity (Scroll 1: #problem)
2. WhatsApp Floating CTA Dynamic Scroll Behavior
3. Offer Section - 3 Units (Scroll 2: #offer)
4. Validators Section - Expandable Cards (Scroll 3+: #validators)
5. Desktop Navbar Wayfinding (3 depth links)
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
    """Poll predicate until it returns truthy value or timeout expires."""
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


def test_landing_hero(vibe, base_url):
    """
    Scenario 1: Hero/Problem Section & Copy
    Verifies page title, hunting headline variant A, subheadline, Kyndryl case,
    stats, differentiation cards, approach steps, and single CTA.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    # 1. Page Title Check
    title = vibe.title()
    assert "Thinking as a Service" in title, f"Unexpected page title: '{title}'"

    # 2. Primary Headline (H1) - Hunting Variant A
    h1 = wait_for_condition(
        lambda: vibe.find("h1"),
        timeout=10.0,
        failure_message="H1 element was not found in DOM after React hydration",
    )
    assert h1 is not None, "H1 element was not found in DOM"
    h1_text = h1.text().strip()
    # Hunting variant A headline
    assert "Automatizar lo ineficiente solo escala el caos" in h1_text, (
        f"H1 headline mismatch. Expected hunting variant A, got: '{h1_text}'"
    )

    # 3. Problem Section exists
    problem_section = wait_for_condition(
        lambda: vibe.find("#problem"),
        timeout=10.0,
        failure_message="Could not find #problem section after hydration",
    )
    assert problem_section is not None, "#problem section was not found"
    problem_text = problem_section.text()

    # 4. Subheadline present
    assert "Hacer algo más fácil de automatizar no significa que valga la pena automatizarlo" in problem_text or \
           "no significa que valga la pena" in problem_text, (
        f"Hero section missing subheadline: '{problem_text[:200]}'"
    )

    # 5. Kyndryl Case Study present
    assert "Kyndryl" in problem_text or "Kim Basile" in problem_text, (
        f"Missing Kyndryl case study reference: '{problem_text[:200]}'"
    )

    # 6. Stats present (74%, 10.2%)
    assert "74%" in problem_text, f"Missing 74% stat: '{problem_text[:200]}'"
    assert "10.2%" in problem_text or "10,2%" in problem_text, (
        f"Missing 10.2% stat: '{problem_text[:200]}'"
    )

    # 6. Differentiation Cards (3 cards)
    diff_cards = vibe.findAll(".diff-card")
    assert len(diff_cards) >= 3, f"Expected at least 3 differentiation cards, found {len(diff_cards)}"
    
    # Verify card labels present
    diff_text = " ".join([c.text() for c in diff_cards])
    assert "Etnografía" in diff_text or "Corporate Ethnography" in diff_text, "Missing Ethnography card"
    assert "Agentes IA" in diff_text or "AI Agents" in diff_text, "Missing AI Agents card"
    assert "Consultores" in diff_text or "Traditional Consultants" in diff_text, "Missing Consultants card"

    # 7. Approach Steps (3 steps)
    approach_steps = vibe.findAll(".approach-step")
    assert len(approach_steps) >= 3, f"Expected at least 3 approach steps, found {len(approach_steps)}"

    # 8. Single Primary CTA
    primary_cta = vibe.find(".btn-hero-main")
    assert primary_cta is not None, "Primary CTA (.btn-hero-main) not found"
    cta_text = primary_cta.text().lower()
    assert "ver cómo funciona" in cta_text or "see how it works" in cta_text, (
        f"Primary CTA text mismatch: '{cta_text}'"
    )

    # 9. No legacy elements (category tag, proof strip removed)
    category_elem = vibe.find(".hero-category-tag")
    assert category_elem is None, "Legacy hero-category-tag should be removed"
    
    proof_strip = vibe.find(".hero-proof-strip")
    assert proof_strip is None, "Legacy hero-proof-strip should be removed"


def test_hero_acts_are_encapsulated(vibe, base_url):
    """
    Structural regression: the hero must read as three separate acts.

    Act I (thesis + evidence) must not contain the differentiation block;
    #differentiation and #approach must be direct children of #problem with
    their own background bands so the transition is visually explicit.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    wait_for_condition(
        lambda: vibe.find(".hero-act--intro"),
        timeout=10.0,
        failure_message="Hero Act I (.hero-act--intro) was not found",
    )

    structure = vibe.evaluate(
        """
        () => {
          const problem = document.querySelector('#problem');
          const intro = document.querySelector('.hero-act--intro');
          const diff = document.querySelector('#differentiation');
          const approach = document.querySelector('#approach');
          if (!problem || !intro || !diff || !approach) {
            return { ok: false };
          }
          const introStyle = window.getComputedStyle(intro);
          const diffStyle = window.getComputedStyle(diff);
          return {
            ok: true,
            diffInsideCopy: Boolean(document.querySelector('.hero-copy #differentiation')),
            diffDirectChild: diff.parentElement === problem,
            approachDirectChild: approach.parentElement === problem,
            backgroundDiffers:
              introStyle.backgroundColor !== diffStyle.backgroundColor,
            diffStartsAfterIntro:
              diff.getBoundingClientRect().top >=
              intro.getBoundingClientRect().bottom - 1,
          };
        }
        """
    )

    assert structure.get("ok"), f"Hero structure elements missing: {structure}"
    assert not structure["diffInsideCopy"], (
        "Differentiation must not live inside .hero-copy"
    )
    assert structure["diffDirectChild"], (
        "#differentiation must be a direct child of #problem"
    )
    assert structure["approachDirectChild"], (
        "#approach must be a direct child of #problem"
    )
    assert structure["backgroundDiffers"], (
        "Act I and Act II must use different background bands"
    )
    assert structure["diffStartsAfterIntro"], (
        "Differentiation band must start after the intro block ends"
    )

    topology = vibe.find(".value-topology")
    assert topology is not None, "Value topology panel was not found"
    legend_items = vibe.findAll(".value-topology__legend-item")
    assert len(legend_items) == 3, (
        f"Expected 3 topology legend stages, found {len(legend_items)}"
    )

    stage = vibe.find(".value-topology__stage")
    assert stage is not None, "Value topology stage was not found"
    assert stage.getAttribute("data-motion") in ("animated", "static"), (
        "Value topology stage must declare its motion mode"
    )


def test_whatsapp_floating_cta(vibe, base_url):
    """
    Scenario 2: WhatsApp Floating CTA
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

    # Scroll down past 45% of viewport height (1.0 viewport height)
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


def test_offer_section(vibe, base_url):
    """
    Scenario 3: Offer Section - Three Units
    Verifies offer section with 3 unit cards, prices, deliverables, CTAs.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    # Scroll to offer section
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
    unit_texts = [c.text() for c in unit_cards]
    all_text = " ".join(unit_texts)
    assert "28,500" in all_text or "28500" in all_text, "Missing Unit 01 price $28,500"
    assert "79,000" in all_text or "79000" in all_text, "Missing Unit 02 price $79,000"
    assert "120,000" in all_text or "120000" in all_text, "Missing Unit 03 price $120,000"

    # Unit names
    assert "Diagnóstico" in all_text or "Diagnosis" in all_text, "Missing Unit 01 name"
    assert "Rediseño" in all_text or "Redesign" in all_text, "Missing Unit 02 name"
    assert "Gobernanza" in all_text or "Governance" in all_text, "Missing Unit 03 name"

    # Each unit has CTA
    unit_ctas = vibe.findAll(".btn-unit-cta")
    assert len(unit_ctas) == 3, f"Expected 3 unit CTAs, found {len(unit_ctas)}"

    # Summary row with total
    summary_text = offer_section.text()
    assert "227,500" in summary_text or "227500" in summary_text, "Missing total $227,500"


def test_validators_section(vibe, base_url):
    """
    Scenario 4: Validators Section - Expandable Cards
    Verifies validators section with 6 expandable cards.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    # Scroll to validators section
    validators_section = wait_for_condition(
        lambda: vibe.find("#validators"),
        timeout=10.0,
        failure_message="Could not find #validators section after hydration",
    )
    assert validators_section is not None, "Could not find #validators section"
    validators_section.scrollIntoView()

    validators_text = validators_section.text()
    # Header is "VALIDADORES Y EVIDENCIA" in Spanish
    assert "VALIDADORES" in validators_text or "Validators" in validators_text, (
        f"Validators section missing header: '{validators_text[:200]}'"
    )

    # 5 Validator Cards (Kumu moved to Case Studies)
    validator_cards = vibe.findAll(".validator-card")
    assert len(validator_cards) == 5, f"Expected exactly 5 validator cards, found {len(validator_cards)}"

    # Verify validator titles present
    validator_text = " ".join([c.text() for c in validator_cards])
    expected_validators = [
        "CEMSTWO", "Explorador", "Exposure", "Evidencia", "Video",
        "Simplicidad", "Simplicity", "Liderazgo", "Leadership", "Advisor",
    ]
    found = [exp for exp in expected_validators if exp in validator_text]
    assert len(found) >= 4, f"Missing expected validator titles, found: {found}"

    # Test expand/collapse on first card
    first_card = validator_cards[0]
    # Use vibe.find with scoped selector
    expand_btn = vibe.find(".validator-card .validator-expand-btn")
    assert expand_btn is not None, "Expand button not found on first validator card"

    # Click to expand
    expand_btn.click()
    time.sleep(0.5)

    # Verify expanded state
    assert "expanded" in (first_card.getAttribute("class") or ""), "Card should have expanded class"

    # Content should be visible
    card_body = vibe.find(".validator-card.expanded .validator-card-body")
    assert card_body is not None, "Validator card body should exist"
    assert "hidden" not in (card_body.getAttribute("hidden") or ""), "Card body should not be hidden when expanded"


def test_validators_cemstwo_graph(vibe, base_url):
    """
    Scenario 5: CEMSTWO Interactive SVG Graph (inside validator)
    Verifies CEMSTWO graph loads and interacts when validator expanded.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    # Scroll to validators and expand CEMSTWO card (first validator)
    validators_section = wait_for_condition(
        lambda: vibe.find("#validators"),
        timeout=10.0,
        failure_message="Could not find #validators section after hydration",
    )
    validators_section.scrollIntoView()

    # CEMSTWO is the first validator (index 0)
    expand_btns = vibe.findAll("#validators .validator-expand-btn")
    assert len(expand_btns) >= 5, f"Expected at least 5 expand buttons, found {len(expand_btns)}"
    
    # Click first expand button (CEMSTWO)
    expand_btns[0].click()
    
    # Wait for expansion and verify expanded state
    def is_first_expanded():
        cards = vibe.findAll(".validator-card")
        return len(cards) > 0 and "expanded" in (cards[0].getAttribute("class") or "")
    
    wait_for_condition(is_first_expanded, timeout=5.0, failure_message="First validator card did not expand")
    
    # Wait for lazy load
    time.sleep(2.0)

    # Verify CEMSTWO graph loaded
    svg = wait_for_condition(
        lambda: vibe.find(".cemstwo-graph__svg"),
        timeout=15.0,
        failure_message="Could not find .cemstwo-graph__svg element after hydration",
    )
    assert svg is not None, "Could not find .cemstwo-graph__svg element"
    svg.scrollIntoView()

    # Test node interactions (same as before)
    node_t = wait_for_condition(
        lambda: vibe.find(".cemstwo-graph__node-group[aria-label^='T:']"),
        timeout=10.0,
        failure_message="Node T group was not found",
    )
    node_e = wait_for_condition(
        lambda: vibe.find(".cemstwo-graph__node-group[aria-label^='E:']"),
        timeout=10.0,
        failure_message="Node E group was not found",
    )
    node_c = wait_for_condition(
        lambda: vibe.find(".cemstwo-graph__node-group[aria-label^='C:']"),
        timeout=10.0,
        failure_message="Node C group was not found",
    )

    assert node_t is not None
    assert node_e is not None
    assert node_c is not None

    # 1. Verify default active node is T
    def is_t_active():
        return "cemstwo-graph__node-group--active" in (node_t.getAttribute("class") or "")

    wait_for_condition(
        is_t_active,
        timeout=2.5,
        failure_message=f"Node T should be active by default: {node_t.getAttribute('class')}",
    )

    detail_letter = vibe.find(".cemstwo-detail__letter")
    assert detail_letter.text().strip() == "T", "Detail letter should initially be T"

    # 2. Hover over Node E
    node_e.hover()

    def is_e_active_and_synced():
        e_cls = (node_e.getAttribute("class") or "").split()
        t_cls = (node_t.getAttribute("class") or "").split()
        letter = vibe.find(".cemstwo-detail__letter").text().strip()
        return (
            "cemstwo-graph__node-group--active" in e_cls
            and "cemstwo-graph__node-group--active" not in t_cls
            and letter == "E"
        )

    wait_for_condition(
        is_e_active_and_synced,
        timeout=3.5,
        failure_message="Node E hover failed to activate node E or synchronize detail letter to 'E'",
    )

    # 3. Hover over Node C
    node_c.hover()

    def is_c_active_and_synced():
        c_cls = (node_c.getAttribute("class") or "").split()
        e_cls = (node_e.getAttribute("class") or "").split()
        letter = vibe.find(".cemstwo-detail__letter").text().strip()
        return (
            "cemstwo-graph__node-group--active" in c_cls
            and "cemstwo-graph__node-group--active" not in e_cls
            and letter == "C"
        )

    wait_for_condition(
        is_c_active_and_synced,
        timeout=3.5,
        failure_message="Node C hover failed to activate node C or synchronize detail letter to 'C'",
    )


def test_validators_video_player(vibe, base_url):
    """
    Scenario 6: Video Player Module (inside validator)
    Verifies video element presence, controls attribute, and duration metadata '07:36'.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    validators_section = wait_for_condition(
        lambda: vibe.find("#validators"),
        timeout=10.0,
        failure_message="Could not find #validators section after hydration",
    )
    validators_section.scrollIntoView()

    # Video is the second validator (index 1)
    expand_btns = vibe.findAll("#validators .validator-expand-btn")
    assert len(expand_btns) >= 2, "Expected at least 2 expand buttons"
    
    # Click second expand button (Video)
    expand_btns[1].click()
    
    # Wait for expansion
    def is_second_expanded():
        cards = vibe.findAll(".validator-card")
        return len(cards) > 1 and "expanded" in (cards[1].getAttribute("class") or "")
    
    wait_for_condition(is_second_expanded, timeout=5.0, failure_message="Second validator card did not expand")
    
    # Wait for lazy load
    time.sleep(2.0)

    # Verify video module
    video_module = wait_for_condition(
        lambda: vibe.find(".video-module"),
        timeout=15.0,
        failure_message="Could not find .video-module container after hydration",
    )
    assert video_module is not None, "Could not find .video-module container"
    video_module.scrollIntoView()

    # Verify HTML5 <video> tag and controls
    video_elem = vibe.find(".video-module video")
    assert video_elem is not None, "Could not find <video> element inside .video-module"
    assert video_elem.getAttribute("controls") is not None, (
        "Video element must have 'controls' attribute enabled"
    )

    # Verify duration metadata '07:36'
    duration_elem = vibe.find(".video-module__duration")
    assert duration_elem is not None, "Could not find .video-module__duration element"
    duration_text = duration_elem.text().strip()
    assert "07:36" in duration_text, (
        f"Video duration mismatch: expected '07:36' in '{duration_text}'"
    )


def test_validators_advisor(vibe, base_url):
    """
    Scenario 7: Executive Advisor / Leadership Card (inside validator)
    Verifies SignalLead renders PhD Andrés López Astudillo.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    validators_section = wait_for_condition(
        lambda: vibe.find("#validators"),
        timeout=10.0,
        failure_message="Could not find #validators section after hydration",
    )
    validators_section.scrollIntoView()

    # Advisor is the fourth validator (index 3)
    expand_btns = vibe.findAll("#validators .validator-expand-btn")
    assert len(expand_btns) >= 4, "Expected at least 4 expand buttons"
    
    # Click fourth expand button (Advisor)
    expand_btns[3].click()
    
    # Wait for expansion
    def is_fourth_expanded():
        cards = vibe.findAll(".validator-card")
        return len(cards) > 3 and "expanded" in (cards[3].getAttribute("class") or "")
    
    wait_for_condition(is_fourth_expanded, timeout=5.0, failure_message="Fourth validator card did not expand")
    
    # Wait for lazy load
    time.sleep(2.0)

    # Verify advisor panel
    advisor_panel = wait_for_condition(
        lambda: vibe.find("#equipo"),
        timeout=15.0,
        failure_message="Could not find #equipo executive advisor element after hydration",
    )
    assert advisor_panel is not None, "Could not find #equipo executive advisor element"
    advisor_panel.scrollIntoView()

    # Verify .signal-lead class
    classes = (advisor_panel.getAttribute("class") or "").split()
    assert "signal-lead" in classes, f"#equipo does not have .signal-lead class: {classes}"

    # Verify advisor name and PhD credential
    advisor_text = advisor_panel.text()
    assert "Andrés López Astudillo" in advisor_text, (
        f"Advisor panel does not mention 'Andrés López Astudillo': '{advisor_text}'"
    )
    assert "PhD" in advisor_text or "Dr." in advisor_text, (
        f"Advisor panel missing PhD / doctoral credentials: '{advisor_text}'"
    )


def test_casestudies_kumu_embeds(vibe, base_url):
    """
    Scenario 8: Kumu Embeds (inside Case Studies)
    Verifies 2 Kumu embed iframes/fallbacks are present in Case Studies section.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    casestudies_section = wait_for_condition(
        lambda: vibe.find("#casestudies"),
        timeout=10.0,
        failure_message="Could not find #casestudies section after hydration",
    )
    casestudies_section.scrollIntoView()

    # On desktop, should have 2 Kumu embed iframes
    # On mobile, should have 2 fallback cards
    iframes = vibe.findAll(".kumu-embed iframe")
    fallback_cards = vibe.findAll(".kumu-fallback-card")

    # Either 2 iframes (desktop) or 2 fallback cards (mobile)
    total_kumu = len(iframes) + len(fallback_cards)
    assert total_kumu == 2, (
        f"Expected exactly 2 Kumu embeds (iframes or fallbacks), found {total_kumu}"
    )

    for idx, iframe in enumerate(iframes):
        src = iframe.getAttribute("src") or ""
        assert "embed.kumu.io" in src, (
            f"Iframe #{idx + 1} src does not target embed.kumu.io: '{src}'"
        )

    for idx, card in enumerate(fallback_cards):
        link = vibe.find(f".kumu-fallback-card:nth-child({idx + 1}) .kumu-fallback-link")
        assert link is not None, f"Fallback card #{idx + 1} missing link"
        href = link.getAttribute("href") or ""
        assert "embed.kumu.io" in href, (
            f"Fallback card #{idx + 1} link does not target embed.kumu.io: '{href}'"
        )


def test_pricing_and_methodology_copy_integrity(vibe, base_url):
    """
    Scenario 9: Pricing / Methodology Content Integrity
    Verifies core metrics, ISO 30401, procurement benchmark, no hourly rates.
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

    # Core mathematical and framework metrics
    assert ("10,2%" in body_text or "10.2%" in body_text), "Missing structural metric '10.2%' in body copy"
    # "Complexity Diagnosis" text moved to validators - check for key framework terms
    assert (
        "CEMSTWO" in body_text
        or "Cemstwo" in body_text
        or "matriz de simplicidad" in body_text.lower()
        or "simplicity matrix" in body_text.lower()
    ), "Missing framework terms (CEMSTWO, Simplicity Matrix) in body copy"
    assert (
        "matriz de simplicidad" in body_text.lower()
        or "simplicity matrix" in body_text.lower()
    ), "Missing 'Matriz de Simplicidad' or 'Simplicity Matrix' in body copy"

    # Offer section checks (replaces proposal section)
    offer_section = wait_for_condition(
        lambda: vibe.find("#offer"),
        timeout=10.0,
        failure_message="Could not find #offer section after hydration",
    )
    assert offer_section is not None, "Could not find #offer section"
    offer_section.scrollIntoView()
    offer_text = offer_section.text()
    assert "Propuesta" in offer_text or "Pricing" in offer_text, (
        f"Offer section missing pricing/proposal copy: '{offer_text[:200]}'"
    )
    # Anti-hourly billing check
    assert "@$300/hr" not in offer_text, "Found prohibited hourly billing rate '@$300/hr' in offer"
    assert "@$229/hr" not in offer_text, "Found prohibited hourly billing rate '@$229/hr' in offer"
    # ISO 30401 deliverable ontology check
    assert "ISO 30401" in offer_text, "Offer section missing ISO 30401 governance deliverables"
    # Procurement benchmark asterisk and Knowledge Artifacts check
    assert "procurement" in offer_text.lower() or "compras" in offer_text.lower(), (
        "Offer section missing procurement benchmark asterisk note"
    )
    assert "~126" in offer_text or "~341" in offer_text or "~517" in offer_text, (
        "Offer section missing reference hours benchmark for procurement (~126/~341/~517 hrs)"
    )
    assert (
        "artefactos de conocimiento" in offer_text.lower()
        or "knowledge artifacts" in offer_text.lower()
    ), "Offer section missing Knowledge Artifacts scope/modality descriptor"

    # Complexity Exposure Explorer in validators (third validator, index 2)
    validators_section = wait_for_condition(
        lambda: vibe.find("#validators"),
        timeout=10.0,
        failure_message="Could not find #validators section after hydration",
    )
    validators_section.scrollIntoView()
    
    # Explorer is the third validator (index 2)
    expand_btns = vibe.findAll("#validators .validator-expand-btn")
    assert len(expand_btns) >= 3, "Expected at least 3 expand buttons"
    
    # Click third expand button (Explorer)
    expand_btns[2].click()
    
    # Wait for expansion
    def is_third_expanded():
        cards = vibe.findAll(".validator-card")
        return len(cards) > 2 and "expanded" in (cards[2].getAttribute("class") or "")
    
    wait_for_condition(is_third_expanded, timeout=5.0, failure_message="Third validator card did not expand")
    
    # Wait for lazy load
    time.sleep(2.0)

    explorer = vibe.find(".complexity-explorer")
    assert explorer is not None, "Complexity Exposure Explorer (.complexity-explorer) not found in DOM"
    explorer_text = explorer.text()
    assert "EBITDA" in explorer_text, "Complexity Explorer missing EBITDA cost of inaction anchor"


def test_desktop_navbar_wayfinding(vibe, base_url):
    """
    Scenario 10: Desktop Navbar Wayfinding & Editorial Navigation
    Verifies desktop header presence, 3 depth navigation links (problem, offer, validators),
    depth telemetry, and Reality Audit intake action button.
    """
    url = base_url or DEFAULT_BASE_URL
    vibe.go(url)

    navbar = wait_for_condition(
        lambda: vibe.find(".desktop-navbar"),
        timeout=10.0,
        failure_message="Could not find .desktop-navbar element after hydration",
    )
    assert navbar is not None, "Desktop navbar (.desktop-navbar) must be present in DOM"

    # Verify 3 depth links (problem, offer, validators)
    links = vibe.findAll(".desktop-navbar__link")
    assert len(links) == 3, f"Expected 3 depth layer links in desktop navbar, found {len(links)}"

    # Verify link labels
    link_texts = [l.text().lower() for l in links]
    assert any("problema" in t or "problem" in t for t in link_texts), "Missing Problem link"
    assert any("oferta" in t or "offer" in t for t in link_texts), "Missing Offer link"
    assert any("validador" in t or "validator" in t for t in link_texts), "Missing Validators link"

    # Verify brand logo
    brand = vibe.find(".desktop-navbar__logo-text")
    assert brand is not None and "Thinking as a Service" in brand.text()

    # Verify telemetry
    telemetry = vibe.find(".desktop-navbar__depth-telemetry")
    assert telemetry is not None and "DEP_" in telemetry.text()

    # Verify Reality Audit button
    intake_btn = vibe.find(".desktop-navbar__intake-btn")
    assert intake_btn is not None and "reality audit" in intake_btn.text().lower()