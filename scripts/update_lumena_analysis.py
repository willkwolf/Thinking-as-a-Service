import os

path = 'docs/research/lumena/ANALYSIS.md'
with open(path, 'rb') as f:
    content = f.read().decode('utf-8')

target = '- **Mobile Screenshot:** `..\\..\\design-references\\lumena\\lumena_mobile_full.png`'
addition = '\r\n- **Anima Playground Scraped Source:** `references/lumena_anima_structured/` (44 files React/TypeScript scraped from session `BSItAK4mlltyJrK4iO0lVA`)'

if target in content:
    content = content.replace(target, target + addition)
    with open(path, 'wb') as f:
        f.write(content.encode('utf-8'))
    print("Updated ANALYSIS.md")
else:
    print("Target not found")
