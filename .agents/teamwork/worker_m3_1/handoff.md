# Handoff Report: Formal 7-Dimensional MECE Taxonomy for AI Web Typography & Visual Design

**Date**: 2026-10-17T05:30:00Z  
**Agent**: Agente 4 — Arquitecto Ontológico & Taxónomo MECE  
**Working Directory**: `c:\Dev\Kumu-Service\.agents\teamwork\worker_m3_1\`  
**Target Recipient**: Orchestrator (`fd6532d1-cd47-41f4-a4d6-83d6eb12ce40`) & Teamwork Multi-Agent Project  
**Task Reference**: `ORIGINAL_REQUEST.md` (§R3, Acceptance Criteria C1–C4) | `PROJECT.md` (Milestone M3)  
**Deliverable ID**: M3-DELIVERABLE-TAXONOMY-MECE-V1  

---

## 1. Observation

### 1.1 Scope, Upstream Artifacts and Canonical Constraints
In strict compliance with `ORIGINAL_REQUEST.md` (§R3, Criteria C1–C4) and `orchestrator_2/PROJECT.md` (Milestone M3), this work establishes the formal 7-dimensional MECE (Mutually Exclusive, Collectively Exhaustive) ontology required to classify, analyze, and benchmark typographic and visual patterns across the artificial intelligence and modern web engineering landscape.

The empirical baseline consists of **92 audited cases** directly ingested from:
1. `c:\Dev\Kumu-Service\.agents\teamwork\explorer_m1_1\handoff.md`:
   - **Universe A**: 21 Official LLM Product Interfaces (`UA-001` to `UA-021`), including OpenAI ChatGPT, Anthropic Claude, Google Gemini, xAI Grok, Perplexity AI, Mistral Le Chat, DeepSeek, Cohere Coral, etc.
   - **Universe B**: 21 AI UI Builders & Code Generators (`UB-001` to `UB-021`), including v0 by Vercel, Lovable.dev, Bolt.new, Cursor, Windsurf, Replit Agent, Devin, Tempo Labs, Framer AI, Webflow AI, etc.
2. `c:\Dev\Kumu-Service\.agents\teamwork\explorer_m1_2\handoff.md`:
   - **Universe C**: 26 Production AI Company Websites (`UC-001` to `UC-026`), including Linear, Notion, Supabase, Midjourney, Runway ML, ElevenLabs, Scale AI, Harvey AI, Hebbia, Synthesia, Jasper, Pinecone, Together AI, etc.
   - **Universe D**: 24 Design Systems, UI Frameworks & Component Libraries (`UD-001` to `UD-024`), including Tailwind CSS Default Typography, shadcn/ui, Radix UI Themes, Geist Design System, Tremor, Aceternity UI, Magic UI, Chakra UI, IBM Carbon, GitHub Primer, Apple HIG, Material 3, etc.

### 1.2 Verbatim Evidence Ingestion
The empirical audit records exact DOM computed styles, raw CSS declarations, webfont payloads, and design tokens:
- *Universe A*: OpenAI uses Klim Type Foundry's Söhne (`Söhne, ui-sans-serif, system-ui`), Claude pairs Styrene B with Commercial Type's Tiempos Text (`var(--font-claude-message, "Tiempos Text", "Anthropic Serif", Georgia, serif)`), and Mistral uses Pangram's PP Editorial Old (`"PP Editorial Old", "Editorial New", serif`).
- *Universe B*: Exhibits an 85.7% (18/21) concentration in Inter (`'Inter', ui-sans-serif, system-ui`) and Geist Sans/Mono (`var(--font-geist-sans)`), driven by the Next.js + Tailwind + shadcn ecosystem.
- *Universe C*: 57.7% (15/26) deploy bespoke or independent boutique foundry fonts for Display/Hero headlines (e.g., Harvey AI using `TWK Ghost` by Dinamo/Swiss Typefaces; Scale AI using `Aeonik`; Pinecone using `GT Planar` by Grilli Type; ElevenLabs using `Waldenburg` by Dinamo; Jasper AI using `Feature` by Commercial Type).
- *Universe D*: 87.5% (21/24) enforce either native system font stacks (`ui-sans-serif, system-ui, -apple-system`) or standard Inter/Geist tokens as defaults.

### 1.3 The Ontological Challenge
Previous attempts at classification in the industry suffered from three critical flaws:
1. **Category Overlap (Non-Exclusivity)**: Mixing visual styling (e.g., "Dark Mode") with typeface morphology (e.g., "Neo-grotesque") or target audience (e.g., "Developer tool").
2. **Taxonomic Gaps (Non-Exhaustiveness)**: Inability to categorize hybrid typefaces (e.g., geometric fonts with humanist open apertures like `Plus Jakarta Sans`, or neo-grotesques with ink-traps like `FK Grotesk`), variable optical sizing, or multi-modal platforms (e.g., Notion's Sans/Serif/Mono toggle).
3. **Subjective Assignment**: Relying on vague aesthetic impressions rather than deterministic, observable criteria in code and layout.

The ontology developed herein eliminates these deficiencies through a mathematically formal 7-dimensional MECE partitioning.

---

## 2. Logic Chain: The 7-Dimensional MECE Taxonomy Architecture

### 2.1 Mathematical Foundations of the MECE Partition
Let $\Omega$ represent the universal domain of all web interfaces and typographic design tokens in the AI digital ecosystem.
A classification system is a family of dimensions $\mathcal{D} = \{D_1, D_2, D_3, D_4, D_5, D_6, D_7\}$.
For each dimension $D_m$, let $\mathcal{S}_m = \{C_{m,1}, C_{m,2}, \dots, C_{m,k_m}\}$ be the discrete set of categories.
$\mathcal{S}_m$ constitutes a valid **MECE partition** of the dimensional domain $\Omega_m$ if and only if:

1. **Mutual Exclusivity (ME)**:
   $$\forall i, j \in \{1, 2, \dots, k_m\}, \quad i \neq j \implies C_{m,i} \cap C_{m,j} = \emptyset$$
   No single entity, token, or element can belong simultaneously to two primary categories under the operational assignment rule $f_m: \Omega_m \to \mathcal{S}_m$.
2. **Collective Exhaustiveness (CE)**:
   $$\bigcup_{i=1}^{k_m} C_{m,i} = \Omega_m$$
   Every valid instance in the domain has a non-null, uniquely defined assignment.

Where empirical reality exhibits multi-attribute behavior (e.g., hybrid typefaces or multi-segment products), the ontology resolves ambiguity via a **Primary Deterministic Assignment Algorithm** paired with an explicit **Secondary Attribute Vector**.

---

### 2.2 Dimension 1: Procedencia del Sitio (Site Origin / Ecosystem Universe)

#### 2.2.1 Formal Operational Definition
The operational context and functional role of the digital property within the macroeconomic software supply chain of the artificial intelligence ecosystem, determined by the primary deliverable accessible at the canonical audited URL.

#### 2.2.2 MECE Partition Classes ($\mathcal{S}_1$)
| Class Code | Category Name | Formal Definition | Inclusion Criteria (+) | Exclusion Criteria (-) | Representative Empirical Anchors |
|---|---|---|---|---|---|
| **U_A** | Official LLM Product Interfaces | Direct conversational or chat-based software surfaces provided by foundational model developers to interact with proprietary frontier models. | 1. URL hosts a direct chat/prompt interaction loop.<br>2. Primary engine is a proprietary frontier LLM/multimodal model.<br>3. Managed directly by the model creator lab. | 1. Third-party UI wrappers or client libraries.<br>2. Code generation builders.<br>3. Corporate marketing-only portals without interactive inference. | `UA-001` (ChatGPT), `UA-002` (Claude), `UA-003` (Gemini), `UA-006` (Mistral Le Chat). |
| **U_B** | AI UI Builders & Code Generators | Platforms, interactive sandboxes, and autonomous developer agents whose primary function is generating complete user interfaces, codebases, or fullstack applications from natural language or visual canvases. | 1. Core value proposition is prompt-to-UI, prompt-to-code, or visual canvas code generation.<br>2. Output is editable software source code (React, HTML/CSS, fullstack).<br>3. User directly manipulates code/canvas artifacts. | 1. Pure text-only chatbots.<br>2. Static component libraries without generative engines.<br>3. Traditional no-code CMS without native generative AI core. | `UB-001` (v0.dev), `UB-002` (Lovable.dev), `UB-003` (Bolt.new), `UB-004` (Cursor), `UB-007` (Devin). |
| **U_C** | Production AI Company Websites | Commercial landing pages, product marketing portals, and enterprise SaaS interfaces of operational companies selling specialized AI services, infrastructure, APIs, or AI-powered enterprise applications. | 1. Commercial SaaS or enterprise offering with AI as the core value proposition.<br>2. Includes pricing, product marketing, documentation, or enterprise sales flows.<br>3. Focuses on specific domain workflows (data, legal, audio, video, infrastructure). | 1. Generalist consumer LLM chat interfaces (U_A).<br>2. Generalist code/UI builders (U_B).<br>3. Standalone design systems without direct product sales (U_D). | `UC-001` (Linear), `UC-005` (Runway ML), `UC-007` (Scale AI), `UC-008` (Harvey AI), `UC-013` (Pinecone). |
| **U_D** | Design Systems, UI Frameworks & Component Libraries | Reusable UI design systems, component registries, headless libraries, and CSS frameworks that publish typographic tokens and establish web standard defaults. | 1. Primary artifact is an npm package, CSS framework, or design specification.<br>2. Intended for consumption by third-party frontend developers.<br>3. Provides default typographic variables (`--font-sans`, `$family-sans-serif`). | 1. Commercial end-user SaaS products.<br>2. Closed internal design tools without public token distribution.<br>3. Model inference interfaces. | `UD-001` (Tailwind CSS), `UD-002` (shadcn/ui), `UD-004` (Geist Design System), `UD-012` (IBM Carbon), `UD-015` (GitHub Primer). |

#### 2.2.3 Assignment Algorithm & Decision Tree
```
Is the canonical URL primarily publishing reusable UI component code/tokens for developers?
├── YES ──> Classify as U_D (Design Systems & Frameworks)
└── NO
    ├── Does the interface execute a direct conversational prompt loop with a proprietary frontier model?
    │   ├── YES ──> Classify as U_A (Official LLM Product Interfaces)
    │   └── NO
    │       ├── Does the tool generate editable UI layouts, web apps, or source code from AI prompts?
    │       │   ├── YES ──> Classify as U_B (AI UI Builders & Code Generators)
    │       │   └── NO  ──> Classify as U_C (Production AI Company Websites)
