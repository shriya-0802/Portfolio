import { useEffect, useRef } from 'react';

interface LightNode {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  speed: number;
}

interface LightPacket {
  from: number;
  to: number;
  t: number;
  speed: number;
  color: string;
}

interface LightFieldCanvasProps {
  paused?: boolean;
}

export function LightFieldCanvas({ paused = false }: LightFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let pointer = { x: -9999, y: -9999, active: false };

    const nodes: LightNode[] = [
      { bx: 0.06, by: 0.18, x: 0, y: 0, vx: 0, vy: 0, r: 3.6, phase: 0.2, speed: 0.00055 },
      { bx: 0.18, by: 0.56, x: 0, y: 0, vx: 0, vy: 0, r: 3.2, phase: 1.1, speed: 0.00048 },
      { bx: 0.34, by: 0.22, x: 0, y: 0, vx: 0, vy: 0, r: 4.0, phase: 2.0, speed: 0.0006 },
      { bx: 0.45, by: 0.72, x: 0, y: 0, vx: 0, vy: 0, r: 3.3, phase: 2.9, speed: 0.00052 },
      { bx: 0.56, by: 0.34, x: 0, y: 0, vx: 0, vy: 0, r: 4.2, phase: 3.7, speed: 0.0005 },
      { bx: 0.68, by: 0.16, x: 0, y: 0, vx: 0, vy: 0, r: 3.8, phase: 4.5, speed: 0.00058 },
      { bx: 0.78, by: 0.48, x: 0, y: 0, vx: 0, vy: 0, r: 4.4, phase: 5.1, speed: 0.00045 },
      { bx: 0.91, by: 0.28, x: 0, y: 0, vx: 0, vy: 0, r: 3.4, phase: 1.7, speed: 0.00046 },
      { bx: 0.88, by: 0.78, x: 0, y: 0, vx: 0, vy: 0, r: 3.6, phase: 3.2, speed: 0.00051 },
      { bx: 0.62, by: 0.84, x: 0, y: 0, vx: 0, vy: 0, r: 3.1, phase: 0.8, speed: 0.00049 },
      { bx: 0.26, by: 0.85, x: 0, y: 0, vx: 0, vy: 0, r: 3.0, phase: 4.1, speed: 0.00047 },
    ];

    const edges: [number, number][] = [
      [0, 2],
      [0, 1],
      [1, 3],
      [2, 4],
      [2, 3],
      [3, 4],
      [4, 5],
      [4, 6],
      [5, 6],
      [5, 7],
      [6, 7],
      [6, 8],
      [6, 9],
      [4, 9],
      [3, 10],
      [1, 10],
      [9, 8],
    ];

    const packetColors = [
      'rgba(37, 99, 235, 0.72)',
      'rgba(79, 70, 229, 0.68)',
      'rgba(5, 150, 105, 0.68)',
      'rgba(2, 132, 199, 0.68)',
    ];

    const packets: LightPacket[] = edges.slice(0, 8).map(([from, to], i) => ({
      from,
      to,
      t: (i * 0.14) % 1,
      speed: 0.0028 + (i % 4) * 0.0008,
      color: packetColors[i % packetColors.length],
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const n of nodes) {
        if (n.x === 0 && n.y === 0) {
          n.x = n.bx * width;
          n.y = n.by * height;
        }
      }
    };

    const drawWaves = (t: number) => {
      const waves = [
        { amp: 24, freq: 0.0042, phase: 0.00075, yBase: 0.42, stroke: 'rgba(37, 99, 235, 0.09)' },
        { amp: 32, freq: 0.0031, phase: 0.00055, yBase: 0.64, stroke: 'rgba(79, 70, 229, 0.075)' },
        { amp: 18, freq: 0.0054, phase: 0.0009, yBase: 0.78, stroke: 'rgba(5, 150, 105, 0.075)' },
      ];

      for (const w of waves) {
        ctx.strokeStyle = w.stroke;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 18) {
          let dy =
            Math.sin(x * w.freq + t * w.phase) * w.amp +
            Math.cos(x * w.freq * 0.6 - t * w.phase * 0.8) * (w.amp * 0.45);
          if (pointer.active) {
            const dist = Math.hypot(x - pointer.x, height * w.yBase - pointer.y);
            if (dist < 180) {
              dy += ((180 - dist) / 180) * 16 * (pointer.y > height * w.yBase ? -1 : 1);
            }
          }
          const y = height * w.yBase + dy;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const draw = (time: number, staticOnly: boolean) => {
      ctx.clearRect(0, 0, width, height);
      if (width === 0 || height === 0) return;

      /* Subtle daylight dot coordinate grid */
      ctx.fillStyle = 'rgba(37, 99, 235, 0.08)';
      const step = 48;
      for (let x = 24; x < width; x += step) {
        for (let y = 24; y < height; y += step) {
          ctx.fillRect(x, y, 1.25, 1.25);
        }
      }

      /* Flowing background signal waves */
      drawWaves(staticOnly ? 0 : time);

      /* Cursor daylight radial aura */
      if (!staticOnly && pointer.active) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 6, pointer.x, pointer.y, 180);
        grad.addColorStop(0, 'rgba(37, 99, 235, 0.08)');
        grad.addColorStop(0.55, 'rgba(79, 70, 229, 0.035)');
        grad.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 180, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const n of nodes) {
        const ox = staticOnly ? 0 : Math.cos(time * n.speed + n.phase) * 24;
        const oy = staticOnly ? 0 : Math.sin(time * n.speed * 1.15 + n.phase) * 20;
        const tx = n.bx * width + ox;
        const ty = n.by * height + oy;

        let fx = (tx - n.x) * 0.045;
        let fy = (ty - n.y) * 0.045;

        if (!staticOnly && pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > 1 && d2 < 34000) {
            const d = Math.sqrt(d2);
            const push = ((184 - d) / 184) * 2.5;
            fx += (dx / d) * push;
            fy += (dy / d) * push;
          }
        }

        n.vx = (n.vx + fx) * 0.86;
        n.vy = (n.vy + fy) * 0.86;
        n.x += n.vx;
        n.y += n.vy;
      }

      /* Twin rotating orbital rings anchored behind portrait area */
      ctx.save();
      const ox = width * 0.74;
      const oy = height * 0.44;
      const rot1 = staticOnly ? 0 : time * 0.00014;
      const rot2 = staticOnly ? 0 : -time * 0.0001;

      ctx.strokeStyle = 'rgba(37, 99, 235, 0.13)';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([7, 9]);
      ctx.beginPath();
      ctx.ellipse(ox, oy, width * 0.22, height * 0.34, -0.25 + rot1, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(5, 150, 105, 0.12)';
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.ellipse(ox, oy, width * 0.16, height * 0.25, 0.35 + rot2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      /* Constellation splines */
      ctx.lineWidth = 1.25;
      for (const [ai, bi] of edges) {
        const a = nodes[ai];
        const b = nodes[bi];
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - 22;
        ctx.strokeStyle = 'rgba(52, 64, 84, 0.13)';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.stroke();
      }

      if (!staticOnly && pointer.active) {
        for (const n of nodes) {
          const dist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (dist < 195) {
            ctx.strokeStyle = `rgba(37, 99, 235, ${(1 - dist / 195) * 0.32})`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      /* Flowing data packets */
      for (const p of packets) {
        if (!staticOnly) {
          p.t = (p.t + p.speed) % 1;
        }
        const a = nodes[p.from];
        const b = nodes[p.to];
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - 22;
        const inv = 1 - p.t;
        const px = inv * inv * a.x + 2 * inv * p.t * mx + p.t * p.t * b.x;
        const py = inv * inv * a.y + 2 * inv * p.t * my + p.t * p.t * b.y;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }

      /* Anchor nodes + pulse halo */
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const pulse = staticOnly ? 0 : Math.sin(time * 0.002 + n.phase) * 1.6;
        ctx.fillStyle =
          i % 3 === 0
            ? 'rgba(37, 99, 235, 0.52)'
            : i % 3 === 1
              ? 'rgba(79, 70, 229, 0.45)'
              : 'rgba(5, 150, 105, 0.45)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(37, 99, 235, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 5 + pulse, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
    };
    const onLeave = () => {
      pointer.active = false;
    };

    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(canvas);
    resize();

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    const startOrPause = () => {
      cancelAnimationFrame(rafId);
      if (!motionQuery.matches && !paused) {
        const tick = (t: number) => {
          draw(t, false);
          rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      } else {
        draw(0, true);
      }
    };

    startOrPause();
    motionQuery.addEventListener('change', startOrPause);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      motionQuery.removeEventListener('change', startOrPause);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [paused]);

  return <canvas ref={canvasRef} className="hero-light-canvas" aria-hidden="true" />;
}
