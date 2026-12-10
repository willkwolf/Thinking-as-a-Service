# Thinking as a Service

Sitio interactivo de consultoría estratégica para alta dirección: recorra el iceberg desde el **ruido** (IA, VUCA, BANI, TUNA) hasta el **Playbook** de reducción de complejidad, con evidencia visual y mapas Kumu.

**Sitio en vivo:** [willkwolf.github.io/Thinking-as-a-Service](https://willkwolf.github.io/Thinking-as-a-Service/)

## Diferencial

Antes de automatizar con IA, se describe el sistema: qué complejidad añade valor y qué es ruido que destruye margen (~10,2% de EBITDA). Simplicidad operativa mediante **tres unidades de alcance cerrado**:

| Unidad | Nombre | Duración | Precio Fijo | Enfoque |
|---|---|---|---|---|
| **01** | Executive Complexity X-Ray | ~14 días | **USD 28,500** | Diagnóstico: mapear red real de decisiones, detectar cuellos de botella, matriz de decisión pre-IA |
| **02** | Forward Deployed Simplification | 8 semanas | **USD 79,000** | Rediseño: arquitectura de flujo futuro, modelo humano-IA, piloto configurado, evaluación, hoja de ruta |
| **03** | Enterprise Systems Governance & Autonomy | 12 semanas | **USD 120,000** | Institucionalizar: gobernanza IA/automatización, scorecard salud operacional, registro deriva, transferencia capacidad |

**Modelo:** Land & Expand — cada unidad se contrata independientemente; ruta preferida secuencial.

**Estándar:** Entregables como artefactos de conocimiento verificables (ISO 30401). Sin bolsas de horas ni facturación por tiempo.

**Liderazgo:** PhD Andrés López Astudillo — 20+ años, 10+ países, 50+ organizaciones.

## Stack Técnico

- **Framework:** React 19 + TypeScript 5.8 (strict)
- **Build:** Vite 6
- **Estilos:** 100% CSS Custom Properties (BEM), paleta Crema Editorial
- **Tipografía:** Fraunces (display), Sora/Plus Jakarta Sans (body), IBM Plex Mono (telemetría)
- **Visualización:** D3.js (CEMSTWO graph), Kumu embeds
- **Animaciones:** Framer Motion
- **Testing:** Vibium (W3C BiDi WebDriver) + Playwright fallback
- **Despliegue:** GitHub Pages (`/Thinking-as-a-Service/`)

## Comandos Canónicos

```bash
npm run dev        # Desarrollo local (sync-assets + vite)
npm run build      # Build producción (sync-assets + tsc + vite build)
npm run lint       # Type-check estricto (tsc --noEmit)
npm run preview    # Preview build producción
npm test           # Tests E2E (Vibium)
npm run test:gate  # Gate completo: lint + build + test
```

## Gobernanza

Ver `AGENTS.md` (gobernanza de agentes), `ARCHITECTURE.md` (arquitectura del sistema), `FRONTEND.md` (sistema de diseño).

## Documentación Comercial (Plantillas Públicas)

Ver `docs/commercial/`:
- `service-catalogue.md` — Catálogo público de las 3 unidades
- `proposal-template.md` — Plantilla de propuesta comercial
- `statement-of-work-template.md` — Plantilla de Statement of Work
- `discovery-charter-template.md` — Charter de descubrimiento (Unidad 01)
- `executive-diagnostic-template.md` — Estructura de reporte diagnóstico ejecutivo
- `proof-of-value-template.md` — Reporte de prueba de valor (Unidad 02)
- `governance-handoff-template.md` — Paquete de traspaso gobernanza (Unidad 03)
- `change-request-template.md` — Formulario de cambio de alcance

## Base de Conocimiento Interna (OpenWiki - no trackeada en git)

Ver `openwiki/`:
- `documentation-register.md` — Registro maestro de documentación
- `business-model-and-offer.md` — Modelo de negocio y oferta
- `delivery-governance.md` — Gobernanza de entrega
- `delivery-units.md` — Especificación canónica de las 3 unidades
- `delivery-cost-model.md` — Modelo de costos (restringido)
- `capacity-allocation.md` — Asignación de capacidad (restringido)
- `fieldwork-and-evidence-protocol.md` — Protocolo de trabajo de campo y evidencia
- `commercial-contracting.md` — Contratación comercial
- `isqdm-diagnostic-module.md` — Módulo diagnóstico ISQDM
- `methodology-cemstwo.md` — Metodología CEMSTWO
- `content-and-i18n.md` — Arquitectura de contenido e i18n
- `strategic-audit.md` — Auditoría estratégica y posicionamiento
- `execution-horizon-aligned.md` — Horizonte de ejecución alineado