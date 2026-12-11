# Guía Práctica de Buenas Prácticas — Selección Tipográfica, Optimización WOFF2 y Construcción de Foso Visual contra el "AI Slop"

**Subtítulo**: Manual Prescriptivo de Arquitectura Tipográfica para Diseñadores, Ingenieros Frontend y Consultores Estratégicos: Emparejamientos Arquetípicos, Erradicación del CLS y Blindaje de Autoridad Marcaria  
**Autoría**: Equipo Multiagente de Investigación Canónica & Integración Estratégica  
**Fecha de Publicación**: 17 de Octubre de 2026  
**Ubicación Canónica**: `openwiki/ai-typography-convergence/guia-buenas-practicas.md`  
**Clasificación**: OpenWiki — Operational & Engineering Best Practices Guide (Artefacto G)  
**Estado**: Canónico Aprobado (SSOT)  

---

## 1. Principios de Estrategia Tipográfica según Ticket Comercial y Comprador

En la era del código generado automáticamente por IA, **la tipografía es el principal indicador visual de la estructura de costos y la seriedad institucional de un producto de software**. Un comprador C-Suite infiere la calidad de los algoritmos subyacentes a partir de la artesanía de la interfaz.

La selección tipográfica debe regirse por la siguiente matriz de alineación comercial:

```
+----------------------------------------------------------------------------------------------------+
|                                MATRIZ DE ALINEACIÓN COMERCIAL Y TICKETS                             |
+----------------------------------------------------------------------------------------------------+
| ESTRATO COMERCIAL             | TICKET / CONTRATO    | POSTURA TIPOGRÁFICA RECOMENDADA             |
+-------------------------------+----------------------+---------------------------------------------+
| 1. Consultoría Estratégica    | $25,000 – $100,000+  | Editorial Authority / Lujo Industrial:      |
|    C-Suite y Asesoría Legal   | USD (Fase 1 / FDE)   | Display Serif de autor (Fraunces, TWK Ghost)|
|    (ej. Thinking-as-a-Service)|                      | + Cuerpo geométrico abierto (Jakarta Sans)  |
|                               |                      | + Telemetría de ingeniería (IBM Plex Mono). |
+-------------------------------+----------------------+---------------------------------------------+
| 2. Infraestructura Cloud,     | $5,000 – $50,000     | Dark Luxury / Engineered Precision:         |
|    Bases Vectoriales y MLOps  | USD / año (Consumo)  | Grotesca cinética afilada (Aeonik, GT Planar|
|    (ej. Supabase, Pinecone)   |                      | o The Future) + Mono de código de élite     |
|                               |                      | (Berkeley Mono, JetBrains Mono).            |
+-------------------------------+----------------------+---------------------------------------------+
| 3. Herramientas de Desarrollo | $20 – $100           | High-Density Functionalist:                 |
|    Rápido y Builders de UI    | USD / mes (Asientos) | Neo-grotesca optimizada (Inter, Geist Sans) |
|    (ej. v0, Bolt, Lovable)    |                      | con interletrado condensado en titulares    |
|                               |                      | + Monospace nativa de sistema.              |
+-------------------------------+----------------------+---------------------------------------------+
| 4. Aplicaciones de Consumo    | Gratuito / $10       | Friendly Humanist / Clean Modern:           |
|    Masivo y Chatbots          | USD / mes            | Geométrica humanizada (Google Sans, Poppins,|
|    (ej. Character.ai, Gemini) |                      | Outfit) con contrapunzones amplios.         |
+-------------------------------+----------------------+---------------------------------------------+
```

---

## 2. Matriz Canónica de Emparejamientos Arquetípicos (*Font Pairings*)

Para evitar combinaciones disonantes, la arquitectura de fuentes debe articularse en un **sistema desacoplado de dos o tres familias** con roles ortogonales:

### Arquetipo 1: "Editorial Authority / Lujo Industrial" (El Estándar *Thinking-as-a-Service*)
- **Display / Hero**: `'Fraunces'` (o `'TWK Ghost'`, `'Tiempos Text'`).
  - *Configuración*: `font-weight: 600`, `letter-spacing: -0.025em`, `text-wrap: balance`, `line-height: 1.08`.
  - *Función*: Establece autoridad académica, gravitas doctoral y confianza institucional en menos de 3 segundos.
