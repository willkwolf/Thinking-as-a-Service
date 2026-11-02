"""
Fast, robust scraper for Anima Bolt-elements workspace.
Uses DOM .click() directly via page.evaluate to bypass Playwright visibility checks.
"""

import os
import time
import json
from playwright.sync_api import sync_playwright

BASE_OUTPUT_DIR = os.path.abspath("references/lumena_anima")

def main():
    os.makedirs(BASE_OUTPUT_DIR, exist_ok=True)
    print(f"[*] Starting fast Anima scraper into {BASE_OUTPUT_DIR}...", flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1600, "height": 1000})
        page = context.new_page()

        print("  [*] Opening Anima session...", flush=True)
        page.goto("https://dev.animaapp.com/chat/BSItAK4mlltyJrK4iO0lVA", wait_until="domcontentloaded", timeout=60000)
        time.sleep(6)

        # Accept cookies if any
        try:
            accept_btn = page.query_selector('button:has-text("Accept all")')
            if accept_btn:
                accept_btn.click()
                time.sleep(1)
        except Exception:
            pass

        # Identify all file buttons inside div.text-sm.h-full.overflow-y-auto
        container = page.query_selector('div.text-sm.h-full.overflow-y-auto')
        if not container:
            container = page.query_selector('div[class*="overflow-y-auto"][class*="text-sm"]')

        if not container:
            print("[!] Could not locate file tree container.", flush=True)
            browser.close()
            return

        # Query all buttons inside container
        buttons = container.query_selector_all('button')
        print(f"  [OK] Found {len(buttons)} total items in tree.", flush=True)

        extracted_files = []
        
        # Track active path hierarchy based on indentation or names
        # Let's inspect each button's text and icon
        for i, btn in enumerate(buttons):
            info = page.evaluate("""(b) => {
                const text = (b.innerText || '').trim();
                const stylePadding = b.style.paddingLeft || '';
                const isFolder = !!b.querySelector('.i-ph\\\\:caret-down, .i-ph\\\\:caret-right');
                return { text, stylePadding, isFolder };
            }""", btn)

            text = info['text']
            is_folder = info['isFolder']
            
            # If it's a folder, ensure it's expanded by checking data-state on parent span
            if is_folder:
                # We can click folders if they are closed to expand them
                continue

            # Check if this button is a file
            extensions = ('.tsx', '.ts', '.json', '.html', '.css', '.js', '.gitignore')
            if not any(text.endswith(ext) for ext in extensions):
                continue

            # Click the button via DOM evaluate to avoid Playwright scroll/visibility hang
            page.evaluate("(b) => b.click()", btn)
            time.sleep(0.5)

            # Extract code from CodeMirror
            code_data = page.evaluate("""() => {
                // Try .cm-content
                const cm = document.querySelector('.cm-content');
                if (cm && cm.innerText) {
                    return cm.innerText;
                }
                const editor = document.querySelector('.cm-editor');
                if (editor && editor.innerText) {
                    return editor.innerText;
                }
                const code = document.querySelector('pre code');
                if (code && code.innerText) {
                    return code.innerText;
                }
                return '';
            }""")

            # Try to get active file tab name if available
            tab_name = page.evaluate("""() => {
                const activeTab = document.querySelector('[role="tab"][aria-selected="true"], [data-active="true"]');
                return activeTab ? activeTab.innerText.trim() : '';
            }""")

            file_id = f"{i:02d}_{text.replace('/', '_')}"
            out_file = os.path.join(BASE_OUTPUT_DIR, f"{file_id}")
            with open(out_file, "w", encoding="utf-8") as f:
                f.write(code_data)

            extracted_files.append({
                "index": i,
                "text": text,
                "tab": tab_name,
                "length": len(code_data),
                "file": file_id
            })
            print(f"    [{len(extracted_files):02d}] Extracted: {text} (Tab: {tab_name}, {len(code_data)} chars)", flush=True)

        print(f"\n[OK] Extracted {len(extracted_files)} files to {BASE_OUTPUT_DIR}", flush=True)
        with open("docs/research/anima_extracted_files.json", "w", encoding="utf-8") as f:
            json.dump(extracted_files, f, indent=2, ensure_ascii=False)

        browser.close()

if __name__ == "__main__":
    main()
