import { useState, useEffect } from 'react';
import { useI18n } from '../../hooks/useI18n';
import { CemstwoGraph } from '../ui/CemstwoGraph';
import { SimplicityMatrix } from '../ui/SimplicityMatrix';
import { KumuEmbed } from '../ui/KumuEmbed';

interface ValidatorChildProps {
  locale: 'es' | 'en';
  content?: any;
  onOpenIntake?: () => void;
}

export function CemstwoValidatorChild({ locale: _locale }: ValidatorChildProps) {
  return <CemstwoGraph />;
}

export function ExplorerValidatorChild({ locale }: ValidatorChildProps) {
  const { content: siteContent } = useI18n();
  const explorer = siteContent.complexity.explorer;

  const [scale, setScale] = useState<'mid' | 'upper' | 'enterprise'>('mid');
  const [latency, setLatency] = useState<'low' | 'medium' | 'high'>('medium');
  const [silos, setSilos] = useState<'few' | 'some' | 'many'>('some');
  const [aiActivity, setAiActivity] = useState<'pilot' | 'scaling' | 'aggressive'>('scaling');

  const latencyWeight = latency === 'low' ? 1 : latency === 'medium' ? 2.5 : 4;
  const silosWeight = silos === 'few' ? 1 : silos === 'some' ? 2.5 : 3.5;
  const aiWeight = aiActivity === 'pilot' ? 1 : aiActivity === 'scaling' ? 2 : 3;

  const totalScore = latencyWeight + silosWeight + aiWeight;

  const exposureTier: 'moderate' | 'severe' | 'critical' =
    totalScore <= 4.5 ? 'moderate' : totalScore <= 7.5 ? 'severe' : 'critical';

  const tierData = explorer.levels[exposureTier];

  const inertiaDays = latency === 'low' ? '10 – 14' : latency === 'medium' ? '25 – 35' : '50 – 75+';

  const knowledgeDebtTag =
    silos === 'few'
      ? (locale === 'es' ? 'Baja · Flujos Coordinados' : 'Low · Coordinated Flows')
      : silos === 'some'
      ? (locale === 'es' ? 'Moderada · Silos Departamentales' : 'Moderate · Departmental Silos')
      : (locale === 'es' ? 'Crítica · Puntos Únicos de Falla (SPOF)' : 'Critical · Single Points of Failure (SPOF)');

  const aiDangerTag =
    aiActivity === 'pilot'
      ? (locale === 'es' ? 'Controlado · Foco Exploratorio' : 'Controlled · Exploratory Focus')
      : aiActivity === 'scaling'
      ? (locale === 'es' ? 'Riesgo Alto · Automatizando Incoherencia' : 'High Risk · Automating Incoherence')
      : (locale === 'es' ? 'Crítico · Amplificación Masiva de Caos' : 'Critical · Massive Chaos Amplification');

  const handleAction = () => {
    const proposalEl = document.getElementById('offer');
    if (proposalEl) {
      proposalEl.scrollIntoView({ behavior: 'smooth' });
    }
  };
  void handleAction;

  return (
    <div className="complexity-explorer panel" aria-label={explorer.title}>
      <div className="complexity-explorer__header">
        <p className="eyebrow">{explorer.eyebrow}</p>
        <h3 className="complexity-explorer__title">{explorer.title}</h3>
        <p className="complexity-explorer__lead">{explorer.lead}</p>
      </div>

      <div className="complexity-explorer__grid">
        <div className="complexity-explorer__controls">
          <div className="explorer-control-group">
            <label className="explorer-control-group__label">{explorer.scaleLabel}</label>
            <div className="explorer-chip-group">
              {explorer.scaleOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`explorer-chip ${scale === opt.value ? 'explorer-chip--active' : ''}`}
                  onClick={() => setScale(opt.value as typeof scale)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="explorer-control-group">
            <label className="explorer-control-group__label">{explorer.latencyLabel}</label>
            <div className="explorer-chip-group">
              {explorer.latencyOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`explorer-chip ${latency === opt.value ? 'explorer-chip--active' : ''}`}
                  onClick={() => setLatency(opt.value as typeof latency)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="explorer-control-group">
            <label className="explorer-control-group__label">{explorer.silosLabel}</label>
            <div className="explorer-chip-group">
              {explorer.silosOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`explorer-chip ${silos === opt.value ? 'explorer-chip--active' : ''}`}
                  onClick={() => setSilos(opt.value as typeof silos)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="explorer-control-group">
            <label className="explorer-control-group__label">{explorer.aiLabel}</label>
            <div className="explorer-chip-group">
              {explorer.aiOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`explorer-chip ${aiActivity === opt.value ? 'explorer-chip--active' : ''}`}
                  onClick={() => setAiActivity(opt.value as typeof aiActivity)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="complexity-explorer__results">
          <div className={`explorer-results-card explorer-results-card--${exposureTier}`}>
            <div className="explorer-results-card__header">
              <span className="explorer-badge">{explorer.exposureLevelLabel}</span>
              <h4 className="explorer-tier-title">{tierData.title}</h4>
            </div>

            <p className="explorer-tier-desc">{tierData.description}</p>

            <div className="explorer-metrics-grid">
              <div className="explorer-metric">
                <span className="explorer-metric__label">{explorer.latencyImpactLabel}</span>
                <span className="explorer-metric__val">{inertiaDays} {locale === 'es' ? 'días' : 'days'}</span>
              </div>
              <div className="explorer-metric">
                <span className="explorer-metric__label">{explorer.knowledgeDebtLabel}</span>
                <span className="explorer-metric__val explorer-metric__val--danger">{knowledgeDebtTag}</span>
              </div>
              <div className="explorer-metric">
                <span className="explorer-metric__label">{explorer.costOfInactionLabel}</span>
                <span className="explorer-metric__val explorer-metric__val--highlight">~10.2% EBITDA</span>
              </div>
              <div className="explorer-metric">
                <span className="explorer-metric__label">{locale === 'es' ? 'Impacto IA:' : 'AI Impact:'}</span>
                <span className="explorer-metric__val">{aiDangerTag}</span>
              </div>
            </div>

            <div className="explorer-recommendation">
              <strong>{locale === 'es' ? 'Recomendación Sistémica:' : 'Systemic Recommendation:'}</strong>
              <p>{tierData.recommendation}</p>
            </div>

            <p className="explorer-footnote">{explorer.costOfInactionNote}</p>

            <button
              type="button"
              className="btn-primary explorer-cta-btn"
              onClick={() => {
                const proposalEl = document.getElementById('offer');
                if (proposalEl) {
                  proposalEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              {explorer.ctaButton}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function VideoValidatorChild({ locale: _locale }: ValidatorChildProps) {
  const { content: siteContent, locale } = useI18n();
  const { evidence } = siteContent.complexity;

  return (
    <div className="video-module panel">
      <header className="video-module__toolbar">
        <span>{evidence.video.label}</span>
        <strong className="video-module__duration">{evidence.video.duration}</strong>
      </header>
      <video controls playsInline preload="metadata" poster={evidence.video.poster}>
        <source src={evidence.video.src} type="video/mp4" />
        {siteContent.ui.noVideo}
      </video>
      <footer className="video-module__notes">
        <strong>{locale === 'es' ? 'NOTA METODOLÓGICA:' : 'METHODOLOGY NOTE:'}</strong>
        <p>{evidence.video.note}</p>
      </footer>
    </div>
  );
}

export function SimplicityMatrixValidatorChild({ locale: _locale }: ValidatorChildProps) {
  return <SimplicityMatrix />;
}

export function SignalLeadValidatorChild({ locale: _locale }: ValidatorChildProps) {
  const { content: siteContent, locale } = useI18n();
  const { signalLead } = siteContent;

  return (
    <article className="signal-lead panel" id="equipo" aria-labelledby="signal-lead-name">
      <p className="eyebrow eyebrow--muted">{signalLead.eyebrow}</p>
      <h2 id="signal-lead-name">{signalLead.title}</h2>

      <div className="signal-lead__metrics">
        {signalLead.metrics?.map((metric, idx) => (
          <div key={idx} className="metric-card">
            <span className="metric-value">{metric.value}</span>
            <span className="metric-label">{metric.label}</span>
            <p className="metric-desc">{metric.desc}</p>
          </div>
        ))}
      </div>

      <div className="signal-lead__body-wrapper">
        <div className="signal-lead__body">
          <span className="signal-lead__role">{signalLead.role}</span>
          <h3>{signalLead.name}</h3>
          <p className="signal-lead__quote">{signalLead.quote}</p>
        </div>
        <div className="signal-lead__tarot-sword">
          <svg viewBox="0 0 100 240" className="tarot-sword-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label={locale === 'es' ? 'Espada de la Realidad y Certidumbre Operativa' : 'Sword of Reality and Operational Certainty'}>
            <circle cx="50" cy="120" r="42" stroke="rgba(176, 141, 62, 0.08)" strokeWidth="0.8" />
            <circle cx="50" cy="120" r="28" stroke="rgba(176, 141, 62, 0.12)" strokeWidth="0.8" strokeDasharray="3 3" />
            <circle cx="50" cy="120" r="14" stroke="rgba(22, 60, 38, 0.08)" strokeWidth="0.8" />
            <line x1="50" y1="10" x2="50" y2="230" stroke="rgba(176, 141, 62, 0.1)" strokeWidth="0.5" strokeDasharray="4 4" />
            <line x1="10" y1="120" x2="90" y2="120" stroke="rgba(176, 141, 62, 0.1)" strokeWidth="0.5" strokeDasharray="4 4" />
            <line x1="50" y1="35" x2="50" y2="185" stroke="var(--blueprint)" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="49.2" y1="35" x2="49.2" y2="185" stroke="#fff" strokeWidth="0.8" strokeLinecap="round" />
            <polygon points="50,22 54.5,36 45.5,36" fill="var(--blueprint)" />
            <polygon points="50,26 52.5,35 47.5,35" fill="#fff" opacity="0.8" />
            <path d="M 28 185 C 38 183, 62 183, 72 185" stroke="var(--blueprint)" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="26" cy="185" r="2" fill="var(--blueprint)" />
            <circle cx="74" cy="185" r="2" fill="var(--blueprint)" />
            <line x1="50" y1="185" x2="50" y2="215" stroke="var(--blueprint)" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="50" y1="192" x2="50" y2="208" stroke="var(--line-strong)" strokeWidth="1" />
            <circle cx="50" cy="222" r="4.5" fill="var(--blueprint)" />
            <circle cx="50" cy="222" r="1.5" fill="#fff" />
          </svg>
        </div>
      </div>
    </article>
  );
}

export function KumuEmbedsValidatorChild({ locale: _locale }: ValidatorChildProps) {
  const { content: siteContent } = useI18n();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return (
      <div className="kumu-embeds-wrapper kumu-mobile-fallback">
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
            <span className="kumu-fallback-title">{siteContent.caseStudy.embedTitle}</span>
          </div>
          <p className="kumu-fallback-desc">
            {_locale === 'es' 
              ? 'Mapa organizacional interactivo disponible en vista de escritorio. En móvil, consulte la versión completa para explorar la topología de 1.866 nodos.'
              : 'Interactive organizational map available on desktop view. On mobile, please view the full version to explore the 1,866-node topology.'}
          </p>
        </div>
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
            <span className="kumu-fallback-title">{siteContent.megatrends.embedTitle}</span>
          </div>
          <p className="kumu-fallback-desc">
            {_locale === 'es'
              ? 'Mapa de megatendencias y tecnologías disponible en vista de escritorio.'
              : 'Megatrends and technologies map available on desktop view.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="kumu-embeds-wrapper">
      <KumuEmbed 
        title={siteContent.caseStudy.embedTitle} 
        src={siteContent.caseStudy.embedUrl} 
      />
      <KumuEmbed 
        title={siteContent.megatrends.embedTitle} 
        src={siteContent.megatrends.embedUrl} 
      />
    </div>
  );
}