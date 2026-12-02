import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { OFFICIAL_LINKS, TALKING_POINTS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export const AgendaSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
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

  return (
    <section
      ref={sectionRef}
      id="agenda"
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white py-20 sm:py-24 lg:py-28"
    >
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
              {/* Crisp Orbital Framing Rings Behind the Robot */}
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.68 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute h-[210px] w-[210px] sm:h-[250px] sm:w-[250px] lg:h-[268px] lg:w-[268px] rounded-full border border-[#0091F0]/22"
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
                className={`${tabletSpan} group relative flex flex-col overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white shadow-[0_14px_38px_rgba(7,18,36,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0091F0]/60 hover:shadow-[0_24px_56px_rgba(7,18,36,0.12)]`}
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
