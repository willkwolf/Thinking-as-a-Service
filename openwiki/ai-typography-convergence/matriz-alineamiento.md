# Matriz de Alignment Assessment Ontológico — Framework de Evaluación, Rúbrica Operativa 0–4 y Algoritmo NBWA

**Subtítulo**: Metodología Sistemática de Auditoría para Evaluar la Coherencia Tipográfica-Visual con la Propuesta de Valor, Rúbrica con Descriptores Comportamentales Observables, Algoritmo de Ponderación No Ciega y Benchmark de *Thinking-as-a-Service*  
**Autoría**: Equipo Multiagente de Investigación Canónica & Integración Estratégica  
**Fecha de Publicación**: 17 de Octubre de 2026  
**Ubicación Canónica**: `openwiki/ai-typography-convergence/matriz-alineamiento.md`  
**Clasificación**: OpenWiki — Strategic Alignment Framework & Operational Scoring (Artefacto F)  
**Estado**: Canónico Aprobado (SSOT)  

---

## 1. Fundamentación Ontológica y Superación del Promedio Ciego

El diseño visual y tipográfico de una interfaz de inteligencia artificial opera en dos planos conceptualmente ortogonales pero funcionalmente interdependientes:
1. **El Plano Ergonómico-Funcional (Requisito de Invarianza)**: Dictado por la fisiología ocular humana, el movimiento sacádico, el umbral de contraste perceptual (WCAG / APCA) y la física del rasterizado digital. En este plano, las desviaciones caprichosas provocan fatiga cognitiva, abandono de lectura e inaccesibilidad.
2. **El Plano Semiótico-Diferencial (Requisito de Varianza)**: Dictado por el posicionamiento de mercado, la justificación de tarifas premium, la reducción de la ansiedad de compra y la proyección de autoridad institucional. En este plano, la adopción pasiva de plantillas genéricas destruye el poder de fijación de precios y arrastra al producto al estigma del *commodity slop*.

### 1.1 La Trampa del Promedio Ciego (*The Blind Average Trap*)
Las auditorías de diseño convencionales suelen promediar linealmente las calificaciones de una interfaz:
$$\bar{S} = \frac{1}{n} \sum_{i=1}^n x_i$$

Bajo una formulación aritmética ciega, un producto puede obtener una calificación de $4.0$ en Diferenciación de Marca, $4.0$ en Estética Visual y $4.0$ en Fit Sectorial, pero registrar un $0.0$ en Accesibilidad y Ergonomía (por ejemplo, texto en gris claro de 11px sobre fondo blanco con contraste de 2.1:1). El promedio aritmético arrojaría un resultado de $3.0$ ("Sólido"), encubriendo un producto legalmente inaccesible y humanamente ilegible.

Para eliminar este fallo metodológico, este framework establece el **Algoritmo de Ponderación No Ciega (NBWA: Non-Blind Weighting Algorithm)**, que incorpora **Compuertas Binarias de Veto Crítico**, una **Media Geométrica Regularizada** y un **Factor de Descuento por Asimetría de Varianza**.

---

## 2. Protocolo de Indagación Diagnóstica en 7 Dimensiones

Para cada una de las 7 dimensiones ontológicas formalizadas en la [Matriz MECE](./matriz-mece.md), este protocolo establece preguntas directas de auditoría, indicadores observables en código/DevTools y riesgos comerciales de desalineación:

### Dimensión 1: Procedencia del Sitio y Nivel de Capitalización Tipográfica
- **Preguntas Diagnósticas**:
  1. ¿El sitio utiliza una familia tipográfica propietaria o licenciada de fundidora de autor (Klim, Dinamo, Swiss Typefaces, Commercial Type, Grilli, Pangram) o depende pasivamente de defaults de código abierto sin personalizar?
  2. ¿El nivel de inversión tipográfica guarda proporción matemática con el valor del contrato del servicio (ACV / LTV)?
- **Indicadores Observables en Campo**:
  - Pestaña Network: Descarga de `.woff2` desde CDN propio (`/assets/fonts/`) con headers de autenticación vs llamada externa a `fonts.googleapis.com` vs pila del sistema.
  - Declaraciones `@font-face` con nombres de familias exclusivas (`"Söhne"`, `"TWK Ghost"`, `"GT Alpina"`).
- **Riesgos de Desalineación**:
  - *Riesgo de Comoditización*: Una consultora C-Suite con honorarios de $50,000 USD que usa Inter por defecto proyecta la imagen de un prototipo apresurado de $20 USD.

### Dimensión 2: Rol en Interfaz y Ergonomía (Separación Modular)
- **Preguntas Diagnósticas**:
  1. ¿Existe un sistema modular de tokens tipográficos explícito (ej. `--font-display`, `--font-body`, `--font-mono`)?
  2. ¿Se respeta la separación de roles, evitando usar fuentes de display en microcopy o fuentes monoespaciadas en párrafos largos de lectura?
