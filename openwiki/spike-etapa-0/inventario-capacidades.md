---
type: technical-discovery
title: "Inventario de Capacidades Operativas y Dual-Testing (Etapa 0)"
description: "Catálogo completo de runtimes, dependencias, compiladores, scripts canónicos y arquitectura de pruebas dual (Vibium W3C BiDi + Playwright fallback justificado)."
tags: [spike, capabilities, dual-testing, vibium, playwright, tooling, runtimes]
last_updated: 2026-11-02
status: "Etapa 0 Completada"
---

# Inventario de Capacidades Operativas y Dual-Testing (Etapa 0)

> **Clasificación:** Descubrimiento Técnico / Inventario de Herramientas y Runtimes  
> **Repositorio:** `Thinking-as-a-Service` (`c:\Dev\Kumu-Service`)  
> **Ámbito:** Etapa 0 — Spike Exploratorio No Destructivo  
> **Principio Rector:** Verificación determinista de capacidades, reproducibilidad estricta de compilación y delimitación técnica de la suite de pruebas.

---

## 1. Matriz de Entornos y Runtimes Locales

El espacio de trabajo local opera sobre un entorno híbrido Node.js / Python rigurosamente fijado para garantizar reproducibilidad absoluta en el pipeline de desarrollo y calidad:

| Componente de Runtime | Versión Verificada | Gestor / Ruta | Propósito en el Repositorio |
|---|---|---|---|
| **Node.js** | `v22.19.0` | CLI global (`node`) | Motor de ejecución para bundling Vite, compilador TypeScript y scripts de asset sync. |
| **npm** | `10.9.3` | CLI global (`npm`) | Gestor de paquetes de dependencias frontend y ejecución de comandos canónicos. |
| **Python** | `3.13.5` (64-bit) | CLI global (`python`) | Runtime para ejecución de suites de prueba automatizadas E2E. |
| **uv** | `0.9.3` | CLI global (`uv`) | Gestor de dependencias ultrarrápido y administrador del entorno virtual Python (`.venv`). |
| **Virtualenv Python** | Python 3.13 en `.venv` | `c:\Dev\Kumu-Service\.venv` | Entorno aislado que alberga `vibium`, `playwright`, `pytest` y drivers de navegador. |

---

## 2. Inventario de Dependencias de Producción y Desarrollo

### 2.1 Stack Frontend y Bundling (`package.json`)

El proyecto `thinking-as-a-service` (v2.0.0) mantiene una arquitectura deliberadamente esbelta con **cero sobrecarga de librerías cosméticas**, sin Tailwind y sin librerías de iconos externas:

| Dependencia | Versión Fija | Tipo | Propósito Arquitectónico |
|---|---|---|---|
| `react` | `^19.1.0` | Producción | Motor central de renderizado declarativo y árbol de componentes. |
| `react-dom` | `^19.1.0` | Producción | Adaptador de renderizado para DOM del navegador web. |
| `d3` | `^7.9.0` | Producción | Algoritmos de grafos dirigidos por fuerzas (force layouts) y manipulación SVG imperativa (`CemstwoGraph.tsx`, `useD3Background.ts`). |
| `typescript` | `~5.8.2` | Desarrollo | Motor de tipado estricto (`tsc`) con chequeo exhaustivo en tiempo de compilación. |
| `vite` | `^6.2.3` | Desarrollo | Bundler y servidor de desarrollo con Fast Refresh instantáneo. |
| `@vitejs/plugin-react` | `^4.3.4` | Desarrollo | Integración oficial de React con Vite vía compilador Babel/SWC. |
| `@types/react` | `^19.1.0` | Desarrollo | Definiciones de tipo TypeScript para la API de React 19. |
| `@types/react-dom` | `^19.1.0` | Desarrollo | Definiciones de tipo TypeScript para la API de ReactDOM. |
| `@types/d3` | `^7.4.3` | Desarrollo | Tipos estáticos para módulos D3 (selection, force, zoom, drag). |

### 2.2 Stack de Pruebas Automatizadas (`pyproject.toml` & `uv pip list`)

El entorno de pruebas automatizadas está gestionado mediante `uv` bajo Python 3.13:

