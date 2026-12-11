export type Locale = 'es' | 'en';
export type IcebergLayerId =
  | 'problem'
  | 'offer'
  | 'validators';
export type ArchetypeTone = 'neutral' | 'warning' | 'critical' | 'opportunity';

export interface IcebergLayer {
  id: IcebergLayerId;
  label: string;
  shortLabel: string;
  depth: number;
}

export interface CemstwoNode {
  id: 'C' | 'E' | 'M' | 'S' | 'T' | 'W' | 'O';
  label: string;
  shortLabel: string;
  summary: string;
  question: string;
}

export interface SimplicityArchetype {
  id: string;
  name: string;
  nameEs: string;
  profile: string;
  action: string;
  tone: ArchetypeTone;
}

export interface PlaybookItem {
  id: string;
  title: string;
  summary: string;
  children?: { title: string; summary: string }[];
}

export interface DifferentiationItem {
  id: string;
  label: string;
  claim: string;
  evidence: string;
  icon: string;
}

export interface UnitOffer {
  id: 'unit01' | 'unit02' | 'unit03';
  number: string;
  name: string;
  duration: string;
  price: number;
  priceLabel: string;
  outcome: string;
  deliverables: string[];
  ctaLabel: string;
}

export interface Validator {
  id: string;
  title: string;
  description: string;
  icon: string;
  component: string;
}

export const locales = ['es', 'en'] as const;

