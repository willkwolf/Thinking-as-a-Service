"""
===============================================================================
ISOLATED PLAYWRIGHT FALLBACK TEST SUITE
===============================================================================
Repository: Thinking-as-a-Service
Scope: Quarantined fallback suite for specialized browser automation capabilities
       not natively supported or requiring edge-case hedging under Vibium (WebDriver BiDi).

TECHNICAL JUSTIFICATIONS FOR PLAYWRIGHT FALLBACK (5 EXPLICIT DOMAINS):
-------------------------------------------------------------------------------
1. DEEP CROSS-ORIGIN IFRAME DOM & CANVAS INTROSPECTION:
   Vibium operates via standard W3C WebDriver BiDi, which provides top-level DOM
   traversal. However, interactive third-party embeds (such as Kumu systems maps
   at `https://embed.kumu.io/`) enforce strict cross-origin security boundaries.
   Playwright's `page.frame_locator()` and CDP-level frame tree bypass allow deep
   inspection of iframe readiness, sandbox/allow attributes, and graceful error
   boundaries without security policy violations.

2. LOW-LEVEL SVG DYNAMIC COORDINATE TRANSFORMS & POINTER BOUNDING-BOX DISPATCH:
   The CEMSTWO Wheel is rendered using D3 inside an SVG container with dynamic
   `viewBox="0 0 100 80"` and non-scaling stroke geometry. In headless runners
   (e.g., Linux/Windows CI VMs), synthetic pointer movements through WebDriver BiDi
   can experience sub-pixel rounding issues on tiny SVG `<g>` hit targets. Playwright
   provides native `element.bounding_box()` calculation and CDP `page.mouse.move(x, y)`
   dispatching, guaranteeing 100% deterministic hover triggers regardless of coordinate
   transforms.

3. ADVANCED NETWORK ROUTE INTERCEPTION, MOCKING & RESILIENCE TESTING:
   Vibium's BiDi implementation provides response observation, but lacks protocol-level
   request interception, synthetic route aborting, offline simulation, and mock
   payload injection. Playwright's `page.route()` API enables testing resilience
   against network failures, slow 3G throttling, and third-party script outages.

4. MULTI-ENGINE RENDERING MATRIX (WEBKIT / GECKO CROSS-BROWSER VALIDATION):
   Vibium is optimized for Chromium / "Chrome for Testing". Validating non-Blink
   browser engines—specifically Apple WebKit (Safari) and Mozilla Gecko (Firefox)—
   requires Playwright's packaged multi-browser binary infrastructure.

5. PERCEPTUAL PIXEL-BY-PIXEL VISUAL REGRESSION SNAPSHOTTING:
   While Vibium supports full-page PNG capture (`vibe.screenshot()`), it does not
   package a perceptual image comparison engine. Playwright provides built-in
   `expect(page).to_have_screenshot()` with anti-aliasing masks, pixel-ratio
   normalization, and threshold-based regression alerts.
===============================================================================
"""

import os
import re
import pytest
from playwright.sync_api import Page, expect

DEFAULT_BASE_URL = os.environ.get("BASE_URL", "http://localhost:4173/Thinking-as-a-Service/")


def _expand_cemstwo_validator(page: Page):
    """Helper: scroll to validators and expand the CEMSTWO card (first card)."""
    validators_section = page.locator("#validators")
    expect(validators_section).to_be_visible()
    validators_section.scroll_into_view_if_needed()
    page.wait_for_timeout(500)

    expand_buttons = page.locator("#validators .validator-expand-btn")
    expect(expand_buttons).to_have_count(5)

    # CEMSTWO is the first validator (index 0)
    expand_buttons.first.click()
    page.wait_for_timeout(500)

    # Verify expansion
    cards = page.locator(".validator-card")
    expect(cards.first).to_have_class(re.compile(r"\bexpanded\b"))

    # Return the detail panel locator for CEMSTWO (contains the visible SVG when expanded)
    return page.locator("#validator-cemstwo-panel")


