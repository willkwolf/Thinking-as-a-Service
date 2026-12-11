import json

with open(r"c:\Dev\Kumu-Service\.agents\teamwork\worker_m2_1\analysis_results.json", "r", encoding="utf-8") as f:
    data = json.load(f)

lines = []

def p(text=""):
    lines.append(text)

p("# COMPENDIO TABULAR ESTADÍSTICO - MILÍMETRO A MILÍMETRO")
p("Dataset: 92 casos verificados empíricamente (Universos A, B, C, D)")
p()

# 1. Universe Concentration Summary Table
p("### TABLA 1: Resumen de Concentración Matemática por Universo")
p("| Métrica / Indicador | Univ A (LLM Oficial, N=21) | Univ B (AI Builders, N=21) | Univ C (Empresas IA, N=26) | Univ D (Design Systems, N=24) | Consolidado Total (N=92) |")
p("|---|---|---|---|---|---|")

u_map = {u["name"]: u for u in data["universes"]}
ua = u_map["Universe A (LLM Oficiales)"]
ub = u_map["Universe B (AI UI Builders)"]
uc = u_map["Universe C (Empresas IA Producción)"]
ud = u_map["Universe D (Design Systems & Frameworks)"]
ut = u_map["Consolidado Total (N=92)"]

p(f"| **HHI Display Font** | {ua['hhi_display_font']:.2f} | {ub['hhi_display_font']:.2f} | {uc['hhi_display_font']:.2f} | {ud['hhi_display_font']:.2f} | {ut['hhi_display_font']:.2f} |")
p(f"| **HHI Body Font** | {ua['hhi_body_font']:.2f} | {ub['hhi_body_font']:.2f} | {uc['hhi_body_font']:.2f} | {ud['hhi_body_font']:.2f} | {ut['hhi_body_font']:.2f} |")
p(f"| **HHI Display Class** | {ua['hhi_display_class']:.2f} | {ub['hhi_display_class']:.2f} | {uc['hhi_display_class']:.2f} | {ud['hhi_display_class']:.2f} | {ut['hhi_display_class']:.2f} |")
p(f"| **HHI Body Class** | {ua['hhi_body_class']:.2f} | {ub['hhi_body_class']:.2f} | {uc['hhi_body_class']:.2f} | {ud['hhi_body_class']:.2f} | {ut['hhi_body_class']:.2f} |")
p(f"| **CR4 Display Font** | {ua['cr4_display']:.2f}% | {ub['cr4_display']:.2f}% | {uc['cr4_display']:.2f}% | {ud['cr4_display']:.2f}% | {ut['cr4_display']:.2f}% |")
p(f"| **CR4 Body Font** | {ua['cr4_body']:.2f}% | {ub['cr4_body']:.2f}% | {uc['cr4_body']:.2f}% | {ud['cr4_body']:.2f}% | {ut['cr4_body']:.2f}% |")
p(f"| **CR8 Body Font** | {ua['cr8_body']:.2f}% | {ub['cr8_body']:.2f}% | {uc['cr8_body']:.2f}% | {ud['cr8_body']:.2f}% | {ut['cr8_body']:.2f}% |")
p(f"| **Entropía Shannon Display (bits)** | {ua['entropy_display_bits']:.3f} | {ub['entropy_display_bits']:.3f} | {uc['entropy_display_bits']:.3f} | {ud['entropy_display_bits']:.3f} | {ut['entropy_display_bits']:.3f} |")
p(f"| **Entropía Normalizada Display** | {ua['entropy_display_norm']:.3f} | {ub['entropy_display_norm']:.3f} | {uc['entropy_display_norm']:.3f} | {ud['entropy_display_norm']:.3f} | {ut['entropy_display_norm']:.3f} |")
p(f"| **Entropía Shannon Body (bits)** | {ua['entropy_body_bits']:.3f} | {ub['entropy_body_bits']:.3f} | {uc['entropy_body_bits']:.3f} | {ud['entropy_body_bits']:.3f} | {ut['entropy_body_bits']:.3f} |")
p(f"| **Entropía Normalizada Body** | {ua['entropy_body_norm']:.3f} | {ub['entropy_body_norm']:.3f} | {uc['entropy_body_norm']:.3f} | {ud['entropy_body_norm']:.3f} | {ut['entropy_body_norm']:.3f} |")
p(f"| **Coeficiente Gini Display** | {ua['gini_display']:.3f} | {ub['gini_display']:.3f} | {uc['gini_display']:.3f} | {ud['gini_display']:.3f} | {ut['gini_display']:.3f} |")
p(f"| **Coeficiente Gini Body** | {ua['gini_body']:.3f} | {ub['gini_body']:.3f} | {uc['gini_body']:.3f} | {ud['gini_body']:.3f} | {ut['gini_body']:.3f} |")
p(f"| **Penetración Inter (Body)** | {ua['inter_body'][1]} | {ub['inter_body'][1]} | {uc['inter_body'][1]} | {ud['inter_body'][1]} | {ut['inter_body'][1]} |")
p(f"| **Penetración Geist Sans (Body)** | {ua['geist_body'][1]} | {ub['geist_body'][1]} | {uc['geist_body'][1]} | {ud['geist_body'][1]} | {ut['geist_body'][1]} |")
p(f"| **Monocultivo Inter + Geist (Body)** | {ua['inter_geist_body'][1]} | {ub['inter_geist_body'][1]} | {uc['inter_geist_body'][1]} | {ud['inter_geist_body'][1]} | {ut['inter_geist_body'][1]} |")
p()

