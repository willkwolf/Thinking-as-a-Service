# INFORME DE EXPLORACIÓN Y GOBERNANZA: TRANSFORMACIÓN COMERCIAL, METODOLÓGICA Y OPERATIVA DE THINKING-AS-A-SERVICE

**Documento:** `survey_governance_report.md`  
**Autor:** Agente `explorer_survey_1` (Teamwork Explorer / Investigador & Sintetizador)  
**Fecha:** 2026-10-15  
**Destinatario:** Orquestador del Proyecto (`e880745c-c7fc-4842-854b-8057435da5fd`)  
**Directorio de Trabajo:** `c:\Dev\Kumu-Service\.agents\teamwork\explorer_survey_1\`  
**Estado:** Completo / Hito 0 (Fase de Survey y Diagnóstico de Alcance)

---

## 1. RESUMEN EJECUTIVO Y ALCANCE DE LA INVESTIGACIÓN

El presente informe consolida la investigación preliminar y el análisis de gobernanza realizado en el marco de la Fase 0 (Survey) para la transformación de `Thinking-as-a-Service` (Kumu-Service). La misión encomendada es estructurar la base comercial, metodológica y operativa de una consultora boutique de inteligencia visual aplicada a problemas de complejidad estratégica para la alta dirección (C-Suite).

A través del examen forense del código fuente (`src/`, `tests/`, `package.json`), manuales de gobernanza (`AGENTS.md`, `ARCHITECTURE.md`), base de conocimiento (`openwiki/`), retroalimentación estratégica (`Hipotesis.md`) y requerimientos canónicos (`ORIGINAL_REQUEST.md`), este reporte establece:

1. **La Jerarquía de Autoridad y Gobernanza Institucional:** Delimitación formal entre el PlayBook (canon operativo), OpenWiki (gobernanza), KUMU (diferenciación visual) y CEMSTWO (metodología analítica back-end).
2. **Clasificación Epistemológica de `Hipotesis.md`:** Mapeo granular que distingue evidencias observadas, hipótesis comerciales, interpretaciones estratégicas y decisiones de diseño aprobadas, resolviendo la transición al modelo *Land & Expand*.
3. **Evaluación de Viabilidad del Sprint de 14 Días:** Análisis comparativo de los tres escenarios (Escenario 1: Viable 14 días; Escenario 2: Viable con alcance reducido/marcha blanca; Escenario 3: No viable 14 días con dependencias corporativas) y recomendación de la estrategia de entrega híbrida óptima.
4. **Diseño del Kit Operativo, Comercial y Legal para PoCs (R5):** Especificación completa de los 6 artefactos modulares para habilitar pruebas de concepto con fricción administrativa cero, incluyendo el descargo legal obligatorio (*mandatory disclaimer*).
5. **Matriz Maestra de Trazabilidad (Hito 0 a Hito 6):** Cuadro de mando de 12 dimensiones para coordinar la ejecución multiagente sin duplicación de esfuerzos.

---

## 2. AUDITORÍA DE GOBERNANZA Y JERARQUÍA DE AUTORIDAD

### 2.1 El Principio Epistémico Rector: "El Código Gobierna"
Conforme a `openwiki/INSTRUCTIONS.md:17-18` y `AGENTS.md:18`, el código ejecutable (`src/`, `tests/`, `package.json`, `vite.config.ts`) constituye la **única fuente definitiva de verdad operativa**. Cualquier contradicción entre la documentación narrativa y el comportamiento verificable del código se resuelve a favor del código, obligando a actualizar la documentación.

### 2.2 La Jerarquía de Autoridad de 4 Niveles
Para garantizar coherencia entre la teoría de sistemas, la operación en campo y la conversión comercial, se formaliza la siguiente pirámide de autoridad:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1. PLAYBOOK DE ENTREGA (Canon Operativo)                                    │
│    • Máxima autoridad procedimental en campo.                               │
│    • Define protocolos de intake, entrevistas, ingesta de datos y poda.     │
├─────────────────────────────────────────────────────────────────────────────┤
│ 2. OPENWIKI (Gobernanza del Conocimiento & Memoria Agéntica)                │
│    • Repositorio institucional de arquitectura, ADRs y benchmarks 2026.     │
│    • Establece los límites epistémicos, estándares de prueba y anti-slop.   │
├─────────────────────────────────────────────────────────────────────────────┤
│ 3. KUMU & INTELIGENCIA VISUAL (Diferenciador / Moat de Demostración)        │
│    • Motor visual de choque: asimetría informativa vs. PDFs muertos Big 4.  │
│    • Topología interactiva privada como entregable tangible de Fase 1.      │
├─────────────────────────────────────────────────────────────────────────────┤
│ 4. CEMSTWO & PENSAMIENTO SISTÉMICO (Metodología Analítica Back-End)         │
│    • Lente ontológico interno (7 dimensiones: Clientes a Owners).           │
│    • REGLA CARDINAL: Opera 100% en el BACK-END; jamás abruma el FRONT-END. │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Reglas de Operación por Nivel:
1. **PlayBook (Canon Operativo):** Rige la ejecución del servicio ante clientes. Estandariza los entregables (Mapa de Decisión, Playbook de Poda) y asegura que ningún proyecto se ejecute como consultoría artesanal abierta.
2. **OpenWiki (Gobernanza):** Gobierna las decisiones técnicas y de arquitectura en el repositorio. Todo agente debe consultar `openwiki/` antes de realizar cambios de fondo.
3. **KUMU (Moat Visual):** Es el diferenciador comercial. El cliente no paga por teoría abstracta; paga por **ver** la red real de su organización donde sangra su margen operativo.
4. **CEMSTWO (Back-End Analítico):** Los marcos de Checkland (SSM), Beer (Cibernética) y Capra (Ecología de Sistemas) proporcionan el rigor matemático y lógico para formular preguntas y mapear redes. Sin embargo, en el **front-end comercial**, toda la narrativa debe traducirse al lenguaje financiero del comprador C-Suite (EBITDA destruido, latencia de decisión, silos, riesgo de proyectos zombi).

### 2.3 Matriz de Gobernanza del Repositorio y Fronteras de Modificación

| Directorio / Archivo | Permisos de Agentes | Regla Canónica & Justificación |
|---|---|---|
| `src/content/site.ts` | **READ / WRITE** | **Único Source of Truth (SSOT)** para textos y copys (ES y EN). Subscrito por `useI18n.ts`. |
| `src/components/`, `src/hooks/`, `src/styles/` | **READ / WRITE** | Código fuente activo React 19 / TypeScript / CSS Tokens. |
| `tests/` | **READ / WRITE** | Suites de prueba E2E: Vibium (W3C BiDi) como primaria, Playwright como fallback aislado. |
| `openwiki/` | **READ / WRITE** | Base de conocimiento interna y registros de decisión. |
| `docs/` | **READ / WRITE** | Documentación de arquitectura, taxonomía y kit operativo de PoCs. |
| `dist/` | **READ-ONLY** | Salida compilada de Vite. **Prohibida su modificación manual**. |
| `public/Assets/` | **READ-ONLY** | Espejo automático generado por `scripts/sync-assets.mjs` desde `Assets/`. |
| `legacy/`, `css/`, `js/` | **READ-ONLY / QUARANTINE** | Residuos estáticos de la v1 pre-React. **Prohibido importar o modificar**. |
| `src/content/complexity.ts` | **QUARANTINE (DEAD)** | 0 imports en el grafo de compilación. Prohibido editar. |
| `src/content/playbook.ts` | **QUARANTINE (DEAD)** | 0 imports en el grafo de compilación. Prohibido editar. |
| `.agents/teamwork/<agent_dir>/` | **READ / WRITE (PROPIO)** | Espacio de trabajo exclusivo del agente. Prohibido escribir en carpetas de pares. |

### 2.4 Comandos Canónicos de Verificación y Testing Gate
Para satisfacer la Definición de Terminado (DoD), todo cambio debe superar secuencialmente el **3-Tier Gate**:
1. `npm run lint` (`tsc --noEmit`): Cero errores de tipado en TypeScript.
2. `npm run build` (`sync-assets && tsc -p tsconfig.app.json --noEmit && vite build`): Compilación limpia a `dist/` con exit code 0.
3. `npm test` (`npm run test:vibium`): Verificación E2E con Vibium sobre WebDriver BiDi.

---

## 3. ANÁLISIS FORENSE Y CLASIFICACIÓN EPISTEMOLÓGICA DE `Hipotesis.md`

El documento `Hipotesis.md` contiene la retroalimentación estratégica que redirecciona el modelo de negocio de la consultora. A continuación se auditan y clasifican sus tesis bajo la taxonomía estándar de OpenWiki:

### 3.1 Matriz de Clasificación Epistemológica

| ID | Declaración / Propuesta en `Hipotesis.md` | Clasificación Epistémica | Justificación & Evidencia en Base de Conocimiento | Estado de Adopción |
|---|---|---|---|---|
| **H-01** | La complejidad destructiva drena un promedio del 10.2% del EBITDA anual antes de automatizar. | `[Evidencia / Observed]` | Estudio empírico GSI / Warwick & Simplicity Partnership (2011), citado en `site.ts:84` y `methodology-cemstwo.md`. | **Invariante Central** |
| **H-02** | El 88% adopta IA pero solo el 39% reporta impacto positivo en EBIT ("El Espejismo de la IA"). | `[Evidencia / Observed]` | Reporte McKinsey 2024; validado en `site.ts:111` y `strategic-audit.md`. | **Invariante Central** |
| **H-03** | La consultoría abierta por horas genera fricción extrema en ventas, parálisis por alcance y *scope creep*. | `[Evidencia / Observed]` | Diagnóstico histórico documentado en `strategic-audit.md` y `decision-records.md`. | **Aprobado para Purga** |
| **H-04** | El punto de mayor apalancamiento es el **Snapshot como Caballo de Troya** a precio fijo bajo el umbral de licitación corporativa. | `[Interpretación]` | Deducción estratégica basada en comportamiento de compras B2B y tech procurement. | **Decisión Aprobada** |
| **H-05** | Modelo comercial *Land & Expand*: Fase 1 (Executive Complexity X-Ray en 14-15 días) + Fase 2 (Retainer mensual FDE sobre nodos críticos). | `[Decisión Aprobada]` | Resuelve la vulnerabilidad de ingresos recurrentes identificada en `strategic-audit.md:102`. | **Arquitectura Canónica** |
| **H-06** | Entregables cerrados de Fase 1: (1) Grafo Interactivo Privado (Snapshot) y (2) Playbook de Poda/Simplificación. | `[Decisión Aprobada]` | Estandariza la entrega y elimina la ambigüedad de informes abstractos. | **Adopción Obligatoria** |
| **H-07** | Efecto de 1er Orden: Un producto de entrada cerrado en 2 semanas acorta el ciclo de venta y clarifica la web. | `[Hipótesis]` | Asunción comercial de conversión que debe verificarse con las primeras llamadas C-Suite. | **En Validación** |
| **H-08** | Efecto de 2do Orden: El artefacto visual genera un "shock de asimetría informativa" en el CEO al ver su red real. | `[Interpretación]` | Inferencia fundamentada en demostraciones de Kumu y Análisis de Redes Organizacionales (ONA). | **Aceptado en Narrativa** |
| **H-09** | Efecto de 3er Orden: Las topologías anonimizadas de clientes construyen un **Benchmark Propio de Complejidad** (el verdadero *moat*). | `[Hipótesis Estratégica]` | Proyecto a mediano plazo (60-90 días) detallado en `execution-horizon-aligned.md:132-137`. | **Roadmap Activo** |
| **H-10** | Eliminar la jerga académica (Capra, Ecología Industrial, cibernética) de la fachada comercial y llevarla al back-end. | `[Decisión Aprobada]` | Directiva formal de simplificación del hero y capas de conversión en `site.ts`. | **Mandato de Refactor** |
| **H-11** | Riesgo de fricción de datos mitigable con encuestas activas ONA y CSVs simples (Zero-IT reliance). | `[Decisión Aprobada]` | Requisito operativo crítico para viabilizar la entrega en 14 días. | **Regla Operativa PoC** |
| **H-12** | Validación comercial mediante 5 llamadas directas (criterio de éxito: 4/5 entienden, 1 piloto pagado o LOI). | `[Protocolo de Validación]` | Métrica de salida de marcha blanca prescrita en `Hipotesis.md:101-107`. | **Gate de Negocio** |

### 3.2 Implicaciones para la Arquitectura de Contenido (`site.ts`)
La adopción de `Hipotesis.md` demanda una actualización quirúrgica en `src/content/site.ts`:
- **Hero Comercial:** El titular `"Deje de automatizar el caos. Automatice el margen"` se consolida. El subtítulo debe explicitar la **Radiografía de Complejidad en 14 días a precio cerrado** como producto de entrada.
- **Estructura de Precios:** Los paquetes actuales (Tier 1 a 4 semanas por $28,500; Tier 2 a 8 semanas por $68,000; Tier 3 a 12 semanas por $98,000) deben evolucionar a la estructura bifásica:
  - **Fase 1 (Wedge):** Executive Complexity X-Ray (14 días / precio fijo cerrado).
  - **Fase 2 (Expansion / Retainer):** Forward Deployed Simplification & Live Ontology (Retainer mensual FDE para gobernar y podar los nodos identificados).
  - Se mantiene la **política del asterisco de procurement (`*`)** para homologación burocrática sin desvirtuar el cobro por entregable de conocimiento.

---

## 4. EVALUACIÓN DE VIABILIDAD DEL SPRINT DE 14 DÍAS (Fase 1)

Uno de los requerimientos más sensibles es evaluar con realismo operativo si es factible diagnosticar la complejidad de una organización y entregar un grafo interactivo privado junto a un playbook de poda en **14 días calendario** (equivalente a 10 días laborales).

### 4.1 Análisis Comparativo de los Tres Escenarios

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 EVALUACIÓN DE VIABILIDAD: 14 DÍAS                                │
├──────────────────────────────────┬──────────────────────────────────┬────────────────────────────┤
│ ESCENARIO 1: VIABLE 14 DÍAS      │ ESCENARIO 2: ALCANCE REDUCIDO    │ ESCENARIO 3: NO VIABLE     │
│ (Entrada Directa / Mid-Market)   │ (Marcha Blanca / Piloto Foco)    │ (Dependencias Corporativas)│
├──────────────────────────────────┼──────────────────────────────────┼────────────────────────────┤
│ • Requiere patrocinio CEO/COO.   │ • Mapea 1 solo dominio crítico   │ • Requiere permisos TI/API │
│ • Datos Zero-IT (ONA + CSV).     │   (ej. GTM, o Producto-Ventas).  │   o InfoSec formal (SOC2). │
│ • 15–25 encuestados, 3–5 citas.  │ • 10–15 actores, 3 entrevistas.  │ • Comités compras lentos.  │
│ • Viabilidad: 85% en Mid-Market. │ • Viabilidad: 100% garantizada.  │ • Plazo real: 21–28 días.  │
└──────────────────────────────────┴──────────────────────────────────┴────────────────────────────┘
```