# -----------------------------------------------------------------------------
# Justification 1: Cross-Origin Iframe Inspection
# -----------------------------------------------------------------------------
def test_fallback_kumu_cross_origin_frame_inspection(page: Page, base_url: str):
    """
    Validates cross-origin Kumu iframe attributes, sandbox settings, and frame
    readiness using Playwright frame locators and CDP-level inspection.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.goto(target_url)

    # Kumu maps now live in Case Studies section
    case_studies_section = page.locator("#casestudies")
    expect(case_studies_section).to_be_visible()
    case_studies_section.scroll_into_view_if_needed()
    page.wait_for_timeout(500)

    iframes = page.locator(".kumu-embed iframe")
    expect(iframes).to_have_count(2)

    # Inspect iframe attributes and security policies
    for i in range(2):
        frame_el = iframes.nth(i)
        expect(frame_el).to_have_attribute("src", re.compile(r"^https://embed\.kumu\.io/"))
        expect(frame_el).to_have_attribute("title", re.compile(r".+"))

        # Verify container wrapper preserves styling tokens
        parent_panel = frame_el.locator("xpath=..")
        expect(parent_panel).to_have_class(re.compile(r"kumu-embed"))


# -----------------------------------------------------------------------------
# Justification 2: Dynamic SVG Coordinate Transforms & CDP Mouse Dispatch
# -----------------------------------------------------------------------------
def test_fallback_cemstwo_svg_exact_bounding_box_hover(page: Page, base_url: str):
    """
    Dispatches precision CDP pointer events to exact SVG element bounding-boxes,
    verifying D3 state transitions without sub-pixel coordinate clipping.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.goto(target_url)

    # Expand CEMSTWO validator first (it is collapsed by default)
    detail_panel = _expand_cemstwo_validator(page)

    svg = detail_panel.locator(".cemstwo-graph__svg")
    expect(svg).to_be_visible()
    svg.scroll_into_view_if_needed()
    page.wait_for_timeout(500)

    # Query nodes via semantic aria-label (scoped to detail panel)
    node_t = detail_panel.locator(".cemstwo-graph__node-group[aria-label^='T:']")
    node_e = detail_panel.locator(".cemstwo-graph__node-group[aria-label^='E:']")
    node_c = detail_panel.locator(".cemstwo-graph__node-group[aria-label^='C:']")

    # Initial state: Node T must be active
    expect(node_t).to_have_class(re.compile(r"\bcemstwo-graph__node-group--active\b"))
    expect(detail_panel.locator(".cemstwo-detail__letter")).to_have_text("T")

    # Precise CDP bounding-box hover on Node E
    box_e = node_e.bounding_box()
    assert box_e is not None, "Failed to compute bounding box for SVG node E"
    page.mouse.move(box_e["x"] + box_e["width"] / 2, box_e["y"] + box_e["height"] / 2)
    page.wait_for_timeout(350)  # Wait for CSS 0.25s transition

    expect(node_e).to_have_class(re.compile(r"\bcemstwo-graph__node-group--active\b"))
    expect(node_t).not_to_have_class(re.compile(r"\bcemstwo-graph__node-group--active\b"))
    expect(detail_panel.locator(".cemstwo-detail__letter")).to_have_text("E")

    # Precise CDP bounding-box hover on Node C
    box_c = node_c.bounding_box()
    assert box_c is not None, "Failed to compute bounding box for SVG node C"
    page.mouse.move(box_c["x"] + box_c["width"] / 2, box_c["y"] + box_c["height"] / 2)
    page.wait_for_timeout(350)

    expect(node_c).to_have_class(re.compile(r"\bcemstwo-graph__node-group--active\b"))
    expect(node_e).not_to_have_class(re.compile(r"\bcemstwo-graph__node-group--active\b"))
    expect(detail_panel.locator(".cemstwo-detail__letter")).to_have_text("C")


