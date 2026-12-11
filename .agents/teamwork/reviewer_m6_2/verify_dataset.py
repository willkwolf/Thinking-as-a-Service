import json
import csv
import math
import sys
from collections import Counter

csv_path = 'openwiki/ai-typography-convergence/dataset-investigacion.csv'
json_path = 'openwiki/ai-typography-convergence/dataset-investigacion.json'

with open(json_path, 'r', encoding='utf-8') as f:
    jdata = json.load(f)

cases_j = jdata.get('cases', [])
print(f"JSON total cases: {len(cases_j)}")

with open(csv_path, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    cases_c = list(reader)
print(f"CSV total cases: {len(cases_c)}")

# Check parity
assert len(cases_j) == len(cases_c), f"Length mismatch: {len(cases_j)} vs {len(cases_c)}"

mismatches = 0
for cj, cc in zip(cases_j, cases_c):
    for k in cc.keys():
        val_c = cc[k].strip()
        val_j = str(cj.get(k, '')).strip()
        if val_c != val_j:
            print(f"Mismatch in {cj.get('case_id')} field {k}: CSV='{val_c}' vs JSON='{val_j}'")
            mismatches += 1

print(f"Total field mismatches between CSV and JSON: {mismatches}")

# Check Universes breakdown
univ_counts = Counter(c['universe'] for c in cases_c)
print("Universe counts in CSV:")
for u, count in sorted(univ_counts.items()):
    print(f"  {u}: {count}")

# Check case_id sequence
ids = [c['case_id'] for c in cases_c]
expected_counts = {
    'UA': (21, 'Universo A (LLM Oficial)'),
    'UB': (21, 'Universo B (AI Builder)'),
    'UC': (26, 'Universo C (Empresas IA Producción)'),
    'UD': (24, 'Universo D (Design Systems & Frameworks)')
}

for prefix, (cnt, uname) in expected_counts.items():
    prefix_ids = [cid for cid in ids if cid.startswith(prefix)]
    print(f"Prefix {prefix}: count={len(prefix_ids)}, expected={cnt}")
    assert len(prefix_ids) == cnt, f"Count mismatch for {prefix}: got {len(prefix_ids)}, expected {cnt}"

print("All Case ID counts match expected!")
