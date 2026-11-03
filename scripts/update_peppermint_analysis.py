import os

path = 'docs/research/peppermint/ANALYSIS.md'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace screenshot lines to add Anima details
old_target = "- **Mobile Screenshot:** `..\\..\\design-references\\peppermint\\peppermint_mobile_full.png`"
new_addition = """- **Mobile Screenshot:** `..\\..\\design-references\\peppermint\\peppermint_mobile_full.png`
- **Anima Playground Workspace Screenshot:** `..\\..\\design-references\\peppermint\\anima_workspace_view.png`
- **Anima Playground Scraped Source:** `references/peppermint_anima_structured/` (30 files React/TypeScript scraped from session `yS0vVQ3-d7BVMQd6FY3mcw`)"""

content = content.replace(old_target, new_addition)

# Add Anima Workspace Architecture section before section 5
section_target = "## 5. Auditoría Tecnológica Wappalyzer (Verificada)"
anima_section = """## 5. Arquitectura de Componentes Extraída (Anima Playground `yS0vVQ3-d7BVMQd6FY3mcw`)

La extracción automatizada desde el DOM de Anima (`div.text-sm.h-full.overflow-y-auto` y editor `.cm-content`) arrojó 30 archivos estructurados en `references/peppermint_anima_structured/`:

### 5.1 Estructura del Árbol de Componentes
```
references/peppermint_anima_structured/
├── src/
│   ├── sections/
│   │   ├── Header/
│   │   │   ├── HeaderLogo.tsx
│   │   │   ├── DesktopNavigation.tsx
│   │   │   ├── SystemStatus.tsx (HUD de telemetría activa)
│   │   │   └── index.tsx
│   │   ├── Hero/ (Axiom Research 164px, scroll.svg indicator)
│   │   ├── About/ (index.tsx)
│   │   ├── ResearchPhilosophy/ ("We do not build systems. We observe them.")
│   │   ├── ResearchArchive/
│   │   │   ├── components/
│   │   │   │   ├── DesktopArchive.tsx (Contenedor track sticky de 3,200px)
│   │   │   │   ├── MobileArchive.tsx
│   │   │   │   └── ResearchCard.tsx (Módulos 520px blanco/zinc invertido)
│   │   │   └── index.tsx
│   │   ├── SignalConditions/
│   │   │   ├── components/SignalConditionCard.tsx (Columnas de telemetría FieldDensity/SignalLatency)
│   │   │   └── index.tsx
│   │   ├── Manifesto/ ("Intelligence is not something we build. It is something we encounter.")
│   │   └── Footer/
│   │       ├── components/
│   │       │   ├── AccessForm.tsx
│   │       │   ├── FooterCopyright.tsx
│   │       │   └── RequestAccessButton.tsx
│   │       └── index.tsx
│   ├── App.tsx
│   └── index.tsx
├── tailwind.config.js
├── tailwind.css (Fuentes Funnel Display y Space Mono autohospedadas)
└── vite.config.ts
```

### 5.2 Patrones Clave Extraídos
1. **Cursor Cinético Ámbar (`App.tsx:1`)**:
   `<div className="bg-amber-600 h-2.5 w-2.5 fixed pointer-events-none z-[9999] rounded-full ...">`
   Punto seguidor que reacciona a la aceleración del ratón y el campo de atractores.
2. **HUD de Telemetría Dinámica (`SystemStatus.tsx`)**:
   Monitoreo continuo de `AX-FIELD / STATE: ACTIVE`, `OBSERVATION MODE: PASSIVE`, `SYSTEM DRIFT: DETECTED` con etiquetas `opacity-60` en tipografía monoespaciada en mayúsculas fijas.
3. **Módulos Invertidos de Alto Contraste (`ResearchCard.tsx`)**:
   Tarjetas de `520px` en color `bg-zinc-100` (`#f4f4f5`) sobre el lienzo obsidiana (`#0c0c0d`), estructuradas en dos columnas de texto descriptivo en `font-space_mono` al 80% de opacidad.
4. **Contenedor de Archivo Sticky (`DesktopArchive.tsx`)**:
   Track vertical de `3,200px` que sincroniza el desplazamiento horizontal o el apilamiento de tarjetas a medida que el scroll de Lenis avanza.

---

"""

content = content.replace(section_target, anima_section + section_target)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print("[OK] Updated docs/research/peppermint/ANALYSIS.md")
