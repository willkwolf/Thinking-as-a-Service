import { useState } from 'react';
import { useI18n } from '../../hooks/useI18n';
import './AgentTerminal.css';

interface DiagnosticCommand {
  id: string;
  command: string;
  label: string;
  summary: string;
  metrics: { label: string; value: string; status: 'good' | 'warn' | 'danger' }[];
  note: string;
}

export function AgentTerminal() {
  const { locale } = useI18n();
  const [activeCmdId, setActiveCmdId] = useState<string>('audit');
  const [copied, setCopied] = useState<boolean>(false);

  const commands: DiagnosticCommand[] = locale === 'es' ? [
    {
      id: 'audit',
      command: 'cemstwo-audit --depth=8 --silos',
      label: '1. Diagnóstico de Silos',
      summary: 'Inspección de fricción relacional y cuellos de botella organizacionales.',
      metrics: [
        { label: 'Densidad relacional no cartografiada', value: '68.4%', status: 'danger' },
        { label: 'Puntos únicos de fallo (SPOF) en decisiones', value: '4 nodos críticos', status: 'warn' },
        { label: 'EBITDA en riesgo de drenaje anual', value: '10.2% [Warwick/GSI]', status: 'danger' },
        { label: 'Latencia promedio en escalamiento C-Suite', value: '18.4 días hábiles', status: 'warn' },
      ],
      note: 'Recomendación: Aplicar Radiografía de Complejidad (~14 días) para estabilizar topología de decisiones.',
    },
    {
      id: 'entropy',
      command: 'cemstwo-kernel --evaluate=relational-entropy',
      label: '2. Entropía y Atractores',
      summary: 'Cálculo de dispersión sistémica y convergencia de red en las 7 dimensiones CEMSTWO.',
      metrics: [
        { label: 'Coherencia global de red (Coherence Index)', value: '0.41 / 1.00', status: 'danger' },
        { label: 'Deriva caótica de procesos (Entropy Drift)', value: '+0.74 (Desviación Alta)', status: 'danger' },
        { label: 'Atractores estables identificados', value: '2 de 7 dimensiones', status: 'warn' },
        { label: 'Preparación estructural pre-IA', value: 'NO RECOMENDADA (Riesgo Alto)', status: 'danger' },
      ],
      note: 'Recomendación: Podar interdependencias superfluas antes de incorporar modelos generativos.',
    },
    {
      id: 'iso30401',
      command: 'iso30401-verify --governance=knowledge-assets',
      label: '3. Auditoría ISO 30401',
      summary: 'Verificación de trazabilidad ontológica y formalización de conocimiento tácito.',
      metrics: [
        { label: 'Cumplimiento de norma ontológica ISO 30401', value: 'Parcial (28% codificado)', status: 'warn' },
        { label: 'Estructuración Action / Reference / Backburner', value: 'Pendiente de formalizar', status: 'warn' },
        { label: 'Protección de memoria institucional', value: 'Vulnerable a rotación C-Suite', status: 'danger' },
        { label: 'Margen recuperable post-simplificación', value: '+3.8% a +6.5% EBITDA', status: 'good' },
      ],
      note: 'Recomendación: Empaquetar Playbook de Simplificación con alcance cerrado.',
    },
  ] : [
    {
      id: 'audit',
      command: 'cemstwo-audit --depth=8 --silos',
      label: '1. Silo Diagnostic',
      summary: 'Inspection of relational friction and organizational bottlenecks.',
      metrics: [
        { label: 'Unmapped relational density', value: '68.4%', status: 'danger' },
        { label: 'Single points of decision failure (SPOF)', value: '4 critical nodes', status: 'warn' },
        { label: 'Annual EBITDA at risk of drainage', value: '10.2% [Warwick/GSI]', status: 'danger' },
        { label: 'Average latency in C-Suite escalation', value: '18.4 business days', status: 'warn' },
      ],
      note: 'Recommendation: Execute Complexity Radiography (~14 days) to stabilize decision topology.',
    },
    {
      id: 'entropy',
      command: 'cemstwo-kernel --evaluate=relational-entropy',
      label: '2. Entropy & Attractors',
      summary: 'Calculation of systemic dispersion and network convergence across the 7 CEMSTWO dimensions.',
      metrics: [
        { label: 'Global network coherence (Coherence Index)', value: '0.41 / 1.00', status: 'danger' },
        { label: 'Process chaotic drift (Entropy Drift)', value: '+0.74 (High Deviation)', status: 'danger' },
        { label: 'Identified stable attractors', value: '2 of 7 dimensions', status: 'warn' },
        { label: 'Pre-AI structural readiness', value: 'NOT RECOMMENDED (High Risk)', status: 'danger' },
      ],
      note: 'Recommendation: Prune superfluous interdependencies before onboarding generative models.',
    },
    {
      id: 'iso30401',
      command: 'iso30401-verify --governance=knowledge-assets',
      label: '3. ISO 30401 Audit',
      summary: 'Verification of ontological traceability and formalization of tacit knowledge.',
      metrics: [
        { label: 'ISO 30401 knowledge standard compliance', value: 'Partial (28% codified)', status: 'warn' },
        { label: 'Action / Reference / Backburner structuring', value: 'Pending formalization', status: 'warn' },
        { label: 'Institutional memory protection', value: 'Vulnerable to C-Suite turnover', status: 'danger' },
        { label: 'Recoverable margin post-simplification', value: '+3.8% to +6.5% EBITDA', status: 'good' },
      ],
      note: 'Recommendation: Package closed-scope Simplification Playbook.',
    },
  ];

  const current = commands.find((c) => c.id === activeCmdId) || commands[0];

  const handleCopy = () => {
    const textToCopy = `$ ${current.command}\n# ${current.summary}\n${current.metrics
      .map((m) => `${m.label}: ${m.value}`)
      .join('\n')}\n# ${current.note}`;
    navigator.clipboard?.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="agent-terminal" role="region" aria-label="Terminal de Telemetría y Diagnóstico de Complejidad">
      <header className="agent-terminal__header">
        <div className="agent-terminal__dots" aria-hidden="true">
          <span className="agent-terminal__dot agent-terminal__dot--red" />
          <span className="agent-terminal__dot agent-terminal__dot--yellow" />
          <span className="agent-terminal__dot agent-terminal__dot--green" />
        </div>
        <span className="agent-terminal__title">
          {locale === 'es' ? 'TELEMETRÍA AGÉNTICA // NÚCLEO CEMSTWO v2.6.4' : 'AGENT TELEMETRY // CEMSTWO KERNEL v2.6.4'}
        </span>
        <div className="agent-terminal__status">
          <span className="agent-terminal__status-pulse" />
          <span>{locale === 'es' ? 'ONLINE · 14ms' : 'ONLINE · 14ms'}</span>
        </div>
      </header>

      <div className="agent-terminal__toolbar" role="tablist" aria-label="Comandos de telemetría">
        {commands.map((cmd) => (
          <button
            key={cmd.id}
            type="button"
            role="tab"
            aria-selected={activeCmdId === cmd.id}
            className={`agent-terminal__cmd-btn ${activeCmdId === cmd.id ? 'agent-terminal__cmd-btn--active' : ''}`}
            onClick={() => setActiveCmdId(cmd.id)}
          >
            <span>$</span>
            <span>{cmd.label}</span>
          </button>
        ))}
      </div>

      <div className="agent-terminal__body">
        <div className="agent-terminal__line">
          <span className="agent-terminal__prompt" aria-hidden="true">taas-telemetry@c-suite:~$</span>
          <span className="agent-terminal__cmd-text">{current.command}</span>
        </div>
        <p style={{ color: '#9ca3af', margin: '0.4rem 0 1rem', fontSize: '0.78rem' }}>
          › {current.summary}
        </p>

        <div className="agent-terminal__output" role="status" aria-live="polite">
          {current.metrics.map((m, idx) => (
            <div key={idx} className="agent-terminal__output-row">
              <span className="agent-terminal__metric-label">{m.label}</span>
              <span className={`agent-terminal__metric-value agent-terminal__metric-value--${m.status}`}>
                {m.value}
              </span>
            </div>
          ))}
        </div>

        <p style={{ color: '#d97706', marginTop: '1.1rem', fontSize: '0.78rem', borderLeft: '2px solid #b08d3e', paddingLeft: '0.6rem' }}>
          {current.note}
        </p>
      </div>

      <footer className="agent-terminal__footer">
        <span>{locale === 'es' ? 'Protocolo: W3C BiDi / CEMSTWO 7-D Vector' : 'Protocol: W3C BiDi / CEMSTWO 7-D Vector'}</span>
        <button
          type="button"
          className="agent-terminal__copy-btn"
          onClick={handleCopy}
          aria-label={copied ? (locale === 'es' ? 'Copiado' : 'Copied') : (locale === 'es' ? 'Copiar telemetría' : 'Copy telemetry')}
        >
          {copied ? (locale === 'es' ? '✓ Copiado' : '✓ Copied') : (locale === 'es' ? 'Copiar salida' : 'Copy output')}
        </button>
      </footer>
    </div>
  );
}
