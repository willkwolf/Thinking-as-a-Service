import { useEffect, useRef, useState, useCallback } from 'react';
import './ParallaxAttractorCanvas.css';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  originX: number;
  originY: number;
  color: string;
  size: number;
  angle: number;
  radius: number;
  speed: number;
}

export type AttractorMode = 'equilibrium' | 'drift' | 'bifurcation';

export function ParallaxAttractorCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<AttractorMode>('equilibrium');
  const [stats, setStats] = useState({
    density: 1840,
    coherence: '96.4%',
    drift: '-0.14 Δ',
    bifurcation: '1.8%',
  });

  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const scrollOffsetRef = useRef(0);
  const animFrameIdRef = useRef<number>(0);

  // Switch modes and update mathematical parameters
  const handleModeChange = useCallback((newMode: AttractorMode) => {
    setMode(newMode);
    if (newMode === 'equilibrium') {
      setStats({
        density: 1840,
        coherence: '96.4%',
        drift: '-0.14 Δ',
        bifurcation: '1.8%',
      });
    } else if (newMode === 'drift') {
      setStats({
        density: 2420,
        coherence: '78.2%',
        drift: '+0.48 Δ',
        bifurcation: '14.2%',
      });
    } else {
      setStats({
        density: 3100,
        coherence: '41.0%',
        drift: '+1.12 Δ',
        bifurcation: '68.5%',
      });
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 900);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 580);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Parallax scroll listener
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate normalized vertical parallax delta
      scrollOffsetRef.current = (window.innerHeight / 2 - (rect.top + rect.height / 2)) * 0.25;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Mouse listener inside container
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Generate Clifford / Orbit particles
    const particleCount = mode === 'bifurcation' ? 420 : mode === 'drift' ? 320 : 260;
    const particles: Particle[] = [];
    const colors = ['rgba(218, 132, 10, 0.85)', 'rgba(255, 244, 176, 0.75)', 'rgba(255, 255, 255, 0.65)', 'rgba(112, 98, 107, 0.55)'];

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 * 4;
      const radius = 60 + Math.random() * 220;
      particles.push({
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        originX: width / 2,
        originY: height / 2,
        color: colors[i % colors.length],
        size: Math.random() * 2.2 + 0.8,
        angle,
        radius,
        speed: (Math.random() * 0.008 + 0.003) * (i % 2 === 0 ? 1 : -1),
      });
    }

    let globalTime = 0;

    const render = () => {
      globalTime += 0.012;
      ctx.fillStyle = 'rgba(10, 12, 11, 0.22)';
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2 + scrollOffsetRef.current * 0.4; // Parallax translation

      // Draw mathematical attractor orbits
      ctx.lineWidth = 0.5;
      for (let r = 80; r <= 220; r += 70) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(218, 132, 10, 0.06)';
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw connecting lines between close particles
      for (let i = 0; i < particles.length; i += 4) {
        for (let j = i + 1; j < particles.length; j += 4) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 55) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(218, 132, 10, ${0.12 * (1 - dist / 55)})`;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Update and render particles
      particles.forEach((p, idx) => {
        // Orbit motion
        p.angle += p.speed;
        let targetX = centerX + Math.cos(p.angle + globalTime * 0.2) * (p.radius + Math.sin(globalTime + idx) * 15);
        let targetY = centerY + Math.sin(p.angle * 1.5 + globalTime * 0.1) * (p.radius * 0.65);

        // Mouse gravity pull
        if (mouseRef.current.active) {
          const mdx = mouseRef.current.x - p.x;
          const mdy = mouseRef.current.y - p.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < 180) {
            const force = (1 - mdist / 180) * 8;
            targetX += (mdx / mdist) * force * 12;
            targetY += (mdy / mdist) * force * 12;
          }
        }

        // Smooth convergence
        p.x += (targetX - p.x) * 0.06;
        p.y += (targetY - p.y) * 0.06;

        // Render particle point
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render Attractor Core
      ctx.beginPath();
      const pulseSize = 4 + Math.sin(globalTime * 3) * 1.5;
      ctx.fillStyle = '#da840a';
      ctx.arc(centerX, centerY, pulseSize, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(218, 132, 10, 0.35)';
      ctx.arc(centerX, centerY, pulseSize * 3, 0, Math.PI * 2);
      ctx.stroke();

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrameIdRef.current);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mode]);

  return (
    <div
      ref={containerRef}
      className="attractor-container"
      role="region"
      aria-label="Simulador Parallax de Atractores de Ciencia de Redes (Inspirado en Axiom Research)"
    >
      <header className="attractor-hud">
        <div className="attractor-hud__left">
          <span className="attractor-hud__title">
            <span className="attractor-pulse" aria-hidden="true" />
            ATTRACTOR FIELD // NETWORK SCIENCE PARALLAX
          </span>
          <div className="attractor-hud__stats">
            <span className="attractor-hud__stat">
              Density: <strong>{stats.density}</strong>
            </span>
            <span className="attractor-hud__stat">
              Coherence: <strong>{stats.coherence}</strong>
            </span>
            <span className="attractor-hud__stat">
              Drift: <strong>{stats.drift}</strong>
            </span>
            <span className="attractor-hud__stat">
              Bifurcation: <strong>{stats.bifurcation}</strong>
            </span>
          </div>
        </div>

        <div className="attractor-hud__controls" role="toolbar" aria-label="Modos del atractor">
          <button
            type="button"
            className={`attractor-btn ${mode === 'equilibrium' ? 'attractor-btn--active' : ''}`}
            onClick={() => handleModeChange('equilibrium')}
          >
            Equilibrio
          </button>
          <button
            type="button"
            className={`attractor-btn ${mode === 'drift' ? 'attractor-btn--active' : ''}`}
            onClick={() => handleModeChange('drift')}
          >
            Deriva
          </button>
          <button
            type="button"
            className={`attractor-btn ${mode === 'bifurcation' ? 'attractor-btn--active' : ''}`}
            onClick={() => handleModeChange('bifurcation')}
          >
            Bifurcación
          </button>
        </div>
      </header>

      <canvas ref={canvasRef} className="attractor-canvas" />

      <footer className="attractor-footer-hud">
        <span>INTERACCIÓN: DESPLACE EL CURSOR PARA ALTERAR EL CAMPO GRAVITACIONAL · SCROLL PARA PARALAJE</span>
        <span>PEPERMINT AXIOM KERNEL · LORENZ-CLIFFORD TRANSLATION</span>
      </footer>
    </div>
  );
}
