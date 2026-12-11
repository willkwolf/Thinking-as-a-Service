import type { SiteContent } from '../../../content/site';
import { Reveal } from '../../ui/Reveal';
import { ValueTopologyGraph } from '../../ui/ValueTopologyGraph';

interface HeroIntroProps {
  macro: string;
  headline: string;
  subheadline: string;
  caseStudy: string;
  stats: SiteContent['farming']['problem']['stats'];
  topology: SiteContent['hero']['topology'];
}

export function HeroIntro({
  macro,
  headline,
  subheadline,
  caseStudy,
  stats,
  topology,
}: HeroIntroProps) {
  return (
    <div className="hero-act hero-act--intro">
      <div className="hero-shell hero-intro">
        <div className="hero-copy">
          <Reveal>
            <div className="hero-header-line">
              <span className="eyebrow eyebrow--hero">{macro}</span>
            </div>

            <h1 id="hero-title" className="hero-headline">
              {headline}
            </h1>
            <p className="hero-subheadline">{subheadline}</p>
          </Reveal>
        </div>

        <div className="hero-visual-column">
          <Reveal delay={0.08}>
            <ValueTopologyGraph topology={topology} />
          </Reveal>
        </div>

        <Reveal className="hero-proof-reveal" delay={0.12}>
          <div className="hero-proof">
            <div className="hero-case-study">
              <p className="hero-case-text">{caseStudy}</p>
            </div>

            <div className="hero-stats">
              {stats.map((stat) => (
                <div key={stat.metric} className="hero-stat">
                  <span className="hero-stat-metric">{stat.metric}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