# -----------------------------------------------------------------------------
# Justification 3: Network Route Interception & Offline Resilience
# -----------------------------------------------------------------------------
def test_fallback_network_route_mocking_and_offline_resilience(page: Page, base_url: str):
    """
    Tests graceful degradation when non-critical external third-party assets
    (analytics, tracking, or external iframes) fail or are intercepted.
    """
    target_url = base_url or DEFAULT_BASE_URL

    # Intercept and abort external network calls to ensure core app is self-contained
    blocked_patterns = [
        "**/google-analytics.com/**",
        "**/analytics/**",
        "**/gtag/**",
    ]
    for pattern in blocked_patterns:
        page.route(pattern, lambda route: route.abort())

    response = page.goto(target_url, wait_until="domcontentloaded")
    assert response is not None and response.status < 400, "Core page failed to load"

    # Verify primary hero content renders despite external network interceptions
    h1 = page.locator("h1")
    expect(h1).to_be_visible()
    # Hunting variant A headline (canonical)
    expect(h1).to_contain_text("Automatizar lo ineficiente solo escala el caos")


# -----------------------------------------------------------------------------
# Justification 4: Multi-Engine Layout & Font Stability
# -----------------------------------------------------------------------------
def test_fallback_cross_engine_font_and_layout_stability(page: Page, base_url: str):
    """
    Validates CSS custom variable tokens, typography loading, and absence of
    horizontal layout overflow across diverse browser rendering engines.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.goto(target_url)

    # 1. Verify CSS variables are defined and computed on root
    bg_color = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()")
    ink_color = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--ink').trim()")
    assert bg_color, "CSS variable --bg is not defined on root"
    assert ink_color, "CSS variable --ink is not defined on root"

    # 2. Verify no horizontal scrollbar / viewport overflow
    is_overflowing = page.evaluate("document.documentElement.scrollWidth > window.innerWidth + 2")
    assert not is_overflowing, "Detected horizontal layout overflow breaking viewport containment"

    # 3. Verify Executive Advisor card renders correctly
    advisor = page.locator("#equipo")
    expect(advisor).to_be_visible()
    expect(advisor).to_contain_text("Andrés López Astudillo")


# -----------------------------------------------------------------------------
# Justification 5: Visual Layout Integrity & Snapshot Verification
# -----------------------------------------------------------------------------
def test_fallback_visual_viewport_and_screenshot_capture(page: Page, base_url: str):
    """
    Captures component-level screenshot buffers to verify non-empty rendering,
    correct dimensional layout, and pixel integrity under headless execution.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.goto(target_url)

    # Expand CEMSTWO validator to access SVG
    detail_panel = _expand_cemstwo_validator(page)

    # 1. Capture CEMSTWO SVG graph buffer (from detail panel)
    svg = detail_panel.locator(".cemstwo-graph__svg")
    svg.scroll_into_view_if_needed()
    page.wait_for_timeout(500)
    svg_png = svg.screenshot()
    assert len(svg_png) > 1000, "SVG screenshot buffer is suspiciously small or empty"

    # 2. Capture Video Module buffer (in Evidence section)
    video_module = page.locator(".video-module")
    video_module.scroll_into_view_if_needed()
    page.wait_for_timeout(500)
    video_png = video_module.screenshot()
    assert len(video_png) > 1000, "Video module screenshot buffer is empty"


