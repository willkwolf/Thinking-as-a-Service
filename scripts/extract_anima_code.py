"""
Automated extraction of Lumena project files directly from Anima Playground
"""

import os
import time
from playwright.sync_api import sync_playwright

OUTPUT_DIR = os.path.abspath("references/anima_lumena")

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    print(f"[*] Extracting Anima project files to {OUTPUT_DIR}...")

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1600, "height": 1000})
        page = context.new_page()

        page.goto("https://dev.animaapp.com/chat/BSItAK4mlltyJrK4iO0lVA", wait_until="networkidle", timeout=45000)
        time.sleep(5)

        # Accept cookies
        try:
            accept_btn = page.query_selector('button:has-text("Accept all")')
            if accept_btn:
                accept_btn.click()
                time.sleep(1)
        except Exception:
            pass

        # Find all file buttons in the file tree
        file_buttons = page.query_selector_all('button[class*="bolt-elements-item"]')
        print(f"  Found {len(file_buttons)} potential file tree buttons.")

        extracted_count = 0
        for btn in file_buttons:
            name = (btn.inner_text() or '').strip()
            # If it looks like a file with extension (.tsx, .ts, .json, .html, .css, .js)
            if any(name.endswith(ext) for ext in ['.tsx', '.ts', '.json', '.html', '.css', '.js']):
                try:
                    btn.click()
                    time.sleep(0.5)

                    # Get editor text
                    editor = page.query_selector('.cm-content, .cm-editor')
                    if editor:
                        code = editor.inner_text()
                        file_path = os.path.join(OUTPUT_DIR, name)
                        with open(file_path, "w", encoding="utf-8") as f:
                            f.write(code)
                        extracted_count += 1
                        print(f"    [+] Saved {name} ({len(code)} chars)")
                except Exception as e:
                    print(f"    [!] Error clicking {name}: {e}")

        print(f"\n[OK] Extracted {extracted_count} files from Anima workspace!")
        browser.close()

if __name__ == "__main__":
    main()