export const siteContent = {
  es: {
    metadata: {
      title: 'Thinking as a Service | Complejidad, Industria e IA',
      description:
        'Consultoría ejecutiva de alto impacto: diagnostique la complejidad que destruye valor y active simplicidad operativa antes de automatizar con IA.',
    },
    ui: {
      visualMode: 'Modo visual',
      switchToRest: 'Activar modo oscuro',
      switchToDay: 'Activar modo claro',
      graphInstruction:
        'Explore cada nodo con el mouse, el teclado o el tacto para ver su pregunta conceptual.',
      currentNode: 'Nodo seleccionado',
      recommendedUse: 'Uso recomendado:',
      action: 'Acción:',
      floatingCta: 'Cuellos de botella sistémicos',
      noVideo: 'Su navegador no soporta video HTML5.',
    },
    icebergLayers: [
      { id: 'problem', label: 'Problema y Enfoque', shortLabel: 'Problema', depth: 0 },
      { id: 'offer', label: 'Oferta Comercial', shortLabel: 'Oferta', depth: 1 },
      { id: 'validators', label: 'Validadores', shortLabel: 'Validadores', depth: 2 },
    ] satisfies IcebergLayer[],
    
    // === HUNTING: Claims para A/B Testing ===
    hunting: {
      hero: {
        variants: {
          headline: {
            A: 'Automatizar lo ineficiente solo escala el caos',
            B: 'No automatices caos, automatiza margen',
            C: 'El 74% de la IA falla: automatizan sin validar',
          },
          subheadline: {
            A: 'Hacer algo más fácil de automatizar no significa que valga la pena automatizarlo.',
            B: 'Muchas organizaciones descubren que automatizar procesos ineficientes solo complica los problemas existentes.',
            C: 'Kyndryl automatizó un proceso sin validarlo: resultado, más complejidad, no menos.',
          },
        },
        activeVariant: 'A' as const,
      },
      offer: {
        variants: {
          cta: {
            A: 'Ver cómo funciona',
            B: 'Ver oferta para mi organización',
            C: 'Calcular mi exposición',
          },
        },
        activeVariant: 'A' as const,
      },
    },
    
    // === FARMING: Texto canónico reutilizable ===
    farming: {
      problem: {
        statement: 'La IA está haciendo que la recuperación de conocimiento, el procesamiento de información y las tareas cognitivas rutinarias sean cada vez más accesibles y baratas. Pero aquí está el problema de negocio: hacer algo más fácil de automatizar no significa que valga la pena automatizarlo.',
        kyndrylCase: 'Muchas organizaciones aún están descubriendo cómo convertir agentes de IA en resultados de negocio medibles. Y algunas están aprendiendo que automatizar procesos ineficientes solo hace que los problemas existentes sean más complicados. Kim Basile, CIO de Kyndryl, reconoció exactamente este problema: la empresa invirtió en automatizar un proceso antes de validarlo properly. ¿El resultado? Más complejidad, no menos.',
        stats: [
          { metric: '74%', label: 'Iniciativas IA no generan EBITDA (MIT/BCG)' },
          { metric: '10.2%', label: 'EBITDA drenado por complejidad no resuelta (Warwick/GSI)' },
        ],
      },
      differentiationTitle: 'Por qué los enfoques tradicionales fallan',
      approach: {
        headline: 'Nuestro enfoque: validar antes de automatizar',
        steps: [
          'Radiografía 14 días: mapear la red real de decisiones',
          'Rediseño 8 semanas: piloto humano-IA en flujo crítico',
          'Gobernanza 12 semanas: autonomía interna sostenible',
        ],
        principles: [
          'Precio fijo, sin bolsas de horas',
          'Artefactos ISO 30401 verificables',
          'Skin in the game: solo cobramos si entregamos',
        ],
      },
      differentiation: [
        {
          id: 'ethnography',
          label: 'Etnografía corporativa',
          claim: '6-12 meses, solo diagnostica',
          evidence: 'Sin ejecución, sin skin in the game',
          icon: 'calendar',
        },
        {
          id: 'ai-agents',
          label: 'Agentes IA / RPA',
          claim: '\"Automatiza ya\" sin validar',
          evidence: 'Escala el caos existente',
          icon: 'bot',
        },
        {
          id: 'traditional-consulting',
          label: 'Consultores tradicionales',
          claim: 'Horas/hombre, facturación abierta',
          evidence: 'Incentivo a alargar, no a resolver',
          icon: 'briefcase',
        },
      ],
      offer: {
        units: [
          {
            id: 'unit01',
            number: '01',
            name: 'Diagnóstico',
            duration: '~14 días',
            price: 28500,
            priceLabel: 'USD 28,500',
            outcome: 'Mapa real de decisiones + Matriz decisión pre-IA',
            deliverables: [
              'Mapa de Realidad Organizacional',
              'Snapshot CEMSTWO (7 dimensiones)',
              'Registro Evidencia y Fricción',
              'Matriz Decisión Pre-IA (7 opciones)',
              'Playbook Simplificación Operativa',
              'Briefing Ejecutivo 90 min',
              'Plan 30-60-90 días',
            ],
            ctaLabel: 'Solicitar Radiografía',
          },
          {
            id: 'unit02',
            number: '02',
            name: 'Rediseño',
            duration: '8 semanas',
            price: 79000,
            priceLabel: 'USD 79,000',
            outcome: 'Piloto vivo humano-IA + Hoja de ruta escalado',
            deliverables: [
              'Arquitectura Flujo Estado Futuro',
              'Modelo Responsabilidad Humano-IA',
              'Piloto Configurado en Entorno Real',
              'Informe Evaluación y Calidad',
              'Comparación Baseline vs Piloto',
              'Hoja de Ruta Implementación',
            ],
            ctaLabel: 'Solicitar Rediseño',
          },
          {
            id: 'unit03',
            number: '03',
            name: 'Gobernanza',
            duration: '12 semanas',
            price: 120000,
            priceLabel: 'USD 120,000',
            outcome: 'Autonomía interna + Marco gobernanza IA',
            deliverables: [
              'Mapa Operativo/Conocimiento Vivo',
              'Marco Gobernanza IA y Automatización',
              'Scorecard Salud Operacional',
              'Registro Deriva Complejidad',
              'Matriz Propiedad Conocimiento/Decisiones',
              'Paquete Transferencia Capacidad',
              'Evaluación Autonomía',
            ],
            ctaLabel: 'Solicitar Gobernanza',
          },
        ],
      },
      validators: [
        {
          id: 'cemstwo',
          title: 'Ciencia de Redes CEMSTWO',
          description: 'Grafo interactivo 7 dimensiones: Composición, Entorno, Mecanismo, Estructura, Transformación, Weltanschauung, Ownership. Mapea la topología real de poder y decisiones.',
          icon: 'network',
          component: 'CemstwoGraph',
        },
        {
          id: 'explorer',
          title: 'Explorador de Exposición',
          description: 'Simulador indicativo: calibre la vulnerabilidad de su organización por escala, latencia de decisión, silos e iniciativas IA. Modelo referencial GSI/Warwick.',
          icon: 'gauge',
          component: 'ComplexityExposureExplorer',
        },
        {
          id: 'video',
          title: 'Evidencia Visual (07:36)',
          description: 'Documental completo: Visual Mapping como navegación de hipótesis. Reduce ambigüedad antes de flujos agénticos, bases de conocimiento o automatización.',
          icon: 'video',
          component: 'VideoPlayer',
        },
        {
          id: 'simplicity-matrix',
          title: 'Matriz de Simplicidad',
          description: 'Autodiagnóstico: ¿Performer, Complicator, Struggler o Simplifier? Identifique su cuadrante y la acción prioritaria.',
          icon: 'matrix',
          component: 'SimplicityMatrix',
        },
        {
          id: 'advisor',
          title: 'Liderazgo: Dr. Andrés López Astudillo, PhD',
          description: '20+ años, 10+ países, 50+ organizaciones. Auditor de Realidad · Estrategia y Organizaciones. Reduce ambigüedad donde otros solo ven caos.',
          icon: 'person',
          component: 'SignalLead',
        },
      ],
    },
    
    // === LEGACY: Contenido original para compatibilidad ===
    hero: {
      macro: 'Diseño Organizacional',
      narrative: 'Ciencia de Redes & Simplificación',
      category: 'Consultoría Estratégica Pre-IA & Gobernanza de Sistemas',
      eyebrow: '',
      title: 'Deje de automatizar el caos. Automatice el margen.',
      subcopy:
        'No vendemos software ni bolsas de horas de ingeniería. Entregamos artefactos de conocimiento estandarizados (ISO 30401) mediante una Radiografía de Complejidad estructurada en ~14 días para mapear la red real de decisiones, desarticular silos operacionales y contener la destrucción de EBITDA. Diagnosticamos la arquitectura relacional de su organización mediante un enfoque sistémico para que la dirección identifique cuellos de botella antes de automatizar con IA, asegurando que la tecnología corra sobre un sistema modelado y un margen protegido.',
      proofPoints: [
        { metric: '10.2%', label: 'Drenaje de EBITDA anual por complejidad no resuelta (Warwick/GSI)' },
        { metric: '74%', label: 'Iniciativas de IA estancadas por fricción organizacional (MIT/BCG)' },
        { metric: 'ISO 30401', label: 'Marco ontológico de sistemas de conocimiento y auditoría de decisiones' },
      ],
      ctaPrimary: { label: 'Ver Propuesta y Pricing', href: '#iceberg-proposal' },
      ctaSecondary: { label: 'Bajar a la complejidad', href: '#iceberg-diagnosis' },
      ctaIntake: { label: 'Solicitar Reality Audit' },
      topology: {
        badge: 'Cartografía de valor',
        telemetry: 'Flujo orquestado',
        ariaLabel:
          'Cartografía de valor: del ruido y la complejidad sin mapa, a través del umbral CEMSTWO, hacia la simplicidad operativa.',
        stages: [
          { id: 'noise', overline: '01 / El ruido', label: 'Complejidad sin mapa' },
          { id: 'threshold', overline: 'Umbral (CEMSTWO)', label: 'Descripción del sistema' },
          { id: 'signal', overline: '02 / Simplicidad', label: 'Simplicidad operativa' },
        ],
      },
    },
    complexity: {
      macroNarrative: 'Diseño Organizacional',
      coreNarrative: 'Ciencia de Redes & Simplificación',
      noiseFrameworks: ['VUCA', 'BANI', 'TUNA'],
      noiseTech: ['Flujos agénticos', 'Bases de conocimiento sin mapa', 'Reingeniería acelerada', 'Copilotos sin gobernanza'],
      diagnosis: {
        eyebrow: 'El diagnóstico',
        title: 'Falla Estructural: El Costo Invisible',
        lead: 'La complejidad no es un estado teórico; es una dinámica que destruye directamente el EBITDA y paraliza la velocidad de ejecución en organizaciones medianas y grandes.',
        external: {
          label: 'Complejidad Externa (Entorno E)',
          text: 'Mercados volátiles, fluctuaciones regulatorias y demandas asimétricas que presionan continuamente la rentabilidad operativa.',
        },
        internal: {
          label: 'Complejidad Interna: La Falla Estructural (S)',
          text: 'Silos operacionales herméticos, proliferación de comités improductivos y burocracia informal que canibalizan el margen y retrasan decisiones críticas.',
        },
        bullets: [
          { highlight: '1. El Impuesto de la Complejidad:', text: 'La complejidad destructiva drena un promedio del 10.2% de la rentabilidad anual (EBITDA) antes de iniciar cualquier automatización. [GSI • Warwick & Simplicity Partnership, 2011]' },
          { highlight: '2. El Espejismo de la IA:', text: 'Aunque el 88% de las empresas adopta IA, solo el 39% reporta un impacto real en su EBIT. Automatizar procesos complejos sin rediseñarlos solo acelera el caos. [McKinsey, 2024]' },
          { highlight: '3. La Ley del Retorno (70-20-10):', text: 'El 74% de las empresas no logra capturar valor de la IA. El 70% del éxito radica en simplificar y adaptar los procesos y la estructura humana, no en la tecnología. [MIT Sloan & BCG, 2023]' },
        ],
      },
      explorer: {
        eyebrow: 'Explorador de Exposición Sistémica',
        title: 'Calibre la vulnerabilidad de su organización ante la complejidad',
        lead: 'Evalúe cómo la latencia en decisiones, los silos departamentales y las iniciativas de IA sin mapa destruyen EBITDA y multiplican el costo de inacción.',
        scaleLabel: 'Escala de la Organización (Ingresos Anuales / Tamaño)',
        scaleOptions: [
          { label: 'Mid-Market ($10M - $50M USD / 100-500 personas)', value: 'mid' },
          { label: 'Upper Mid-Market ($50M - $200M USD / 500-2,000 personas)', value: 'upper' },
          { label: 'Enterprise ($200M+ USD / 2,000+ personas)', value: 'enterprise' },
        ],
        latencyLabel: 'Latencia Promedio en Decisiones Críticas Inter-área',
        latencyOptions: [
          { label: 'Baja: 1 a 2 semanas (flujo ágil)', value: 'low' },
          { label: 'Moderada: 3 a 5 semanas (fricción recurrente)', value: 'medium' },
          { label: 'Severa: 6 a 12+ semanas (parálisis por comités)', value: 'high' },
        ],
        silosLabel: 'Interfaces y Silos Organizacionales Aislados',
        silosOptions: [
          { label: '2 a 4 interfaces funcionales', value: 'few' },
          { label: '5 a 8 áreas con burocracia informal', value: 'some' },
          { label: '9+ feudos departamentales desconectados', value: 'many' },
        ],
        aiLabel: 'Iniciativas de IA / Automatización en Curso',
        aiOptions: [
          { label: '1 a 3 pilotos exploratorios aislados', value: 'pilot' },
          { label: '4 a 8 proyectos sin mapa de flujos de conocimiento', value: 'scaling' },
          { label: '9+ implementaciones aceleradas sobre procesos no mapeados', value: 'aggressive' },
        ],
        diagnosisTitle: 'Diagnóstico de Exposición Estructural',
        exposureLevelLabel: 'Nivel de Exposición:',
        latencyImpactLabel: 'Días de Inercia por Ciclo de Decisión:',
        knowledgeDebtLabel: 'Deuda de Conocimiento y Vulnerabilidad SPOF (ISO 30401):',
        costOfInactionLabel: 'Anclaje de Destrucción de Margen (EBITDA en Riesgo):',
        costOfInactionNote: 'Modelo indicativo de referencia aproximada basado en el impuesto del 10.2% de EBITDA por complejidad no resuelta [GSI/Warwick]. No constituye garantía contractual.',
        levels: {
          moderate: {
            title: 'Exposición Moderada · Riesgo de Desaceleración',
            description: 'Su organización aún conserva capacidad de respuesta, pero la falta de mapas de conocimiento tácito genera puntos únicos de falla (SPOF) que encarecen la coordinación.',
            recommendation: 'Priorice una Radiografía de Complejidad en ~14 días para mapear la red real de decisiones y podar interfaces críticas antes de autorizar nuevos presupuestos de software o agentes IA.',
          },
          severe: {
            title: 'Exposición Severa · Drenaje Activo de Margen',
            description: 'La latencia de decisión y la fricción interdepartamental están activando la destrucción del 10.2% de EBITDA. Desplegar herramientas de IA en este estado automatizará la incoherencia operacional.',
            recommendation: 'Se sugiere una Radiografía de Complejidad en ~14 días para desacoplar silos operacionales, identificar iniciativas zombis y estabilizar el EBITDA antes de cualquier despliegue de IA.',
          },
          critical: {
            title: 'Exposición Crítica · Ruptura Sistémica Inminente',
            description: 'Múltiples silos operando con comités paralizantes y proyectos acelerados de IA sin gobernanza están canibalizando recursos y tensionando la red.',
            recommendation: 'Detenga la inversión en herramientas adicionales; active una Radiografía de Complejidad estructurada en ~14 días para identificar cuellos de botella y recomponer el margen operativo.',
          },
        },
        ctaButton: 'Solicitar Radiografía de Complejidad (~14 Días)',
      },
      formula: {
        eyebrow: 'La fórmula',
        title: 'Para asumirla, primero hay que definirla',
        expression: 'Complejidad = componentes + variedad de relaciones + ritmo de cambio',
        complicated: { label: 'Sistemas complicados', example: 'Proceso lineal de manufactura o pipeline tecnológico: predecible y parametrizable.' },
        complex: { label: 'Sistemas complejos', example: 'Red informal de personas, silos y decisiones: adaptativa, con cuellos de botella no mapeados.' },
      },
      tippingPoint: {
        eyebrow: 'Punto de inflexión',
        title: 'Complejidad buena vs. complejidad mala',
        lead: 'El éxito no consiste en eliminar toda la complejidad, sino en encontrar el punto de inflexión.',
        good: {
          label: 'Complejidad buena',
          text: 'Iniciativas estratégicas con retorno directo: productos y canales de distribución que el cliente remunera con margen positivo.',
        },
        bad: {
          label: 'Complejidad mala y costosa',
          text: 'Silos, comités redundantes e iniciativas zombis que consumen recursos, destruyen margen y canibalizan el EBITDA operativo.',
        },
        impact: 'Las empresas pierden, en promedio, un 10.2% de su rentabilidad anual (EBITDA) debido a complejidad organizativa que destruye valor. [GSI • Warwick Business School & Simplicity Partnership, 2011]',
      },
      matrixHeading: {
        eyebrow: 'Matriz de simplicidad',
        title: '¿Dónde está su organización?',
      },
      simplicityMatrix: [
        {
          id: 'performers',
          name: 'Performers',
          nameEs: 'Triunfadores',
          profile: 'Rinden fuerte sin sobrecomplicarse.',
          action: 'Evitar que la complejidad mala se filtre antes de que erosione el margen.',
          tone: 'neutral',
        },
        {
          id: 'complicators',
          name: 'Complicators',
          nameEs: 'Complicadores',
          profile: 'Rinden bien a pesar de la alta complejidad, pero pierden beneficios por el camino.',
          action: 'Reducir la complejidad mala con urgencia ejecutiva, no con recortes superficiales.',
          tone: 'warning',
        },
        {
          id: 'strugglers',
          name: 'Strugglers',
          nameEs: 'Luchadores',
          profile: 'Alta complejidad y bajo rendimiento.',
          action: 'Reducción dramática y estructural de la complejidad, no parches.',
          tone: 'critical',
        },
        {
          id: 'simplifiers',
          name: 'Simplifiers',
          nameEs: 'Simplificadores',
          profile: 'Modelos simples con beneficios bajos.',
          action: 'Aprovechar la complejidad buena para crecer sin reintroducir ruido.',
          tone: 'opportunity',
        },
      ] satisfies SimplicityArchetype[],
      cemstwo: {
        eyebrow: 'Ciencia de redes',
        title: 'Del organigrama al grafo CEMSTWO',
        lead: 'CEMSTWO diagnostica la realidad operacional donde los organigramas fallan: primero mapea qué actores e interfaces ejecutan el trabajo; luego revela dónde los silos, el poder informal y los supuestos de liderazgo frenan el margen.',
        nodes: [
          {
            id: 'C',
            label: 'Composición',
            shortLabel: 'Partes',
            summary: 'Líderes clave, equipos operativos, sistemas legados y capacidades reales que componen la organización.',
            question: '¿Qué partes y áreas componen realmente la operación y cuáles faltan en el mapa formal?',
          },
          {
            id: 'E',
            label: 'Entorno activo',
            shortLabel: 'Mercado',
            summary: 'Presiones comerciales, clientes clave, competidores y regulaciones que impactan el margen operativo.',
            question: '¿Qué presiones de mercado y entorno están forzando cuellos de botella en la operación?',
          },
          {
            id: 'M',
            label: 'Mecanismo',
            shortLabel: 'Flujo',
            summary: 'Procesos reales de decisión, flujos de trabajo e interfaces donde se genera retrabajo y fricción.',
            question: '¿Dónde se produce el retrabajo y qué procesos informales explican la pérdida recurrente de margen?',
          },
          {
            id: 'S',
            label: 'Estructura',
            shortLabel: 'Silos & Vínculos',
            summary: 'Topología real de dependencias, silos operacionales y puntos únicos de falla (SPOF) que traban la ejecución.',
            question: '¿Dónde se concentran los silos y cómo la estructura informal retrasa las decisiones críticas?',
          },
          {
            id: 'T',
            label: 'Transformación',
            shortLabel: 'Retorno',
            summary: 'Flujo de valor que convierte insumos y esfuerzo en EBITDA y resultados comerciales medibles.',
            question: '¿Qué transformación concreta genera valor y en qué interfaces se diluye el margen operativo?',
          },
          {
            id: 'W',
            label: 'Weltanschauung',
            shortLabel: 'Supuestos',
            summary: 'Supuestos de liderazgo y cultura de gestión que justifican la burocracia o bloquean la simplificación.',
            question: '¿Qué creencias de gestión sostienen iniciativas zombis o comités improductivos?',
          },
          {
            id: 'O',
            label: 'Ownership',
            shortLabel: 'Poder de Veto',
            summary: 'Quiénes concentran la autoridad real para autorizar presupuestos, vetar cambios o reconfigurar la red.',
            question: '¿Quién tiene poder real para podar procesos y quién bloquea la toma de decisiones?',
          },
        ] satisfies CemstwoNode[],
      },
      simplicityStrategy: {
        eyebrow: 'Estrategia de simplicidad',
        title: 'Exactamente lo esencial: ni más, ni menos',
        definition:
          'La simplicidad es tener el número correcto de componentes y conexiones esenciales para el éxito.',
        pillars: [
          { title: 'Añadir valor', text: 'Filtro para cada proceso, producto o reunión.' },
          { title: 'Puntos de apalancamiento', text: 'Reducir complejidad en estrategia, estructura y procesos.' },
          { title: 'Gestión cotidiana', text: 'Evitar que la complejidad vuelva después de una limpieza inicial.' },
          { title: 'Enfoque en personas', text: 'Compromiso con actividades que añaden valor y reducen ruido.' },
        ],
      },
      evidence: {
        eyebrow: 'Evidencia',
        title: '¿Su organización opera sobre estructura visible o sobre dinámicas no modeladas?',
        lead: 'Visual Mapping funciona como mapa de navegación de hipótesis: reduce ambigüedad antes de flujos agénticos, bases de conocimiento o automatización.',
        bullets: [
          'Pasar de la especulación de sillón a evidencia visual que desactiva disputas departamentales.',
          'Identificar centros de poder real y puntos únicos de falla antes de que la crisis aparezca en caja.',
          'La IA como motor, no como arquitecto, sobre un territorio ya descrito.',
        ],
        video: {
          label: 'Visual Mapping / Diagnóstico completo',
          duration: '07:36 + audio',
          poster: `${import.meta.env.BASE_URL}Assets/visual-mapping-poster.jpg`,
          src: `${import.meta.env.BASE_URL}Assets/visual-mapping-full.mp4`,
          note: 'Ver antes de decidir una implementación de IA, bases de conocimiento o automatización de flujos.',
        },
      },
      riskPanel: {
        label: 'Riesgo operativo 2026',
        title: 'Ruido · IA · Reingeniería',
        metrics: [
          { label: 'Ruido automatizable', value: 'Alto', danger: true },
          { label: 'Estructura real', value: 'No mapeada', danger: true },
          { label: 'Valor en riesgo', value: '~10,2%', danger: true },
        ],
        footnote: 'El riesgo no es adoptar IA tarde. Es inyectarla en un sistema que nadie puede gobernar.',
      },
    },
    playbook: {
      eyebrow: 'Playbook de entrega',
      title: 'De la complejidad medida a la simplicidad operativa',
      lead: 'Pensamiento sistémico aplicado al diseño organizacional: entregamos artefactos de conocimiento estandarizados (ISO 30401) y mapas de decisión objetivos para que la dirección elimine silos, proteja el EBITDA y active sus propios recursos humanos y tecnológicos sin dependencias externas eternas.',
      whatsappBase: 'https://wa.me/573108437004',
      ctaMessage:
        'Hola Dr. Andrés López Astudillo. Vengo de su plataforma https://willkwolf.github.io/Thinking-as-a-Service/ y quiero explorar su consultoría y propuestas comerciales. Me interesa conocer más sobre cómo reducir el ruido organizativo y optimizar el margen. ¿Podemos agendar una llamada?',
      items: [
        {
          id: 'filter',
          title: '1. El Filtro Anti-Desperdicio',
          summary: 'El 74% de las iniciativas de IA fracasan porque automatizan el desorden humano y silos desconectados. Si automatiza un proceso ineficiente, solo acelera la fuga de EBITDA. No gaste un solo dólar en licencias o desarrollo hasta auditar la red real de decisiones que debe devolver esa inversión.',
        },
        {
          id: 'radiography',
          title: '2. Radiografía de la Estructura Real',
          summary: 'Los organigramas en PDF mienten. Las decisiones críticas, los cuellos de botella y las fugas de margen ocurren en la red informal del día a día. Revelamos con topología matemática en qué nodos se traban sus proyectos y dónde se destruye valor.',
        },
        {
          id: 'simplification',
          title: '3. El Playbook de Poda y Simplificación Operativa',
          summary: 'Las empresas tradicionales intentan resolver la fricción creando comités redundantes y más capas burocráticas, quemando capital. Entregamos un plan matemático de poda: qué interfaces eliminar, qué procesos descongestionar y qué iniciativas zombis detener.',
        },
        {
          id: 'methodology',
          title: 'Cierre Metodológico: Modelo Land & Expand',
          summary: 'Arquitectura comercial de tres unidades para garantizar resultados inmediatos sin fricción de compras ni consultorías eternas:',
          children: [
            {
              title: 'Unidad 01: Radiografía de Complejidad Organizacional (~14 Días / Alcance Cerrado)',
              summary: 'Sprint estructurado de ~14 días sin requerir accesos profundos de TI. Entregamos el Grafo Snapshot Interactivo Privado y el Playbook de Poda para identificar silos, iniciativas zombis y cuellos de botella que impactan el EBITDA.',
            },
            {
              title: 'Unidad 02: Forward Deployed Simplification (8 Semanas / Alcance Cerrado)',
              summary: 'Rediseño de flujo de trabajo diagnosticado, piloto humano-IA configurado y validado con el equipo operativo.',
            },
            {
              title: 'Unidad 03: Gobernanza de Sistemas Empresariales y Autonomía (12 Semanas / Alcance Cerrado)',
              summary: 'Institucionalizar gobernanza, propiedad del conocimiento, monitoreo y capacidad interna para sostener los flujos rediseñados.',
            },
          ],
        },
      ] satisfies PlaybookItem[],
      ctaLabel: 'Solicitar el Playbook',
    },
    signalLead: {
      eyebrow: 'La señal',
      title: 'Simplicidad con Playbook',
      name: 'PhD Andrés López Astudillo',
      role: 'Auditor de Realidad · Estrategia y Organizaciones',
      photo: `${import.meta.env.BASE_URL}Assets/equipo/espada.png`,
      quote:
        'Reduce ambigüedad donde otros solo ven caos. Contrasta narrativa ejecutiva contra estructura observable antes de acelerar con IA.',
      metrics: [
        { value: '20+', label: 'Años de Experiencia', desc: 'En consultoría de alta dirección, diseño organizacional y modelado de complejidad.' },
        { value: '10+', label: 'Países Impactados', desc: 'Auditorías operativas e intervenciones estratégicas en América Latina y Europa.' },
        { value: '50+', label: 'Organizaciones', desc: 'Corporaciones complejas, entidades industriales y Pymes guiadas hacia la simplicidad.' },
      ],
    },
    caseStudy: {
      eyebrow: 'Caso de uso',
      title: 'Mapa de organización BPO',
      lead: '1.866 nodos conectados por relaciones jefe-empleado: centralidad, intermediación y tipos de liderazgo en red.',
      description:
        'Métricas de red, mapas de género, edad y salario, y clasificación de liderazgo: influenciadores, puentes, extrovertidos y seguidores.',
      embedTitle: 'Mapa de organización BPO',
      embedUrl: 'https://embed.kumu.io/5947f71e13542aa11dca864b1453d778',
    },
    megatrends: {
      eyebrow: 'Mapa de señales',
      title: 'Megatendencias y tecnologías',
      lead: 'Organice ruido y señales en un mapa visual: marcos de entorno vs. playbooks de simplicidad operativa.',
      embedTitle: 'Mapa de megatendencias y tecnologías',
      embedUrl: 'https://embed.kumu.io/617b678e390c4370872cda91f74ffdbe',
    },
    kumuEmbeds: [
      {
        id: 'bpo-map',
        title: 'Mapa de organización BPO',
        description: '1.866 nodos: centralidad, intermediación y tipos de liderazgo en red.',
        embedUrl: 'https://embed.kumu.io/5947f71e13542aa11dca864b1453d778',
        embedTitle: 'Mapa de organización BPO',
      },
      {
        id: 'megatrends-map',
        title: 'Megatendencias y tecnologías',
        description: 'Marcos de entorno vs. playbooks de simplicidad operativa.',
        embedUrl: 'https://embed.kumu.io/617b678e390c4370872cda91f74ffdbe',
        embedTitle: 'Mapa de megatendencias y tecnologías',
      },
    ],
    footer: {
      eyebrow: 'Pregunta de cierre',
      title: '¿Dónde está su organización en la matriz de simplicidad?',
      lead: 'Si no puede ver el sistema, no puede gobernarlo; y la IA solo amplificará lo que ya está roto.',
      ctaLabel: 'Solicitar diagnóstico de complejidad',
      ctaMessage:
        'Hola Dr. Andrés López Astudillo. He analizado la matriz de simplicidad en https://willkwolf.github.io/Thinking-as-a-Service/ y solicito un diagnóstico de complejidad para mi organización. Busco identificar cuellos de botella sistémicos y eliminar la complejidad dañina antes de automatizar con IA. ¿Cuáles son los siguientes pasos?',
    },
    pricing: {
      eyebrow: 'PROPUESTAS COMERCIALES',
      title: 'Propuestas Comerciales: Modelo Land & Expand',
      lead: 'Estructura de consultoría técnica de alcance cerrado y entregables verificables bajo estándar ISO 30401. Tres unidades contratables independientemente: comience con un Executive Complexity X-Ray en ~14 días a precio fijo y escale a Forward Deployed Simplification y Enterprise Systems Governance & Autonomy según resultados.',
      regionLabel: 'Seleccione su región:',
      packageLabel: 'Seleccione una unidad de intervención:',
      deliverablesLabel: 'Entregables Clave Incluidos (ISO 30401):',
      durationLabel: 'Duración Estimada:',
      summaryTitle: 'Resumen de la Propuesta Comercial',
      summaryTotal: 'Inversión Total Estimada:',
      summaryNote: 'Tarifas de alcance cerrado con entregables ejecutivos garantizados. Cada unidad se contrata independientemente.',
      procurementBenchmarkLabel: 'Benchmark de Dedicación (*):',
      procurementAsteriskNote:
        '* Nota para Comités de Compras y Procurement: La facturación se rige 100% sobre artefactos de conocimiento y entregables verificables bajo estándar ISO 30401, sin bolsas de horas abiertas ni facturación por tiempo consumido. La estimación técnica de dedicación planificada (~126h / ~341h / ~517h de equipo multidisciplinario, incluye reserva de alineación y aseguramiento 12%) se provee exclusivamente como referencia métrica para procesos de homologación de proveedores y auditoría interna de compras.',
      ctaSend: 'Generar Propuesta y Enviar por WhatsApp',
      copySuccess: '¡Propuesta copiada al portapapeles!',
      copyButton: 'Copiar Propuesta al Portapapeles',
      regions: {
        usa: {
          name: 'USA',
          focusTitle: 'Foco en Sostenibilidad Operativa y Margen EBITDA',
          focusText: 'Blindaje de márgenes operativos y gobernanza pre-IA para empresas ($10M-$100M+ USD/año). Prevención de desperdicio de capital y mitigación del espejismo de la IA.',
        },
        canada: {
          name: 'Canadá',
          focusTitle: 'Gobernanza de IA y Productividad Responsable',
          focusText: 'Alineación de interfaces y diseño de sistemas complementarios a infraestructura existente. Foco en adopción responsable, gestión del cambio y compliance ético.',
        },
        latam: {
          name: 'LATAM',
          focusTitle: 'Eficiencia Estructural y Salud de Red',
          focusText: 'Reducción de burocracia informal, eliminación de feudos de decisión y desobstrucción de flujos operativos y de confianza entre áreas.',
        },
      },
      packages: [
        {
          id: 'unit01',
          phase: 'Unidad 01 · ~14 Días',
          basePrice: 28500,
          referenceHours: '~126 hrs planificadas',
          procurementNote: '* Benchmark de homologación: ~126 hrs planificadas (incluye reserva 12% alineación/aseguramiento).',
          artifactsObjective: 'Establecer visión basada en evidencia de cómo opera una parte prioritaria de la organización y dónde la complejidad destruye o constriñe valor.',
          deliverables: [
            'Mapa de Realidad Organizacional (Actores, trabajo, rutas de decisión, dependencias, interfaces)',
            'Snapshot Estructural CEMSTWO (7 dimensiones, hallazgos clave, fuentes, limitaciones)',
            'Registro de Evidencia y Fricción (Hallazgos con tipo de evidencia, fuente, período, confianza, contraevidencia)',
            'Matriz de Decisión Pre-IA (Qué detener, preservar, simplificar, rediseñar, aumentar, automatizar, investigar)',
            'Playbook de Simplificación Operativa (Intervenciones priorizadas, razones, dependencias, dueños, resultados esperados)',
            'Briefing Ejecutivo de Decisión (Lectura de 90 min para Sponsor y liderazgo)',
            'Esquema de Acciones 30–60–90 Días (Acciones iniciales, dueños a asignar, medidas, puntos de revisión)',
          ],
          usa: {
            name: 'Unit 01: Executive Complexity X-Ray (~14 Days / Fixed Scope)',
            desc: 'Structured ~14-day sprint under fixed scope: analytical x-ray of real decision networks detecting bottlenecks and critical interfaces before committing software or AI capital.',
            targetBuyer: 'Chief Operating Officers (COO), Chief Financial Officers (CFO), and CEOs seeking to halt EBITDA destruction and bound risks.',
          },
          canada: {
            name: 'Unit 01: Executive Complexity X-Ray (~14-Day Reality Audit)',
            desc: 'Structured ~14-day sprint mapping real knowledge flows, undocumented dependencies, and pre-AI governance, without demanding deep IT integrations.',
            targetBuyer: 'Chief Operating Officers (COO) and Governance Committees focused on responsible efficiency.',
          },
          latam: {
            name: 'Unidad 01: Radiografía de Complejidad Ejecutiva (~14 Días)',
            desc: 'Diagnóstico ejecutivo en ~14 días para visibilizar cuellos de botella informales, desarticular silos y estabilizar el margen operativo antes de implementar tecnología.',
            targetBuyer: 'Dirección General (CEO) y Gerencia de Operaciones comprometidas con desburocratizar la ejecución.',
          },
        },
        {
          id: 'unit02',
          phase: 'Unidad 02 · 8 Semanas',
          basePrice: 79000,
          referenceHours: '~341 hrs planificadas',
          procurementNote: '* Benchmark de homologación: ~341 hrs planificadas (incluye reserva 12% alineación/aseguramiento).',
          artifactsObjective: 'Rediseñar un flujo de trabajo diagnosticado y configurar/validar una solución piloto acotada con el equipo operativo del cliente.',
          deliverables: [
            'Arquitectura de Flujo de Trabajo Estado Futuro (Flujo, traspasos, roles, derechos de decisión, excepciones, dependencias, puntos de control)',
            'Modelo de Responsabilidad Humano–IA (Decisiones humanas, apoyo IA, acciones autorizadas, puertas de aprobación, escalamiento, rendición de cuentas)',
            'Piloto de Trabajo Configurado (Piloto acotado y demostrable en entorno de prueba/piloto acordado)',
            'Informe de Evaluación y Calidad (Escenarios de prueba, resultados esperados, resultados reales, modos de fallo, excepciones, limitaciones)',
            'Comparación de Rendimiento Operacional (Medidas baseline y piloto, ventana de medición, cambio observado, advertencias de atribución)',
            'Hoja de Ruta de Implementación y Escalado (Decisiones requeridas, dependencias, prerrequisitos de producción, dueños, criterios escalar/detener)',
          ],
          usa: {
            name: 'Unit 02: Forward Deployed Simplification (8 Weeks / Fixed Scope)',
            desc: 'Redesign a diagnosed workflow and configure/validate a bounded working pilot with the client\'s operational team. Hybrid execution model.',
            targetBuyer: 'Executive Sponsors (COO / CTO) requiring technical execution without hiring external bureaucracy.',
          },
          canada: {
            name: 'Unit 02: Forward Deployed Simplification (8 Weeks)',
            desc: 'Workflow redesign and pilot validation focused on live interface governance, decision flow verification, and responsible adoption.',
            targetBuyer: 'Transformation and Operations Directors leading live systems governance.',
          },
          latam: {
            name: 'Unidad 02: Simplificación Desplegada (8 Semanas)',
            desc: 'Rediseño de flujo de trabajo y validación de piloto acotado para erradicar silos, disolver comités redundantes y mantener el mapa de red operativo calibrado.',
            targetBuyer: 'Gerencias de Operaciones y Transformación que necesitan ejecución directa en la simplificación operativa.',
          },
        },
        {
          id: 'unit03',
          phase: 'Unidad 03 · 12 Semanas',
          basePrice: 120000,
          referenceHours: '~517 hrs planificadas',
          procurementNote: '* Benchmark de homologación: ~517 hrs planificadas (incluye reserva 12% alineación/aseguramiento).',
          artifactsObjective: 'Institucionalizar gobernanza, propiedad del conocimiento, monitoreo de desempeño y capacidad interna para el modelo operativo rediseñado.',
          deliverables: [
            'Mapa Operativo/Conocimiento Vivo (Actores acotados, propiedad de procesos, rutas de decisión, dependencias de conocimiento, reglas de actualización)',
            'Marco de Gobernanza de IA y Automatización (Admisión, evaluación, aprobación, aceptación de riesgo, monitoreo, cambio, retiro)',
            'Scorecard de Salud Operacional (Medidas acordadas, baseline, dueño, frecuencia, umbrales, interpretación)',
            'Registro de Deriva de Complejidad (Nueva/recurrente fricción, interfaces añadidas, dependencias no gestionadas, decisiones correctivas)',
            'Matriz de Propiedad de Conocimiento y Decisiones (Roles responsables nombrados y rutas de escalamiento)',
            'Paquete de Transferencia de Capacidad (Playbooks, rutinas operativas, materiales de entrenamiento, registros de traspaso)',
            'Evaluación de Autonomía y Gobernanza (Evidencia de capacidad del cliente para mantener el modelo operativo y dependencias no resueltas)',
          ],
          usa: {
            name: 'Unit 03: Enterprise Systems Governance & Autonomy (12 Weeks / Fixed Scope)',
            desc: 'Institutionalize governance, knowledge ownership, performance monitoring, and internal capability for the redesigned operating model.',
            targetBuyer: 'CEOs and Board Members safeguarding total operating EBITDA and enforcing pre-AI discipline.',
          },
          canada: {
            name: 'Unit 03: Enterprise Systems Governance & Autonomy (12 Weeks)',
            desc: 'End-to-end governance framework for AI/automation, operational health monitoring, and capability transfer for sustained autonomy.',
            targetBuyer: 'Managing Directors (CEO) and Executive Committees optimizing enterprise resilience.',
          },
          latam: {
            name: 'Unidad 03: Gobernanza de Sistemas Empresariales y Autonomía (12 Semanas)',
            desc: 'Institucionalizar gobernanza, propiedad del conocimiento, monitoreo y capacidad interna para mantener flujos rediseñados sin dependencia externa.',
            targetBuyer: 'Dirección General (CEO) y VP de Operaciones comprometidos con la salud estructural empresarial.',
          },
        },
      ],
    },
    intakeModal: {
      badge: 'Unidad 01: Executive Complexity X-Ray',
      title: 'Solicitud de Radiografía de Complejidad Organizacional (14 Días)',
      subtitle: 'Evaluación ejecutiva confidencial a precio cerrado para mapear la red real de decisiones, erradicar silos operacionales y blindar su EBITDA antes de gastar en IA.',
      steps: {
        profile: '1. Perfil Corporativo',
        friction: '2. Fricción Sistémica',
        schedule: '3. Agendamiento Directo',
      },
      fields: {
        companyName: 'Nombre de la Organización',
        companyPlaceholder: 'Ej. Grupo Industrial / FinTech Corp',
        industry: 'Sector / Industria',
        industryOptions: [
          'Servicios Financieros & FinTech',
          'Salud, Farma & Biotecnología',
          'Retail, E-commerce & Logística',
          'Manufactura & Cadena de Suministro',
          'Tecnología & SaaS Enterprise',
          'Energía, Minería & Recursos',
        ],
        scale: 'Escala de la Organización',
        scaleOptions: [
          'Mid-Market ($10M - $50M USD / 100-500 personas)',
          'Upper Mid-Market ($50M - $200M USD / 500-2,000 personas)',
          'Enterprise ($200M+ USD / 2,000+ personas)',
        ],
        region: 'Región Operativa Principal',
        primaryFriction: 'Principal Fricción Estructural (ISO 30401)',
        frictionOptions: [
          'Latencia excesiva en decisiones interdepartamentales (comités lentos)',
          'Silos aislados y pérdida de conocimiento crítico tácito',
          'Iniciativas de IA o software estancadas sin impacto en margen',
          'Burocracia informal y proliferación de interfaces redundantes',
        ],
        executiveName: 'Nombre del Líder Ejecutivo',
        executiveRole: 'Cargo / Rol (CEO, CFO, COO, VP)',
        executiveEmail: 'Correo Corporativo',
        whatsapp: 'WhatsApp Corporativo (opcional)',
      },
      submitWhatsApp: 'Enviar Solicitud Ejecutiva vía WhatsApp',
      submitDirect: 'Confirmar Solicitud de Diagnóstico',
      privacyNote: 'Información confidencial amparada bajo acuerdos de auditoría de realidad y gobernanza de sistemas.',
      close: 'Cerrar',
    },
  },
  en: {
    metadata: {
      title: 'Thinking as a Service | Complexity, Industry, and AI',
      description:
        'High-impact executive consulting: diagnose value-destroying complexity and drive operational simplicity before automating with AI.',
    },
    ui: {
      visualMode: 'Visual Mode',
      switchToRest: 'Activate Dark Mode',
      switchToDay: 'Activate Light Mode',
      graphInstruction: 'Explore each node via mouse, keyboard, or touch to view its conceptual question.',
      currentNode: 'Selected Node',
      recommendedUse: 'Recommended Use:',
      action: 'Action:',
      floatingCta: 'Systemic Bottlenecks',
      noVideo: 'Your browser does not support HTML5 video.',
    },
    icebergLayers: [
      { id: 'problem', label: 'Problem & Approach', shortLabel: 'Problem', depth: 0 },
      { id: 'offer', label: 'Commercial Offer', shortLabel: 'Offer', depth: 1 },
      { id: 'validators', label: 'Validators', shortLabel: 'Validators', depth: 2 },
    ] satisfies IcebergLayer[],
    
    hunting: {
      hero: {
        variants: {
          headline: {
            A: 'Automating the inefficient only scales chaos',
            B: 'Don\'t automate chaos, automate margins',
            C: '74% of AI fails: they automate without validating',
          },
          subheadline: {
            A: 'Making something easier to automate doesn\'t mean it\'s worth automating.',
            B: 'Many organizations discover that automating inefficient processes only complicates existing problems.',
            C: 'Kyndryl automated a process without validating it: result, more complexity, not less.',
          },
        },
        activeVariant: 'A' as const,
      },
      offer: {
        variants: {
          cta: {
            A: 'See how it works',
            B: 'View offer for my organization',
            C: 'Calculate my exposure',
          },
        },
        activeVariant: 'A' as const,
      },
    },
    
    farming: {
      problem: {
        statement: 'AI is making knowledge retrieval, information processing, and routine cognitive tasks increasingly accessible and cheaper. But here\'s the business problem: making something easier to automate doesn\'t mean it\'s worth automating.',
        kyndrylCase: 'Many organizations are still figuring out how to turn AI agents into measurable business outcomes. And some are discovering that automating inefficient processes only makes existing problems more complicated. Kim Basile, CIO at Kyndryl, acknowledged exactly this problem: the company invested in automating a process before properly validating it. The result? More complexity, not less.',
        stats: [
          { metric: '74%', label: 'AI initiatives generate no EBITDA (MIT/BCG)' },
          { metric: '10.2%', label: 'EBITDA drained by unresolved complexity (Warwick/GSI)' },
        ],
      },
      differentiationTitle: 'Why traditional approaches fail',
      approach: {
        headline: 'Our approach: validate before automating',
        steps: [
          '14-day X-Ray: map the real decision network',
          '8-week Redesign: human-AI pilot in critical workflow',
          '12-week Governance: sustainable internal autonomy',
        ],
        principles: [
          'Fixed price, no hour buckets',
          'ISO 30401 verifiable artifacts',
          'Skin in the game: we only get paid if we deliver',
        ],
      },
      differentiation: [
        {
          id: 'ethnography',
          label: 'Corporate Ethnography',
          claim: '6-12 months, diagnosis only',
          evidence: 'No execution, no skin in the game',
          icon: 'calendar',
        },
        {
          id: 'ai-agents',
          label: 'AI Agents / RPA',
          claim: '"Automate now" without validating',
          evidence: 'Scales existing chaos',
          icon: 'bot',
        },
        {
          id: 'traditional-consulting',
          label: 'Traditional Consultants',
          claim: 'Billable hours, open-ended billing',
          evidence: 'Incentive to extend, not solve',
          icon: 'briefcase',
        },
      ],
      offer: {
        units: [
          {
            id: 'unit01',
            number: '01',
            name: 'Diagnosis',
            duration: '~14 days',
            price: 28500,
            priceLabel: 'USD 28,500',
            outcome: 'Real decision map + Pre-AI decision matrix',
            deliverables: [
              'Organizational Reality Map',
              'CEMSTWO Snapshot (7 dimensions)',
              'Evidence & Friction Register',
              'Pre-AI Decision Matrix (7 options)',
              'Operational Simplification Playbook',
              'Executive Briefing 90 min',
              '30-60-90 Day Plan',
            ],
            ctaLabel: 'Request X-Ray',
          },
          {
            id: 'unit02',
            number: '02',
            name: 'Redesign',
            duration: '8 weeks',
            price: 79000,
            priceLabel: 'USD 79,000',
            outcome: 'Live human-AI pilot + Scale roadmap',
            deliverables: [
              'Future-State Workflow Architecture',
              'Human-AI Responsibility Model',
              'Configured Working Pilot',
              'Evaluation & Quality Report',
              'Baseline vs Pilot Comparison',
              'Implementation Roadmap',
            ],
            ctaLabel: 'Request Redesign',
          },
          {
            id: 'unit03',
            number: '03',
            name: 'Governance',
            duration: '12 weeks',
            price: 120000,
            priceLabel: 'USD 120,000',
            outcome: 'Internal autonomy + AI governance framework',
            deliverables: [
              'Living Operating/Knowledge Map',
              'AI & Automation Governance Framework',
              'Operational Health Scorecard',
              'Complexity Drift Register',
              'Knowledge & Decision Ownership Matrix',
              'Capability Transfer Pack',
              'Autonomy Assessment',
            ],
            ctaLabel: 'Request Governance',
          },
        ],
      },
      validators: [
        {
          id: 'cemstwo',
          title: 'Network Science CEMSTWO',
          description: 'Interactive 7-dimension graph: Composition, Environment, Mechanism, Structure, Transformation, Weltanschauung, Ownership. Maps real power and decision topology.',
          icon: 'network',
          component: 'CemstwoGraph',
        },
        {
          id: 'explorer',
          title: 'Exposure Explorer',
          description: 'Indicative simulator: calibrate organizational vulnerability by scale, decision latency, silos, and AI initiatives. GSI/Warwick reference model.',
          icon: 'gauge',
          component: 'ComplexityExposureExplorer',
        },
        {
          id: 'video',
          title: 'Visual Evidence (07:36)',
          description: 'Full documentary: Visual Mapping as hypothesis navigation. Reduces ambiguity before agentic workflows, knowledge bases, or automation.',
          icon: 'video',
          component: 'VideoPlayer',
        },
        {
          id: 'simplicity-matrix',
          title: 'Simplicity Matrix',
          description: 'Self-diagnosis: Performer, Complicator, Struggler, or Simplifier? Identify your quadrant and priority action.',
          icon: 'matrix',
          component: 'SimplicityMatrix',
        },
        {
          id: 'advisor',
          title: 'Leadership: Dr. Andrés López Astudillo, PhD',
          description: '20+ years, 10+ countries, 50+ organizations. Reality Auditor · Strategy & Organizations. Reduces ambiguity where others only see chaos.',
          icon: 'person',
          component: 'SignalLead',
        },
      ],
    },
    
    hero: {
      macro: 'Organizational Design',
      narrative: 'Network Science & Simplification',
      category: 'Pre-AI Strategic Consulting & Systems Governance',
      eyebrow: '',
      title: 'Stop automating chaos. Automate margins.',
      subcopy:
        'We do not sell software or open-ended engineering hours. We deliver standardized knowledge artifacts (ISO 30401) through a structured ~14-day Complexity X-Ray to map real decision networks, decouple operational silos, and contain EBITDA erosion. We diagnose your organization\'s relational architecture through a systemic approach so leadership can identify bottlenecks before automating with AI, ensuring technology runs on a modeled system and protected margins.',
      proofPoints: [
        { metric: '10.2%', label: 'Annual EBITDA drained by unaddressed operational complexity (Warwick/GSI)' },
        { metric: '74%', label: 'AI initiatives stalled by structural human interface friction (MIT/BCG)' },
        { metric: 'ISO 30401', label: 'Knowledge management systems ontology & decision audit standard' },
      ],
      ctaPrimary: { label: 'View Proposal & Pricing', href: '#iceberg-proposal' },
      ctaSecondary: { label: 'Dive into Complexity', href: '#iceberg-diagnosis' },
      ctaIntake: { label: 'Request Reality Audit' },
      topology: {
        badge: 'Value topology',
        telemetry: 'Orchestrated flow',
        ariaLabel:
          'Value topology: from noise and unmapped complexity, through the CEMSTWO threshold, toward operational simplicity.',
        stages: [
          { id: 'noise', overline: '01 / The noise', label: 'Unmapped complexity' },
          { id: 'threshold', overline: 'Threshold (CEMSTWO)', label: 'System description' },
          { id: 'signal', overline: '02 / Simplicity', label: 'Operational simplicity' },
        ],
      },
    },
    complexity: {
      macroNarrative: 'Organizational Design',
      coreNarrative: 'Network Science & Simplification',
      noiseFrameworks: ['VUCA', 'BANI', 'TUNA'],
      noiseTech: ['Agentic workflows', 'Unmapped knowledge bases', 'Accelerated re-engineering', 'Ungoverned copilots'],
      diagnosis: {
        eyebrow: 'The Diagnosis',
        title: 'Structural Failure: The Invisible Cost',
        lead: 'Complexity is not an abstract concept; it is an active force that directly destroys EBITDA and paralyzes execution across mid-market and enterprise organizations.',
        external: {
          label: 'External Complexity (Environment E)',
          text: 'Volatile markets, shifting regulatory pressures, and asymmetric demands exerting continuous pressure on operating margins.',
        },
        internal: {
          label: 'Internal Complexity: Structural Failure (S)',
          text: 'Hermetic operational silos, proliferation of unproductive committees, and informal bureaucracy that delay critical decisions and cannibalize operating EBITDA.',
        },
        bullets: [
          { highlight: '1. The Complexity Tax:', text: 'Value-destroying complexity erodes an average of 10.2% of annual EBITDA before any automation is introduced. [GSI • Warwick & Simplicity Partnership, 2011]' },
          { highlight: '2. The AI Mirage:', text: 'While 88% of organizations adopt AI, only 39% report a tangible impact on EBIT. Automating complex processes without redesigning them simply accelerates chaos. [McKinsey, 2024]' },
          { highlight: '3. The Law of Return (70-20-10):', text: '74% of enterprises fail to capture value from AI. 70% of success depends on simplifying and adapting processes and human structures, not just the technology. [MIT Sloan & BCG, 2023]' },
        ],
      },
      explorer: {
        eyebrow: 'Systemic Exposure Explorer',
        title: 'Calibrate your organization\'s vulnerability to complexity',
        lead: 'Assess how decision latency, operational silos, and unmapped AI initiatives destroy EBITDA and amplify the cost of inaction.',
        scaleLabel: 'Organization Scale (Annual Revenue / Headcount)',
        scaleOptions: [
          { label: 'Mid-Market ($10M - $50M USD / 100-500 employees)', value: 'mid' },
          { label: 'Upper Mid-Market ($50M - $200M USD / 500-2,000 employees)', value: 'upper' },
          { label: 'Enterprise ($200M+ USD / 2,000+ employees)', value: 'enterprise' },
        ],
        latencyLabel: 'Average Latency in Cross-Functional Decisions',
        latencyOptions: [
          { label: 'Low: 1 to 2 weeks (agile flow)', value: 'low' },
          { label: 'Moderate: 3 to 5 weeks (recurring friction)', value: 'medium' },
          { label: 'Severe: 6 to 12+ weeks (committee paralysis)', value: 'high' },
        ],
        silosLabel: 'Isolated Organizational Silos & Interfaces',
        silosOptions: [
          { label: '2 to 4 functional interfaces', value: 'few' },
          { label: '5 to 8 departments with informal bureaucracy', value: 'some' },
          { label: '9+ disconnected departmental fiefdoms', value: 'many' },
        ],
        aiLabel: 'Active AI / Automation Initiatives in Flight',
        aiOptions: [
          { label: '1 to 3 isolated exploratory pilots', value: 'pilot' },
          { label: '4 to 8 projects without knowledge flow architecture', value: 'scaling' },
          { label: '9+ accelerated deployments over unmapped processes', value: 'aggressive' },
        ],
        diagnosisTitle: 'Systemic Exposure Diagnosis',
        exposureLevelLabel: 'Exposure Level:',
        latencyImpactLabel: 'Inertia Days per Decision Cycle:',
        knowledgeDebtLabel: 'Knowledge Debt & SPOF Vulnerability (ISO 30401):',
        costOfInactionLabel: 'Margin Destruction Baseline (EBITDA at Risk):',
        costOfInactionNote: 'Indicative approximation baseline modeled on the 10.2% annual EBITDA complexity drain [GSI/Warwick]. Not a contractual guarantee.',
        levels: {
          moderate: {
            title: 'Moderate Exposure · Deceleration Risk',
            description: 'Your organization retains operational response capability, but unmapped tacit knowledge flows create single points of failure (SPOF) that inflate coordination costs.',
            recommendation: 'Prioritize a structured ~14-day Complexity X-Ray to map real decision networks and prune critical interfaces before committing further software or AI budgets.',
          },
          severe: {
            title: 'Severe Exposure · Active Margin Drain',
            description: 'Decision latency and interdepartmental friction are triggering the 10.2% EBITDA drain. Deploying AI tools in this state will automate operational incoherence.',
            recommendation: 'A structured ~14-day Complexity X-Ray is recommended to decouple operational silos, identify zombie initiatives, and stabilize EBITDA before any AI deployment.',
          },
          critical: {
            title: 'Critical Exposure · Imminent Systemic Breakdown',
            description: 'Multiple silos operating with sluggish committees alongside ungoverned AI projects are cannibalizing resources and straining organizational trust.',
            recommendation: 'Halt additional tooling spend; deploy a structured ~14-day Complexity X-Ray to pinpoint bottlenecks and recover operating margins.',
          },
        },
        ctaButton: 'Request Complexity X-Ray (~14 Days)',
      },
      formula: {
        eyebrow: 'The Formula',
        title: 'To address it, you must first define it',
        expression: 'Complexity = Components + Diversity of Relationships + Velocity of Change',
        complicated: { label: 'Complicated Systems', example: 'Linear manufacturing or IT pipeline: predictable, measurable, and programmable.' },
        complex: { label: 'Complex Systems', example: 'Informal network of people, silos, and decisions: adaptive, with unmapped bottlenecks.' },
      },
      tippingPoint: {
        eyebrow: 'Tipping Point',
        title: 'Good Complexity vs. Bad Complexity',
        lead: 'Success lies not in eliminating all complexity, but in identifying the inflection point.',
        good: {
          label: 'Good Complexity',
          text: 'Strategic initiatives generating direct return: products and commercial channels customers pay for with positive margin.',
        },
        bad: {
          label: 'Bad and Costly Complexity',
          text: 'Silos, redundant committees, and zombie initiatives consuming resources, destroying margin, and cannibalizing operating EBITDA.',
        },
        impact: 'Organizations lose, on average, 10.2% of their annual profitability (EBITDA) due to value-destroying organizational complexity. [GSI • Warwick Business School & Simplicity Partnership, 2011]',
      },
      matrixHeading: { eyebrow: 'Simplicity Matrix', title: 'Where does your organization stand?' },
      simplicityMatrix: [
        {
          id: 'performers',
          name: 'Performers',
          nameEs: 'Performers',
          profile: 'Delivering strong performance without overcomplicating.',
          action: 'Prevent bad complexity from creeping in and eroding margins.',
          tone: 'neutral',
        },
        {
          id: 'complicators',
          name: 'Complicators',
          nameEs: 'Complicators',
          profile: 'Delivering performance despite high complexity, but sacrificing profitability along the way.',
          action: 'Drive out bad complexity with executive urgency, not cosmetic cost-cutting.',
          tone: 'warning',
        },
        {
          id: 'strugglers',
          name: 'Strugglers',
          nameEs: 'Strugglers',
          profile: 'Plagued by high complexity and low performance.',
          action: 'Execute a dramatic, structural reduction of complexity rather than applying temporary patches.',
          tone: 'critical',
        },
        {
          id: 'simplifiers',
          name: 'Simplifiers',
          nameEs: 'Simplifiers',
          profile: 'Operating with simple models but yielding low returns.',
          action: 'Leverage good complexity to scale without reintroducing operational noise.',
          tone: 'opportunity',
        },
      ] satisfies SimplicityArchetype[],
      cemstwo: {
        eyebrow: 'Network Science',
        title: 'From Org Chart to the CEMSTWO Graph',
        lead: 'CEMSTWO diagnoses operational reality where traditional org charts fail: first mapping which actors and interfaces execute work; then revealing where silos, informal power, and leadership assumptions erode EBITDA.',
        nodes: [
          {
            id: 'C',
            label: 'Composition',
            shortLabel: 'Components',
            summary: 'Key leaders, operating teams, legacy systems, and actual capabilities comprising the organization.',
            question: 'Which teams and components genuinely execute operations, and which are omitted from the formal chart?',
          },
          {
            id: 'E',
            label: 'Active Environment',
            shortLabel: 'Market',
            summary: 'Commercial pressures, key customers, competitors, and regulatory shifts impacting operating margins.',
            question: 'Which external market forces and customer pressures are driving internal operational bottlenecks?',
          },
          {
            id: 'M',
            label: 'Mechanism',
            shortLabel: 'Workflow',
            summary: 'Real decision processes, workflows, and interfaces where rework, latency, and friction are generated.',
            question: 'Where does operational rework occur, and which informal handoffs explain recurrent margin loss?',
          },
          {
            id: 'S',
            label: 'Structure',
            shortLabel: 'Silos & Links',
            summary: 'Actual topology of cross-departmental dependencies, operational silos, and single points of failure (SPOF).',
            question: 'Where are operational silos concentrated, and how does informal network structure delay critical decisions?',
          },
          {
            id: 'T',
            label: 'Transformation',
            shortLabel: 'Value Flow',
            summary: 'Value-creation stream converting labor and capital into operating EBITDA and measurable market outcomes.',
            question: 'What core transformation delivers real margin, and at which interfaces is economic value leaking?',
          },
          {
            id: 'W',
            label: 'Weltanschauung',
            shortLabel: 'Assumptions',
            summary: 'Shared leadership assumptions and management orthodoxies legitimizing bureaucracy or stalling simplification.',
            question: 'Which management beliefs sustain zombie initiatives or preserve unproductive committees?',
          },
          {
            id: 'O',
            label: 'Ownership',
            shortLabel: 'Veto Power',
            summary: 'The executive stakeholders holding real authority to approve spend, veto changes, or unblock the network.',
            question: 'Who holds genuine veto power to prune processes, and who blocks critical decision velocity?',
          },
        ] satisfies CemstwoNode[],
      },
      simplicityStrategy: {
        eyebrow: 'Simplicity Strategy',
        title: 'Exactly What Is Essential: No More, No Less',
        definition: 'Simplicity means maintaining the precise number of essential components and connections required for success.',
        pillars: [
          { title: 'Add Value', text: 'Apply a value-add filter to every process, product, and meeting.' },
          { title: 'Leverage Points', text: 'Target and reduce complexity across strategy, structure, and processes.' },
          { title: 'Everyday Governance', text: 'Prevent complexity from creeping back in after the initial simplification.' },
          { title: 'People-First Focus', text: 'Commit resources to activities that drive value and eliminate noise.' },
        ],
      },
      evidence: {
        eyebrow: 'Evidence',
        title: 'Does Your Organization Operate on Visible Structure or Unmapped Dynamics?',
        lead: 'Visual Mapping serves as a strategic roadmap for navigating hypotheses, reducing ambiguity before deploying agentic workflows, knowledge bases, or automation.',
        bullets: [
          'Shift from speculative assumptions to visual evidence that defuses cross-departmental disputes.',
          'Identify informal power hubs and single points of failure before operational friction impacts cash flow.',
          'Position AI as an engine rather than an architect, deployed over a clearly mapped operational landscape.',
        ],
        video: {
          label: 'Visual Mapping / Full Diagnosis',
          duration: '07:36 + Audio',
          poster: `${import.meta.env.BASE_URL}Assets/visual-mapping-poster.jpg`,
          src: `${import.meta.env.BASE_URL}Assets/visual-mapping-full.mp4`,
          note: 'Watch before committing to AI deployments, knowledge bases, or workflow automation.',
        },
      },
      riskPanel: {
        label: '2026 Operational Risk',
        title: 'Noise · AI · Redesign',
        metrics: [
          { label: 'Automatable Noise', value: 'High', danger: true },
          { label: 'Real Structure', value: 'Unmapped', danger: true },
          { label: 'Value at Risk', value: '~10.2%', danger: true },
        ],
        footnote: 'The primary risk is not adopting AI too late. It is injecting it into a system that nobody can govern.',
      },
    },
    playbook: {
      eyebrow: 'Delivery Playbook',
      title: 'From Measured Complexity to Operational Simplicity',
      lead: 'Systemic thinking applied to organizational design: we deliver standardized knowledge artifacts (ISO 30401) and objective decision maps, empowering leadership to eliminate silos, protect EBITDA, and mobilize internal talent and technology without endless external dependency.',
      whatsappBase: 'https://wa.me/573108437004',
      ctaMessage:
        'Hello Dr. Andrés López Astudillo, I visited your platform (https://willkwolf.github.io/Thinking-as-a-Service/) and would like to explore your consulting and commercial proposals. I am interested in learning more about how to reduce organizational noise and optimize margins. Could we schedule a brief call?',
      items: [
        {
          id: 'filter',
          title: '1. The Anti-Waste Filter',
          summary: '74% of AI initiatives fail because they attempt to automate human disorder and disconnected silos. Automating an inefficient process only accelerates EBITDA loss. Do not spend a single dollar on software or licenses until you map the real decision network that must return that investment.',
        },
        {
          id: 'radiography',
          title: '2. Radiography of the Real Structure',
          summary: 'Org charts in PDF lie. Real decisions, bottlenecks, and margin leaks occur across informal day-to-day interactions. We reveal through mathematical network topology where your transformation projects stall and where economic value is destroyed.',
        },
        {
          id: 'simplification',
          title: '3. The Operational Simplification & Pruning Playbook',
          summary: 'Traditional enterprises attempt to address friction by creating redundant committees and bureaucratic overhead, burning capital. We deliver a mathematical pruning plan: which interfaces to eliminate, which handoffs to streamline, and which zombie initiatives to kill.',
        },
        {
          id: 'methodology',
          title: 'Methodological Closure: Land & Expand Model',
          summary: 'Three-unit commercial architecture delivering immediate results without procurement drag or endless 6-month consulting bloat:',
          children: [
            {
              title: 'Unit 01: Organizational Complexity X-Ray (~14 Days / Fixed Scope)',
              summary: 'Structured ~14-day sprint without deep IT access requirements. We deliver the Private Interactive Snapshot Graph and Pruning Playbook to identify silos, zombie initiatives, and bottlenecks affecting EBITDA.',
            },
            {
              title: 'Unit 02: Forward Deployed Simplification (8 Weeks / Fixed Scope)',
              summary: 'Workflow redesign and pilot validation on diagnosed critical nodes.',
            },
            {
              title: 'Unit 03: Enterprise Systems Governance & Autonomy (12 Weeks / Fixed Scope)',
              summary: 'Institutionalize governance, knowledge ownership, monitoring, and internal capability for the redesigned operating model.',
            },
          ],
        },
      ] satisfies PlaybookItem[],
      ctaLabel: 'Request the Playbook',
    },
    signalLead: {
      eyebrow: 'The Signal',
      title: 'Simplicity with a Playbook',
      name: 'Andrés López Astudillo, PhD',
      role: 'Reality Auditor · Strategy & Organizations',
      photo: `${import.meta.env.BASE_URL}Assets/equipo/espada.png`,
      quote:
        'Reduces ambiguity where others only see chaos. Tests executive narratives against observable structures before accelerating with IA.',
      metrics: [
        { value: '20+', label: 'Years of Experience', desc: 'In senior executive consulting, organizational design, and complexity modeling.' },
        { value: '10+', label: 'Countries Served', desc: 'Operational audits and strategic interventions across Latin America and Europe.' },
        { value: '50+', label: 'Organizations', desc: 'Complex corporations, industrial enterprises, and SMEs guided toward operational simplicity.' },
      ],
    },
    caseStudy: {
      eyebrow: 'Use Case',
      title: 'BPO Organizational Map',
      lead: '1,866 nodes connected by reporting relationships: centrality, betweenness, and network leadership archetypes.',
      description:
        'Network metrics, gender, age, and salary maps, alongside leadership classifications (influencers, bridges, extroverts, and followers).',
      embedTitle: 'BPO Organizational Map',
      embedUrl: 'https://embed.kumu.io/5947f71e13542aa11dca864b1453d778',
    },
    megatrends: {
      eyebrow: 'Signal Map',
      title: 'Megatrends & Technologies',
      lead: 'Organize noise and signals in a visual map: macro-environmental frameworks vs. operational simplicity playbooks.',
      embedTitle: 'Megatrends & Technologies Map',
      embedUrl: 'https://embed.kumu.io/617b678e390c4370872cda91f74ffdbe',
    },
    kumuEmbeds: [
      {
        id: 'bpo-map',
        title: 'BPO Organizational Map',
        description: '1,866 nodes: centrality, betweenness, and network leadership archetypes.',
        embedUrl: 'https://embed.kumu.io/5947f71e13542aa11dca864b1453d778',
        embedTitle: 'BPO Organizational Map',
      },
      {
        id: 'megatrends-map',
        title: 'Megatrends & Technologies',
        description: 'Macro-environmental frameworks vs. operational simplicity playbooks.',
        embedUrl: 'https://embed.kumu.io/617b678e390c4370872cda91f74ffdbe',
        embedTitle: 'Megatrends & Technologies Map',
      },
    ],
    footer: {
      eyebrow: 'Closing Question',
      title: 'Where does your organization stand on the simplicity matrix?',
      lead: 'If you cannot see the system, you cannot govern it—and AI will only amplify what is already broken.',
      ctaLabel: 'Request a Complexity Diagnosis',
      ctaMessage:
        'Hello Dr. Andrés López Astudillo, I have analyzed the simplicity matrix on https://willkwolf.github.io/Thinking-as-a-Service/ and would like to request a complexity diagnosis for my organization. I want to identify systemic bottlenecks and eliminate bad complexity before automating with AI. What are the next steps?',
    },
    pricing: {
      eyebrow: 'COMMERCIAL PROPOSALS',
      title: 'Commercial Proposals: Land & Expand Model',
      lead: 'Fixed-scope technical consulting structure with verifiable deliverables under ISO 30401 standards. Three independently contracted units: start with a ~14-day fixed-price Executive Complexity X-Ray and scale to Forward Deployed Simplification and Enterprise Systems Governance & Autonomy based on results.',
      regionLabel: 'Select your region:',
      packageLabel: 'Select an intervention unit:',
      deliverablesLabel: 'Key Verifiable Deliverables (ISO 30401):',
      durationLabel: 'Estimated Duration:',
      summaryTitle: 'Commercial Proposal Summary',
      summaryTotal: 'Estimated Total Investment:',
      summaryNote: 'Fixed-scope rates backed by guaranteed executive deliverables. Each unit is contracted independently.',
      procurementBenchmarkLabel: 'Technical Dedication Benchmark (*):',
      procurementAsteriskNote:
        '* Note for Purchasing & Procurement Committees: Invoicing is 100% fixed-scope based on knowledge artifacts and verifiable deliverables under ISO 30401, with zero open-ended hourly billing or time-and-materials consumption. Multidisciplinary planned effort estimates (~126h / ~341h / ~517h, includes 12% alignment/assurance reserve) are provided solely as an internal benchmark for enterprise procurement homologation checklists.',
      ctaSend: 'Generate & Send Proposal via WhatsApp',
      copySuccess: 'Proposal copied to clipboard!',
      copyButton: 'Copy Proposal to Clipboard',
      regions: {
        usa: {
          name: 'USA',
          focusTitle: 'Operational Sustainability & EBITDA Margin Focus',
          focusText: 'Operating margin preservation and pre-AI systems governance for mid-market to enterprise organizations ($10M-$100M+ USD/year). Capital waste prevention and AI mirage mitigation.',
        },
        canada: {
          name: 'Canada',
          focusTitle: 'AI Governance & Responsible Productivity',
          focusText: 'Systemic interface design complementary to existing infrastructure. Focus on responsible adoption, change management, and ethical compliance.',
        },
        latam: {
          name: 'LATAM',
          focusTitle: 'Structural Efficiency & Network Health',
          focusText: 'Reduction of informal bureaucracy, elimination of decision bottlenecks, and restoration of operational trust and communication across siloed departments.',
        },
      },
      packages: [
        {
          id: 'unit01',
          phase: 'Unit 01 · ~14 Days',
          basePrice: 28500,
          referenceHours: '~126 hrs planned',
          procurementNote: '* Homologation benchmark: ~126 hrs planned (includes 12% alignment/assurance reserve).',
          artifactsObjective: 'Establish an evidence-led view of how a priority part of the organization operates and where complexity destroys or constrains value.',
          deliverables: [
            'Organizational Reality Map (Actors, work, decision routes, dependencies, interfaces)',
            'CEMSTWO Structural Snapshot (7 dimensions, key findings, sources, limitations)',
            'Evidence & Friction Register (Findings with evidence type, source, period, confidence, counterevidence)',
            'Pre-AI Investment Decision Matrix (Stop, preserve, simplify, redesign, augment, automate, investigate)',
            'Operational Simplification Playbook (Prioritized interventions, reasons, dependencies, owners, expected outcomes)',
            'Executive Decision Briefing (90-min readout for sponsor and leadership)',
            '30–60–90-Day Action Outline (Initial actions, owners to assign, measures, review points)',
          ],
          usa: {
            name: 'Unit 01: Executive Complexity X-Ray (~14 Days / Fixed Scope)',
            desc: 'Structured ~14-day sprint under fixed scope: analytical x-ray of real decision networks detecting bottlenecks and critical interfaces before committing software or AI capital.',
            targetBuyer: 'Chief Operating Officers (COO), Chief Financial Officers (CFO), and CEOs seeking to halt EBITDA destruction and bound risks.',
          },
          canada: {
            name: 'Unit 01: Executive Complexity X-Ray (~14-Day Reality Audit)',
            desc: 'Structured ~14-day sprint mapping real knowledge flows, undocumented dependencies, and pre-AI governance, without demanding deep IT integrations.',
            targetBuyer: 'Chief Operating Officers (COO) and Governance Committees focused on responsible efficiency.',
          },
          latam: {
            name: 'Unit 01: Executive Complexity X-Ray (~14 Days)',
            desc: 'Structured ~14-day executive diagnostic mapping informal bottlenecks, breaking down silos, and stabilizing operating margins before deploying technology.',
            targetBuyer: 'Managing Directors (CEO) and Operations Heads committed to cutting bureaucratic friction.',
          },
        },
        {
          id: 'unit02',
          phase: 'Unit 02 · 8 Weeks',
          basePrice: 79000,
          referenceHours: '~341 hrs planned',
          procurementNote: '* Homologation benchmark: ~341 hrs planned (includes 12% alignment/assurance reserve).',
          artifactsObjective: 'Redesign a diagnosed workflow and configure/validate a bounded working pilot with the client\'s operational team.',
          deliverables: [
            'Future-State Workflow Architecture (Workflow, handoffs, roles, decision rights, exceptions, dependencies, control points)',
            'Human–AI Responsibility Model (Human decisions, AI support, authorized actions, approval gates, escalation, accountability)',
            'Configured Working Pilot (Bounded, demonstrable pilot in agreed test/pilot environment)',
            'Evaluation & Quality Report (Test scenarios, expected outcomes, actual results, failure modes, exceptions, limitations)',
            'Operational Performance Comparison (Baseline and pilot measures, measurement window, observed change, attribution caveats)',
            'Implementation & Scaling Roadmap (Required decisions, dependencies, production prerequisites, ownership, scale/stop criteria)',
          ],
          usa: {
            name: 'Unit 02: Forward Deployed Simplification (8 Weeks / Fixed Scope)',
            desc: 'Redesign a diagnosed workflow and configure/validate a bounded working pilot with the client\'s operational team. Hybrid execution model.',
            targetBuyer: 'Executive Sponsors (COO / CTO) requiring technical execution without hiring external bureaucracy.',
          },
          canada: {
            name: 'Unit 02: Forward Deployed Simplification (8 Weeks)',
            desc: 'Workflow redesign and pilot validation focused on live interface governance, decision flow verification, and responsible adoption.',
            targetBuyer: 'Transformation and Operations Directors leading live systems governance.',
          },
          latam: {
            name: 'Unit 02: Forward Deployed Simplification (8 Weeks)',
            desc: 'Workflow redesign and bounded pilot validation to eradicate silos, dissolve redundant committees, and keep operational network maps calibrated.',
            targetBuyer: 'Operations and Transformation Heads requiring hands-on operational simplification execution.',
          },
        },
        {
          id: 'unit03',
          phase: 'Unit 03 · 12 Weeks',
          basePrice: 120000,
          referenceHours: '~517 hrs planned',
          procurementNote: '* Homologation benchmark: ~517 hrs planned (includes 12% alignment/assurance reserve).',
          artifactsObjective: 'Institutionalize governance, knowledge ownership, performance monitoring, and internal capability for the redesigned operating model.',
          deliverables: [
            'Living Operating / Knowledge Map (Scoped actors, process ownership, decision routes, knowledge dependencies, update rules)',
            'AI & Automation Governance Framework (Intake, assessment, approval, risk acceptance, monitoring, change, retirement)',
            'Operational Health Scorecard (Agreed measures, baseline, owner, frequency, thresholds, interpretation)',
            'Complexity Drift Register (New/recurring friction, added interfaces, unmanaged dependencies, corrective decisions)',
            'Knowledge & Decision Ownership Matrix (Named accountable roles and escalation routes)',
            'Capability Transfer Pack (Playbooks, operating routines, training materials, handover records)',
            'Autonomy & Governance Assessment (Evidence of client ability to maintain operating model and unresolved dependencies)',
          ],
          usa: {
            name: 'Unit 03: Enterprise Systems Governance & Autonomy (12 Weeks / Fixed Scope)',
            desc: 'Institutionalize governance, knowledge ownership, performance monitoring, and internal capability for the redesigned operating model.',
            targetBuyer: 'CEOs and Board Members safeguarding total operating EBITDA and enforcing pre-AI discipline.',
          },
          canada: {
            name: 'Unit 03: Enterprise Systems Governance & Autonomy (12 Weeks)',
            desc: 'End-to-end governance framework for AI/automation, operational health monitoring, and capability transfer for sustained autonomy.',
            targetBuyer: 'Managing Directors (CEO) and Executive Committees optimizing enterprise resilience.',
          },
          latam: {
            name: 'Unit 03: Enterprise Systems Governance & Autonomy (12 Weeks)',
            desc: 'Institutionalize governance, knowledge ownership, monitoring, and internal capability to sustain redesigned workflows without external dependency.',
            targetBuyer: 'Managing Directors (CEO) and VPs of Operations committed to enterprise structural health.',
          },
        },
      ],
    },
    intakeModal: {
      badge: 'Unit 01: Executive Complexity X-Ray',
      title: 'Executive Complexity X-Ray Request (14 Days)',
      subtitle: 'Confidential fixed-price executive assessment to map real decision networks, eradicate operational silos, and protect EBITDA before investing in AI.',
      steps: {
        profile: '1. Corporate Profile',
        friction: '2. Systemic Friction',
        schedule: '3. Direct Scheduling',
      },
      fields: {
        companyName: 'Organization Name',
        companyPlaceholder: 'e.g. Global Industrial Corp / FinTech Group',
        industry: 'Industry / Sector',
        industryOptions: [
          'Financial Services & FinTech',
          'Healthcare, Pharma & Biotech',
          'Retail, E-commerce & Logistics',
          'Manufacturing & Supply Chain',
          'Enterprise Tech & B2B SaaS',
          'Energy, Mining & Resources',
        ],
        scale: 'Organization Scale',
        scaleOptions: [
          'Mid-Market ($10M - $50M USD / 100-500 employees)',
          'Upper Mid-Market ($50M - $200M USD / 500-2,000 employees)',
          'Enterprise ($200M+ USD / 2,000+ employees)',
        ],
        region: 'Primary Operating Region',
        primaryFriction: 'Primary Structural Friction (ISO 30401)',
        frictionOptions: [
          'Excessive cross-functional decision latency (sluggish committees)',
          'Isolated silos and loss of critical tacit knowledge',
          'Stalled AI or software pilots without measurable margin return',
          'Informal bureaucracy and proliferation of redundant interfaces',
        ],
        executiveName: 'Executive Leader Name',
        executiveRole: 'Title / Role (CEO, CFO, COO, VP)',
        executiveEmail: 'Corporate Email',
        whatsapp: 'Corporate WhatsApp (Optional)',
      },
      submitWhatsApp: 'Send Executive Brief via WhatsApp',
      submitDirect: 'Confirmar Solicitud de Diagnóstico',
      privacyNote: 'Strictly confidential under reality audit and systems governance frameworks.',
      close: 'Close',
    },
  },
} as const;

export type SiteContent = (typeof siteContent)[Locale];

export function resolveLocale(language = navigator.language): Locale {
  return language.toLowerCase().startsWith('en') ? 'en' : 'es';
}