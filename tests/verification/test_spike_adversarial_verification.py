"""
Spike Etapa 0 Adversarial Verification Suite
Executed by challenger_1 (critic, specialist)
Repository: Thinking-as-a-Service (c:\Dev\Kumu-Service)
Authoritative Request: ORIGINAL_REQUEST.md (## 2026-11-02T17:42:05Z)
"""

import os
import re
import sys
import urllib.request
import urllib.parse
import ssl
from pathlib import Path

BASE_DIR = Path(r"c:\Dev\Kumu-Service")
OPENWIKI_DIR = BASE_DIR / "openwiki"
SPIKE_DIR = OPENWIKI_DIR / "spike-etapa-0"

SPIKE_DOCS = [
    OPENWIKI_DIR / "index.md",
    OPENWIKI_DIR / "START-HERE.md",
    SPIKE_DIR / "mapa-repositorio.md",
    SPIKE_DIR / "inventario-capacidades.md",
    SPIKE_DIR / "inventario-referencias-activos.md",
    SPIKE_DIR / "distinciones-peppermint-papermind.md"
]

TAXONOMY_TYPES = {
    "HECHO",
    "OBSERVACIÓN",
    "INFERENCIA",
    "HIPÓTESIS",
    "RECOMENDACIÓN",
    "DECISIÓN"
}

results = {
    "test_1_hyperlinks": {"status": "PENDING", "errors": [], "details": []},
    "test_2_taxonomy": {"status": "PENDING", "errors": [], "findings": []},
    "test_3_grounding": {"status": "PENDING", "errors": [], "details": []},
    "test_4_safeguards": {"status": "PENDING", "errors": [], "details": []}
}

print("=" * 70)
print("=== ADVERSARIAL VERIFICATION SUITE: SPIKE ETAPA 0 ===")
print("=" * 70)

# ============================================================================
# 1. HYPERLINK INTEGRITY & RESOLUTION
# ============================================================================
print("\n--- 1. HYPERLINK INTEGRITY & RESOLUTION ---")

link_regex = re.compile(r'\[([^\]]+)\]\(([^)]+)\)')

for doc_path in SPIKE_DOCS:
    if not doc_path.exists():
        results["test_1_hyperlinks"]["errors"].append(f"Missing file: {doc_path}")
        continue
    
    text = doc_path.read_text(encoding="utf-8", errors="ignore")
    links = link_regex.findall(text)
    doc_dir = doc_path.parent
    
    for label, target in links:
        target = target.strip()
        # Skip pure external web links for local resolution, but validate URL syntax
        if target.startswith("http://") or target.startswith("https://"):
            results["test_1_hyperlinks"]["details"].append(f"[EXTERNAL] {doc_path.name} -> {target}")
            continue
        
        # Skip mailto or anchors in same file
        if target.startswith("mailto:") or target.startswith("#"):
            results["test_1_hyperlinks"]["details"].append(f"[ANCHOR/MAILTO] {doc_path.name} -> {target}")
            continue
        
        # Separate file and anchor if present
        if "#" in target:
            target_file_str, anchor = target.split("#", 1)
        else:
            target_file_str, anchor = target, None
            
        target_path = (doc_dir / target_file_str).resolve()
        
        if not target_path.exists():
            err = f"BROKEN LINK in {doc_path.name}: target '{target}' resolves to non-existent '{target_path}'"
            print(f"[-] {err}")
            results["test_1_hyperlinks"]["errors"].append(err)
        else:
            results["test_1_hyperlinks"]["details"].append(f"[RESOLVED] {doc_path.name} -> {target_path.relative_to(BASE_DIR)}")

if not results["test_1_hyperlinks"]["errors"]:
    results["test_1_hyperlinks"]["status"] = "PASS"
    print(f"[+] PASS: All relative links in Spike documents resolve properly (Total checked: {len(results['test_1_hyperlinks']['details'])})")
else:
    results["test_1_hyperlinks"]["status"] = "FAIL"
    print(f"[-] FAIL: {len(results['test_1_hyperlinks']['errors'])} broken links found.")

# ============================================================================
# 2. TAXONOMY RIGOR ACROSS FINDINGS
# ============================================================================
print("\n--- 2. TAXONOMY RIGOR ACROSS FINDINGS ---")

table_row_regex = re.compile(
    r'\|\s*\*\*(FIND-[A-Z]+-\d+)\*\*\s*\|\s*\*\*?([A-ZÁÉÍÓÚÑ]+)\*\*?\s*\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|'
)

