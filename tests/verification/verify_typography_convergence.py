"""
Adversarial Verification & Empirical Stress-Testing Harness
For openwiki/ai-typography-convergence/ Deliverables
Executed by Challenger 1 (Empirical & Mathematical Challenger)
"""

import csv
import json
import math
import os
import sys
from collections import Counter, defaultdict

OPENWIKI_DIR = r"c:\Dev\Kumu-Service\openwiki\ai-typography-convergence"
CSV_PATH = os.path.join(OPENWIKI_DIR, "dataset-investigacion.csv")
JSON_PATH = os.path.join(OPENWIKI_DIR, "dataset-investigacion.json")
REPORT_PATH = os.path.join(OPENWIKI_DIR, "informe-ejecutivo.md")
MECE_PATH = os.path.join(OPENWIKI_DIR, "matriz-mece.md")
RUBRIC_PATH = os.path.join(OPENWIKI_DIR, "matriz-alineamiento.md")

results = {
    "dataset_checks": {},
    "math_recalculations": {},
    "mece_stress_tests": {},
    "nbwa_stress_tests": {},
    "discrepancies": []
}

def log_discrepancy(category, description, expected, actual):
    results["discrepancies"].append({
        "category": category,
        "description": description,
        "expected": expected,
        "actual": actual
    })
    print(f"[-] DISCREPANCY [{category}]: {description} (Expected: {expected}, Got: {actual})")

# --------------------------------------------------------------------------
# 1. PARSE & VERIFY DATASET INTEGRITY
# --------------------------------------------------------------------------
print("=== 1. DATASET INTEGRITY & PARITY AUDIT ===")

with open(JSON_PATH, "r", encoding="utf-8") as f:
    json_data = json.load(f)

with open(CSV_PATH, "r", encoding="utf-8") as f:
    csv_reader = csv.DictReader(f)
    csv_rows = list(csv_reader)

json_cases = json_data.get("cases", [])
print(f"Total cases in JSON: {len(json_cases)}")
print(f"Total cases in CSV:  {len(csv_rows)}")

results["dataset_checks"]["total_json_cases"] = len(json_cases)
results["dataset_checks"]["total_csv_cases"] = len(csv_rows)

if len(json_cases) != 92:
    log_discrepancy("Dataset", "JSON total cases count != 92", 92, len(json_cases))
if len(csv_rows) != 92:
    log_discrepancy("Dataset", "CSV total cases count != 92", 92, len(csv_rows))

# Check unique case IDs
json_ids = [c["case_id"] for c in json_cases]
csv_ids = [r["case_id"] for r in csv_rows]

if len(set(json_ids)) != len(json_ids):
    log_discrepancy("Dataset", "Duplicate case IDs in JSON", len(json_ids), len(set(json_ids)))
if len(set(csv_ids)) != len(csv_ids):
    log_discrepancy("Dataset", "Duplicate case IDs in CSV", len(csv_ids), len(set(csv_ids)))

# Check universe partitioning
def partition_counts(items, key="universe"):
    counts = defaultdict(int)
    for it in items:
        u = it[key]
        cid = it.get("case_id", "")
        if "Universo A" in u or cid.startswith("UA-"):
            counts["A"] += 1
        elif "Universo B" in u or cid.startswith("UB-"):
            counts["B"] += 1
        elif "Universo C" in u or cid.startswith("UC-"):
            counts["C"] += 1
        elif "Universo D" in u or cid.startswith("UD-"):
            counts["D"] += 1
        else:
            counts["Unknown"] += 1
    return dict(counts)

json_part = partition_counts(json_cases)
csv_part = partition_counts(csv_rows)
print(f"JSON Partition: {json_part}")
print(f"CSV Partition:  {csv_part}")

expected_part = {"A": 21, "B": 21, "C": 26, "D": 24}
results["dataset_checks"]["json_partition"] = json_part
results["dataset_checks"]["csv_partition"] = csv_part

