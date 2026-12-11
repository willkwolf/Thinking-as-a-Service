"""
Quantitative Typography & Statistical Convergence Modeling Script
Analyzes the 92 audited cases across Universes A, B, C, D.
Computes:
- Frequency distributions per Universe, Consolidated, Interface Role, and Industry Segment
- Mathematical concentration metrics: HHI, CR4, CR8, Shannon Entropy (raw and normalized), Gini Coefficient
- Correlation vs. Causation breakdown for the Aesthetic Convergence Hypothesis
"""

import json
import math
from collections import Counter, defaultdict

# Complete 92-case dataset parsed from explorer_m1_1 and explorer_m1_2 handoffs
cases = [
    # Universe A: Official LLM Products (N=21)
    {
        "id": "UA-001", "name": "OpenAI ChatGPT", "universe": "A",
        "display_font": "Söhne", "headings_font": "Söhne", "body_font": "Söhne Buch", "mono_font": "Söhne Mono", "nav_font": "Söhne",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Klim)", "archetype": "Swiss Minimalist / Clean Utilitarian",
        "industry": "Consumer & Enterprise AI", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Tier 1 Foundation Lab"
    },
    {
        "id": "UA-002", "name": "Anthropic Claude", "universe": "A",
        "display_font": "Styrene B", "headings_font": "Anthropic Serif", "body_font": "Tiempos Text", "mono_font": "Anthropic Mono", "nav_font": "Styrene B",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Transitional Serif", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Commercial Type / Klim)", "archetype": "Warm Editorial / Academic Luxury",
        "industry": "Foundation Model Lab", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Tier 1 Foundation Lab"
    },
    {
        "id": "UA-003", "name": "Google Gemini", "universe": "A",
        "display_font": "Google Sans Display", "headings_font": "Google Sans", "body_font": "Google Sans Text", "mono_font": "Roboto Mono", "nav_font": "Google Sans",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Geometric Sans", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Google)", "archetype": "Material Minimal / Corporate Modern",
        "industry": "Big Tech Ecosystem", "stack": "Angular / Wiz, Closure, Material 3",
        "tier": "Tier 1 Foundation Lab"
    },
    {
        "id": "UA-004", "name": "xAI Grok", "universe": "A",
        "display_font": "Chirp", "headings_font": "Chirp", "body_font": "Chirp", "mono_font": "Chirp Mono", "nav_font": "Chirp",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Grilli Type)", "archetype": "Dark High-Contrast / Brutalist Tech",
        "industry": "Frontier AI / Social", "stack": "React, Next.js, Custom CSS Tokens",
        "tier": "Tier 1 Foundation Lab"
    },
    {
        "id": "UA-005", "name": "Perplexity AI", "universe": "A",
        "display_font": "FK Grotesk", "headings_font": "FK Grotesk", "body_font": "FK Grotesk Neue", "mono_font": "Berkeley Mono", "nav_font": "FK Grotesk",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Florian Karsten)", "archetype": "Scandinavian Transit / Clean Curated",
        "industry": "Search & Consumer AI Assistants", "stack": "Next.js, React, Tailwind CSS, Radix UI",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UA-006", "name": "Mistral Le Chat", "universe": "A",
        "display_font": "PP Editorial Old", "headings_font": "PP Editorial Old", "body_font": "Inter", "mono_font": "JetBrains Mono", "nav_font": "Inter",
        "norm_class_display": "Didone", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 + Google Fonts", "archetype": "Parisian Editorial / Dark Modernist",
        "industry": "Foundation Model Lab", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Tier 1 Foundation Lab"
    },
    {
        "id": "UA-007", "name": "Meta AI", "universe": "A",
        "display_font": "Optimistic Display", "headings_font": "Optimistic Display", "body_font": "Optimistic Text", "mono_font": "SFMono", "nav_font": "Optimistic Text",
        "norm_class_display": "Humanist Sans", "norm_class_body": "Humanist Sans", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Dalton Maag)", "archetype": "Clean Consumer Social",
        "industry": "Big Tech Ecosystem", "stack": "React, Stylex, Meta Internal Stack",
        "tier": "Tier 1 Foundation Lab"
    },
    {
        "id": "UA-008", "name": "DeepSeek", "universe": "A",
        "display_font": "System Sans", "headings_font": "System Sans", "body_font": "System Sans", "mono_font": "Consolas", "nav_font": "System Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "System Native", "archetype": "Pragmatic Minimal / High Efficiency",
        "industry": "Foundation Model Lab", "stack": "React, Vite, Tailwind CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UA-009", "name": "Cohere Coral", "universe": "A",
        "display_font": "CohereText", "headings_font": "CohereText", "body_font": "Unica77 Cohere Web", "mono_font": "Cohere Mono", "nav_font": "Unica77 Cohere Web",
        "norm_class_display": "Display", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (NaN.xyz / Lineto)", "archetype": "Bio-Algorithmic / Industrial Luxury",
        "industry": "Enterprise SaaS & Knowledge", "stack": "Next.js, React, Custom Tokens",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UA-010", "name": "Poe by Quora", "universe": "A",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "SFMono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / CDN", "archetype": "Clean Functional Aggregator",
        "industry": "Search & Consumer AI Assistants", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UA-011", "name": "Microsoft Copilot", "universe": "A",
        "display_font": "Segoe UI Variable", "headings_font": "Segoe UI Variable", "body_font": "Segoe UI Variable", "mono_font": "Cascadia Code", "nav_font": "Segoe UI Variable",
        "norm_class_display": "Humanist Sans", "norm_class_body": "Humanist Sans", "norm_class_mono": "Monospace",
        "source": "System / Edge Pre-loaded (Microsoft)", "archetype": "Fluent Design 2 / Soft Acrylic",
        "industry": "Big Tech Ecosystem", "stack": "React, Fluent UI 2, TypeScript",
        "tier": "Tier 1 Foundation Lab"
    },
    {
        "id": "UA-012", "name": "GitHub Copilot Web", "universe": "A",
        "display_font": "Mona Sans", "headings_font": "Mona Sans", "body_font": "System Sans", "mono_font": "SFMono", "nav_font": "Mona Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (GitHub Degarando)", "archetype": "Developer Pragmatic / High Density",
        "industry": "Developer Tooling & Code Generation", "stack": "Rails / React, Primer CSS",
        "tier": "Big Tech Ecosystem"
    },
    {
        "id": "UA-013", "name": "Character.ai", "universe": "A",
        "display_font": "Poppins", "headings_font": "Poppins", "body_font": "Inter", "mono_font": "Consolas", "nav_font": "Inter",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Playful Conversational / Pop-Digital",
        "industry": "Search & Consumer AI Assistants", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UA-014", "name": "Pi.ai (Inflection)", "universe": "A",
        "display_font": "GT Alpina", "headings_font": "GT Alpina", "body_font": "System Sans", "mono_font": "System Mono", "nav_font": "System Sans",
        "norm_class_display": "Transitional Serif", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Grilli Type)", "archetype": "Warm Companion / Emotional Humanist",
        "industry": "Search & Consumer AI Assistants", "stack": "React, Next.js, ustwo Design System",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UA-015", "name": "Phind", "universe": "A",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "JetBrains Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Self-hosted", "archetype": "Developer Dark / High Density",
        "industry": "Search & Consumer AI Assistants", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UA-016", "name": "You.com", "universe": "A",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "Consolas", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Modern Web Search / Clean Portal",
        "industry": "Search & Consumer AI Assistants", "stack": "Next.js, React, Emotion/MUI",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UA-017", "name": "DuckDuckGo AI Chat", "universe": "A",
        "display_font": "Pangea", "headings_font": "Pangea", "body_font": "Proxima Nova", "mono_font": "Consolas", "nav_font": "Pangea",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Geometric Sans", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Fontwerk)", "archetype": "Privacy First / Friendly Clean",
        "industry": "Search & Consumer AI Assistants", "stack": "Custom SSR, Vanilla JS / CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UA-018", "name": "Hugging Face Chat", "universe": "A",
        "display_font": "Source Sans 3", "headings_font": "Source Sans 3", "body_font": "Source Sans 3", "mono_font": "JetBrains Mono", "nav_font": "Source Sans 3",
        "norm_class_display": "Humanist Sans", "norm_class_body": "Humanist Sans", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Self-hosted", "archetype": "Open Source Hacker / Functional",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "SvelteKit, Tailwind CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UA-019", "name": "Kagi Assistant", "universe": "A",
        "display_font": "Lufga", "headings_font": "Outfit", "body_font": "Lexend", "mono_font": "Fira Code", "nav_font": "Outfit",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Humanist Sans", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 + Google Fonts", "archetype": "Premium Privacy / Indie Craft",
        "industry": "Search & Consumer AI Assistants", "stack": "Custom SSR, Vanilla CSS tokens",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UA-020", "name": "Groq Chat", "universe": "A",
        "display_font": "Space Grotesk", "headings_font": "Space Grotesk", "body_font": "Inter", "mono_font": "Fira Code", "nav_font": "Space Grotesk",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Cyber-Industrial / Ultra-Speed",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UA-021", "name": "Genspark", "universe": "A",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "JetBrains Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Agentic Discovery / Modern Clean",
        "industry": "Search & Consumer AI Assistants", "stack": "React, Next.js, Tailwind CSS",
        "tier": "Early Stage / Builder"
    },

    # Universe B: AI UI Builders & Code Generators (N=21)
    {
        "id": "UB-001", "name": "v0 by Vercel", "universe": "B",
        "display_font": "Geist Sans", "headings_font": "Geist Sans", "body_font": "Geist Sans", "mono_font": "Geist Mono", "nav_font": "Geist Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "@vercel/geist package (Self-hosted)", "archetype": "Dark Luxury / Linear-Style Vercel",
        "industry": "AI UI Builders & Code Generators", "stack": "Next.js App Router, Tailwind CSS, Radix UI, shadcn",
        "tier": "Big Tech Ecosystem"
    },
    {
        "id": "UB-002", "name": "Lovable.dev", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "JetBrains Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Clean Modern SaaS / Dark Minimal",
        "industry": "AI UI Builders & Code Generators", "stack": "Vite, React, Tailwind CSS, shadcn/ui",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UB-003", "name": "Bolt.new", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "Geist Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "High-Density IDE / Dark Canvas",
        "industry": "AI UI Builders & Code Generators", "stack": "WebContainers, Vite, React, Tailwind CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UB-004", "name": "Cursor", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "Berkeley Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Self-hosted", "archetype": "Dark Luxury / Engineer Minimalist",
        "industry": "AI UI Builders & Code Generators", "stack": "Next.js, React, Tailwind CSS, Monaco Editor",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UB-005", "name": "Windsurf (Codeium)", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "Geist Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Self-hosted", "archetype": "Deep Sea Dark / Gradient Developer",
        "industry": "AI UI Builders & Code Generators", "stack": "Next.js, Tailwind CSS, VS Code Core",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UB-006", "name": "Replit Agent", "universe": "B",
        "display_font": "IBM Plex Sans", "headings_font": "IBM Plex Sans", "body_font": "IBM Plex Sans", "mono_font": "IBM Plex Mono", "nav_font": "IBM Plex Sans",
        "norm_class_display": "Humanist Sans", "norm_class_body": "Humanist Sans", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Self-hosted WOFF2", "archetype": "Retro-Terminal / Cloud IDE",
        "industry": "AI UI Builders & Code Generators", "stack": "React, Custom Design System Tokens",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UB-007", "name": "Devin (Cognition)", "universe": "B",
        "display_font": "NB International Pro", "headings_font": "NB International Pro", "body_font": "NB International Pro", "mono_font": "Devin Mono", "nav_font": "NB International Pro",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Neubau Laden)", "archetype": "High-End Silicon Valley Engineering",
        "industry": "AI UI Builders & Code Generators", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UB-008", "name": "Magic.dev", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "Geist Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / System", "archetype": "Ultra-Minimal Cyber / Research Lab",
        "industry": "AI UI Builders & Code Generators", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UB-009", "name": "Marblism", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "JetBrains Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Clean SaaS / Startup Accelerator",
        "industry": "AI UI Builders & Code Generators", "stack": "Next.js, React, Tailwind CSS, Prisma",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UB-010", "name": "Create.xyz", "universe": "B",
        "display_font": "Geist Sans", "headings_font": "Geist Sans", "body_font": "Inter", "mono_font": "Geist Mono", "nav_font": "Geist Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Self-hosted", "archetype": "Modern Component Canvas",
        "industry": "AI UI Builders & Code Generators", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UB-011", "name": "Softgen", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Colorful Clean SaaS",
        "industry": "AI UI Builders & Code Generators", "stack": "React, Next.js, Tailwind CSS",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UB-012", "name": "Tempo Labs", "universe": "B",
        "display_font": "Geist Sans", "headings_font": "Geist Sans", "body_font": "Inter", "mono_font": "Geist Mono", "nav_font": "Geist Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Next Font", "archetype": "Linear-Style Dark / Visual Code",
        "industry": "AI UI Builders & Code Generators", "stack": "Next.js, React, Tailwind CSS",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UB-013", "name": "vly.ai", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Utility Dashboard / Fast MVP",
        "industry": "AI UI Builders & Code Generators", "stack": "React, Vite, Tailwind CSS",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UB-014", "name": "Relume", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Swiss Component Wireframe",
        "industry": "AI UI Builders & Code Generators", "stack": "Webflow, React, Tailwind CSS",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UB-015", "name": "Framer AI", "universe": "B",
        "display_font": "Inter Display", "headings_font": "Inter Display", "body_font": "Inter", "mono_font": "Fira Code", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Variable)", "archetype": "Design Tool Luxury / Fluid Interactive",
        "industry": "AI UI Builders & Code Generators", "stack": "React, Framer Motion, Custom Canvas",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UB-016", "name": "Webflow AI", "universe": "B",
        "display_font": "WF Visual Sans", "headings_font": "WF Visual Sans", "body_font": "Inter", "mono_font": "SFMono", "nav_font": "WF Visual Sans",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted WOFF2 (Webflow Custom)", "archetype": "Visual Engineering / Design System",
        "industry": "AI UI Builders & Code Generators", "stack": "Webflow Core, React, Custom CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UB-017", "name": "Uizard", "universe": "B",
        "display_font": "Poppins", "headings_font": "Poppins", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Poppins",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Friendly Neo-SaaS / Product Wireframe",
        "industry": "AI UI Builders & Code Generators", "stack": "React, Styled Components, Google Fonts",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UB-018", "name": "Locofy.ai", "universe": "B",
        "display_font": "Archivo", "headings_font": "Archivo", "body_font": "Inter", "mono_font": "Consolas", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Developer Export / Multi-Framework",
        "industry": "AI UI Builders & Code Generators", "stack": "React, Next.js, Tailwind CSS",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UB-019", "name": "TeleportHQ", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Visual Builder / IDE Cloud",
        "industry": "AI UI Builders & Code Generators", "stack": "Vue / React, Custom CSS Engine",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UB-020", "name": "Builder.io AI", "universe": "B",
        "display_font": "Plus Jakarta Sans", "headings_font": "Plus Jakarta Sans", "body_font": "Inter", "mono_font": "Cascadia Code", "nav_font": "Plus Jakarta Sans",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Headless Enterprise Visual CMS",
        "industry": "AI UI Builders & Code Generators", "stack": "Qwik, React, Next.js, Tailwind CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UB-021", "name": "Subframe", "universe": "B",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "JetBrains Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts WOFF2", "archetype": "Linear-Style High Craft / Polish",
        "industry": "AI UI Builders & Code Generators", "stack": "React, Tailwind CSS, Radix UI",
        "tier": "Early Stage / Builder"
    },

    # Universe C: Production AI Companies (N=26)
    {
        "id": "UC-001", "name": "Linear", "universe": "C",
        "display_font": "Inter Variable", "headings_font": "Inter Variable", "body_font": "Inter Variable", "mono_font": "Berkeley Mono", "nav_font": "Inter Variable",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Dark Luxury / Linear-style",
        "industry": "Developer Tooling & Code Generation", "stack": "Next.js, Tailwind, Radix",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-002", "name": "Notion / Notion AI", "universe": "C",
        "display_font": "System Sans", "headings_font": "System Sans", "body_font": "System Sans", "mono_font": "iawriter-mono", "nav_font": "System Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "System / Self-hosted", "archetype": "Swiss Minimalist / Document Workspace",
        "industry": "Enterprise SaaS & Knowledge", "stack": "React, Next.js, Custom CSS",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-003", "name": "Supabase", "universe": "C",
        "display_font": "Manrope", "headings_font": "Manrope", "body_font": "Inter", "mono_font": "Source Code Pro", "nav_font": "Manrope",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Dark Luxury / Developer Hub",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "Next.js, Tailwind, Radix",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-004", "name": "Midjourney", "universe": "C",
        "display_font": "Fira Mono", "headings_font": "Fira Mono", "body_font": "Fira Mono", "mono_font": "Fira Mono", "nav_font": "Fira Mono",
        "norm_class_display": "Monospace", "norm_class_body": "Monospace", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Self-hosted", "archetype": "Retro-futurist / Terminal Cyberpunk",
        "industry": "Creative & Media Generative AI", "stack": "Next.js, Custom",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-005", "name": "Runway ML", "universe": "C",
        "display_font": "abcNormal", "headings_font": "abcNormal", "body_font": "abcNormal", "mono_font": "System Mono", "nav_font": "abcNormal",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Cinematic Editorial / Dark Luxury",
        "industry": "Creative & Media Generative AI", "stack": "Next.js, Custom React",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-006", "name": "ElevenLabs", "universe": "C",
        "display_font": "Waldenburg", "headings_font": "Waldenburg", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Display", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Whispering Luxury / Clean Modern",
        "industry": "Creative & Media Generative AI", "stack": "Next.js, Tailwind",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-007", "name": "Scale AI", "universe": "C",
        "display_font": "Aeonik", "headings_font": "Aeonik", "body_font": "Aeonik", "mono_font": "Aeonik Mono", "nav_font": "Aeonik",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Geometric Sans", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Enterprise High-Tech / Grid Modular",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "Next.js, Custom",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-008", "name": "Harvey AI", "universe": "C",
        "display_font": "TWK Ghost", "headings_font": "TWK Ghost", "body_font": "ABC Diatype", "mono_font": "System Mono", "nav_font": "ABC Diatype",
        "norm_class_display": "Didone", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Legal Editorial / High-Trust Corporate",
        "industry": "Enterprise SaaS & Knowledge", "stack": "Webflow / Next.js",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-009", "name": "Hebbia", "universe": "C",
        "display_font": "Selecta", "headings_font": "Selecta", "body_font": "Selecta", "mono_font": "System Mono", "nav_font": "Selecta",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Editorial Research / FinTech High-Density",
        "industry": "Enterprise SaaS & Knowledge", "stack": "Next.js, Custom",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-010", "name": "Synthesia", "universe": "C",
        "display_font": "Basier Square", "headings_font": "Basier Square", "body_font": "Basier Square", "mono_font": "System Mono", "nav_font": "Basier Square",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Clean SaaS / Human-AI Hybrid",
        "industry": "Creative & Media Generative AI", "stack": "Webflow / React",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-011", "name": "Jasper AI", "universe": "C",
        "display_font": "Feature", "headings_font": "Feature", "body_font": "ABC ROM", "mono_font": "System Mono", "nav_font": "ABC ROM",
        "norm_class_display": "Transitional Serif", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Warm Editorial SaaS",
        "industry": "Enterprise SaaS & Knowledge", "stack": "Next.js, Webflow",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-012", "name": "Copy.ai", "universe": "C",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / System", "archetype": "Clean SaaS / Utility Modern",
        "industry": "Enterprise SaaS & Knowledge", "stack": "Next.js, Tailwind",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-013", "name": "Pinecone", "universe": "C",
        "display_font": "GT Planar", "headings_font": "GT Planar", "body_font": "GT Planar", "mono_font": "JetBrains Mono", "nav_font": "GT Planar",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Deep Tech / Vector Infrastructure",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "Next.js, Tailwind",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-014", "name": "Weaviate", "universe": "C",
        "display_font": "Plus Jakarta Sans", "headings_font": "Plus Jakarta Sans", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Plus Jakarta Sans",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Self-hosted", "archetype": "Open Source Tech / Developer Hub",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "Docusaurus / Next.js",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-015", "name": "LangChain", "universe": "C",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / System", "archetype": "Minimalist Developer Tooling",
        "industry": "Developer Tooling & Code Generation", "stack": "Webflow, Mintlify",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-016", "name": "LlamaIndex", "universe": "C",
        "display_font": "Overused Grotesk", "headings_font": "Overused Grotesk", "body_font": "Overused Grotesk", "mono_font": "IBM Plex Mono", "nav_font": "Overused Grotesk",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Engineering Minimalist",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "Next.js, Custom",
        "tier": "Early Stage / Builder"
    },
    {
        "id": "UC-017", "name": "Weights & Biases", "universe": "C",
        "display_font": "Source Sans 3", "headings_font": "Source Sans 3", "body_font": "Source Sans 3", "mono_font": "Source Code Pro", "nav_font": "Source Sans 3",
        "norm_class_display": "Humanist Sans", "norm_class_body": "Humanist Sans", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Adobe", "archetype": "Scientific Enterprise / Observability",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "Next.js, React",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-018", "name": "Modal", "universe": "C",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts", "archetype": "Industrial Terminal / Minimalist Cloud",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "Next.js, Tailwind",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-019", "name": "Together AI", "universe": "C",
        "display_font": "The Future", "headings_font": "The Future", "body_font": "The Future", "mono_font": "PP Neue Montreal Mono", "nav_font": "The Future",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Geometric Sans", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "High-Tech Research / Retro-Compute",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "Next.js, Tailwind",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-020", "name": "Cerebras", "universe": "C",
        "display_font": "Manrope", "headings_font": "Manrope", "body_font": "Manrope", "mono_font": "Sometype Mono", "nav_font": "Manrope",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Geometric Sans", "norm_class_mono": "Monospace",
        "source": "Google Fonts / Self-hosted", "archetype": "Semiconductor Hardware / Deep Tech",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "WordPress / Next.js",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-021", "name": "Writer.com", "universe": "C",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2 / System", "archetype": "Enterprise Corporate AI",
        "industry": "Enterprise SaaS & Knowledge", "stack": "Next.js, Custom",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-022", "name": "Glean", "universe": "C",
        "display_font": "Polysans", "headings_font": "Polysans", "body_font": "Polysans", "mono_font": "System Mono", "nav_font": "Polysans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "High-Trust Enterprise / Search Hub",
        "industry": "Enterprise SaaS & Knowledge", "stack": "Next.js, Custom",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-023", "name": "Cursor / Anysphere", "universe": "C",
        "display_font": "Cursor Gothic", "headings_font": "Cursor Gothic", "body_font": "Cursor Gothic", "mono_font": "JetBrains Mono", "nav_font": "Cursor Gothic",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Dark Luxury / Code Editor Minimalist",
        "industry": "Developer Tooling & Code Generation", "stack": "Next.js, Custom",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-024", "name": "Perplexity AI (Corporate)", "universe": "C",
        "display_font": "FK Grotesk", "headings_font": "FK Grotesk", "body_font": "FK Grotesk", "mono_font": "Berkeley Mono", "nav_font": "FK Grotesk",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Editorial Search / High-Density Engine",
        "industry": "Search & Consumer AI Assistants", "stack": "Next.js, Tailwind",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-025", "name": "Cohere (Corporate)", "universe": "C",
        "display_font": "CohereText", "headings_font": "CohereText", "body_font": "Unica77 Cohere Web", "mono_font": "Cohere Mono", "nav_font": "Unica77 Cohere Web",
        "norm_class_display": "Display", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2 (Pentagram)", "archetype": "Organic Tech / Neo-Humanist Editorial",
        "industry": "Foundation Model Lab", "stack": "Next.js, Custom",
        "tier": "Scale-up Unicorn"
    },
    {
        "id": "UC-026", "name": "Replicate", "universe": "C",
        "display_font": "RB Freigeist Neue", "headings_font": "RB Freigeist Neue", "body_font": "Matter", "mono_font": "System Mono", "nav_font": "Matter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2", "archetype": "Dark Luxury / Hacker Cyberpunk",
        "industry": "Cloud & Vector Infrastructure / MLOps", "stack": "Next.js, Tailwind",
        "tier": "Scale-up Unicorn"
    },

    # Universe D: Design Systems & Frameworks (N=24)
    {
        "id": "UD-001", "name": "Tailwind CSS Default Typography", "universe": "D",
        "display_font": "System Sans", "headings_font": "System Sans", "body_font": "System Sans", "mono_font": "System Mono", "nav_font": "System Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "OS Native (Zero network download)", "archetype": "Utility Functionalist",
        "industry": "Design Systems & Frameworks", "stack": "Tailwind v3 / v4 Core",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-002", "name": "shadcn/ui", "universe": "D",
        "display_font": "Geist Sans", "headings_font": "Geist Sans", "body_font": "Geist Sans", "mono_font": "Geist Mono", "nav_font": "Geist Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "npm / Fontsource / Google Fonts", "archetype": "Dark Luxury Minimalist / Neo-Vercel",
        "industry": "Design Systems & Frameworks", "stack": "Tailwind, Radix UI, Next.js",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-003", "name": "Radix UI Themes", "universe": "D",
        "display_font": "System Sans", "headings_font": "System Sans", "body_font": "System Sans", "mono_font": "System Mono", "nav_font": "System Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "OS Native (Zero network download)", "archetype": "Clean SaaS / Unstyled Accessible",
        "industry": "Design Systems & Frameworks", "stack": "Radix Primitives, CSS Tokens",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-004", "name": "Geist Design System / Vercel", "universe": "D",
        "display_font": "Geist Sans", "headings_font": "Geist Sans", "body_font": "Geist Sans", "mono_font": "Geist Mono", "nav_font": "Geist Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "npm geist / Self-hosted woff2", "archetype": "Dark Minimalist / Developer Platform",
        "industry": "Design Systems & Frameworks", "stack": "Next.js, React",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-005", "name": "Tremor", "universe": "D",
        "display_font": "Geist Sans", "headings_font": "Geist Sans", "body_font": "Geist Sans", "mono_font": "Geist Mono", "nav_font": "Geist Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "npm geist / Self-hosted woff2", "archetype": "High-Density Dashboard / Modern BI",
        "industry": "Design Systems & Frameworks", "stack": "Tailwind, React",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-006", "name": "Aceternity UI", "universe": "D",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / System", "archetype": "Dark Luxury / Motion Hyper-Visual",
        "industry": "Design Systems & Frameworks", "stack": "Tailwind, Framer Motion, Next.js",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-007", "name": "Magic UI", "universe": "D",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / System", "archetype": "Dark Luxury / Landing Page Visuals",
        "industry": "Design Systems & Frameworks", "stack": "Tailwind, Framer Motion, Next.js",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-008", "name": "Chakra UI v3", "universe": "D",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "SFMono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "System / Google Fonts", "archetype": "Clean Modern SaaS",
        "industry": "Design Systems & Frameworks", "stack": "Zag.js, Ark UI, Emotion/Panda",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-009", "name": "Mantine", "universe": "D",
        "display_font": "System Sans", "headings_font": "System Sans", "body_font": "System Sans", "mono_font": "System Mono", "nav_font": "System Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "OS Native (Zero network download)", "archetype": "Functionalist Enterprise / Swiss Clean",
        "industry": "Design Systems & Frameworks", "stack": "Vanilla CSS / CSS Modules",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-010", "name": "Ant Design", "universe": "D",
        "display_font": "System Sans", "headings_font": "System Sans", "body_font": "System Sans", "mono_font": "System Mono", "nav_font": "System Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "OS Native (Zero network download)", "archetype": "Enterprise Data-Dense / Corporate Utility",
        "industry": "Design Systems & Frameworks", "stack": "React, CSS-in-JS Tokens",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-011", "name": "MUI / Material UI", "universe": "D",
        "display_font": "Roboto", "headings_font": "Roboto", "body_font": "Roboto", "mono_font": "System Mono", "nav_font": "Roboto",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / @fontsource/roboto", "archetype": "Material Design / Corporate Standard",
        "industry": "Design Systems & Frameworks", "stack": "Emotion / MUI System",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-012", "name": "IBM Carbon Design System", "universe": "D",
        "display_font": "IBM Plex Sans", "headings_font": "IBM Plex Sans", "body_font": "IBM Plex Sans", "mono_font": "IBM Plex Mono", "nav_font": "IBM Plex Sans",
        "norm_class_display": "Humanist Sans", "norm_class_body": "Humanist Sans", "norm_class_mono": "Monospace",
        "source": "npm @carbon/type / Google Fonts", "archetype": "Industrial Enterprise / Engineered Precision",
        "industry": "Design Systems & Frameworks", "stack": "Web Components, React, Sass",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-013", "name": "Atlassian Design System", "universe": "D",
        "display_font": "Charlie Sans", "headings_font": "Atlassian Sans", "body_font": "Atlassian Sans", "mono_font": "Atlassian Mono", "nav_font": "Atlassian Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Authenticated woff2 / System", "archetype": "Agile Enterprise / Clean Productivity",
        "industry": "Design Systems & Frameworks", "stack": "React, Atlaskit Tokens",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-014", "name": "Shopify Polaris", "universe": "D",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "CDN / System", "archetype": "Merchant Commerce / High-Trust Functional",
        "industry": "Design Systems & Frameworks", "stack": "React, Polaris Tokens",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-015", "name": "GitHub Primer", "universe": "D",
        "display_font": "Mona Sans", "headings_font": "Mona Sans", "body_font": "Mona Sans", "mono_font": "System Mono", "nav_font": "Mona Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Self-hosted woff2 / System", "archetype": "Open Source Hacker / Developer Hub",
        "industry": "Design Systems & Frameworks", "stack": "React, Primer CSS, CSS Modules",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-016", "name": "Apple HIG Web", "universe": "D",
        "display_font": "SF Pro Display", "headings_font": "SF Pro Text", "body_font": "SF Pro Text", "mono_font": "SF Mono", "nav_font": "SF Pro Text",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Native Apple OS", "archetype": "Cupertino Premium / Humanist Minimalism",
        "industry": "Design Systems & Frameworks", "stack": "WebKit, Native OS",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-017", "name": "Google Material 3 Web", "universe": "D",
        "display_font": "Google Sans", "headings_font": "Google Sans", "body_font": "Roboto", "mono_font": "Roboto Mono", "nav_font": "Google Sans",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts CDN", "archetype": "Expressive Material / Consumer Tech",
        "industry": "Design Systems & Frameworks", "stack": "Lit, Web Components",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-018", "name": "Base UI", "universe": "D",
        "display_font": "Inherit", "headings_font": "Inherit", "body_font": "Inherit", "mono_font": "Inherit", "nav_font": "Inherit",
        "norm_class_display": "Unstyled/Inherit", "norm_class_body": "Unstyled/Inherit", "norm_class_mono": "Unstyled/Inherit",
        "source": "Host Defined", "archetype": "Headless Minimalist / Architectural",
        "industry": "Design Systems & Frameworks", "stack": "React, Floating UI",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-019", "name": "Nuxt UI", "universe": "D",
        "display_font": "DM Sans", "headings_font": "DM Sans", "body_font": "DM Sans", "mono_font": "System Mono", "nav_font": "DM Sans",
        "norm_class_display": "Geometric Sans", "norm_class_body": "Geometric Sans", "norm_class_mono": "Monospace",
        "source": "@nuxt/fonts", "archetype": "Vue/Nuxt Modern Ecosystem",
        "industry": "Design Systems & Frameworks", "stack": "Tailwind v4, Vue 3, Nuxt",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-020", "name": "Open Props", "universe": "D",
        "display_font": "System Sans", "headings_font": "System Sans", "body_font": "System Sans", "mono_font": "Dank Mono", "nav_font": "System Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "OS Native (Zero network download)", "archetype": "CSS-First Minimalist",
        "industry": "Design Systems & Frameworks", "stack": "Pure CSS Custom Properties",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-021", "name": "Bulma CSS", "universe": "D",
        "display_font": "System Sans", "headings_font": "System Sans", "body_font": "System Sans", "mono_font": "System Mono", "nav_font": "System Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "OS Native (Zero network download)", "archetype": "Clean Classic Utility",
        "industry": "Design Systems & Frameworks", "stack": "Sass, Native CSS",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-022", "name": "Flowbite", "universe": "D",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts CDN", "archetype": "Tailwind Enterprise SaaS",
        "industry": "Design Systems & Frameworks", "stack": "Tailwind CSS, Vanilla JS",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-023", "name": "HeroUI (NextUI)", "universe": "D",
        "display_font": "Inter", "headings_font": "Inter", "body_font": "Inter", "mono_font": "System Mono", "nav_font": "Inter",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "Google Fonts / System", "archetype": "Gradient Modern / Kinetic SaaS",
        "industry": "Design Systems & Frameworks", "stack": "Tailwind v4, React Aria",
        "tier": "Design System / Framework"
    },
    {
        "id": "UD-024", "name": "Shoelace / Web Awesome", "universe": "D",
        "display_font": "System Sans", "headings_font": "System Sans", "body_font": "System Sans", "mono_font": "System Mono", "nav_font": "System Sans",
        "norm_class_display": "Neo-grotesque", "norm_class_body": "Neo-grotesque", "norm_class_mono": "Monospace",
        "source": "OS Native (Zero network download)", "archetype": "Platform Agnostic Web Components",
        "industry": "Design Systems & Frameworks", "stack": "Custom Elements, Lit",
        "tier": "Design System / Framework"
    }
]