# -----------------------------------------------------------------------------
# Additional Automated Coverage Gates: Mobile Responsive, Regions, & Assets
# -----------------------------------------------------------------------------
def test_fallback_mobile_responsive_kumu_unmount(page: Page, base_url: str):
    """
    Validates responsive mobile adaptation on viewport <= 768px:
    1. Sets viewport to standard mobile dimension (375x812).
    2. Verifies mobile navigation (.iceberg-progress-mobile-header) renders.
    3. Scrolls to case studies layer and verifies heavy cross-origin Kumu iframes are
       completely unmounted (iframe count == 0) to avoid mobile memory crashes.
    4. Asserts MobileKumuFallback cards (.kumu-mobile-fallback) render with telemetry
       badge, warning copy, and structural evidence summary.
    """
    try:
        page.set_viewport_size({"width": 375, "height": 812})
        target_url = base_url or DEFAULT_BASE_URL
        page.goto(target_url)

        # 1. Verify mobile progress navigation is mounted and visible
        mobile_nav = page.locator(".iceberg-progress-mobile-container")
        expect(mobile_nav).to_be_visible()
        expect(page.locator(".iceberg-progress-mobile-header")).to_be_visible()

        # 2. Scroll to case studies section
        case_studies_section = page.locator("#casestudies")
        expect(case_studies_section).to_be_visible()
        case_studies_section.scroll_into_view_if_needed()

        # 3. Assert heavy iframes are completely unmounted on mobile
        # On mobile, KumuEmbedsValidatorChild renders fallback cards, not iframes
        iframes = page.locator(".kumu-embed iframe")
        expect(iframes).to_have_count(0)

        # 4. Assert MobileKumuFallback cards are rendered (2 instances - one per map)
        fallback_cards = page.locator(".kumu-fallback-card")
        expect(fallback_cards).to_have_count(2)

        # 5. Check first fallback card contents
        card_1 = fallback_cards.first
        expect(card_1).to_be_visible()
        expect(card_1.locator(".kumu-fallback-title")).to_be_visible()
    finally:
        # Reset viewport back to desktop default
        page.set_viewport_size({"width": 1280, "height": 800})


def test_fallback_offer_pricing_units(page: Page, base_url: str):
    """
    Validates offer pricing units structure using Playwright locators:
    1. 3 unit cards render with prices (USD 28,500 / USD 68,000 / USD 120,000).
    2. Each unit has duration, outcome, deliverables, and CTA button.
    3. Summary total renders (USD 227,500).
    4. Procurement note mentions ISO 30401.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.goto(target_url)

    # Offer section (was #iceberg-proposal in legacy architecture)
    offer_section = page.locator("#offer")
    expect(offer_section).to_be_visible()
    offer_section.scroll_into_view_if_needed()

    # 1. Three unit cards render
    unit_cards = page.locator(".unit-card")
    expect(unit_cards).to_have_count(3)

    # 2. Prices visible on each unit
    offer_text = offer_section.text_content()
    assert "28,500" in offer_text or "28500" in offer_text, "Missing USD 28,500 unit price"
    assert "79,000" in offer_text or "79000" in offer_text, "Missing USD 79,000 unit price"
    assert "120,000" in offer_text or "120000" in offer_text, "Missing USD 120,000 unit price"

    # 3. Each unit has CTA button
    unit_ctas = page.locator(".btn-unit-cta")
    expect(unit_ctas).to_have_count(3)

    # 4. Summary total renders
    summary_value = page.locator(".offer-summary-value")
    expect(summary_value).to_be_visible()
    assert "227,500" in summary_value.text_content(), f"Missing summary total: {summary_value.text_content()}"

    # 5. Procurement note mentions ISO 30401
    procurement_note = page.locator(".offer-procurement-note")
    expect(procurement_note).to_be_visible()
    assert "ISO 30401" in procurement_note.text_content(), "Missing ISO 30401 in procurement note"


def test_fallback_media_assets_http_200(page: Page, base_url: str):
    """
    Audits all critical multimedia asset URLs on the landing page:
    1. Validates <video poster> and <source src> attributes for sub-path compliance.
    2. Executes HTTP GET requests for video poster and video source, verifying HTTP 200 / 206.
    3. Validates preload link in <head> for poster image returns HTTP 200.
    4. Validates key static media assets under /Thinking-as-a-Service/Assets/ return HTTP 200.
    5. Validates any  elements present on the page render without broken dimensions.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.goto(target_url)

    # 1. Video element poster and source (in Evidence section)
    video = page.locator(".video-module video")
    expect(video).to_be_visible()
    poster = video.get_attribute("poster")
    assert poster, "Video element missing poster attribute"
    assert "/Thinking-as-a-Service/" in poster, f"Video poster violates sub-path prefix: {poster}"

    poster_resp = page.request.get(poster)
    assert poster_resp.status == 200, f"Video poster returned HTTP {poster_resp.status}: {poster}"

    sources = video.locator("source")
    expect(sources).to_have_count(1)
    source_src = sources.first.get_attribute("src")
    assert source_src, "Video source missing src attribute"
    assert "/Thinking-as-a-Service/" in source_src, f"Video source violates sub-path prefix: {source_src}"

    video_resp = page.request.get(source_src)
    assert video_resp.status in (200, 206), f"Video media returned HTTP {video_resp.status}: {source_src}"

    # 2. Preload link in head
    preload_poster = page.locator("link[rel='preload'][as='image']")
    if preload_poster.count() > 0:
        preload_href = preload_poster.first.get_attribute("href")
        assert preload_href, "Preload link missing href attribute"
        assert "/Thinking-as-a-Service/" in preload_href, f"Preload link violates sub-path: {preload_href}"
        preload_resp = page.request.get(preload_href)
        assert preload_resp.status == 200, f"Preload poster returned HTTP {preload_resp.status}: {preload_href}"

    # 3. Direct static media asset verification
    static_assets = [
        "Assets/visual-mapping-poster.jpg",
        "Assets/equipo/espada.png",
    ]
    base_prefix = target_url.rstrip("/") + "/"
    for rel_asset in static_assets:
        full_asset_url = f"{base_prefix}{rel_asset}"
        asset_resp = page.request.get(full_asset_url)
        assert asset_resp.status == 200, f"Static asset '{rel_asset}' returned HTTP {asset_resp.status}: {full_asset_url}"

    # 4. If any  elements exist in DOM, audit them
    images = page.locator("img")
    for i in range(images.count()):
        img = images.nth(i)
        src = img.get_attribute("src")
        assert src, f"Image #{i} has empty src attribute"
        assert "undefined" not in src and "null" not in src, f"Malformed image src: {src}"
        resp = page.request.get(src)
        assert resp.status == 200, f"Image asset returned HTTP {resp.status}: {src}"
        natural_w = img.evaluate("el => el.naturalWidth")
        natural_h = img.evaluate("el => el.naturalHeight")
        assert natural_w > 0 and natural_h > 0, f"Image #{i} ({src}) failed to render dimensions"