| Paquete Python | Versión Verificada | Rol en la Suite de Pruebas |
|---|---|---|
| `vibium` | `0.1.0` | **Motor Primario:** Automatización de navegador basada en el estándar W3C WebDriver BiDi protocol sobre WebSockets. |
| `playwright` | `1.58.0` | **Motor Fallback Aislado:** Automatización multi-motor confinada a 5 justificaciones técnicas explícitas. |
| `pytest` | `9.0.3` | Test runner y orquestador de aserciones deterministas. |
| `pytest-playwright` | `0.7.2` | Plugin de integración entre Pytest y las fixtures de Playwright. |
| `pytest-base-url` | `2.1.0` | Inyección dinámica de URL base (`http://localhost:4173/Thinking-as-a-Service/`). |
| `requests` | `2.33.1` | Sondeos HTTP livianos para comprobar disponibilidad de servidores de previsualización. |
| `python-slugify` | `8.0.4` | Normalización de identificadores en nombres de artefactos y logs. |

---

## 3. Opciones de Compilación y Configuración Estricta de TypeScript

La configuración de compilación se encuentra segregada de acuerdo a las mejores prácticas de TypeScript y Vite:

### 3.1 Configuración de Aplicación (`tsconfig.app.json`)
- **Target:** `ES2022`
- **Módulo y Resolución:** `ESNext`, `moduleResolution: "bundler"`
- **JSX:** `react-jsx` (React 19 runtime automático sin necesidad de `import React from 'react'`)
- **Flags Estrictos Habilitados:**
  * `strict: true` (Garantiza modo estricto en tipos, chequeo de nulos y firma de funciones).
  * `noUnusedLocals: true` (Prohíbe variables locales sin uso; falla el build si existen).
  * `noUnusedParameters: true` (Prohíbe parámetros de funciones no utilizados).
  * `noFallthroughCasesInSwitch: true` (Evita errores por caída involuntaria en sentencias `switch`).
  * `noUncheckedSideEffectImports: true` (Valida rigurosamente imports con efectos colaterales).

### 3.2 Configuración del Bundler (`vite.config.ts`)
- **Base URL:** `'/Thinking-as-a-Service/'` (Imprescindible para el despliegue en GitHub Pages como SPA bajo sub-ruta de repositorio).
- **Carpeta de Salida de Assets:** `'app-assets'` (Separa el código JavaScript y CSS del bundle en subcarpetas dentro de `dist/`).
- **Plugins:** `@vitejs/plugin-react` para optimización de componentes y Fast Refresh.

---

## 4. Matriz de Scripts Canónicos

Toda operación sobre el repositorio debe ejecutarse utilizando los scripts canónicos definidos en `package.json`. No se admiten comandos ad-hoc o sin trazabilidad:

| Script Canónico | Comando Realizado | Salida Esperada / Criterio de Aceptación |
|---|---|---|
| `npm run sync-assets` | `node scripts/sync-assets.mjs` | Purga `public/Assets/`, excluye archivos pesados configurados, y copia activos actualizados desde `Assets/`. |
| `npm run dev` | `npm run sync-assets && vite` | Sincroniza assets y lanza el servidor local en `http://localhost:5173/Thinking-as-a-Service/`. |
| `npm run build` | `npm run sync-assets && tsc -p tsconfig.app.json --noEmit && vite build` | Ejecuta verificación de tipos estricta y empaqueta la SPA de producción en `dist/`. **Debe salir con exit code 0**. |
| `npm run lint` | `tsc --noEmit` | Verifica tipos en la totalidad de archivos TypeScript (código, pruebas y configuraciones). **0 diagnósticos requeridos**. |
| `npm run preview` | `vite preview` | Sirve la compilación estática de `dist/` en `http://localhost:4173/Thinking-as-a-Service/` para verificación E2E. |
| `npm test` | `npm run test:vibium` | Ejecuta la suite principal E2E determinista sobre W3C BiDi con Vibium. |
| `npm run test:vibium` | `.venv\Scripts\pytest.exe tests/e2e/test_landing_vibium.py` | Ejecuta las aserciones funcionales de la landing (Hero, Video 07:36, Grafo D3, CTA Flotante, Precios). |
| `npm run test:playwright` | `.venv\Scripts\pytest.exe tests/e2e/test_landing_fallback.py` | Ejecuta la suite de pruebas confinada para casos extremos bajo las 5 justificaciones técnicas. |
| `npm run test:gate` | `npm run lint && npm run build && npm test && npm run test:mobile` | **Quality Gate Obligatorio:** Puerta de 3 niveles que debe completarse sin fallos antes de cualquier entrega o merge. |

