import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { OFFICIAL_LINKS, TALKING_POINTS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export const AgendaSection: React.FC = () => {
  const heroStageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Silky scroll-linked parallax elevation for the cybernetic AI visual
  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.5,
  });
  const museY = useTransform(smoothScroll, [0, 0.55, 1], [38, 0, -24]);
  const museScale = useTransform(smoothScroll, [0, 0.55, 1], [1.05, 1.0, 1.03]);

  return (
    <section
      id="agenda"
      className="relative overflow-hidden border-t border-[#D8E2EE] bg-white pb-20 sm:pb-24 lg:pb-28"
    >
      {/* ================= EDITORIAL CYBERNETIC AI SHOWCASE STAGE ================= */}
      <div
        ref={heroStageRef}
        className="relative overflow-hidden bg-gradient-to-b from-[#DCE2E8] via-[#E5EAF0] to-white"
      >
        {/* Desktop Full-Bleed Scroll-Animated Cybernetic AI Muse Layer */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: museY, scale: museScale }}
          className="pointer-events-none absolute inset-0 hidden lg:block will-change-transform"
          aria-hidden="true"
        >
          <motion.img
            src={assetUrl('/images/agenda-cybernetic-muse.jpg')}
            alt=""
            loading="lazy"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 48, scale: 1.06 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-[56%_22%] xl:translate-x-[8%] select-none"
          />
          {/* Subtle Left Editorial Readability Cushion (keeps headline crystal sharp) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(220, 226, 232, 0.94) 0%, rgba(224, 230, 236, 0.78) 28%, rgba(224, 230, 236, 0.16) 52%, rgba(224, 230, 236, 0) 68%)',
            }}
          />
          {/* Seamless Soft White Mist Fade Into the 5 Cards Below */}
          <div
            className="absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.72) 55%, #FFFFFF 100%)',
            }}
          />
        </motion.div>

        {/* Foreground Header Content + Responsive Mobile/Tablet Cybernetic Visual */}
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-16 sm:pt-20 lg:pt-24 lg:pb-32 xl:pb-36">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[540px] lg:max-w-[490px] xl:max-w-[530px]"
          >
            <h2 className="type-h2 text-[#071224]">
              Five Talking Points.{' '}
              <span className="text-[#D49B00]">Two Days.</span>
            </h2>
            <p className="mt-3.5 max-w-[48ch] text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#334155]">
              Workforce restructuring, operating-model change, and verified ROI run across all five.
            </p>

            <div className="mt-6">
              <a
                href={OFFICIAL_LINKS.agenda}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-[4px] bg-[#F4C542] px-6 text-[14.5px] font-semibold text-[#071224] shadow-[0_12px_30px_rgba(244,197,66,0.28)] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
              >
                <span>Explore the Agenda</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Mobile & Tablet Dedicated Cybernetic AI Muse Showcase (clean, zero text overlap) */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 42, scale: 0.96 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative -mx-4 sm:-mx-8 mt-8 lg:hidden overflow-hidden"
          >
            <img
              src={assetUrl('/images/agenda-cybernetic-muse.jpg')}
              alt="Futuristic Enterprise AI cybernetic visual"
              loading="lazy"
              className="h-[270px] sm:h-[360px] w-full object-cover object-[50%_20%] select-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16"
              style={{
                background:
                  'linear-gradient(180deg, rgba(226, 232, 238, 0.92) 0%, rgba(226, 232, 238, 0) 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.85) 65%, #FFFFFF 100%)',
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* ================= 5 CRISP WHITE EDITORIAL PILLAR CARDS ================= */}
      <div className="relative z-20 mx-auto -mt-4 sm:-mt-6 lg:-mt-14 max-w-[1320px] px-4 sm:px-8 lg:px-10">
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
                className={`${tabletSpan} group relative flex flex-col overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white shadow-[0_16px_42px_rgba(7,18,36,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0091F0]/60 hover:shadow-[0_24px_56px_rgba(7,18,36,0.13)]`}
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
