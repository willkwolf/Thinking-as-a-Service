import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { trackSectionView } from '../../lib/analytics';
import { ValidatorComponents } from '../validators/ValidatorComponents';

interface ValidatorsSectionProps {
  defaultExpanded?: boolean;
}

export function ValidatorsSection({ defaultExpanded = false }: ValidatorsSectionProps) {
  const { content, locale } = useI18n();
  const { farming } = content as any;
  
  if (typeof window !== 'undefined') {
    trackSectionView('validators', Date.now());
  }

  return (
    <section id="validators" className="layer layer--validators" aria-labelledby="validators-title">
      <div className="content-wrapper">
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

          <div className="validators-grid" role="list" aria-label={locale === 'es' ? 'Validadores disponibles' : 'Available validators'}>
            {farming?.validators?.map((validator: any, index: number) => (
              <Reveal key={validator.id} delay={index * 0.06}>
                <div className="validator-item validator-group" role="listitem">
                  <div className="validator-group__wrapper">
                    <ValidatorComponents 
                      validator={validator} 
                      locale={locale}
                      defaultExpanded={defaultExpanded}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}