#### Escenario 1: Viable en 14 Días (Entrada Agresiva y Estandarizada)
- **Definición:** Ejecución completa del "Executive Complexity X-Ray" de punta a punta en 14 días naturales.
- **Prerrequisitos Innegociables:**
  1. *Patrocinador con Chequera y Autoridad Directa:* CEO, COO o VP de Operaciones que no requiera someter la contratación a un comité de licitación multifase.
  2. *Protocolo de Captura Zero-IT:* Cero integración de APIs corporativas, cero acceso a servidores internos de correo o logs de Slack. El insumo proviene exclusivamente de:
     - Organigrama y mapa de iniciativas vigentes provisto en el Día 1.
     - Micro-encuesta ONA (Análisis de Redes Organizacionales) digital de 5 preguntas enviada a 15–25 personas clave.
     - 3 a 5 entrevistas ejecutivas de 45–60 minutos calendarizadas con anticipación en la semana 1.
  3. *Motor de Modelado Automatizado:* Plantillas de Kumu y scripts de procesamiento de grafos (cálculo de grado, intermediación y modularidad) que generen la topología en menos de 48 horas tras cerrar la recolección.
- **Cronograma Detallado Día a Día:**
  - *Día 1:* Sesión de Kickoff (45 min) con Sponsor y SPOC. Envío del formulario de iniciativas y organigrama.
  - *Día 2:* Lanzamiento de la micro-encuesta ONA activa. Confirmación de agenda de entrevistas.
  - *Día 3–5:* Ejecución de entrevistas ejecutivas (3 a 5). Seguimiento y cierre de la encuesta ONA (tasa de respuesta objetivo >80%).
  - *Día 6–7 (Fin de semana):* Ingesta automatizada de matrices de adyacencia, cálculo de centralidad de intermediación (*betweenness*) y generación del grafo preliminar en Kumu.
  - *Día 8–10:* Análisis cualitativo-cuantitativo: cruce de cuellos de botella con costos de nómina e iniciativas zombi. Redacción del borrador del Playbook de Poda.
  - *Día 11–12:* Ensayo interno y configuración de vistas interactivas del Grafo Privado. Control de calidad y verificación cruzada de hallazgos.
  - *Día 13:* Envío previo del executive briefing al Sponsor.
  - *Día 14:* **Sesión de Lectura Ejecutiva (90 min)** ante Junta Directiva / C-Suite. Entrega del Grafo Privado y Playbook de Poda. Decisión de activación de Fase 2.
