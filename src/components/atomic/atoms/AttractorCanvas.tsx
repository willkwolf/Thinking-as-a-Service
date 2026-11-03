import { useEffect, useRef } from 'react';

export interface AttractorCanvasProps {
  className?: string;
  particleCount?: number;
  mode?: 'equilibrium' | 'drift' | 'bifurcation';
  interactive?: boolean;
}

/**
 * AttractorCanvas: Math-driven particle simulation representing dynamic attractors.
 * Renders real-time Clifford/Lorenz strange attractor trajectories with mouse gravity.
 */
export function AttractorCanvas({
  className = '',
  particleCount = 120,
  mode = 'drift',
  interactive = true,
}: AttractorCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    // Particle state
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      baseX: number;
      baseY: number;
    }

    const particles: Particle[] = [];
    const count = window.innerWidth < 768 ? Math.floor(particleCount * 0.45) : particleCount;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const dist = 80 + Math.random() * (Math.min(width, height) * 0.35);
      const cx = width / 2;
      const cy = height / 2;
      particles.push({
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 1.5 + 0.6,
        alpha: Math.random() * 0.5 + 0.25,
        baseX: cx + Math.cos(angle) * dist,
        baseY: cy + Math.sin(angle) * dist,
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;
    let hasMouseMoved = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      hasMouseMoved = true;
    };

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    let t = 0;
    const render = () => {
      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle orbital paths
      ctx.strokeStyle = 'rgba(218, 132, 10, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 120 + Math.sin(t) * 15, 0, Math.PI * 2);
      ctx.arc(width / 2, height / 2, 240 + Math.cos(t * 0.8) * 25, 0, Math.PI * 2);
      ctx.stroke();

      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Strange attractor equation modulation
        let fx = 0;
        let fy = 0;

        if (mode === 'equilibrium') {
          fx = (cx - p.x) * 0.001;
          fy = (cy - p.y) * 0.001;
        } else if (mode === 'bifurcation') {
          const target = i % 2 === 0 ? cx - 180 : cx + 180;
          fx = (target - p.x) * 0.0012 + Math.cos(t + i) * 0.4;
          fy = (cy - p.y) * 0.0012 + Math.sin(t + i) * 0.4;
        } else {
          // 'drift' mode (default Lorenz attractor motion)
          fx = Math.sin(p.y * 0.008 + t) * 0.5;
          fy = Math.cos(p.x * 0.008 + t) * 0.5;
        }

        // Mouse gravity influence
        if (hasMouseMoved && interactive) {
          const dx = mouseX - p.x;
          const dy = mouseY - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 40000 && distSq > 100) {
            const force = (1 - Math.sqrt(distSq) / 200) * 0.8;
            fx += (dx / Math.sqrt(distSq)) * force;
            fy += (dy / Math.sqrt(distSq)) * force;
          }
        }

        p.vx = (p.vx + fx) * 0.94;
        p.vy = (p.vy + fy) * 0.94;
        p.x += p.vx;
        p.y += p.vy;

        // Render point
        ctx.fillStyle = `rgba(218, 132, 10, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby vertices
        for (let j = i + 1; j < Math.min(i + 8, particles.length); j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 85) {
            ctx.strokeStyle = `rgba(218, 132, 10, ${(1 - dist / 85) * 0.12})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [particleCount, mode, interactive]);

  return (
    <canvas
      data-atomic="atom-canvas"
      ref={canvasRef}
      className={`atom-attractor-canvas attractor-canvas ${className}`.trim()}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
      }}
    />
  );
}
