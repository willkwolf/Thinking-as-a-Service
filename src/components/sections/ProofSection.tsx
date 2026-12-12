import { useState, useEffect } from 'react';
import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { KumuEmbed } from '../ui/KumuEmbed';

export function ProofSection() {
  const { content, locale } = useI18n();
  const { caseStudy, megatrends } = content;
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const handleChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const renderKumuEmbedOrFallback = (embed: { id: string; title: string; embedUrl: string; embedTitle: string }, index: number) => {
    if (isMobile) {
      return (
        <div key={embed.id} className="kumu-fallback-card panel">
          <div className="kumu-fallback-header">
            <span className="kumu-fallback-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="6" cy="6" r="2" />
                <circle cx="18" cy="6" r="2" />
                <circle cx="6" cy="18" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
            </span>
            <span className="kumu-fallback-title">{embed.embedTitle}</span>
          </div>
          <p className="kumu-fallback-desc">
            {locale === 'es'
              ? 'El mapa organizacional interactivo se muestra incrustado en vista de escritorio para cuidar la memoria del dispositivo. Puede abrir la versión completa en una pestaña nueva.'
              : 'The interactive organizational map is embedded on desktop to protect device memory. You can open the full version in a new tab.'}
          </p>
          <a
            className="kumu-fallback-link"
            href={embed.embedUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {locale === 'es' ? 'Abrir mapa completo ↗' : 'Open full map ↗'}
          </a>
        </div>
      );
    }
    return (
      <article key={embed.id} className="proof-card proof-card--kumu">
        <Reveal delay={index * 0.04}>
          <KumuEmbed title={embed.embedTitle} src={embed.embedUrl} />
        </Reveal>
      </article>
    );
  };

  return (
    <section
      id="proof"
      className="layer layer--proof narrative-section full-bleed"
      aria-labelledby="proof-title"
    >
      <div className="content-wrapper proof-grid">
        <div className="proof-copy">
          <Reveal>
            <p className="eyebrow">{locale === 'es' ? 'EVIDENCIA EN CAMPO' : 'FIELD EVIDENCE'}</p>
            <h2 id="proof-title">
              {locale === 'es' ? 'Casos reales: complejidad diagnosticada, decisiones ejecutadas' : 'Real cases: complexity diagnosed, decisions executed'}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="proof-lead">
              {locale === 'es'
                ? 'No mostramos logos por confidencialidad. Mostramos topologías reales, decisiones reales y resultados medibles.'
                : 'We don\'t show logos due to confidentiality. We show real topologies, real decisions, and measurable results.'}
            </div>
          </Reveal>
        </div>

        <div className="proof-cards">
          <article className="proof-card proof-card--case">
            <Reveal delay={0.12}>
              <div className="proof-card__header">
                <span className="proof-badge">{locale === 'es' ? 'Caso BPO' : 'BPO Case'}</span>
                <h3>{caseStudy.title}</h3>
              </div>
              <p className="proof-card__desc">{caseStudy.lead}</p>
              <p className="proof-card__desc">{caseStudy.description}</p>
              <div className="proof-card__metrics">
                <div className="proof-metric">
                  <span className="proof-metric__value">1,866</span>
                  <span className="proof-metric__label">{locale === 'es' ? 'Nodos' : 'Nodes'}</span>
                </div>
                <div className="proof-metric">
                  <span className="proof-metric__value">7</span>
                  <span className="proof-metric__label">{locale === 'es' ? 'Dimensiones CEMSTWO' : 'CEMSTWO Dimensions'}</span>
                </div>
                <div className="proof-metric">
                  <span className="proof-metric__value">4</span>
                  <span className="proof-metric__label">{locale === 'es' ? 'Arquetipos' : 'Archetypes'}</span>
                </div>
              </div>
              {isMobile ? (
                <div className="kumu-fallback-card panel">
                  <div className="kumu-fallback-header">
                    <span className="kumu-fallback-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="12" cy="12" r="10" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="6" cy="6" r="2" />
                        <circle cx="18" cy="6" r="2" />
                        <circle cx="6" cy="18" r="2" />
                        <circle cx="18" cy="18" r="2" />
                      </svg>
                    </span>
                    <span className="kumu-fallback-title">{caseStudy.embedTitle}</span>
                  </div>
                  <p className="kumu-fallback-desc">
                    {locale === 'es'
                      ? 'El mapa organizacional interactivo se muestra incrustado en vista de escritorio para cuidar la memoria del dispositivo. Puede abrir la versión completa en una pestaña nueva.'
                      : 'The interactive organizational map is embedded on desktop to protect device memory. You can open the full version in a new tab.'}
                  </p>
                  <a
                    className="kumu-fallback-link"
                    href={caseStudy.embedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {locale === 'es' ? 'Abrir mapa completo ↗' : 'Open full map ↗'}
                  </a>
                </div>
              ) : (
                <KumuEmbed title={caseStudy.embedTitle} src={caseStudy.embedUrl} />
              )}
            </Reveal>
          </article>

          {renderKumuEmbedOrFallback(
            { id: 'case-megatrends', ...megatrends } as { id: string; title: string; embedUrl: string; embedTitle: string },
            1,
          )}
        </div>
      </div>
    </section>
  );
}
