import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

export function AuthoritySection() {
  const { content } = useI18n();
  const { signalLead } = content;

  return (
    <section
      id="authority"
      className="layer layer--authority narrative-section"
      aria-labelledby="authority-title"
    >
      <div className="content-wrapper authority-grid">
        <div className="authority-copy">
          <Reveal>
            <p className="eyebrow">{signalLead.eyebrow}</p>
            <h2 id="authority-title">{signalLead.title}</h2>
            <p className="authority-role">{signalLead.role}</p>
          </Reveal>
        </div>

        <div className="authority-metrics">
          {signalLead.metrics?.map((metric, idx) => (
            <Reveal key={idx} delay={idx * 0.06}>
              <div className="authority-metric">
                <span className="authority-metric__value">{metric.value}</span>
                <span className="authority-metric__label">{metric.label}</span>
                <p className="authority-metric__desc">{metric.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="authority-profile">
          <Reveal delay={0.14}>
            <div className="authority-profile__card">
              {signalLead.photo && (
                <img
                  src={signalLead.photo}
                  alt={signalLead.name}
                  className="authority-profile__photo"
                />
              )}
              <div className="authority-profile__content">
                <span className="authority-profile__role">{signalLead.role}</span>
                <h3>{signalLead.name}</h3>
                <p className="authority-profile__quote">{signalLead.quote}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
