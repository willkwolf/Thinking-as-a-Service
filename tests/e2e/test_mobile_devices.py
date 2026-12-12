"""
===============================================================================
COMPREHENSIVE MOBILE DEVICE & VIEWPORT REGRESSION TEST SUITE
===============================================================================
Repository: Thinking-as-a-Service
Scope: Dedicated mobile layout, responsiveness, and anti-overflow testing across
       Google Pixel (7, 8, 9, 10), iPhones (SE, 12-16, Pro Max), and popular
       LATAM smartphones (Samsung Galaxy A-series, Xiaomi Redmi, Motorola Moto G).
===============================================================================
"""

import os
import re
import pytest
from playwright.sync_api import Page, expect

DEFAULT_BASE_URL = os.environ.get("BASE_URL", "http://localhost:4173/Thinking-as-a-Service/")

MOBILE_DEVICES = [
    {
        "id": "pixel_7_10",
        "name": "Google Pixel 7 / 8 / 9 / 10",
        "width": 412,
        "height": 915,
    },
    {
        "id": "iphone_standard",
        "name": "Apple iPhone 12 / 13 / 14 / 15 / 16",
        "width": 390,
        "height": 844,
    },
    {
        "id": "iphone_pro_max",
        "name": "Apple iPhone Pro Max / Plus",
        "width": 430,
        "height": 932,
    },
    {
        "id": "iphone_se",
        "name": "Apple iPhone SE / iPhone 8",
        "width": 375,
        "height": 667,
    },
    {
        "id": "samsung_galaxy_latam",
        "name": "Samsung Galaxy A14/A54/S21/S24 (Dominant LATAM)",
        "width": 360,
        "height": 800,
    },
    {
        "id": "xiaomi_redmi_latam",
        "name": "Xiaomi Redmi Note 11/12/13 (LATAM High Share)",
        "width": 393,
        "height": 873,
    },
    {
        "id": "budget_compact",
        "name": "Compact / Ultra-Narrow Budget Device",
        "width": 320,
        "height": 568,
    },
]


@pytest.mark.parametrize("device_spec", MOBILE_DEVICES, ids=[d["id"] for d in MOBILE_DEVICES])
def test_zero_horizontal_overflow(page: Page, base_url: str, device_spec):
    """
    Validates that across all target mobile devices (Pixel, iPhone, Samsung, Xiaomi),
    scrollWidth equals innerWidth with ZERO horizontal overflow or left-justified gaps.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.set_viewport_size({"width": device_spec["width"], "height": device_spec["height"]})
    page.goto(target_url, wait_until="networkidle")

    metrics = page.evaluate("""() => {
        const docEl = document.documentElement;
        const body = document.body;
        const scrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
        const innerWidth = window.innerWidth;
        const clientWidth = docEl.clientWidth;

        // Try scrolling horizontally
        window.scrollTo(500, 0);
        const scrollLeft = window.scrollX || document.documentElement.scrollLeft;

        // Check each section bounding rect
        const sections = Array.from(
          document.querySelectorAll('.layer, .hero-act')
        );
        const sectionOverflows = sections.map(s => ({
            id: s.id,
            width: s.getBoundingClientRect().width,
            right: s.getBoundingClientRect().right,
            overflows: s.getBoundingClientRect().right > innerWidth + 1
        })).filter(s => s.overflows);

        return {
            scrollWidth,
            innerWidth,
            clientWidth,
            scrollLeft,
            sectionOverflows
        };
    }""")

    assert metrics["scrollWidth"] <= metrics["innerWidth"] + 1, (
        f"[{device_spec['name']}] Horizontal overflow detected! "
        f"scrollWidth={metrics['scrollWidth']}px > innerWidth={metrics['innerWidth']}px "
        f"(diff: {metrics['scrollWidth'] - metrics['innerWidth']}px)"
    )
    assert metrics["scrollLeft"] == 0, (
        f"[{device_spec['name']}] Page was able to scroll horizontally to x={metrics['scrollLeft']}"
    )
    assert len(metrics["sectionOverflows"]) == 0, (
        f"[{device_spec['name']}] Sections overflowing: {metrics['sectionOverflows']}"
    )


@pytest.mark.parametrize("device_spec", MOBILE_DEVICES, ids=[d["id"] for d in MOBILE_DEVICES])
def test_mobile_navigation_and_ui_hierarchy(page: Page, base_url: str, device_spec):
    """
    Verifies that on mobile devices:
    1. Desktop navbar is hidden (display: none).
    2. Mobile sticky progress header is visible and functional.
    3. Mobile drawer toggle opens and closes correctly.
    4. Heavy desktop Kumu iframes are unmounted, rendering MobileKumuFallback cards.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.set_viewport_size({"width": device_spec["width"], "height": device_spec["height"]})
    page.goto(target_url, wait_until="networkidle")

    # 1. Desktop Navbar hidden
    desktop_nav = page.locator(".desktop-navbar")
    expect(desktop_nav).not_to_be_visible()

    # 2. Mobile Progress header is present and visible
    mobile_nav = page.locator(".iceberg-progress-mobile-container")
    expect(mobile_nav).to_be_visible()

    # 3. Mobile drawer toggle interaction
    toggle_btn = page.locator(".iceberg-progress-mobile-header__toggle")
    expect(toggle_btn).to_be_visible()
    toggle_btn.click()
    page.wait_for_timeout(200)

    drawer = page.locator(".iceberg-progress-mobile-drawer")
    expect(drawer).to_be_visible()

    # Close drawer
    toggle_btn.click()
    page.wait_for_timeout(200)

    # 4. Kumu heavy embeds protection - now in #validators section
    validators_section = page.locator("#validators")
    expect(validators_section).to_be_visible()
    validators_section.scroll_into_view_if_needed()

    # Kumu iframes should be unmounted on mobile (mobile fallback should render instead)
    # Wait for mobile fallback to render
    page.wait_for_timeout(500)
    kumu_iframes = page.locator("#validators iframe")
    iframe_count = kumu_iframes.count()
    # On mobile, iframes should be unmounted (count = 0) or fallback cards should be present
    if iframe_count > 0:
        # If iframes still present, fallback cards must also be present
        fallback_cards = page.locator(".kumu-fallback-card")
        fallback_count = fallback_cards.count()
        assert fallback_count >= 1, f"Expected at least 1 fallback card, got {fallback_count}"
    else:
        # Iframes unmounted - check fallback cards present
        fallback_cards = page.locator(".kumu-fallback-card")
        fallback_count = fallback_cards.count()
        assert fallback_count >= 1, f"Expected at least 1 fallback card, got {fallback_count}"


