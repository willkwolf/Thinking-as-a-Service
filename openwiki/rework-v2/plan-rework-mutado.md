---
type: plan
title: "Plan Maestro Arquitectónico del Rework (Atomic Design & Vibium Verification)"
description: "Plan puramente arquitectónico que desacopla layout y contenido, estructurado en Atomic Web Design para pruebas determinísticas en Vibium."
tags: [rework-v2, plan, architecture, atomic-design, vibium, testability]
last_updated: 2026-11-03
status: "Completado y Verificado (100% Vibium & Mobile Gates Passing)"
---

# Plan Maestro Arquitectónico del Rework
**Enfoque**: Arquitectura de Software, Atomic Design, Propuesta Visual y Verificación en Vibium  
**Premisa**: Desacoplamiento total entre Motores de Maquetación y Almacén de Contenidos (Late Content Binding).

---

## 1. Declaración Arquitectónica del Rework

El objetivo de esta refundación no es actualizar textos ni añadir parches superficiales, sino construir una **arquitectura de front-end escalable, determinística y altamente mantenible** basada en **Atomic Web Design**, donde cada nivel de la jerarquía visual posee contratos de interfaz estrictos (`Props / TypeScript Interfaces`) que permiten:
1. **Iteraciones Rápidas sin Regresiones**: Modificar o sustituir un átomo o molécula sin desestabilizar la estructura global.
2. **Verificación Determinística en Vibium**: Escribir pruebas unitarias de layout y pruebas de integración visual sobre selectores semánticos (`data-atomic="atom|molecule|organism|template"`).
3. **Inyección Tardía de Contenido (Content Decoupling)**: Los componentes reciben datos estructurados vía tipado estricto; el contenido reside en el SSOT y no está acoplado al árbol DOM.

---

## 2. Propuesta Visual y Sensorial del Nuevo Sitio

Para modernizar la presencia digital de *Thinking-as-a-Service* sin caer en la estética genérica de SaaS (Anti-Slop), se define una propuesta formal basada en la síntesis de **Lumena Partners** y **Axiom (Option Peppermint)**:

- **Atmósfera y Base Cromática**:
  - Lienzo Primario: Obsidiana Profunda (`#0c0c0d` / `--bg-obsidian`)
  - Módulos Invertidos de Contraste: Zinc Claro (`#f4f4f5` / `#f2f2f2`) para lectura densa
  - Acento Cinético: Ámbar Energético (`#da840a` / `--accent-amber`)
  - Tipografías: Display monumental (`Fraunces` / `Funnel`), Telemetría (`Space Mono` / `IBM Plex Mono`), Cuerpo de lectura (`Sora`).
- **Física y Micro-Interacciones**:
  - Cursor cinético ámbar seguidor (`#da840a`)
  - Canvas interactivo de física de atractores extraños en tiempo real
  - HUD de telemetría activa (`AX-FIELD / STATE: ACTIVE`, `SYSTEM DRIFT: DETECTED`)
  - Lenis smooth scroll inercial respetando accesibilidad.
- **Arquitectura de Información (Lumena)**:
  - Estructura bipartita en prácticas de consultoría: *Our Approach* (métodos estructurados) + *The Outcome* (impacto estratégico medible).
  - Navegación lateral sticky parentizada: `( 01 )`, `( 02 )`, `( 03 )`.
  - Captación C-Suite en panel discreto sin fricción.

---

## 3. Topología de Componentes Atomic Design

