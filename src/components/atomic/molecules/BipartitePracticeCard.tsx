import { EditorialIndex } from '../atoms/EditorialIndex';

export interface BipartitePracticeCardProps {
  index: string | number;
  title: string;
  summary: string;
  approachTitle?: string;
  approachIntroduction?: string;
  approachItems: string[];
  outcomeTitle?: string;
  outcomeDescription: string;
  className?: string;
}

/**
 * BipartitePracticeCard: Two-column advisory practice card.
 * Direct architectural translation from Lumena Partners' AdvisoryItem component.
 * Decoupled from hardcoded content via strictly typed slots.
 */
export function BipartitePracticeCard({
  index,
  title,
  summary,
  approachTitle = 'Approach',
  approachIntroduction = 'Working directly with executive boards and technical teams to:',
  approachItems,
  outcomeTitle = 'Outcome',
  outcomeDescription,
  className = '',
}: BipartitePracticeCardProps) {
  return (
    <article
      data-atomic="mol-bipartite"
      className={`mol-bipartite-card practice-card ${className}`.trim()}
    >
      <div className="mol-bipartite-card__header">
        <EditorialIndex index={index} variant="amber" />
        <h3 className="mol-bipartite-card__title">{title}</h3>
        <p className="mol-bipartite-card__summary">{summary}</p>
      </div>

      <div className="mol-bipartite-card__columns">
        <div className="mol-bipartite-card__approach approach-container">
          <div className="mol-bipartite-card__column-title">{approachTitle}</div>
          {approachIntroduction && (
            <p style={{ fontSize: '0.85rem', color: 'rgba(247, 246, 242, 0.65)', marginBottom: '0.75rem' }}>
              {approachIntroduction}
            </p>
          )}
          <ul className="mol-bipartite-card__list">
            {approachItems.map((item, idx) => (
              <li key={idx} className="mol-bipartite-card__list-item">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mol-bipartite-card__outcome outcome-container">
          <div className="mol-bipartite-card__column-title">{outcomeTitle}</div>
          <div className="mol-bipartite-card__outcome-text">
            {outcomeDescription}
          </div>
        </div>
      </div>
    </article>
  );
}
