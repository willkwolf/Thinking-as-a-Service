import os
import json
import re

def organize():
    tree_html = open('docs/research/anima_tree_container.html', encoding='utf-8').read()
    extracted_manifest = json.load(open('docs/research/anima_extracted_files.json', encoding='utf-8'))

    # Parse buttons from tree_html
    # Each button has style="padding-left: Xpx;"
    buttons = re.findall(r'<button[^>]*style="padding-left:\s*(\d+)px;?"[^>]*>(.*?)</button>', tree_html)

    paths = []
    active_stack = []

    for pad_str, inner in buttons:
        pad = int(pad_str)
        text_m = re.search(r'truncate[^>]*>(?:<div[^>]*>)?([^<]+)', inner)
        name = text_m.group(1).strip() if text_m else ''
        is_folder = 'caret-down' in inner or 'caret-right' in inner
        
        level = (pad - 6) // 8
        active_stack = active_stack[:level]
        if is_folder:
            active_stack.append(name)
        else:
            full_path = '/'.join(active_stack + [name])
            paths.append((name, full_path))

    print(f"Total reconstructed file paths: {len(paths)}")
    out_dir = "references/lumena_anima_structured"
    os.makedirs(out_dir, exist_ok=True)

    matched_count = 0
    for item in extracted_manifest:
        src_file = os.path.join('references/lumena_anima', item['file'])
        if not os.path.exists(src_file):
            continue
        content = open(src_file, encoding='utf-8').read()

        matched_path = None
        for p_name, p_full in list(paths):
            if p_name == item['text']:
                matched_path = p_full
                paths.remove((p_name, p_full))
                break

        if matched_path:
            dest_path = os.path.join(out_dir, matched_path)
            os.makedirs(os.path.dirname(dest_path), exist_ok=True)
            with open(dest_path, 'w', encoding='utf-8') as f:
                f.write(content)
            matched_count += 1
            print(f"[OK] {matched_path} ({len(content)} bytes)")

    print(f"\n[DONE] Successfully structured {matched_count} files into {out_dir}")

if __name__ == "__main__":
    organize()