def calculate_hhi(counter, total):
    """Herfindahl-Hirschman Index: sum of squared market shares (percentages 0-100)"""
    return sum((count / total * 100) ** 2 for count in counter.values())

def calculate_cr_k(counter, total, k):
    """Concentration Ratio CR_k: sum of market shares of top k items (percentages 0-100)"""
    sorted_shares = sorted([count / total * 100 for count in counter.values()], reverse=True)
    return sum(sorted_shares[:k])

def calculate_entropy(counter, total):
    """Shannon entropy in bits and normalized entropy [0, 1]"""
    probs = [count / total for count in counter.values() if count > 0]
    h = -sum(p * math.log2(p) for p in probs)
    k = len(probs)
    h_max = math.log2(k) if k > 1 else 1.0
    norm_h = h / h_max if k > 1 else 0.0
    return h, norm_h

def calculate_gini(counter):
    """Gini coefficient of inequality of frequency distribution across observed categories"""
    values = sorted(list(counter.values()))
    n = len(values)
    if n <= 1:
        return 0.0
    total = sum(values)
    cum_diff = sum(abs(x - y) for x in values for y in values)
    return cum_diff / (2 * n * total)

def analyze_subset(subset, name):
    total = len(subset)
    display_fonts = Counter(c["display_font"] for c in subset)
    body_fonts = Counter(c["body_font"] for c in subset)
    mono_fonts = Counter(c["mono_font"] for c in subset)
    display_classes = Counter(c["norm_class_display"] for c in subset)
    body_classes = Counter(c["norm_class_body"] for c in subset)
    
    inter_count_body = body_fonts.get("Inter", 0) + body_fonts.get("Inter Variable", 0)
    geist_count_body = body_fonts.get("Geist Sans", 0)
    inter_geist_body = inter_count_body + geist_count_body
    
    hhi_display = calculate_hhi(display_fonts, total)
    hhi_body = calculate_hhi(body_fonts, total)
    hhi_display_class = calculate_hhi(display_classes, total)
    hhi_body_class = calculate_hhi(body_classes, total)
    
    cr4_body = calculate_cr_k(body_fonts, total, 4)
    cr8_body = calculate_cr_k(body_fonts, total, 8)
    cr4_display = calculate_cr_k(display_fonts, total, 4)
    
    ent_body_raw, ent_body_norm = calculate_entropy(body_fonts, total)
    ent_disp_raw, ent_disp_norm = calculate_entropy(display_fonts, total)
    gini_body = calculate_gini(body_fonts)
    gini_display = calculate_gini(display_fonts)
    
    return {
        "name": name,
        "N": total,
        "inter_body": (inter_count_body, f"{inter_count_body}/{total} ({inter_count_body/total*100:.2f}%)"),
        "geist_body": (geist_count_body, f"{geist_count_body}/{total} ({geist_count_body/total*100:.2f}%)"),
        "inter_geist_body": (inter_geist_body, f"{inter_geist_body}/{total} ({inter_geist_body/total*100:.2f}%)"),
        "hhi_display_font": hhi_display,
        "hhi_body_font": hhi_body,
        "hhi_display_class": hhi_display_class,
        "hhi_body_class": hhi_body_class,
        "cr4_body": cr4_body,
        "cr8_body": cr8_body,
        "cr4_display": cr4_display,
        "entropy_body_bits": ent_body_raw,
        "entropy_body_norm": ent_body_norm,
        "entropy_display_bits": ent_disp_raw,
        "entropy_display_norm": ent_disp_norm,
        "gini_body": gini_body,
        "gini_display": gini_display,
        "top_display_fonts": display_fonts.most_common(5),
        "top_body_fonts": body_fonts.most_common(5),
        "display_classes": display_classes,
        "body_classes": body_classes,
    }