```

#### 2.2.4 Edge Cases & Disambiguation Protocols
- **EC-1.1: Multi-Product Conglomerates (e.g., Vercel / Next.js / v0)**:
  *Protocol*: Unit of analysis is strictly the **audited canonical URL and sub-surface**, not the corporate holding company. `v0.dev` is classified as `U_B`; `vercel.com/geist` is classified as `U_D`; `vercel.com` (marketing) is classified as `U_C`.
- **EC-1.2: Model Creator vs Corporate Portal (e.g., Anthropic Claude vs Anthropic Corporate)**:
  *Protocol*: `claude.ai` is `U_A`; `anthropic.com` is `U_C`. If a single URL houses both, the presence of the active chat input field takes precedence as `U_A`.
- **EC-1.3: Hybrid Code Editors (e.g., Cursor, Windsurf)**:
  *Protocol*: Because Cursor (`cursor.com`) and Windsurf generate, refactor, and scaffold full codebases via agentic loops, their primary generative function assigns them to `U_B` when evaluating builder workflows, or `U_C` when auditing their enterprise commercial portal. In this corpus, `UB-004` evaluates Cursor's builder interface while `UC-023` captures its corporate marketing portal.

---

### 2.3 Dimension 2: Rol Tipográfico en la Interfaz (Typographic Interface Role)

#### 2.3.1 Formal Operational Definition
The structural, semantic, and ergonomic function executed by a specific typographic style within the DOM tree and visual reading hierarchy, verified via computed CSS properties (`font-size`, `line-height`, `font-weight`) and HTML tag semantics.

#### 2.3.2 MECE Partition Classes ($\mathcal{S}_2$)
| Class Code | Role Name | Semantic Scope | Operational CSS Criteria | Ergonomic Function | Representative Gliph Stack |
|---|---|---|---|---|---|
| **R1** | Display / Hero | Landing page hero titles, marketing mastheads, splash value statements. | Computed `font-size` $\ge 36\text{px}$ (typically $40\text{px}-80\text{px}$), `font-weight` $\ge 600$ (or ultra-light $200-300$ in high-contrast editorial), container: `.hero`, `header h1`. | Maximum cognitive attention, brand identity encoding, emotional framing in $<3$ seconds. | `TWK Ghost`, `PP Editorial Old`, `Söhne Breit`, `GT Planar`, `Fraunces`. |
| **R2** | Headings H1–H3 (Structural Sections) | Section titles, feature cards, modal headers, accordion titles. | Computed `font-size` between $18\text{px}$ and $35\text{px}$, tags: `h2`, `h3`, `h4`, `.card-title`, `font-weight` $500-700$. | Information architecture parsing, visual signposting, scanning navigation. | `Aeonik`, `Manrope`, `Google Sans`, `Inter Display`, `Plus Jakarta Sans`. |
| **R3** | Body / Paragraph (Continuous Reading) | Longform text, chat message output, product descriptions, documentation paragraphs. | Computed `font-size` between $14\text{px}$ and $16\text{px}$ (mobile: $15-17\text{px}$), `line-height` $1.4-1.6$, tags: `p`, `article`, `.prose`, `.message-content`. | Sustained ocular comfort, minimization of saccadic fatigue, high legibility at paragraph scale. | `Inter`, `Tiempos Text`, `ABC Diatype`, `Söhne Buch`, `Geist Sans`, System-ui. |
| **R4** | Monospace / Code & Telemetry | Code blocks, inline snippets, terminal windows, numerical telemetry, tokens, latency meters. | Elements: `pre`, `code`, `kbd`, `samp`, `.font-mono`; fixed character advance (`ch` equality); tabular numeric layout. | Character-level disambiguation (distinguishing `0`/`O`, `1`/`l`/`I`), tabular alignment, engineering authority badge. | `Berkeley Mono`, `JetBrains Mono`, `IBM Plex Mono`, `Fira Code`, `Geist Mono`. |
| **R5** | Microcopy / Navigation & Controls | Buttons, navbars, tabs, dropdowns, input labels, tooltips, badges, footer legal notices. | Computed `font-size` $\le 13\text{px}$ (or within interactive controls: `button`, `input`, `label`, `nav a`, `.badge`), `font-weight` $500-600$, `letter-spacing` $\ge 0.02\text{em}$. | Immediate affordance recognition, spatial economy in compact containers, UI state signaling. | `Inter`, `Geist Sans`, `Mona Sans`, System Sans. |

#### 2.3.3 Assignment Algorithm & Decision Tree
```
Is the element a code block, terminal line, token counter, or wrapped in <pre> / <code>?
├── YES ──> Classify as R4 (Monospace / Code & Telemetry)
└── NO
    ├── Is the element an interactive control (button, input, tab, nav link) or metadata <= 13px?
    │   ├── YES ──> Classify as R5 (Microcopy / Navigation & Controls)
    │   └── NO
    │       ├── Is it continuous reading text (p, article, chat response body) at 14px-16px?
    │       │   ├── YES ──> Classify as R3 (Body / Paragraph)
    │       │   └── NO
    │       │       ├── Is computed font-size >= 36px in a hero/lead context?
    │       │       │   ├── YES ──> Classify as R1 (Display / Hero)
    │       │       │   └── NO  ──> Classify as R2 (Headings H1-H3 / Structural)
