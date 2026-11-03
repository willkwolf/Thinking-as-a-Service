"""
Automated reverse-engineering scraper for Axiom / Option Peppermint on Anima Playground.
Session URL: https://dev.animaapp.com/chat/yS0vVQ3-d7BVMQd6FY3mcw
Recursively expands all collapsed folders in the tree before scraping files.
"""

import os
import time
import json
import re
from playwright.sync_api import sync_playwright

RAW_OUTPUT_DIR = os.path.abspath("references/peppermint_anima")
STRUCTURED_OUTPUT_DIR = os.path.abspath("references/peppermint_anima_structured")
RESEARCH_DIR = os.path.abspath("docs/research/peppermint")
SCREENSHOT_DIR = os.path.abspath("docs/design-references/peppermint")

def main():
    os.makedirs(RAW_OUTPUT_DIR, exist_ok=True)
    os.makedirs(STRUCTURED_OUTPUT_DIR, exist_ok=True)
    os.makedirs(RESEARCH_DIR, exist_ok=True)
    os.makedirs(SCREENSHOT_DIR, exist_ok=True)

    print(f"[*] Starting Axiom Anima Scraper with Recursive Folder Expansion...", flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1600, "height": 1000})
        page = context.new_page()

        session_url = "https://dev.animaapp.com/chat/yS0vVQ3-d7BVMQd6FY3mcw"
        print(f"  [*] Navigating to {session_url}...", flush=True)
        page.goto(session_url, wait_until="domcontentloaded", timeout=60000)
        time.sleep(7)

        # Accept cookies if present
        try:
            accept_btn = page.query_selector('button:has-text("Accept all"), button:has-text("Accept")')
            if accept_btn:
                accept_btn.click()
                time.sleep(1)
        except Exception:
            pass

        # Capture initial screenshot
        screenshot_path = os.path.join(SCREENSHOT_DIR, "anima_workspace_view.png")
        page.screenshot(path=screenshot_path)
        print(f"  [OK] Saved workspace screenshot to {screenshot_path}", flush=True)

        # Locate file tree container
        container = page.query_selector('div.text-sm.h-full.overflow-y-auto')
        if not container:
            container = page.query_selector('div[class*="overflow-y-auto"][class*="text-sm"]')

        if not container:
            print("  [ERROR] Could not find workspace file tree container.", flush=True)
            browser.close()
            return

        print("  [OK] Found file tree container!", flush=True)

        # Recursive Folder Expansion Loop
        print("  [*] Recursively expanding all collapsed folders...", flush=True)
        for pass_num in range(1, 15):
            expanded_count = page.evaluate("""() => {
                const container = document.querySelector('div.text-sm.h-full.overflow-y-auto') || 
                                  document.querySelector('div[class*="overflow-y-auto"][class*="text-sm"]');
                if (!container) return 0;
                
                // Find all buttons that contain a caret-right icon (indicating collapsed state)
                const buttons = Array.from(container.querySelectorAll('button'));
                const collapsedButtons = buttons.filter(btn => {
                    const icon = btn.querySelector('[class*="caret-right"]');
                    return !!icon;
                });

                for (const btn of collapsedButtons) {
                    btn.click();
                }
                return collapsedButtons.length;
            }""")
            print(f"      Pass {pass_num}: expanded {expanded_count} folders.", flush=True)
            time.sleep(1.0)
            if expanded_count == 0:
                print("  [OK] All folder branches fully expanded!", flush=True)
                break

        time.sleep(1.5)
        # Capture full expanded tree HTML
        tree_html = container.inner_html()
        tree_html_path = os.path.join(RESEARCH_DIR, "anima_tree_container.html")
        with open(tree_html_path, "w", encoding="utf-8") as f:
            f.write(tree_html)
        print(f"  [OK] Saved fully expanded container HTML to {tree_html_path}", flush=True)

        # Query all buttons inside container
        buttons = container.query_selector_all('button')
        print(f"  [OK] Total items in tree after expansion: {len(buttons)}", flush=True)

        extracted_files = []
        extensions = ('.tsx', '.ts', '.jsx', '.js', '.json', '.html', '.css', '.scss', '.svg', '.glsl', '.vert', '.frag', '.gitignore')

        for i, btn in enumerate(buttons):
            info = page.evaluate("""(b) => {
                const text = (b.innerText || '').trim();
                const stylePadding = b.style.paddingLeft || '';
                const isFolder = !!b.querySelector('.i-ph\\\\:caret-down, .i-ph\\\\:caret-right, [class*="caret-"]');
                return { text, stylePadding, isFolder };
            }""", btn)

            text = info['text']
            is_folder = info['isFolder']

            if is_folder:
                continue

            if not any(text.endswith(ext) for ext in extensions):
                if not text.startswith('.'):
                    continue

            # Click button via DOM .click()
            page.evaluate("(b) => b.click()", btn)
            time.sleep(0.5)

            # Extract code from CodeMirror / editor
            code_content = page.evaluate("""() => {
                const cm = document.querySelector('.cm-content');
                if (cm && cm.innerText) return cm.innerText;
                const editor = document.querySelector('.cm-editor');
                if (editor && editor.innerText) return editor.innerText;
                const code = document.querySelector('pre code');
                if (code && code.innerText) return code.innerText;
                return '';
            }""")

            tab_name = page.evaluate("""() => {
                const activeTab = document.querySelector('[role="tab"][aria-selected="true"], [data-active="true"]');
                return activeTab ? activeTab.innerText.trim() : '';
            }""")

            file_id = f"{i:02d}_{text.replace('/', '_')}"
            raw_file_path = os.path.join(RAW_OUTPUT_DIR, file_id)
            with open(raw_file_path, "w", encoding="utf-8") as f:
                f.write(code_content)

            extracted_files.append({
                "index": i,
                "text": text,
                "tab": tab_name,
                "length": len(code_content),
                "file": file_id
            })
            print(f"    [{len(extracted_files):02d}] Extracted: {text} (Tab: {tab_name}, {len(code_content)} chars)", flush=True)

        print(f"\n[OK] Scraped {len(extracted_files)} files to {RAW_OUTPUT_DIR}", flush=True)
        manifest_path = os.path.join(RESEARCH_DIR, "anima_extracted_files.json")
        with open(manifest_path, "w", encoding="utf-8") as f:
            json.dump(extracted_files, f, indent=2, ensure_ascii=False)

        # Directory tree reconstruction
        print("\n[*] Reconstructing structured directory tree...", flush=True)
        raw_buttons = re.findall(r'<button[^>]*style="padding-left:\s*(\d+)px;?"[^>]*>(.*?)</button>', tree_html)
        paths = []
        active_stack = []

        for pad_str, inner in raw_buttons:
            pad = int(pad_str)
            text_m = re.search(r'truncate[^>]*>(?:<div[^>]*>)?([^<]+)', inner)
            name = text_m.group(1).strip() if text_m else ''
            is_f = 'caret-' in inner
            level = (pad - 6) // 8
            active_stack = active_stack[:level]
            if is_f:
                active_stack.append(name)
            else:
                full_path = '/'.join(active_stack + [name])
                paths.append((name, full_path))

        print(f"    Total reconstructed file paths: {len(paths)}", flush=True)
        structured_count = 0
        for item in extracted_files:
            src_f = os.path.join(RAW_OUTPUT_DIR, item['file'])
            if not os.path.exists(src_f):
                continue
            content = open(src_f, encoding='utf-8').read()

            matched_path = None
            for p_name, p_full in list(paths):
                if p_name == item['text']:
                    matched_path = p_full
                    paths.remove((p_name, p_full))
                    break

            if matched_path:
                dest_f = os.path.join(STRUCTURED_OUTPUT_DIR, matched_path)
                os.makedirs(os.path.dirname(dest_f), exist_ok=True)
                with open(dest_f, 'w', encoding='utf-8') as f:
                    f.write(content)
                structured_count += 1
                print(f"    [OK] Structured: {matched_path} ({len(content)} bytes)", flush=True)

        print(f"\n[DONE] Successfully structured {structured_count} files in {STRUCTURED_OUTPUT_DIR}!", flush=True)
        browser.close()

if __name__ == "__main__":
    main()
