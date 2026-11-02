import { useI18n } from '../../hooks/useI18n';
import { CemstwoGraph } from '../ui/CemstwoGraph';
import { ParallaxAttractorCanvas } from '../ui/ParallaxAttractorCanvas';
import { Reveal } from '../ui/Reveal';

export function CemstwoLayer() {
  const { content, locale } = useI18n();
  const { cemstwo } = content.complexity;

  return (
    <section id="iceberg-cemstwo" className="layer layer--cemstwo" aria-labelledby="cemstwo-title">
      <div className="content-wrapper">
        <Reveal>
          <p className="eyebrow">{cemstwo.eyebrow}</p>
          <h2 id="cemstwo-title">{cemstwo.title}</h2>
          <p className="lead">{cemstwo.lead}</p>
        </Reveal>

        {/* Option Peppermint Parallax Attractor Simulation */}
        <div style={{ marginTop: '3rem' }}>
          <Reveal delay={0.1}>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <span className="eyebrow" style={{ color: '#da840a' }}>
                {locale === 'es' ? 'FÍSICA DE SISTEMAS ADAPTATIVOS COMPLEJOS' : 'COMPLEX ADAPTIVE SYSTEMS PHYSICS'}
              </span>
              <h3 style={{ fontFamily: 'var(--font-display, serif)', fontSize: '1.75rem', marginTop: '0.25rem' }}>
                {locale === 'es'
                  ? 'Simulador de Atractores y Deriva de Red (Efecto Parallax)'
                  : 'Attractor Field & Network Drift Simulator (Parallax Effect)'}
              </h3>
            </div>
            <ParallaxAttractorCanvas />
          </Reveal>
        </div>

        {/* D3 CEMSTWO 7-D Graph Wheel */}
        <div style={{ marginBlock: '3rem' }}>
          <CemstwoGraph />
        </div>
      </div>
    </section>
  );
}
