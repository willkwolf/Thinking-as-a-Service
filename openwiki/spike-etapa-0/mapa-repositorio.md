---
type: technical-discovery
title: "Mapa del Repositorio y Topología de Código (Etapa 0)"
description: "Mapeo exhaustivo de la estructura del repositorio local, segregación estricta entre módulos activos y código muerto/legado, puntos de entrada y arquitectura del Iceberg."
tags: [spike, repo-map, active-vs-dead, entry-points, iceberg, governance]
last_updated: 2026-11-02
status: "Etapa 0 Completada"
---

# Mapa del Repositorio y Topología de Código (Etapa 0)

> **Clasificación:** Descubrimiento Técnico / Evidencia Empírica de Repositorio  
> **Repositorio:** `Thinking-as-a-Service` (`c:\Dev\Kumu-Service`)  
> **Ámbito:** Etapa 0 — Spike Exploratorio No Destructivo  
> **Principio Rector:** Eliminación del conocimiento implícito y delimitación inequívoca entre código activo y remanentes históricos.

---

## 1. Topología General del Repositorio

La inspección profunda del espacio de trabajo local en `c:\Dev\Kumu-Service` revela una estructura compuesta por 21 subdirectorios y 30 archivos en la raíz. La organización física responde a la evolución del proyecto desde una maqueta estática previa (v1) hacia una Single Page Application (SPA) moderna basada en React 19, TypeScript y Vite (v2).

```
c:\Dev\Kumu-Service\
├── src/                          # [ACTIVO] Código fuente React 19 + TypeScript
│   ├── components/
│   │   ├── layout/               # Navegación y CTAs globales (FloatingCta, IcebergProgressMobile)
│   │   ├── sections/             # Las 8 capas secuenciales del Iceberg (HeroSurface, etc.)
│   │   └── ui/                   # Componentes interactivos (CemstwoGraph D3, KumuEmbed, Reveal)
│   ├── content/
│   │   ├── site.ts               # [SSOT ACTIVO] Único almacén bilingüe (ES/EN) de copys y precios
│   │   ├── iceberg.ts            # [ACTIVO ESTRUCTURAL] Arrays de IDs para useIcebergDepth
│   │   ├── complexity.ts         # [LEGADO/MUERTO] Archivo huérfano (0 imports en src/)
│   │   └── playbook.ts           # [LEGADO/MUERTO] Archivo huérfano (0 imports en src/)
│   ├── hooks/                    # Hooks personalizados (useI18n, useIcebergDepth, useD3Background)
│   └── styles/                   # Tokens de diseño y CSS global (tokens.css, global.css)
├── tests/                        # [ACTIVO] Suites de prueba E2E (Vibium BiDi + Playwright fallback)
│   └── e2e/                      # Scripts pytest (test_landing_vibium.py, test_landing_fallback.py)
├── docs/                         # [ACTIVO] Arquitectura y ADRs (docs/adr/001-tech-stack-decision.md)
├── openwiki/                     # [ACTIVO] Base de conocimiento interna y evidencia indexada
├── Assets/                       # [ACTIVO / FUENTE] Archivos multimedia originales (imágenes, keynotes)
├── public/Assets/                # [DERIVADO / READ-ONLY] Espejo sincronizado por sync-assets.mjs
├── scripts/                      # [ACTIVO] Utilidades de compilación (sync-assets.mjs)
├── dist/                         # [READ-ONLY] Salida empaquetada de Vite. PROHIBIDO EDITAR MANUALMENTE
├── legacy/                       # [LEGADO/MUERTO] HTML estático v1 histórico (3 líneas, 0 imports)
├── css/                          # [LEGADO/MUERTO] Hoja de estilo monolítica v1 (styles.css de 19 KB)
├── js/                           # [LEGADO/MUERTO] Scripts JavaScript v1 (data.js, main.js)
├── references/                   # [SPIKE / READ-ONLY] Repositorio clonado morluto/rea
├── .agents/                      # [METADATA] Scratchpad y registros de orquestación de agentes
├── .github/                      # [CI/CD] Workflows de despliegue en GitHub Pages (deploy-pages.yml)
├── .venv/                        # [RUNTIME LOCAL] Entorno virtual Python 3.13 gestionado por uv
├── package.json                  # [CONFIG ACTIVA] Definición de dependencias npm y scripts canónicos
├── tsconfig.json                 # [CONFIG ACTIVA] Configuración raíz de TypeScript
├── tsconfig.app.json             # [CONFIG ACTIVA] Configuración estricta de TypeScript para src/
├── tsconfig.node.json            # [CONFIG ACTIVA] Configuración para scripts de soporte (vite.config.ts)
├── vite.config.ts                # [CONFIG ACTIVA] Configuración de bundler Vite con sub-path
└── pyproject.toml                # [CONFIG ACTIVA] Especificación de runtime Python y dependencias uv
```