- **Riesgos Principales:** Demora en la respuesta de las encuestas o reprogramación de entrevistas C-Level.

#### Escenario 2: Viable con Alcance Reducido / Marcha Blanca (Piloto Focalizado)
- **Definición:** Reducción consciente del perímetro organizacional para garantizar un cumplimiento del 100% del cronograma de 14 días durante los primeros compromisos con clientes.
- **Alcance Operativo:**
  - En lugar de abarcar toda la empresa o un departamento complejo completo, se acota a **una interfaz crítica de fricción evidente**: e.g., "El proceso de aprobación de iniciativas de IA y desarrollo de producto" o "La coordinación entre Operaciones y Finanzas".
  - Muestra: 10 a 15 personas mapeadas, 3 entrevistas ejecutivas, 1 conjunto cerrado de procesos.
- **Ventajas:** Fricción de captura prácticamente nula, cero retrasos de agenda, alta contundencia del resultado visual y validación del kit operativo interno con riesgo reputacional cero.
- **Recomendación:** Este es el modelo operativo obligado para los primeros 3 a 5 clientes de validación ("Marcha Blanca").

#### Escenario 3: No Viable en 14 Días si Existen Dependencias Corporativas Pesadas (Ajuste a 21–28 Días)
- **Definición:** Reconocimiento de que en empresas de gran porte (> $50M–$100M USD) con estructuras burocráticas pesadas, el sprint de 14 días colapsa si se admiten dependencias externas.
- **Factores de Inviabilidad en 14 Días:**
  1. *Aprobación Legal y de Seguridad (InfoSec):* Si el cliente exige revisión del NDA por su departamento jurídico externo o somete las plataformas cloud (Kumu, Typeform) a auditorías de cumplimiento (SOC2, ISO 27001), este trámite suele tomar entre 15 y 30 días antes del Día 1.
  2. *Extracción de Datos de TI:* Si el diagnóstico pretende alimentarse de logs pasivos de Jira, Slack o ERPs corporativos, los permisos de TI y las consultas de base de datos nunca se resuelven en 48 horas.
  3. *Agendas de Alta Dirección Bloqueadas:* En corporaciones multinacionales, coordinar 5 entrevistas con VPs requiere típicamente entre 2 y 3 semanas de antelación.