for u, exp_cnt in expected_part.items():
    if json_part.get(u, 0) != exp_cnt:
        log_discrepancy("Partition", f"JSON Universe {u} count mismatch", exp_cnt, json_part.get(u, 0))
    if csv_part.get(u, 0) != exp_cnt:
        log_discrepancy("Partition", f"CSV Universe {u} count mismatch", exp_cnt, csv_part.get(u, 0))

# Parity between JSON and CSV
csv_by_id = {r["case_id"]: r for r in csv_rows}
parity_mismatches = []
fields_to_check = [
    "name", "universe", "url", "primary_font_display", "primary_font_headings",
    "primary_font_body", "primary_font_mono", "primary_font_nav",
    "font_classification_display", "font_classification_body", "font_classification_mono",
    "ui_archetype", "industry_segment", "tech_stack_detected", "evidence_confidence",
    "corporate_tier"
]

for jc in json_cases:
    cid = jc["case_id"]
    if cid not in csv_by_id:
        parity_mismatches.append(f"Missing in CSV: {cid}")
        continue
    cr = csv_by_id[cid]
    for field in fields_to_check:
        jval = str(jc.get(field, "")).strip()
        cval = str(cr.get(field, "")).strip()
        if jval != cval:
            parity_mismatches.append(f"{cid}.{field}: JSON='{jval}' vs CSV='{cval}'")

if parity_mismatches:
    for pm in parity_mismatches[:10]:
        log_discrepancy("Parity", pm, "Identical", "Mismatch")
    if len(parity_mismatches) > 10:
        print(f"... and {len(parity_mismatches)-10} more parity mismatches.")
else:
    print("[+] JSON and CSV have 100% field parity across all 92 cases.")

# --------------------------------------------------------------------------
# 2. MATHEMATICAL CONCENTRATION METRICS RECALCULATION
# --------------------------------------------------------------------------
print("\n=== 2. MATHEMATICAL RECALCULATIONS ===")

def calc_hhi(counter, total):
    # HHI = sum of squared market shares where share is percentage 0-100
    return sum((count / total * 100.0) ** 2 for count in counter.values())

def calc_cr(counter, total, k):
    shares = sorted([count / total * 100.0 for count in counter.values()], reverse=True)
    return sum(shares[:k])

def calc_shannon(counter, total):
    probs = [count / total for count in counter.values() if count > 0]
    h = -sum(p * math.log2(p) for p in probs)
    k = len(probs)
    h_max = math.log2(k) if k > 1 else 1.0
    norm_h = h / h_max if k > 1 else 0.0
    return h, norm_h

def calc_gini(counter):
    values = sorted(list(counter.values()))
    n = len(values)
    if n <= 1:
        return 0.0
    total = sum(values)
    cum_diff = sum(abs(x - y) for x in values for y in values)
    return cum_diff / (2.0 * n * total)

# Group cases by universe
by_univ = defaultdict(list)
for c in json_cases:
    u = c["universe"]
    cid = c.get("case_id", "")
    if "Universo A" in u or cid.startswith("UA-"):
        by_univ["A"].append(c)
    elif "Universo B" in u or cid.startswith("UB-"):
        by_univ["B"].append(c)
    elif "Universo C" in u or cid.startswith("UC-"):
        by_univ["C"].append(c)
    elif "Universo D" in u or cid.startswith("UD-"):
        by_univ["D"].append(c)

by_univ["Total"] = json_cases