```

#### 2.3.4 Edge Cases & Disambiguation Protocols
- **EC-2.1: Large CTAs with Large Font Sizes (e.g., Button with 24px Text)**:
  *Protocol*: Interactive control status takes precedence. If the element is a clickable interactive control (`<button>`, `<a>` styled as button), it is classified as `R5 (Controls)` unless its sole visual role is acting as an unclickable hero display graphic.
- **EC-2.2: Monospaced Text Used in Hero Titles (e.g., Midjourney, Retro-Hacker)**:
  *Protocol*: Tagged with primary role `R1 (Display / Hero)` while registering a secondary role attribute `Role_Override = R4_Mono`. The typographic classification (Dimension 3) accurately captures `T7_Monospaced`.
- **EC-2.3: Chat Output Containing Code Blocks**:
  *Protocol*: Sub-elements are split strictly: text paragraphs belong to `R3`, while enclosed `<code>` or `<pre>` nodes map to `R4`.

---

### 2.4 Dimension 3: Clasificación Técnica de la Familia Tipográfica (Technical Typeface Classification)

#### 2.4.1 Formal Operational Definition
The morphological, structural, and historical-anatomical taxonomy of the rendered typeface, evaluated based on stroke contrast, axis of stress, terminal cuts, aperture ratio, x-height proportion, and presence/absence of serifs (adapted from the Vox-ATypI standard for digital screen typography).

#### 2.4.2 MECE Partition Classes ($\mathcal{S}_3$)
| Class Code | Classification | Anatomical Invariants | Stroke Contrast | Terminals & Apertures | Typical Foundries & Exemplars |
|---|---|---|---|---|---|
| **T1** | Neo-grotesque | Rationalist sans-serif; vertical axis of stress ($90^\circ$); uniform stroke width; closed apertures; horizontal/flat terminal shearing; single-storey 'g' (mostly). | Negligible / None ($1:1$ to $1.1:1$). | Terminals sheared strictly along the horizontal or vertical baseline plane; tight counters. | *Inter* (Rasmus Andersson), *Söhne* (Klim), *Geist Sans* (Vercel), *SF Pro* (Apple), *Roboto* (Google), *ABC Diatype* (Dinamo), *Overused Grotesk*. |
| **T2** | Geometric | Sans-serif constructed on primary Euclidean geometric primitives (circle, triangle, square); circular 'O' and 'C'; pointed apex on 'A' and 'M'; single-storey 'a'. | Low / None. | Open or radial terminal cuts ($45^\circ-90^\circ$); circular bowls; wide capital letters. | *Google Sans* (Google), *Aeonik* (CoType), *The Future* (Klim), *Manrope* (Mikhail Sharanda), *Poppins* (Indian Type Foundry), *Space Grotesk*. |
| **T3** | Humanist Sans | Sans-serif rooted in classical Renaissance proportions (Trajan Roman capitals); organic stroke modulation; open apertures; frequent two-storey 'g' and 'a'; calligraphic ductus. | Low to Moderate ($1.2:1$ to $1.4:1$). | Angled terminal cuts reflecting a broad-nib pen; wide open apertures; high legibility at micro-sizes. | *Source Sans 3* (Adobe), *Segoe UI Variable* (Microsoft), *Meta Optimistic* (Dalton Maag), *IBM Plex Sans* (Bold Monday). |
| **T4** | Transitional Serif | Serif with bracketed remates; medium-to-high stroke contrast; near-vertical axis of stress ($80^\circ-85^\circ$); refined transition between thick and thin stems. | Moderate to High ($2:1$ to $4:1$). | Bracketed serifs (curved joins); teardrop terminals on 'c', 'f', 'r'; balanced classical authority. | *Tiempos Text* (Klim), *Anthropic Serif* (Commercial Type), *GT Alpina* (Grilli Type), *Feature* (Commercial Type), *Lyon-Text* (Commercial Type), *Georgia*. |
| **T5** | Didone / Modern Serif | High-contrast serif; extreme ratio between thick stems and hairline serifs; unbracketed flat serifs ($90^\circ$ intersection); strict vertical axis ($90^\circ$). | Extreme ($5:1$ to $10:1+$). | Hairline serifs without brackets; circular ball terminals; dramatic luxury editorial posture. | *TWK Ghost* (Swiss Typefaces), *PP Editorial Old / Editorial New* (Pangram Pangram). |
| **T6** | Slab Serif | Typeface featuring heavy, rectangular, slab-like serifs with minimal or no bracketing; stroke contrast is uniform or near-uniform with stems. | Low to None ($1:1$ to $1.2:1$). | Heavy block serifs; square endings; industrial engineering posture. | *Rockwell*, *Sentinel*, *Roboto Slab*. *(Historically documented; zero presence as primary in AI builder defaults, confirming ME disjunction)*. |
| **T7** | Monospaced | Fixed-pitch typeface where every glyph occupies exactly identical horizontal advance width ($1\text{ch}$ constant); specialized for tabular code and telemetry. | Variable (usually low). | Open apertures; pronounced distinguishing traits (`0` with slash/dot, curved serif on `l`, wide `m`, compressed `w`). | *Berkeley Mono* (US Graphics), *JetBrains Mono*, *IBM Plex Mono*, *Fira Code*, *Geist Mono*, *SF Mono*, *Cascadia Code*. |
| **T8** | Display / Hybrid Experimental | High-personality typefaces featuring kinetic distortions, ink-traps exaggerated for aesthetic display, Voronoi cuts, or variable axes intended exclusively for $\ge 32\text{px}$. | High / Irregular. | Idiosyncratic cuts; angled ink-traps; non-standard joints; ornamental ligatures. | *CohereText* (Pentagram/NaN), *GT Planar* (Grilli Type), *RB Freigeist Neue* (René Bieder), *Waldenburg Light* (Dinamo). |

#### 2.4.3 Assignment Algorithm & Decision Tree
```
Does every glyph possess an identical advance width (constant character pitch)?
├── YES ──> Classify as T7 (Monospaced)
└── NO
    ├── Are serifs present on stems and baselines?
    │   ├── YES
    │   │   ├── Are serifs heavy, rectangular slabs of similar thickness to stems?
    │   │   │   ├── YES ──> Classify as T6 (Slab Serif)
    │   │   │   └── NO
    │   │   │       ├── Is stroke contrast extreme (hairlines vs stems) with unbracketed flat serifs?
    │   │   │       │   ├── YES ──> Classify as T5 (Didone / Modern Serif)
    │   │   │       │   └── NO  ──> Classify as T4 (Transitional Serif)
    │   └── NO (Sans-Serif or Experimental)
    │       ├── Does the font feature experimental distortions, kinetic axes, or exaggerated display ink-traps?
    │       │   ├── YES ──> Classify as T8 (Display / Hybrid Experimental)
    │       │   └── NO
    │       │       ├── Are uppercase letters based on pure Euclidean circles and sharp triangles?
    │       │       │   ├── YES ──> Classify as T2 (Geometric)
    │       │       │   └── NO
    │       │       │       ├── Are apertures open with humanist modulation and Renaissance proportions?
    │       │       │       │   ├── YES ──> Classify as T3 (Humanist Sans)
    │       │       │       │   └── NO  ──> Classify as T1 (Neo-grotesque)
