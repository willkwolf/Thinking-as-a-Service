import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

interface ComparisonData {
  id: string;
  label: {
    es: string;
    en: string;
  };
  // What they're good for
  goodFor: {
    es: string;
    en: string;
  };
  // Their limitation
  limitation: {
    es: string;
    en: string;
  };
  // Our delta
  ourDelta: {
    es: string;
    en: string;
  };
  icon: string;
}

const COMPARISON_DATA: ComparisonData[] = [
  {
    id: 'ethnography',
    label: { es: 'Etnografía corporativa', en: 'Corporate Ethnography' },
    goodFor: {
      es: 'Diagnóstico cultural profundo, mapeo de rituales y narrativas organizativas, comprensión del "cómo se hacen las cosas" en terreno.',
      en: 'Deep cultural diagnosis, mapping organizational rituals and narratives, understanding "how things get done" on the ground.',
    },
    limitation: {
      es: '6-12 meses, solo diagnóstico. Sin ejecución, sin skin in the game. Entrega informe, no transformación.',
      en: '6-12 months, diagnosis only. No execution, no skin in the game. Delivers report, not transformation.',
    },
    ourDelta: {
      es: 'Radiografía en ~14 días + ejecución piloto en 8 semanas. Validamos antes de automatizar. Artefactos ISO 30401 verificables.',
      en: 'X-Ray in ~14 days + pilot execution in 8 weeks. Validate before automating. ISO 30401 verifiable artifacts.',
    },
    icon: 'calendar',
  },
  {
    id: 'ai-agents',
    label: { es: 'Agentes IA / RPA', en: 'AI Agents / RPA' },
    goodFor: {
      es: 'Automatización de tareas repetitivas bien definidas, extracción de datos estructurados, flujos determinísticos de bajo riesgo.',
      en: 'Automation of well-defined repetitive tasks, structured data extraction, low-risk deterministic workflows.',
    },
    limitation: {
      es: '"Automatiza ya" sin validar. Escala el caos existente. 74% de iniciativas IA no generan EBITDA (MIT/BCG).',
      en: '"Automate now" without validating. Scales existing chaos. 74% of AI initiatives generate no EBITDA (MIT/BCG).',
    },
    ourDelta: {
      es: 'Validamos la red de decisiones ANTES de inyectar IA. Rediseñamos el flujo, luego automatizamos. Piloto humano-IA en 8 semanas.',
      en: 'We validate the decision network BEFORE injecting AI. Redesign the flow, then automate. Human-AI pilot in 8 weeks.',
    },
    icon: 'bot',
  },
  {
    id: 'traditional-consulting',
    label: { es: 'Consultores tradicionales', en: 'Traditional Consultants' },
    goodFor: {
      es: 'Estrategia corporativa de alto nivel, M&A, reestructuración financiera, governance board-level. Expertise sectorial profunda.',
      en: 'High-level corporate strategy, M&A, financial restructuring, board-level governance. Deep sector expertise.',
    },
    limitation: {
      es: 'Horas/hombre, facturación abierta. Incentivo a alargar, no a resolver. Entregables PowerPoint, no código ni artefactos operativos.',
      en: 'Billable hours, open-ended billing. Incentive to extend, not resolve. PowerPoint deliverables, not code or operational artifacts.',
    },
    ourDelta: {
      es: 'Precio fijo, alcance cerrado, artefactos ISO 30401. Solo cobramos si entregamos. Skin in the game real.',
      en: 'Fixed price, closed scope, ISO 30401 artifacts. We only get paid if we deliver. Real skin in the game.',
    },
    icon: 'briefcase',
  },
];

export function DifferentiationSection() {
  const { content, locale } = useI18n();
  const isEs = locale === 'es';

  return (
    <section
      id="differentiation"
      className="layer layer--differentiation narrative-section"
      aria-labelledby="differentiation-title"
    >
      <div className="content-wrapper differentiation-grid">
        <div className="differentiation-copy">
          <Reveal>
            <p className="eyebrow">{isEs ? 'COMPARATIVA CONSTRUCTIVA' : 'CONSTRUCTIVE COMPARISON'}</p>
            <h2 id="differentiation-title">{content.farming.differentiationTitle}</h2>
            <p className="differentiation-lead">
              {isEs
                ? 'Cada enfoque tiene su lugar. Aquí explicamos para qué SÍ sirven, dónde se quedan cortos y qué hacemos distinto nosotros.'
                : 'Every approach has its place. Here we explain what each is GOOD FOR, where it FALLS SHORT, and what WE DO DIFFERENTLY.'}
            </p>
          </Reveal>
        </div>

        <div className="differentiation-comparison">
          {COMPARISON_DATA.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <article className="diff-comparison-card">
                <header className="diff-comp__header">
                  <span className="diff-comp__index">{String(index + 1).padStart(2, '0')}</span>
                  <div className="diff-comp__icon" aria-hidden="true">
                    {renderIcon(item.icon)}
                  </div>
                  <h3 className="diff-comp__label">{isEs ? item.label.es : item.label.en}</h3>
                </header>

                <div className="diff-comp__body">
                  <div className="diff-comp__column diff-comp__column--good">
                    <span className="diff-comp__column-label">
                      {isEs ? '✓ PARA QUÉ SIRVE' : '✓ GOOD FOR'}
                    </span>
                    <p>{isEs ? item.goodFor.es : item.goodFor.en}</p>
                  </div>

                  <div className="diff-comp__column diff-comp__column--limit">
                    <span className="diff-comp__column-label">
                      {isEs ? '✗ LÍMITE' : '✗ LIMITATION'}
                    </span>
                    <p>{isEs ? item.limitation.es : item.limitation.en}</p>
                  </div>

                  <div className="diff-comp__column diff-comp__column--delta">
                    <span className="diff-comp__column-label">
                      {isEs ? '▲ NUESTRO DELTA' : '▲ OUR DELTA'}
                    </span>
                    <p>{isEs ? item.ourDelta.es : item.ourDelta.en}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function renderIcon(iconName: string) {
  const icons: Record<string, React.ReactElement> = {
    calendar: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    bot: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <path d="M12 11V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5" />
        <line x1="8" y1="15" x2="8" y2="19" />
        <line x1="16" y1="15" x2="16" y2="19" />
        <circle cx="9" cy="13" r="1" />
        <circle cx="15" cy="13" r="1" />
      </svg>
    ),
    briefcase: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  };
  return icons[iconName] || icons.calendar;
}