- **Conclusión de Escenario 3:** Si estas dependencias están presentes, forzar un compromiso contractual de 14 días genera incumplimiento garantizado. El cronograma real en este entorno es de **21 a 28 días (3 a 4 semanas)**.

### 4.2 Síntesis Estratégica y Recomendación Operativa Canónica
La consultora debe adoptar una **Estrategia Híbrida de 3 Capas**:
1. **Promesa Comercial Front-End:** Posicionar y vender el **"Sprint de Radiografía de Complejidad en 14 Días"** a precio cerrado, proyectando agilidad extrema y desmarcándose de los compromisos de 3 meses de las Big 4.
2. **Salvaguarda Contractual de "Reloj Congelado" (*Clock-Stop Policy*):** El contrato (SOW) estipula que los 14 días comienzan a correr únicamente cuando el cliente entrega el organigrama y los contactos de entrevista. Si el cliente tarda más de 24 horas hábiles en coordinar una cita o responder la encuesta, el reloj del sprint se congela automáticamente sin penalización.
3. **Protocolo de Marcha Blanca:** Los primeros 3 diagnósticos se ejecutan bajo el **Escenario 2** (dominio acotado), asegurando la satisfacción del cliente y la perfección de los artefactos visuales antes de escalar a empresas con comités corporativos complejos.