- **Cuerpo de Texto**: `'Plus Jakarta Sans'` o `'Sora'`.
  - *Configuración*: `font-size: 1.0625rem` (17px), `line-height: 1.62`, `max-width: 65ch`.
  - *Función*: Lectura fluida sin fatiga en diagnósticos de complejidad y matrices de gobernanza.
- **Telemetría y KPIs**: `'IBM Plex Mono'`.
  - *Configuración*: `font-variant-numeric: tabular-nums`, `letter-spacing: -0.01em`.
  - *Función*: Proyecta rigor cuantitativo y certificación técnica (ISO 30401, porcentajes financieros).

### Arquetipo 2: "Dark Luxury / Linear-Style" (Developer Cloud & Deep Tech)
- **Display y Encabezados**: `'Inter Variable'` (con corte Display) o `'Cursor Gothic'`.
  - *Configuración*: `font-weight: 600`, `letter-spacing: -0.035em`, fondos `#0a0a0a`.
- **Cuerpo de Texto**: `'Inter'` estándar.
  - *Configuración*: `font-size: 0.9375rem` (15px), `line-height: 1.55`.
- **Código y Consola**: `'Berkeley Mono'` o `'JetBrains Mono'`.
  - *Configuración*: `font-size: 0.8125rem` (13px), ligaduras activas.

### Arquetipo 3: "High-Tech Infrastructure / Modular Grid" (Data & Compute)
- **Display y Títulos**: `'Aeonik'` (CoType) o `'The Future'` (Klim).
  - *Configuración*: `letter-spacing: -0.015em`, mayúsculas geométricas.
- **Cuerpo de Texto**: `'ABC Diatype'` o `'System Sans'`.
- **Código y Telemetría**: `'Aeonik Mono'` o `'PP Neue Montreal Mono'`.

---

## 3. Ingeniería de Rendimiento Tipográfico y Optimización WOFF2

La excelencia tipográfica no debe degradar la velocidad de carga ni penalizar las métricas Core Web Vitals. Un retraso superior a 500ms en el renderizado del texto principal incrementa la tasa de rebote en un 26%.

### 3.1 Subsetting Unicode Riguroso (Recorte de Glifos)
Los archivos tipográficos comerciales completos suelen incluir alfabetos cirílicos, griegos, vietnamitas y glifos matemáticos arcaicos, elevando el peso a más de $250\text{KB}$ por fuente.
- **Regla**: Subconjuntar las fuentes en formato WOFF2 conservando únicamente los rangos requeridos para los mercados de destino:
  - *Basic Latin*: `U+0020-007F` (ASCII estándar).
  - *Latin-1 Supplement*: `U+00A0-00FF` (Vocales acentuadas, 'ñ', signos '¿', '¡' esenciales en español).
  - *Latin Extended-A*: `U+0100-017F` (Caracteres de Europa central y comillas tipográficas de alta calidad).
- Con este subconjunto, el archivo `.woff2` se reduce de **$180\text{KB}$ a apenas $28\text{KB} - 35\text{KB}$** por variante, logrando una descarga casi instantánea.

### 3.2 Presupuesto de Carga: Fuentes Variables vs. Cortes Estáticos
- **Cuándo usar Fuentes Variables (`.woff2` VF)**: Cuando la interfaz requiere más de 4 pesos distintos (`font-weight: 300, 400, 500, 600, 700`) o interpolación continua de ejes (`opsz`, `ital`). Un solo archivo variable de **$55\text{KB}$** reemplaza a 5 cortes estáticos de $25\text{KB}$ ($125\text{KB}$ total).
- **Cuándo usar Cortes Estáticos**: Cuando la interfaz solo utiliza dos pesos (ej. Regular 400 y SemiBold 600). Cargar dos archivos estáticos optimizados suma $2 \times 24\text{KB} = \mathbf{48\text{KB}}$, resultando más ligero que la fuente variable completa.

### 3.3 Alojamiento Propio (*Self-Hosting*) vs. CDNs Externos
- **PROHIBIDO**: Cargar tipografías mediante `@import url('https://fonts.googleapis.com/...')` en producción.
  - Genera dos negociaciones TLS consecutivas (a `fonts.googleapis.com` para el CSS y a `fonts.gstatic.com` para el binario WOFF2), introduciendo entre 150ms y 400ms de latencia bloqueante.
  - Viola directivas de privacidad estrictas en Europa (fallo judicial del RGPD contra Google Fonts en Alemania).