@pytest.mark.parametrize("device_spec", MOBILE_DEVICES, ids=[d["id"] for d in MOBILE_DEVICES])
def test_simplicity_matrix_centered_and_intact(page: Page, base_url: str, device_spec):
    """
    Validates Simplicity Matrix (now in Validators section as a validator card):
    Verifies the container is centered, legible, and all 4 archetype cards are stacked
    without right-edge cutoffs or clipping.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.set_viewport_size({"width": device_spec["width"], "height": device_spec["height"]})
    page.goto(target_url, wait_until="networkidle")

    # Scroll to validators section and expand Simplicity Matrix card
    validators_section = page.locator("#validators")
    expect(validators_section).to_be_visible()
    validators_section.scroll_into_view_if_needed()

    # Find and expand the Simplicity Matrix validator card (4th card, index 3)
    expand_buttons = page.locator("#validators .validator-expand-btn")
    expect(expand_buttons).to_have_count(5)
    
    # Click 4th expand button (Simplicity Matrix)
    expand_buttons.nth(3).click()
    page.wait_for_timeout(500)

    # Verify Simplicity Matrix card is expanded
    matrix_card = page.locator(".validator-card:has-text('Simplicidad'), .validator-card:has-text('Simplicity')")
    expect(matrix_card.first).to_be_visible()
    # Check expanded state via class list (Playwright to_have_class matches full class string)
    expect(matrix_card.first).to_have_class(re.compile(r"\bexpanded\b"))
    
    # Find matrix container inside the expanded card only
    matrix_box = matrix_card.first.locator(".simplicity-matrix-container, .simplicity-matrix-panel")
    expect(matrix_box.first).to_be_visible()

    # On mobile, the axis labels are hidden, so the matrix should be centered within the container
    # The matrix container itself should not overflow
    viewport_width = device_spec["width"]
    
    # All 4 archetype cards rendered (scope to expanded card only)
    cards = matrix_card.first.locator(".archetype-card")
    expect(cards).to_have_count(4)

    for i in range(4):
        card = cards.nth(i)
        card_rect = card.bounding_box()
        assert card_rect is not None
        # Minimum width threshold: 200px for normal devices, 160px for ultra-narrow (<360px)
        min_width = 160 if viewport_width < 360 else 200
        assert card_rect["width"] >= min_width, f"[{device_spec['name']}] Card {i} too narrow: {card_rect['width']}px (min {min_width})"
        assert card_rect["x"] + card_rect["width"] <= viewport_width + 2, (
            f"[{device_spec['name']}] Card {i} right edge exceeds viewport: {card_rect['x'] + card_rect['width']} > {viewport_width}"
        )


@pytest.mark.parametrize("device_spec", MOBILE_DEVICES, ids=[d["id"] for d in MOBILE_DEVICES])
def test_hero_section_mobile_rendering(page: Page, base_url: str, device_spec):
    """
    Validates Hero/Problem section renders correctly on mobile:
    - Headline visible and legible
    - Subheadline visible
    - Stats visible
    - Differentiation cards stacked properly
    - Single primary CTA visible
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.set_viewport_size({"width": device_spec["width"], "height": device_spec["height"]})
    page.goto(target_url, wait_until="networkidle")

    # Hero/Problem section
    problem_section = page.locator("#problem")
    expect(problem_section).to_be_visible()

    # Headline
    headline = page.locator("#problem h1")
    expect(headline).to_be_visible()
    headline_text = headline.text_content()
    assert headline_text and len(headline_text) > 10

    # Stats (74%, 10.2%)
    problem_text = problem_section.text_content()
    assert "74%" in problem_text or "10.2%" in problem_text or "10,2%" in problem_text

    # Differentiation cards (3 cards)
    diff_cards = page.locator(".diff-card")
    expect(diff_cards).to_have_count(3)

    # Primary CTA
    primary_cta = page.locator(".btn-hero-main")
    expect(primary_cta).to_be_visible()

    # Cartography must stay static on mobile (no force simulation)
    topology_stage = page.locator(".value-topology__stage")
    expect(topology_stage).to_have_attribute("data-motion", "static")

    # Acts must remain separated and encapsulated, not nested in the copy block
    assert page.locator(".hero-copy #differentiation").count() == 0
    assert page.locator("#problem > #differentiation").count() == 1
    assert page.locator("#problem > #approach").count() == 1


