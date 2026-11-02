import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { useI18n } from '../../hooks/useI18n';
import { Reveal } from './Reveal';
import './CemstwoGraph.css';

const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  C: { x: 50, y: 12 },
  E: { x: 74.25, y: 26 },
  M: { x: 74.25, y: 54 },
  S: { x: 50, y: 68 },
  W: { x: 25.75, y: 54 },
  O: { x: 25.75, y: 26 },
  T: { x: 50, y: 40 },
};

const EDGES: [string, string][] = [
  // Star connections (Center T to others)
  ['C', 'T'],
  ['E', 'T'],
  ['M', 'T'],
  ['S', 'T'],
  ['W', 'T'],
  ['O', 'T'],
  // Ring connections (Wheel outer boundary)
  ['C', 'E'],
  ['E', 'M'],
  ['M', 'S'],
  ['S', 'W'],
  ['W', 'O'],
  ['O', 'C'],
];

export function CemstwoGraph() {
  const { content, locale } = useI18n();
  const { cemstwo } = content.complexity;
  const { ui } = content;
  const [selectedId, setSelectedId] = useState<'C' | 'E' | 'M' | 'S' | 'T' | 'W' | 'O'>('T');
  const svgRef = useRef<SVGSVGElement>(null);

  // Find currently active node details
  const activeNode = cemstwo.nodes.find((n) => n.id === selectedId) || cemstwo.nodes[4]; // Default to T (index 4)

  // EFFECT 1: Initialize static graph structure ONCE on language/content mount
  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // 1. Add Soft Gold Shadow Filter in Defs
    const defs = svg.append('defs');
    const glowFilter = defs
      .append('filter')
      .attr('id', 'node-shadow')
      .attr('x', '-30%')
      .attr('y', '-30%')
      .attr('width', '160%')
      .attr('height', '160%');

    glowFilter
      .append('feDropShadow')
      .attr('dx', '0')
      .attr('dy', '1')
      .attr('stdDeviation', '1')
      .attr('flood-color', '#b08d3e')
      .attr('flood-opacity', '0.22');

    // 2. Draw Edges (Lines) with initial default classes
    const edgeGroup = svg.append('g').attr('class', 'cemstwo-graph__edges');

    edgeGroup
      .selectAll('line')
      .data(EDGES)
      .enter()
      .append('line')
      .attr('x1', (d) => NODE_POSITIONS[d[0]].x)
      .attr('y1', (d) => NODE_POSITIONS[d[0]].y)
      .attr('x2', (d) => NODE_POSITIONS[d[1]].x)
      .attr('y2', (d) => NODE_POSITIONS[d[1]].y)
      .attr('class', 'cemstwo-graph__edge');

    // 3. Draw Nodes Group
    const nodeGroup = svg.append('g').attr('class', 'cemstwo-graph__nodes');

    const nodesData = Object.entries(NODE_POSITIONS).map(([id, pos]) => ({
      id: id as 'C' | 'E' | 'M' | 'S' | 'T' | 'W' | 'O',
      ...pos,
    }));

    const nodes = nodeGroup
      .selectAll('g')
      .data(nodesData)
      .enter()
      .append('g')
      .attr('class', 'cemstwo-graph__node-group')
      .attr('tabindex', '0')
      .attr('role', 'button')
      .attr('aria-label', (d) => {
        const details = cemstwo.nodes.find((n) => n.id === d.id);
        return `${d.id}: ${details?.label || ''}`;
      })
      .style('outline', 'none')
      .on('mouseover focusin', function (_event, d) {
        setSelectedId(d.id);
      })
      .on('click touchstart', function (event, d) {
        event.preventDefault();
        setSelectedId(d.id);
      })
      .on('keydown', function (event, d) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setSelectedId(d.id);
        }
      });

    // Append outer structural circle for nodes
    nodes
      .append('circle')
      .attr('cx', (d) => d.x)
      .attr('cy', (d) => d.y)
      .attr('r', 5)
      .attr('class', 'cemstwo-graph__node')
      .style('transition', 'r 0.25s cubic-bezier(0.4, 0, 0.2, 1), fill 0.25s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.25s cubic-bezier(0.4, 0, 0.2, 1), stroke-width 0.25s cubic-bezier(0.4, 0, 0.2, 1)');

    // Append text letter label
    nodes
      .append('text')
      .attr('x', (d) => d.x)
      .attr('y', (d) => d.y + 0.3)
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .attr('class', 'cemstwo-graph__label')
      .text((d) => d.id)
      .style('transition', 'fill 0.25s cubic-bezier(0.4, 0, 0.2, 1), font-size 0.25s cubic-bezier(0.4, 0, 0.2, 1)');

  }, [cemstwo]);

  // EFFECT 2: Defensive & fluid state updates on selectedId change WITHOUT destroying DOM elements under cursor
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);

    // Update active class on node groups
    svg.selectAll<SVGGElement, { id: string }>('.cemstwo-graph__node-group')
      .classed('cemstwo-graph__node-group--active', (d) => d.id === selectedId);

    // Update active attributes and filter on circles
    svg.selectAll<SVGCircleElement, { id: string }>('.cemstwo-graph__node')
      .classed('cemstwo-graph__node--active', (d) => d.id === selectedId)
      .attr('r', (d) => (d.id === selectedId ? 6.5 : 5))
      .style('filter', (d) => (d.id === selectedId ? 'url(#node-shadow)' : 'none'));

    // Update active classes on text labels
    svg.selectAll<SVGTextElement, { id: string }>('.cemstwo-graph__label')
      .classed('cemstwo-graph__label--active', (d) => d.id === selectedId);

    // Update active class on edges (lines) connecting to selected node
    svg.selectAll<SVGLineElement, [string, string]>('.cemstwo-graph__edge')
      .classed('cemstwo-graph__edge--active', (d) => d[0] === selectedId || d[1] === selectedId);

  }, [selectedId]);

  return (
    <Reveal delay={0.15}>
      <div className="cemstwo-section panel">
        {/* Telemetry HUD Bar inspired by Option Peppermint */}
        <div className="cemstwo-telemetry-hud" role="status" aria-label="Telemetría de Red Sistémica CEMSTWO">
          <div className="cemstwo-telemetry-hud__item">
            <span className="cemstwo-telemetry-hud__label">
              {locale === 'es' ? 'ÍNDICE DE COHERENCIA' : 'COHERENCE INDEX'}
            </span>
            <strong className="cemstwo-telemetry-hud__value">94.2% [EQUILIBRIUM]</strong>
          </div>
          <div className="cemstwo-telemetry-hud__item">
            <span className="cemstwo-telemetry-hud__label">
              {locale === 'es' ? 'DERIVA DE ENTROPÍA' : 'ENTROPY DRIFT'}
            </span>
            <strong className="cemstwo-telemetry-hud__value">-0.18 Δ [ESTABLE]</strong>
          </div>
          <div className="cemstwo-telemetry-hud__item">
            <span className="cemstwo-telemetry-hud__label">
              {locale === 'es' ? 'ATRACTORES ACTIVOS' : 'ACTIVE ATTRACTORS'}
            </span>
            <strong className="cemstwo-telemetry-hud__value">7/7 DIMENSIONES</strong>
          </div>
          <div className="cemstwo-telemetry-hud__item">
            <span className="cemstwo-telemetry-hud__label">
              {locale === 'es' ? 'NÚCLEO ONTOLÓGICO' : 'ONTOLOGICAL KERNEL'}
            </span>
            <strong className="cemstwo-telemetry-hud__value">ISO 30401 COMPLIANT</strong>
          </div>
        </div>

        <div className="cemstwo-grid">
          {/* Left Column: Interactive D3 Graph */}
          <div className="cemstwo-graph__visualization">
            <svg
              ref={svgRef}
              viewBox="0 0 100 80"
              className="cemstwo-graph__svg"
              preserveAspectRatio="xMidYMid meet"
            />
            <div className="cemstwo-graph__presets" role="toolbar" aria-label="Escenarios de diagnóstico de red">
              <span className="cemstwo-presets__label">
                {locale === 'es' ? 'DIMENSIONES SISTÉMICAS:' : 'SYSTEMIC DIMENSIONS:'}
              </span>
              <div className="cemstwo-presets__chips">
                {cemstwo.nodes.map((node) => {
                  const isNodeActive = node.id === selectedId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`cemstwo-preset-chip ${isNodeActive ? 'cemstwo-preset-chip--active' : ''}`}
                      onClick={() => setSelectedId(node.id)}
                      aria-pressed={isNodeActive}
                      title={`${node.id}: ${node.label}`}
                    >
                      <span className="cemstwo-preset-chip__letter">{node.id}</span>
                      <span className="cemstwo-preset-chip__name">{node.shortLabel || node.label.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="cemstwo-graph__instruction">
              {ui.graphInstruction}
            </p>
          </div>

          {/* Right Column: Sleek detail card */}
          <div className="cemstwo-graph__detail" aria-live="polite">
            <header className="cemstwo-detail__header">
              <span className="cemstwo-detail__letter">{activeNode.id}</span>
              <div className="cemstwo-detail__title-group">
                <span className="cemstwo-detail__eyebrow">{ui.currentNode}</span>
                <h3>{activeNode.label}</h3>
              </div>
            </header>

            <div className="cemstwo-detail__body">
              <div className="cemstwo-detail__question-box">
                <span className="cemstwo-detail__tag">
                  {locale === 'es' ? 'PREGUNTA RECTORA' : 'GUIDING QUESTION'}
                </span>
                <p className="cemstwo-detail__question">{activeNode.question}</p>
              </div>
              <p className="cemstwo-detail__summary">{activeNode.summary}</p>

              <div className="cemstwo-detail__takeaway">
                <span className="cemstwo-takeaway__badge">
                  {locale === 'es' ? 'VALOR EN LA RADIOGRAFÍA (14 DÍAS)' : 'SNAPSHOT VALUE (14 DAYS)'}
                </span>
                <p className="cemstwo-takeaway__text">
                  {locale === 'es'
                    ? 'Identificación de dependencias invisibles y cuellos de botella que congestionan esta dimensión antes de inyectar automatización con IA.'
                    : 'Mapping invisible dependencies and bottlenecks congesting this dimension before deploying AI automation.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