---

## 2. Segregación Estricta: Módulos Activos vs. Código Legado/Muerto

Uno de los principales riesgos operacionales para ingenieros y agentes autónomos en este repositorio es la presencia de archivos históricos que generan disonancia cognitiva. La siguiente matriz formaliza la condición de cada módulo:

| Módulo / Archivo | Estado Operativo | Impacto en `dist/` | Justificación y Evidencia Empírica |
|---|---|---|---|
| `src/content/site.ts` | **ACTIVO (SSOT)** | **Crítico** | Contiene las 1047 líneas del almacén de datos bilingüe (`siteContent.es` y `siteContent.en`). Es el único archivo de contenido consumido activamente por `src/hooks/useI18n.ts:2-7`. |
| `src/content/iceberg.ts` | **ACTIVO (Estructural)** | **Medio** | Define las interfaces y los arrays canónicos de IDs de capas (`icebergLayers`). Importado exclusivamente por `src/hooks/useIcebergDepth.ts:2-3` para coordinar el `IntersectionObserver`. |
| `src/content/complexity.ts` | **MUERTO / HUÉRFANO** | **Cero (0%)** | Archivo de 168 líneas de la v1. Comandos de búsqueda exacta en el árbol de código confirman **0 referencias o imports entrantes**. Cualquier edición aquí no tiene efecto. |
| `src/content/playbook.ts` | **MUERTO / HUÉRFANO** | **Cero (0%)** | Archivo de 109 líneas de la v1. Comandos de búsqueda exacta confirman **0 referencias o imports entrantes**. Cualquier edición aquí no tiene efecto. |
| `legacy/` | **MUERTO / HISTÓRICO** | **Cero (0%)** | Contiene `legacy/index.static.html` (3 líneas): *"Archivo histórico: landing HTML estática previa a la migración Vite + React"*. No forma parte de la compilación de Vite. |
| `css/` | **MUERTO / HISTÓRICO** | **Cero (0%)** | Contiene `css/styles.css` (19.1 KB). Estilo monolítico de la v1 sustituido por `src/styles/tokens.css` y `src/styles/global.css`. Verificado en `ARCHITECTURE.md:454`. |
| `js/` | **MUERTO / HISTÓRICO** | **Cero (0%)** | Contiene `js/data.js` (1.06 KB) y `js/main.js` (7.52 KB). Scripts de interacción jQuery/vanilla previos a la migración a React 19. |
| `Assets/` | **ACTIVO (Fuente)** | **Indirecto** | Directorio maestro de activos multimedia. El pipeline `scripts/sync-assets.mjs` lo sincroniza hacia `public/Assets/` antes de cada `dev` o `build`. |
| `public/Assets/` | **DERIVADO / READ-ONLY** | **Directo** | Contenido servido estáticamente. Es sobreescrito automáticamente por `sync-assets.mjs`. **Nunca debe editarse directamente**. |
| `references/` | **SPIKE / READ-ONLY** | **Cero (0%)** | Alojamiento para `morluto/rea`. Excluido de `tsconfig.app.json` y de los empaquetados de Vite. |

### Evidencia Empírica de Orfandad (Grep Verification)

La orfandad de los archivos legados fue demostrada mediante búsquedas de patrones en el código fuente:

```powershell
# Verificación de complexity.ts
git grep "from.*complexity" src/
# Salida: 0 resultados

# Verificación de playbook.ts
git grep "from.*playbook" src/
# Salida: 0 resultados

# Verificación de css/ y js/ legados en Vite
git grep "css/styles.css" src/ index.html
# Salida: 0 resultados
git grep "js/main.js" src/ index.html
# Salida: 0 resultados
```

---

## 3. Puntos de Entrada y Flujo de Inicialización Web

La aplicación sigue un flujo unidireccional de inicio web estándar bajo Vite y React 19:

```
index.html (Líneas 27-28: <div id="root">, script /src/main.tsx)
    │
    ▼
src/main.tsx (Líneas 6-10: createRoot, StrictMode, import styles/global.css)
    │
    ▼
src/App.tsx (Líneas 21-53: Layout principal, hooks globales, capas del Iceberg)
```

### Inspección de `src/App.tsx` y Hooks de Control
1. **Control de Tema (`useThemeMode`)**: Bloquea el tema activo en `'day'` (Crema Editorial), garantizando consistencia visual con la gobernanza de sobriedad de `AGENTS.md`.
2. **Navegación por Profundidad (`useIcebergDepth`)**: Utiliza `IntersectionObserver` para detectar la capa visible actual e informar tanto a la barra de progreso de escritorio (`IcebergProgress`) como al menú móvil (`IcebergProgressMobile`).
3. **Internacionalización y Copys (`useI18n`)**: Inyecta el almacén reactivo bilingüe desde `src/content/site.ts`.
4. **Fondo Dinámico (`useD3Background`)**: Ejecuta un lienzo animado suave mediante D3.js en `#canvas-bg`, respetando rigurosamente `prefers-reduced-motion`.
5. **CTA Flotante de Contacto (`FloatingCta`)**: Montado a nivel raíz (`#floating-cta`), se activa de forma dinámica cuando el usuario supera el 45% del scroll vertical del viewport (`window.scrollY > window.innerHeight * 0.45`).

---

## 4. Las 8 Capas Canónicas del Iceberg

En el interior de `<main className="scroll-container">`, la experiencia de consultoría C-Suite se estructura a través de 8 capas secuenciales:

| Capa # | Identificador DOM | Componente React | Propósito Narrativo y Funcional |
|---|---|---|---|
| **1** | `#iceberg-surface` | `HeroSurface.tsx` | **Superficie**: Planteamiento ejecutivo (*"Deje de automatizar el caos. Automatice el margen"*), contraste inicial ruido vs. claridad, métrica sintética sin artificios de urgencia. |
| **2** | `#iceberg-diagnosis` | `DiagnosisLayer.tsx` | **Diagnóstico**: Falla estructural entre sistemas y procesos, explorador indicativo de exposición a la complejidad basado en literatura [Warwick/GSI]. |
| **3** | `#iceberg-evidence` | `EvidenceLayer.tsx` | **Evidencia**: Video documental con duración explícita `07:36` (*El Colapso de la Incertidumbre*), mapas de realidades y fallas operativas de IA. |
| **4** | `#iceberg-formula` | `FormulaLayer.tsx` | **Fórmula**: Definición matemática de la complejidad sistémica, ecuación de costo operativo y matriz de simplicidad. |
| **5** | `#iceberg-cemstwo` | `CemstwoLayer.tsx` | **Redes**: Ciencia de redes organizacionales mediante el grafo interactivo D3 `CemstwoGraph.tsx` con sus 7 dimensiones sistémicas. |
| **6** | `#iceberg-signal` | `SignalLayer.tsx` | **Estrategia**: Credencial doctoral de liderazgo (Dr. Andrés López Astudillo, PhD) y Playbook estructurado de simplificación operativa. |
| **7** | `#iceberg-proposal` | `ProposalLayer.tsx` | **Propuesta**: Arquitectura comercial Land & Expand, paquetes de alcance cerrado ISO 30401 ($28,500 – $98,000 USD), y calculadora dinámica regional (USA, Canadá, LATAM). |
| **8** | `#iceberg-depth` | `DepthLayer.tsx` | **Profundidad**: Casos de estudio interactivos embebidos en Kumu (con fallback liviano para pantallas `<=768px`), marco de gobernanza y cierre reflexivo. |

