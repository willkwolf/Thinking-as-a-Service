# Original User Request

## Approved Task Prompt — 2026-11-02T17:42:05Z

Ejecutar la Etapa 0 de ingeniería inversa, descubrimiento y preparación del entorno para el rediseño del sitio web como un Spike exploratorio no destructivo, documentando exhaustivamente en OpenWiki las capacidades, herramientas, activos y referencias (Lumena Partners, Option Peppermint, Action PaperMind y el repositorio https://github.com/morluto/rea) sin modificar el código de producción ni alterar la base canónica del repositorio.

Working directory: c:\Dev\Kumu-Service
Integrity mode: development

Reference material:
- Repositorio externo de referencia: https://github.com/morluto/rea
- Referencia A (Estructura y Arquitectura): Lumena Partners (https://lumena-partners.com/)
- Referencia B (Lenguaje visual y complejidad): Option Peppermint (https://axiom.peppermint.id/)
- Referencia conceptual: Action PaperMind
- Marco de gobernanza: AGENTS.md y openwiki/

## Requirements

### R1. Descubrimiento y Mapeo del Entorno (Etapa 0)
Inspeccionar la totalidad del repositorio local (`c:\Dev\Kumu-Service`), identificando su estructura, carpetas activas frente a legadas según `AGENTS.md`, dependencias, herramientas, scripts y puntos de entrada, generando el mapa del repositorio y el inventario de capacidades operativas en OpenWiki.

### R2. Clonación, Inspección de Referencias e Inventario de Activos
Clonar e inspeccionar el repositorio externo `https://github.com/morluto/rea` y analizar los sitios web de referencia (Lumena Partners, Option Peppermint y materiales de Action PaperMind), elaborando el inventario inicial de referencias y catalogando sus activos, con especial énfasis en documentar con evidencia empírica las distinciones comprobables entre Option Peppermint y Action PaperMind.

### R3. Gobernanza Documental en OpenWiki como Spike No Destructivo
Documentar este esfuerzo como un Spike exploratorio no destructivo dentro de `openwiki/`, preservando íntegro el índice canónico maestro existente (`openwiki/index.md`) sin sobreescribirlo ni degradarlo. El índice del Spike (`openwiki/START-HERE.md` o documento de entrada del Spike) debe integrarse de forma complementaria (por ejemplo, mediante una sección o enlace referencial dentro de `openwiki/index.md`), garantizando que, si el Spike se descarta o no prospera, la base canónica del repositorio permanezca 100% intacta. Clasificar cada hallazgo según la taxonomía estricta (HECHO, OBSERVACIÓN, INFERENCIA, HIPÓTESIS, RECOMENDACIÓN, DECISIÓN) y cumplir la prohibición absoluta de inventar contenidos, propuestas de valor, credenciales o afirmaciones no fundamentadas.

### R4. Delimitación Estricta de Alcance y Salvaguarda de Producción
Restringir las actividades exclusivamente a la ETAPA 0 (descubrimiento, análisis y documentación); queda terminantemente prohibido modificar el código fuente o los componentes del sitio web en producción (`src/` u otros componentes activos).

## Acceptance Criteria

### Entregables de Etapa 0 en OpenWiki
- [ ] El índice canónico maestro (`openwiki/index.md`) permanece intacto en su estructura preexistente, admitiendo únicamente el enlace o sección complementaria hacia el Spike.
- [ ] El índice maestro del Spike (`openwiki/START-HERE.md`) queda creado y operativo como punto de entrada específico del Spike (objetivo, estado actual, etapa en curso [Etapa 0], etapas completadas, próximo punto de entrada, documentos del Spike, decisiones vigentes y bloqueos/validaciones pendientes).
- [ ] Mapa del repositorio documentado en OpenWiki, detallando la estructura de carpetas, distinción entre módulos activos y legados, dependencias y puntos de entrada.
- [ ] Inventario de capacidades y herramientas documentado en OpenWiki (scripts canónicos, herramientas de análisis y dependencias operativas).
- [ ] Inventario inicial de referencias y activos documentado en OpenWiki (Lumena Partners, Option Peppermint, Action PaperMind y el repositorio https://github.com/morluto/rea).
- [ ] Distinciones entre Option Peppermint y Action PaperMind documentadas en OpenWiki a partir de evidencias comprobables y fuentes explícitas.
- [ ] Todo hallazgo en OpenWiki incluye: identificador único, descripción, tipo de hallazgo (HECHO, OBSERVACIÓN, INFERENCIA, HIPÓTESIS, RECOMENDACIÓN, DECISIÓN), fuente de evidencia, ubicación exacta y nivel de confianza.

### Salvaguarda del Entorno y Cierre de Etapa
- [ ] Ningún archivo fuente en `src/` ni configuración del sitio web en producción ha sido alterado.
- [ ] La base canónica previa de OpenWiki permanece desacoplada e íntegra en caso de descarte del Spike.
- [ ] Se genera el informe de progreso de fin de etapa conforme al formato estructurado de la solicitud (Etapa, Estado, Hallazgos principales, Documentación actualizada, Decisiones necesarias, Riesgos/bloqueos, Siguiente incremento, Estado de OpenWiki).
