import { useState, useCallback } from 'react';
import { useI18n } from '../../hooks/useI18n';
import './PlaybookCards.css';

const PAPERMIND_DATA_ES = [
  {
    action: 'Auditar licencias y silos antes de autorizar nuevo gasto en copilotos de IA.',
    ref: 'MIT/BCG 2024 (74% estancamiento) · Warwick/GSI (10.2% drenaje de EBITDA).',
    backburner: 'Suspender despliegue de agentes autónomos hasta tener mapa de decisiones.',
  },
  {
    action: 'Cartografiar la red real de decisiones y dependencias invisibles en Kumu.',
    ref: 'Topología CEMSTWO (7 dimensiones) · Ciencia de redes complejas.',
    backburner: 'Diferir reestructuraciones de organigramas tradicionales de RRHH.',
  },
  {
    action: 'Podar interfaces operacionales redundantes y cancelar iniciativas zombis.',
    ref: 'Hackman 2002 · Bain Decision Latency Benchmark · Poda matemática.',
    backburner: 'Bloquear comités consultivos de más de 5 personas para acelerar ejecución.',
  },
  {
    action: 'Desplegar sprint de ~14 días y transferir activos ontológicos según ISO 30401.',
    ref: 'Estándar ISO 30401 Knowledge Management · Retainer Forward Deployed Engineer.',
    backburner: 'Evitar contratos abiertos de horas de consultoría sin entregables cerrados.',
  },
];

const PAPERMIND_DATA_EN = [
  {
    action: 'Audit licenses and silos before committing capital to enterprise copilots.',
    ref: 'MIT/BCG 2024 (74% stall rate) · Warwick/GSI (10.2% annual EBITDA drain).',
    backburner: 'Suspend autonomous agent rollouts until decision topology is stabilized.',
  },
  {
    action: 'Map the real informal decision network and hidden interdependencies in Kumu.',
    ref: 'CEMSTWO 7-D Topology · Complex adaptive network science.',
    backburner: 'Defer HR departmental org-chart reshuffling exercises.',
  },
  {
    action: 'Prune redundant operational interfaces and terminate zombie initiatives.',
    ref: 'Hackman 2002 · Bain Decision Latency Benchmark · Mathematical pruning.',
    backburner: 'Reject advisory committees exceeding 5 members to preserve velocity.',
  },
  {
    action: 'Execute ~14-day sprint and institutionalize ISO 30401 knowledge assets.',
    ref: 'ISO 30401 Knowledge Management Standard · Forward Deployed Engineer Retainer.',
    backburner: 'Reject open-ended time-and-materials consulting agreements without artifacts.',
  },
];