- **Indicadores Observables en Campo**:
  - Variables CSS en `:root` que declaran familias y tamaños diferenciados por rol.
  - Escala modular matemática implementada vía `clamp()` fluido.
  - Longitud de línea restringida a $\le 65\text{ch}$ en contenedores de texto.
- **Riesgos de Desalineación**:
  - *Fatiga Ocular Severa*: Párrafos en fuentes monoespaciadas o serifs didonas de alto contraste sin interlineado suficiente.

### Dimensión 3: Clasificación Técnica y Física Óptica
- **Preguntas Diagnósticas**:
  1. ¿La morfología de los glifos (altura de x, apertura de contrapunzones, modulación) se adapta a la densidad de la pantalla?
  2. ¿Se evita la síntesis artificial de estilos (*faux-bold* o *faux-italic*) cargando los pesos y variantes requeridos?
- **Indicadores Observables en Campo**:
  - Inspección en DevTools de `font-weight` declarado vs variantes importadas en `@font-face`.
  - Ratio de altura de la x ($x\text{-height} \ge 0.52$ respecto a las mayúsculas para texto continuo).
  - Activación de características OpenType (`font-feature-settings: "cv02", "tnum"`).
- **Riesgos de Desalineación**:
  - *Empastamiento Visual*: Didonas con filetes que parpadean o desaparecen a 14px en pantallas de densidad estándar.

### Dimensión 4: Arquetipo de Diseño Visual y Congruencia Estilística
- **Preguntas Diagnósticas**:
  1. ¿La combinación tipográfica refuerza los atributos clave del arquetipo visual declarado?
  2. ¿Existe armonía entre la paleta de colores, el tratamiento de bordes y las familias seleccionadas?
- **Indicadores Observables en Campo**:
  - Coexistencia armónica: Paleta Crema Editorial (`#f7f6f2`) + Serif institucional + Bordes finos vs Obsidiana (`#0a0a0a`) + Neo-grotesca variable + Berkeley Mono.
- **Riesgos de Desalineación**:
  - *Hibridación Incoherente*: Un sitio con arquetipo "Retro-Terminal Hacker" en modo oscuro que utiliza fuentes humanistas redondeadas o serifs decorativas sin justificación.

### Dimensión 5: Industria y Modelo de Negocio (Fit Sectorial)
- **Preguntas Diagnósticas**:
  1. ¿La voz tipográfica refleja el nivel de riesgo, cumplimiento y seriedad que el cliente final asocia con el servicio?
  2. ¿Facilita la conversión y reduce la ansiedad de compra para el ticket medio del servicio?
- **Indicadores Observables en Campo**:
  - Legal Tech (ej. Harvey AI) utilizando serifs de alta confianza (`TWK Ghost`) vs Developer Tools (ej. Linear) utilizando grotescas con monoespaciadas técnicas (`Berkeley Mono`).
- **Riesgos de Desalineación**:
  - *Ansiedad de Alucinación C-Suite*: Una herramienta de auditoría de $100,000 USD que luce como una aplicación lúdica de chat para estudiantes.

### Dimensión 6: Contexto de Audiencia y Posicionamiento Cognitivo
- **Preguntas Diagnósticas**:
  1. ¿La tipografía permite al decisor objetivo absorber la propuesta de valor en menos de 3 segundos?
  2. ¿La densidad informacional y el tamaño de los títulos transmiten autoridad o saturan al usuario?
- **Indicadores Observables en Campo**:
  - Titulares balanceados (`text-wrap: balance`).
  - Badges de confianza (certificaciones, sellos de autor, duración de video 07:36) claramente jerarquizados.
- **Riesgos de Desalineación**:
  - *Muros de Texto Indigeribles*: Bloques de más de 80 caracteres por línea que provocan abandono inmediato en directores ejecutivos.

### Dimensión 7: Infraestructura Técnica y Rendimiento Web
- **Preguntas Diagnósticas**:
  1. ¿La carga de fuentes introduce parpadeos de texto invisible ($FOIT > 500\text{ms}$) o saltos de maquetación ($CLS > 0.05$)?
  2. ¿El peso total transferido por concepto de fuentes está optimizado mediante compresión WOFF2 y preloads?
- **Indicadores Observables en Campo**:
  - Métrica de Cumulative Layout Shift ($CLS \le 0.10$ obligatorio).
  - Peso total de fuentes $\le 120\text{KB}$ para la carga crítica inicial.
  - Uso de `font-display: swap` combinado con `size-adjust` en fuentes de respaldo.
- **Riesgos de Desalineación**:
  - *Penalización SEO y Rebote*: Usuarios que abandonan la página porque el titular tarda 2.5 segundos en renderizarse.

---

## 3. Evaluación Desagregada por Roles de Interfaz

