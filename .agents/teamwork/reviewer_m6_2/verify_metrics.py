import json
import csv
import math
from collections import Counter

csv_path = 'openwiki/ai-typography-convergence/dataset-investigacion.csv'
with open(csv_path, 'r', encoding='utf-8') as f:
    cases = list(csv.DictReader(f))

def calc_hhi(items):
    n = len(items)
    if n == 0:
        return 0.0
    counts = Counter(items)
    shares = [count / n * 100.0 for count in counts.values()]
    return sum(s**2 for s in shares)

def calc_cr(items, k=4):
    n = len(items)
    if n == 0:
        return 0.0
    counts = Counter(items).most_common(k)
    return sum(c[1] for c in counts) / n * 100.0

def calc_entropy(items):
    n = len(items)
    if n == 0:
        return 0.0, 0.0
    counts = Counter(items)
    k = len(counts)
    if k <= 1:
        return 0.0, 0.0
    h = -sum((cnt / n) * math.log2(cnt / n) for cnt in counts.values())
    h_norm = h / math.log2(k)
    return h, h_norm

def calc_gini(items):
    n = len(items)
    if n == 0:
        return 0.0
    counts = sorted(Counter(items).values())
    k = len(counts)
    if k <= 1:
        return 0.0
    # Gini of the frequency distribution across categories
    # standard formula: G = sum_i sum_j |x_i - x_j| / (2 * k * sum x_i)
    total = sum(counts)
    diff_sum = sum(abs(xi - xj) for xi in counts for xj in counts)
    return diff_sum / (2.0 * k * total)

universes = {
    'Univ A': [c for c in cases if c['universe'].startswith('Universo A')],
    'Univ B': [c for c in cases if c['universe'].startswith('Universo B')],
    'Univ C': [c for c in cases if c['universe'].startswith('Universo C')],
    'Univ D': [c for c in cases if c['universe'].startswith('Universo D')],
    'Total': cases
}

print(f"{'Metric':<35} | {'Univ A':<10} | {'Univ B':<10} | {'Univ C':<10} | {'Univ D':<10} | {'Total':<10}")
print("-" * 95)

# 1. HHI Display Font
vals = [f"{calc_hhi([c['primary_font_display'] for c in ulist]):.2f}" for ulist in universes.values()]
print(f"{'HHI Display Font':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 2. HHI Body Font
vals = [f"{calc_hhi([c['primary_font_body'] for c in ulist]):.2f}" for ulist in universes.values()]
print(f"{'HHI Body Font':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 3. HHI Display Classification
vals = [f"{calc_hhi([c['font_classification_display'] for c in ulist]):.2f}" for ulist in universes.values()]
print(f"{'HHI Display Classification':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 4. HHI Body Classification
vals = [f"{calc_hhi([c['font_classification_body'] for c in ulist]):.2f}" for ulist in universes.values()]
print(f"{'HHI Body Classification':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 5. CR4 Display
vals = [f"{calc_cr([c['primary_font_display'] for c in ulist], 4):.2f}%" for ulist in universes.values()]
print(f"{'CR4 Display':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 6. CR4 Body
vals = [f"{calc_cr([c['primary_font_body'] for c in ulist], 4):.2f}%" for ulist in universes.values()]
print(f"{'CR4 Body':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 7. CR8 Body
vals = [f"{calc_cr([c['primary_font_body'] for c in ulist], 8):.2f}%" for ulist in universes.values()]
print(f"{'CR8 Body':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 8. Shannon Entropy Display
vals = [f"{calc_entropy([c['primary_font_display'] for c in ulist])[0]:.3f}" for ulist in universes.values()]
print(f"{'Entropy Display (bits)':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 9. Normalized Entropy Display
vals = [f"{calc_entropy([c['primary_font_display'] for c in ulist])[1]:.3f}" for ulist in universes.values()]
print(f"{'Norm Entropy Display':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 10. Shannon Entropy Body
vals = [f"{calc_entropy([c['primary_font_body'] for c in ulist])[0]:.3f}" for ulist in universes.values()]
print(f"{'Entropy Body (bits)':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 11. Normalized Entropy Body
vals = [f"{calc_entropy([c['primary_font_body'] for c in ulist])[1]:.3f}" for ulist in universes.values()]
print(f"{'Norm Entropy Body':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 12. Gini Display
vals = [f"{calc_gini([c['primary_font_display'] for c in ulist]):.3f}" for ulist in universes.values()]
print(f"{'Gini Display':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# 13. Gini Body
vals = [f"{calc_gini([c['primary_font_body'] for c in ulist]):.3f}" for ulist in universes.values()]
print(f"{'Gini Body':<35} | {' | '.join(f'{v:<10}' for v in vals)}")

# Penetrations
for uname, ulist in universes.items():
    n = len(ulist)
    inter_b = sum(1 for c in ulist if 'Inter' in c['primary_font_body'])
    geist_b = sum(1 for c in ulist if 'Geist Sans' in c['primary_font_body'])
    both = sum(1 for c in ulist if ('Inter' in c['primary_font_body'] or 'Geist Sans' in c['primary_font_body']))
    print(f"{uname}: Inter in body = {inter_b}/{n} ({inter_b/n*100:.2f}%), Geist in body = {geist_b}/{n} ({geist_b/n*100:.2f}%), Both = {both}/{n} ({both/n*100:.2f}%)")