---

## 5. Matriz de Hallazgos del Mapeo de Repositorio (Taxonomía Estricta)

| ID | Tipo de Hallazgo | Ubicación / Fuente | Descripción Técnica | Nivel de Confianza |
|---|---|---|---|---|
| **FIND-ENV-001** | **HECHO** | `ARCHITECTURE.md:454`, `docs/adr/001-tech-stack-decision.md:8` | Los subdirectorios `legacy/`, `css/` y `js/` son código muerto estático correspondiente a la maqueta v1 previa a la migración a React 19, con 0 referencias en el bundler. | Alta (100%) |
| **FIND-ENV-002** | **HECHO** | `src/content/complexity.ts:1-168`, `src/content/playbook.ts:1-109` | `complexity.ts` y `playbook.ts` son archivos huérfanos con exactamente 0 imports entrantes en todo `src/`. No tienen ningún efecto sobre la aplicación compilada. | Alta (100%) |
| **FIND-ENV-003** | **HECHO** | `src/content/site.ts:1-1047`, `src/hooks/useI18n.ts:2-7` | `src/content/site.ts` es el único Source of Truth (SSOT) bilingüe activo de la aplicación, conteniendo `siteContent.es` y `siteContent.en`. | Alta (100%) |
| **FIND-ENV-004** | **HECHO** | `src/content/iceberg.ts:1-35`, `src/hooks/useIcebergDepth.ts:2-3` | `src/content/iceberg.ts` tiene un rol exclusivamente estructural, exportando los identificadores de capas (`IcebergLayerId[]`) para el hook `useIcebergDepth`. | Alta (100%) |
| **FIND-ENV-012** | **HECHO** | `index.html:28`, `src/main.tsx:6-10`, `src/App.tsx:21-53` | El punto de entrada web sigue la cadena determinista: `index.html` monta el elemento raíz `#root`, ejecuta `main.tsx` en `StrictMode` e inicializa el controlador `App.tsx`. | Alta (100%) |
| **FIND-ENV-014** | **HECHO** | `src/App.tsx:41-50` | La arquitectura narrativa se compone de 8 capas secuenciales del Iceberg montadas dentro del contenedor semántico `<main className="scroll-container">`. | Alta (100%) |
| **FIND-ENV-017** | **OBSERVACIÓN** | `git status --porcelain=v1` | El árbol de trabajo en `src/`, configuraciones y assets se encuentra 100% limpio e inalterado. El único elemento no rastreado es `references/`. | Alta (100%) |
| **FIND-ENV-020** | **DECISIÓN** | `AGENTS.md:4.1-4.2`, `ORIGINAL_REQUEST.md:R4` | Prohibición terminante de modificar `src/` durante la Etapa 0; todo ajuste de copy futuro debe dirigirse de forma exclusiva a `src/content/site.ts`. | Alta (100%) |

---

## 6. Métodos de Verificación Independiente

Para comprobar de forma automatizada las aseveraciones de este documento:

1. **Confirmar orfandad de `complexity.ts` y `playbook.ts`**:
   ```powershell
   Select-String -Path "src\**\*.ts", "src\**\*.tsx" -Pattern "from.*(complexity|playbook)"
   ```
   *Resultado esperado*: Vacío (0 coincidencias).

2. **Confirmar único import de `site.ts` en `useI18n.ts`**:
   ```powershell
   Select-String -Path "src\**\*.ts", "src\**\*.tsx" -Pattern "from.*content/site"
   ```
   *Resultado esperado*: Únicamente `src/hooks/useI18n.ts`.

3. **Confirmar limpieza del árbol Git en `src/`**:
   ```powershell
   git status --short src/
   ```
   *Resultado esperado*: Vacío (0 archivos modificados).
