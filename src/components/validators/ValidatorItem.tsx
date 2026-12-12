import { 
  CemstwoValidatorChild,
  ExplorerValidatorChild,
  VideoValidatorChild,
  SimplicityMatrixValidatorChild,
  SignalLeadValidatorChild,
  KumuEmbedsValidatorChild,
} from './ValidatorChildComponents';

interface ValidatorItemProps {
  validator: {
    id: string;
    title: string;
    description: string;
    icon: string;
    component: string;
  };
  locale: 'es' | 'en';
  isExpanded: boolean;
  onToggle: () => void;
  content?: any;
}

function ValidatorHeader({ validator, locale, isExpanded, onToggle, content }: ValidatorItemProps) {
  const renderIcon = (iconName: string) => {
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
      person: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M12 12v8M4 20c0-4 4-6 8-6s8 2 8 6" />
        </svg>
      ),
      case: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    };
    return icons[iconName] || icons.network;
  };

  // Render inline body for mobile (hidden on desktop via CSS)
  const ComponentMap: Record<string, () => React.ReactElement> = {
    CemstwoGraph: () => <CemstwoValidatorChild locale={locale} content={content} />,
    ComplexityExposureExplorer: () => <ExplorerValidatorChild locale={locale} content={content} />,
    VideoPlayer: () => <VideoValidatorChild locale={locale} content={content} />,
    SimplicityMatrix: () => <SimplicityMatrixValidatorChild locale={locale} content={content} />,
    SignalLead: () => <SignalLeadValidatorChild locale={locale} content={content} />,
    KumuEmbeds: () => <KumuEmbedsValidatorChild locale={locale} content={content} />,
  };

  const RenderedComponent = ComponentMap[validator.component];

  return (
    <article className={`validator-card ${isExpanded ? 'expanded' : ''}`} aria-labelledby={`validator-${validator.id}-title`}>
      <header className="validator-card-header">
        <div className="validator-icon" aria-hidden="true">
          {renderIcon(validator.icon)}
        </div>
        <div className="validator-content">
          <h3 id={`validator-${validator.id}-title`} className="validator-title">{validator.title}</h3>
          <p className="validator-description">{validator.description}</p>
        </div>
        <button
          type="button"
          className="validator-expand-btn"
          aria-expanded={isExpanded}
          aria-controls={`validator-${validator.id}-panel`}
          onClick={onToggle}
        >
          {isExpanded
            ? (locale === 'es' ? 'Ocultar' : 'Hide')
            : (locale === 'es' ? 'Explorar' : 'Explore')}
        </button>
      </header>
      {/* Inline body for mobile accordion (hidden on desktop via CSS) */}
      <div
        id={`validator-${validator.id}-content`}
        className={`validator-card-body ${isExpanded ? 'expanded' : ''}`}
        role="region"
        aria-labelledby={`validator-${validator.id}-title`}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
      >
        {RenderedComponent && <RenderedComponent />}
      </div>
    </article>
  );
}

interface ValidatorDetailPanelProps {
  validator: {
    id: string;
    title: string;
    description: string;
    icon: string;
    component: string;
  };
  locale: 'es' | 'en';
  content: any;
  isVisible: boolean;
}

function ValidatorDetailPanel({ validator, locale, content, isVisible }: ValidatorDetailPanelProps) {
  const ComponentMap: Record<string, () => React.ReactElement> = {
    CemstwoGraph: () => <CemstwoValidatorChild locale={locale} content={content} />,
    ComplexityExposureExplorer: () => <ExplorerValidatorChild locale={locale} content={content} />,
    VideoPlayer: () => <VideoValidatorChild locale={locale} content={content} />,
    SimplicityMatrix: () => <SimplicityMatrixValidatorChild locale={locale} content={content} />,
    SignalLead: () => <SignalLeadValidatorChild locale={locale} content={content} />,
    KumuEmbeds: () => <KumuEmbedsValidatorChild locale={locale} content={content} />,
  };

  const RenderedComponent = ComponentMap[validator.component];

  if (!isVisible || !RenderedComponent) return null;

  return (
    <div
      id={`validator-${validator.id}-panel`}
      className="validator-detail-panel"
      role="region"
      aria-labelledby={`validator-${validator.id}-title`}
    >
      <div className="validator-detail-panel__inner">
        <RenderedComponent />
      </div>
    </div>
  );
}

export { ValidatorHeader, ValidatorDetailPanel };