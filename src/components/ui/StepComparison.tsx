import { useState } from 'react';
import { useI18n } from '../../hooks/useI18n';
import './StepComparison.css';

interface ComparisonStep {
  id: string;
  stepNum: string;
  tabLabel: string;
  chaos: {
    title: string;
    description: string;
    points: string[];
    impact: string;
  };
  margin: {
    title: string;
    description: string;
    points: string[];
    impact: string;
  };
}

export function StepComparison() {
  const { locale } = useI18n();
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const steps: ComparisonStep[] = locale === 'es' ? [
    {
      id: 'step-1',
      stepNum: 'PASO 01',
      tabLabel: '1. Diagnóstico',
      chaos: {
        title: 'Acumulación de Herramientas IA en Silos',
        description: 'La organización adquiere licencias de copilotos e integraciones sin mapear previamente los cuellos de botella reales.',
        points: [
          'Adopción fragmentada por departamentos sin criterio unificado.',
          'Interdependencias invisibles que ralentizan la entrega.',
          'Decisiones críticas concentradas en silos no auditados.',
        ],
        impact: 'Impacto: +35% de sobrecostos ocultos y fatiga de adopción.',
      },
      margin: {
        title: 'Radiografía de Complejidad (~14 Días)',
        description: 'Diagnóstico sistémico inicial para cartografiar la red real de decisiones antes de tocar una sola línea de código o IA.',
        points: [
          'Mapeo exhaustivo de nodos relacionales (CEMSTWO).',
          'Identificación de cuellos de botella y single-points-of-failure.',
          'Estimación paramétrica de EBITDA drenado según Warwick/GSI.',
        ],
        impact: 'Impacto: Claridad total de la topología operacional en 2 semanas.',
      },
    },
    {
      id: 'step-2',
      stepNum: 'PASO 02',
      tabLabel: '2. Arquitectura',
      chaos: {
        title: 'Automatización del Desorden Previo',
        description: 'Se introducen agentes autónomos sobre flujos caóticos, acelerando la propagación de errores e incoherencias.',
        points: [
          'Prompts improvisados como sustituto de arquitectura.',
          'Destrucción de margen por reprocesos continuos.',
          '74% de proyectos de IA estancados en fase piloto (MIT/BCG).',
        ],
        impact: 'Impacto: 10.2% de drenaje de EBITDA anual por complejidad.',
      },
      margin: {
        title: 'Ciencia de Redes & Simplificación',
        description: 'Se podan enlaces superfluos y se estabilizan los atractores del sistema antes de introducir cualquier componente agéntico.',
        points: [
          'Aislamiento de decisiones estratégicas vs. operativas.',
          'Reducción drástica de fricción relacional entre áreas.',
          'Definición de fronteras claras para la tecnología.',
        ],
        impact: 'Impacto: Base estructural sólida para proteger el margen.',
      },
    },
    {
      id: 'step-3',
      stepNum: 'PASO 03',
      tabLabel: '3. Entrega',
      chaos: {
        title: 'Presentaciones Inertes y Horas Abiertas',
        description: 'Consultoras tradicionales entregan diapositivas estáticas y facturan cientos de horas de ingeniería sin alcance cerrado.',
        points: [
          'Conocimiento tácito que se pierde cuando el consultor se va.',
          'Cero transferencia real a la memoria corporativa.',
          'Incertidumbre contractual y presupuestos desbordados.',
        ],
        impact: 'Impacto: Dependencia perpetua de proveedores externos.',
      },
      margin: {
        title: 'Artefactos de Conocimiento ISO 30401',
        description: 'Entregables delimitados bajo el estándar Action PaperMind (Action Steps ejecutables + Referencias formales + Backburners).',
        points: [
          'Paquetes comerciales cerrados con valor de inversión explícito.',
          'Auditoría y transferencia de conocimiento estandarizada.',
          'Playbook de simplificación accionable desde el día 1.',
        ],
        impact: 'Impacto: Activos organizacionales permanentes y trazables.',
      },
    },
    {
      id: 'step-4',
      stepNum: 'PASO 04',
      tabLabel: '4. Gobernanza',
      chaos: {
        title: 'Pérdida de Control y Fricción C-Suite',
        description: 'Comités de dirección desbordados por métricas vanidosas sin vínculo real con el margen operativo ni el EBITDA.',
        points: [
          'Desconexión entre la tecnología y los objetivos de negocio.',
          'Conflictos de gobernanza entre TI, Operaciones y Finanzas.',
          'Incapacidad para defender la rentabilidad ante la junta.',
        ],
        impact: 'Impacto: Fracaso del 80% de transformaciones digitales.',
      },
      margin: {
        title: 'Gobernanza C-Suite & Margen Protegido',
        description: 'La dirección cuenta con un modelo navegable de su organización que permite tomar decisiones estratégicas de alta certeza.',
        points: [
          'Métricas vinculadas directamente al P&L y al margen.',
          'Liderazgo doctoral respaldado por el Dr. Andrés López Astudillo.',
          'Escalamiento controlado bajo el modelo Land & Expand.',
        ],
        impact: 'Impacto: Máxima certidumbre ejecutiva y retorno comprobable.',
      },
    },
  ] : [
    {
      id: 'step-1',
      stepNum: 'STEP 01',
      tabLabel: '1. Diagnostic',
      chaos: {
        title: 'AI Tool Accumulation in Silos',
        description: 'The organization acquires copilots and integrations without mapping real systemic bottlenecks first.',
        points: [
          'Fragmented departmental adoption without unified criteria.',
          'Invisible interdependencies slowing delivery.',
          'Critical decisions concentrated in unmapped silos.',
        ],
        impact: 'Impact: +35% hidden overhead and adoption fatigue.',
      },
      margin: {
        title: 'Complexity Radiography (~14 Days)',
        description: 'Initial systemic diagnostic to map the real decision network before writing code or deploying AI.',
        points: [
          'Exhaustive relational node mapping (CEMSTWO).',
          'Identification of bottlenecks and single points of failure.',
          'Parametric EBITDA drainage estimate based on Warwick/GSI.',
        ],
        impact: 'Impact: Total organizational clarity in 2 weeks.',
      },
    },
    {
      id: 'step-2',
      stepNum: 'STEP 02',
      tabLabel: '2. Architecture',
      chaos: {
        title: 'Automating Prior Disorder',
        description: 'Autonomous agents introduced over chaotic workflows, speeding up error propagation.',
        points: [
          'Improvised prompts replacing sound architecture.',
          'Margin destruction through constant rework.',
          '74% of enterprise AI projects stalled in pilot (MIT/BCG).',
        ],
        impact: 'Impact: 10.2% annual EBITDA drain due to complexity.',
      },
      margin: {
        title: 'Network Science & Simplification',
        description: 'Superfluous connections pruned and systemic attractors stabilized before introducing agents.',
        points: [
          'Isolation of strategic vs. operational decisions.',
          'Drastic reduction of cross-functional friction.',
          'Clear boundaries defined for technology execution.',
        ],
        impact: 'Impact: Solid structural foundation to protect margin.',
      },
    },
    {
      id: 'step-3',
      stepNum: 'STEP 03',
      tabLabel: '3. Deliverables',
      chaos: {
        title: 'Static Decks & Open-Ended Billing',
        description: 'Traditional consulting houses deliver static slide decks and bill hundreds of uncontained engineering hours.',
        points: [
          'Tacit knowledge lost as soon as consultants leave.',
          'Zero genuine retention in institutional memory.',
          'Contractual uncertainty and runaway budgets.',
        ],
        impact: 'Impact: Perpetual vendor dependency.',
      },
      margin: {
        title: 'ISO 30401 Knowledge Artifacts',
        description: 'Deliverables bounded under the Action PaperMind framework (Action Steps + References + Backburners).',
        points: [
          'Fixed-scope commercial packages with transparent pricing.',
          'Standardized knowledge audit and transfer.',
          'Actionable Simplification Playbook from Day 1.',
        ],
        impact: 'Impact: Permanent, traceable organizational assets.',
      },
    },
    {
      id: 'step-4',
      stepNum: 'STEP 04',
      tabLabel: '4. Governance',
      chaos: {
        title: 'Loss of Control & C-Suite Friction',
        description: 'Boards and executive committees inundated with vanity metrics disconnected from operating margin and EBITDA.',
        points: [
          'Disconnection between technology and core business goals.',
          'Governance disputes across IT, Operations, and Finance.',
          'Inability to defend ROI before the Board.',
        ],
        impact: 'Impact: 80% digital transformation failure rate.',
      },
      margin: {
        title: 'C-Suite Governance & Protected Margin',
        description: 'Leadership gains a navigable model of their enterprise for high-certainty strategic decision-making.',
        points: [
          'Metrics tied directly to P&L and operational margin.',
          'Doctoral leadership backed by Dr. Andrés López Astudillo.',
          'Controlled scaling via Land & Expand methodology.',
        ],
        impact: 'Impact: High executive certainty and demonstrable ROI.',
      },
    },
  ];

  const current = steps[activeStepIdx] || steps[0];

  return (
    <div className="step-comparison" role="region" aria-label="Comparativa Sincrónica Paso a Paso: Caos vs. Margen">
      <div className="step-comparison__tabs" role="tablist" aria-label="Pasos de la comparativa">
        {steps.map((step, idx) => (
          <button
            key={step.id}
            type="button"
            role="tab"
            aria-selected={activeStepIdx === idx}
            className={`step-comparison__tab ${activeStepIdx === idx ? 'step-comparison__tab--active' : ''}`}
            onClick={() => setActiveStepIdx(idx)}
          >
            <span className="step-comparison__step-num">{step.stepNum}</span>
            <span className="step-comparison__step-label">{step.tabLabel}</span>
          </button>
        ))}
      </div>

      <div className="step-comparison__content" role="tabpanel">
        <div className="step-comparison__grid">
          {/* Chaos / Traditional column */}
          <article className="step-comparison__card step-comparison__card--chaos">
            <span className="step-comparison__badge step-comparison__badge--chaos">
              {locale === 'es' ? 'AUTOMATIZAR EL CAOS (ENFOQUE TRADICIONAL)' : 'AUTOMATING CHAOS (TRADITIONAL)'}
            </span>
            <h3 className="step-comparison__card-title">{current.chaos.title}</h3>
            <p className="step-comparison__card-desc">{current.chaos.description}</p>
            <ul className="step-comparison__points">
              {current.chaos.points.map((pt, i) => (
                <li key={i} className="step-comparison__point">
                  <span className="step-comparison__point-bullet" aria-hidden="true">✕</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: '1.25rem', fontSize: '0.82rem', fontWeight: 600, color: '#9a2815' }}>
              {current.chaos.impact}
            </p>
          </article>

          {/* Margin / Thinking as a Service column */}
          <article className="step-comparison__card step-comparison__card--margin">
            <span className="step-comparison__badge step-comparison__badge--margin">
              {locale === 'es' ? 'AUTOMATIZAR EL MARGEN (THINKING AS A SERVICE)' : 'AUTOMATING MARGIN (THINKING AS A SERVICE)'}
            </span>
            <h3 className="step-comparison__card-title">{current.margin.title}</h3>
            <p className="step-comparison__card-desc">{current.margin.description}</p>
            <ul className="step-comparison__points">
              {current.margin.points.map((pt, i) => (
                <li key={i} className="step-comparison__point">
                  <span className="step-comparison__point-bullet" aria-hidden="true">✓</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: '1.25rem', fontSize: '0.82rem', fontWeight: 600, color: '#163c26' }}>
              {current.margin.impact}
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
