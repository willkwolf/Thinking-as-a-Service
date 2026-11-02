"""
Script to inspect Anima playground workspace and attempt code extraction
"""

import json
import time
from playwright.sync_api import sync_playwright

def main():
    print("[*] Connecting to Anima Playground...")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1600, "height": 1000})
        page = context.new_page()

        page.goto("https://dev.animaapp.com/chat/BSItAK4mlltyJrK4iO0lVA", wait_until="networkidle", timeout=45000)
        time.sleep(5)

        # Accept cookies if dialog is present
        try:
            accept_btn = page.query_selector('button:has-text("Accept all")')
            if accept_btn:
                accept_btn.click()
                time.sleep(1)
        except Exception:
            pass

        # Take full screenshot
        page.screenshot(path="docs/design-references/anima_workspace_view.png", full_page=True)
        print("  [OK] Saved screenshot: docs/design-references/anima_workspace_view.png")

        # Inspect elements
        data = page.evaluate("""() => {
            const buttons = Array.from(document.querySelectorAll('button, a')).map(el => ({
                tag: el.tagName.toLowerCase(),
                text: (el.innerText || el.textContent || '').trim(),
                href: el.href || '',
                className: el.className
            })).filter(b => b.text.length > 0);

            const iframes = Array.from(document.querySelectorAll('iframe')).map(f => ({
                src: f.src,
                id: f.id,
                className: f.className
            }));

            // Check for code editor, monaco, or file viewers
            const codeBlocks = Array.from(document.querySelectorAll('pre, code, [class*="monaco"], [class*="code"], [class*="editor"]')).map(c => ({
                className: c.className,
                textSnippet: (c.innerText || '').slice(0, 300)
            }));

            return {
                buttons,
                iframes,
                codeBlocks
            };
        }""")

        with open("docs/research/anima_workspace_inspection.json", "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        print("  [OK] Saved inspection json: docs/research/anima_workspace_inspection.json")

        # Try clicking Export Code
        export_btn = page.query_selector('button:has-text("Export Code")')
        if export_btn:
            print("  [*] Clicking 'Export Code' button...")
            export_btn.click()
            time.sleep(3)
            page.screenshot(path="docs/design-references/anima_after_export_click.png", full_page=True)
            login_modal = page.query_selector('div:has-text("Sign in"), div:has-text("Log in"), [role="dialog"]')
            if login_modal:
                print("  [!] Login modal/dialog detected upon clicking Export Code:")
                text = login_modal.inner_text()[:300]
                with open("docs/research/anima_modal.txt", "w", encoding="utf-8") as mf:
                    mf.write(text)
            else:
                print("  [OK] No login modal, checking for download or zip link...")

        browser.close()

if __name__ == "__main__":
    main()
