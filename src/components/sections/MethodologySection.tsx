import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { trackSectionView } from '../../lib/analytics';

export function MethodologySection() {
  const { locale } = useI18n();
  
  if (typeof window !== 'undefined') {
    trackSectionView('methodology', Date.now());
  }

  return (
    <section id="methodology" className="layer layer--methodology" aria-labelledby="methodology-title">
      <div className="content-wrapper">
        <Reveal>
          <header className="methodology-header">
            <span className="eyebrow eyebrow--methodology">
              {locale === 'es' ? 'Metodología' : 'Methodology'}
            </span>
            <h2 id="methodology-title" className="methodology-title">
              {locale === 'es' 
                ? 'Ciencia de redes aplicada a la decisión ejecutiva' 
                : 'Network science applied to executive decision-making'}
            </h2>
            <p className="methodology-lead">
              {locale === 'es'
                ? 'No aplicamos frameworks genéricos. Combinamos ciencia de redes (CEMSTWO), trabajo de campo etnográfico rápido y triangulación de evidencia para diagnosticar la arquitectura real de su organización antes de cualquier inversión tecnológica.'
                : 'We don\'t apply generic frameworks. We combine network science (CEMSTWO), rapid ethnographic fieldwork, and evidence triangulation to diagnose your organization\'s real architecture before any technology investment.'}
            </p>
          </header>

          <div className="methodology-grid" role="list" aria-label={locale === 'es' ? 'Componentes metodológicos' : 'Methodological components'}>
            {[
              {
                id: 'cemstwo',
                icon: 'network',
                title: locale === 'es' ? 'CEMSTWO: 7 dimensiones sistémicas' : 'CEMSTWO: 7 systemic dimensions',
                desc: locale === 'es' 
                  ? 'Composición, Entorno, Mecanismo, Estructura, Transformación, Weltanschauung, Ownership. Mapea la topología real de poder, decisiones y dependencias.'
                  : 'Composition, Environment, Mechanism, Structure, Transformation, Weltanschauung, Ownership. Maps the real topology of power, decisions, and dependencies.',
              },
              {
                id: 'fieldwork',
                icon: 'gauge',
                title: locale === 'es' ? 'Trabajo de campo rápido' : 'Rapid fieldwork',
                desc: locale === 'es'
                  ? 'Entrevistas semi-estructuradas, observación contextual, trazabilidad de artefactos y reconstrucción de redes declaradas vs observadas en ~14 días.'
                  : 'Semi-structured interviews, contextual observation, artifact tracing, and reconstruction of declared vs observed networks in ~14 days.',
              },
              {
                id: 'evidence',
                icon: 'video',
                title: locale === 'es' ? 'Triangulación de evidencia' : 'Evidence triangulation',
                desc: locale === 'es'
                  ? 'Documentos, datos digitales, muestras de trabajo e entrevistas. Niveles de confianza: Alto, Medio, Bajo, ND (No Diagnosticado). Contradicciones explicitadas.'
                  : 'Documents, digital data, work samples, and interviews. Confidence levels: High, Medium, Low, ND (Not Diagnosed). Contradictions made explicit.',
              },
              {
                id: 'decision',
                icon: 'matrix',
                title: locale === 'es' ? 'Matriz de decisión pre-IA' : 'Pre-AI decision matrix',
                desc: locale === 'es'
                  ? 'Clasifica cada hallazgo en: Detener, Preservar, Simplificar, Rediseñar, Aumentar, Automatizar, Investigar. Cada acción con dueño, dependencia y resultado esperado.'
                  : 'Classifies each finding into: Stop, Preserve, Simplify, Redesign, Augment, Automate, Investigate. Each action with owner, dependency, and expected outcome.',
              },
            ].map((item, index) => (
              <article key={item.id} className="methodology-card" role="listitem">
                <Reveal delay={index * 0.08}>
                  <div className="methodology-card-icon" aria-hidden="true">
                    {renderMethodIcon(item.icon)}
                  </div>
                  <h3 className="methodology-card-title">{item.title}</h3>
                  <p className="methodology-card-desc">{item.desc}</p>
                </Reveal>
              </article>
            ))}
          </div>

          {/* CEMSTWO Visual Reference */}
          <Reveal delay={0.3}>
            <div className="methodology-cemstwo-ref">
              <h3>{locale === 'es' ? 'El marco CEMSTWO' : 'The CEMSTWO Framework'}</h3>
              <div className="cemstwo-dimensions">
                {[
                  { id: 'C', label: locale === 'es' ? 'Composición' : 'Composition', short: locale === 'es' ? 'Partes' : 'Parts' },
                  { id: 'E', label: locale === 'es' ? 'Entorno' : 'Environment', short: locale === 'es' ? 'Mercado' : 'Market' },
                  { id: 'M', label: locale === 'es' ? 'Mecanismo' : 'Mechanism', short: locale === 'es' ? 'Flujo' : 'Flow' },
                  { id: 'S', label: locale === 'es' ? 'Estructura' : 'Structure', short: locale === 'es' ? 'Silos' : 'Silos' },
                  { id: 'T', label: locale === 'es' ? 'Transformación' : 'Transformation', short: locale === 'es' ? 'Retorno' : 'Value' },
                  { id: 'W', label: locale === 'es' ? 'Weltanschauung' : 'Weltanschauung', short: locale === 'es' ? 'Supuestos' : 'Beliefs' },
                  { id: 'O', label: locale === 'es' ? 'Ownership' : 'Ownership', short: locale === 'es' ? 'Poder' : 'Power' },
                ].map((dim) => (
                  <div key={dim.id} className="cemstwo-dim">
                    <span className="cemstwo-dim-id">{dim.id}</span>
                    <span className="cemstwo-dim-label">{dim.label}</span>
                    <span className="cemstwo-dim-short">{dim.short}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}

function renderMethodIcon(iconName: string) {
  const icons: Record<string, React.ReactElement> = {
    network: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    ),
    gauge: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12" />
        <path d="M12 12l2 2 4-4" />
      </svg>
    ),
    video: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    ),
    matrix: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  };
  return icons[iconName] || icons.network;
}