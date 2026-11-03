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
    archetypeId: 'Filtro Anti-Desperdicio',
    title: 'Auditoría Previa a Inversiones en Inteligencia Artificial',
    actionSteps: [
      'Pausar adquisiciones de licencias masivas hasta auditar la red de decisiones',
      'Identificar interfaces rotas y retrabajos crónicos entre áreas operativas',
      'Establecer umbrales de valor mínimo requerido por flujo automatizado',
    ],
    references: ['ISO 30401:2018 §4.4', 'BCG/MIT AI Value Index', 'CEMSTWO Layer T-M'],
    backburners: ['Implementación de copilotos departamentales sin caso de negocio validado'],
  },
  {
    index: '02',
    archetypeId: 'Radiografía Topológica',
    title: 'Mapeo de la Estructura Real e Interdependencias Ocultas',
    actionSteps: [
      'Ejecutar análisis de redes organizacionales (ONA) en las 7 dimensiones CEMSTWO',
      'Descubrir cuellos de botella de decisión y personas-nodo sobrecargadas',
      'Contrastar el organigrama prescrito con los flujos reales de comunicación',
    ],
    references: ['SNA Mathematical Graph Theory', 'Warwick Complexity Metric GSI', 'ISO 30401 §8.1'],
    backburners: ['Reestructuraciones generales de personal sin mapa topológico'],
  },
  {
    index: '03',
    archetypeId: 'Poda y Simplificación',
    title: 'Eliminación Quirúrgica de Complejidad Mala y Procesos Zombi',
    actionSteps: [
      'Disolver comités y reuniones de coordinación redundantes con bajo impacto',
      'Descongestionar rutas críticas de decisión delegando a los nodos periféricos',
      'Formalizar conocimiento tácito crítico en ontologías estructuradas',
    ],
    references: ['Simplicity Index Matrix', 'Enterprise Knowledge Architecture', 'ISO 30401 §7.2'],
    backburners: ['Creación de nuevos comités para supervisar comités existentes'],
  },
];

/**
 * ActionPlaybookSection: Tripartite Action PaperMind deliverables section.
 * Renders bounded action steps, references and backburners under ISO 30401.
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
        <SectionIndicator label="Capítulo V · Entregables Action PaperMind" />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem' }}>
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 400,
                color: 'var(--ink-light, #f7f6f2)',
                margin: 0,
                letterSpacing: '-0.02em',
              }}
            >
              Playbooks de Poda y Gobierno Ontológico
            </h2>
            <p style={{ color: 'rgba(247, 246, 242, 0.7)', maxWidth: '680px', fontSize: '1rem', lineHeight: 1.6, marginTop: '0.8rem' }}>
              Entregables accionables con límites explícitos: pasos de acción en verbos infinitivos, referencias epistemológicas auditables e iniciativas conscientemente puestas en reserva.
            </p>
          </div>

          <CSuiteButton variant="outline" onClick={onOpenIntake}>
            Solicitar Muestra de Entregable
          </CSuiteButton>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
        {playbooks.map((playbook, idx) => (
          <PaperMindTripartite key={idx} {...playbook} />
        ))}
      </div>
    </section>
  );
}