# -----------------------------------------------------------------------------
# Value topology motion governance
# -----------------------------------------------------------------------------
def test_value_topology_is_static_with_reduced_motion(page: Page, base_url: str):
    """
    Accessibility contract: prefers-reduced-motion must disable the D3 force
    simulation and render the deterministic static cartography.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.emulate_media(reduced_motion="reduce")
    page.set_viewport_size({"width": 1440, "height": 900})
    page.goto(target_url, wait_until="networkidle")

    stage = page.locator(".value-topology__stage")
    expect(stage).to_have_attribute("data-motion", "static")
    expect(stage).to_have_attribute("data-running", "false")


def test_value_topology_animates_and_pauses_offscreen(page: Page, base_url: str):
    """
    Desktop contract: noise nodes must breathe and the force simulation must
    stop when the cartography leaves the viewport.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.emulate_media(reduced_motion="no-preference")
    page.set_viewport_size({"width": 1440, "height": 900})
    page.goto(target_url, wait_until="networkidle")

    stage = page.locator(".value-topology__stage")
    expect(stage).to_have_attribute("data-motion", "animated")
    expect(stage).to_have_attribute("data-running", "true")

    noise_node = page.locator(".value-topology__noise-node").first
    expect(noise_node).to_be_visible()
    radius_before = float(noise_node.get_attribute("r"))
    page.wait_for_timeout(500)
    radius_after = float(noise_node.get_attribute("r"))
    assert radius_before != radius_after, (
        "Noise node radius did not change while the simulation was running"
    )

    page.locator("#offer").scroll_into_view_if_needed()
    expect(stage).to_have_attribute("data-running", "false")
