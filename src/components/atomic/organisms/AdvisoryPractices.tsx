import { BipartitePracticeCard, type BipartitePracticeCardProps } from '../molecules/BipartitePracticeCard';
import { SectionIndicator } from '../atoms/SectionIndicator';

export interface AdvisoryPracticesProps {
  practices?: BipartitePracticeCardProps[];
  className?: string;
}

const DEFAULT_PRACTICES: BipartitePracticeCardProps[] = [
  {
    index: '01',
    title: 'ANALOGÍA 01 · EL VIAJE DEL HÉROE: Acompañamiento en Maduración & Células Dedicadas',
    summary: 'Estructura Financiera: Predominio CAPEX | Estándar: Staff Augmentation & Dedicated Squads. Acompañamos a tus líderes de ingeniería y producto desde la línea base operativa hasta la autonomía tecnológica.',
    approachTitle: 'Dinámica Operativa & Gobernanza',
    approachIntroduction: 'Integrando una célula técnica dedicada dentro de tus ceremonias ágiles para:',
    approachItems: [
      'Alineación con el Telos Organizacional: Definición clara del estado deseado y diseño de trayectoria incremental',
      'Inmersión Técnica sin Fricción: Desarrolladores y arquitectos trabajando directamente en tus repositorios con control de versiones soberano',
      'Mitigación rigurosa de deuda técnica y avance hito a hito hacia la soberanía técnica',
    ],
    outcomeTitle: 'Retorno en Activos Propios (CAPEX)',
    outcomeDescription: 'Cada línea de código, pipeline y documentación queda bajo tu propiedad absoluta, transformando la inversión en un activo patrimonial durable.',
  },
  {
    index: '02',
    title: 'ANALOGÍA 02 · SONDAS DIGITALES: Exploración de Señales & Discovery de Frontera',
    summary: 'Estructura Financiera: Predominio OPEX | Estándar: Fixed-Scope Discovery & Spike Sprints. Validamos hipótesis técnicas y comerciales antes de comprometer capital en infraestructura.',
    approachTitle: 'Dinámica Operativa & Gobernanza',
    approachIntroduction: 'Desplegando artefactos ligeros de software e IA de frontera en sprints de 1 a 2 semanas para:',
    approachItems: [
      'Detección Ágil de Señales: Exploración focalizada en responder preguntas de negocio de alto impacto sin desviar recursos principales',
      'Prototipos con Modelos de Frontera: Implementación supervisada con arneses de IA y APIs de vanguardia bajo pruebas de estrés',
      'Validación adversarial temprana para certificar viabilidad antes de comprometer infraestructura',
    ],
    outcomeTitle: 'Riesgo Acotado y Eficiencia OPEX',
    outcomeDescription: 'Sprints de alcance cerrado (1–2 semanas) con entregables tangibles; si la hipótesis no se sostiene, se descarta rápidamente sin pasivos financieros ni deuda técnica.',
  },
  {
    index: '03',
    title: 'ANALOGÍA 03 · INTEGRACIÓN HÍBRIDA: Evolución Central con Sondas & Retainer Kaizen',
    summary: 'Estructura Financiera: Asignación Mixta | Estándar: Strategic Retainer & Alianza Kaizen. Sincronizamos la estabilidad de plataformas centrales con la exploración ágil de nuevas oportunidades.',
    approachTitle: 'Dinámica Operativa & Gobernanza',
    approachIntroduction: 'Combinando un roadmap troncal de ingeniería continua con sondas periféricas bajo compuertas estrictas:',
    approachItems: [
      'Entrega en Doble Carril: Una vía troncal que asegura el progreso predecible mientras carriles paralelos exploran frontera',
      'Compuertas de Gobernanza (Human-in-the-Loop): Protocolos sistemáticos de revisión para graduar prototipos a código productivo',
      'Ciclos Kaizen continuos de auditoría de seguridad, estabilidad operativa y mantenimiento proactivo',
    ],
    outcomeTitle: 'Previsibilidad Financiera Integral',
    outcomeDescription: 'Concilia la capitalización patrimonial de software (CAPEX) con una suscripción mensual transparente (OPEX) para mantenimiento proactivo, auditoría y ciclos Kaizen.',
  },
];

/**
 * AdvisoryPractices: Stacked advisory practices section.
 * Faithful architectural implementation of Lumena Partners' AdvisoryAccordion
 * with bipartite approach/outcome contract for the 3 Delivery Models and their Analogies.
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
        <SectionIndicator label="Capítulo III · Modelos de Entrega & Colaboración" />
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 400,
            color: 'var(--csuite-ink-primary, #121614)',
            margin: '0.5rem 0 1rem 0',
            letterSpacing: '-0.02em',
          }}
        >
          Cómo Trabajamos: Tres Modelos de Entrega y sus Analogías
        </h2>
        <p style={{ color: 'var(--csuite-ink-secondary, #3c4640)', maxWidth: '820px', fontSize: '1.02rem', lineHeight: 1.6 }}>
          Articulamos la colaboración técnica mediante tres analogías operativas con total transparencia financiera: desde el acompañamiento hacia la estrella objetivo de tu organización hasta sondas de frontera para capturar señales tempranas.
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
