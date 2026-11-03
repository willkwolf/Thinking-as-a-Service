import { ExecutiveQuoteCard } from '../molecules/ExecutiveQuoteCard';

export interface DirectorManifestoProps {
  quote?: string;
  directorName?: string;
  directorTitle?: string;
  className?: string;
}

/**
 * DirectorManifesto: Scientific leadership quote section.
 * Architectural homage to Lumena's Florian Pollner quote, adapted to Dr. Andrés López Astudillo.
 */
export function DirectorManifesto({
  quote = 'El rendimiento excepcional y la claridad estratégica no son fuerzas opuestas: son el resultado directo de diagnosticar las interdependencias ocultas antes de prescribir automatización.',
  directorName = 'Dr. Andrés López Astudillo, PhD',
  directorTitle = 'Director Científico · Especialista en Redes Complejas y Sistemas Organizacionales',
  className = '',
}: DirectorManifestoProps) {
  return (
    <section
      data-atomic="org-manifesto"
      className={`org-director-manifesto manifesto-quote-section ${className}`.trim()}
      style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        background: 'rgba(12, 12, 13, 0.95)',
      }}
    >
      <ExecutiveQuoteCard
        quote={quote}
        authorName={directorName}
        authorTitle={directorTitle}
      />
    </section>
  );
}