- **MANDATORIO**: Auto-alojar los activos en `/assets/fonts/` o `/fonts/`, servidos con encabezados de caché inmutable:
  ```http
  Cache-Control: public, max-age=31536000, immutable
  ```

---

## 4. Erradicación Absoluta del Cumulative Layout Shift (CLS = 0.00)

El fallo técnico más frecuente en sitios web que utilizan fuentes personalizadas es el salto de maquetación cuando la fuente web termina de descargar y reemplaza a la fuente del sistema local (el temido *FOUT: Flash of Unstyled Text*). Si la métrica de avance horizontal o la altura de las mayúsculas difiere, los párrafos se expanden o contraen, empujando los botones hacia abajo y arruinando el CLS ($CLS > 0.10$).

### 4.1 La Técnica de Métricas de Reemplazo en CSS (`@font-face`)
Para eliminar el CLS a **cero absoluto**, se debe definir una fuente de respaldo calibrada mediante las propiedades `size-adjust`, `ascent-override`, `descent-override` y `line-gap-override`:

```css
/* 1. Fuente Web de Autor Autohospedada */
@font-face {
  font-family: 'Plus Jakarta Sans Custom';
  src: url('/fonts/plus-jakarta-sans-latin.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC;
}

/* 2. Fuente de Respaldo Local Calibrada al Milímetro */
@font-face {
  font-family: 'Jakarta-Fallback';
  src: local('Arial'), local('Helvetica');
  size-adjust: 104.2%;        /* Escala el ancho de glifos de Arial para igualar a Jakarta */
  ascent-override: 98.5%;     /* Iguala la altura de ascendentes */
  descent-override: 24.1%;    /* Iguala la profundidad de descendentes */
  line-gap-override: 0%;      /* Erradica la holgura entre líneas */
}

/* 3. Pila Tipográfica en Producción */
:root {
  --font-body: 'Plus Jakarta Sans Custom', 'Jakarta-Fallback', -apple-system, sans-serif;
}
```

*Resultado de Inspección*: Cuando la conexión de red es lenta, el navegador renderiza inmediatamente `Arial` modificada por `size-adjust`. Cuando la fuente WOFF2 descarga, el intercambio se produce de forma invisible, **sin desplazar ni un solo píxel en la pantalla ($CLS = 0.00$)**.

---

## 5. Blindaje contra el "AI Slop": Erradicación de Anti-Patrones Visuales

Para evitar que una interfaz corporativa caiga en la percepción de plantilla automática de bajo costo, audite y elimine los siguientes 6 anti-patrones observados en el estudio:

```
+----------------------------------------------------------------------------------------------------+
|                                    LOS 6 ANTI-PATRONES DEL "AI SLOP"                                |
+----------------------------------------------------------------------------------------------------+
| ANTI-PATRÓN IDENTIFICADO                   | CONSECUENCIA DIRECTA       | REMEDIACIÓN OBLIGATORIA  |
+--------------------------------------------+----------------------------+--------------------------+
| 1. Inter por defecto sin tracking          | Percepción de clon v0 /    | Aplicar tracking -0.02em |
|    en titulares de más de 36px.            | prototipo de fin de semana | en Display o migrar a    |
|                                            | sin inversión de marca.    | Serif / Grotesca cinética|
+--------------------------------------------+----------------------------+--------------------------+
| 2. Párrafos que cruzan el 100% del ancho   | Fatiga ocular sacádica y   | Fijar max-width: 65ch    |
|    del contenedor (> 90 caracteres).       | tasa de rebote ejecutivo.  | en todos los textos prose|
+--------------------------------------------+----------------------------+--------------------------+
| 3. Mayúsculas sostenidas fijas en botones  | Glifos colisionando entre  | Añadir letter-spacing:   |
|    sin tracking positivo compensatorio.    | sí y lectura entorpecida.  | +0.05em a +0.08em.       |
+--------------------------------------------+----------------------------+--------------------------+
| 4. Números proporcionales en tablas de KPI | Los números "bailan" al    | Inyectar siempre:        |
|    o selector de precios multimoneda.      | cambiar cifras o divisas.  | font-variant-numeric:    |
|                                            |                            | tabular-nums.            |
+--------------------------------------------+----------------------------+--------------------------+
| 5. Síntesis artificial de estilos          | El navegador engrosa       | Cargar siempre archivos  |
|    (Faux-bolding / Faux-italic).           | algorítmicamente la fuente | WOFF2 dedicados para     |
|                                            | deformando los ojos de letra| pesos 600 y 700.        |
+--------------------------------------------+----------------------------+--------------------------+
| 6. Modos oscuros con fondo #000000 puro    | Contraste deslumbrante que | Reemplazar por fondo     |
|    y texto #ffffff absoluto (21:1 plano).  | quema la retina y fatiga.  | carbón (#0f1110) y texto |
|                                            |                            | marfil suave (#e8e6df).  |
+--------------------------------------------+----------------------------+--------------------------+
```

