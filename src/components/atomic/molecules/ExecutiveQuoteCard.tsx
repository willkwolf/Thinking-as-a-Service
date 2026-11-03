export interface ExecutiveQuoteCardProps {
  quote: string;
  authorName: string;
  authorTitle: string;
  className?: string;
}

/**
 * ExecutiveQuoteCard: Monumental 56px editorial quote card.
 * Translates Lumena's FounderQuote section into our doctoral leadership credential.
 */
export function ExecutiveQuoteCard({
  quote,
  authorName,
  authorTitle,
  className = '',
}: ExecutiveQuoteCardProps) {
  return (
    <div
      data-atomic="mol-quote"
      className={`mol-executive-quote ${className}`.trim()}
    >
      <blockquote className="mol-executive-quote__text manifesto-quote__text">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="mol-executive-quote__author">
        <span className="mol-executive-quote__author-name manifesto-quote__name">{authorName}</span>
        <span style={{ opacity: 0.4 }}>|</span>
        <span style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {authorTitle}
        </span>
      </div>
    </div>
  );
}