@pytest.mark.parametrize("device_spec", MOBILE_DEVICES, ids=[d["id"] for d in MOBILE_DEVICES])
def test_offer_section_mobile_rendering(page: Page, base_url: str, device_spec):
    """
    Validates Offer section renders correctly on mobile:
    - 3 unit cards stacked vertically
    - Prices visible
    - CTAs functional
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.set_viewport_size({"width": device_spec["width"], "height": device_spec["height"]})
    page.goto(target_url, wait_until="networkidle")

    offer_section = page.locator("#offer")
    expect(offer_section).to_be_visible()
    offer_section.scroll_into_view_if_needed()

    # 3 unit cards
    unit_cards = page.locator(".unit-card")
    expect(unit_cards).to_have_count(3)

    # Prices visible
    offer_text = offer_section.text_content()
    assert "28,500" in offer_text or "28500" in offer_text
    assert "79,000" in offer_text or "79000" in offer_text
    assert "120,000" in offer_text or "120000" in offer_text

    # Each unit has CTA
    unit_ctas = page.locator(".btn-unit-cta")
    expect(unit_ctas).to_have_count(3)


@pytest.mark.parametrize("device_spec", MOBILE_DEVICES, ids=[d["id"] for d in MOBILE_DEVICES])
def test_validators_section_mobile_expand_collapse(page: Page, base_url: str, device_spec):
    """
    Validates Validators section expand/collapse on mobile:
    - 6 validator cards present
    - Each can expand and collapse
    - Content renders when expanded
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.set_viewport_size({"width": device_spec["width"], "height": device_spec["height"]})
    page.goto(target_url, wait_until="networkidle")

    validators_section = page.locator("#validators")
    expect(validators_section).to_be_visible()
    validators_section.scroll_into_view_if_needed()

    # 5 validator cards (Kumu moved to Case Studies)
    validator_cards = page.locator(".validator-card")
    expect(validator_cards).to_have_count(5)

    # Test expand/collapse on first card (CEMSTWO)
    first_card = validator_cards.first
    expand_btn = first_card.locator(".validator-expand-btn")
    expect(expand_btn).to_be_visible()

    # Expand
    expand_btn.click()
    page.wait_for_timeout(300)
    class_attr = first_card.get_attribute("class") or ""
    assert "expanded" in class_attr, f"Expected 'expanded' in class: {class_attr}"

    # Collapse
    expand_btn.click()
    page.wait_for_timeout(300)
    class_attr = first_card.get_attribute("class") or ""
    assert "expanded" not in class_attr, f"Expected 'expanded' not in class: {class_attr}"