---

## 5. Arquitectura de Pruebas Dual: Vibium BiDi vs. Playwright Fallback

El repositorio implementa una arquitectura de pruebas en dos niveles claramente diferenciados para balancear estándares abiertos modernos con capacidades de inspección de bajo nivel:

```
                      ┌──────────────────────────────────────────────┐
                      │          SUITE DE PRUEBAS DEL SISTEMA        │
                      └──────────────────────┬───────────────────────┘
                                             │
             ┌───────────────────────────────┴───────────────────────────────┐
             ▼                                                               ▼
┌────────────────────────────────────────┐       ┌────────────────────────────────────────┐
│     MOTOR PRIMARIO: VIBIUM (BiDi)     │       │    MOTOR FALLBACK: PLAYWRIGHT (CDP)    │
├────────────────────────────────────────┤       ├────────────────────────────────────────┤
│ • Protocolo: W3C WebDriver BiDi        │       │ • Protocolo: Chrome DevTools Protocol  │
│ • Transporte: WebSockets bidireccional │       │ • Fixture: tests/e2e/test_fallback.py  │
│ • Alcance: 8 flujos de usuario canónico│       │ • Alcance: Restringido a 5 justif.     │
│ • Ejecución por defecto: npm test      │       │ • Ejecución manual o gating específico │
└────────────────────────────────────────┘       └────────────────────────────────────────┘
```

### 5.1 Motor Primario: Vibium (`0.1.0`)
- **Protocolo y Filosofía:** Implementa el estándar formal del consorcio W3C WebDriver BiDi sobre WebSockets. No depende de protocolos propietarios cerrados.
- **Cobertura de Flujos de Usuario:**
  1. `test_landing_hero`: Verifica titular de posicionamiento ejecutivo (*"Deje de automatizar el caos. Automatice el margen."*).
  2. `test_whatsapp_floating_cta`: Verifica que `#floating-cta` aparece en el DOM y se torna visible al hacer scroll >= 45% del viewport.
  3. `test_video_player_module`: Verifica renderizado del reproductor en `#iceberg-evidence` y duración explícita `07:36`.
  4. `test_team_executive_advisor`: Verifica presencia y bio del Dr. Andrés López Astudillo.
  5. `test_kumu_embeds`: Verifica carga de iframes en escritorio e intercambio por fallback móvil en viewport estrecho.
  6. `test_cemstwo_interactive_svg_graph`: Verifica el renderizado de los 7 nodos SVG en D3 y su reactividad al hacer click.
  7. `test_pricing_and_methodology_copy_integrity`: Valida que los paquetes de consultoría reflejen el rango C-Suite de $28,500 – $98,000 USD.
  8. `test_regional_currency_pricing_toggle`: Verifica interactividad del calculador para USA, Canadá y LATAM.
  9. `test_desktop_navbar_wayfinding`: Verifica navegación suave entre las 8 capas del Iceberg.

### 5.2 Las 5 Justificaciones Técnicas Explícitas para Playwright Fallback
Documentadas formalmente en `tests/e2e/test_landing_fallback.py:9-44`, Playwright está autorizado **exclusivamente** para los siguientes dominios donde el estándar BiDi actual no ofrece primitivas completas:

1. **Justificación 1 — Introspección Profunda de Iframes Cross-Origin (`embed.kumu.io`):**  
   Vibium opera bajo las fronteras de seguridad de origen estándar. Playwright permite inspeccionar la estructura interna del DOM y canvas dentro de iframes externos de Kumu para verificar que no emitan errores de inicialización.
2. **Justificación 2 — Transformaciones Dinámicas SVG Sub-Pixel y Hitboxes D3:**  
   Los nodos del grafo CEMSTWO utilizan matrices de transformación SVG complejas (`transform="translate(x,y)"`). Playwright permite simular eventos de puntero de precisión sub-pixel en coordenadas proyectadas.
