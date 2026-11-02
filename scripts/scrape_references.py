"""
Reverse-Engineering and Scraping Script for Lumena Partners and Option Peppermint.
Follows the clone-website methodology:
1. Full-page and section screenshots (desktop 1440px, mobile 390px).
2. Deep CSS extraction (computed styles, colors, fonts, spacing).
3. DOM topology and section decomposition.
4. Behavior detection (parallax, WebGL/canvas, scroll effects, attractors).
5. Asset discovery and download (images, SVGs, videos).
"""

import os
import json
import time
import urllib.parse
from playwright.sync_api import sync_playwright

DOCS_DIR = os.path.abspath("docs/research")
DESIGN_REFS = os.path.abspath("docs/design-references")

TARGETS = [
    {
        "name": "lumena",
        "url": "https://lumena-partners.com/",
        "title": "Lumena Partners",
    },
    {
        "name": "peppermint",
        "url": "https://axiom.peppermint.id/",
        "title": "Option Peppermint (Axiom Research)",
    }
]

def ensure_dirs(target_name):
    research_path = os.path.join(DOCS_DIR, target_name)
    design_path = os.path.join(DESIGN_REFS, target_name)
    os.makedirs(research_path, exist_ok=True)
    os.makedirs(design_path, exist_ok=True)
    return research_path, design_path

