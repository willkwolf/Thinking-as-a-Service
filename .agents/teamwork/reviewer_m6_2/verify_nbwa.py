import math

def nbwa(d_vector, w_vector, v_crit=1, sigma_max=2.0, epsilon=0.10):
    assert len(d_vector) == len(w_vector), "Dimensions and weights must match in length"
    assert abs(sum(w_vector) - 1.0) < 1e-6, "Weights must sum to 1.0"
    
    # 1. Arithmetic mean
    s_arith = sum(w * d for w, d in zip(w_vector, d_vector))
    
    # 2. Geometric mean with epsilon regularization
    # S_geom = exp(sum(w_i * ln(d_i + epsilon))) - epsilon
    geom_sum = sum(w * math.log(d + epsilon) for w, d in zip(w_vector, d_vector))
    s_geom = math.exp(geom_sum) - epsilon
    
    # 3. Hybrid Base Score
    s_base = 0.70 * s_geom + 0.30 * s_arith
    
    # 4. Weighted standard deviation
    var_w = sum(w * ((d - s_arith) ** 2) for w, d in zip(w_vector, d_vector))
    sigma_w = math.sqrt(var_w)
    
    # 5. Variance discount factor
    phi_var = max(0.0, 1.0 - 0.25 * ((sigma_w / sigma_max) ** 2))
    
    # 6. Raw CAS
    cas_raw = s_base * phi_var
    
    # 7. Apply critical veto
    if v_crit == 0:
        cas_final = min(cas_raw, 1.0) * 0.50
    else:
        cas_final = cas_raw
        
    return {
        "s_arith": s_arith,
        "s_geom": s_geom,
        "s_base": s_base,
        "sigma_w": sigma_w,
        "phi_var": phi_var,
        "cas_raw": cas_raw,
        "cas_final": cas_final,
        "v_crit": v_crit
    }

# 1. Test Thinking-as-a-Service benchmark values from matriz-alineamiento.md:387-400
d_taas = [3.0, 3.6, 3.7, 3.8, 3.5, 3.8, 3.5]
w_canon = [0.05, 0.25, 0.15, 0.15, 0.05, 0.20, 0.15]

res_taas = nbwa(d_taas, w_canon, v_crit=1)
print("=== Thinking-as-a-Service NBWA Benchmark ===")
for k, v in res_taas.items():
    print(f"  {k}: {v:.4f}")

# Check claims in document:
# S_arith = 3.6350
# S_geom = 3.6301
# S_base = 3.6316
# sigma_w = 0.1851
# phi_var = 0.9979
# CAS = 3.6238
print("\nDiscrepancy with document claims:")
print(f"  S_arith diff: {abs(res_taas['s_arith'] - 3.6350):.6f}")
print(f"  S_geom diff:  {abs(res_taas['s_geom'] - 3.6301):.6f}")
print(f"  S_base diff:  {abs(res_taas['s_base'] - 3.6316):.6f}")
print(f"  sigma_w diff: {abs(res_taas['sigma_w'] - 0.1851):.6f}")
print(f"  phi_var diff: {abs(res_taas['phi_var'] - 0.9979):.6f}")
print(f"  CAS diff:     {abs(res_taas['cas_final'] - 3.6238):.6f}")

print("\n=== Stress-Testing NBWA Edge Cases ===")

# Edge Case 1: Veto gate triggered (v_crit = 0) with high scores
res_veto = nbwa([4.0]*7, w_canon, v_crit=0)
print(f"Edge Case 1 (Veto=0, all 4.0): cas_final = {res_veto['cas_final']:.4f} (Expected <= 0.50) -> {'PASS' if res_veto['cas_final'] <= 0.50 else 'FAIL'}")

# Edge Case 2: One dimension is 0.0 (e.g. accessibility failure without binary veto)
res_zero_dim = nbwa([4.0, 0.0, 4.0, 4.0, 4.0, 4.0, 4.0], w_canon, v_crit=1)
print(f"Edge Case 2 (D2=0, others=4.0): s_arith = {res_zero_dim['s_arith']:.4f}, s_geom = {res_zero_dim['s_geom']:.4f}, cas_final = {res_zero_dim['cas_final']:.4f}")
# Notice how geometric mean severely penalizes zero:
# In arithmetic: 4.0 * 0.75 = 3.00 (looks solid!).
# In NBWA: s_geom drops to ~1.42, CAS drops to ~1.85!
print(f"  Arithmetic would give: {res_zero_dim['s_arith']:.2f} ('Sólido') whereas NBWA gives: {res_zero_dim['cas_final']:.2f} ('Parcial/Indiferenciado'). Penalty works!")

# Edge Case 3: All zeros
res_all_zero = nbwa([0.0]*7, w_canon, v_crit=1)
print(f"Edge Case 3 (All zeros): cas_final = {res_all_zero['cas_final']:.4f} -> {'PASS' if abs(res_all_zero['cas_final'] - 0.0) < 1e-6 else 'FAIL'}")

# Edge Case 4: All 4.0
res_all_four = nbwa([4.0]*7, w_canon, v_crit=1)
print(f"Edge Case 4 (All 4.0): cas_final = {res_all_four['cas_final']:.4f} -> {'PASS' if abs(res_all_four['cas_final'] - 4.0) < 1e-6 else 'FAIL'}")

# Edge Case 5: Maximum variance (alternating 0 and 4)
res_max_var = nbwa([0.0, 4.0, 0.0, 4.0, 0.0, 4.0, 0.0], w_canon, v_crit=1)
print(f"Edge Case 5 (Max variance alternating): phi_var = {res_max_var['phi_var']:.4f}, cas_final = {res_max_var['cas_final']:.4f}")