3. **Justificación 3 — Intercepción de Rutas de Red a Nivel Protocolo:**  
   Emulación determinista de condiciones adversas de conectividad: simulación de caídas de red, latencia de 3G y mockeo de respuestas API mediante `page.route()`.
4. **Justificación 4 — Matriz de Renderizado Multi-Motor (WebKit & Gecko):**  
   Validación de compatibilidad visual idéntica entre motores de renderizado heterogéneos: Chromium, Apple WebKit (Safari) y Mozilla Gecko (Firefox).
5. **Justificación 5 — Snapshotting de Regresión Visual Perceptual Píxel por Píxel:**  
   Comparación binaria de capturas de pantalla (`expect(page).to_have_screenshot()`) para detectar regresiones imperceptibles en la tipografía editorial Fraunces y espaciados de grilla.

---

## 6. Pipeline de Assets y Exclusión de Medios Pesados

El script `scripts/sync-assets.mjs` automatiza la sincronización de archivos entre la carpeta de origen `Assets/` y la carpeta pública del bundler `public/Assets/`:

```javascript
// Excerpt from scripts/sync-assets.mjs:10-12
const EXCLUDED_FILES = [
  'El_Colapso_de_la_Incertidumbre.mp4' // 44.8 MB video excluded from static bundle
];
```

- **Razón Técnica de Exclusión:** El archivo `Assets/El_Colapso_de_la_Incertidumbre.mp4` pesa 44.8 MB. Incluirlo en el empaquetado de producción de GitHub Pages violaría las directrices de tamaño de artefacto y degradaría los tiempos de clonación. El reproductor de video en producción enlaza este contenido mediante streaming optimizado o CDN externo.
- **Comportamiento Determinista:** Antes de compilar (`npm run build`) o iniciar el servidor de desarrollo (`npm run dev`), `sync-assets.mjs` limpia `public/Assets/`, recrea el directorio, copia los activos gráficos ligeros y emite un log de confirmación.

---

## 7. Sistema de Diseño: "Crema Editorial" y Ausencia de Utilidades

El frontend cumple estrictamente con las políticas de diseño de `AGENTS.md:Section 2`:
- **100% Variables CSS Nativas:** Todas las propiedades de color, tipografía y espacio están centralizadas en `src/styles/tokens.css`.
- **Cero Tailwind CSS:** No existen clases de utilidad compiladas (`w-full`, `flex`, `p-4`). Toda la maquetación se rige por la convención BEM (`.hero__headline`, `.iceberg-progress__pill`).
- **Cero Lucide Icons / Icon Fonts:** Se prohíben paquetes de iconos masivos; todos los glifos de interfaz son SVGs inline accesibles o figuras semánticas.
- **Paleta Diurna Estandarizada:**
  * Fondo: `--bg: #f7f6f2` (Crema suave editorial).
  * Tinta: `--ink: #121614` (Charcoal profundo).
  * Acentos: `--accent: #1f3d32` (Verde bosque profundo) y `--accent-gold: #c59b27` (Oro tenue).
  * Tipografías: Display `'Fraunces'`, Texto `'Sora'` / `'Plus Jakarta Sans'`, Telemetría `'IBM Plex Mono'`.

---

## 8. Integración Continua y Despliegue en GitHub Pages

El archivo `.github/workflows/deploy-pages.yml` gobierna la entrega continua del portal:
- **Disparador:** Push a la rama `main` o ejecución manual (`workflow_dispatch`).
- **Entorno de Compilación:** `ubuntu-latest` con Node.js `22`.
- **Secuencia de Verificación:**
  1. Checkout del código con acciones de GitHub.
  2. Setup de Node 22 con caché de dependencias npm.
  3. Ejecución de `npm run sync-assets`.
  4. Ejecución de `npm run lint` (`tsc --noEmit`).
  5. Ejecución de `npm run build` (creación de bundle en `dist/`).
  6. Despliegue mediante GitHub Pages Action oficial (`actions/deploy-pages@v4`).

---

## 9. Matriz de Hallazgos de Capacidades y Dual-Testing (Taxonomía Estricta)