# 2. Roles Breakdown Table
p("### TABLA 2: Métricas de Concentración y Diversidad por Rol de Interfaz (Consolidado N=92)")
p("| Rol de Interfaz | Familias Distintas | HHI | CR4 (%) | CR8 (%) | Entropía (bits) | Entropía Norm. | Gini | Familia Dominante (Top 1) | Cuota Top 1 |")
p("|---|---|---|---|---|---|---|---|---|---|")

roles_map = {
    "display_font": "Display / Hero (H1)",
    "headings_font": "Headings (H2-H3)",
    "body_font": "Body / Contenido / Tablas",
    "mono_font": "Monospace / Código / Telemetría",
    "nav_font": "Navegación / Botones / Microcopy"
}

for r_key, r_name in roles_map.items():
    r = data["roles"][r_key]
    top1_name, top1_cnt = r["top_5"][0]
    top1_share = f"{top1_name} ({top1_cnt}/92 = {top1_cnt/92*100:.2f}%)"
    p(f"| **{r_name}** | {r['distinct_count']} | {r['HHI']:.2f} | {r['CR4']:.2f}% | {r['CR8']:.2f}% | {r['entropy_bits']:.3f} | {r['entropy_norm']:.3f} | {r['gini']:.3f} | {top1_name} | {top1_cnt}/92 ({top1_cnt/92*100:.2f}%) |")
p()

# 3. Typographic Classification Cross-tab
p("### TABLA 3: Distribución por Clasificación Tipográfica Estándar en Display vs. Body")
p("| Clasificación Tipográfica | Display Univ A (n/21) | Display Univ B (n/21) | Display Univ C (n/26) | Display Univ D (n/24) | Display Total (n/92) | Body Total (n/92) |")
p("|---|---|---|---|---|---|---|")

classes = ["Neo-grotesque", "Geometric Sans", "Humanist Sans", "Transitional Serif", "Didone", "Slab Serif", "Monospace", "Display", "Unstyled/Inherit"]

for c in classes:
    c_disp_a = ua["display_classes"].get(c, 0)
    c_disp_b = ub["display_classes"].get(c, 0)
    c_disp_c = uc["display_classes"].get(c, 0)
    c_disp_d = ud["display_classes"].get(c, 0)
    c_disp_tot = ut["display_classes"].get(c, 0)
    c_body_tot = ut["body_classes"].get(c, 0)
    p(f"| **{c}** | {c_disp_a}/21 ({c_disp_a/21*100:.1f}%) | {c_disp_b}/21 ({c_disp_b/21*100:.1f}%) | {c_disp_c}/26 ({c_disp_c/26*100:.1f}%) | {c_disp_d}/24 ({c_disp_d/24*100:.1f}%) | {c_disp_tot}/92 ({c_disp_tot/92*100:.2f}%) | {c_body_tot}/92 ({c_body_tot/92*100:.2f}%) |")
p()

# 4. Industry Segment Summary Table
p("### TABLA 4: Métricas por Estrato de Industria")
p("| Segmento de Industria | N | Display HHI | Body HHI | Inter (Body) | Geist (Body) | Inter + Geist (Body) | Familia Display Más Común |")
p("|---|---|---|---|---|---|---|---|")

for ind_name, ind in data["industries"].items():
    top_disp = ind["top_display_fonts"][0][0] if ind["top_display_fonts"] else "None"
    top_disp_n = ind["top_display_fonts"][0][1] if ind["top_display_fonts"] else 0
    p(f"| **{ind_name}** | {ind['N']} | {ind['hhi_display_font']:.2f} | {ind['hhi_body_font']:.2f} | {ind['inter_body'][1]} | {ind['geist_body'][1]} | {ind['inter_geist_body'][1]} | {top_disp} ({top_disp_n}/{ind['N']}) |")
p()

# 5. Capitalization Tier Summary Table
p("### TABLA 5: Métricas por Nivel de Capitalización y Madurez Corporativa")
p("| Estrato de Madurez / Capital | N | Display HHI | Body HHI | Inter (Body) | Geist (Body) | Monocultivo Inter+Geist | Display Dominante |")
p("|---|---|---|---|---|---|---|---|")

for tier_name, tier in data["tiers"].items():
    top_disp = tier["top_display_fonts"][0][0] if tier["top_display_fonts"] else "None"
    top_disp_n = tier["top_display_fonts"][0][1] if tier["top_display_fonts"] else 0
    p(f"| **{tier_name}** | {tier['N']} | {tier['hhi_display_font']:.2f} | {tier['hhi_body_font']:.2f} | {tier['inter_body'][1]} | {tier['geist_body'][1]} | {tier['inter_geist_body'][1]} | {top_disp} ({top_disp_n}/{tier['N']}) |")
p()

with open(r"c:\Dev\Kumu-Service\.agents\teamwork\worker_m2_1\tables_output.md", "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print("Tables successfully written to tables_output.md")


