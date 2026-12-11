import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { trackSectionView } from '../../lib/analytics';

export function CaseStudiesSection() {
  const { content, locale } = useI18n();
  const { caseStudy, megatrends } = content;
  
  if (typeof window !== 'undefined') {
    trackSectionView('casestudies', Date.now());
  }

  return (
    <section id="casestudies" className="layer layer--casestudies" aria-labelledby="casestudies-title">
      <div className="content-wrapper">
        <Reveal>
          <header className="casestudies-header">
            <span className="eyebrow eyebrow--casestudies">
              {locale === 'es' ? 'Evidencia en campo' : 'Field Evidence'}
            </span>
            <h2 id="casestudies-title" className="casestudies-title">
              {locale === 'es' 
                ? 'Casos reales: complejidad diagnosticada, decisiones ejecutadas' 
                : 'Real cases: complexity diagnosed, decisions executed'}
            </h2>
            <p className="casestudies-lead">
              {locale === 'es'
                ? 'No mostramos logos por confidencialidad. Mostramos topologías reales, decisiones reales y resultados medibles.'
                : 'We don\'t show logos due to confidentiality. We show real topologies, real decisions, and measurable results.'}
            </p>
          </header>

          <div className="casestudies-grid" role="list" aria-label={locale === 'es' ? 'Casos de estudio' : 'Case studies'}>
            <article className="casestudy-card" role="listitem">
              <Reveal>
                <div className="casestudy-card-header">
                  <span className="casestudy-badge">{locale === 'es' ? 'Caso BPO' : 'BPO Case'}</span>
                  <h3>{caseStudy.title}</h3>
                </div>
                <p className="casestudy-desc">{caseStudy.lead}</p>
                <p className="casestudy-desc">{caseStudy.description}</p>
                <div className="casestudy-metrics">
                  <div className="casestudy-metric">
                    <span className="casestudy-metric-value">1,866</span>
                    <span className="casestudy-metric-label">{locale === 'es' ? 'Nodos' : 'Nodes'}</span>
                  </div>
                  <div className="casestudy-metric">
                    <span className="casestudy-metric-value">7</span>
                    <span className="casestudy-metric-label">{locale === 'es' ? 'Dimensiones CEMSTWO' : 'CEMSTWO Dimensions'}</span>
                  </div>
                  <div className="casestudy-metric">
                    <span className="casestudy-metric-value">4</span>
                    <span className="casestudy-metric-label">{locale === 'es' ? 'Arquetipos de liderazgo' : 'Leadership Archetypes'}</span>
                  </div>
                </div>
                <a 
                  href={caseStudy.embedUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="casestudy-link"
                >
                  {locale === 'es' ? 'Explorar mapa interactivo →' : 'Explore interactive map →'}
                </a>
              </Reveal>
            </article>

            <article className="casestudy-card" role="listitem">
              <Reveal delay={0.08}>
                <div className="casestudy-card-header">
                  <span className="casestudy-badge">{locale === 'es' ? 'Megatendencias' : 'Megatrends'}</span>
                  <h3>{megatrends.title}</h3>
                </div>
                <p className="casestudy-desc">{megatrends.lead}</p>
                <a 
                  href={megatrends.embedUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="casestudy-link"
                >
                  {locale === 'es' ? 'Explorar mapa de señales →' : 'Explore signals map →'}
                </a>
              </Reveal>
            </article>
          </div>

          {/* Additional Case Study Placeholders */}
          <Reveal delay={0.16}>
            <div className="casestudies-cta">
              <p>
                {locale === 'es'
                  ? 'Más casos disponibles bajo NDA. ¿Quiere ver cómo se aplicó en su sector?'
                  : 'More cases available under NDA. Want to see how it applied in your sector?'}
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  const intakeBtn = document.querySelector('.btn-hero-intake, .btn-unit-cta, .btn-hero-intake');
                  if (intakeBtn) {
                    (intakeBtn as HTMLElement).click();
                  } else {
                    const proposalEl = document.getElementById('offer');
                    if (proposalEl) proposalEl.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                {locale === 'es' ? 'Solicitar caso de su sector' : 'Request sector case study'}
              </button>
            </div>
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}