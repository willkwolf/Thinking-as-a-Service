import { BipartitePracticeCard, type BipartitePracticeCardProps } from '../molecules/BipartitePracticeCard';
import { SectionIndicator } from '../atoms/SectionIndicator';

export interface AdvisoryPracticesProps {
  practices?: BipartitePracticeCardProps[];
  className?: string;
}

const DEFAULT_PRACTICES: BipartitePracticeCardProps[] = [
  {
    index: '01',
    title: 'Arquitectura de la Organización Adaptativa',
    summary: 'Diagnóstico profundo de modelos operativos, dependencias cruzadas y fricción estructural antes de desplegar automatizaciones.',
    approachTitle: 'Nuestro Enfoque',
    approachIntroduction: 'Actuando como navegadores estratégicos junto al comité de dirección para:',
    approachItems: [
      'Mapear las interdependencias críticas entre unidades operativas y de datos',
      'Desacoplar silos decisionales que frenan la velocidad de ejecución',
      'Definir límites de gobernanza claros entre automatización y juicio humano',
      'Asegurar la calidad estructural de los procesos previo a la adopción de IA',
    ],
    outcomeTitle: 'Resultado para la Junta',
    outcomeDescription: 'Un modelo operativo transparente donde las capacidades tecnológicas amplifican el margen operativo sin generar deuda ontológica.',
  },
  {
    index: '02',
    title: 'Ciencia de Redes e Inteligencia Estratégica CEMSTWO',
    summary: 'Auditoría topológica de los flujos informales de comunicación, influencia y conocimiento tácito en 7 dimensiones.',
    approachTitle: 'Nuestro Enfoque',
    approachIntroduction: 'Implementando análisis formal de redes complejas (SNA) para:',
    approachItems: [
      'Visualizar la estructura real de flujos informales vs el organigrama prescrito',
      'Localizar cuellos de botella y personas nodo con sobrecarga de interdependencia',
      'Calcular métricas de densidad, modularidad y centralidad crítica de red',
      'Diseñar intervenciones quirúrgicas de simplificación con mínimo roce político',
    ],
    outcomeTitle: 'Resultado para la Junta',
    outcomeDescription: 'Visibilidad matemática de la red humana de la organización, permitiendo eliminar fricciones invisibles que drenan el EBITDA.',
  },
  {
    index: '03',
    title: 'Aseguramiento y Gobernanza del Conocimiento ISO 30401',
    summary: 'Estandarización de sistemas de gestión del conocimiento para habilitar automatizaciones seguras y reproducibles.',
    approachTitle: 'Nuestro Enfoque',
    approachIntroduction: 'Acompañando a los líderes de transformación en:',
    approachItems: [
      'Formalizar y estructurar el conocimiento tácito distribuido en la organización',
      'Construir ontologías y vocabularios controlados auditables bajo ISO 30401',
      'Establecer protocolos de validación antes de inyectar datos en agentes autónomos',
      'Certificar la trazabilidad y reproducibilidad de los modelos de decisión',
    ],
    outcomeTitle: 'Resultado para la Junta',
    outcomeDescription: 'Gobernanza del conocimiento blindada y auditable que convierte la propiedad intelectual en un activo estratégico duradero.',
  },
];

/**
 * AdvisoryPractices: Stacked advisory practices section.
 * Faithful architectural implementation of Lumena Partners' AdvisoryAccordion
 * with bipartite approach/outcome contract.
 */
export function AdvisoryPractices({
  practices = DEFAULT_PRACTICES,
  className = '',
}: AdvisoryPracticesProps) {
  return (
    <section
      id="practicas"
      data-atomic="org-practices"
      className={`org-practices-section advisory-section ${className}`.trim()}
      style={{ padding: '6rem 2rem', maxWidth: '1360px', margin: '0 auto' }}
    >
      <div style={{ marginBottom: '3.5rem' }}>
        <SectionIndicator label="Capítulo III · Prácticas de Asesoría C-Suite" />
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 400,
            color: 'var(--ink-light, #f7f6f2)',
            margin: '0.5rem 0 1rem 0',
            letterSpacing: '-0.02em',
          }}
        >
          Intervenciones de alcance cerrado y rigor doctoral.
        </h2>
        <p style={{ color: 'rgba(247, 246, 242, 0.7)', maxWidth: '680px', fontSize: '1.02rem', lineHeight: 1.6 }}>
          Nuestra labor no es vender licencias de software, sino asesorar a directores generales y juntas en el diseño de sistemas de alto rendimiento y bajo caos.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {practices.map((practice, idx) => (
          <BipartitePracticeCard key={idx} {...practice} />
        ))}
      </div>
    </section>
  );
}