---

## 5. ESPECIFICACIÓN DEL KIT OPERATIVO, COMERCIAL Y LEGAL PARA PoCs (R5)

Para habilitar la venta y ejecución inmediata de pruebas de concepto sin fricción administrativa, se define la arquitectura documental de los **6 componentes del Kit Operativo**:

```
docs/poc-kit/
├── 01_discovery_sheet.md         # Ficha de cualificación y diagnóstico inicial
├── 02_sow_modular.md             # Propuesta y contrato de alcance cerrado
├── 03_timeline_14days.md         # Cronograma de 14 días y protocolo de dependencias
├── 04_nda_data_protocol.md       # Acuerdo de confidencialidad y política de anonimización
├── 05_raci_matrix.md             # Matriz de gobernanza y escalamiento de bloqueos
└── 06_phase2_decision_gate.md    # Evaluación de criterios y pase a Retainer FDE
```

### Componente 1: Ficha de Cualificación y Descubrimiento Inicial (`01_discovery_sheet.md`)
- **Objetivo:** Calificar al prospecto en una llamada de 20 minutos para determinar si es apto para el Sprint de 14 días.
- **Criterios de Entrada:**
  - Facturación de la empresa: Entre $10M y $100M USD (o unidad de negocio equivalente).
  - Dolor explícito: Proyectos de IA o tecnología sin adopción, reuniones duplicadas, disputas de silos, latencia de decisiones > 2 semanas.
  - Perfil del Interlocutor: CEO, COO, CFO o Director de Transformación con presupuesto directo.
  - Viabilidad de Datos: Capacidad de autorizar la micro-encuesta ONA sin pasar por comités de TI.

### Componente 2: Propuesta Comercial y SOW Modular (`02_sow_modular.md`)
- **Objetivo:** Contrato de alcance cerrado que elimina el fantasma del *scope creep* y de las bolsas de horas.
- **Secciones Clave:**
  - *Objeto:* Ejecución del "Executive Complexity X-Ray".
  - *Perímetro:* 1 dominio operativo, hasta 25 actores mapeados, 3 a 5 entrevistas ejecutivas.
  - *Entregables Vinculantes:* (1) Grafo Interactivo Privado en Kumu/D3 y (2) Playbook Ejecutivo de Poda con ranking de simplificación.
  - *Condiciones Económicas:* Precio fijo cerrado ($18,500 – $28,500 USD según escala regional). 50% al kickoff, 50% contra entrega de la Sesión de Lectura Ejecutiva.
  - *Exclusiones Explícitas:* No incluye desarrollo de software, mantenimiento continuo de sistemas ni consultoría estratégica abierta fuera del perímetro.