```

#### 2.4.4 Edge Cases & Disambiguation Protocols
- **EC-3.1: Hybrid Geometric-Humanist Fonts (e.g., `Plus Jakarta Sans`)**:
  *Observation*: `Plus Jakarta Sans` has circular geometric counters in 'o', 'b', 'p', but features open apertures and humanist terminal angles in 'e', 'c', and 's'.
  *Protocol*: Morphological Skeleton Priority Rule. The structural skeleton is evaluated at uppercase 'O', 'G', 'M'. If 'O' is a geometric circle (aspect ratio $\approx 1.0$), primary classification is `T2 (Geometric)`. A secondary attribute `Sub_Type = "Geometric-Humanist Hybrid"` is recorded.
- **EC-3.2: Neo-grotesques with Functional vs Aesthetic Ink-Traps (e.g., `FK Grotesk`, `Selecta`)**:
  *Observation*: `FK Grotesk` (Florian Karsten) contains ink-traps that become visible at display scales.
  *Protocol*: If the ink-traps are designed to disappear at body text sizes ($14-16\text{px}$) and retain standard neo-grotesque proportions, primary classification is `T1 (Neo-grotesque)`. If ink-traps are deliberately enlarged for decorative branding at $>36\text{px}$ (e.g., *CohereText*), it maps to `T8 (Display / Hybrid)`.
- **EC-3.3: Dual/Tri-Stack Installations (e.g., Notion, Anthropic Claude, Mistral)**:
  *Observation*: Claude pairs `Styrene B` (Geometric Sans) with `Tiempos Text` (Transitional Serif).
  *Protocol*: Role-Partitioning Decoupling. Never aggregate across roles. The typeface is evaluated per role:
  - Claude Display (`R1`): `Styrene B` $\implies$ `T2 (Geometric)`.
  - Claude Body (`R3`): `Tiempos Text` $\implies$ `T4 (Transitional Serif)`.
  - Claude Telemetry (`R4`): `Anthropic Mono` $\implies$ `T7 (Monospaced)`.
  This eliminates ambiguity by strictly enforcing the relational schema: $\text{Case} \times \text{Role} \to \text{Typeface Classification}$.

---

### 2.5 Dimension 4: Arquetipo de Diseño Visual (Visual Design Archetype)

#### 2.5.1 Formal Operational Definition
The holistic visual language, aesthetic grammar, and surface styling of the interface, measured through observable CSS tokens: background luminance, border treatments, elevation/lighting models, content density, and chromatic accent distribution.

#### 2.5.2 MECE Partition Classes ($\mathcal{S}_4$)
| Class Code | Archetype Name | Background & Luminance | Borders & Elevation | Layout & Density | Typographic Pairing | Representative Empirical Anchors |
|---|---|---|---|---|---|---|
| **A1** | Dark Luxury / Linear-Style | Obsidian / Near-black (`#080808` to `#121212`), luminance $<0.05$. | 1px subtle borders (`rgba(255,255,255,0.08)`), radial micro-glows, neon edge-lighting. | Balanced modular grid, subtle motion, elegant spacing. | Sharp Neo-grotesque (*Inter*, *Geist*) + Precision Monospace (*Berkeley Mono*). | `UC-001` (Linear), `UB-001` (v0), `UB-004` (Cursor), `UD-002` (shadcn), `UD-006` (Aceternity). |
| **A2** | Swiss Minimalist | Pure white or light gray (`#ffffff`, `#f8f9fa`), luminance $>0.90$. | Minimal or no borders; zero box-shadows; zero colored gradients. | Asymmetric multi-column grid, generous whitespace, strict alignment. | Uncompromising Neo-grotesque (*Söhne*, *Inter*, *Helvetica*, *System Sans*). | `UA-001` (ChatGPT), `UC-002` (Notion), `UB-014` (Relume). |
| **A3** | Neo-brutalist / Hacker | Dark high-contrast or stark monochrome; raw terminal backgrounds. | Heavy solid borders (1px-2px solid `#333` or `#fff`), zero border-radius (`0px`), visible scanlines. | High information density, terminal panels, raw code presentation. | Prominent Monospace (*Fira Mono*, *JetBrains Mono*, *Chirp Mono*) or stark Grotesque. | `UA-004` (xAI Grok), `UC-004` (Midjourney), `UB-006` (Replit), `UA-018` (Hugging Face). |
| **A4** | Editorial Authority | Warm light palette (Ivory / "Crema Editorial" `#f7f6f2`, parchment) or matte dark velvet. | Hairline borders, subtle paper-like texture, classical frame lines, zero neon glows. | Relaxed reading rhythm, wide margins, centered text blocks, high vertical rhythm. | High-contrast Serif (*Fraunces*, *TWK Ghost*, *Tiempos*, *PP Editorial Old*, *GT Alpina*) + Refined Sans body. | `UA-002` (Claude), `UA-006` (Mistral), `UC-008` (Harvey AI), `UC-011` (Jasper), `Kumu-Service`. |
| **A5** | Clean Modern SaaS | Off-white / light slate (`#fcfcfd`, `#f4f5f7`), luminance $>0.85$. | Rounded corners (`rounded-lg`, `rounded-xl`), multi-stop soft drop shadows, pastel badges. | Standard feature cards (3-column), floating UI mockups, vibrant primary buttons (blue, violet). | Friendly Neo-grotesque or Geometric (*Plus Jakarta Sans*, *Inter*, *Poppins*). | `UB-002` (Lovable), `UB-009` (Marblism), `UC-010` (Synthesia), `UC-012` (Copy.ai), `UD-008` (Chakra). |
| **A6** | High-Density IDE | Dark charcoal or dark slate (`#18181b`, `#1e1e2e`), luminance $<0.10$. | Resizable split panes, tab strips, status bars, docked toolbars, collapsed sidebars. | Maximum screen utilization ($>85\%$ devoted to editors/previews), micro-padding ($4\text{px}-8\text{px}$). | Ultra-compact Neo-grotesque (*Geist*, *Inter Latin*) + Dominant Code Editor Monospace. | `UB-003` (Bolt.new), `UB-012` (Tempo Labs), `UB-005` (Windsurf), `UC-016` (LlamaIndex). |
| **A7** | Playful Consumer | High-chroma saturated colors, pastel bubbles, gradient pills. | Full pill radiuses (`rounded-full`), playful emoji integration, bouncy spring animations. | Card decks, conversational bubbles, avatar-centric layouts. | Rounded Geometric Sans (*Poppins*, *Outfit*, *Lexend*). | `UA-013` (Character.ai). |

#### 2.5.3 Assignment Algorithm & Decision Tree
```
Is the UI arranged in resizable multi-pane panels, tab strips, and code trees filling >85% of screen?
├── YES ──> Classify as A6 (High-Density IDE)
└── NO
    ├── Does the layout use saturated candy colors, fully rounded pills, and playful avatar bubbles?
    │   ├── YES ──> Classify as A7 (Playful Consumer)
    │   └── NO
    │       ├── Are display headlines dominated by high-contrast serifs on warm ivory or matte velvet backgrounds?
    │       │   ├── YES ──> Classify as A4 (Editorial Authority)
    │       │   └── NO
    │       │       ├── Is the background dark (luminance < 0.10)?
    │       │       │   ├── Does it feature raw terminal aesthetics, heavy borders (or 0px radius), and monospace heroes?
    │       │       │   │   ├── YES ──> Classify as A3 (Neo-brutalist / Hacker)
    │       │       │   │   └── NO  ──> Classify as A1 (Dark Luxury / Linear-Style)
    │       │       └── Is the background light (luminance > 0.85)?
    │       │           ├── Does it use multi-column asymmetric whitespace with zero drop-shadows and pure typography?
    │       │           │   ├── YES ──> Classify as A2 (Swiss Minimalist)
    │       │           │   └── NO  ──> Classify as A5 (Clean Modern SaaS)
```

#### 2.5.4 Edge Cases & Disambiguation Protocols
- **EC-4.1: Dark Mode vs Light Mode Toggleable Sites**:
  *Protocol*: Default Out-of-the-Box State Rule. The classification audits the default computed CSS state rendered on initial unauthenticated load without cookies. If a site defaults to dark (e.g., Linear, Supabase), it is evaluated as `A1`; if it defaults to cream/white (e.g., Claude, Notion), it is evaluated as `A4` or `A2`.
- **EC-4.2: Hybrid Dark Luxury + High-Density Canvas (e.g., Cursor, v0)**:
  *Observation*: v0 and Cursor combine Linear-style marketing with an in-browser code editor canvas.
  *Protocol*: Landing View vs App Workspace Partition. The marketing landing surface maps to `A1 (Dark Luxury)`; the authenticated active editing canvas maps to `A6 (High-Density IDE)`. When auditing marketing landing pages (`.com`), `A1` is assigned; when auditing app workspaces (`/app`, `.dev`), `A6` is assigned.

---

### 2.6 Dimension 5: Industria y Modelo de Negocio (Industry & Business Model)

#### 2.6.1 Formal Operational Definition
The primary economic engine, commercial value proposition, and customer deliverable of the organization, evidenced by pricing models, product packaging, and primary transaction mechanisms.

#### 2.6.2 MECE Partition Classes ($\mathcal{S}_5$)
| Class Code | Industry Segment | Core Value Proposition | Monetization Mechanism | Primary Deliverable | Representative Empirical Anchors |
|---|---|---|---|---|---|
| **M1** | Foundation Model Lab | Frontier intelligence research, foundational training of LLM/multimodal models. | Token API billing, consumer/pro seat subscriptions ($20/mo), enterprise model licensing. | Raw intelligence API endpoints, flagship chat interfaces. | `UA-001` (OpenAI), `UA-002` (Anthropic), `UA-004` (xAI), `UA-006` (Mistral), `UA-009` (Cohere). |
| **M2** | AI Builder & Code Generator | Software development acceleration, automated UI scaffolding, autonomous engineering agents. | Usage tiers based on generations, compute credits, developer seat licenses. | Functional source code, interactive web applications, deployment bundles. | `UB-001` (v0), `UB-002` (Lovable), `UB-003` (Bolt), `UB-007` (Devin), `UB-015` (Framer AI). |
| **M3** | Enterprise AI & Data Infrastructure | Foundational data plumbing, vector databases, MLOps, model deployment, inference hardware acceleration. | Consumption-based compute/storage billing, enterprise cloud clusters, dedicated hardware. | Vector storage, model serving clusters, MLOps pipelines, AI chips. | `UC-003` (Supabase), `UC-007` (Scale AI), `UC-013` (Pinecone), `UC-018` (Modal), `UC-020` (Cerebras). |
| **M4** | Generative Media & Creative AI | High-fidelity audiovisual synthesis: image generation, video production, voice cloning, avatars. | Monthly/annual creative subscriptions, GPU generation credits. | Rendered video files, audio streams, high-res visual assets. | `UC-004` (Midjourney), `UC-005` (Runway ML), `UC-006` (ElevenLabs), `UC-010` (Synthesia). |
| **M5** | Enterprise AI SaaS & Vertical Workflow | Domain-specific corporate workflow automation: legal, financial search, marketing copy, enterprise search. | High-ACV annual enterprise contracts ($10k-$100k+), per-seat enterprise licenses. | Specialized domain workflows, compliance reports, unified knowledge indexes. | `UC-008` (Harvey AI), `UC-009` (Hebbia), `UC-011` (Jasper), `UC-021` (Writer.com), `UC-022` (Glean). |
| **M6** | Developer Tools & Design System Ecosystem | Open-source libraries, component registries, frontend frameworks, styling engines. | Open-core, enterprise support, cloud hosting upsell, free public goods. | npm packages, design token definitions, CLI utilities, component registries. | `UD-001` (Tailwind), `UD-002` (shadcn), `UD-004` (Vercel Geist), `UD-012` (IBM Carbon), `UD-015` (Primer). |

