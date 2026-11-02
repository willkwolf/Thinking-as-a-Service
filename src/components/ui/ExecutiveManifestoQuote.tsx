import { useI18n } from '../../hooks/useI18n';
import { Reveal } from './Reveal';
import './ExecutiveManifestoQuote.css';

export function ExecutiveManifestoQuote() {
  const { locale } = useI18n();

  return (
    <section className="manifesto-quote-section" aria-label="Manifiesto Ejecutivo">
      <div className="manifesto-quote-container">
        <Reveal>
          <blockquote className="manifesto-quote__text">
            {locale === 'es'
              ? '“El rendimiento excepcional y la reducción de complejidad no son fuerzas opuestas: son el resultado conjunto de la claridad estratégica, el diseño intencional y la disciplina en la toma de decisiones.”'
              : '“Exceptional performance and complexity reduction are not opposing forces—they are the dual outcomes of strategic clarity, intentional design, and disciplined decision-making.”'}
          </blockquote>
          <div className="manifesto-quote__author">
            <span className="manifesto-quote__name">Dr. Andrés López Astudillo, PhD</span>
            <span className="manifesto-quote__role">
              {locale === 'es'
                ? 'Auditor de Realidad · Estrategia y Diseño Organizacional'
                : 'Reality Auditor · Strategy & Organizational Design'}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