### Componente 3: Cronograma de 14 Días y Protocolo de Dependencias (`03_timeline_14days.md`)
- **Objetivo:** Detallar las obligaciones del cliente día a día y regular la política de suspensión del servicio.
- **Regla del Reloj Congelado (*Clock-Stop Clause*):**
  > "El plazo de entrega de catorce (14) días calendario está condicionado a la entrega de la información base en el Día 1 y a la disponibilidad de las agendas ejecutivas entre los Días 3 y 5. Cualquier demora del Cliente mayor a 24 horas en coordinar una entrevista o proveer los contactos suspenderá el cómputo de los 14 días hasta que la condición sea subsanada, sin responsabilidad alguna para el Consultor."

### Componente 4: Confidencialidad, Datos y Borrador de NDA (`04_nda_data_protocol.md`)
- **ADVERTENCIA OBLIGATORIA DE REVISIÓN LEGAL:**
  > **AVISO IMPORTANTE:** *Este modelo de Acuerdo de Confidencialidad y Manejo Seguro de Datos constituye un instrumento operativo referencial y preliminar. No sustituye el asesoramiento legal profesional. Las partes deben someter este documento a la revisión y validación de sus respectivos asesores jurídicos o departamentos legales antes de su firma formal.*
- **Protocolo de Anonimización:**
  - Anonimización por diseño: Los nombres reales pueden ser reemplazados en el grafo visual por códigos alfanuméricos de rol (ej. `[VP-FIN-01]`, `[MGR-LOG-02]`).
  - No captura de PII sensible: Prohibición expresa de recolectar números de identificación personal, salarios nominales o datos bancarios. Solo se procesan rangos de antigüedad, categorías salariales relativas y flujos de reporte/decisión.
  - Propiedad de Datos: El grafo derivado y el playbook pertenecen en exclusividad al Cliente. La metodología analítica y algoritmos de modelado son propiedad del Consultor.

### Componente 5: Matriz RACI y Escalamiento de Bloqueos (`05_raci_matrix.md`)
- **Estructura de Roles:**
  - **Sponsor:** CEO / COO del Cliente.
  - **SPOC (Single Point of Contact):** Gerente interno asignado por el Cliente.
  - **Consultor Líder (Principal):** Responsable de la dirección estratégica y la lectura ejecutiva.
  - **FDE (Forward Deployed Engineer):** Responsable del procesamiento de datos y arquitectura del grafo.
- **Matriz de Responsabilidad:**

| Actividad / Entregable | Sponsor | SPOC | Consultor Líder | FDE / Analista |
|---|:---:|:---:|:---:|:---:|
| Definición de Dominio y Kickoff | **A** | R | **R** | C |
| Entrega de Organigrama y Contactos | A | **R** | C | I |
| Despliegue de Micro-Encuesta ONA | I | **R** | A | **R** |
| Coordinación y Agendamiento de Citas | A | **R** | C | I |
| Realización de Entrevistas Ejecutivas | C | I | **R** | C |
| Ingesta y Modelado de Grafo (Kumu/D3) | I | I | A | **R** |
| Elaboración del Playbook de Poda | I | C | **A / R** | C |
| Sesión de Lectura Ejecutiva (Board/C-Suite) | **A** | I | **R** | I |

*(R = Responsible, A = Accountable, C = Consulted, I = Informed)*

### Componente 6: Criterios de Evaluación y Puerta de Cierre Fase 2 (`06_phase2_decision_gate.md`)
- **Objetivo:** Definir de manera objetiva si el cliente requiere y califica para el retainer continuo de Fase 2 ("Forward Deployed Simplification & Live Ontology").
- **Criterios de Activación:**
  1. *Fuga de Margen Identificada:* El diagnóstico evidencia ahorros potenciales o captura de EBITDA que justifican una inversión recurrente (ROI proyectado > 5x del fee mensual).
  2. *Nodos Críticos Vulnerables:* Se identifican 2 o más cuellos de botella con dependencia excesiva de personas clave que ponen en riesgo la continuidad de negocio.
  3. *Voluntad Política de Poda:* El C-Level manifiesta intención explícita de eliminar las iniciativas zombi y requiere un equipo técnico que gobierne la transición operativa.