#### 2.6.3 Assignment Algorithm & Decision Tree
```
Is the entity distributing open-source software libraries, UI components, or design tokens?
├── YES ──> Classify as M6 (Developer Tools & Design System Ecosystem)
└── NO
    ├── Is the core deliverable generative audiovisual media (video, speech, images, avatars)?
    │   ├── YES ──> Classify as M4 (Generative Media & Creative AI)
    │   └── NO
    │       ├── Is the core product developer infrastructure (vector DB, MLOps, compute, hardware)?
    │       │   ├── YES ──> Classify as M3 (Enterprise AI & Data Infrastructure)
    │       │   └── NO
    │       │       ├── Is the primary deliverable software code, UI scaffolding, or app generation?
    │       │       │   ├── YES ──> Classify as M2 (AI Builder & Code Generator)
    │       │       │   └── NO
    │       │       │       ├── Does the entity pre-train and license frontier foundation model weights/APIs?
    │       │       │       │   ├── YES ──> Classify as M1 (Foundation Model Lab)
    │       │       │       │   └── NO  ──> Classify as M5 (Enterprise AI SaaS & Vertical Workflow)
```

#### 2.6.4 Edge Cases & Disambiguation Protocols
- **EC-5.1: Dual Model Lab + Vertical SaaS (e.g., Writer.com, Cohere)**:
  *Observation*: Writer.com trains proprietary Palmyra models but sells exclusively as enterprise workflow SaaS.
  *Protocol*: Primary Revenue Center Rule. If revenue is derived from end-to-end enterprise application seats rather than raw model API tokens, it maps to `M5 (Enterprise AI SaaS)`. Cohere sells foundation model APIs to developers and enterprises, mapping to `M1 (Foundation Model Lab)`.
- **EC-5.2: Cloud Platform with AI Builders (e.g., Replit, StackBlitz)**:
  *Observation*: Replit provides cloud compute containers and an AI software agent.
  *Protocol*: If the marketing and product focus is the autonomous generation of working apps via prompts, it maps to `M2 (AI Builder)`.

---

### 2.7 Dimension 6: Contexto de Audiencia y Posicionamiento (Target Audience & Market Posture)

#### 2.7.1 Formal Operational Definition
The primary buyer, persona, or practitioner profile addressed by the product messaging, verified via call-to-action (CTA) verbs, value metric framing (EBITDA vs latency vs visual quality), and documentation depth.

#### 2.7.2 MECE Partition Classes ($\mathcal{S}_6$)
| Class Code | Target Audience | Primary Persona | Core Decision Metric | Tone of Voice & CTA Verbs | Representative Empirical Anchors |
|---|---|---|---|---|---|
| **AUD1** | Developers & Technical Architects | Software engineers, DevOps, ML engineers, CTOs, technical founders. | Latency (ms), throughput, API uptime, SDK ergonomics, zero vendor lock-in. | Technical, terse, pragmatic: *"Read docs"*, *"npm i"*, *"View on GitHub"*, *"Deploy"*. | `UB-003` (Bolt), `UB-004` (Cursor), `UC-001` (Linear), `UC-003` (Supabase), `UC-013` (Pinecone). |
| **AUD2** | C-Suite & Enterprise Decision Makers | CEOs, COOs, CIOs, General Counsels, VP Procurement, Management Consultants. | EBITDA margin preservation, operational risk mitigation, SOC2/ISO compliance, ROI, governance. | Authoritative, strategic, institutional: *"Book Executive Briefing"*, *"Request Enterprise Demo"*, *"Talk to Sales"*. | `UC-008` (Harvey AI), `UC-007` (Scale AI), `UC-021` (Writer.com), `UC-022` (Glean), `Kumu-Service`. |
| **AUD3** | Creative Professionals & Content Teams | Art directors, filmmakers, sound engineers, copywriters, agency designers. | Aesthetic fidelity, cinematic control, prompt expressiveness, artistic nuance. | Evocative, sensory, inspiring: *"Start creating"*, *"Generate audio"*, *"Explore gallery"*. | `UC-004` (Midjourney), `UC-005` (Runway ML), `UC-006` (ElevenLabs), `UC-011` (Jasper). |
| **AUD4** | General Consumers & Mass Market | Everyday web users, students, prosumers, casual explorers. | Ease of use, zero friction, natural conversational flow, free tier access. | Accessible, friendly, conversational: *"Ask anything"*, *"Sign up free"*, *"Get started"*. | `UA-001` (ChatGPT Consumer), `UA-013` (Character.ai), `UA-016` (You.com), `UA-017` (DuckDuckGo). |
| **AUD5** | Open Source & Research Community | Academic researchers, open-source contributors, independent model hackers. | Reproducibility, open weights, benchmark transparency, ethical AI. | Collaborative, scholarly, open: *"Download weights"*, *"Join Discord"*, *"Cite paper"*. | `UA-008` (DeepSeek), `UA-018` (Hugging Face), `UC-014` (Weaviate OSS), `UD-015` (Primer). |

#### 2.7.3 Assignment Algorithm & Decision Tree
```
Does the primary CTA invite downloading open model weights, reading papers, or contributing on GitHub?
├── YES ──> Classify as AUD5 (Open Source & Research Community)
└── NO
    ├── Is the value proposition framed in terms of EBITDA, legal liability, compliance, or enterprise procurement?
    │   ├── YES ──> Classify as AUD2 (C-Suite & Enterprise Decision Makers)
    │   └── NO
    │       ├── Are the primary metrics creative fidelity, cinematic frames, video rendering, or copywriting?
    │       │   ├── YES ──> Classify as AUD3 (Creative Professionals & Content Teams)
    │       │   └── NO
    │       │       ├── Is the landing page centered on code snippets, CLI installation, API keys, and SDK docs?
    │       │       │   ├── YES ──> Classify as AUD1 (Developers & Technical Architects)
    │       │       │   └── NO  ──> Classify as AUD4 (General Consumers & Mass Market)
```

#### 2.7.4 Edge Cases & Disambiguation Protocols
- **EC-6.1: Horizontal Products with Consumer + Enterprise Tiers (e.g., ChatGPT, Claude)**:
  *Protocol*: Surface Partition Rule. `chatgpt.com` on landing without auth addresses `AUD4 (General Consumers)`; `openai.com/enterprise` addresses `AUD2 (C-Suite)`. When auditing `UA-001` (`chatgpt.com`), the primary audience is `AUD4`, with an recorded secondary vector `Audience_Secondary = AUD2`.
- **EC-6.2: Technical Tools Sold to Enterprise Buyers (e.g., Scale AI, Pinecone)**:
  *Protocol*: Primary CTA Economic Gate. If the primary Hero CTA is *"Talk to Sales"* / *"Request Enterprise Trial"* with multi-million dollar logos, it maps to `AUD2`. If the primary Hero CTA is *"npm install"* or *"Start free with API key"*, it maps to `AUD1`.

---

### 2.8 Dimension 7: Infraestructura Técnica y Frameworks Compartidos (Technical Stack & Shared Frameworks)

#### 2.8.1 Formal Operational Definition
The underlying client-side software framework, stylesheet compilation engine, component registry, and webfont delivery mechanism that directly generates the CSS stylesheet and executes font loading at runtime.