all_findings = []
finding_ids = set()

for doc_path in SPIKE_DOCS:
    if not doc_path.exists():
        continue
    text = doc_path.read_text(encoding="utf-8", errors="ignore")
    lines = text.splitlines()
    for idx, line in enumerate(lines, 1):
        m = table_row_regex.search(line)
        if m:
            fid = m.group(1).strip()
            ftype = m.group(2).strip()
            floc = m.group(3).strip()
            fdesc = m.group(4).strip()
            fconf = m.group(5).strip()
            
            finding_data = {
                "id": fid,
                "type": ftype,
                "location": floc,
                "description": fdesc,
                "confidence": fconf,
                "doc": doc_path.name,
                "line": idx
            }
            all_findings.append(finding_data)
            finding_ids.add(fid)
            
            # Check taxonomy type validity
            if ftype not in TAXONOMY_TYPES:
                err = f"Invalid taxonomy type '{ftype}' for {fid} in {doc_path.name}:{idx}. Allowed: {TAXONOMY_TYPES}"
                print(f"[-] {err}")
                results["test_2_taxonomy"]["errors"].append(err)
            
            # Check non-empty fields
            if not fdesc or len(fdesc) < 5:
                err = f"Empty or truncated description for {fid} in {doc_path.name}:{idx}"
                print(f"[-] {err}")
                results["test_2_taxonomy"]["errors"].append(err)
            if not floc or len(floc) < 3:
                err = f"Empty or truncated evidence location for {fid} in {doc_path.name}:{idx}"
                print(f"[-] {err}")
                results["test_2_taxonomy"]["errors"].append(err)
            if not fconf:
                err = f"Empty confidence level for {fid} in {doc_path.name}:{idx}"
                print(f"[-] {err}")
                results["test_2_taxonomy"]["errors"].append(err)

print(f"Total findings parsed in tables: {len(all_findings)}")
print(f"Total unique finding IDs: {len(finding_ids)}")
print(f"Unique IDs list: {sorted(list(finding_ids))}")

# Check finding count and taxonomy consistency
if len(results["test_2_taxonomy"]["errors"]) == 0:
    results["test_2_taxonomy"]["status"] = "PASS"
    print(f"[+] PASS: All {len(all_findings)} finding entries strictly conform to the 6-field taxonomy.")
else:
    results["test_2_taxonomy"]["status"] = "FAIL"

# ============================================================================
# 3. EMPIRICAL VERIFICATION OF CLAIMS & CITATIONS
# ============================================================================
print("\n--- 3. EMPIRICAL VERIFICATION OF CLAIMS & CITATIONS ---")

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

