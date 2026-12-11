import csv
from collections import defaultdict

csv_path = 'openwiki/ai-typography-convergence/dataset-investigacion.csv'
with open(csv_path, 'r', encoding='utf-8') as f:
    cases = list(csv.DictReader(f))

pairs = defaultdict(set)
for c in cases:
    pairs[c['primary_font_display']].add(c['font_classification_display'])
    pairs[c['primary_font_body']].add(c['font_classification_body'])
    pairs[c['primary_font_mono']].add(c['font_classification_mono'])

print(f"Total unique families analyzed across all roles: {len(pairs)}")
print("\nSample family -> classification mappings:")
for fam in sorted(pairs.keys()):
    print(f"  {fam:<28} -> {', '.join(pairs[fam])}")
