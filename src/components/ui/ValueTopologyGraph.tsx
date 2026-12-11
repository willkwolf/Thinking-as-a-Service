import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import type { SiteContent } from '../../content/site';
import './ValueTopologyGraph.css';

type TopologyContent = SiteContent['hero']['topology'];

interface ValueTopologyGraphProps {
  topology: TopologyContent;
}

interface NoiseNode extends d3.SimulationNodeDatum {
  id: number;
  x: number;
  y: number;
  r: number;
  amp: number;
  speed: number;
  phase: number;
  danger: boolean;
}

interface NoiseLink extends d3.SimulationLinkDatum<NoiseNode> {
  source: NoiseNode;
  target: NoiseNode;
  dashed: boolean;
}

interface SignalNode {
  x: number;
  y: number;
  r: number;
  phase: number;
}

const NOISE_NODES: Array<Omit<NoiseNode, 'id'>> = [
  { x: 62, y: 70, r: 2.4, amp: 0.18, speed: 0.8, phase: 0.2, danger: false },
  { x: 96, y: 46, r: 3.1, amp: 0.22, speed: 0.65, phase: 1.4, danger: false },
  { x: 82, y: 118, r: 2.2, amp: 0.2, speed: 0.95, phase: 2.1, danger: false },
  { x: 124, y: 82, r: 3.6, amp: 0.26, speed: 0.72, phase: 3.4, danger: false },
  { x: 138, y: 132, r: 2.8, amp: 0.22, speed: 0.85, phase: 4.2, danger: false },
  { x: 108, y: 172, r: 2.5, amp: 0.18, speed: 1.05, phase: 5.1, danger: false },
  { x: 168, y: 60, r: 3.2, amp: 0.2, speed: 0.7, phase: 0.9, danger: false },
  { x: 184, y: 104, r: 4.6, amp: 0.34, speed: 0.9, phase: 2.7, danger: true },
  { x: 160, y: 168, r: 3.1, amp: 0.24, speed: 0.78, phase: 3.9, danger: false },
  { x: 216, y: 76, r: 2.9, amp: 0.22, speed: 0.88, phase: 1.8, danger: false },
  { x: 230, y: 132, r: 5.2, amp: 0.38, speed: 0.68, phase: 4.7, danger: true },
  { x: 210, y: 188, r: 3.8, amp: 0.3, speed: 0.96, phase: 5.6, danger: true },
];

const NOISE_LINKS: Array<[number, number, boolean?]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 3],
  [2, 3],
  [2, 4, true],
  [2, 5],
  [3, 4],
  [4, 5],
  [3, 6],
  [4, 7],
  [5, 8],
  [6, 7],
  [6, 9],
  [7, 9],
  [7, 10, true],
  [8, 10],
  [8, 11],
  [9, 10],
  [10, 11],
  [4, 8],
  [1, 6, true],
];

const SIGNAL_NODES: SignalNode[] = [
  { x: 320, y: 150, r: 3.6, phase: 0 },
  { x: 390, y: 132, r: 2.5, phase: 1.2 },
  { x: 462, y: 106, r: 3.2, phase: 2.4 },
  { x: 532, y: 80, r: 2.7, phase: 3.1 },
  { x: 600, y: 52, r: 5.4, phase: 4 },
];

const SIGNAL_PATH =
  'M 320 150 C 372 148 408 120 462 106 C 512 94 552 66 600 52';
const VALUE_STAR =
  '600,28 602.2,33.2 608,33.8 603.6,37.6 604.8,43.4 600,40.2 595.2,43.4 596.4,37.6 592,33.8 597.8,33.2';

const THRESHOLD_X = 320;

function readToken(name: string, fallback: string): string {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return value || fallback;
}