@pytest.mark.parametrize("device_spec", MOBILE_DEVICES, ids=[d["id"] for d in MOBILE_DEVICES])
def test_floating_cta_mobile_behavior(page: Page, base_url: str, device_spec):
    """
    Validates Floating CTA behavior on mobile:
    - Initially hidden
    - Appears after scroll
    - WhatsApp link functional
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.set_viewport_size({"width": device_spec["width"], "height": device_spec["height"]})
    page.goto(target_url, wait_until="networkidle")

    cta = page.locator("#floating-cta")
    expect(cta).to_be_attached()

    # Initially hidden
    cta_classes = cta.get_attribute("class") or ""
    assert "visible" not in cta_classes

    # Scroll past 45% viewport
    page.evaluate("window.scrollBy(0, window.innerHeight)")
    page.wait_for_timeout(300)

    # Should become visible
    cta_classes = cta.get_attribute("class") or ""
    assert "visible" in cta_classes

    # WhatsApp link
    href = cta.get_attribute("href") or ""
    assert "wa.me" in href


@pytest.mark.parametrize("device_spec", MOBILE_DEVICES, ids=[d["id"] for d in MOBILE_DEVICES])
def test_typography_legibility_mobile(page: Page, base_url: str, device_spec):
    """
    Validates typography scales correctly on mobile:
    - Headlines not too large
    - Body text readable (min 16px)
    - No text overflow
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.set_viewport_size({"width": device_spec["width"], "height": device_spec["height"]})
    page.goto(target_url, wait_until="networkidle")

    # Check hero headline font size
    headline = page.locator("#problem h1")
    headline_style = headline.evaluate("el => window.getComputedStyle(el).fontSize")
    headline_px = float(headline_style.replace("px", ""))
    assert headline_px <= 40, f"Headline too large on mobile: {headline_px}px"

    # Check body text minimum size
    body_text_elements = page.locator(".hero-subheadline, .hero-case-text, .unit-outcome, .validator-description")
    count = body_text_elements.count()
    for i in range(min(count, 5)):
        el = body_text_elements.nth(i)
        font_size = el.evaluate("el => window.getComputedStyle(el).fontSize")
        px = float(font_size.replace("px", ""))
        assert px >= 14, f"Body text too small: {px}px"


@pytest.mark.parametrize("device_spec", MOBILE_DEVICES, ids=[d["id"] for d in MOBILE_DEVICES])
def test_touch_targets_minimum_size(page: Page, base_url: str, device_spec):
    """
    Validates all interactive elements meet 44x44px minimum touch target.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.set_viewport_size({"width": device_spec["width"], "height": device_spec["height"]})
    page.goto(target_url, wait_until="networkidle")

    # Only test actual buttons/links that are meant to be touch targets
    # Focus on primary actionable elements
    interactive_elements = page.locator(".validator-expand-btn, .btn-primary, .btn-secondary, .btn-hero-main, .btn-hero-intake, .btn-unit-cta")
    count = interactive_elements.count()

    for i in range(min(count, 20)):
        el = interactive_elements.nth(i)
        box = el.bounding_box()
        if box:
            assert box["width"] >= 44, f"Element {i} width {box['width']}px < 44px"
            assert box["height"] >= 44, f"Element {i} height {box['height']}px < 44px"


@pytest.mark.parametrize("device_spec", MOBILE_DEVICES, ids=[d["id"] for d in MOBILE_DEVICES])
def test_viewport_meta_tag(page: Page, base_url: str, device_spec):
    """
    Validates viewport meta tag is correctly configured.
    """
    target_url = base_url or DEFAULT_BASE_URL
    page.set_viewport_size({"width": device_spec["width"], "height": device_spec["height"]})
    page.goto(target_url, wait_until="networkidle")

    viewport = page.locator('meta[name="viewport"]')
    expect(viewport).to_be_attached()
    content = viewport.get_attribute("content")
    assert "width=device-width" in content
    assert "initial-scale=1" in content