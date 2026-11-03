import { PaperMindTripartite, type PaperMindTripartiteProps } from '../molecules/PaperMindTripartite';
import { SectionIndicator } from '../atoms/SectionIndicator';
import { CSuiteButton } from '../atoms/CSuiteButton';

export interface ActionPlaybookSectionProps {
  playbooks?: PaperMindTripartiteProps[];
  onOpenIntake?: () => void;
  className?: string;
}

const DEFAULT_PLAYBOOKS: PaperMindTripartiteProps[] = [
  {
    index: '01',
    archetypeId: 'Fase 01 · Semanas 1–2',
    title: 'Diagnóstico de Restricciones & Contratos',
    actionSteps: [
      'Mapeo AS-IS de procesos operacionales críticos y dependencias entre equipos',
      'Identificación matemática del cuello de botella operativo mediante Teoría de Restricciones (TOC)',
      'Definición rigurosa de contratos de entrada/salida y criterios de aceptación Definition of Done',
    ],
    references: ['Entregable DoD: Mapeo AS-IS & Contratos E/S', 'Teoría de Restricciones (TOC)'],
    backburners: ['Despliegue prematuro de asistentes sin validación previa de interfaces'],
  },
  {
    index: '02',
    archetypeId: 'Fase 02 · Semanas 3–4',
    title: 'Arquitectura Proporcional & ADRs',
    actionSteps: [
      'Criterio directivo para seleccionar proporcionalmente entre reglas determinísticas, flujos o agentes LLM',
      'Evaluación de retorno operativo vs costo y latencia computacional',
      'Formalización de decisiones estructurales mediante Architectural Decision Records (ADRs)',
    ],
    references: ['Entregable DoD: Registro ADR & Proporcionalidad', 'Arquitectura Proporcional'],
    backburners: ['Implementación de agentes complejos donde basta una regla determinística'],
  },
  {
    index: '03',
    archetypeId: 'Fase 03 · Semanas 5–6',
    title: 'Supervisión Agéntica en Sandbox',
    actionSteps: [
      'Monitoreo sistemático de agentes en arnés controlado y aislado',
      'Implementación del principio de mínimos privilegios y gobierno de permisos por rol',
      'Tratamiento defensivo de datos confidenciales y activación de protocolos kill-switch de emergencia',
    ],
    references: ['Entregable DoD: Sandbox, Permisos & Kill-Switch', 'Arnés Defensivo'],
    backburners: ['Conexión de agentes con permisos de escritura directa en bases de datos productivas'],
  },
  {
    index: '04',
    archetypeId: 'Fase 04 · Semanas 7–8',
    title: 'Auditoría Adversarial & Gobernanza',
    actionSteps: [
      'Certificación de robustez con el Test Ácido ante perturbaciones y casos borde',
      'Construcción de matriz de modos de fallo, sesgos y alucinaciones críticas',
      'Diseño de compuertas Human-in-the-Loop (HitL) y redacción de memos de adopción directiva',
    ],
    references: ['Entregable DoD: Certificación Test Ácido & Adoption Memo', 'Human-in-the-Loop (HitL)'],
    backburners: ['Automatizaciones autónomas en decisiones críticas sin compuerta humana previa'],
  },
];

/**
 * ActionPlaybookSection: Corporate Training & Habilitation section.
 * Renders the 4-phase In-Company Agentic Supervision Program under ISO 30401.
 */
export function ActionPlaybookSection({
  playbooks = DEFAULT_PLAYBOOKS,
  onOpenIntake,
  className = '',
}: ActionPlaybookSectionProps) {
  return (
    <section
      id="playbooks"
      data-atomic="org-playbooks"
      className={`org-playbooks-section ${className}`.trim()}
      style={{ padding: '6rem 2rem', maxWidth: '1360px', margin: '0 auto' }}
    >
      <div style={{ marginBottom: '3.5rem' }}>
        <SectionIndicator label="Capítulo V · Formación Corporativa & Habilitación In-Company" />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem' }}>
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 400,
                color: 'var(--csuite-ink-primary, #121614)',
                margin: 0,
                letterSpacing: '-0.02em',
              }}
            >
              Capacitación In-Company: Supervisión y Gobierno de Proyectos Agénticos
            </h2>
            <p style={{ color: 'var(--csuite-ink-secondary, #3c4640)', maxWidth: '820px', fontSize: '1rem', lineHeight: 1.6, marginTop: '0.8rem' }}>
              Programa intensivo de 8 semanas (24 horas en vivo) para gerentes de operaciones, product managers y líderes de ingeniería. Desarrollamos el criterio directivo y técnico necesario para auditar, dar seguimiento y gobernar asistentes y sistemas agénticos con compuertas Human-in-the-Loop (HitL).
            </p>
          </div>

          <CSuiteButton variant="primary" onClick={onOpenIntake}>
            Cotizar Capacitación In-Company
          </CSuiteButton>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {playbooks.map((playbook, idx) => (
          <PaperMindTripartite key={idx} {...playbook} />
        ))}
      </div>
    </section>
  );
}
