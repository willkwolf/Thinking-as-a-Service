"""
Adversarial Verification Suite for OpenWiki Spike Etapa 0
Executed by challenger_1 (critic, specialist)
Authoritative Request: ORIGINAL_REQUEST.md (## 2026-11-02T17:42:05Z)
"""

import os
import re
import ssl
import subprocess
import urllib.request
from pathlib import Path
import pytest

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

def test_markdown_hyperlinks_resolve():
    """Verify all relative links between openwiki/index.md, START-HERE.md and spike-etapa-0 resolve."""
    link_regex = re.compile(r'\[([^\]]+)\]\(([^)]+)\)')
    broken_links = []
    total_links = 0
    
    for doc in SPIKE_DOCS:
        assert doc.exists(), f"Spike document {doc.name} must exist"
        text = doc.read_text(encoding="utf-8", errors="ignore")
        links = link_regex.findall(text)
        doc_dir = doc.parent
        
        for label, target in links:
            target = target.strip()
            if target.startswith("http://") or target.startswith("https://") or target.startswith("mailto:") or target.startswith("#"):
                continue
            
            total_links += 1
            target_file_str = target.split("#", 1)[0] if "#" in target else target
            target_path = (doc_dir / target_file_str).resolve()
            
            if not target_path.exists():
                broken_links.append(f"{doc.name} -> {target} (resolved: {target_path})")
                
    assert not broken_links, f"Broken relative links detected: {broken_links}"
    assert total_links >= 15, f"Expected at least 15 relative links, got {total_links}"

def test_findings_strict_taxonomy():
    """Verify that all findings across spike docs conform to 6-field taxonomy and count exactly 54 unique findings."""
    table_row_regex = re.compile(
        r'\|\s*\*\*(FIND-[A-Z]+-\d+)\*\*\s*\|\s*\*\*?([A-ZÁÉÍÓÚÑ]+)\*\*?\s*\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|'
    )
    
    findings_by_id = {}
    total_parsed = 0
    
    for doc in SPIKE_DOCS:
        lines = doc.read_text(encoding="utf-8", errors="ignore").splitlines()
        for idx, line in enumerate(lines, 1):
            m = table_row_regex.search(line)
            if m:
                total_parsed += 1
                fid, ftype, floc, fdesc, fconf = (
                    m.group(1).strip(),
                    m.group(2).strip(),
                    m.group(3).strip(),
                    m.group(4).strip(),
                    m.group(5).strip()
                )
                
                assert ftype in TAXONOMY_TYPES, f"Invalid taxonomy type '{ftype}' for {fid} at {doc.name}:{idx}"
                assert len(floc) >= 3, f"Evidence location too short for {fid} at {doc.name}:{idx}"
                assert len(fdesc) >= 10, f"Description too short for {fid} at {doc.name}:{idx}"
                assert len(fconf) >= 3, f"Confidence level missing for {fid} at {doc.name}:{idx}"
                
                if fid not in findings_by_id:
                    findings_by_id[fid] = []
                findings_by_id[fid].append((doc.name, ftype))
                
    # Verify exactly 54 unique findings
    unique_ids = sorted(list(findings_by_id.keys()))
    assert len(unique_ids) == 54, f"Expected exactly 54 unique findings, found {len(unique_ids)}: {unique_ids}"
    
    # Verify taxonomy type consistency across multiple appearances
    for fid, entries in findings_by_id.items():
        types = set(e[1] for e in entries)
        assert len(types) == 1, f"Finding {fid} has inconsistent taxonomy types: {types}"

