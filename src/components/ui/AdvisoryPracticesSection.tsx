import { useI18n } from '../../hooks/useI18n';
import { Reveal } from './Reveal';
import './AdvisoryPracticesSection.css';

interface PracticeItem {
  id: string;
  index: string;
  title: string;
  investment: string;
  approach: string;
  outcome: string;
  deliverables: string[];
}

export function AdvisoryPracticesSection() {
  const { locale } = useI18n();

  const practices: PracticeItem[] = locale === 'es' ? [
    {
      id: 'practice-1',
      index: '01 / SPRINT DE ENTRADA',
      title: 'Radiografía de Complejidad Organizacional',
      investment: 'Inversión: $28,500 – $37,000 USD (Alcance Cerrado ~14 Días)',
      approach: 'Ejecutamos un sprint de ~14 días sin requerir accesos intrusivos a la infraestructura de TI. Realizamos entrevistas de red basadas en el marco CEMSTWO para modelar la topología real de decisiones, cuellos de botella y dependencias invisibles.',
      outcome: 'Un Grafo Interactivo Privado (Kumu) y el Playbook de Poda Operativa con recomendaciones matemáticas concretas de interfaces a disolver y single points of failure a desacoplar antes de automatizar con IA.',
      deliverables: [
        'Grafo Snapshot Topológico de Decisiones',
        'Playbook de Poda e Interfaces Redundantes',
        'Matriz de Exposición a la Complejidad (ISO 30401)',
      ],
    },
    {
      id: 'practice-2',
      index: '02 / RETAINER INGENIERÍA DESPLEGADA',
      title: 'Forward Deployed Simplification & Live Ontology',
      investment: 'Inversión: $68,000 USD (Retainer Bimestral FDE ~310 hrs)',
      approach: 'Asignamos Forward Deployed Engineers (FDE) que operan directamente sobre los nodos críticos identificados en la Radiografía. Mantenemos el grafo vivo, auditamos adquisiciones de software y podamos interfaces operacionales semana a semana.',
      outcome: 'Eliminación sistemática de silos operacionales, contención del drenaje de EBITDA y gobernanza técnica continua que asegura que ninguna herramienta de IA sea contratada sin un flujo ontológico modelado.',
      deliverables: [
        'Ingeniero FDE Desplegado en Nodos Críticos',
        'Ontología Viva y Mantenimiento del Grafo',
        'Auditoría Pre-Adquisición de Copilotos y Agentes',
      ],
    },
    {
      id: 'practice-3',
      index: '03 / BLINDAJE ENTERPRISE',
      title: 'Gobernanza C-Suite & Transferencia ISO 30401',
      investment: 'Inversión: $98,000 USD (Retainer Trimestral Enterprise ~470 hrs)',
      approach: 'Acompañamiento directivo a nivel de Comité Ejecutivo y Junta Directiva. Institucionalizamos el estándar ISO 30401 para codificar la memoria corporativa y transferir plena autonomía de gobernanza sistémica al equipo interno.',
      outcome: 'Blindaje permanente del margen operativo frente a la reacumulación de complejidad, comités de decisión de alta velocidad y alineación total entre tecnología, capital humano y EBITDA.',
      deliverables: [
        'Comité Quincenal de Inteligencia Decisional con Junta',
        'Certificación de Activos de Conocimiento ISO 30401',
        'Transferencia Integral de Autonomía de Redes',
      ],
    },
  ] : [
    {
      id: 'practice-1',
      index: '01 / SPRINT ONBOARDING',
      title: 'Organizational Complexity Radiography',
      investment: 'Investment: $28,500 – $37,000 USD (Fixed-Scope ~14 Days)',
      approach: 'We execute an intensive ~14-day sprint requiring zero intrusive IT access. Through CEMSTWO relational interviews, we model your true decision topology, undocumented bottlenecks, and cross-functional friction.',
      outcome: 'A Private Interactive Systems Map (Kumu) and an Operational Pruning Playbook delivering mathematical guidance on which interfaces to eliminate before signing AI software contracts.',
      deliverables: [
        'Private Topological Decision Snapshot Map',
        'Operational Pruning Playbook & Silo Audit',
        'ISO 30401 Complexity Exposure Matrix',
      ],
    },
    {
      id: 'practice-2',
      index: '02 / DEPLOYED ENGINEERING RETAINER',
      title: 'Forward Deployed Simplification & Live Ontology',
      investment: 'Investment: $68,000 USD (Bi-Monthly FDE Retainer ~310 hrs)',
      approach: 'We embed Forward Deployed Engineers (FDE) targeting the exact critical nodes uncovered during the Radiography. We maintain a live ontology, vet software acquisitions, and prune organizational friction weekly.',
      outcome: 'Systemic elimination of organizational silos, verified containment of annual EBITDA bleed, and continuous technical governance guaranteeing technology runs on clean architecture.',
      deliverables: [
        'Dedicated FDE Engineer Embedded in Critical Nodes',
        'Live Ontology Maintenance & Decision Graph',
        'Pre-Acquisition Vetting of Copilots and Agents',
      ],
    },
    {
      id: 'practice-3',
      index: '03 / ENTERPRISE GOVERNANCE',
      title: 'C-Suite Governance & ISO 30401 Institutionalization',
      investment: 'Investment: $98,000 USD (Quarterly Enterprise Retainer ~470 hrs)',
      approach: 'Executive advisory at the Board and C-Suite committee level. We implement the ISO 30401 Knowledge Management standard to codify institutional memory and transition governance autonomy to leadership.',
      outcome: 'Permanent operational margin shield against complexity re-accumulation, high-velocity decision-making, and total synchronization between capital, human agency, and protected EBITDA.',
      deliverables: [
        'Bi-Weekly Boardroom Decisional Intelligence Sessions',
        'ISO 30401 Bounded Knowledge Artifact Transfer',
        'Complete Autonomous Network Governance Handoff',
      ],
    },
  ];

  return (
    <div className="advisory-section" aria-labelledby="advisory-heading">
      <div className="advisory-header">
        <Reveal>
          <span className="eyebrow" style={{ color: 'var(--blueprint-text, #705315)' }}>
            {locale === 'es' ? 'ARQUITECTURA DE PRÁCTICAS' : 'PRACTICE ARCHITECTURE'}
          </span>
          <h2 id="advisory-heading" className="advisory-header__title-large">
            {locale === 'es' ? 'Advisory' : 'Advisory'}
          </h2>
          <p className="advisory-header__lead">
            {locale === 'es'
              ? 'Asesoría estratégica de alto impacto organizada bajo un modelo de alcance cerrado (Land & Expand) para proteger el margen antes de inyectar tecnología.'
              : 'High-impact strategic advisory structured under a closed-scope Land & Expand model to protect operating margin before deploying technology.'}
          </p>
        </Reveal>
      </div>

      <div className="advisory-practices-list">
        {practices.map((practice, idx) => (
          <Reveal key={practice.id} delay={0.1 * (idx + 1)}>
            <article className="practice-card">
              <div className="practice-card__meta">
                <span className="practice-card__index">{practice.index}</span>
                <h3 className="practice-card__title">{practice.title}</h3>
                <span className="practice-card__price-tag">{practice.investment}</span>
              </div>

              <div className="practice-card__col">
                <h4 className="practice-card__col-title">
                  {locale === 'es' ? 'Nuestro Enfoque (Our Approach)' : 'Our Approach'}
                </h4>
                <p className="practice-card__col-text">{practice.approach}</p>
              </div>

              <div className="practice-card__col">
                <h4 className="practice-card__col-title">
                  {locale === 'es' ? 'El Resultado (The Outcome)' : 'The Outcome'}
                </h4>
                <p className="practice-card__col-text">{practice.outcome}</p>
                <ul className="practice-card__bullets">
                  {practice.deliverables.map((item, dIdx) => (
                    <li key={dIdx} className="practice-card__bullet">
                      <span className="practice-card__bullet-dot" aria-hidden="true">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