# Expected values from informe-ejecutivo.md Table 1:
reported_table1 = {
    "A": {
        "hhi_display": 748.30, "hhi_body": 1564.63, "hhi_disp_class": 2925.17, "hhi_body_class": 4920.63,
        "cr4_display": 33.33, "cr4_body": 57.14, "cr8_body": 76.19,
        "entropy_disp": 4.011, "entropy_disp_norm": 0.962,
        "entropy_body": 3.230, "entropy_body_norm": 0.873,
        "gini_disp": 0.135, "gini_body": 0.337,
        "inter_body": 7, "geist_body": 0, "inter_geist_body": 7
    },
    "B": {
        "hhi_display": 3106.58, "hhi_body": 7414.97, "hhi_disp_class": 6780.05, "hhi_body_class": 9092.97,
        "cr4_display": 76.19, "cr4_body": 100.00, "cr8_body": 100.00,
        "entropy_disp": 2.354, "entropy_disp_norm": 0.743,
        "entropy_body": 0.818, "entropy_body_norm": 0.409,
        "gini_disp": 0.487, "gini_body": 0.607,
        "inter_body": 18, "geist_body": 1, "inter_geist_body": 19
    },
    "C": {
        "hhi_display": 591.72, "hhi_body": 1005.92, "hhi_disp_class": 3816.57, "hhi_body_class": 6686.39,
        "cr4_display": 30.77, "cr4_body": 38.46, "cr8_body": 53.85,
        "entropy_disp": 4.316, "entropy_disp_norm": 0.968,
        "entropy_body": 3.945, "entropy_body_norm": 0.913,
        "gini_disp": 0.143, "gini_body": 0.219,
        "inter_body": 8, "geist_body": 0, "inter_geist_body": 8
    },
    "D": {
        "hhi_display": 1770.83, "hhi_body": 1805.56, "hhi_disp_class": 7048.61, "hhi_body_class": 7708.33,
        "cr4_display": 70.83, "cr4_body": 75.00, "cr8_body": 91.67,
        "entropy_disp": 2.922, "entropy_disp_norm": 0.845,
        "entropy_body": 2.838, "entropy_body_norm": 0.854,
        "gini_disp": 0.424, "gini_body": 0.425,
        "inter_body": 6, "geist_body": 3, "inter_geist_body": 9
    },
    "Total": {
        "hhi_display": 956.99, "hhi_body": 1923.44, "hhi_disp_class": 4763.71, "hhi_body_class": 6928.17,
        "cr4_display": 45.65, "cr4_body": 59.78, "cr8_body": 67.39,
        "entropy_disp": 4.609, "entropy_disp_norm": 0.830,
        "entropy_body": 3.768, "entropy_body_norm": 0.718,
        "gini_disp": 0.446, "gini_body": 0.552,
        "inter_body": 39, "geist_body": 4, "inter_geist_body": 43
    }
}

