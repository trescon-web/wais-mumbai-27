import React, { useEffect, useRef } from 'react';

interface NeuralNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isHub: boolean;
  isGold: boolean;
  pulsePhase: number;
  ringProgress: number; // >0 when firing a synapse ripple
}

interface DataPulse {
  fromIdx: number;
  toIdx: number;
  t: number;
  speed: number;
  isGold: boolean;
}

interface CircuitTrace {
  points: Array<[number, number]>; // normalized [0..1, 0..1]
  pulseOffset: number;
  pulseSpeed: number;
  isGold: boolean;
}

// Precision 45°/90° AI microchip / neural bus traces framing left, right & upper margins
const CIRCUIT_TRACES: CircuitTrace[] = [
  // Top-left silicon bus
  {
    points: [
      [0.0, 0.08],
      [0.09, 0.08],
      [0.13, 0.14],
      [0.24, 0.14],
    ],
    pulseOffset: 0.0,
    pulseSpeed: 0.14,
    isGold: false,
  },
  {
    points: [
      [0.0, 0.16],
      [0.06, 0.16],
      [0.10, 0.22],
      [0.10, 0.36],
      [0.14, 0.42],
    ],
    pulseOffset: 0.42,
    pulseSpeed: 0.11,
    isGold: true,
  },
  {
    points: [
      [0.0, 0.56],
      [0.08, 0.56],
      [0.12, 0.62],
      [0.12, 0.78],
      [0.17, 0.85],
    ],
    pulseOffset: 0.2,
    pulseSpeed: 0.12,
    isGold: false,
  },
  {
    points: [
      [0.02, 0.88],
      [0.11, 0.88],
      [0.16, 0.94],
      [0.29, 0.94],
    ],
    pulseOffset: 0.65,
    pulseSpeed: 0.13,
    isGold: true,
  },
  // Top-right & mid-right silicon bus
  {
    points: [
      [1.0, 0.10],
      [0.91, 0.10],
      [0.86, 0.17],
      [0.75, 0.17],
    ],
    pulseOffset: 0.18,
    pulseSpeed: 0.13,
    isGold: false,
  },
  {
    points: [
      [1.0, 0.24],
      [0.93, 0.24],
      [0.89, 0.30],
      [0.89, 0.47],
      [0.84, 0.53],
    ],
    pulseOffset: 0.55,
    pulseSpeed: 0.11,
    isGold: true,
  },
  {
    points: [
      [1.0, 0.64],
      [0.92, 0.64],
      [0.87, 0.71],
      [0.87, 0.86],
      [0.81, 0.92],
    ],
    pulseOffset: 0.31,
    pulseSpeed: 0.12,
    isGold: false,
  },
  {
    points: [
      [0.98, 0.42],
      [0.94, 0.42],
      [0.91, 0.47],
      [0.91, 0.59],
    ],
    pulseOffset: 0.78,
    pulseSpeed: 0.15,
    isGold: false,
  },
];