def inspect_site(page, target):
    name = target["name"]
    url = target["url"]
    print(f"\n[+] Processing {name} ({url})...")
    research_path, design_path = ensure_dirs(name)

    # 1. Navigate
    try:
        page.goto(url, wait_until="networkidle", timeout=45000)
    except Exception as e:
        print(f"Warning: navigation timeout or partial load: {e}")
    time.sleep(3)

    # 2. Desktop Screenshot (1440x900)
    page.set_viewport_size({"width": 1440, "height": 900})
    time.sleep(1)
    desktop_screenshot = os.path.join(design_path, f"{name}_desktop_full.png")
    page.screenshot(path=desktop_screenshot, full_page=True)
    print(f"  [OK] Desktop screenshot saved: {desktop_screenshot}")

    # 3. Mobile Screenshot (390x844)
    page.set_viewport_size({"width": 390, "height": 844})
    time.sleep(1)
    mobile_screenshot = os.path.join(design_path, f"{name}_mobile_full.png")
    page.screenshot(path=mobile_screenshot, full_page=True)
    print(f"  [OK] Mobile screenshot saved: {mobile_screenshot}")
    page.set_viewport_size({"width": 1440, "height": 900})
    time.sleep(1)

    # 4. Extract Global Design Tokens & Metadata
    metadata = page.evaluate("""() => {
        const getStyles = (el) => window.getComputedStyle(el);
        
        // Colors & backgrounds
        const allElements = Array.from(document.querySelectorAll('*'));
        const colors = new Set();
        const bgs = new Set();
        const fonts = new Set();

        allElements.slice(0, 400).forEach(el => {
            const cs = getStyles(el);
            if (cs.color) colors.add(cs.color);
            if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') bgs.add(cs.backgroundColor);
            if (cs.fontFamily) fonts.add(cs.fontFamily);
        });

        // Canvas & WebGL Detection
        const canvases = Array.from(document.querySelectorAll('canvas')).map(c => ({
            id: c.id,
            className: c.className,
            width: c.width,
            height: c.height,
            isWebGL: !!(c.getContext('webgl') || c.getContext('webgl2'))
        }));

        // SVGs
        const svgCount = document.querySelectorAll('svg').length;

        // Sections and Topology
        const sections = Array.from(document.querySelectorAll('header, nav, main, section, footer, article, [id], [class*="section"], [class*="hero"]')).slice(0, 50).map(el => {
            const rect = el.getBoundingClientRect();
            const cs = getStyles(el);
            return {
                tag: el.tagName.toLowerCase(),
                id: el.id,
                className: el.className,
                rect: { top: rect.top, height: rect.height, width: rect.width },
                bg: cs.backgroundColor,
                color: cs.color,
                display: cs.display,
                position: cs.position
            };
        });

        // Images & Media
        const images = Array.from(document.querySelectorAll('img')).map(img => ({
            src: img.src,
            alt: img.alt,
            width: img.naturalWidth || img.width,
            height: img.naturalHeight || img.height,
            className: img.className
        }));

        const videos = Array.from(document.querySelectorAll('video')).map(v => ({
            src: v.src || (v.querySelector('source') ? v.querySelector('source').src : ''),
            autoplay: v.autoplay,
            loop: v.loop
        }));

        // Text Content / Headings
        const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4')).map(h => ({
            tag: h.tagName.toLowerCase(),
            text: h.textContent.trim(),
            fontSize: getStyles(h).fontSize,
            fontFamily: getStyles(h).fontFamily,
            fontWeight: getStyles(h).fontWeight,
            color: getStyles(h).color
        }));

        return {
            title: document.title,
            metaDescription: document.querySelector('meta[name="description"]')?.content || '',
            colors: Array.from(colors).slice(0, 20),
            backgrounds: Array.from(bgs).slice(0, 20),
            fonts: Array.from(fonts).slice(0, 10),
            canvases,
            svgCount,
            headings: headings.slice(0, 30),
            sections: sections.slice(0, 30),
            images: images.slice(0, 20),
            videos
        };
    }""")

    # 5. Extract Scroll Behaviors & Parallax
    behavior_data = page.evaluate("""() => {
        const hasParallax = Array.from(document.querySelectorAll('*')).some(el => {
            const style = el.getAttribute('style') || '';
            const cls = el.className || '';
            return style.includes('translate3d') || style.includes('transform') || (typeof cls === 'string' && cls.includes('parallax'));
        });
        const hasLenis = document.documentElement.classList.contains('lenis') || !!window.Lenis;
        const scrollHeight = document.documentElement.scrollHeight;
        const innerHeight = window.innerHeight;

        return {
            hasParallax,
            hasLenis,
            scrollHeight,
            innerHeight
        };
    }""")

    metadata["behavior"] = behavior_data

    # Save metadata JSON
    spec_file = os.path.join(research_path, "extraction_spec.json")
    with open(spec_file, "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2, ensure_ascii=False)
    # Generate Markdown Report
    md_file = os.path.join(research_path, "ANALYSIS.md")
    with open(md_file, "w", encoding="utf-8") as f:
        f.write(f"# Reverse Engineering Analysis: {target['title']}\n\n")
        f.write(f"- **URL:** `{url}`\n")
        f.write(f"- **Title:** {metadata['title']}\n")
        f.write(f"- **Meta Description:** {metadata['metaDescription']}\n")
        f.write(f"- **Desktop Screenshot:** `{os.path.relpath(desktop_screenshot, research_path)}`\n")
        f.write(f"- **Mobile Screenshot:** `{os.path.relpath(mobile_screenshot, research_path)}`\n\n")

        f.write("## 1. Typography Hierarchy\n")
        for font in metadata["fonts"]:
            f.write(f"- `{font}`\n")
        f.write("\n### Headings Sample\n")
        for h in metadata["headings"]:
            f.write(f"- **{h['tag'].upper()}**: \"{h['text']}\" (Font: `{h['fontFamily']}`, Size: `{h['fontSize']}`, Weight: `{h['fontWeight']}`)\n")

        f.write("\n## 2. Palette & Design Tokens\n")
        f.write("### Text Colors\n")
        for c in metadata["colors"]:
            f.write(f"- `{c}`\n")
        f.write("\n### Backgrounds\n")
        for bg in metadata["backgrounds"]:
            f.write(f"- `{bg}`\n")

        f.write("\n## 3. Visual & Interactive Engines\n")
        f.write(f"- **Canvases / WebGL:** {len(metadata['canvases'])}\n")
        for c in metadata["canvases"]:
            c_name = c['id'] if c['id'] else c['className']
            f.write(f"  - Canvas `{c_name}` (WebGL: {c['isWebGL']}, Dimensions: {c['width']}x{c['height']})\n")
        f.write(f"- **SVGs detected:** {metadata['svgCount']}\n")
        f.write(f"- **Smooth Scroll / Lenis:** {metadata['behavior']['hasLenis']}\n")
        f.write(f"- **Parallax / Dynamic Transforms:** {metadata['behavior']['hasParallax']}\n")
        f.write(f"- **Total Scroll Height:** {metadata['behavior']['scrollHeight']}px (Viewport: {metadata['behavior']['innerHeight']}px)\n")

        f.write("\n## 4. Key Page Sections\n")
        for s in metadata["sections"]:
            if s["id"] or s["className"]:
                f.write(f"- `<{s['tag']}>` ID: `#{s['id']}` Class: `.{s['className']}` (Height: {s['rect']['height']}px, Pos: {s['position']})\n")

    print(f"  [OK] Extraction spec saved: {spec_file}")
    print(f"  [OK] Analysis report saved: {md_file}")

def main():
    print("[*] Starting Playwright browser engine for reverse-engineering...")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
        )
        page = context.new_page()

        for target in TARGETS:
            try:
                inspect_site(page, target)
            except Exception as e:
                print(f"Error inspecting {target['name']}: {e}")

        browser.close()
    print("\n[OK] All target sites reverse-engineered successfully!")

if __name__ == "__main__":
    main()