| ID | Tipo de Hallazgo | Ubicación / Fuente | Descripción Técnica | Nivel de Confianza |
|---|---|---|---|---|
| **FIND-ENV-005** | **HECHO** | `package.json:19-23` | El stack frontend de producción se apoya en React 19.1.0, React-DOM 19.1.0 y D3 7.9.0 sin utilidades de terceros. | Alta (100%) |
| **FIND-ENV-006** | **HECHO** | `package.json:24-31`, `vite.config.ts:1-11` | El bundler es Vite 6.2.3 configurado con `@vitejs/plugin-react` 4.3.4 y TypeScript 5.8.2. | Alta (100%) |
| **FIND-ENV-007** | **HECHO** | `pyproject.toml:6-12`, `uv pip list` | La suite de pruebas de testing opera bajo Python >=3.13 con Vibium 0.1.0, Playwright 1.58.0 y Pytest 9.0.3. | Alta (100%) |
| **FIND-ENV-008** | **OBSERVACIÓN** | Salida CLI de herramientas locales | Versiones verificadas en el entorno local: Node `v22.19.0`, npm `10.9.3`, Python `3.13.5`, uv `0.9.3`. | Alta (100%) |
| **FIND-ENV-009** | **HECHO** | `vite.config.ts:6` | La base URL del proyecto está configurada como `'/Thinking-as-a-Service/'` para hosting en GitHub Pages SPA. | Alta (100%) |
| **FIND-ENV-010** | **HECHO** | `scripts/sync-assets.mjs:10-12` | El script `sync-assets.mjs` excluye deliberadamente el video de 44.8 MB `El_Colapso_de_la_Incertidumbre.mp4` para mantener liviano el bundle. | Alta (100%) |
| **FIND-ENV-011** | **HECHO** | `tsconfig.app.json:2-20` | TypeScript opera con `strict: true`, target `ES2022`, jsx `react-jsx` y verificación estricta de variables no utilizadas (`noUnusedLocals`). | Alta (100%) |
| **FIND-ENV-013** | **HECHO** | `src/styles/tokens.css:1-60`, `src/styles/global.css:1-200` | Sistema de diseño "Crema Editorial": 100% CSS Custom Properties, BEM, 0 Tailwind CSS, 0 Lucide icons. | Alta (100%) |
| **FIND-ENV-015** | **HECHO** | `package.json:12-17`, `tests/conftest.py:108-145` | Arquitectura de pruebas dual: Vibium (W3C WebDriver BiDi) como motor primario y Playwright como motor de respaldo justificado. | Alta (100%) |
| **FIND-ENV-016** | **HECHO** | `tests/e2e/test_landing_fallback.py:9-44` | El motor Playwright está formalmente restringido a 5 justificaciones técnicas explícitas (cross-origin iframes, SVG sub-pixel, red, etc.). | Alta (100%) |
| **FIND-ENV-018** | **OBSERVACIÓN** | Salida CLI de ejecución de build | `npm run build` compila con éxito en 4.05s y `npm run lint` pasa con 0 errores y 0 advertencias de tipo. | Alta (100%) |
| **FIND-ENV-019** | **HECHO** | `.github/workflows/deploy-pages.yml:18-35` | Pipeline de CI/CD automatizado en GitHub Actions ejecutando sobre Node 22 y desplegando automáticamente en GitHub Pages. | Alta (100%) |

---

## 10. Métodos de Verificación Independiente

Para validar de forma independiente todas las capacidades descritas en este inventario:

1. **Comprobar versiones de CLI locales**:
   ```powershell
   node -v; npm -v; python --version; uv --version
   ```
   *Salida esperada*: Node >=22.19, npm >=10.9, Python >=3.13.5, uv >=0.9.3.

2. **Ejecutar el typecheck estricto de TypeScript**:
   ```powershell
   npm run lint
   ```
   *Salida esperada*: Exit code 0, 0 diagnósticos.

3. **Ejecutar compilación completa de producción**:
   ```powershell
   npm run build
   ```
   *Salida esperada*: Sincronización de assets, compilación TypeScript y salida en `dist/` en ~4 segundos con exit code 0.

4. **Verificar paquetes instalados en el entorno virtual Python**:
   ```powershell
   uv pip list
   ```
   *Salida esperada*: `vibium==0.1.0`, `playwright==1.58.0`, `pytest==9.0.3`.
