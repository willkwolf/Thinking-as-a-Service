# Roadmap actualizado: producto codificado, precio como sistema, prueba de resultados

**Respuesta directa:** El roadmap original *mencionaba* “empaquetar como producto” (P1#5) y “probar con resultados” (P0#1), pero **no codificaba ninguno de los dos en una especificación concreta de producto**. “Precio como sistema” estaba ausente. El roadmap trataba la productización como un ejercicio de *etiquetado*, no de *diseño de producto*. La evidencia de mercado de 2026 muestra que el modelo diagnostic-first ya no es opcional: es el punto de entrada disputado del gasto en consultoría de IA. Esta actualización corrige eso al especificar un producto de diagnóstico nombrado, de alcance fijo, precio fijo y entregables fijos, con una capa de datos defendible, y al re-secuenciar el roadmap alrededor de ese producto.


## Evidencia: el mercado de 2026 ha convertido el diagnóstico en producto

El cambio de mercado más importante desde la auditoría original: **el sprint de diagnóstico pagado se ha convertido en el engagement de entrada estándar para la consultoría de IA, y las firmas que lo regalan están perdiendo la posición de primer movimiento.**

| Evidencia | Fuente |
|---|---|
| West Monroe lanzó su Agentic Transformation Service Offering el 10 de diciembre de 2025, con un **taller de descubrimiento pagado** como puerta de entrada | Upshift analysis, sep 2026 |
| Los programas Salesforce AI Accelerator y Zero Legacy de Slalom siguen el mismo patrón: **un sprint con resultado definido que el cliente paga**, luego el engagement de construcción | Upshift |
| 88% de los compradores en Q1 2026 reportaron haber pagado a consultores por trabajo de IA en los 12 meses previos, frente a 81% el año anterior | Source Global Research vía Upshift |
| El CEO de BCG: tres cuartas partes de los **casos de IA más grandes de la firma ahora se ejecutan con acuerdos de honorarios variables** | WSJ vía Upshift |
| 27% de los proyectos de consultoría ahora incorporan IA generativa; 40% de las firmas venden servicios relacionados con IA | SPI Research 2026, 509 firmas |
| Se espera que los ingresos recurrentes por IP **superen el 25% de la facturación de consultoría para 2028** | Everest Group |
| Globant cobra por **resultados y consumo en lugar de horas** mediante AI Pods basados en tokens | Globant, 2026 |
| Cognizant expone **tarjetas de tarifas tokenizadas** que fijan el precio del trabajo en un continuo desde descubrimiento totalmente humano hasta híbrido y agéntico | Llamada de resultados de Cognizant, 2026 |

La implicación estratégica es inequívoca: **el diagnóstico ya no es una llamada gratuita de scoping. Es el producto.** Las firmas que todavía lo tratan como un ejercicio de generación de leads están compitiendo contra firmas que lo facturan, lo nombran y lo usan para generar datos.

La amenaza competitiva también se ha agudizado. Anthropic y Blackstone lanzaron una **firma de servicios empresariales AI-native de $1.5B** en mayo de 2026, apuntando a empresas medianas con ingenieros y modelos embebidos. OpenAI lanzó su Deployment Company con **más de $4B**, adquiriendo Tomoro por ~150 ingenieros forward-deployed, con Bain Capital, Bain & Company, Capgemini y McKinsey entre sus inversores. Ambos venden el trabajo de consultoría, no las herramientas. Julien Bek de Sequoia llama a la consultoría de gestión una **oportunidad de $300–400B**, con la IA haciendo el trabajo analítico y los humanos manteniendo la decisión de juicio.

La decisión de juicio del comprador es precisamente el territorio de la empresa auditada. Pero la ventana para productizar ese juicio se está cerrando.


## Por qué el roadmap original se quedó corto

| Elemento del roadmap original | Problema | Qué faltaba |
|---|---|---|
| **P1#5: “Crear un producto nombrado”** | Trataba el nombramiento como el producto. No especificaba alcance, precio fijo, formato de entregable ni qué lo hace repetible sin el principal | Una especificación de producto, no una etiqueta |
| **P0#2: “Reformular la página de precios”** | Mantenía tarifas por hora como base de costo. No fijaba el precio del diagnóstico como un sistema | Una arquitectura de precio fijo independiente de las horas |
| **P0#1: “Agregar caso anonimizado”** | Buen instinto, pero un caso de estudio no es prueba de repetibilidad | Un activo de prueba estructurado — aunque sea cualitativo — que muestre que el método produce la misma *categoría* de hallazgo en distintas organizaciones |
| **P1#6: “Diseñar retainer de gobernanza”** | Dirección correcta, pero sin un diagnóstico productizado, el retainer no tiene ancla | Un diagnóstico que genere los datos que el retainer monitorea |
| **P2#9: “Codificar el diagnóstico”** | Secuenciado *después* de la productización, cuando debería ser *el* paso de productización | La codificación no es una actividad de escala; es el producto |

El problema de fondo: el roadmap original asumía que la empresa podía productizar *alrededor* del diagnóstico mientras seguía vendiendo el diagnóstico como un engagement de consultoría. La evidencia de mercado muestra lo contrario. **El diagnóstico debe convertirse en el producto antes de que el retainer pueda convertirse en el sistema.**


## El producto codificado: especificación

Este es el producto que la empresa debería construir. Está diseñado para ser entregable por un analista capacitado, no solo por el principal, y para generar un activo de datos propietario que los competidores no pueden ingeniería inversa solo a partir del entregable.

### Nombre del producto

**Complexity Diagnostic** (nombre de trabajo; la empresa debería elegir un nombre propio y descriptivo — p. ej., “Simplicity Audit”, “Organizational Complexity Scan”, “Pre-AI Diagnostic”). El nombre importa menos que la especificación. Lo que importa es que sea **alcance fijo, precio fijo, duración fija y entregable fijo.**

### Arquitectura del producto

| Elemento | Especificación | Justificación |
|---|---|---|
| **Duración** | 3 semanas (comprimido desde 3 meses) | Evidencia de mercado: los sprints de diagnóstico duran 2–6 semanas. Un diagnóstico de 3 meses es demasiado largo para el primer engagement pagado; crea espacio para competidores y retrasa la decisión del comprador |
| **Precio** | Honorario fijo, $18,000–$28,000 según tamaño de la organización | Los $28,500 originales por 3 meses son defendibles solo si el entregable es sustancialmente más que un diagnóstico. Para un diagnóstico de 3 semanas, el precio debe estar en el rango que el comprador puede aprobar sin una reunión de socios. Anclas de mercado: €18–28k por diagnósticos de 4 semanas; $5,000–$25,000 para ofertas productizadas centrales |
| **Input requerido del cliente** | Datos organizacionales (headcount, líneas de reporte, procesos clave, iniciativas recientes de IA/automatización), 3–5 entrevistas con stakeholders (60 min cada una), acceso a organigramas o documentación de flujos existentes | El diagnóstico no debe requerir una preparación extensa del cliente. El valor está en el análisis, no en la capacidad del cliente para prepararse |
| **Método analítico** | Mapeo de red de flujos de decisión y estructuras de dependencia usando el enfoque existente de la empresa; análisis CATWOE/CEMSTWO; scoring de Simplicity Matrix | Este es el IP central. El método ya está descrito en el sitio web. El paso de productización es empaquetarlo en un proceso repetible de 3 semanas |
| **Entregable (formato fijo)** | (1) **Complexity Map** — red visual de flujos de decisión, cuellos de botella y puntos únicos de falla; (2) **Value-at-Risk Score** — pérdida estimada de EBITDA por complejidad, expresada en los términos financieros del cliente; (3) **AI Readiness Assessment** — dónde la IA puede crear valor vs. dónde acelerará el desperdicio; (4) **90-Day Simplification Roadmap** — acciones priorizadas con responsables asignados; (5) **Executive Readout** — sesión de 90 minutos con el comprador económico | El entregable es un **conjunto de documentos**, no un informe de consultoría. Tiene una estructura consistente entre engagements, que es lo que lo hace repetible y vendible. El readout ejecutivo no es un pitch deck; es la entrega de hallazgos |
| **Qué no es** | No es un deck de estrategia. No es un pitch para trabajo posterior. No es una recomendación tecnológica. | La evidencia de mercado es explícita: “El sprint es la oferta, no una llamada gratuita de scoping ni un teaser. Tiene nombre, precio y alcance.” |
| **Datos capturados (interno)** | Patrones anonimizados de mapeo de red: tipos de nodos, scores de complejidad, frecuencia de cuellos de botella, sector industrial, tamaño de organización | Esta es la capa de defensibilidad. Ver abajo |

### La capa de defensibilidad: datos de benchmark propietarios

La especificación de producto anterior es **necesaria pero no suficiente** para la defensibilidad. Un competidor con credenciales equivalentes podría replicar el método después de observar el entregable. El moat no es el método; es el **activo de datos cross-client** que se acumula al ejecutar el método repetidamente.

La evidencia es clara en este punto: “Los datos cross-client son una de las formas más defendibles de IP que una firma de servicios profesionales puede poseer, porque ningún cliente individual puede replicarlos.” Gallup construyó StrengthsFinder alrededor de millones de respuestas, haciendo sus benchmarks más creíbles que los de cualquier competidor. La evaluación genera ingresos, genera datos y genera leads simultáneamente.

**Especificación del activo de datos:**

| Elemento de datos | Qué se captura | Mecanismo de defensibilidad |
|---|---|---|
| **Patrones de complejidad** | Tipos de nodos, tipos de aristas, frecuencia de cuellos de botella, latencia de decisión por tamaño y sector | Los competidores pueden replicar el método pero no la *distribución* de hallazgos en 50+ organizaciones |
| **Scores de complejidad** | Scores de Simplicity Matrix, porcentajes de value-at-risk | Un benchmark propietario: “Tu score de complejidad es X; la mediana para tu sector y tamaño es Y” |
| **Seguimiento de resultados** | Para clientes que proceden a simplificación o implementación de IA, rastrear si las predicciones del diagnóstico se materializaron | Con el tiempo, esto se convierte en un dataset de validez predictiva que ningún competidor puede replicar sin acceso longitudinal equivalente |
| **Patrones sectoriales** | Qué patrones de complejidad son más comunes en qué industrias | Permite productización y precios específicos por sector |

El activo de datos no necesita ser un producto de software. Puede ser una base de datos interna estructurada que alimente el diagnóstico, la comparación de benchmark y la oferta de retainer. El punto es que **el diagnóstico mejora a medida que más clientes son diagnosticados**, y un competidor que empiece hoy no puede alcanzar sin volumen equivalente.

Esta es la capa que transforma “competencia” en “moat”. El sitio web actualmente comunica competencia. El activo de datos comunica defensibilidad.


## Roadmap actualizado: codificando el producto

El siguiente roadmap reemplaza al original. Está secuenciado para que **el producto se codifique primero**, luego se fije el precio como sistema, y luego se pruebe con resultados. Cada paso es accionable y basado en evidencia.

### Fase 0 — Codificación del producto (Días 1–7)

**Objetivo:** Convertir el método de diagnóstico existente en un producto especificado y entregable que un analista capacitado pueda ejecutar.

| # | Acción | Output | Por qué importa | Evidencia | Esfuerzo |
|---|---|---|---|---|---|
| 0.1 | Escribir la especificación del producto: duración (3 semanas), precio fijo ($18k–$28k), conjunto fijo de entregables (5 documentos), requisitos de input, método analítico | Especificación de producto de una página | El producto no existe hasta que se especifica | Evidencia de mercado: los sprints de diagnóstico tienen “nombre, precio y alcance” | 1 día |
| 0.2 | Construir las plantillas de entregables: Complexity Map, Value-at-Risk Score, AI Readiness Assessment, 90-Day Roadmap, Executive Readout | Cinco plantillas en formato consistente | La repetibilidad requiere plantillas, no informes a medida | El modelo productizado requiere “un output claro (scorecard, mapa, plan)” | 2 días |
| 0.3 | Definir el esquema de captura de datos: qué datos anonimizados se capturan de cada diagnóstico, en qué estructura | Esquema de datos y base de datos interna (incluso una hoja estructurada) | El activo de datos es el moat; no puede construirse retroactivamente | “Los datos cross-client son una de las formas más defendibles de IP” | 1 día |
| 0.4 | Ejecutar el diagnóstico en un engagement pasado como dry run, usando las nuevas plantillas y el esquema de datos | Plantillas validadas; primer punto de datos | Prueba si el proceso de 3 semanas es realista | — | 3 días |

**Dependencia:** Ninguna. Puede comenzar de inmediato.

### Fase 1 — Precio como sistema (Días 8–14)

**Objetivo:** Reemplazar la tarjeta de tarifas por hora con una arquitectura de oferta con precio de sistema.

| # | Acción | Output | Por qué importa | Evidencia | Esfuerzo |
|---|---|---|---|---|---|
| 1.1 | Eliminar la tabla de tarifas por hora. Reemplazar con tres niveles de precio fijo: **Complexity Diagnostic** ($18k–$28k), **Simplification Sprint** (4–6 semanas, $45k–$75k), **Simplicity Governance Retainer** ($8k–$15k/mes) | Nueva página de precios | La página de precios contradice el posicionamiento anti-horas; arreglar esto alinea narrativa y mecanismo | BCG: tres cuartas partes de los casos de IA más grandes se ejecutan con acuerdos de honorarios variables | 2 días |
| 1.2 | Agregar una **comparación de benchmark** al entregable del diagnóstico: “Tu score de complejidad es X; la mediana para tu sector es Y” | Plantilla de entregable actualizada | Convierte el activo de datos en una característica visible del producto | Los benchmarks de Gallup hicieron sus evaluaciones más creíbles que las de competidores que no podían replicarlos | 1 día |
| 1.3 | Agregar una **cláusula de reembolso** al diagnóstico: si el diagnóstico no identifica al menos $X en costo de complejidad identificado, se reembolsa el honorario | Actualización de página de precios | Reduce el riesgo del comprador; señala confianza en el método | Evidencia de mercado: “Reembolsable si no podemos ayudar” es un patrón de consultoría productizada | 1 día |
| 1.4 | Definir el **trigger del retainer**: el diagnóstico incluye una propuesta automática para el retainer de gobernanza si el Value-at-Risk Score supera un umbral | Documento de arquitectura de oferta | Crea un camino natural de upsell sin un pitch de ventas | El diagnóstico “crea la brecha que el engagement de consultoría está diseñado a cerrar” | 1 día |

**Dependencia:** Fase 0 completa (se necesita la especificación del producto y las plantillas para fijar los niveles de precio).

### Fase 2 — Probar con resultados (Días 15–30)

**Objetivo:** Generar prueba estructurada de que el diagnóstico produce hallazgos repetibles y, donde sea posible, resultados medibles.

| # | Acción | Output | Por qué importa | Evidencia | Esfuerzo |
|---|---|---|---|---|---|
| 2.1 | Ejecutar el diagnóstico en 2–3 clientes dispuestos (existentes o leads calientes) a tarifa reducida a cambio de seguimiento de resultados | 2–3 diagnósticos completados con datos capturados | El activo de datos requiere volumen; la prueba requiere engagements reales | 88% de los compradores pagaron a consultores por trabajo de IA en Q1 2026; el diagnóstico pagado es la puerta de entrada | 2–3 semanas |
| 2.2 | Documentar cada diagnóstico como un **registro de caso estructurado**: sector, tamaño de organización, score de complejidad, top 3 hallazgos, acciones tomadas, señal temprana de resultado | Tres registros de caso en formato consistente | Registros de caso consistentes son prueba de repetibilidad, no solo de éxito puntual | El modelo productizado requiere una estructura de output repetible | 3 días |
| 2.3 | Publicar **un caso de estudio anonimizado** en el sitio web: “Cómo una organización [sector] con [tamaño] redujo la latencia de decisión en X% después de un Complexity Diagnostic” | Página de caso de estudio en el sitio | Convierte competencia en credibilidad | La auditoría original identificó esto como un gap P0; la evidencia de mercado confirma que los compradores exigen “valor cuantificable antes de dar luz verde a la transformación” | 2 días |
| 2.4 | Construir un **modelo de ROI simple** en la página de precios: input EBITDA, sector, headcount; output impuesto de complejidad estimado y rango de recuperación potencial | Calculadora de ROI interactiva o estática | Hace el valor económico específico del comprador | La cifra de 10.2% de EBITDA se cita pero no se traduce a los números del comprador | 3 días |
| 2.5 | Entrevistar a los 2–3 clientes del diagnóstico sobre si pagarían el honorario fijo completo y si la comparación de benchmark fue relevante para la decisión | 3 notas de entrevista | Valida el precio y la característica del activo de datos | — | 2 días |

**Dependencia:** Fase 1 completa (se necesita la arquitectura de precio fijo para ejecutar los diagnósticos pagados).

### Fase 3 — Institucionalización (Días 31–60)

**Objetivo:** Reducir la dependencia del principal y construir la red de entrega.

| # | Acción | Output | Por qué importa | Evidencia |
|---|---|---|---|---|
| 3.1 | Escribir el **manual de entrega** para el diagnóstico: proceso paso a paso, uso de plantillas, captura de datos, checklist de calidad | Manual que un analista capacitado puede seguir | El producto debe ser entregable sin el principal en cada sesión | El moat de metodología nombrada requiere que otros puedan ser capacitados para entregarla |
| 3.2 | Capacitar a un asociado o contratista para ejecutar el diagnóstico bajo supervisión | Un entregador capacitado; capacidad de segundo engagement en paralelo | Reduce la dependencia de persona clave; permite escala | “Una metodología nombrada … permite capacitar a otros para entregarla” |
| 3.3 | Desarrollar el **producto retainer**: monitoreo trimestral de complejidad, comparación de benchmark, revisión de gobernanza, actualizaciones de playbook | Especificación del producto retainer y primera oferta de retainer | Crea ingresos recurrentes y costos de cambio | Se espera que los ingresos recurrentes por IP superen el 25% de la facturación de consultoría para 2028 |
| 3.4 | Publicar el **manifiesto de categoría**: “The Case for Pre-AI Simplification” — articulando la categoría, el comprador, el problema y el método | Ensayo o white paper de 2,000–3,000 palabras | Los líderes de categoría escriben las reglas; los seguidores compiten por precio | El insight “simplificar antes de automatizar” es diferenciado pero no nombrado |

### Fase 4 — Compounding del activo de datos (Días 61–90)

**Objetivo:** Convertir los datos de diagnóstico acumulados en un benchmark visible y defendible.

| # | Acción | Output | Por qué importa |
|---|---|---|---|
| 4.1 | Analizar los primeros 5–10 datasets de diagnóstico para consistencia de patrones: ¿las distribuciones de complejidad son lo suficientemente estables para benchmark? | Memo de análisis de patrones | Determina si el activo de datos es viable |
| 4.2 | Si es viable, producir el primer **Complexity Benchmark Report**: scores medianos de complejidad por sector y tamaño de organización | Reporte de benchmark (interno o gated) | El benchmark es el moat: “Tu score es X; la mediana es Y” |
| 4.3 | Agregar la comparación de benchmark como **característica estándar** de cada entregable de diagnóstico | Plantilla actualizada | Convierte el activo de datos en una característica de producto que los competidores no pueden replicar sin volumen equivalente |
| 4.4 | Si el benchmark se prueba estable, explorar una **variante de diagnóstico específica por sector** (p. ej., para servicios profesionales, manufactura o empresas backed by PE) | Especificación de variante sectorial | La especialización sectorial aumenta defensibilidad y poder de fijación de precios |


## ¿Puede este producto ser ingeniería inversa?

**La respuesta corta:** El *método* puede ser ingeniería inversa. El *activo de datos* no — si se construye correctamente.

Un competidor que lea el sitio web, vea el formato del entregable y entienda CATWOE/CEMSTWO y mapeo de red puede replicar el *enfoque analítico* en semanas. Los marcos son públicos. El método no es propietario.

Lo que no puede ser ingeniería inversa:

1. **La distribución del benchmark.** Un competidor que empiece hoy tiene cero datos cross-client de complejidad. La empresa auditada tiene 50+ organizaciones de experiencia (aunque los datos pueden no haberse capturado sistemáticamente). Si la empresa comienza a capturar datos estructurados ahora, en 12–18 meses tendrá un benchmark que un nuevo entrante no puede replicar sin volumen equivalente.

2. **El registro de validez predictiva.** Si el Value-at-Risk Score del diagnóstico predice consistentemente dónde se materializan los costos de complejidad, ese registro predictivo se convierte en un activo de credibilidad. Los competidores pueden afirmar que predicen costos de complejidad; la empresa auditada puede mostrar que sus predicciones se materializaron.

3. **La biblioteca de patrones sectoriales.** Con el tiempo, la empresa aprenderá qué patrones de complejidad son más comunes en qué sectores. Un competidor generalista no tendrá esto. El reconocimiento de patrones sectoriales es un moat genuino para una firma boutique.

4. **La relación de retainer.** Una vez que un cliente ha recibido un diagnóstico y está en un retainer de gobernanza, el costo de cambio es alto. Los datos del diagnóstico están en el sistema de la empresa. La comparación de benchmark está anclada al dataset de la empresa. El retainer no es un engagement de consultoría; es una dependencia operativa.

El sitio web actualmente no comunica nada de esto. El activo de datos es invisible. El benchmark no existe como característica de producto. El retainer no se ofrece. **La codificación del producto anterior es el mecanismo que convierte la experiencia existente de la empresa en un activo defendible — no haciendo el método secreto, sino haciendo los datos y la relación irreemplazables.**


## Lo único que debe cambiar

El hallazgo central de la auditoría original era que la empresa tiene la base intelectual pero carece de codificación comercial. La evidencia de mercado de 2026 confirma este diagnóstico y agrega urgencia. El diagnóstico ya no es una herramienta de generación de leads; es el producto. Las firmas que ya lo han productizado — West Monroe, Slalom, BCG y los retadores AI-native respaldados por Anthropic y OpenAI — están capturando el primer engagement pagado.

La ventaja de la empresa auditada no es que tenga un método mejor. Es que tiene un **insight más agudo** (“deje de automatizar el caos”) y un **vertical más defendible** (gobernanza de complejidad antes de la adopción de IA). La codificación del producto anterior convierte ese insight en un activo vendible. La captura de datos convierte el activo en un moat. El retainer convierte el moat en ingresos recurrentes.

El roadmap es ejecutable en 90 días. El único prerrequisito es la decisión de dejar de vender horas y empezar a vender el diagnóstico como un sistema.