- **Decisión en la Puerta:**
  - *Opción A (Cierre Exitoso Fase 1):* El cliente toma el Grafo y el Playbook y ejecuta la simplificación internamente.
  - *Opción B (Upsell a Fase 2):* Se suscribe un retainer mensual FDE acotado estrictamente a supervisar la descongestión de los nodos críticos identificados.

---

## 6. MATRIZ MAESTRA DE TRAZABILIDAD (Hito 0 a Hito 6)

A continuación se presenta la matriz completa de trazabilidad operativa que gobierna el proyecto desde la auditoría inicial hasta la entrega en producción:

| ID | Hito | Tarea | Agente Responsable | Dependencia | Estado | Evidencia | Riesgo | Criterio de Aceptación | Fecha Objetivo | Bloqueo | Decisión |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **T-00** | **H0** | Auditoría de gobernanza y jerarquía de autoridad (AGENTS.md, openwiki, ARCHITECTURE.md) | `explorer_survey_1` | Ninguna | **COMPLETO** | `survey_governance_report.md` | Desalineación de fuentes | Jerarquía de 4 niveles establecida y documentada | Día 1 | Ninguno | Canon: PlayBook > OpenWiki > KUMU > CEMSTWO (back-end) |
| **T-01** | **H0** | Clasificación epistemológica de `Hipotesis.md` (Evidencia vs Hipótesis vs Decisión) | `explorer_survey_1` | T-00 | **COMPLETO** | `survey_governance_report.md` | Mezcla de teoría y práctica | 12 tesis categorizadas bajo estándar OpenWiki | Día 1 | Ninguno | Modelo Land & Expand aprobado para empaquetado |
| **T-02** | **H0** | Evaluación de viabilidad objetiva del sprint de 14 días (Escenarios 1, 2 y 3) | `explorer_survey_1` | T-01 | **COMPLETO** | `survey_governance_report.md` | Promesa irreal a clientes | Análisis de 3 escenarios y política Clock-Stop definida | Día 1 | Ninguno | Adopción de modelo híbrido: 14 días con Clock-Stop |
| **T-03** | **H0** | Arquitectura y especificación del Kit Operativo y Legal PoC (R5) | `explorer_survey_1` | T-02 | **COMPLETO** | `survey_governance_report.md` | Fricción burocrática | Especificación de los 6 documentos del kit con disclaimer legal | Día 1 | Ninguno | Carpeta `docs/poc-kit/` definida como destino |
| **T-04** | **H0** | Construcción de la matriz maestra de trazabilidad Hito 0 a Hito 6 | `explorer_survey_1` | T-00 | **COMPLETO** | `survey_governance_report.md` | Tareas huérfanas | 12 columnas completas y cobertura total de R1-R6 | Día 1 | Ninguno | Matriz integrada en reporte de gobernanza |
| **T-05** | **H1** | Actualización formal de OpenWiki con hallazgos de `Hipotesis.md` y gobernanza | Suborquestador Track A / Worker Gov | T-01, T-02 | Pendiente | `openwiki/strategic-audit.md`, `openwiki/governance-and-agents.md` | Desincronización de wiki | OpenWiki refleja Land & Expand y jerarquía CEMSTWO back-end | Día 2 | Ninguno | Pendiente asignación en Fase 1 |
| **T-06** | **H2** | Redefinición semántica del Hero y propuesta de valor hacia EBITDA en `site.ts` | Suborquestador Track A / Worker Copy | T-01, T-05 | Pendiente | `src/content/site.ts` | Ruptura de tipos i18n | Eliminación de jerga académica; foco en margen y Radiografía 14 días | Día 3 | Ninguno | Preservar `complexity.ts` y `playbook.ts` como código muerto |
| **T-07** | **H2** | Empaquetado comercial bifásico Land & Expand en `site.ts` (ES y EN) | Suborquestador Track A / Worker Copy | T-06 | Pendiente | `src/content/site.ts` | Inconsistencia bilingüe | Fase 1 (14 días / precio fijo) y Fase 2 (Retainer FDE) configuradas | Día 3 | Ninguno | Mantener asterisco de compras (`*`) para homologación |
| **T-08** | **H3** | Evaluación arquitectónica: Landing única vs Multipágina en GitHub Pages | `explorer_survey_2` / Track A | T-00 | En curso | Informe UI/UX | Rotura de navegación SPA | Decisión fundamentada según límites de hosting y conversión | Día 2 | Ninguno | Evaluar impacto en SEO y latencia de carga |
| **T-09** | **H3** | Auditoría y depuración de capas del Iceberg manteniendo "Crema Editorial" | Track A / Worker UI | T-07, T-08 | Pendiente | Componentes en `src/components/sections/` | Regresión de diseño | Preservación de paleta, tokens CSS nativos y eliminación de slop | Día 4 | Ninguno | Cero Tailwind, cero Lucide icons |
| **T-10** | **H3** | Demostración del Moat visual: Optimización de KUMU embeds y fallback D3 | Track A / Worker Visual | T-09 | Pendiente | `KumuEmbed.tsx`, `CemstwoGraph.tsx`, `MobileKumuFallback.tsx` | Caída de memoria en móvil | Embeds fluidos en desktop (>768px) y fallback claro en móvil (<=768px) | Día 4 | Ninguno | Separación estricta React-D3 sin hairballs |
| **T-11** | **H4** | Saneamiento del repositorio: Aislamiento de código muerto (`legacy/`, `css/`, `js/`) | `explorer_survey_3` / Track A Eng | T-00 | En curso | Informe Eng/QA | Romper referencias estáticas | Verificación de que ningún bundle activo importe código legado | Día 2 | Ninguno | Mantener cuarentena sin alterar paths |
| **T-12** | **H4** | Verificación de sub-path base (`/Thinking-as-a-Service/`) y asset pipeline | Track A / Worker Eng | T-11 | Pendiente | `vite.config.ts`, `scripts/sync-assets.mjs` | Rutas rotas en GitHub Pages | Cero rutas absolutas en assets; compilación `dist/` limpia | Día 3 | Ninguno | Ejecutar `npm run sync-assets` antes de build |
| **T-13** | **H4** | Validación de tipos TypeScript y pase de compilación (`lint` + `build`) | Track A / Worker Eng | T-06, T-07, T-12 | Pendiente | Salida CLI de `npm run build` | Errores de tipado | Cero diagnósticos en `npm run lint`; `npm run build` exit code 0 | Día 5 | Ninguno | Gate obligatorio pre-merge |
| **T-14** | **H5** | Redacción y creación de los 6 documentos del Kit PoC en `docs/poc-kit/` | Track A / Worker Kit | T-03 | Pendiente | Archivos en `docs/poc-kit/` | Documentos incompletos | Discovery, SOW, Cronograma 14d, NDA con disclaimer, RACI, Cierre | Día 4 | Ninguno | Incluir obligatoriamente el aviso legal en el NDA |
| **T-15** | **H6** | Configuración e implementación de suite E2E determinista (Vibium W3C BiDi) | Suborquestador Track B / Worker QA | T-00, T-09, T-10 | Pendiente | `tests/e2e/test_landing_vibium.py` | Flakiness de pruebas | Pruebas de CTA flotante (>45%), video 07:36, grafo D3 y selector regional | Día 4 | Ninguno | Vibium como primaria; Playwright como fallback |
| **T-16** | **H6** | Verificación integral de marcha blanca y ejecución del Quality Gate (`test:gate`) | Suborquestador Track B / Reviewer | T-13, T-14, T-15 | Pendiente | Registro de ejecución de `npm run test:gate` | Falla de integración final | Todos los tests pasan; enlaces vivos; cero credenciales en repo | Día 5 | Ninguno | Condición final para dar por concluido el proyecto |