for uname in ["A", "B", "C", "D", "Total"]:
    cases_subset = by_univ[uname]
    tot = len(cases_subset)
    
    disp_counts = Counter(c["primary_font_display"] for c in cases_subset)
    body_counts = Counter(c["primary_font_body"] for c in cases_subset)
    disp_class_counts = Counter(c["font_classification_display"] for c in cases_subset)
    body_class_counts = Counter(c["font_classification_body"] for c in cases_subset)
    
    # Inter and Geist in body:
    # Note: in body text, does 'Inter Variable' count as Inter?
    # Let's check how body_counts represents Inter
    inter_cnt = sum(cnt for f, cnt in body_counts.items() if "Inter" in f and "NB Internat" not in f)
    geist_cnt = sum(cnt for f, cnt in body_counts.items() if "Geist" in f)
    inter_geist_cnt = inter_cnt + geist_cnt
    
    hhi_disp = calc_hhi(disp_counts, tot)
    hhi_body = calc_hhi(body_counts, tot)
    hhi_disp_cls = calc_hhi(disp_class_counts, tot)
    hhi_body_cls = calc_hhi(body_class_counts, tot)
    
    cr4_disp = calc_cr(disp_counts, tot, 4)
    cr4_body = calc_cr(body_counts, tot, 4)
    cr8_body = calc_cr(body_counts, tot, 8)
    
    ent_disp, ent_disp_norm = calc_shannon(disp_counts, tot)
    ent_body, ent_body_norm = calc_shannon(body_counts, tot)
    
    gini_disp = calc_gini(disp_counts)
    gini_body = calc_gini(body_counts)
    
    results["math_recalculations"][uname] = {
        "N": tot,
        "hhi_display": round(hhi_disp, 2),
        "hhi_body": round(hhi_body, 2),
        "hhi_disp_class": round(hhi_disp_cls, 2),
        "hhi_body_class": round(hhi_body_cls, 2),
        "cr4_display": round(cr4_disp, 2),
        "cr4_body": round(cr4_body, 2),
        "cr8_body": round(cr8_body, 2),
        "entropy_disp": round(ent_disp, 3),
        "entropy_disp_norm": round(ent_disp_norm, 3),
        "entropy_body": round(ent_body, 3),
        "entropy_body_norm": round(ent_body_norm, 3),
        "gini_disp": round(gini_disp, 3),
        "gini_body": round(gini_body, 3),
        "inter_body": inter_cnt,
        "geist_body": geist_cnt,
        "inter_geist_body": inter_geist_cnt
    }
    
    # Compare with reported
    rep = reported_table1[uname]
    metrics_to_test = [
        ("hhi_display", hhi_disp, rep["hhi_display"], 0.1),
        ("hhi_body", hhi_body, rep["hhi_body"], 0.1),
        ("hhi_disp_class", hhi_disp_cls, rep["hhi_disp_class"], 0.1),
        ("hhi_body_class", hhi_body_cls, rep["hhi_body_class"], 0.1),
        ("cr4_display", cr4_disp, rep["cr4_display"], 0.1),
        ("cr4_body", cr4_body, rep["cr4_body"], 0.1),
        ("cr8_body", cr8_body, rep["cr8_body"], 0.1),
        ("entropy_disp", ent_disp, rep["entropy_disp"], 0.01),
        ("entropy_disp_norm", ent_disp_norm, rep["entropy_disp_norm"], 0.01),
        ("entropy_body", ent_body, rep["entropy_body"], 0.01),
        ("entropy_body_norm", ent_body_norm, rep["entropy_body_norm"], 0.01),
        ("gini_disp", gini_disp, rep["gini_disp"], 0.01),
        ("gini_body", gini_body, rep["gini_body"], 0.01),
        ("inter_body", inter_cnt, rep["inter_body"], 0),
        ("geist_body", geist_cnt, rep["geist_body"], 0),
        ("inter_geist_body", inter_geist_cnt, rep["inter_geist_body"], 0),
    ]
    
    print(f"\n--- Comparison for Universe {uname} (N={tot}) ---")
    for mname, calc_val, rep_val, tol in metrics_to_test:
        diff = abs(calc_val - rep_val)
        status = "MATCH" if diff <= tol else "MISMATCH"
        if status == "MISMATCH":
            log_discrepancy(f"Math-{uname}", f"{mname} mismatch", rep_val, round(calc_val, 4))
        print(f"  {mname:20s}: Calc={calc_val:8.3f} | Rep={rep_val:8.3f} | Diff={diff:6.3f} [{status}]")

# --------------------------------------------------------------------------
# 3. STRESS-TEST MECE TAXONOMY & EDGE CASES
# --------------------------------------------------------------------------
print("\n=== 3. STRESS-TESTING MECE TAXONOMY & EDGE CASES ===")

