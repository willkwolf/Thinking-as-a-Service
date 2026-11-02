"""
Scrapes the Anima workspace file tree and code editor contents.
Target container hint: <div class="text-sm h-full overflow-y-auto">
"""

import os
import time
import json
from playwright.sync_api import sync_playwright

OUTPUT_DIR = os.path.abspath("references/lumena_anima")

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    print(f"[*] Starting Anima workspace scraping into: {OUTPUT_DIR}", flush=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1600, "height": 1000})
        page = context.new_page()

        print("  [*] Navigating to Anima chat session...", flush=True)
        page.goto("https://dev.animaapp.com/chat/BSItAK4mlltyJrK4iO0lVA", wait_until="domcontentloaded", timeout=60000)
        time.sleep(6)

        # Accept cookies if dialog exists
        try:
            accept_btn = page.query_selector('button:has-text("Accept all")')
            if accept_btn:
                accept_btn.click()
                time.sleep(1)
        except Exception:
            pass

        # Inspect the container mentioned by user: <div class="text-sm h-full overflow-y-auto">
        tree_container = page.query_selector('div.text-sm.h-full.overflow-y-auto')
        if not tree_container:
            # Fallback to partial matches
            tree_container = page.query_selector('div[class*="overflow-y-auto"][class*="text-sm"]')

        if tree_container:
            print("  [OK] Found file tree container!", flush=True)
            container_html = tree_container.inner_html()
            with open("docs/research/anima_tree_container.html", "w", encoding="utf-8") as f:
                f.write(container_html)
            print("  [OK] Saved container HTML to docs/research/anima_tree_container.html", flush=True)
        else:
            print("  [!] Direct container not found, checking all overflow-y-auto containers...", flush=True)
            containers = page.query_selector_all('div[class*="overflow-y-auto"]')
            print(f"  Found {len(containers)} scroll containers.", flush=True)

        # Look for all clickable file elements inside the workspace
        # Inspect all buttons or items that represent files or folders
        items = page.evaluate("""() => {
            // Find all buttons or divs representing files or folders
            const elements = Array.from(document.querySelectorAll('button, div[role="treeitem"], div[class*="item"]')).map((el, idx) => {
                const text = (el.innerText || el.textContent || '').trim();
                const cls = el.className || '';
                return {
                    idx,
                    text,
                    cls,
                    tagName: el.tagName.toLowerCase()
                };
            }).filter(item => {
                // Keep if text has file extension or folder indicators
                const t = item.text;
                return t.endsWith('.tsx') || t.endsWith('.ts') || t.endsWith('.json') || 
                       t.endsWith('.html') || t.endsWith('.css') || t.endsWith('.js') ||
                       t === 'components' || t === 'src' || t === 'public' || t === 'Keynotes' || t === 'Navbar';
            });
            return elements;
        }""")

        print(f"  Found {len(items)} file/folder elements in DOM.", flush=True)
        with open("docs/research/anima_detected_files.json", "w", encoding="utf-8") as f:
            json.dump(items, f, indent=2, ensure_ascii=False)

        # Now let's click each file and extract code
        extracted = []
        # Find all buttons that end with file extensions
        file_selectors = [
            'button:has-text(".tsx")',
            'button:has-text(".ts")',
            'button:has-text(".json")',
            'button:has-text(".html")',
            'button:has-text(".css")',
            'button:has-text(".js")'
        ]

        seen_files = set()
        for sel in file_selectors:
            btns = page.query_selector_all(sel)
            for b in btns:
                raw_text = (b.inner_text() or '').strip()
                # Clean up filename (sometimes contains newlines or icons)
                lines = [line.strip() for line in raw_text.split('\n') if line.strip()]
                file_name = None
                for line in lines:
                    if any(line.endswith(ext) for ext in ['.tsx', '.ts', '.json', '.html', '.css', '.js']):
                        file_name = line
                        break

                if not file_name or file_name in seen_files:
                    continue

                seen_files.add(file_name)
                try:
                    b.scroll_into_view_if_needed()
                    b.click()
                    time.sleep(0.8)

                    # Extract code from CodeMirror content
                    editor_el = page.query_selector('.cm-content')
                    if not editor_el:
                        editor_el = page.query_selector('.cm-editor')
                    if not editor_el:
                        editor_el = page.query_selector('pre code')

                    if editor_el:
                        code_content = editor_el.inner_text()
                        out_path = os.path.join(OUTPUT_DIR, file_name)
                        with open(out_path, "w", encoding="utf-8") as f:
                            f.write(code_content)
                        extracted.append({"file": file_name, "chars": len(code_content)})
                        print(f"    [+] Extracted {file_name} ({len(code_content)} chars)", flush=True)
                    else:
                        print(f"    [?] Clicked {file_name} but editor content was not found", flush=True)
                except Exception as e:
                    print(f"    [!] Error extracting {file_name}: {e}", flush=True)

        print(f"\n[OK] Successfully scraped {len(extracted)} files from Anima workspace!", flush=True)
        with open("docs/research/anima_extracted_manifest.json", "w", encoding="utf-8") as f:
            json.dump(extracted, f, indent=2, ensure_ascii=False)

        browser.close()

if __name__ == "__main__":
    main()
