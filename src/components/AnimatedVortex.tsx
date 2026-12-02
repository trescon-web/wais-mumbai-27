import React, { useEffect, useRef } from 'react';
import { VORTEX_DOTS, VORTEX_VIEWBOX } from '../data/vortexDots';

interface AnimatedVortexProps {
  theme: 'dark' | 'light';
  speed?: number;
  className?: string;
}

export const AnimatedVortex: React.FC<AnimatedVortexProps> = ({
  theme,
  speed = 1,
  className = '',
}) => {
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

    // Smoothly interpolated pointer coordinates in SVG viewBox space
    const pointer = { x: -9999, y: -9999, active: false, strength: 0 };
    const targetPointer = { x: -9999, y: -9999 };

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const drawFrame = (rawTimeSec: number) => {
      if (width === 0 || height === 0) return;
      const timeSec = rawTimeSec * speed;

      const scaleX = width / VORTEX_VIEWBOX.width;
      const scaleY = height / VORTEX_VIEWBOX.height;

      // Smooth pointer inertia
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.08;
      if (pointer.active) {
        pointer.x += (targetPointer.x - pointer.x) * 0.16;
        pointer.y += (targetPointer.y - pointer.y) * 0.16;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';

      // Gentle whole-ribbon breath in SVG space
      const ribbonDriftY = prefersReducedMotion ? 0 : Math.sin(timeSec * 0.55) * 10;
      const ribbonDriftX = prefersReducedMotion ? 0 : Math.cos(timeSec * 0.42) * 6;

      for (let i = 0; i < VORTEX_DOTS.length; i++) {
        const [cx, cy, rx, ry, rot] = VORTEX_DOTS[i];

        // Spatial phase flowing naturally along the sweeping vortex curve
        const normX = cx / VORTEX_VIEWBOX.width;
        const normY = cy / VORTEX_VIEWBOX.height;
        const phase = normX * 9.5 - normY * 3.8;
        const goldPhase = normX * 6.2 + normY * 5.4;

        // Primary travelling wave along the halftone ribbon
        const wave = prefersReducedMotion ? 0 : Math.sin(timeSec * 1.45 - phase);
        const waveCross = prefersReducedMotion ? 0 : Math.cos(timeSec * 1.05 - phase * 0.85);
        const pulse = prefersReducedMotion ? 0.45 : 0.5 + 0.5 * Math.sin(timeSec * 1.45 - phase);
        const crest = pulse * pulse * pulse; // sharp luminous travelling highlight crest
        const goldCrest = prefersReducedMotion
          ? 0
          : Math.pow(0.5 + 0.5 * Math.sin(timeSec * 0.95 + goldPhase), 5);

        // Local displacement in SVG units
        let dx = ribbonDriftX + waveCross * 7.5;
        let dy = ribbonDriftY + wave * 15;
        let scale = prefersReducedMotion ? 1 : 0.82 + 0.34 * pulse;
        let cursorBoost = 0;

        // Subtle tactile cursor ripple when gliding near the vortex
        if (pointer.strength > 0.01 && !prefersReducedMotion) {
          const distX = cx + dx - pointer.x;
          const distY = cy + dy - pointer.y;
          const distSq = distX * distX + distY * distY;
          const radius = 320;
          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const falloff = (1 - dist / radius) * pointer.strength;
            const eased = falloff * falloff;
            cursorBoost = eased;
            scale += eased * 0.28;
            dx += (distX / dist) * eased * 18;
            dy += (distY / dist) * eased * 18;
          }
        }

        const drawX = (cx + dx) * scaleX;
        const drawY = (cy + dy) * scaleY;
        const drawRx = Math.max(0.75, rx * scale * scaleX);
        const drawRy = Math.max(0.75, ry * scale * scaleY);

        if (isDark) {
          // Royal cobalt stage: ice-white base -> luminous sky-cyan crest -> subtle #F4C542 gold shimmer
          const goldMix = Math.min(1, goldCrest * (rx > 8 ? 0.9 : 0.3));
          const r = Math.round(188 + (244 - 188) * goldMix - 52 * crest * (1 - goldMix));
          const g = Math.round(224 + (197 - 224) * goldMix + 14 * crest * (1 - goldMix));
          const b = Math.round(255 + (66 - 255) * goldMix);
          const alpha = Math.min(
            0.52,
            0.12 + crest * 0.24 + goldMix * 0.12 + cursorBoost * 0.22
          );
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        } else {
          // Light canvas: official brand teal #009EAD -> vibrant logo blue #0091F0 crest
          const r = 0;
          const g = Math.round(158 - 13 * crest);
          const b = Math.round(173 + 67 * crest);
          const alpha = Math.min(0.44, 0.16 + crest * 0.18 + cursorBoost * 0.18);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.ellipse(drawX, drawY, drawRx, drawRy, rot + wave * 0.06, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const startTime = performance.now();
    const tick = (now: number) => {
      if (!isVisible) return;
      drawFrame((now - startTime) * 0.001);
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible || prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const inside =
        e.clientX >= rect.left - 80 &&
        e.clientX <= rect.right + 80 &&
        e.clientY >= rect.top - 80 &&
        e.clientY <= rect.bottom + 80;
      pointer.active = inside;
      if (inside) {
        targetPointer.x = ((e.clientX - rect.left) / rect.width) * VORTEX_VIEWBOX.width;
        targetPointer.y = ((e.clientY - rect.top) / rect.height) * VORTEX_VIEWBOX.height;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    updateSize();
    drawFrame(0);

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      if (prefersReducedMotion || !isVisible) {
        drawFrame(0);
      }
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

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [theme, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block select-none ${className}`}
      style={{ aspectRatio: `${VORTEX_VIEWBOX.width} / ${VORTEX_VIEWBOX.height}` }}
    />
  );
};
