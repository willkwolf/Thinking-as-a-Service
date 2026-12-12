import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { scrollToSection } from '../../lib/scrollToSection';

export function PlaybookSection() {
  const { content, locale } = useI18n();
  const { playbook } = content;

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
                <article key={item.id} className="playbook-item">
                  <div className="playbook-item__header">
                    <span className="playbook-item__number">{i + 1}</span>
                    <h3 className="playbook-item__title">{item.title}</h3>
                  </div>
                  <p className="playbook-item__summary">{item.summary}</p>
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
                </article>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="playbook-cta">
          <Reveal delay={0.15}>
            <div className="playbook-cta__card">
              <p className="playbook-cta__text">
                {locale === 'es'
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