```
src/components/atomic/
├── atoms/                           # Primitivas gráficas y de interacción
│   ├── KineticCursor.tsx            # Cursor seguidor inercial ámbar
│   ├── TelemetryBadge.tsx           # Indicador de estado monoespaciado en mayúsculas
│   ├── EditorialIndex.tsx           # Numerador parentizado tipográfico ( 01 )
│   ├── AttractorCanvas.tsx          # Renderizador HTML5 de atractores extraños
│   ├── CSuiteButton.tsx             # Botón de acción con estados accesibles
│   └── SectionIndicator.tsx         # Guía vertical de posición y profundidad
│
├── molecules/                       # Ensambles funcionales mínimos y testeables
│   ├── SystemStatusHud.tsx          # Panel de telemetría de red y deriva (Header)
│   ├── BipartitePracticeCard.tsx    # Tarjeta con slots Approach (items) y Outcome (texto)
│   ├── FactInsightCard.tsx          # Tarjeta con slot métrico + titular + descripción
│   ├── PaperMindTripartite.tsx      # Célula con Pasos de Acción, Referencias y Reserva
│   ├── AttractorControls.tsx        # Selector de dinámica (Equilibrio / Deriva / Bifurcación)
│   ├── ExecutiveQuoteCard.tsx       # Cita tipográfica de 56px con firma y credenciales
│   └── MobileWayfindingDrawer.tsx   # Cajón táctil de navegación para <=768px
│
├── organisms/                       # Secciones completas auto-contenidas
│   ├── TopbarHeader.tsx             # Navegación con logotipo, anclas mono y telemetría
│   ├── HeroMonumental.tsx           # Portada monumental con canvas de atractor integrado
│   ├── DirectorManifesto.tsx        # Sección de autoridad científica y cita de dirección
│   ├── EmpiricalInsightsGrid.tsx    # Grid responsivo de tarjetas de evidencia
│   ├── AdvisoryPractices.tsx        # Bloque de prácticas de consultoría con modelo Lumena
│   ├── CemstwoAttractorLab.tsx      # Laboratorio interactivo de ciencia de redes y D3
│   ├── ActionPlaybookSection.tsx    # Sección de entregables delimitados ISO 30401
│   ├── ExposureSimulator.tsx        # Simulador indicativo de exposición a complejidad
│   ├── CommercialPackages.tsx       # Arquitectura comercial Land & Expand
│   ├── KumuGovernanceCases.tsx      # Mapeo sistémico con fallback defensivo móvil
│   └── BoardIntakeFooter.tsx        # Pie de página y panel deslizable de admisión
│
└── templates/                       # Ensamblaje estructural de página completa
    └── CSuiteMutatedLayout.tsx      # Orquestador con Lenis, fondo obsidiana y slots
```

---

## 4. Matriz de Pruebas Determinísticas en Vibium (BiDi Protocol)

| Nivel Atómico | Selector Semántico | Comprobación en Vibium |
|---|---|---|
| **Átomo** | `[data-atomic="atom-cursor"]` | Montado en viewport desktop (>768px), oculto en móvil (390px), con `pointer-events: none`. |
| **Átomo** | `[data-atomic="atom-canvas"]` | Contexto 2D inicializado a 60fps con dimensiones sincrónicas al contenedor. |
| **Molécula** | `[data-atomic="mol-telemetry"]` | 3 estados de red legibles con tipografía monoespaciada en mayúsculas. |
| **Molécula** | `[data-atomic="mol-bipartite"]` | Renderiza bloques `.approach-container` y `.outcome-container` sin desbordamiento. |
| **Molécula** | `[data-atomic="mol-insight"]` | Alternancia de fondo zinc claro (`#f4f4f5`) y tipografía oscura legible. |
| **Organismo** | `[data-atomic="org-hero"]` | Titular monumental responsivo sin desbordamiento horizontal (`overflow-x: hidden`). |
| **Organismo** | `[data-atomic="org-practices"]` | 3 prácticas bipartitas con navegación estructurada y accesible. |
| **Template** | `[data-atomic="template-csuite"]` | Lenis smooth scroll registra delta continuo; anclaje de sticky tracks. |

---

## 5. Registro de Ejecución y Verificación de Calidad

- **Compilación de Producción**: `npm run build` ejecutado exitosamente en 4.89s (0 errores, 0 warnings, bundle generado en `dist/`).
- **Verificación de Tipos Estricta**: `npm run lint` (`tsc --noEmit`) verificado con 0 diagnósticos.
- **Suite Canónica Vibium (19 Tests)**:
  - `tests/e2e/test_landing_vibium.py`: 9 passed (100%)
  - `tests/e2e/test_atomic_architecture_vibium.py`: 5 passed (100%)
  - `tests/e2e/test_rework_atomic_layout.py`: 5 passed (100%)
  - **Resultado**: 19 passed en 78.56s.
- **Suite de Dispositivos Móviles (21 Tests)**:
  - `tests/e2e/test_mobile_devices.py`: 21 passed (100% en Pixel 7/8/9/10, iPhone Standard, iPhone Pro Max, iPhone SE, Samsung Galaxy, Xiaomi Redmi, Budget Compact).
  - **Resultado**: 21 passed en 63.20s.
- **Total de Pruebas Automatizadas Verificadas**: 40/40 tests passed (100% green).