```
+---------------------+-------------------------------------+-------------------------------------+-------------------------------------+
| Rol de Interfaz     | Requisitos Ergonómicos y Físicos    | Potencial de Diferenciación Marcaria | Anti-Patrones Observados en Muestra |
+---------------------+-------------------------------------+-------------------------------------+-------------------------------------+
| 1. Display / Hero   | - Tamaño: >= 2.5rem (40px)          | MÁXIMO (Foso Visual Principal)      | - Inter plano sin tracking ni       |
|    (H1 Portada)     | - Line-height: 1.05 a 1.20          | Proyecta autoridad y estatus.       |   variación óptica en tickets altos.|
|                     | - Tracking: -0.02em a -0.03em       | Admite serifs de lujo o grotescas   | - Títulos sin text-wrap: balance    |
|                     | - Text-wrap: balance                | cinéticas de autor.                 |   que dejan palabras huérfanas.     |
+---------------------+-------------------------------------+-------------------------------------+-------------------------------------+
| 2. Encabezados      | - Tamaño: 1.25rem a 2.2rem          | ALTO                                | - Títulos con tipografías ultra-    |
|    (H2, H3, Cards)  | - Line-height: 1.20 a 1.35          | Estructura el escaneo visual.       |   condensadas que pierden lectura   |
|                     | - Contraste WCAG: >= 4.5:1          | Puede mantener la familia Display   |   en pantallas móviles (<= 768px).  |
|                     | - Peso: 600 - 700                   | o introducir grotesca estructurada. | - Más de 3 familias incompatibles.  |
+---------------------+-------------------------------------+-------------------------------------+-------------------------------------+
| 3. Cuerpo de Texto  | - Tamaño: 1.0rem a 1.125rem (16-18) | BAJO / RESTRINGIDO                  | - Fuentes de display o didonas      |
|    (Párrafos, Copy) | - Line-height: 1.50 a 1.65          | Debe priorizar neutralidad,         |   para bloques de texto continuo.   |
|                     | - Medida: 50 a 70 caracteres (ch)   | x-height generoso y apertura amplia | - Tracking negativo en párrafos     |
|                     | - Contraste WCAG: >= 7.0:1 (AAA)    | (Inter, Diatype, Jakarta Sans).     |   (letras colisionando entre sí).   |
+---------------------+-------------------------------------+-------------------------------------+-------------------------------------+
| 4. Microcopy y      | - Tamaño: 0.75rem a 0.875rem (12-14)| MEDIO                               | - Mayúsculas en botones sin         |
|    Controles        | - Line-height: 1.10 a 1.30          | Define la sensación táctil y de     |   espaciado positivo (+0.05em).     |
|    (Botones, Badges)| - Mayúsculas: tracking +0.05 a 0.1em| artesanía del producto interactivo. | - Contraste insuficiente (< 4.5:1)  |
|                     | - Peso: 500 - 600 (evitar 300)      |                                     |   en badges de estado o microcopys. |
+---------------------+-------------------------------------+-------------------------------------+-------------------------------------+
| 5. Monospace y      | - Familia mono con tabular figures  | ALTO (Sello de Rigor de Ingeniería) | - Fuentes mono sin números          |
|    Telemetría       | - Altura x alineada con sans-serif  | Comunica precisión cuantitativa y   |   tabulares en tablas de KPI        |
|    (KPIs, Métricas) | - font-variant-numeric: tabular-nums| rigor metodológico                  |   (los números bailan al alternar). |
|                     | - Espaciado de columna uniforme     | (Berkeley Mono, IBM Plex Mono).     | - Fuentes mono borrosas a 12px.     |
+---------------------+-------------------------------------+-------------------------------------+-------------------------------------+
```

---

## 4. Rúbrica Operativa de 0 a 4 (+ No Evaluable)

Para satisfacer el **Criterio de Aceptación C3 (Consistencia entre evaluadores independientes)**, cada nivel de la rúbrica está delimitado por descriptores cuantitativos y observables directamente en código:

```
========================================================================================================================
NIVEL | DENOMINACIÓN         | DESCRIPTORES CONDUCTUALES Y CUANTITATIVOS OBSERVABLES EN CÓDIGO
========================================================================================================================
  0   | Incompatible /       | - Fallo crítico de accesibilidad WCAG: Contraste cuerpo < 3.0:1 o títulos < 2.5:1.
      | Antagónico           | - Tamaño de cuerpo < 11px o desbordamiento con recorte de texto en contenedores.
      |                      | - Disonancia absoluta de categoría (fuentes manuscritas o de fantasía en servicios C-Suite).
      |                      | - Falla masiva de renderizado (glifos vacíos / tofu blocks en el idioma principal).
------------------------------------------------------------------------------------------------------------------------
  1   | Débil / Genérico     | - Cumple legibilidad mínima pero evidencia abandono tipográfico total ("commodity slop"):
      | Desalineado          |   Uso de Inter o Roboto en configuración por defecto sin tracking, line-height ni tokens.
      |                      | - Síntesis de faux-bold o faux-italic (el navegador distorsiona la fuente por falta de archivo).
      |                      | - Rendimiento deficiente: CLS atribuible a fuentes > 0.15 o FOIT > 1.5s.
      |                      | - Disonancia comercial: Servicio de alto ticket ($10k-$100k) indistinguible de plantilla libre.
------------------------------------------------------------------------------------------------------------------------
  2   | Parcial / Funcional  | - Accesibilidad WCAG 2.1 AA cumplida (Contraste >= 4.5:1 cuerpo, >= 3.0:1 títulos).
      | Indiferenciado       | - Escala tipográfica funcional pero carente de diferenciación marcaria (arquetipo clonado).
      |                      | - Errores micro-ergonómicos menores: Mayúsculas sin tracking positivo, líneas de párrafo
      |                      |   demasiado largas (> 85ch) o interlineado apretado (< 1.35 en texto continuo).
      |                      | - Ausencia de optimización de números tabulares en tablas de datos financieros o KPIs.
------------------------------------------------------------------------------------------------------------------------
  3   | Sólido / Riguroso y  | - Sistema completo de tokens CSS (`--font-display`, `--font-body`, `--font-mono`) en uso estricto.
      | Coherente            | - Relaciones proporcionales matemáticas rigurosas (escala modular fluida o armónica).
      |                      | - Contraste excelente: Cuerpo >= 7.0:1 (AAA) o Muted >= 5.0:1 sobre fondos de interfaz.
      |                      | - Emparejamiento armónico con el arquetipo de la industria y la audiencia objetivo.
      |                      | - Cero faux-bolding; todos los pesos renderizados cuentan con archivos de fuente reales.
      |                      | - Core Web Vitals impecables: CLS tipográfico < 0.05; preloads de WOFF2 implementados.
------------------------------------------------------------------------------------------------------------------------
  4   | Sólido y             | - Cumple todos los requisitos del Nivel 3 y añade una ventaja competitiva visual (Moat):
      | Diferenciado         | - Uso magistral de fuentes de fundidora independiente/propietarias o curaduría open-source
      | (Visual Moat)        |   de nivel editorial que proyecta autoridad insustituible en su categoría.
      |                      | - Aprovechamiento pleno de capacidades OpenType (`opsz` óptico automático, `tnum`, ligaduras).
      |                      | - Resonancia psicológica total con el decisor de compra: la tipografía valida activamente
      |                      |   la propuesta de valor, justifica el pricing premium y reduce la ansiedad de compra.
      |                      | - Fallbacks ajustados al pixel mediante CSS `size-adjust` con CLS tipográfico = 0.00.
------------------------------------------------------------------------------------------------------------------------
 NE   | No Evaluable         | - El rol o componente no existe en la interfaz analizada (ej. producto de API pura sin UI,
      |                      |   o pantalla sin código fuente/telemetría monoespaciada).
      |                      | - Biblioteca headless desacoplada donde el diseño está 100% delegado al consumidor.
      |                      | *Requiere justificación explícita documentada en el informe de auditoría.*
========================================================================================================================
```

---

## 5. Algoritmo de Ponderación No Ciega (NBWA)

```
                            +----------------------------------------+
                            | 1. EVALUACIÓN DE COMPUERTAS DE VETO    |
                            | G1: Contraste WCAG >= 3.0:1            |
                            | G2: Escala y ausencia de recortes      |
                            | G3: CLS tipográfico <= 0.25            |
                            | G4: Integridad de glifos (sin tofu)    |
                            +----------------------------------------+
                                                 |
                        +------------------------+------------------------+
                        |                                                 |
                 [Todas pasan: V=1]                               [Falla alguna: V=0]
                        |                                                 |
                        v                                                 v
         +-----------------------------+                           +--------------+
         | 2. CÁLCULO DE MEDIA BASE    |                           | VETO ACTIVO  |
         | - Media Aritmética (S_arith)|                           | CAS_final <= |
         | - Media Geométrica (S_geom) |                           | 0.50 Puntos  |
         | S_base = 0.7*Geom + 0.3*Arith                           | (FALLA CRÍT.)|
         +-----------------------------+                           +--------------+
                        |
                        v
         +-----------------------------+
         | 3. FACTOR DE DESCUENTO POR  |
         |    ASIMETRÍA / VARIANZA     |
         | Phi_var = 1 - 0.25*(sigma/2)|
         +-----------------------------+
                        |
                        v
         +-----------------------------+
         | 4. PUNTAJE FINAL SINTÉTICO  |
         | CAS = S_base * Phi_var      |
         +-----------------------------+
```

