import type { DifferentiationItem } from '../../../content/site';
import { Reveal } from '../../ui/Reveal';

interface HeroDifferentiationProps {
  title: string;
  items: readonly DifferentiationItem[];
}

export function HeroDifferentiation({ title, items }: HeroDifferentiationProps) {
  return (
    <section
      id="differentiation"
      className="hero-act hero-act--differentiation"
      aria-labelledby="differentiation-title"
    >
      <div className="hero-shell">
        <Reveal>
          <header className="hero-act__head">
            <h2 id="differentiation-title" className="hero-act__title">
              {title}
            </h2>
            <span className="hero-act__rule" aria-hidden="true" />
          </header>
        </Reveal>

        <div className="differentiation-cards">
          {items.map((item, index) => (
            <Reveal
              key={item.id}
              className="diff-card-wrap"
              delay={index * 0.06}
            >
              <article className="diff-card">
                <span className="diff-card-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="diff-card-label">{item.label}</h3>
                <p className="diff-card-claim">{item.claim}</p>
                <p className="diff-card-evidence">{item.evidence}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