---

## 6. Lista de Verificación de 10 Puntos para Pase a Producción (*Pre-Flight Checklist*)

Antes de desplegar cualquier cambio tipográfico a producción en `Thinking-as-a-Service` o productos de clientes:

- [ ] **1. Contraste WCAG AAA en Texto Principal**: Se verificó que el texto corrido posea un contraste mínimo de **7.0:1** sobre su fondo de contenedor (en TaaS: 16.82:1).
- [ ] **2. Contraste WCAG AA en Textos Secundarios**: Badges, microcopys y leyendas poseen un contraste mínimo de **4.5:1** (en TaaS: 5.61:1).
- [ ] **3. Cero Faux-Bolding**: No existen clases `font-bold` aplicadas a fuentes que solo tienen variante regular importada.
- [ ] **4. Medida de Párrafo Controlada**: Ningún bloque de texto continuo excede los **70 caracteres por línea** (`max-width: 65ch`).
- [ ] **5. Titulares con Balance Automático**: Todos los titulares H1 y H2 aplican `text-wrap: balance` para erradicar palabras huérfanas.
- [ ] **6. Cifras Tabulares en KPIs y Pricing**: Tablas de comparación, precios y métricas declaran `font-variant-numeric: tabular-nums`.
- [ ] **7. Compresión WOFF2 y Subsetting Activo**: Ningún archivo de fuente transferido supera los **40KB** de peso individual.
- [ ] **8. Preload de Fuentes Críticas**: Las variantes de Display y Cuerpo de la portada cuentan con etiquetas `<link rel="preload" as="font" type="font/woff2" crossorigin>` en el `<head>`.
- [ ] **9. Medición de CLS Tipográfico**: Lighthouse o Web Vitals confirman un Cumulative Layout Shift atribuible a fuentes **inferior a 0.02**.
- [ ] **10. Trazabilidad de Licencias Comerciales**: Todas las fuentes utilizadas cuentan con licencia explícita para tráfico web de producción, documentada en el registro de gobierno.

---

## 7. Enlaces Cruzados Funcionales a los Demás Entregables

- [Informe Ejecutivo Canónico](./informe-ejecutivo.md): Síntesis ejecutiva y métricas econométricas consolidadas.
- [Estado del Arte y Revisión Crítica](./estado-del-arte.md): Genealogía tipográfica, física de pantallas y defaults.
- [Inventario Tipográfico Normalizado](./inventario-tipografico.md): Catálogo técnico de familias y fundidoras.
- [Dataset Maestro (JSON)](./dataset-investigacion.json) y [Dataset Maestro (CSV)](./dataset-investigacion.csv): Acceso a la base empírica de 92 casos.
- [Matriz MECE de 7 Dimensiones](./matriz-mece.md): Ontología formal y clasificación sistemática.
- [Matriz de Alignment Assessment y Rúbrica 0–4](./matriz-alineamiento.md): Algoritmo NBWA y auditoría formal de TaaS.
- [Registro Exhaustivo de Evidencia](./registro-evidencia.md): Inspección técnica de CSS y DevTools caso por caso.
- [Fuente de Verdad (SSOT)](./fuente-de-verdad.md): Índice maestro, metadatos y gobierno del corpus.

---
*Fin de la Guía Práctica de Buenas Prácticas (openwiki/ai-typography-convergence/guia-buenas-practicas.md)*