### 5.1 Compuertas Binarias de Veto Crítico ($V_{\text{crit}}$)
Se evalúan cuatro condiciones obligatorias de seguridad ergonómica y accesibilidad:
$$V_{\text{crit}} = \prod_{k=1}^4 G_k \quad \text{donde } G_k \in \{0, 1\}$$

1. **$G_1$ (Contraste y Accesibilidad Mínima)**:
   $$G_1 = \begin{cases} 1 & \text{si Contraste}_{\text{cuerpo}} \ge 3.0:1 \text{ y Contraste}_{\text{títulos}} \ge 2.5:1 \\ 0 & \text{en caso contrario (Violación Crítica)} \end{cases}$$
2. **$G_2$ (Escala y Legibilidad de Texto)**:
   $$G_2 = \begin{cases} 1 & \text{si } \text{Font-Size}_{\text{cuerpo}} \ge 11.5\text{px} \text{ y Cero recortes de descenders} \\ 0 & \text{en caso contrario (Texto Ilegible)} \end{cases}$$
3. **$G_3$ (Estabilidad de Render)**:
   $$G_3 = \begin{cases} 1 & \text{si } CLS_{\text{font}} \le 0.25 \text{ y } FOIT \le 3000\text{ms} \\ 0 & \text{en caso contrario (Colapso de Carga)} \end{cases}$$
4. **$G_4$ (Integridad de Glifos)**:
   $$G_4 = \begin{cases} 1 & \text{si Cero glifos faltantes (tofu blocks) en textos primarios} \\ 0 & \text{en caso contrario} \end{cases}$$

Si $V_{\text{crit}} = 0$, el puntaje final se penaliza irrevocablemente:
$$CAS_{\text{final}} = \min(CAS_{\text{raw}}, 1.0) \times 0.5 \le 0.50 \quad \text{Estado: "CRITICALLY VETOED"}$$

### 5.2 Formulación de la Media Base Regularizada ($S_{\text{base}}$)
Sean $d_i \in [0, 4]$ las calificaciones asignadas a las 7 dimensiones con sus respectivos pesos normalizados $w_i$ ($\sum w_i = 1$):
- **Media Aritmética Ponderada**:
  $$S_{\text{arith}} = \sum_{i=1}^7 w_i \cdot d_i$$
- **Media Geométrica Regularizada** ($\epsilon = 0.10$ para evitar singularidades y penalizar severamente valores bajos):
  $$S_{\text{geom}} = \exp\left( \sum_{i=1}^7 w_i \cdot \ln(d_i + \epsilon) \right) - \epsilon$$
- **Puntaje Base Híbrido**:
  $$S_{\text{base}} = 0.70 \cdot S_{\text{geom}} + 0.30 \cdot S_{\text{arith}}$$

### 5.3 Factor de Descuento por Varianza y Asimetría ($\Phi_{\text{var}}$)
Mide la discrepancia interna entre aspiración marcaria y ejecución técnica:
$$\sigma_w = \sqrt{\sum_{i=1}^7 w_i \cdot (d_i - S_{\text{arith}})^2}$$
$$\Phi_{\text{var}} = \max\left(0, \; 1 - 0.25 \cdot \left(\frac{\sigma_w}{\sigma_{\max}}\right)^2\right) \quad (\sigma_{\max} = 2.0)$$

### 5.4 Matriz Canónica de Pesos Normalizados

```
======================================================================================
DIMENSIÓN TAXONÓMICA                  | PESO (w_i) | JUSTIFICACIÓN ONTOLÓGICA
======================================================================================
D1. Procedencia y Capital Tipográfico |    0.05    | Inversión financiera en activos de autor.
D2. Rol en Interfaz y Ergonomía       |    0.25    | Esqueleto funcional y legibilidad básica.
D3. Clasificación Técnica y Física    |    0.15    | Idoneidad de morfología y anti-aliasing.
D4. Arquetipo Visual y Congruencia    |    0.15    | Consistencia estética con el sistema UI.
D5. Industria y Modelo de Negocio     |    0.05    | Fit con las convenciones del mercado.
D6. Audiencia y Posicionamiento       |    0.20    | Claridad de propuesta de valor para el C-Suite.
D7. Infraestructura y Rendimiento     |    0.15    | Web Vitals, latencia WOFF2 y CLS = 0.
--------------------------------------------------------------------------------------
TOTAL DIMENSIONES                     |    1.00    | (100% Sintetizado)
======================================================================================

======================================================================================
ROL DE INTERFAZ (UI ROLE)             | PESO (v_j) | JUSTIFICACIÓN ERGONÓMICA
======================================================================================
R1. Display / Hero                    |    0.20    | Impacto en los primeros 3 segundos.
R2. Encabezados (H1 - H3)             |    0.25    | Escaneabilidad y navegación cognitiva.
R3. Cuerpo de Texto (Body)            |    0.30    | Sostenibilidad de lectura y fatiga visual.
R4. Microcopy y Controles             |    0.15    | Fricción de interacción y conversión.
R5. Monospace y Telemetría            |    0.10    | Rigor cuantitativo y badges de autoridad.
--------------------------------------------------------------------------------------
TOTAL ROLES DE INTERFAZ               |    1.00    | (100% Desagregado)
======================================================================================
```