export const TestimonialsAiBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = { x: -9999, y: -9999, active: false };
    let nodes: NeuralNode[] = [];
    let pulses: DataPulse[] = [];

    const seedNodes = (w: number, h: number) => {
      const count = w < 640 ? 28 : w < 1024 ? 46 : 66;
      nodes = Array.from({ length: count }, (_, i) => {
        // Distribute naturally with gentle emphasis around edges & upper/lower bands
        const isHub = i % 6 === 0;
        const isGold = i % 5 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * (isHub ? 0.24 : 0.38),
          vy: (Math.random() - 0.5) * (isHub ? 0.24 : 0.38),
          radius: isHub ? 3.8 : 1.9 + Math.random() * 1.3,
          isHub,
          isGold,
          pulsePhase: Math.random() * Math.PI * 2,
          ringProgress: 0,
        };
      });
      pulses = [];
    };

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const sizeChanged = Math.abs(rect.width - width) > 40 || Math.abs(rect.height - height) > 80;
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (nodes.length === 0 || sizeChanged) {
        seedNodes(width, height);
      }
    };

    const drawCircuitTraces = (timeSec: number) => {
      if (width < 480) return;

      for (const trace of CIRCUIT_TRACES) {
        const pts = trace.points.map(([nx, ny]) => [nx * width, ny * height] as [number, number]);

        // Compute segment lengths
        const segLens: number[] = [];
        let totalLen = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
          segLens.push(len);
          totalLen += len;
        }
        if (totalLen <= 0) continue;

        // Draw crisp silicon trace path
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i][0], pts[i][1]);
        }
        ctx.strokeStyle = trace.isGold
          ? 'rgba(212, 155, 0, 0.20)'
          : 'rgba(0, 145, 240, 0.18)';
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Draw endpoint terminal pads (open micro-ring + core)
        const endPt = pts[pts.length - 1];
        ctx.beginPath();
        ctx.arc(endPt[0], endPt[1], 4.2, 0, Math.PI * 2);
        ctx.fillStyle = '#EBF6FE';
        ctx.fill();
        ctx.strokeStyle = trace.isGold
          ? 'rgba(212, 155, 0, 0.55)'
          : 'rgba(0, 145, 240, 0.50)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(endPt[0], endPt[1], 1.7, 0, Math.PI * 2);
        ctx.fillStyle = trace.isGold ? '#D49B00' : '#0091F0';
        ctx.fill();

        // Draw bend junction dots
        for (let i = 1; i < pts.length - 1; i++) {
          ctx.beginPath();
          ctx.arc(pts[i][0], pts[i][1], 2.1, 0, Math.PI * 2);
          ctx.fillStyle = trace.isGold
            ? 'rgba(212, 155, 0, 0.36)'
            : 'rgba(0, 145, 240, 0.34)';
          ctx.fill();
        }

        // Travelling luminous AI data beacon along the circuit trace
        if (!prefersReducedMotion) {
          const progress = (timeSec * trace.pulseSpeed + trace.pulseOffset) % 1;
          const targetDist = progress * totalLen;
          let acc = 0;
          let bx = pts[0][0];
          let by = pts[0][1];
          for (let i = 0; i < segLens.length; i++) {
            if (acc + segLens[i] >= targetDist) {
              const localT = (targetDist - acc) / Math.max(segLens[i], 0.001);
              bx = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * localT;
              by = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * localT;
              break;
            }
            acc += segLens[i];
          }

          // Soft beacon glow
          const glow = ctx.createRadialGradient(bx, by, 0, bx, by, 13);
          if (trace.isGold) {
            glow.addColorStop(0, 'rgba(244, 197, 66, 0.85)');
            glow.addColorStop(0.45, 'rgba(212, 155, 0, 0.28)');
            glow.addColorStop(1, 'rgba(212, 155, 0, 0)');
          } else {
            glow.addColorStop(0, 'rgba(0, 145, 240, 0.85)');
            glow.addColorStop(0.45, 'rgba(56, 189, 248, 0.28)');
            glow.addColorStop(1, 'rgba(0, 145, 240, 0)');
          }
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(bx, by, 13, 0, Math.PI * 2);
          ctx.fill();

          // Bright core dot
          ctx.beginPath();
          ctx.arc(bx, by, 2.7, 0, Math.PI * 2);
          ctx.fillStyle = trace.isGold ? '#D49B00' : '#0091F0';
          ctx.fill();
        }
      }
    };

    const drawFrame = (timeSec: number) => {
      if (width === 0 || height === 0) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle luminous depth blooms (keeps #EBF6FE fresh, airy & architectural)
      const driftX = prefersReducedMotion ? 0 : Math.sin(timeSec * 0.28) * 32;
      const driftY = prefersReducedMotion ? 0 : Math.cos(timeSec * 0.22) * 22;

      const bloom1 = ctx.createRadialGradient(
        width * 0.16 + driftX,
        height * 0.24 + driftY,
        0,
        width * 0.16 + driftX,
        height * 0.24 + driftY,
        Math.max(width, height) * 0.36
      );
      bloom1.addColorStop(0, 'rgba(0, 145, 240, 0.12)');
      bloom1.addColorStop(1, 'rgba(0, 145, 240, 0)');
      ctx.fillStyle = bloom1;
      ctx.fillRect(0, 0, width, height);

      const bloom2 = ctx.createRadialGradient(
        width * 0.84 - driftX,
        height * 0.72 - driftY,
        0,
        width * 0.84 - driftX,
        height * 0.72 - driftY,
        Math.max(width, height) * 0.34
      );
      bloom2.addColorStop(0, 'rgba(244, 197, 66, 0.10)');
      bloom2.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)');
      bloom2.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = bloom2;
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle precision technical AI dot-grid + occasional micro crosshairs
      const gridStep = 44;
      ctx.fillStyle = 'rgba(0, 114, 206, 0.12)';
      for (let gx = 22; gx < width; gx += gridStep) {
        for (let gy = 22; gy < height; gy += gridStep) {
          ctx.fillRect(gx, gy, 1.4, 1.4);
        }
      }

      // 3. Orthogonal AI Silicon Circuit Traces + Travelling Data Beacons
      drawCircuitTraces(timeSec);

      // 4. Live AI Neural Constellation Nodes & Synaptic Edges
      const linkDist = width < 640 ? 135 : 178;
      const linkDistSq = linkDist * linkDist;
      const mouseDistSq = 185 * 185;

      // Update node positions
      if (!prefersReducedMotion) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -10) n.x = width + 10;
          else if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          else if (n.y > height + 10) n.y = -10;

          if (n.ringProgress > 0) {
            n.ringProgress += 0.02;
            if (n.ringProgress >= 1) n.ringProgress = 0;
          }
        }
      }

      // Draw synaptic edges and occasionally spawn luminous neural data packets
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / linkDist) * 0.24;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isGold && b.isGold
                ? `rgba(212, 155, 0, ${(alpha * 1.15).toFixed(3)})`
                : `rgba(0, 145, 240, ${alpha.toFixed(3)})`;
            ctx.lineWidth = a.isHub || b.isHub ? 1.15 : 0.8;
            ctx.stroke();

            if (!prefersReducedMotion && pulses.length < 18 && Math.random() < 0.0012) {
              pulses.push({
                fromIdx: i,
                toIdx: j,
                t: 0,
                speed: 0.011 + Math.random() * 0.012,
                isGold: a.isGold || b.isGold || Math.random() < 0.35,
              });
            }
          }
        }

        // Interactive cursor neural links
        if (pointer.active && !prefersReducedMotion) {
          const mdx = pointer.x - a.x;
          const mdy = pointer.y - a.y;
          const mDistSq = mdx * mdx + mdy * mdy;
          if (mDistSq < mouseDistSq) {
            const mAlpha = (1 - Math.sqrt(mDistSq) / 185) * 0.36;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(0, 145, 240, ${mAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Update and render glowing neural signal pulses
      if (!prefersReducedMotion) {
        for (let p = pulses.length - 1; p >= 0; p--) {
          const pulse = pulses[p];
          const from = nodes[pulse.fromIdx];
          const to = nodes[pulse.toIdx];
          if (!from || !to) {
            pulses.splice(p, 1);
            continue;
          }
          const dx = to.x - from.x;
          const dy = to.y - from.y;
          if (dx * dx + dy * dy > linkDistSq * 1.45) {
            pulses.splice(p, 1);
            continue;
          }

          pulse.t += pulse.speed;
          if (pulse.t >= 1) {
            // Trigger soft sonar ripple on arrival hub
            to.ringProgress = 0.02;
            pulses.splice(p, 1);
            continue;
          }

          const px = from.x + dx * pulse.t;
          const py = from.y + dy * pulse.t;

          const halo = ctx.createRadialGradient(px, py, 0, px, py, 9);
          if (pulse.isGold) {
            halo.addColorStop(0, 'rgba(244, 197, 66, 0.92)');
            halo.addColorStop(0.5, 'rgba(212, 155, 0, 0.32)');
            halo.addColorStop(1, 'rgba(212, 155, 0, 0)');
          } else {
            halo.addColorStop(0, 'rgba(0, 145, 240, 0.92)');
            halo.addColorStop(0.5, 'rgba(56, 189, 248, 0.30)');
            halo.addColorStop(1, 'rgba(0, 145, 240, 0)');
          }
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, 9, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = pulse.isGold ? '#D49B00' : '#0091F0';
          ctx.fill();
        }
      }

      // Draw neural nodes + breathing hub rings + firing ripples
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const breath = prefersReducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(timeSec * 1.8 + n.pulsePhase);

        if (n.ringProgress > 0) {
          const r = n.radius + n.ringProgress * 22;
          const a = (1 - n.ringProgress) * 0.42;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.strokeStyle = n.isGold
            ? `rgba(212, 155, 0, ${a.toFixed(3)})`
            : `rgba(0, 145, 240, ${a.toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }

        if (n.isHub) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + 4 + breath * 2.5, 0, Math.PI * 2);
          ctx.strokeStyle = n.isGold
            ? `rgba(212, 155, 0, ${(0.18 + breath * 0.22).toFixed(3)})`
            : `rgba(0, 145, 240, ${(0.18 + breath * 0.22).toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isGold
          ? `rgba(212, 155, 0, ${(0.45 + breath * 0.35).toFixed(3)})`
          : `rgba(0, 145, 240, ${(0.40 + breath * 0.35).toFixed(3)})`;
        ctx.fill();
      }
    };

    const startTime = performance.now();
    const tick = (now: number) => {
      if (!isVisible) return;
      drawFrame((now - startTime) * 0.001);
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      pointer.active = inside;
      if (inside) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    updateSize();
    drawFrame(0);

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      if (prefersReducedMotion || !isVisible) drawFrame(0);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        window.cancelAnimationFrame(rafId);
        if (isVisible && !prefersReducedMotion) {
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};