export function PlaybookCards() {
  const { content, locale } = useI18n();
  const { playbook } = content;
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'step' | 'grid'>('step');
  const total = playbook.items.length;

  const papermindData = locale === 'es' ? PAPERMIND_DATA_ES : PAPERMIND_DATA_EN;

  const nextStep = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevStep = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextStep();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevStep();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(total - 1);
    }
  };

  const renderPapermindBox = (idx: number) => {
    const item = papermindData[idx] || papermindData[0];
    return (
      <div className="playbook-papermind" role="group" aria-label="Artefacto Action PaperMind (ISO 30401)">
        <div className="papermind-col">
          <span className="papermind-col__badge papermind-col__badge--action">
            {locale === 'es' ? '⚡ PASO DE ACCIÓN' : '⚡ ACTION STEP'}
          </span>
          <strong className="papermind-col__title">{locale === 'es' ? 'Verbo Rector' : 'Active Verb'}</strong>
          <p className="papermind-col__desc">{item.action}</p>
        </div>
        <div className="papermind-col">
          <span className="papermind-col__badge papermind-col__badge--ref">
            {locale === 'es' ? '📖 REFERENCIA' : '📖 REFERENCE'}
          </span>
          <strong className="papermind-col__title">{locale === 'es' ? 'Respaldo Normativo' : 'Normative Citation'}</strong>
          <p className="papermind-col__desc">{item.ref}</p>
        </div>
        <div className="papermind-col">
          <span className="papermind-col__badge papermind-col__badge--backburner">
            {locale === 'es' ? '⏳ EN RESERVA' : '⏳ BACKBURNER'}
          </span>
          <strong className="papermind-col__title">{locale === 'es' ? 'Freno de Alcance' : 'Scope Guard'}</strong>
          <p className="papermind-col__desc">{item.backburner}</p>
        </div>
      </div>
    );
  };

  const ctaHref = `${playbook.whatsappBase}?text=${encodeURIComponent(playbook.ctaMessage)}`;

  return (
    <div className="playbook-container" onKeyDown={handleKeyDown}>
      {/* Top Controller: Step Rail & Mode Switcher */}
      <div className="playbook-toolbar">
        <div className="playbook-stepper" role="tablist" aria-label="Pasos del Playbook">
          {playbook.items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-controls={`playbook-panel-${idx}`}
              id={`playbook-tab-${idx}`}
              className={`playbook-step-btn ${activeIndex === idx ? 'playbook-step-btn--active' : ''}`}
              onClick={() => {
                setActiveIndex(idx);
                setViewMode('step');
              }}
            >
              <span className="playbook-step-btn__num">0{idx + 1}</span>
              <span className="playbook-step-btn__label">
                {idx === 0 && (locale === 'es' ? 'Filtro' : 'Filter')}
                {idx === 1 && (locale === 'es' ? 'Estructura' : 'Structure')}
                {idx === 2 && (locale === 'es' ? 'Playbook' : 'Playbook')}
                {idx === 3 && (locale === 'es' ? 'Fases' : 'Phases')}
              </span>
            </button>
          ))}
        </div>

        <div className="playbook-view-toggle">
          <button
            type="button"
            className={`view-mode-btn ${viewMode === 'step' ? 'view-mode-btn--active' : ''}`}
            onClick={() => setViewMode('step')}
            aria-label="Ver paso a paso"
          >
            {locale === 'es' ? 'Secuencia' : 'Sequence'}
          </button>
          <button
            type="button"
            className={`view-mode-btn ${viewMode === 'grid' ? 'view-mode-btn--active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-label="Ver todos los pasos"
          >
            {locale === 'es' ? 'Ver todos' : 'View all'}
          </button>
        </div>
      </div>

      {/* Step View (Carousel Mode) */}
      {viewMode === 'step' ? (
        <div
          className="playbook-carousel"
          role="region"
          aria-roledescription="carrusel"
          aria-label="Playbook de Simplificación Operativa"
        >
          <div
            id={`playbook-panel-${activeIndex}`}
            role="tabpanel"
            aria-labelledby={`playbook-tab-${activeIndex}`}
            className="playbook-slide"
          >
            <article className="playbook-card playbook-card--carousel">
              <div className="playbook-card__header">
                <span className="playbook-card__index">0{activeIndex + 1}</span>
                <div className="playbook-card__title-group">
                  <span className="playbook-card__badge">
                    {locale === 'es' ? `Paso 0${activeIndex + 1} de 0${total}` : `Step 0${activeIndex + 1} of 0${total}`}
                  </span>
                  <h3>{playbook.items[activeIndex].title}</h3>
                </div>
              </div>

              <div className="playbook-card__body">
                <p className="playbook-card__lead">{playbook.items[activeIndex].summary}</p>

                {playbook.items[activeIndex].children && (
                  <div className="playbook-card__phases">
                    {playbook.items[activeIndex].children.map((child) => (
                      <div key={child.title} className="playbook-card__phase-item">
                        <strong>{child.title}</strong>
                        <p>{child.summary}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Action PaperMind Tripartite Container */}
                {renderPapermindBox(activeIndex)}
              </div>

              {/* Carousel Controls */}
              <div className="playbook-carousel__controls">
                <button
                  type="button"
                  className="playbook-nav-btn"
                  onClick={prevStep}
                  aria-label="Paso anterior"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                  <span>{locale === 'es' ? 'Anterior' : 'Previous'}</span>
                </button>

                <div className="playbook-carousel__dots" aria-hidden="true">
                  {playbook.items.map((_, idx) => (
                    <span
                      key={idx}
                      className={`playbook-carousel__dot ${activeIndex === idx ? 'playbook-carousel__dot--active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="playbook-nav-btn"
                  onClick={nextStep}
                  aria-label="Paso siguiente"
                >
                  <span>{locale === 'es' ? 'Siguiente' : 'Next'}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </article>
          </div>
        </div>
      ) : (
        /* Full Grid View (2x2 matching reference) */
        <div className="playbook-grid-view">
          {playbook.items.map((item, i) => (
            <article key={item.id} className="playbook-card playbook-card--grid">
              <div className="playbook-card__header">
                <span className="playbook-card__index">0{i + 1}</span>
                <div className="playbook-card__title-group">
                  <h3>{item.title}</h3>
                </div>
              </div>
              <div className="playbook-card__body">
                <p className="playbook-card__lead">{item.summary}</p>
                {item.children && (
                  <div className="playbook-card__phases">
                    {item.children.map((child) => (
                      <div key={child.title} className="playbook-card__phase-item">
                        <strong>{child.title}</strong>
                        <p>{child.summary}</p>
                      </div>
                    ))}
                  </div>
                )}
                {renderPapermindBox(i)}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Action CTA */}
      <div className="playbook-cards__cta-wrap">
        <a href={ctaHref} className="btn-primary" target="_blank" rel="noopener noreferrer">
          {playbook.ctaLabel}
        </a>
      </div>
    </div>
  );
}