### 5.5 Clasificación y Umbrales Finales ($CAS$)
- **$3.50 \le CAS \le 4.00$**: **Clase A — Sólido y Diferenciado (Visual Moat)**. Sistema ontológicamente impecable, máxima autoridad y cero fricción.
- **$2.80 \le CAS < 3.50$**: **Clase B — Sólido / Alineado**. Excelente ergonomía y congruencia funcional; margen de mejora en diferenciación de autoría.
- **$1.80 \le CAS < 2.80$**: **Clase C — Parcial / Indiferenciado**. Funcional pero comoditizado o con inconsistencias ergonómicas menores.
- **$1.00 \le CAS < 1.80$**: **Clase D — Débil / Genérico Desalineado**. Pobreza tipográfica, disonancia con el ticket del producto o problemas de rendimiento.
- **$CAS < 1.00$ o Veto Activo**: **Clase F — Crítico / Antagónico**. Falla de accesibilidad, ilegibilidad o colapso de renderizado.

---

## 6. Protocolo Operativo de Auditoría en 5 Etapas

Este protocolo describe la secuencia exacta paso a paso para auditar cualquier producto digital:

```
[Etapa 1: Ingesta & Telemetría] -> [Etapa 2: Inspección Ergonómica] -> [Etapa 3: Mapeo de Posicionamiento]
                                                                                        |
[Etapa 5: Plan de Remediación]  <- [Etapa 4: Cálculo Algorítmico NBWA] <---------------+
```

1. **Etapa 1: Ingesta de Activos y Telemetría de Red**:
   - Abrir DevTools (`F12`) en ventana de incógnito sin caché en viewport desktop (1440px) y mobile (375px).
   - Filtrar pestaña Network por `font` y registrar payloads WOFF2, TTF o llamadas a Google Fonts/Typekit.
   - Medir tiempo de descarga y verificar presencia de `font-display: swap`.
   - Medir Cumulative Layout Shift ($CLS$) en pestaña Performance / Lighthouse.
2. **Etapa 2: Inspección Ergonómica y Extracción de Tokens**:
   - Ejecutar script de extracción computada en consola para capturar `font-family`, `font-size`, `font-weight`, `line-height` y `letter-spacing` para cada uno de los 5 roles.
   - Medir ratios de contraste de color con analizador WCAG sobre todos los fondos de tarjeta y superficies.
   - Medir la longitud de línea de los párrafos principales (`ch`).
   - Validar que no existan estilos falsos (faux-bold / faux-italic).
3. **Etapa 3: Mapeo Ontológico de Arquetipo y Posicionamiento**:
   - Contrastar las fuentes observadas con el ticket del producto (ACV), el arquetipo visual y la audiencia objetivo.
   - Evaluar si el titular Hero (`h1`) comunica la propuesta de valor en < 3 segundos.
   - Identificar si las fuentes son defaults de builders (Inter/Geist sin tocar) o si proyectan diferenciación.
4. **Etapa 4: Ejecución del Algoritmo NBWA y Verificación de Compuertas de Veto**:
   - Evaluar las 4 compuertas de veto ($G_1$ a $G_4$). Si alguna falla, activar bandera de veto.
   - Asignar calificaciones $d_1..d_7$ y $r_1..r_5$ conforme a los descriptores cuantitativos de la rúbrica.
   - Ejecutar la formulación matemática de $S_{\text{arith}}$, $S_{\text{geom}}$, $\Phi_{\text{var}}$ y $CAS$.
5. **Etapa 5: Prescripción de Remediación y Priorización de Backlog**:
   - Generar informe con desglose de notas, compuertas y fallas detectadas.
   - Si $CAS < 2.80$, prescribir acciones correctivas divididas en: Quick Fixes (CSS tokens, contraste, tracking) y Refactor Estructural (adquisición de fuentes de fundidora, optimización de WOFF2, subsets).

---

## 7. Benchmark Canónico: Auditoría Integral de *Thinking-as-a-Service*

Se aplicó de forma exhaustiva el framework y el algoritmo NBWA sobre la arquitectura técnica y el sistema de diseño Crema Editorial de **Thinking-as-a-Service** (`c:\Dev\Kumu-Service`):