function renderTopology(host: HTMLDivElement): () => void {
  host.replaceChildren();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const compactViewport = !window.matchMedia('(min-width: 1024px)').matches;
  const animate = !reducedMotion && !compactViewport;

  host.dataset.motion = animate ? 'animated' : 'static';

  const colors = {
    ink: readToken('--ink', '#121614'),
    muted: readToken('--muted', '#525c56'),
    line: readToken('--line-strong', '#163c26'),
    signal: readToken('--signal', '#163c26'),
    blueprint: readToken('--blueprint', '#b08d3e'),
    amber: readToken('--amber', '#94691e'),
    danger: readToken('--danger', '#9a2815'),
  };

  const svg = d3
    .select(host)
    .append('svg')
    .attr('viewBox', '0 0 640 300')
    .attr('preserveAspectRatio', 'xMidYMid meet')
    .attr('role', 'presentation')
    .attr('aria-hidden', 'true')
    .attr('focusable', 'false');

  const defs = svg.append('defs');
  const glow = defs
    .append('filter')
    .attr('id', 'value-topology-glow')
    .attr('x', '-40%')
    .attr('y', '-40%')
    .attr('width', '180%')
    .attr('height', '180%');

  glow
    .append('feDropShadow')
    .attr('dx', 0)
    .attr('dy', 0)
    .attr('stdDeviation', 3)
    .attr('flood-color', colors.blueprint)
    .attr('flood-opacity', 0.32);

  const nodes: NoiseNode[] = NOISE_NODES.map((node, index) => ({
    ...node,
    id: index,
  }));

  const links: NoiseLink[] = NOISE_LINKS.map(([source, target, dashed]) => ({
    source: nodes[source],
    target: nodes[target],
    dashed: Boolean(dashed),
  }));

  const linkGroup = svg.append('g').attr('class', 'value-topology__links');
  const linkSelection = linkGroup
    .selectAll<SVGLineElement, NoiseLink>('line')
    .data(links)
    .enter()
    .append('line')
    .attr('class', 'value-topology__link')
    .attr('stroke', colors.line)
    .attr('stroke-width', 0.9)
    .attr('stroke-dasharray', (link) => (link.dashed ? '3 4' : null))
    .attr('x1', (link) => link.source.x ?? 0)
    .attr('y1', (link) => link.source.y ?? 0)
    .attr('x2', (link) => link.target.x ?? 0)
    .attr('y2', (link) => link.target.y ?? 0);

  const noiseGroup = svg.append('g').attr('class', 'value-topology__noise');
  const noiseSelection = noiseGroup
    .selectAll<SVGCircleElement, NoiseNode>('circle')
    .data(nodes)
    .enter()
    .append('circle')
    .attr('class', 'value-topology__noise-node')
    .attr('cx', (node) => node.x)
    .attr('cy', (node) => node.y)
    .attr('r', (node) => node.r)
    .attr('fill', (node) => (node.danger ? colors.danger : colors.muted))
    .attr('fill-opacity', (node) => (node.danger ? 0.82 : 0.6));

  const thresholdGroup = svg.append('g').attr('class', 'value-topology__threshold');
  thresholdGroup
    .append('rect')
    .attr('x', THRESHOLD_X - 10)
    .attr('y', 22)
    .attr('width', 20)
    .attr('height', 216)
    .attr('rx', 10)
    .attr('fill', colors.blueprint)
    .attr('fill-opacity', 0.1)
    .attr('filter', 'url(#value-topology-glow)');

  thresholdGroup
    .append('line')
    .attr('x1', THRESHOLD_X)
    .attr('y1', 18)
    .attr('x2', THRESHOLD_X)
    .attr('y2', 232)
    .attr('stroke', colors.blueprint)
    .attr('stroke-width', 2.4)
    .attr('stroke-linecap', 'round');

  thresholdGroup
    .append('polygon')
    .attr('points', `${THRESHOLD_X},8 ${THRESHOLD_X + 5},22 ${THRESHOLD_X - 5},22`)
    .attr('fill', colors.blueprint);

  thresholdGroup
    .append('line')
    .attr('x1', THRESHOLD_X - 13)
    .attr('y1', 212)
    .attr('x2', THRESHOLD_X + 13)
    .attr('y2', 212)
    .attr('stroke', colors.blueprint)
    .attr('stroke-width', 2.4)
    .attr('stroke-linecap', 'round');

  thresholdGroup
    .append('line')
    .attr('x1', THRESHOLD_X)
    .attr('y1', 212)
    .attr('x2', THRESHOLD_X)
    .attr('y2', 230)
    .attr('stroke', colors.blueprint)
    .attr('stroke-width', 2.4);

  thresholdGroup
    .append('circle')
    .attr('cx', THRESHOLD_X)
    .attr('cy', 234)
    .attr('r', 3)
    .attr('fill', colors.blueprint);

  const signalPath = svg
    .append('path')
    .attr('class', 'value-topology__signal-path')
    .attr('d', SIGNAL_PATH)
    .attr('fill', 'none')
    .attr('stroke', colors.signal)
    .attr('stroke-width', 2.6)
    .attr('stroke-linecap', 'round');

  const signalGroup = svg.append('g').attr('class', 'value-topology__signal');
  const signalSelection = signalGroup
    .selectAll<SVGCircleElement, SignalNode>('circle')
    .data(SIGNAL_NODES)
    .enter()
    .append('circle')
    .attr('cx', (node) => node.x)
    .attr('cy', (node) => node.y)
    .attr('r', (node) => node.r)
    .attr('fill', (_node, index) => {
      if (index === 0) return colors.blueprint;
      if (index === SIGNAL_NODES.length - 1) return colors.amber;
      return colors.signal;
    });

  signalGroup
    .append('polygon')
    .attr('points', VALUE_STAR)
    .attr('fill', colors.amber);

  const signalPulse = signalGroup
    .append('circle')
    .attr('class', 'value-topology__signal-pulse')
    .attr('r', 2.3)
    .attr('fill', colors.amber)
    .attr('opacity', animate ? 0.9 : 0);

  if (!animate) {
    host.dataset.running = 'false';
    return () => {
      host.replaceChildren();
      host.removeAttribute('data-running');
    };
  }

  const simulation = d3
    .forceSimulation<NoiseNode>(nodes)
    .force(
      'link',
      d3
        .forceLink<NoiseNode, NoiseLink>(links)
        .id((node) => node.id)
        .distance((link) => 42 + ((link.source.id + link.target.id) % 4) * 9)
        .strength(0.2),
    )
    .force('charge', d3.forceManyBody<NoiseNode>().strength(-11))
    .force(
      'collide',
      d3.forceCollide<NoiseNode>().radius((node) => node.r + 6).strength(0.75),
    )
    .force(
      'x',
      d3
        .forceX<NoiseNode>(() => 148 + Math.sin((performance.now() / 1000) * 0.55) * 18)
        .strength(0.045),
    )
    .force('y', d3.forceY<NoiseNode>(132).strength(0.04))
    .alphaDecay(0.02)
    .alphaTarget(0.085)
    .velocityDecay(0.36);

  const thresholdForce = (alpha: number) => {
    for (const node of nodes) {
      const gap = (node.x ?? 0) - (THRESHOLD_X - 34);
      if (gap > 0) {
        node.vx = (node.vx ?? 0) - gap * 0.09 * alpha;
      }
    }
  };
  simulation.force('threshold', thresholdForce);

  const pathElement = signalPath.node();
  const pathLength = pathElement ? pathElement.getTotalLength() : 0;

  simulation.on('tick', () => {
    const time = performance.now() / 1000;

    linkSelection
      .attr('x1', (link) => link.source.x ?? 0)
      .attr('y1', (link) => link.source.y ?? 0)
      .attr('x2', (link) => link.target.x ?? 0)
      .attr('y2', (link) => link.target.y ?? 0);

    noiseSelection
      .attr('cx', (node) => {
        node.x = Math.max(24, Math.min(THRESHOLD_X - 30, node.x ?? 24));
        return node.x;
      })
      .attr('cy', (node) => {
        node.y = Math.max(26, Math.min(234, node.y ?? 26));
        return node.y;
      })
      .attr('r', (node) => {
        const pulse = 1 + node.amp * Math.sin(time * node.speed + node.phase);
        return Math.max(1.3, node.r * pulse);
      });

    signalSelection.attr('r', (node) => {
      const pulse = 1 + 0.05 * Math.sin(time * 0.8 + node.phase);
      return node.r * pulse;
    });

    if (pathElement && pathLength > 0) {
      const progress = (time * 0.075) % 1;
      const point = pathElement.getPointAtLength(pathLength * progress);
      signalPulse
        .attr('cx', point.x)
        .attr('cy', point.y)
        .attr('opacity', Math.sin(Math.PI * progress) * 0.85 + 0.12);
    }
  });

  const setRunning = (running: boolean) => {
    if (running) {
      host.dataset.running = 'true';
      simulation.alphaTarget(0.085).restart();
    } else {
      host.dataset.running = 'false';
      simulation.stop();
    }
  };

  let inViewport = true;
  let pageVisible = !document.hidden;

  const observer = new IntersectionObserver(
    ([entry]) => {
      inViewport = entry.isIntersecting;
      setRunning(inViewport && pageVisible);
    },
    { threshold: 0.05 },
  );
  observer.observe(host);

  const onVisibilityChange = () => {
    pageVisible = !document.hidden;
    setRunning(inViewport && pageVisible);
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  host.dataset.running = 'true';

  return () => {
    simulation.stop();
    simulation.on('tick', null);
    observer.disconnect();
    document.removeEventListener('visibilitychange', onVisibilityChange);
    host.replaceChildren();
    host.removeAttribute('data-running');
  };
}

export function ValueTopologyGraph({ topology }: ValueTopologyGraphProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = stageRef.current;
    if (!host) return;

    let cleanup: (() => void) | null = null;

    const rebuild = () => {
      cleanup?.();
      cleanup = renderTopology(host);
    };

    rebuild();

    const wideViewport = window.matchMedia('(min-width: 1024px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    wideViewport.addEventListener('change', rebuild);
    reducedMotion.addEventListener('change', rebuild);

    return () => {
      wideViewport.removeEventListener('change', rebuild);
      reducedMotion.removeEventListener('change', rebuild);
      cleanup?.();
    };
  }, []);

  return (
    <div className="value-topology">
      <div className="value-topology__header">
        <span className="value-topology__badge">{topology.badge}</span>
        <span className="value-topology__telemetry">{topology.telemetry}</span>
      </div>

      <div
        ref={stageRef}
        className="value-topology__stage"
        data-motion="static"
        role="img"
        aria-label={topology.ariaLabel}
      />

      <ul className="value-topology__legend" aria-label={topology.badge}>
        {topology.stages.map((stage) => (
          <li
            key={stage.id}
            className={`value-topology__legend-item value-topology__legend-item--${stage.id}`}
          >
            <span className="value-topology__legend-overline">{stage.overline}</span>
            <span className="value-topology__legend-label">{stage.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
