import { lazy, Suspense } from 'react';
import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

const CemstwoGraph = lazy(() =>
  import('../ui/CemstwoGraph').then((m) => ({ default: m.CemstwoGraph }))
);

export function CemstwoSection() {
  const { content } = useI18n();
  const { cemstwo } = content.complexity;

  return (
    <section
      id="cemstwo"
      className="layer layer--cemstwo narrative-section full-bleed"
      aria-labelledby="cemstwo-title"
    >
      <div className="content-wrapper cemstwo-grid">
        <div className="cemstwo-copy">
          <Reveal>
            <p className="eyebrow">{cemstwo.eyebrow}</p>
            <h2 id="cemstwo-title">{cemstwo.title}</h2>
            <p className="lead">{cemstwo.lead}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="cemstwo-node-grid">
              {cemstwo.nodes.map((node) => (
                <article key={node.id} className="cemstwo-node-card">
                  <div className="cemstwo-node-card__id">{node.id}</div>
                  <div className="cemstwo-node-card__label">{node.label}</div>
                  <p className="cemstwo-node-card__summary">{node.summary}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="cemstwo-visual">
          <Reveal delay={0.08}>
            <div className="cemstwo-graph-wrapper">
              <Suspense fallback={<div className="cemstwo-skeleton" />}>
                <CemstwoGraph />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