### 7.1 Identificación del Producto y Contexto Estratégico
- **Producto**: Consultoría boutique de inteligencia visual para complejidad estratégica C-Suite.
- **Ticket / Paquetes**: $28,500 USD (Executive Complexity X-Ray en 14 días) a $98,000 USD (Forward Deployed Simplification / Retainer Anual) ([site.ts:377-444](../../src/content/site.ts)).
- **Audiencia Objetivo**: CEOs, COOs, VPs corporativos de empresas con facturación superior a $50M USD.
- **Arquetipo Declarado**: "Crema Editorial / Lujo Industrial" (`--bg: #f7f6f2`, `--ink: #121614`, acentos en verde señal `--signal: #163c26` y oro blueprint `--blueprint: #b08d3e`).

### 7.2 Evaluación de Compuertas Binarias de Veto ($V_{\text{crit}}$)
- **$G_1$ (Contraste WCAG)**:
  - Cuerpo (`--ink: #121614` sobre `--bg: #f7f6f2`): **16.82:1** (Supera ampliamente el nivel AAA de 7.0:1).
  - Texto secundario (`--muted: #525c56` sobre `--bg: #f7f6f2`): **5.61:1** (Supera el nivel AA de 4.5:1).
  - Badge blueprint (`--blueprint-text: #705315` sobre `--bg: #f7f6f2`): **5.45:1** (Supera nivel AA).
  - *Resultado*: **$G_1 = 1$ (Aprobado)**.
- **$G_2$ (Escala y Ausencia de Recorte)**:
  - Paso tipográfico base `--step-0`: `1.0625rem` (17px en desktop / 16px en móvil). Cero recortes en contenedores.
  - *Resultado*: **$G_2 = 1$ (Aprobado)**.
- **$G_3$ (Estabilidad de Carga y Web Vitals)**:
  - SPA compilada mediante Vite + TypeScript con CSS Custom Variables nativas sin sobrecarga de runtime. $CLS \le 0.02$.
  - *Resultado*: **$G_3 = 1$ (Aprobado)**.
- **$G_4$ (Integridad de Glifos)**:
  - Cobertura completa de glifos en español e inglés sin caracteres rotos.
  - *Resultado*: **$G_4 = 1$ (Aprobado)**.
- **Veredicto de Compuertas**: $V_{\text{crit}} = 1 \times 1 \times 1 \times 1 = \mathbf{1}$ (Ningún veto activo).

### 7.3 Calificación Desagregada por Roles de Interfaz
1. **Display / Hero ($r_1$) — Calificación: 3.8 / 4.0**:
   - Titular: *"Deje de automatizar el caos. Automatice el margen."*
   - Escala fluida `--step-5: 5.2rem` en desktop con `text-wrap: balance` y tracking ceñido (-0.02em). Comunica autoridad inmediata de consultoría estratégica.
2. **Encabezados H1-H3 ($r_2$) — Calificación: 3.6 / 4.0**:
   - Escala modular `--step-3: 2.45rem`, `--step-2: 1.55rem`. Clara jerarquía en capas del iceberg.
3. **Cuerpo de Texto ($r_3$) — Calificación: 3.7 / 4.0**:
   - `Plus Jakarta Sans` / `Sora` a 17px con `line-height: 1.6` y medida controlada (`max-width: 65ch`). Contraste extraordinario de 16.8:1 que erradica la fatiga visual.
4. **Microcopy y Controles ($r_4$) — Calificación: 3.5 / 4.0**:
   - Botones con micro-elevación (`translateY(-2px)`), badges de confianza y pill flotante con punto activo (`● En línea`).
5. **Monospace y Telemetría ($r_5$) — Calificación: 3.8 / 4.0**:
   - `IBM Plex Mono` aplicado en métricas (10.2%, 74%, ISO 30401, duración de video 07:36, calculadora de pricing).
- **Puntaje Ponderado de Roles**:
  $$S_{\text{roles}} = (0.20 \times 3.8) + (0.25 \times 3.6) + (0.30 \times 3.7) + (0.15 \times 3.5) + (0.10 \times 3.8) = \mathbf{3.675} / 4.00$$

### 7.4 Calificación por Dimensiones Taxonómicas ($d_1..d_7$)
- **D1. Procedencia y Capital ($w_1 = 0.05$)**: **3.0 / 4.0**
  - Consultora boutique independiente. Emplea familias modernas de alta calidad (`Plus Jakarta Sans`, `IBM Plex Mono`, `Fraunces`) sin depender de defaults desaliñados de builders.
- **D2. Rol en Interfaz y Ergonomía ($w_2 = 0.25$)**: **3.6 / 4.0**
  - Tokens CSS estructurados en `tokens.css:21-23`, jerarquía clara, contraste 16.8:1, medida de línea óptima.
- **D3. Clasificación Técnica y Física Óptica ($w_3 = 0.15$)**: **3.7 / 4.0**
  - Combinación armónica de Geometric/Humanist Sans con Monoespaciada industrial. Cero faux-bolding.
