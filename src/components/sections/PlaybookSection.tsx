import { useState } from 'react';
import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { scrollToSection } from '../../lib/scrollToSection';

export function PlaybookSection() {
  const { content, locale } = useI18n();
  const { playbook } = content;
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isEs = locale === 'es';

  const toggleExpand = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <section
      id="playbook"
      className="layer layer--playbook narrative-section"
      aria-labelledby="playbook-title"
    >
      <div className="content-wrapper playbook-grid">
        <div className="playbook-copy">
          <Reveal>
            <p className="eyebrow">{playbook.eyebrow}</p>
            <h2 id="playbook-title">{playbook.title}</h2>
            <p className="lead">{playbook.lead}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="playbook-items">
              {playbook.items.map((item, i) => (
                <article
                  key={item.id}
                  className={`playbook-item ${expandedId === item.id ? 'expanded' : ''}`}
                >
                  <button
                    type="button"
                    className="playbook-item__header"
                    onClick={() => toggleExpand(item.id)}
                    aria-expanded={expandedId === item.id}
                    aria-controls={`playbook-${item.id}`}
                  >
                    <span className="playbook-item__number">{i + 1}</span>
                    <h3 className="playbook-item__title">{item.title}</h3>
                    <span className="playbook-item__chevron" aria-hidden="true" />
                  </button>

                  <div
                    id={`playbook-${item.id}`}
                    className="playbook-item__summary"
                    role="region"
                    aria-labelledby={`playbook-${item.id}-title`}
                    hidden={expandedId !== item.id}
                  >
                    <p>{item.summary}</p>
                    {item.children && (
                      <ul className="playbook-item__children">
                        {item.children.map((child, j) => (
                          <li key={j}>
                            <strong>{child.title}</strong>
                            <p>{child.summary}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.children && (
                      <div className="playbook-item__deliverables">
                        <span className="playbook-deliverables__label">
                          {isEs ? 'Entregables clave:' : 'Key Deliverables:'}
                        </span>
                        <ul>
                          {item.children.flatMap(child => 
                            child.summary.split('. ').filter(Boolean).map((s, k) => (
                              <li key={k}>{s}.</li>
                            ))
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="playbook-cta">
          <Reveal delay={0.15}>
            <div className="playbook-cta__card">
              <p className="playbook-cta__text">
                {isEs
                  ? 'El playbook se entrega como parte de la Radiografía de Complejidad (~14 días).'
                  : 'The playbook is delivered as part of the Complexity X-Ray (~14 days).'}
              </p>
              <button
                type="button"
                className="btn-primary btn-playbook-main"
                onClick={() => scrollToSection('offer')}
              >
                {playbook.ctaLabel}
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