def test_grounding_lumena_partners():
    """Verify that claims regarding Lumena Partners are corroborated by live fetch.
    Lumena's server dynamically serves a random rotation of insight cards per request.
    We pool successive requests until all primary citations (Hackman, McKinsey, Bain) are observed.
    """
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    
    observed = set()
    pooled_html = ""
    for _ in range(8):
        req = urllib.request.Request("https://lumena-partners.com/", headers={"User-Agent": "Mozilla/5.0"})
        try:
            with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
                h = resp.read().decode("utf-8", errors="ignore")
                pooled_html += h + "\n"
                for target in ["Hackman", "McKinsey", "Bain"]:
                    if target in h:
                        observed.add(target)
                if {"Hackman", "McKinsey", "Bain"}.issubset(observed):
                    break
        except Exception:
            pass
            
    assert "Hackman" in observed, "Lumena must cite Hackman in server rotation pool"
    assert "McKinsey" in observed, "Lumena must cite McKinsey in server rotation pool"
    assert "Bain" in observed, "Lumena must cite Bain in server rotation pool"
    assert "Florian Pollner" in pooled_html or "Pollner" in pooled_html, "Lumena must mention Dr. Florian Pollner"
    assert "Zurich" in pooled_html or "Herrliberg" in pooled_html, "Lumena must locate in Zurich/Herrliberg"

def test_grounding_option_peppermint_axiom():
    """Verify that claims regarding Option Peppermint / Axiom Research are corroborated by live fetch."""
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    
    req = urllib.request.Request("https://axiom.peppermint.id/", headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, context=ctx, timeout=12) as resp:
        html = resp.read().decode("utf-8", errors="ignore")
        
    assert "218, 132, 10" in html, "Axiom must contain amber cursor particle rgb(218, 132, 10)"
    assert "0c0c0d" in html.lower(), "Axiom must use obsidian palette #0c0c0d"
    assert "coherence" in html.lower(), "Axiom must model Coherence"
    assert "attractor" in html.lower(), "Axiom must model Attractor Formation"
    assert "bifurcation" in html.lower(), "Axiom must model Bifurcation Points"
    assert "AX-FIELD" in html or "SYSTEM DRIFT" in html or "STATE:" in html, "Axiom must contain real-time telemetry markers"

def test_grounding_morluto_rea_clone():
    """Verify local clone of morluto/rea and its documented assets."""
    rea_dir = BASE_DIR / "references" / "rea"
    assert rea_dir.exists(), "references/rea clone directory must exist"
    assert (rea_dir / "package.json").exists(), "rea package.json must exist"
    assert (rea_dir / "website" / "README.md").exists(), "rea website/README.md must exist"
    assert (rea_dir / "website" / "style-guide.md").exists(), "rea style-guide.md must exist"
    assert (rea_dir / "website" / "public" / "assets" / "styles.css").exists(), "rea styles.css must exist"
    assert (rea_dir / "website" / "public" / "assets" / "figures").exists(), "rea figures directory must exist"
    
    styles_text = (rea_dir / "website" / "public" / "assets" / "styles.css").read_text(encoding="utf-8", errors="ignore")
    assert "1e1e2e" in styles_text, "rea styles.css must contain Catppuccin Mocha Base #1e1e2e"
    assert "cdd6f4" in styles_text, "rea styles.css must contain Catppuccin Mocha Text #cdd6f4"

def test_grounding_action_papermind_literature():
    """Verify Action PaperMind literature citations and methodology terms."""
    doc = SPIKE_DIR / "distinciones-peppermint-papermind.md"
    text = doc.read_text(encoding="utf-8")
    
    assert "Scott Belsky" in text, "Must cite Scott Belsky"
    assert "Making Ideas Happen" in text, "Must cite Making Ideas Happen"
    assert "Action Steps" in text, "Must define Action Steps"
    assert "References" in text, "Must define References"
    assert "Backburners" in text, "Must define Backburners"
    assert "ISO 30401" in text, "Must align with ISO 30401"

def test_production_safeguards_zero_touch():
    """Verify zero touch on src/ and core configuration files."""
    status_src = subprocess.run(["git", "status", "--porcelain", "src"], cwd=str(BASE_DIR), capture_output=True, text=True)
    assert not status_src.stdout.strip(), f"src/ was modified: {status_src.stdout.strip()}"
    
    status_cfg = subprocess.run(["git", "status", "--porcelain", "package.json", "tsconfig.json", "vite.config.ts"], cwd=str(BASE_DIR), capture_output=True, text=True)
    assert not status_cfg.stdout.strip(), f"Production config was modified: {status_cfg.stdout.strip()}"
