import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { OFFICIAL_LINKS, TALKING_POINTS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

interface NeuralNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isGold: boolean;
  phase: number;
}

export const AgendaSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const shouldReduceMotion = useReducedMotion();

  // Continuous scroll-linked parallax elevation for the AI robot centerpiece
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.5,
  });
  const robotParallaxY = useTransform(smoothScroll, [0, 0.55, 1], [46, 0, -24]);
  const robotParallaxScale = useTransform(smoothScroll, [0, 0.5, 1], [0.94, 1.02, 1.04]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let nodes: NeuralNode[] = [];

    const initNodes = () => {
      const count = Math.max(28, Math.min(58, Math.floor((width * height) / 22000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.36,
        radius: 1.3 + Math.random() * 1.9,
        isGold: idx % 3 === 0,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) initNodes();
    };

    resize();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(section);

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const maxLinkDist = 175;
      const pointer = pointerRef.current;

      // Update positions gently
      if (!shouldReduceMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }
      }

      // Draw synaptic neural links + traveling data pulses
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLinkDist) {
            const strength = 1 - dist / maxLinkDist;
            const useGold = a.isGold && b.isGold;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = useGold
              ? `rgba(212, 155, 0, ${(strength * 0.24).toFixed(3)})`
              : `rgba(0, 145, 240, ${(strength * 0.22).toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();

            // Subtle traveling optical pulse along select strong links
            if (!shouldReduceMotion && (i + j) % 7 === 0 && strength > 0.32) {
              const t = ((time * 0.00045 + (i * 0.17 + j * 0.11)) % 1 + 1) % 1;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              ctx.beginPath();
              ctx.arc(px, py, 1.8, 0, Math.PI * 2);
              ctx.fillStyle = useGold
                ? `rgba(212, 155, 0, ${(strength * 0.85).toFixed(3)})`
                : `rgba(0, 145, 240, ${(strength * 0.82).toFixed(3)})`;
              ctx.fill();
            }
          }
        }

        // Subtle interactive pointer links
        if (pointer.active) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 190) {
            const pStrength = 1 - pdist / 190;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(0, 145, 240, ${(pStrength * 0.28).toFixed(3)})`;
            ctx.lineWidth = 0.95;
            ctx.stroke();
          }
        }
      }

      // Draw softly pulsing luminous nodes (calibrated for crisp white canvas)
      for (const n of nodes) {
        const pulse = shouldReduceMotion
          ? 0.75
          : 0.55 + 0.45 * Math.sin(time * 0.002 + n.phase);
        const haloRadius = n.radius * 4.2;

        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloRadius);
        if (n.isGold) {
          grad.addColorStop(0, `rgba(244, 197, 66, ${(0.38 * pulse).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(244, 197, 66, 0)');
        } else {
          grad.addColorStop(0, `rgba(0, 145, 240, ${(0.32 * pulse).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(0, 145, 240, 0)');
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, haloRadius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isGold
          ? `rgba(212, 155, 0, ${(0.55 + 0.3 * pulse).toFixed(3)})`
          : `rgba(0, 145, 240, ${(0.48 + 0.32 * pulse).toFixed(3)})`;
        ctx.fill();
      }
    };

    const tick = (time: number) => {
      if (!isVisible) return;
      drawFrame(time);
      if (!shouldReduceMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Pause animation automatically when scrolled out of view
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        window.cancelAnimationFrame(rafId);
        if (isVisible) {
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(section);

    drawFrame(0);
    if (!shouldReduceMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [shouldReduceMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <section
      ref={sectionRef}
      id="agenda"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* ================= LIGHT-MODE ANIMATED NEURAL & LUMINOUS AURORA LAYER ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft Airy Sky-Blue Atmospheric Bloom */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: ['-6%', '10%', '-4%'],
                  y: ['-8%', '8%', '-8%'],
                  scale: [1, 1.12, 1],
                  opacity: [0.65, 0.9, 0.65],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 left-[8%] h-[440px] w-[560px] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 145, 240, 0.11) 0%, rgba(186, 230, 253, 0.16) 48%, transparent 75%)',
          }}
        />

        {/* Counter-Drifting Warm Champagne-Gold Ambient Glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: ['8%', '-10%', '8%'],
                  y: ['6%', '-10%', '6%'],
                  scale: [1.05, 0.94, 1.05],
                  opacity: [0.55, 0.85, 0.55],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-36 right-[6%] h-[460px] w-[580px] rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(244, 197, 66, 0.14) 0%, rgba(254, 243, 199, 0.18) 48%, transparent 74%)',
          }}
        />

        {/* Subtle Light Architectural Blueprint Dot Matrix */}
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(0, 114, 206, 0.14) 1px, transparent 1px)',
            backgroundSize: '34px 34px',
            maskImage: 'radial-gradient(85% 78% at 50% 45%, #000 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(85% 78% at 50% 45%, #000 30%, transparent 100%)',
          }}
        />

        {/* Live 60fps Light-Mode Canvas Neural Data Network + Optical Pulses */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-95"
        />

        {/* Gliding Top Sky-Blue Hairline Sweep */}
        {!shouldReduceMotion && (
          <motion.div
            initial={{ x: '-35%' }}
            animate={{ x: '135%' }}
            transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 left-0 h-[2px] w-[38%] bg-gradient-to-r from-transparent via-[#0091F0]/55 to-transparent"
          />
        )}

        {/* Gliding Bottom Counter-Sweep Gold Hairline */}
        {!shouldReduceMotion && (
          <motion.div
            initial={{ x: '135%' }}
            animate={{ x: '-35%' }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear', delay: 2 }}
            className="absolute bottom-0 left-0 h-[2px] w-[34%] bg-gradient-to-r from-transparent via-[#F4C542]/75 to-transparent"
          />
        )}
      </div>

      {/* ================= FOREGROUND CONTENT ================= */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Editorial Split Header + On-Scroll Sculpted AI Robot Showcase */}
        <div className="mb-10 sm:mb-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Exact Approved Headline, Subtitle & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="type-h2 text-[#071224]">
              Five Talking Points.{' '}
              <span className="text-[#D49B00]">Two Days.</span>
            </h2>
            <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-[#475569]">
              Workforce restructuring, operating-model change, and verified ROI run across all five.
            </p>

            <div className="mt-6">
              <a
                href={OFFICIAL_LINKS.agenda}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-[4px] bg-[#F4C542] px-6 text-[14.5px] font-semibold text-[#071224] shadow-[0_10px_28px_rgba(244,197,66,0.22)] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
              >
                <span>Explore the Agenda</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right: Sculptural Enterprise AI Humanoid Robot with Scroll-Triggered Appearance + Parallax */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { y: robotParallaxY, scale: robotParallaxScale }
              }
              className="relative flex items-center justify-center will-change-transform"
            >
              {/* Expanding Luminous Cyan & Gold Orbital Halo Behind the Robot */}
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.68 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute h-[210px] w-[210px] sm:h-[250px] sm:w-[250px] lg:h-[268px] lg:w-[268px] rounded-full border border-[#0091F0]/22"
                style={{
                  background:
                    'radial-gradient(circle, rgba(0, 145, 240, 0.14) 0%, rgba(244, 197, 66, 0.10) 48%, rgba(255, 255, 255, 0) 74%)',
                }}
              />
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.05, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute h-[244px] w-[244px] sm:h-[288px] sm:w-[288px] lg:h-[310px] lg:w-[310px] rounded-full border border-dashed border-[#D49B00]/28"
              />

              {/* Dramatic On-Scroll Robot Rise-In + Subtle Zero-Gravity Levitation */}
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 74, scale: 0.84, rotate: 4 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-[200px] sm:w-[240px] lg:w-[262px] xl:w-[288px]"
              >
                <motion.img
                  src={assetUrl('/images/agenda-ai-robot.jpg')}
                  alt="Enterprise AI humanoid intelligence sculpture"
                  width={768}
                  height={842}
                  loading="lazy"
                  animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : { duration: 5.4, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="pointer-events-none h-auto w-full select-none mix-blend-multiply"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* 5 Crisp White Editorial Concept Cards — Zero-Orphan Responsive Grid Across Mobile, Tablet & Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 lg:grid-cols-5 gap-4 xl:gap-5">
          {TALKING_POINTS.map((pillar, idx) => {
            const tabletSpan =
              idx < 3
                ? 'md:col-span-2 lg:col-span-1'
                : idx === 3
                  ? 'md:col-span-3 lg:col-span-1'
                  : 'sm:col-span-2 md:col-span-3 lg:col-span-1';

            return (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`${tabletSpan} group relative flex flex-col overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white/95 shadow-[0_14px_38px_rgba(7,18,36,0.06)] backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0091F0]/60 hover:shadow-[0_24px_56px_rgba(7,18,36,0.12)]`}
              >
                {/* Clean Unmerged Top AI Visual with Crisp Gold Cut */}
                <div className="pointer-events-none relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[1/0.88] w-full shrink-0 overflow-hidden border-b-[2px] border-[#F4C542] bg-[#071224]">
                  <img
                    src={assetUrl(pillar.image)}
                    alt={pillar.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_18%] lg:object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>

                {/* Crisp White Card Body — Aligned Title & Description */}
                <div className="relative z-10 flex flex-1 flex-col bg-white px-4 sm:px-5 lg:px-4 xl:px-5 py-5">
                  <h3 className="font-display text-[18px] lg:text-[17px] xl:text-[19px] font-bold leading-[1.24] tracking-[-0.02em] text-[#071224] transition-colors duration-300 group-hover:text-[#0066B8]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] lg:text-[13px] xl:text-[13.5px] leading-[1.6] text-[#475569]">
                    {pillar.description}
                  </p>
                </div>

                {/* Golden Highlight Bottom Reveal Bar */}
                <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left scale-x-0 bg-[#F4C542] transition-transform duration-300 group-hover:scale-x-100" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