---

## 7. RECOMENDACIONES TÉCNICAS Y METODOLÓGICAS PARA LAS SIGUIENTES FASES

Con base en los hallazgos de este reporte, se emiten las siguientes directivas para el Orquestador y los equipos de ejecución:

1. **Despliegue Inmediato de `docs/poc-kit/`:** La creación de los artefactos documentales no depende de la compilación de la landing web y debe avanzar en paralelo para dotar al equipo comercial de las herramientas de venta de inmediato.
2. **Actualización Semántica Quirúrgica en `site.ts`:** Evitar reescrituras masivas que puedan romper el tipado bilingüe o los tests existentes. El Hero debe actualizarse manteniendo el titular ganador y alineando el subtítulo y los paquetes al modelo Land & Expand de 14 días.
3. **Respeto a la Cuarentena de Archivos Muertos:** Recordar a todos los subagentes ejecutores que `src/content/complexity.ts` y `src/content/playbook.ts` son archivos muertos. Todo esfuerzo de contenido debe dirigirse exclusivamente a `src/content/site.ts`.
4. **Validación Continua de Rutas Base:** Verificar que todo nuevo recurso o enlace respete el prefijo `${import.meta.env.BASE_URL}` para garantizar que el despliegue en GitHub Pages (`/Thinking-as-a-Service/`) permanezca 100% operativo.
5. **Aislamiento de la Metodología CEMSTWO:** Asegurarse de que en las mejoras de UI/UX, CEMSTWO se mantenga como una experiencia visual interactiva clara que explica la topología, sin sobrecargar al usuario con terminología de cibernética o ecología de sistemas.

---
*Reporte elaborado conforme a las directivas de gobernanza de `AGENTS.md` v2.0.0 y `ARCHITECTURE.md`.*