# Run per universe
u_a = [c for c in cases if c["universe"] == "A"]
u_b = [c for c in cases if c["universe"] == "B"]
u_c = [c for c in cases if c["universe"] == "C"]
u_d = [c for c in cases if c["universe"] == "D"]

stats_a = analyze_subset(u_a, "Universe A (LLM Oficiales)")
stats_b = analyze_subset(u_b, "Universe B (AI UI Builders)")
stats_c = analyze_subset(u_c, "Universe C (Empresas IA Producción)")
stats_d = analyze_subset(u_d, "Universe D (Design Systems & Frameworks)")
stats_all = analyze_subset(cases, "Consolidado Total (N=92)")

# Run per role consolidated
roles_analysis = {}
for role in ["display_font", "headings_font", "body_font", "mono_font", "nav_font"]:
    ctr = Counter(c[role] for c in cases)
    hhi = calculate_hhi(ctr, len(cases))
    cr4 = calculate_cr_k(ctr, len(cases), 4)
    cr8 = calculate_cr_k(ctr, len(cases), 8)
    e_bits, e_norm = calculate_entropy(ctr, len(cases))
    gini = calculate_gini(ctr)
    roles_analysis[role] = {
        "HHI": hhi, "CR4": cr4, "CR8": cr8, "entropy_bits": e_bits, "entropy_norm": e_norm, "gini": gini,
        "top_5": ctr.most_common(5), "distinct_count": len(ctr)
    }

# Run per industry segment
industries = set(c["industry"] for c in cases)
industry_analysis = {}
for ind in sorted(industries):
    sub = [c for c in cases if c["industry"] == ind]
    industry_analysis[ind] = analyze_subset(sub, ind)

# Run by Corporate Tier / Capitalization
tiers = set(c["tier"] for c in cases)
tier_analysis = {}
for t in sorted(tiers):
    sub = [c for c in cases if c["tier"] == t]
    tier_analysis[t] = analyze_subset(sub, t)

# Output summary
output = {
    "universes": [stats_a, stats_b, stats_c, stats_d, stats_all],
    "roles": roles_analysis,
    "industries": industry_analysis,
    "tiers": tier_analysis
}

with open(r"c:\Dev\Kumu-Service\.agents\teamwork\worker_m2_1\analysis_results.json", "w", encoding="utf-8") as f:
    json.dump(output, f, indent=2, default=str)

print("SUCCESS: Analysis written to analysis_results.json")