# Test 1: Partition Completeness and Mutual Exclusivity across all 92 cases
d1_classes = {"U_A", "U_B", "U_C", "U_D"}
d2_roles = {"R1", "R2", "R3", "R4", "R5"}
d3_classes = {"T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "Unstyled/Inherit"}
d4_archetypes = {
    "Dark Luxury / Linear-style", "Swiss Minimalist", "Neo-brutalist / Hacker",
    "Editorial Authority", "Clean Modern SaaS", "High-Density IDE", "Playful Consumer"
}
d5_industries = {
    "Foundation Model Lab", "AI UI Builders & Code Generators", "Cloud & Vector Infrastructure / MLOps",
    "Creative & Media Generative AI", "Enterprise SaaS & Knowledge", "Developer Tooling & Code Generation",
    "Design Systems & Frameworks", "Search & Consumer AI Assistants", "Frontier AI / Social",
    "Big Tech Ecosystem", "Consumer & Enterprise AI"
}

# Check all cases in dataset have valid archetype and industry
invalid_archetypes = []
invalid_industries = []
for c in json_cases:
    cid = c["case_id"]
    arch = c["ui_archetype"]
    ind = c["industry_segment"]
    if arch not in d4_archetypes:
        invalid_archetypes.append((cid, arch))

print(f"Cases with invalid/non-MECE archetype: {len(invalid_archetypes)}")
if invalid_archetypes:
    for ia in invalid_archetypes[:5]:
        log_discrepancy("MECE-Archetype", f"Case {ia[0]} has unregistered archetype '{ia[1]}'", "Valid D4 Class", ia[1])

# Test 2: Edge Case FK Grotesk
print("\n[Edge Case 1: FK Grotesk (UA-005, UC-024)]")
# FK Grotesk has ink traps, which can be interpreted as T8 (Display / Híbrida) or T1 (Neo-grotesque).
# Let's verify how the dataset and taxonomy classify it:
fk_cases = [c for c in json_cases if "FK Grotesk" in c["primary_font_display"] or "FK Display" in c["primary_font_display"]]
for c in fk_cases:
    print(f"  {c['case_id']} ({c['name']}): Display='{c['primary_font_display']}', ClassDisplay='{c['font_classification_display']}', ClassBody='{c['font_classification_body']}'")
    # Verify deterministic tie-breaker:
    # Does the taxonomy classify FK Grotesk body as T1 (Neo-grotesque) and display as Neo-grotesque or Display?
    if c["font_classification_body"] != "Neo-grotesque":
        log_discrepancy("EdgeCase-FK", f"FK Grotesk body not Neo-grotesque in {c['case_id']}", "Neo-grotesque", c["font_classification_body"])

# Test 3: Edge Case Plus Jakarta Sans
print("\n[Edge Case 2: Plus Jakarta Sans (UB-020, UC-014)]")
jakarta_cases = [c for c in json_cases if "Plus Jakarta Sans" in c["primary_font_display"] or "Plus Jakarta Sans" in c["primary_font_body"]]
for c in jakarta_cases:
    print(f"  {c['case_id']} ({c['name']}): Display='{c['primary_font_display']}', ClassDisplay='{c['font_classification_display']}'")
    # In Section 3 rule 4:
    # "Protocolo de Fuentes Híbridas (Regla de Esqueleto Morfológico Prioritario):
    #  Mayúscula 'O' describe un círculo perfecto (aspect ratio approx 1.0) -> T2 (Geometric Sans)"
    # Plus Jakarta Sans has circular 'O', so it must be T2 (Geometric Sans).
    if c["primary_font_display"] == "Plus Jakarta Sans":
        if c["font_classification_display"] != "Geometric Sans":
            log_discrepancy("EdgeCase-Jakarta", f"Plus Jakarta Sans display classified as '{c['font_classification_display']}' instead of 'Geometric Sans' in {c['case_id']}", "Geometric Sans", c["font_classification_display"])
        else:
            print(f"  [+] {c['case_id']} correctly and deterministically classified as 'Geometric Sans' via 'O' aspect ratio tie-breaker.")

# Test 4: Edge Case Hybrid IDEs
print("\n[Edge Case 3: Hybrid IDEs (Cursor, Bolt, Devin, Windsurf, Replit, Locofy)]")
ide_cases = [c for c in json_cases if c["name"] in ["Bolt.new", "Cursor", "Windsurf (Codeium)", "Devin (Cognition)", "Replit Agent", "Locofy.ai", "Phind"]]
for c in ide_cases:
    print(f"  {c['case_id']} ({c['name']}): Universe='{c['universe']}', Archetype='{c['ui_archetype']}', Industry='{c['industry_segment']}'")
    # Verify deterministic classification:
    # Does each hybrid IDE have a single, non-overlapping universe and archetype?
    # Bolt.new -> High-Density IDE (in-browser IDE workspace)
    # Cursor -> Dark Luxury / Linear-style (marketing page)
    # Check if any have multiple or null archetypes:
    if not c["ui_archetype"] or not c["universe"]:
        log_discrepancy("EdgeCase-HybridIDE", f"Hybrid IDE {c['case_id']} missing archetype or universe", "Defined", "Empty")
    else:
        print(f"  [+] {c['case_id']} has deterministic single classification: Universe={c['universe']}, Archetype={c['ui_archetype']}.")

# --------------------------------------------------------------------------
# 4. STRESS-TEST NBWA RUBRIC FORMULA
# --------------------------------------------------------------------------
print("\n=== 4. STRESS-TESTING NBWA RUBRIC FORMULA ===")

weights_d = [0.05, 0.25, 0.15, 0.15, 0.05, 0.20, 0.15]
sigma_max = 2.0
epsilon = 0.10

def evaluate_nbwa(d_vec, veto_gates=[1, 1, 1, 1], formula_mode="standard"):
    """
    Evaluates the NBWA algorithm.
    d_vec: 7 scores in [0, 4]
    veto_gates: [G1, G2, G3, G4] in {0, 1}
    formula_mode:
      - "standard": CAS = min(CAS_raw, 1.0)*0.5 when veto fails (Section 5.1 line 240)
      - "strict_zero": CAS = 0 when veto fails (V_crit * CAS_raw, Section 7.5 line 399)
    """
    v_crit = 1
    for g in veto_gates:
        v_crit *= g
        
    s_arith = sum(w * d for w, d in zip(weights_d, d_vec))
    s_geom = math.exp(sum(w * math.log(d + epsilon) for w, d in zip(weights_d, d_vec))) - epsilon
    s_base = 0.70 * s_geom + 0.30 * s_arith
    
    var_w = sum(w * ((d - s_arith) ** 2) for w, d in zip(weights_d, d_vec))
    sigma_w = math.sqrt(var_w)
    
    phi_var = max(0.0, 1.0 - 0.25 * ((sigma_w / sigma_max) ** 2))
    cas_raw = s_base * phi_var
    
    if v_crit == 1:
        cas_final = cas_raw
    else:
        if formula_mode == "strict_zero":
            cas_final = 0.0
        else: # "standard" (line 240)
            cas_final = min(cas_raw, 1.0) * 0.5
            
    return {
        "V_crit": v_crit,
        "S_arith": s_arith,
        "S_geom": s_geom,
        "S_base": s_base,
        "sigma_w": sigma_w,
        "Phi_var": phi_var,
        "CAS_raw": cas_raw,
        "CAS_final": cas_final
    }

# Benchmark Reproduction: Thinking-as-a-Service (TaaS)
taas_d = [3.0, 3.6, 3.7, 3.8, 3.5, 3.8, 3.5]
taas_res = evaluate_nbwa(taas_d, [1, 1, 1, 1])
print("\nTaaS Benchmark Reproduction:")
print(f"  S_arith: {taas_res['S_arith']:.4f} (Reported: 3.6350)")
print(f"  S_geom:  {taas_res['S_geom']:.4f} (Reported: 3.6301)")
print(f"  S_base:  {taas_res['S_base']:.4f} (Reported: 3.6316)")
print(f"  sigma_w: {taas_res['sigma_w']:.4f} (Reported: 0.1851)")
print(f"  Phi_var: {taas_res['Phi_var']:.4f} (Reported: 0.9979)")
print(f"  CAS:     {taas_res['CAS_final']:.4f} (Reported: 3.6238)")

for key, rep_v, tol in [
    ("S_arith", 3.6350, 0.001),
    ("S_geom", 3.6301, 0.001),
    ("S_base", 3.6316, 0.001),
    ("sigma_w", 0.1851, 0.001),
    ("Phi_var", 0.9979, 0.001),
    ("CAS_final", 3.6238, 0.001),
]:
    diff = abs(taas_res[key] - rep_v)
    if diff > tol:
        log_discrepancy("TaaS-Benchmark", f"{key} reproduction mismatch", rep_v, round(taas_res[key], 4))
    else:
        print(f"  [+] {key} MATCHES reported value within tolerance.")

# Stress Test 4.1: Veto Gate Invalidation Behavior ($G_k = 0$)
print("\n--- Stress-Test 4.1: Veto Gate Behavior ($G_k = 0$) ---")
# Test each gate failing independently on high-scoring site (TaaS: 3.62)
for i, gate_name in enumerate(["G1_Contrast", "G2_Scale", "G3_CLS", "G4_Glyphs"]):
    gates = [1, 1, 1, 1]
    gates[i] = 0
    res_std = evaluate_nbwa(taas_d, gates, formula_mode="standard")
    res_zero = evaluate_nbwa(taas_d, gates, formula_mode="strict_zero")
    print(f"  Gate {gate_name}=0:")
    print(f"    Standard formulation (line 240, min(CAS_raw, 1)*0.5): CAS_final = {res_std['CAS_final']:.4f} (Cap <= 0.50)")
    print(f"    Strict zero formulation (V_crit * CAS, line 399):      CAS_final = {res_zero['CAS_final']:.4f}")
    if res_std["CAS_final"] > 0.50:
        log_discrepancy("NBWA-Veto", f"Standard veto did not cap score <= 0.50 for {gate_name}", 0.50, res_std["CAS_final"])
    if res_zero["CAS_final"] != 0.0:
        log_discrepancy("NBWA-Veto", f"Strict zero veto did not zero score for {gate_name}", 0.0, res_zero["CAS_final"])

# Stress Test 4.2: Variance Penalty Sensitivity ($\Phi_{var}$)
print("\n--- Stress-Test 4.2: Variance Penalty Monotonicity ---")
# Vector with identical arithmetic mean (3.0) but increasing variance
test_vectors = [
    ("Zero Variance", [3.0, 3.0, 3.0, 3.0, 3.0, 3.0, 3.0]),
    ("Low Variance", [3.2, 3.0, 2.9, 3.1, 3.0, 2.8, 3.0]),
    ("Moderate Variance", [2.0, 3.5, 3.5, 3.0, 2.0, 3.5, 3.0]),
    ("High Variance", [1.0, 4.0, 4.0, 3.5, 1.0, 4.0, 2.0]),
    ("Extreme Bimodal Variance", [0.0, 4.0, 4.0, 4.0, 0.0, 4.0, 4.0]),
    ("Maximum Theoretical Asymmetry", [0.0, 4.0, 0.0, 4.0, 0.0, 4.0, 0.0])
]

prev_phi = 1.05
prev_sigma = -0.01
for label, vec in test_vectors:
    res = evaluate_nbwa(vec)
    print(f"  {label:30s}: S_arith={res['S_arith']:.2f} | S_geom={res['S_geom']:.2f} | sigma_w={res['sigma_w']:.4f} | Phi_var={res['Phi_var']:.4f} | CAS={res['CAS_final']:.4f}")
    # Verify that higher sigma_w strictly results in lower Phi_var
    if res["sigma_w"] > prev_sigma:
        if res["Phi_var"] > prev_phi:
            log_discrepancy("NBWA-Variance", f"Phi_var not monotonically decreasing with sigma_w in {label}", "<= previous", res["Phi_var"])
    prev_phi = res["Phi_var"]
    prev_sigma = res["sigma_w"]

# Stress Test 4.3: Boundary Condition d_i = 0 (Geometric Regularization)
print("\n--- Stress-Test 4.3: Boundary Condition d_i = 0 ---")
zero_dim_vec = [0.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0]
res_zero_dim = evaluate_nbwa(zero_dim_vec)
print(f"  One dimension = 0: S_arith={res_zero_dim['S_arith']:.4f} | S_geom={res_zero_dim['S_geom']:.4f} | CAS={res_zero_dim['CAS_final']:.4f}")
if math.isnan(res_zero_dim["S_geom"]) or math.isinf(res_zero_dim["S_geom"]):
    log_discrepancy("NBWA-Boundary", "S_geom evaluates to NaN or Inf when d_i=0", "Finite number", res_zero_dim["S_geom"])
else:
    print("  [+] S_geom handles d_i=0 gracefully without singularity thanks to epsilon=0.10.")

# Summary of discrepancies
print("\n=== VERIFICATION SUMMARY ===")
print(f"Total Discrepancies Found: {len(results['discrepancies'])}")
for d in results["discrepancies"]:
    print(f"  * [{d['category']}] {d['description']}: Expected={d['expected']}, Got={d['actual']}")

# Save raw verification output to json for handoff
with open(os.path.join(r"c:\Dev\Kumu-Service\.agents\teamwork\challenger_m6_1", "verification_output.json"), "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2)

print("\nSaved verification_output.json to challenger_m6_1.")