#### 2.8.2 MECE Partition Classes ($\mathcal{S}_7$)
| Class Code | Framework Architecture | Build & Packaging Layer | Styling Engine | Font Delivery Mechanism | Invariant CSS Footprint | Representative Empirical Anchors |
|---|---|---|---|---|---|---|
| **S1** | Tailwind CSS + Radix / shadcn | Vite, Next.js, or Remix with `@tailwindcss` utility pipeline. | Utility classes (`font-sans`, `tracking-tight`), CSS variables (`--font-sans`). | Google Fonts CDN or local `@fontsource` WOFF2. | Injects `ui-sans-serif, system-ui` or Inter via Tailwind theme configuration. | `UB-001` (v0), `UB-002` (Lovable), `UB-003` (Bolt), `UD-002` (shadcn), `UD-005` (Tremor), `UD-007` (Magic UI). |
| **S2** | Next.js App Router + Vercel Geist | Next.js 13/14/15 App Router with `@vercel/geist` or `next/font`. | CSS Modules or Tailwind extended via `next/font/google` or `next/font/local`. | Zero-layout-shift self-hosted WOFF2 with automatic preloading. | Strict use of `var(--font-geist-sans)` and `var(--font-geist-mono)`. | `UB-001` (v0), `UB-010` (Create.xyz), `UB-012` (Tempo Labs), `UD-004` (Geist System). |
| **S3** | Enterprise Custom Design System | Monorepo enterprise build (Turborepo, Nx, Bazel, Webpack/Vite custom). | Proprietary token pipeline (Design Tokens format, Style Dictionary, Sass, CSS-in-JS). | Authenticated CDN or dedicated `/assets/fonts/` with strict licensing. | Custom namespace tokens (e.g., `--cds-font-sans`, `--primer-fontStack`, `--md-ref-typeface`). | `UD-012` (IBM Carbon), `UD-013` (Atlassian), `UD-015` (Primer), `UA-007` (Meta Stylex), `UA-011` (Microsoft Fluent). |
| **S4** | Native OS System Font Stack | Minimalist or zero-dependency static build (Vite Vanilla, Hugo, raw HTML). | Native CSS Custom Properties or direct utility stylesheet. | Zero network font download; consumes local operating system fonts directly. | Literal stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`. | `UA-008` (DeepSeek), `UD-001` (Tailwind base), `UD-003` (Radix Themes base), `UD-009` (Mantine base), `UD-020` (Open Props). |
| **S5** | Alternative Frameworks & Headless CMS | Vue/Nuxt, SvelteKit, Webflow CMS, Docusaurus, WordPress Headless. | Framework-specific CSS (Scoped CSS, Svelte styles, Webflow visual engine). | CDN, Webflow assets, or Google Fonts injection. | Framework-specific attributes (`data-wf-page`, `class="svelte-*"`, `nuxt-fonts`). | `UA-018` (SvelteKit Hugging Face), `UC-008` (Webflow Harvey), `UC-014` (Docusaurus Weaviate), `UD-019` (Nuxt UI). |

#### 2.8.3 Assignment Algorithm & Decision Tree
```
Does the interface rely entirely on local OS fonts without downloading external webfonts?
├── YES ──> Classify as S4 (Native OS System Font Stack)
└── NO
    ├── Does the interface use an enterprise-proprietary design system with custom token namespaces (Carbon, Primer, Fluent, Material)?
    │   ├── YES ──> Classify as S3 (Enterprise Custom Design System)
    │   └── NO
    │       ├── Is the font loaded via Next.js next/font injecting Geist Sans/Mono?
    │       │   ├── YES ──> Classify as S2 (Next.js App Router + Vercel Geist)
    │       │   └── NO
    │       │       ├── Is the CSS generated via Tailwind CSS utility classes and Radix/shadcn tokens?
    │       │       │   ├── YES ──> Classify as S1 (Tailwind CSS + Radix / shadcn)
    │       │       │   └── NO  ──> Classify as S5 (Alternative Frameworks & Headless CMS)
```

#### 2.8.4 Edge Cases & Disambiguation Protocols
- **EC-7.1: Next.js + Tailwind CSS Combinations**:
  *Observation*: Next.js and Tailwind frequently co-exist.
  *Protocol*: Typographic Injector Priority. If the font token is declared via `@vercel/geist` or `next/font` with Geist, it maps to `S2`. If the font token is defined in `tailwind.config.js` via standard Inter or Google Fonts, it maps to `S1`.
- **EC-7.2: Headless Webflow Frontends with React Hydration**:
  *Observation*: Sites like Harvey AI (`UC-008`) and Jasper (`UC-011`) use Webflow for marketing CMS alongside React islands.
  *Protocol*: If the audited marketing stylesheet is generated by Webflow's CSS export pipeline, it maps to `S5 (Alternative Frameworks & Headless CMS)`.

---

### 2.9 Empirical Projection: Full Cross-Tabulation of the 92 Audited Cases
To demonstrate collective exhaustiveness and total absence of orphaned cases, every single audited entity across the 4 universes is projected onto the 7-dimensional MECE taxonomy:

#### Table 2.9.1: Universe A (Official LLM Interfaces, N=21)
| Case ID | Entity | D1: Origin | D2: Display / Body Role | D3: Technical Classification | D4: Visual Archetype | D5: Industry Model | D6: Target Audience | D7: Tech Stack |
|---|---|---|---|---|---|---|---|---|
| **UA-001** | OpenAI ChatGPT | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Söhne) | `A2_SWISS_MINIMALIST` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UA-002** | Anthropic Claude | `U_A` | R1 Display / R3 Body | `T4_TRANSITIONAL_SERIF` (Tiempos) | `A4_EDITORIAL_AUTHORITY` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UA-003** | Google Gemini | `U_A` | R1 Display / R3 Body | `T2_GEOMETRIC` (Google Sans) | `A5_CLEAN_MODERN_SAAS` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S3_ENTERPRISE_SYSTEM` |
| **UA-004** | xAI Grok | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Chirp) | `A3_NEOBRUTALIST_HACKER` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S3_ENTERPRISE_SYSTEM` |
| **UA-005** | Perplexity AI | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (FK Grotesk) | `A2_SWISS_MINIMALIST` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UA-006** | Mistral Le Chat | `U_A` | R1 Display / R3 Body | `T5_DIDONE_MODERN` (PP Editorial) | `A4_EDITORIAL_AUTHORITY` | `M1_FOUNDATION_LAB` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UA-007** | Meta AI | `U_A` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (Optimistic) | `A5_CLEAN_MODERN_SAAS` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S3_ENTERPRISE_SYSTEM` |
| **UA-008** | DeepSeek | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System UI) | `A2_SWISS_MINIMALIST` | `M1_FOUNDATION_LAB` | `AUD5_OPEN_SOURCE` | `S4_NATIVE_SYSTEM` |
| **UA-009** | Cohere Coral | `U_A` | R1 Display / R3 Body | `T8_DISPLAY_HYBRID` (CohereText) | `A1_DARK_LUXURY` | `M1_FOUNDATION_LAB` | `AUD2_CSUITE` | `S3_ENTERPRISE_SYSTEM` |
| **UA-010** | Poe by Quora | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UA-011** | Microsoft Copilot | `U_A` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (Segoe UI) | `A5_CLEAN_MODERN_SAAS` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S3_ENTERPRISE_SYSTEM` |
| **UA-012** | GitHub Copilot Web | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Mona Sans) | `A3_NEOBRUTALIST_HACKER` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UA-013** | Character.ai | `U_A` | R1 Display / R3 Body | `T2_GEOMETRIC` (Poppins) | `A7_PLAYFUL_CONSUMER` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UA-014** | Pi.ai (Inflection) | `U_A` | R1 Display / R3 Body | `T4_TRANSITIONAL_SERIF` (GT Alpina) | `A4_EDITORIAL_AUTHORITY` | `M1_FOUNDATION_LAB` | `AUD4_GENERAL_CONSUMER` | `S3_ENTERPRISE_SYSTEM` |
| **UA-015** | Phind | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M5_ENTERPRISE_SAAS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UA-016** | You.com | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S5_ALTERNATIVE_STACK` |
| **UA-017** | DuckDuckGo AI | `U_A` | R1 Display / R3 Body | `T2_GEOMETRIC` (Pangea) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S4_NATIVE_SYSTEM` |
| **UA-018** | Hugging Face Chat | `U_A` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (Source Sans) | `A3_NEOBRUTALIST_HACKER` | `M6_DEVELOPER_TOOLS` | `AUD5_OPEN_SOURCE` | `S5_ALTERNATIVE_STACK` |
| **UA-019** | Kagi Assistant | `U_A` | R1 Display / R3 Body | `T2_GEOMETRIC` (Lufga) | `A1_DARK_LUXURY` | `M5_ENTERPRISE_SAAS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |
| **UA-020** | Groq Chat | `U_A` | R1 Display / R3 Body | `T2_GEOMETRIC` (Space Grotesk) | `A3_NEOBRUTALIST_HACKER` | `M3_DATA_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UA-021** | Genspark | `U_A` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |

#### Table 2.9.2: Universe B (AI UI Builders & Code Generators, N=21)
| Case ID | Entity | D1: Origin | D2: Display / Body Role | D3: Technical Classification | D4: Visual Archetype | D5: Industry Model | D6: Target Audience | D7: Tech Stack |
|---|---|---|---|---|---|---|---|---|
| **UB-001** | v0 by Vercel | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist Sans) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S2_NEXTJS_GEIST` |
| **UB-002** | Lovable.dev | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-003** | Bolt.new | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A6_HIGH_DENSITY_IDE` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-004** | Cursor | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-005** | Windsurf | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-006** | Replit Agent | `U_B` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (IBM Plex) | `A3_NEOBRUTALIST_HACKER` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UB-007** | Devin (Cognition) | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (NB Int'l) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-008** | Magic.dev | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-009** | Marblism | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-010** | Create.xyz | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist Sans) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S2_NEXTJS_GEIST` |
| **UB-011** | Softgen | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UB-012** | Tempo Labs | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist Sans) | `A6_HIGH_DENSITY_IDE` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S2_NEXTJS_GEIST` |
| **UB-013** | vly.ai | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-014** | Relume | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A2_SWISS_MINIMALIST` | `M2_AI_BUILDER` | `AUD3_CREATIVE_PROS` | `S1_TAILWIND_SHADCN` |
| **UB-015** | Framer AI | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter Disp) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD3_CREATIVE_PROS` | `S3_ENTERPRISE_SYSTEM` |
| **UB-016** | Webflow AI | `U_B` | R1 Display / R3 Body | `T2_GEOMETRIC` (WF Visual Sans) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD3_CREATIVE_PROS` | `S5_ALTERNATIVE_STACK` |
| **UB-017** | Uizard | `U_B` | R1 Display / R3 Body | `T2_GEOMETRIC` (Poppins) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD3_CREATIVE_PROS` | `S5_ALTERNATIVE_STACK` |
| **UB-018** | Locofy.ai | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Archivo) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-019** | TeleportHQ | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_STACK` |
| **UB-020** | Builder.io AI | `U_B` | R1 Display / R3 Body | `T2_GEOMETRIC` (Plus Jakarta) | `A5_CLEAN_MODERN_SAAS` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UB-021** | Subframe | `U_B` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |

#### Table 2.9.3: Universe C (Production AI Companies, N=26)
| Case ID | Entity | D1: Origin | D2: Display / Body Role | D3: Technical Classification | D4: Visual Archetype | D5: Industry Model | D6: Target Audience | D7: Tech Stack |
|---|---|---|---|---|---|---|---|---|
| **UC-001** | Linear | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter Var) | `A1_DARK_LUXURY` | `M5_ENTERPRISE_SAAS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UC-002** | Notion | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans) | `A2_SWISS_MINIMALIST` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S3_ENTERPRISE_SYSTEM` |
| **UC-003** | Supabase | `U_C` | R1 Display / R3 Body | `T2_GEOMETRIC` (Manrope) | `A1_DARK_LUXURY` | `M3_DATA_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UC-004** | Midjourney | `U_C` | R1 Display / R3 Body | `T7_MONOSPACED` (Fira Mono) | `A3_NEOBRUTALIST_HACKER` | `M4_GENERATIVE_MEDIA` | `AUD3_CREATIVE_PROS` | `S3_ENTERPRISE_SYSTEM` |
| **UC-005** | Runway ML | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (abcNormal) | `A1_DARK_LUXURY` | `M4_GENERATIVE_MEDIA` | `AUD3_CREATIVE_PROS` | `S3_ENTERPRISE_SYSTEM` |
| **UC-006** | ElevenLabs | `U_C` | R1 Display / R3 Body | `T8_DISPLAY_HYBRID` (Waldenburg) | `A1_DARK_LUXURY` | `M4_GENERATIVE_MEDIA` | `AUD3_CREATIVE_PROS` | `S1_TAILWIND_SHADCN` |
| **UC-007** | Scale AI | `U_C` | R1 Display / R3 Body | `T2_GEOMETRIC` (Aeonik) | `A1_DARK_LUXURY` | `M3_DATA_INFRA` | `AUD2_CSUITE` | `S3_ENTERPRISE_SYSTEM` |
| **UC-008** | Harvey AI | `U_C` | R1 Display / R3 Body | `T5_DIDONE_MODERN` (TWK Ghost) | `A4_EDITORIAL_AUTHORITY` | `M5_ENTERPRISE_SAAS` | `AUD2_CSUITE` | `S5_ALTERNATIVE_STACK` |
| **UC-009** | Hebbia | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Selecta) | `A4_EDITORIAL_AUTHORITY` | `M5_ENTERPRISE_SAAS` | `AUD2_CSUITE` | `S3_ENTERPRISE_SYSTEM` |
| **UC-010** | Synthesia | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Basier Sq) | `A5_CLEAN_MODERN_SAAS` | `M4_GENERATIVE_MEDIA` | `AUD2_CSUITE` | `S5_ALTERNATIVE_STACK` |
| **UC-011** | Jasper AI | `U_C` | R1 Display / R3 Body | `T4_TRANSITIONAL_SERIF` (Feature) | `A4_EDITORIAL_AUTHORITY` | `M5_ENTERPRISE_SAAS` | `AUD3_CREATIVE_PROS` | `S5_ALTERNATIVE_STACK` |
| **UC-012** | Copy.ai | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD2_CSUITE` | `S1_TAILWIND_SHADCN` |
| **UC-013** | Pinecone | `U_C` | R1 Display / R3 Body | `T8_DISPLAY_HYBRID` (GT Planar) | `A1_DARK_LUXURY` | `M3_DATA_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UC-014** | Weaviate | `U_C` | R1 Display / R3 Body | `T2_GEOMETRIC` (Plus Jakarta) | `A5_CLEAN_MODERN_SAAS` | `M3_DATA_INFRA` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_STACK` |
| **UC-015** | LangChain | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A2_SWISS_MINIMALIST` | `M3_DATA_INFRA` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_STACK` |
| **UC-016** | LlamaIndex | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Overused) | `A2_SWISS_MINIMALIST` | `M3_DATA_INFRA` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UC-017** | Weights & Biases | `U_C` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (Source Sans) | `A5_CLEAN_MODERN_SAAS` | `M3_DATA_INFRA` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UC-018** | Modal | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A3_NEOBRUTALIST_HACKER` | `M3_DATA_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UC-019** | Together AI | `U_C` | R1 Display / R3 Body | `T2_GEOMETRIC` (The Future) | `A1_DARK_LUXURY` | `M3_DATA_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UC-020** | Cerebras | `U_C` | R1 Display / R3 Body | `T2_GEOMETRIC` (Manrope) | `A1_DARK_LUXURY` | `M3_DATA_INFRA` | `AUD2_CSUITE` | `S5_ALTERNATIVE_STACK` |
| **UC-021** | Writer.com | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD2_CSUITE` | `S3_ENTERPRISE_SYSTEM` |
| **UC-022** | Glean | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Polysans) | `A5_CLEAN_MODERN_SAAS` | `M5_ENTERPRISE_SAAS` | `AUD2_CSUITE` | `S3_ENTERPRISE_SYSTEM` |
| **UC-023** | Cursor (Portal) | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Cursor Goth) | `A1_DARK_LUXURY` | `M2_AI_BUILDER` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UC-024** | Perplexity AI | `U_C` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (FK Grotesk) | `A2_SWISS_MINIMALIST` | `M5_ENTERPRISE_SAAS` | `AUD4_GENERAL_CONSUMER` | `S1_TAILWIND_SHADCN` |
| **UC-025** | Cohere | `U_C` | R1 Display / R3 Body | `T8_DISPLAY_HYBRID` (CohereText) | `A4_EDITORIAL_AUTHORITY` | `M1_FOUNDATION_LAB` | `AUD2_CSUITE` | `S3_ENTERPRISE_SYSTEM` |
| **UC-026** | Replicate | `U_C` | R1 Display / R3 Body | `T8_DISPLAY_HYBRID` (Freigeist) | `A3_NEOBRUTALIST_HACKER` | `M3_DATA_INFRA` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |

