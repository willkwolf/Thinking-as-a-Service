import { useI18n } from '../../hooks/useI18n';
import { Reveal } from './Reveal';
import './FactBasedInsights.css';

interface InsightItem {
  id: string;
  num: string;
  title: string;
  description: string;
  metric: string;
}

export function FactBasedInsights() {
  const { locale } = useI18n();

  const insights: InsightItem[] = locale === 'es' ? [
    {
      id: 'insight-1',
      num: 'INSIGHT 01',
      title: 'La Ilusión de la Automatización Acelerada',
      description: 'El 74% de las iniciativas corporativas de IA se estancan en pilotos porque automatizan el desorden humano preexistente sin sanear las interfaces de decisión.',
      metric: 'MIT / BCG 2024 · 74% Tasa de Estancamiento',
    },
    {
      id: 'insight-2',
      num: 'INSIGHT 02',
      title: 'El Drenaje Invisible de EBITDA',
      description: 'La complejidad relacional no cartografiada destruye un promedio de 10.2% del EBITDA anual a través de reprocesos, fricción departamental y latencia decisional.',
      metric: 'Warwick / GSI Benchmark · 10.2% EBITDA en Riesgo',
    },
    {
      id: 'insight-3',
      num: 'INSIGHT 03',
      title: 'La Trampa de los Organigramas en PDF',
      description: 'Los organigramas formales ocultan la red real del día a día. Las decisiones críticas dependen de 4 a 6 cuellos de botella no documentados que colapsan ante el crecimiento.',
      metric: 'Ciencia de Redes CEMSTWO · Análisis Topológico',
    },
    {
      id: 'insight-4',
      num: 'INSIGHT 04',
      title: 'Gobernanza de Conocimiento ISO 30401',
      description: 'La memoria operativa no puede residir en chats efímeros o la cabeza de consultores que se marchan. Debe transferirse a artefactos estructurados y delimitados.',
      metric: 'Estándar ISO 30401 · Conocimiento Explícito Bounded',
    },
  ] : [
    {
      id: 'insight-1',
      num: 'INSIGHT 01',
      title: 'The AI Acceleration Illusion',
      description: '74% of enterprise AI initiatives stall in pilot purgatory because they automate pre-existing human friction without first auditing decision interfaces.',
      metric: 'MIT / BCG 2024 · 74% Pilot Stall Rate',
    },
    {
      id: 'insight-2',
      num: 'INSIGHT 02',
      title: 'The Invisible EBITDA Drain',
      description: 'Unmapped relational complexity silently drains 10.2% of annual EBITDA through cross-functional rework and executive escalation latency.',
      metric: 'Warwick / GSI Benchmark · 10.2% EBITDA Drain',
    },
    {
      id: 'insight-3',
      num: 'INSIGHT 03',
      title: 'The PDF Org-Chart Fallacy',
      description: 'Formal hierarchy hides informal reality. Mission-critical choices cluster around 4 to 6 undocumented single points of failure that choke under scale.',
      metric: 'CEMSTWO Network Science · Topological Mapping',
    },
    {
      id: 'insight-4',
      num: 'INSIGHT 04',
      title: 'ISO 30401 Knowledge Governance',
      description: 'Institutional wisdom cannot evaporate when contractors depart. It must be codified into bounded, traceable knowledge artifacts.',
      metric: 'ISO 30401 Standard · Bounded Explicit Knowledge',
    },
  ];

  return (
    <section className="insights-section" aria-labelledby="insights-title">
      <div className="insights-header">
        <Reveal>
          <span className="insights-header__eyebrow">
            {locale === 'es' ? 'EVIDENCIA EMPÍRICA C-SUITE' : 'EMPIRICAL C-SUITE EVIDENCE'}
          </span>
          <h2 id="insights-title" className="insights-header__title">
            {locale === 'es'
              ? 'Datos Verificables para Transformar el Margen'
              : 'Fact-Based Insights to Protect Operating Margin'}
          </h2>
        </Reveal>
      </div>

      <div className="insights-grid">
        {insights.map((item, idx) => (
          <Reveal key={item.id} delay={0.08 * (idx + 1)}>
            <article className="insight-card">
              <div>
                <span className="insight-card__num">{item.num}</span>
                <h3 className="insight-card__title">{item.title}</h3>
                <p className="insight-card__desc">{item.description}</p>
              </div>
              <span className="insight-card__metric-badge">{item.metric}</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