# 3.1 Lumena Partners
print("Testing Lumena Partners claims...")
try:
    req = urllib.request.Request("https://lumena-partners.com/", headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
        lumena_html = resp.read().decode("utf-8", errors="ignore")
        for claim in ["Hackman", "McKinsey", "Bain", "MIT Sloan", "Florian Pollner", "Zurich"]:
            found = claim in lumena_html
            print(f"  - Lumena claim '{claim}': {'FOUND' if found else 'MISSING'}")
            if not found:
                results["test_3_grounding"]["errors"].append(f"Lumena Partners missing claim: {claim}")
            else:
                results["test_3_grounding"]["details"].append(f"Lumena verified: {claim}")
except Exception as e:
    results["test_3_grounding"]["errors"].append(f"Lumena fetch error: {e}")

# 3.2 Option Peppermint / Axiom Research
print("Testing Option Peppermint / Axiom Research claims...")
try:
    req = urllib.request.Request("https://axiom.peppermint.id/", headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
        axiom_html = resp.read().decode("utf-8", errors="ignore")
        for claim, substr in [
            ("amber particle rgb(218, 132, 10)", "218, 132, 10"),
            ("obsidian palette #0c0c0d", "0c0c0d"),
            ("Coherence", "coherence"),
            ("Attractors", "attractor"),
            ("Bifurcation", "bifurcation"),
            ("Statement on observing", "interfaces that explain")
        ]:
            found = substr.lower() in axiom_html.lower()
            print(f"  - Axiom claim '{claim}': {'FOUND' if found else 'MISSING'}")
            if not found:
                results["test_3_grounding"]["errors"].append(f"Axiom missing claim: {claim}")
            else:
                results["test_3_grounding"]["details"].append(f"Axiom verified: {claim}")
except Exception as e:
    results["test_3_grounding"]["errors"].append(f"Axiom fetch error: {e}")

# 3.3 morluto/rea local clone inspection
print("Testing morluto/rea local reference repository...")
rea_dir = BASE_DIR / "references" / "rea"
if rea_dir.exists():
    rea_pkg = (rea_dir / "package.json").exists()
    rea_website = (rea_dir / "website" / "README.md").exists()
    rea_style = (rea_dir / "website" / "style-guide.md").exists()
    rea_styles_css = (rea_dir / "website" / "public" / "assets" / "styles.css").exists()
    rea_figures = (rea_dir / "website" / "public" / "assets" / "figures").exists()
    
    print(f"  - rea package.json: {rea_pkg}")
    print(f"  - rea website/README.md: {rea_website}")
    print(f"  - rea website/style-guide.md: {rea_style}")
    print(f"  - rea website/public/assets/styles.css: {rea_styles_css}")
    print(f"  - rea figures: {rea_figures}")
    
    if not (rea_pkg and rea_website and rea_style and rea_styles_css and rea_figures):
        results["test_3_grounding"]["errors"].append("rea repository assets missing")
    else:
        results["test_3_grounding"]["details"].append("rea repository structure fully verified")
else:
    results["test_3_grounding"]["errors"].append("references/rea does not exist")

# 3.4 Action PaperMind literature grounding
print("Testing Action PaperMind literature citations...")
# Check Scott Belsky, Making Ideas Happen, Action Method citations in distinciones
distinciones_text = (SPIKE_DIR / "distinciones-peppermint-papermind.md").read_text(encoding="utf-8")
for term in ["Scott Belsky", "Making Ideas Happen", "Action Steps", "References", "Backburners", "ISO 30401"]:
    found = term in distinciones_text
    print(f"  - PaperMind literature term '{term}': {'FOUND' if found else 'MISSING'}")
    if not found:
        results["test_3_grounding"]["errors"].append(f"PaperMind missing term: {term}")
    else:
        results["test_3_grounding"]["details"].append(f"PaperMind verified: {term}")

if not results["test_3_grounding"]["errors"]:
    results["test_3_grounding"]["status"] = "PASS"
    print("[+] PASS: All citations and reference claims factually grounded.")
else:
    results["test_3_grounding"]["status"] = "FAIL"

# ============================================================================
# 4. PRODUCTION SAFEGUARDS & DEVIATION AUDIT
# ============================================================================
print("\n--- 4. PRODUCTION SAFEGUARDS & ZERO TOUCH ON SRC/ ---")

import subprocess

git_status = subprocess.run(["git", "status", "--porcelain", "src"], cwd=str(BASE_DIR), capture_output=True, text=True)
if git_status.stdout.strip():
    err = f"VIOLATION: src/ has modified files: {git_status.stdout.strip()}"
    print(f"[-] {err}")
    results["test_4_safeguards"]["errors"].append(err)
else:
    print("[+] PASS: src/ is 100% clean (zero modifications).")
    results["test_4_safeguards"]["details"].append("src/ unmodified")

config_status = subprocess.run(["git", "status", "--porcelain", "package.json", "tsconfig.json", "vite.config.ts"], cwd=str(BASE_DIR), capture_output=True, text=True)
if config_status.stdout.strip():
    err = f"VIOLATION: config files modified: {config_status.stdout.strip()}"
    print(f"[-] {err}")
    results["test_4_safeguards"]["errors"].append(err)
else:
    print("[+] PASS: Production configuration files are unmodified.")
    results["test_4_safeguards"]["details"].append("config unmodified")

if not results["test_4_safeguards"]["errors"]:
    results["test_4_safeguards"]["status"] = "PASS"
else:
    results["test_4_safeguards"]["status"] = "FAIL"

print("\n" + "=" * 70)
print(f"FINAL AUDIT SUMMARY:")
print(f"  - Hyperlinks: {results['test_1_hyperlinks']['status']}")
print(f"  - Taxonomy:   {results['test_2_taxonomy']['status']}")
print(f"  - Grounding:  {results['test_3_grounding']['status']}")
print(f"  - Safeguards: {results['test_4_safeguards']['status']}")
print("=" * 70)

if all(r["status"] == "PASS" for r in results.values()):
    print("\nOVERALL VERDICT: APPROVE")
    sys.exit(0)
else:
    print("\nOVERALL VERDICT: REQUEST_CHANGES")
    sys.exit(1)