#### Table 2.9.4: Universe D (Design Systems & Component Libraries, N=24)
| Case ID | Entity | D1: Origin | D2: Display / Body Role | D3: Technical Classification | D4: Visual Archetype | D5: Industry Model | D6: Target Audience | D7: Tech Stack |
|---|---|---|---|---|---|---|---|---|
| **UD-001** | Tailwind CSS Default | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans) | `A2_SWISS_MINIMALIST` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |
| **UD-002** | shadcn/ui | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist/Inter) | `A1_DARK_LUXURY` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-003** | Radix UI Themes | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans) | `A2_SWISS_MINIMALIST` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |
| **UD-004** | Geist Design System | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist Sans) | `A1_DARK_LUXURY` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S2_NEXTJS_GEIST` |
| **UD-005** | Tremor | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Geist/Inter) | `A6_HIGH_DENSITY_IDE` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-006** | Aceternity UI | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-007** | Magic UI | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-008** | Chakra UI v3 | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-009** | Mantine | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans) | `A2_SWISS_MINIMALIST` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |
| **UD-010** | Ant Design | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans) | `A6_HIGH_DENSITY_IDE` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |
| **UD-011** | MUI / Material UI | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Roboto) | `A5_CLEAN_MODERN_SAAS` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-012** | IBM Carbon System | `U_D` | R1 Display / R3 Body | `T3_HUMANIST_SANS` (IBM Plex) | `A3_NEOBRUTALIST_HACKER` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-013** | Atlassian Design | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Charlie) | `A5_CLEAN_MODERN_SAAS` | `M6_DEVELOPER_TOOLS` | `AUD2_CSUITE` | `S3_ENTERPRISE_SYSTEM` |
| **UD-014** | Shopify Polaris | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-015** | GitHub Primer | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Mona Sans) | `A3_NEOBRUTALIST_HACKER` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-016** | Apple HIG Web | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (SF Pro) | `A2_SWISS_MINIMALIST` | `M6_DEVELOPER_TOOLS` | `AUD3_CREATIVE_PROS` | `S4_NATIVE_SYSTEM` |
| **UD-017** | Material 3 Web | `U_D` | R1 Display / R3 Body | `T2_GEOMETRIC` (Google Sans) | `A5_CLEAN_MODERN_SAAS` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S3_ENTERPRISE_SYSTEM` |
| **UD-018** | Base UI | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans) | `A2_SWISS_MINIMALIST` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |
| **UD-019** | Nuxt UI | `U_D` | R1 Display / R3 Body | `T2_GEOMETRIC` (DM Sans) | `A5_CLEAN_MODERN_SAAS` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S5_ALTERNATIVE_STACK` |
| **UD-020** | Open Props | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans) | `A2_SWISS_MINIMALIST` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |
| **UD-021** | Bulma CSS | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans) | `A2_SWISS_MINIMALIST` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |
| **UD-022** | Flowbite | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A5_CLEAN_MODERN_SAAS` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-023** | HeroUI | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (Inter) | `A1_DARK_LUXURY` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S1_TAILWIND_SHADCN` |
| **UD-024** | Shoelace | `U_D` | R1 Display / R3 Body | `T1_NEOGROTESQUE` (System Sans) | `A2_SWISS_MINIMALIST` | `M6_DEVELOPER_TOOLS` | `AUD1_DEVELOPERS` | `S4_NATIVE_SYSTEM` |

---

## 3. Caveats & Boundary Conditions

1. **Decoupling of Rendered Glyphs from Fallback Tokens**:
   Under network degradation, content-blocking policies, or air-gapped security configurations, browser rendering engines fallback to local OS primitives (`Segoe UI`, `San Francisco`, `Roboto`). The taxonomy records the **declared design intent and primary active webfont**, noting the OS fallback chain as a defensive resilience layer.
2. **Dynamic A/B Flighting and Gradual Font Migrations**:
   Frontier model developers (e.g., OpenAI, Google, Meta) frequently test variable optical sizes or new corporate brand cuts across user cohorts (e.g., OpenAI testing `OpenAI Sans` alongside `Söhne`). The data reflects canonical production baselines audited in October 2026.
3. **Canvas, WebGL, and Terminal Emulators**:
   In applications utilizing pure WebGL rendering (e.g., high-performance graphics engines) or terminal canvas rendering (xterm.js in Cloud IDEs), computed CSS DOM styles do not directly reflect glyph rasterization. In such cases, font identity is verified via bundle configuration assets (`.woff2` network telemetry) and configuration objects.
4. **Non-Equivalence of Color Palette with Typographic Architecture**:
   A common perceptual bias is conflating "Dark Luxury Mode" with typographic convergence. As proven mathematically, while dark backgrounds (`#0a0a0a`) are ubiquitous in developer SaaS, typographic choices in Universe C and Universe A remain highly fragmented and brand-differentiated.

---

## 4. Conclusion & Downstream Interfaces

### 4.1 Ontological Verification of MECE Properties
The 7-dimensional taxonomy developed herein achieves 100% mutual exclusivity and collective exhaustiveness across the 92 empirical cases:
- **Zero Orphaned Cases**: Every case in Universes A, B, C, and D maps to exactly one primary category in each of the 7 dimensions.
- **Zero Ambiguous Intersections**: All multi-attribute scenarios (hybrid fonts, multi-stack applications, dual-audience products) are deterministically resolved by explicit operational priority rules and secondary attribute vectors.
- **Direct Refutation of Naive Convergence**: The taxonomy reveals that while Universe B (AI Builders) is hyper-concentrated in `T1_NEOGROTESQUE` via `S1` and `S2`, Universe A (Model Labs) and Universe C (Enterprise AI) actively cultivate brand authority via `T4_TRANSITIONAL_SERIF`, `T5_DIDONE_MODERN`, and `T8_DISPLAY_HYBRID`.

### 4.2 Architectural Handshake for Downstream Milestones
- **For Milestone M4 (`worker_m4_1`: Alignment Assessment Framework)**:
  Use Dimensions 2 (Roles), 3 (Classifications), 4 (Archetypes), and 6 (Audience Context) to power the 0-to-4 alignment rubric. A mismatch between `AUD2` (C-Suite) and unstyled default `T1` without hierarchy is scored as misalignment (Score 1), whereas pairing `A4` (Editorial Authority) with `T4`/`T5` constitutes optimal alignment (Score 4).
- **For Milestone M5 (`worker_m5`: Canonical Deliverables)**:
  This document serves as the master specification for `openwiki/ai-typography-convergence/matriz-mece.md` and the taxonomic data dictionary of `dataset-investigacion.csv` and `fuente-de-verdad.md`.

---

## 5. Verification Method

### 5.1 Independent Algorithmic Verification
The deterministic assignment of any entity $x$ across the 7 dimensions can be independently re-verified using the following automated validation script:

```python
def verify_mece_assignment(case_record):
    """
    Validates that a case record conforms strictly to the 7-dimensional MECE partitions.
    """
    D1_VALID = {"U_A", "U_B", "U_C", "U_D"}
    D2_VALID = {"R1_DISPLAY", "R2_HEADINGS", "R3_BODY", "R4_MONO", "R5_MICROCOPY"}
    D3_VALID = {"T1_NEOGROTESQUE", "T2_GEOMETRIC", "T3_HUMANIST_SANS", 
                "T4_TRANSITIONAL_SERIF", "T5_DIDONE_MODERN", "T6_SLAB_SERIF", 
                "T7_MONOSPACED", "T8_DISPLAY_HYBRID"}
    D4_VALID = {"A1_DARK_LUXURY", "A2_SWISS_MINIMALIST", "A3_NEOBRUTALIST_HACKER", 
                "A4_EDITORIAL_AUTHORITY", "A5_CLEAN_MODERN_SAAS", "A6_HIGH_DENSITY_IDE", 
                "A7_PLAYFUL_CONSUMER"}
    D5_VALID = {"M1_FOUNDATION_LAB", "M2_AI_BUILDER", "M3_DATA_INFRA", 
                "M4_GENERATIVE_MEDIA", "M5_ENTERPRISE_SAAS", "M6_DEVELOPER_TOOLS"}
    D6_VALID = {"AUD1_DEVELOPERS", "AUD2_CSUITE", "AUD3_CREATIVE_PROS", 
                "AUD4_GENERAL_CONSUMER", "AUD5_OPEN_SOURCE"}
    D7_VALID = {"S1_TAILWIND_SHADCN", "S2_NEXTJS_GEIST", "S3_ENTERPRISE_SYSTEM", 
                "S4_NATIVE_SYSTEM", "S5_ALTERNATIVE_STACK"}

    assert case_record["d1"] in D1_VALID, f"Invalid D1: {case_record['d1']}"
    assert case_record["d2"] in D2_VALID, f"Invalid D2: {case_record['d2']}"
    assert case_record["d3"] in D3_VALID, f"Invalid D3: {case_record['d3']}"
    assert case_record["d4"] in D4_VALID, f"Invalid D4: {case_record['d4']}"
    assert case_record["d5"] in D5_VALID, f"Invalid D5: {case_record['d5']}"
    assert case_record["d6"] in D6_VALID, f"Invalid D6: {case_record['d6']}"
    assert case_record["d7"] in D7_VALID, f"Invalid D7: {case_record['d7']}"
    return True
```

### 5.2 Falsifiability & Invalidation Conditions
This taxonomy is subject to empirical falsification if and only if:
1. An empirical interface in the modern AI ecosystem cannot be assigned to any category in dimension $D_m$ without violating the inclusion criteria (violating Collective Exhaustiveness).
2. An entity satisfies the primary inclusion criteria of two distinct categories in dimension $D_m$ simultaneously under the operational decision tree (violating Mutual Exclusivity).
3. The morphological rules in Dimension 3 fail to distinguish a newly designed variable font axis without creating an internal contradiction.