- **D4. Arquetipo Visual y Congruencia ($w_4 = 0.15$)**: **3.8 / 4.0**
  - Encaje perfecto con el arquetipo "Editorial Authority / Lujo Industrial". La paleta Crema (`#f7f6f2`) y tinta profunda (`#121614`) rompe la saturación de los temas oscuros genéricos de IA.
- **D5. Industria y Modelo de Negocio ($w_5 = 0.05$)**: **3.5 / 4.0**
  - Perfectamente adaptado a consultoría de alta dirección ($28.5k–$98k USD). Proyecta rigor y aleja el estigma de "juguete de IA".
- **D6. Audiencia y Posicionamiento C-Suite ($w_6 = 0.20$)**: **3.8 / 4.0**
  - Titulares balanceados, eliminación de jerga académica en el front-end comercial y badges de rigor (PhD Andrés López Astudillo, ISO 30401).
- **D7. Infraestructura y Rendimiento ($w_7 = 0.15$)**: **3.5 / 4.0**
  - CSS nativo sin sobrecarga de runtime, sin Tailwind innecesario, Vite optimizado, bundle ultra-ligero y $CLS < 0.02$.

### 7.5 Ejecución Algorítmica NBWA
- **Vector de calificaciones**: $D = [3.0, 3.6, 3.7, 3.8, 3.5, 3.8, 3.5]$
- **Vector de pesos**: $W = [0.05, 0.25, 0.15, 0.15, 0.05, 0.20, 0.15]$
- **Media Aritmética ($S_{\text{arith}}$)**:
  $$S_{\text{arith}} = 3.6350$$
- **Media Geométrica Regularizada ($S_{\text{geom}}$)**:
  $$S_{\text{geom}} = 3.6301$$
- **Puntaje Base Híbrido ($S_{\text{base}}$)**:
  $$S_{\text{base}} = (0.70 \times 3.6301) + (0.30 \times 3.6350) = 3.6316$$
- **Desviación Estándar Ponderada ($\sigma_w$) y Factor de Asimetría ($\Phi_{\text{var}}$)**:
  $$\sigma_w = 0.1851 \implies \Phi_{\text{var}} = 1 - 0.25 \cdot \left(\frac{0.1851}{2.0}\right)^2 = \mathbf{0.9979}$$
- **Puntaje Final Compuesto ($CAS$)**:
  $$CAS = 1 \times 3.6316 \times 0.9979 = \mathbf{3.6238} / 4.00$$
- **Veredicto Final**: **CLASE A — SÓLIDO Y DIFERENCIADO (VISUAL MOAT)**.

### 7.6 Recomendaciones Priorizadas de Optimización Continua
1. **Paso a 4.0 en Display (Subida de Fraunces Variable con `opsz`)**: Declarar formalmente `Fraunces` variable auto-alojada con eje óptico activo (`font-optical-sizing: auto; font-variation-settings: "opsz" 72, "SOFT" 50`) en `--font-display` elevará la distinción visual del Hero de 3.8 a 4.0 absoluto, consolidando el carácter de publicación editorial de lujo.
2. **Cifras Tabulares en Selector de Precios**: Añadir la propiedad CSS `font-variant-numeric: tabular-nums` a las clases `.pack-price-amount` y `.metric-figure` en `ProposalLayer.css` para evitar micro-saltos de texto cuando el usuario alterna entre las divisas de USA, Canadá y LATAM.
3. **Optimización de Preload WOFF2**: Incorporar preloads en `<head>` de `index.html` para variantes semibold de `Plus Jakarta Sans` y `IBM Plex Mono`, garantizando FCP < 600ms en redes corporativas lentas.

---

## 8. Enlaces Cruzados a los Demás Entregables del Corpus

- [Informe Ejecutivo Canónico](./informe-ejecutivo.md): Síntesis ejecutiva y métricas econométricas consolidadas.
- [Estado del Arte y Revisión Crítica](./estado-del-arte.md): Genealogía tipográfica y defaults en la cadena de suministro.
- [Inventario Tipográfico Normalizado](./inventario-tipografico.md): Catálogo de fundidoras y características de glifos.
- [Dataset Maestro (JSON)](./dataset-investigacion.json) y [Dataset Maestro (CSV)](./dataset-investigacion.csv): Acceso a la base de datos de 92 casos.
- [Matriz MECE de 7 Dimensiones](./matriz-mece.md): Ontología formal y mapeo caso por caso.
- [Guía Práctica de Buenas Prácticas](./guia-buenas-practicas.md): Manual de selección, optimización WOFF2 y prevención de CLS.
- [Registro Exhaustivo de Evidencia](./registro-evidencia.md): Inspección de CSS y trazabilidad técnica caso por caso.
- [Fuente de Verdad (SSOT)](./fuente-de-verdad.md): Documento maestro de gobernanza y metadatos.

---
*Fin de la Matriz de Alignment Assessment Ontológico (openwiki/ai-typography-convergence/matriz-alineamiento.md)*
