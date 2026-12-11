---
type: design-policy
title: "Política de Paletas de Color, Superficies y Contraste WCAG AAA (Rework v2)"
description: "Definición canónica de tokens de color, superficies estratificadas y reglas de contraste Lumena C-Suite para todo el sitio."
tags: [rework-v2, design-tokens, color-policy, wcag-aaa, contrast, lumena, ssot]
last_updated: 2026-11-03
status: "Vigente y Aplicada"
---

# Política de Paletas de Color, Superficies y Contraste (SSOT)

Esta política establece la arquitectura cromática y las reglas de contraste obligatorias para la rama `feature/rework-hybrid-v2`. Todos los componentes atómicos (Átomos, Moléculas, Organismos y Plantillas) deben consumir exclusivamente las variables semánticas aquí definidas.

---

## 1. Principio de Bipolaridad Estricta (Cero Zonas Grises)

Para erradicar contrastes defectuosos o textos ilegibles sobre fondos intermedios, la interfaz se divide en dos regímenes cromáticos delimitados sin solapamiento:

1. **Régimen A: Lumena Editorial C-Suite (Capítulos 2 a 8):**
   - **Propósito:** Entrega de información directiva densa, rigurosa y legible bajo la estética editorial de Lumena Partners.
   - **Lienzo Base (`--csuite-bg-canvas`):** Crema / Ecru Cálido (`#f7f6f2`).
   - **Superficie de Tarjetas (`--csuite-bg-surface`):** Blanco Arquitectónico Puro (`#ffffff`).
   - **Superficies Secundarias (`--csuite-bg-subtle`):** Zinc Claro Inset (`#eeece4`).
   - **Tinta Primaria (`--csuite-ink-primary`):** Carbón Profundo (`#121614`) — **Ratio 15.8:1 contra el canvas (Supera WCAG AAA)**.
   - **Tinta Secundaria (`--csuite-ink-secondary`):** Grafito Medio (`#3c4640`) — **Ratio 7.8:1 contra el canvas**.
   - **Tinta Muted / Telemetría (`--csuite-ink-muted`):** Gris Pizarra Directivo (`#616d66`) — **Ratio 4.8:1**.
   - **Acento Editorial (`--csuite-accent-amber`):** Ámbar Tierra de Contraste (`#b86400`).
   - **Bordes (`--csuite-border-subtle` / `--csuite-border-strong`):** `rgba(18, 22, 20, 0.08)` / `rgba(18, 22, 20, 0.20)`.

2. **Régimen B: Cámara de Atractores Intro (Capítulo 1 Únicamente):**
   - **Propósito:** Portada monumental e introducción experiencial con dinámica de partículas y paralaje interactivo de redes.
   - **Lienzo Base (`--obsidian-bg-canvas`):** Obsidiana Profunda (`#0c0c0d`).
   - **Tinta Primaria (`--obsidian-ink-primary`):** Marfil Puro (`#f7f6f2`) — **Ratio 17.5:1 contra obsidiana**.
   - **Tinta Secundaria (`--obsidian-ink-secondary`):** Humo Plateado (`#c4c2b9`) — **Ratio 9.2:1 contra obsidiana**.
   - **Acento Cinético (`--obsidian-accent-amber`):** Ámbar Radiante (`#da840a`).
   - **Bordes (`--obsidian-border-subtle`):** `rgba(255, 255, 255, 0.12)`.

---

## 2. Matriz de Mapeo de Componentes

| Nivel Atómico | Componente | Régimen | Fondo Asignado | Color de Texto | Ratio de Contraste |
|---|---|:---:|---|---|:---:|
| **Organismo** | `HeroMonumental` | Obsidiana (Capítulo 1) | `--obsidian-bg-canvas` (`#0c0c0d`) | `--obsidian-ink-primary` (`#f7f6f2`) | 17.5:1 (AAA) |
| **Organismo** | `TopbarHeader` | Obsidiana / Blur | `rgba(12, 12, 13, 0.88)` | `--obsidian-ink-primary` | 17.0:1 (AAA) |
| **Organismo** | `DirectorManifesto` | Lumena C-Suite | `--csuite-bg-subtle` (`#eeece4`) | `--csuite-ink-primary` (`#121614`) | 14.5:1 (AAA) |
| **Organismo** | `EmpiricalInsightsGrid` | Lumena C-Suite | `--csuite-bg-canvas` (`#f7f6f2`) | Tarjetas: `--csuite-bg-surface` (`#ffffff`) | 16.0:1 (AAA) |
| **Organismo** | `AdvisoryPractices` | Lumena C-Suite | `--csuite-bg-canvas` (`#f7f6f2`) | Tarjetas: `--csuite-bg-surface` (`#ffffff`) | 15.8:1 (AAA) |
| **Organismo** | `CemstwoAttractorLab` | Lumena C-Suite | `--csuite-bg-canvas` (`#f7f6f2`) | Grafo D3 sobre `--csuite-bg-surface` | 15.5:1 (AAA) |
| **Organismo** | `ActionPlaybookSection` | Lumena C-Suite | `--csuite-bg-subtle` (`#eeece4`) | Tarjetas: `--csuite-bg-surface` (`#ffffff`) | 15.8:1 (AAA) |
| **Organismo** | `BoardIntakeFooter` | Lumena C-Suite | `--csuite-bg-canvas` (`#f7f6f2`) | Borde superior y texto directivo oscuro | 15.8:1 (AAA) |

---

## 3. Regla de Modificación Centralizada

Cualquier futura variación de gama o paleta solicitada por la dirección debe realizarse **exclusivamente editando las variables raíz en `src/styles/tokens.css`**, garantizando que todos los componentes hereden la actualización de forma instantánea y determinística.
