---
type: architecture
title: System Architecture & Runtime Lifecycle
description: Core technical architecture, component hierarchy, 8 iceberg layers, D3 isolation boundary, and unidirectional state flow.
tags: [architecture, react19, vite, d3, state-flow, components]
---

# System Architecture & Runtime Lifecycle

> **Authoritative Baseline:** React 19.1.0, TypeScript ~5.8.2 strict, Vite 6.2.3, Native CSS, D3.js 7.9.0.  
> **Repository Root:** `c:\Dev\Kumu-Service`  
> **Parent Hub:** [OpenWiki Master Hub](index.md)

---

## 1. Architectural Overview & Component Tree

The `Thinking-as-a-Service` web application is an executive-facing Single Page Application (SPA) structured as a metaphorical **Iceberg Exploration** across 8 descending depth layers. Each layer represents a progressively deeper investigation into enterprise complexity and governance.

```
App.tsx (Root Controller)
├── IcebergProgress (Desktop vertical depth ruler; >768px)
├── IcebergProgressMobile (Mobile top progress bar; <=768px)
├── LanguageSwitch / HeaderNav (Locale selector & navigation)
│
├── [Layer 0: Surface]      HeroSurface.tsx (Headline, Video, Executive Summary)
├── [Layer 1: Perception]   DiagnosisLayer.tsx (The 10.2% EBITDA Tax & Complexity Thesis)
├── [Layer 2: Real Structure] MethodologyLayer.tsx (4-Phase Protocol & Network Mapping)
├── [Layer 3: Visualization] VisualMappingSection.tsx (Kumu Embed & Mobile Fallback)
├── [Layer 4: Systems Rigor] CemstwoSection.tsx (Interactive D3 CEMSTWO Force Graph)
├── [Layer 5: Evidence]     EvidenceSection.tsx (Dr. Andrés López Astudillo Credentials)
├── [Layer 6: Offerings]    CommercialTiers.tsx (Pricing Architecture & Deliverables)
└── [Layer 7: Grounding]    FooterDepth.tsx (Legal, Taxonomy, Subpath Links)
│
└── FloatingCta.tsx (Dynamic WhatsApp / Scoping Trigger; scrolls >= 45% viewport)
```

---

## 2. Unidirectional Data Flow & State Management

The application strictly avoids external state libraries (no Redux, Zustand, or MobX). State synchronization is achieved through functional React primitives and custom hooks:

```
┌──────────────────────────────────────────────────────────┐
│                   src/content/site.ts                    │
│        (Bilingual Content Store: siteContent.es / .en)   │
└────────────────────────────┬─────────────────────────────┘
                             │ Subscribes
                             ▼
┌──────────────────────────────────────────────────────────┐
│                   src/hooks/useI18n.ts                   │
│        (Injects localized copy to all components)        │
└────────────────────────────┬─────────────────────────────┘
                             │
       ┌─────────────────────┴─────────────────────┐
       ▼                                           ▼
┌──────────────────────────────┐    ┌──────────────────────────────┐
│  src/hooks/useIcebergDepth   │    │  src/hooks/useThemeMode.ts   │
│  (IntersectionObserver syncs │    │  (Manages day/night mode;    │
│   active layer & progress)   │    │   defaults to 'day' palette) │
└──────────────────────────────┘    └──────────────────────────────┘
```

### Key Custom Hooks
1. **`useI18n.ts`:** Reads active locale (`es` or `en`), exports the current content slice, and provides language toggling.
2. **`useIcebergDepth.ts`:** Mounts an `IntersectionObserver` across all sections tagged with `data-depth-index`. Calculates real-time depth percentage and highlights the active layer on the vertical depth ruler.
3. **`useThemeMode.ts`:** Controls color mode. Standardized on the "Crema Editorial" day palette (`--bg: #f7f6f2`, `--ink: #121614`).
4. **`useD3Background.ts`:** Manages an ambient, lightweight canvas/SVG background with slow topological particle drift.

---

## 3. The React–D3 Boundary Invariant (`CemstwoGraph.tsx`)

A critical architectural hazard in data-heavy web applications is DOM reconciliation conflict between React's Virtual DOM and D3's imperative rendering engine.

> **MANDATORY INVARIANT:** React manages the container element reference (`ref`) and high-level component state (`selectedNodeId`). D3 imperatively renders and manipulates SVG elements **strictly inside `useEffect`**. 
> React must never attempt to reconcile D3-generated nodes, and D3 must never alter React-controlled UI elements.

```typescript
// Pattern enforced in src/components/ui/CemstwoGraph.tsx:
const svgRef = useRef<SVGSVGElement | null>(null);
const [selectedNode, setSelectedNode] = useState<CemstwoNode | null>(null);

useEffect(() => {
  if (!svgRef.current) return;
  const svg = d3.select(svgRef.current);
  
  // D3 imperatively builds simulation, nodes, and links
  const simulation = d3.forceSimulation(nodes)
    .force("charge", d3.forceManyBody().strength(-200))
    .force("center", d3.forceCenter(width / 2, height / 2));
    
  // Node click communicates back to React state:
  nodeSelection.on("click", (event, d) => {
    setSelectedNode(d); // React triggers detail drawer update
  });

  return () => {
    simulation.stop();
  };
}, [data]); // Only re-run when data changes
```

---

## 4. Sub-Path Hosting & Asset Pipeline Invariants

### 1. Base URL Routing
- The SPA is hosted on GitHub Pages under the sub-path `/Thinking-as-a-Service/` (`vite.config.ts`).
- **Never** use absolute root paths (e.g. `<img src="/Assets/img.png">`).
- **Always** use relative paths or Vite's `import.meta.env.BASE_URL`:
  ```tsx
  <img src={`${import.meta.env.BASE_URL}Assets/diagram.png`} alt="Diagram" />
  ```

### 2. The Asset Synchronization Script (`scripts/sync-assets.mjs`)
- Raw media assets live in root `Assets/`.
- Vite serves static assets from `public/Assets/`.
- `sync-assets.mjs` mirrors `Assets/` into `public/Assets/` before dev and build. `public/Assets/` is strictly read-only and git-ignored.

---

## 5. Cross-References

- Multi-agent rules and modification boundaries: [Governance & Agents](governance-and-agents.md)
- Styling tokens and typography: [Frontend Design System](frontend-design-system.md)
- Single source of truth for text and data: [Content & i18n](content-and-i18n.md)
- Verification and regression gate: [Testing & QA](testing-and-qa.md)
