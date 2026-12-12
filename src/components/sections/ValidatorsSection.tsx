import { useState } from 'react';
import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { ValidatorHeader, ValidatorDetailPanel } from '../validators/ValidatorItem';

interface ValidatorsSectionProps {
  defaultExpanded?: boolean;
}

export function ValidatorsSection({ defaultExpanded = false }: ValidatorsSectionProps) {
  const { content, locale } = useI18n();
  const { farming } = content as any;

  // Filter out 'cases' validator (moved to Case Studies)
  const validators = farming?.validators?.filter((v: any) => v.id !== 'cases') || [];

  const [expandedValidatorId, setExpandedValidatorId] = useState<string | null>(
    defaultExpanded ? validators[0]?.id || null : null
  );

  const toggleValidator = (id: string) => {
    setExpandedValidatorId(prev => prev === id ? null : id);
  };

  return (
    <section id="validators" className="layer layer--validators" aria-labelledby="validators-title">
      <div className="full-bleed">
        <Reveal>
          <header className="validators-header">
            <span className="eyebrow eyebrow--validators">
              {locale === 'es' ? 'Validadores y Evidencia' : 'Validators & Evidence'}
            </span>
            <h2 id="validators-title" className="validators-title">
              {locale === 'es'
                ? 'Profundice: la evidencia detrás del enfoque'
                : 'Go deeper: the evidence behind the approach'}
            </h2>
            <p className="validators-lead">
              {locale === 'es'
                ? 'Cada validador es una herramienta independiente. Úselos para corroborar, explorar o compartir con su comité.'
                : 'Each validator is a standalone tool. Use them to verify, explore, or share with your board.'}
            </p>
          </header>

          {/* Headers Grid - always visible */}
          <div className="validators-grid" role="list" aria-label={locale === 'es' ? 'Validadores disponibles' : 'Available validators'}>
            {validators.map((validator: any, index: number) => (
              <Reveal key={validator.id} delay={index * 0.06} role="listitem">
                <ValidatorHeader
                  validator={validator}
                  locale={locale}
                  isExpanded={expandedValidatorId === validator.id}
                  onToggle={() => toggleValidator(validator.id)}
                />
              </Reveal>
            ))}
          </div>

          {/* Detail Panel - Full width, appears below grid */}
          {validators.map((validator: any) => (
            <ValidatorDetailPanel
              key={`panel-${validator.id}`}
              validator={validator}
              locale={locale}
              content={content}
              isVisible={expandedValidatorId === validator.id}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
