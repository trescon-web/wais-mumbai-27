import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { OFFICIAL_LINKS, TALKING_POINTS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

function getVisibleCards(width: number): number {
  if (width >= 1024) return 4;
  if (width >= 768) return 3;
  if (width >= 640) return 2;
  return 1;
}

export const AgendaSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const [visibleCount, setVisibleCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getVisibleCards(window.innerWidth) : 4
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const total = TALKING_POINTS.length;
  // On desktop (4-up), allow stepping 0 -> 1 -> 2 so even card 5 slides fully clear of the right-side cybernetic muse
  const maxIndex = visibleCount === 4 ? total - 3 : Math.max(0, total - visibleCount);

  useEffect(() => {
    const onResize = () => {
      const nextVisible = getVisibleCards(window.innerWidth);
      const nextMax = nextVisible === 4 ? total - 3 : Math.max(0, total - nextVisible);
      setVisibleCount(nextVisible);
      setCurrentIndex((prev) => Math.min(prev, nextMax));
    };
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [total]);

  const handleStep = useCallback(
    (direction: 'prev' | 'next') => {
      if (maxIndex === 0) return;
      setCurrentIndex((prev) => {
        if (direction === 'next') return prev >= maxIndex ? 0 : prev + 1;
        return prev <= 0 ? maxIndex : prev - 1;
      });
    },
    [maxIndex]
  );

  // Gentle auto-glide every 5.5s (auto-pauses on hover or reduced motion)
  useEffect(() => {
    if (!isAutoPlay || isHovered || shouldReduceMotion || maxIndex === 0) return;
    const timer = window.setInterval(() => {
      handleStep('next');
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isAutoPlay, isHovered, shouldReduceMotion, maxIndex, handleStep]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 42) {
      handleStep(dx < 0 ? 'next' : 'prev');
    }
  };

  // Silky scroll-linked parallax elevation for the right-side foreground cybernetic muse
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 26,
    mass: 0.55,
  });
  const museParallaxY = useTransform(smoothScroll, [0, 0.55, 1], [48, 0, -26]);

  const firstVisibleNum = String(currentIndex + 1).padStart(2, '0');
  const lastVisibleNum = String(Math.min(total, currentIndex + visibleCount)).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      id="agenda"
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* ================= FOREGROUND RIGHT-SIDE CYBERNETIC MUSE OVERLAY (DESKTOP) ================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-30 hidden lg:flex items-end justify-end lg:w-[390px] xl:w-[465px] 2xl:w-[520px] lg:-mr-8 xl:-mr-4 2xl:mr-0"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: museParallaxY }}
          className="relative w-full will-change-transform"
        >
          {/* Animated Glowing Halo Arc + 3 Ascending Orbital Dots Behind Her Head */}
          <svg
            viewBox="0 0 480 480"
            fill="none"
            className="pointer-events-none absolute -top-[10%] left-[4%] z-0 w-[94%] h-auto overflow-visible"
          >
            <defs>
              <filter id="muse-halo-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="muse-halo-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.65" />
                <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#F4C542" stopOpacity="0.72" />
              </linearGradient>
            </defs>

            {/* Soft luminous backing aura */}
            <circle cx="242" cy="218" r="168" fill="rgba(56, 189, 248, 0.06)" />

            {/* Crisp luminous halo ring drawing in on scroll */}
            <motion.path
              d="M 102 315 A 168 168 0 1 1 404 260"
              stroke="url(#muse-halo-stroke)"
              strokeWidth="4.5"
              strokeLinecap="round"
              filter="url(#muse-halo-glow)"
              initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Signature 3 Orbital Dots on the Right Arc */}
            <motion.circle
              cx="404"
              cy="260"
              r="7.5"
              fill="#FFFFFF"
              stroke="#38BDF8"
              strokeWidth="2"
              filter="url(#muse-halo-glow)"
              initial={shouldReduceMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.95 }}
            />
            <motion.circle
              cx="396"
              cy="288"
              r="5"
              fill="#FFFFFF"
              stroke="#38BDF8"
              strokeWidth="1.5"
              initial={shouldReduceMotion ? { scale: 1, opacity: 0.9 } : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 0.9 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 1.05 }}
            />
            <motion.circle
              cx="386"
              cy="312"
              r="3.2"
              fill="#FFFFFF"
              stroke="#F4C542"
              strokeWidth="1.2"
              initial={shouldReduceMotion ? { scale: 1, opacity: 0.85 } : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 0.85 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 1.15 }}
            />
          </svg>

          {/* Sculptural Transparent PNG Cutout Rising Dramatically on Scroll */}
          <motion.img
            src={assetUrl('/images/agenda-cybernetic-muse-cutout.png')}
            alt=""
            loading="lazy"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 84, x: 36, scale: 0.93 }
            }
            whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 block h-auto w-full select-none drop-shadow-[-16px_12px_34px_rgba(7,18,36,0.14)]"
          />
        </motion.div>
      </div>

      {/* ================= MAIN CONTENT CONTAINER ================= */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Clean Pure-White Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-12 max-w-[560px]"
        >
          <h2 className="type-h2 text-[#071224]">
            Five Talking Points.{' '}
            <span className="text-[#D49B00]">Two Days.</span>
          </h2>
          <p className="mt-3 max-w-[54ch] text-[15.5px] sm:text-[16px] leading-relaxed text-[#475569]">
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

        {/* Mobile/Tablet Clean Cybernetic Muse Accent (keeps cards 100% readable on small screens) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 36, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-6 flex w-[210px] sm:w-[250px] justify-center lg:hidden"
        >
          <img
            src={assetUrl('/images/agenda-cybernetic-muse-cutout.png')}
            alt="Futuristic Enterprise AI cybernetic sculpture"
            loading="lazy"
            className="h-auto w-full select-none"
          />
        </motion.div>

        {/* ================= 4-UP EDITORIAL PILLAR SLIDER ================= */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') handleStep('prev');
            if (e.key === 'ArrowRight') handleStep('next');
          }}
          className="relative z-10"
        >
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Five Talking Points"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            className="-mx-2.5 overflow-hidden px-0 py-4 -my-4 select-none cursor-grab active:cursor-grabbing"
          >
            <motion.div
              animate={{ x: `-${currentIndex * (100 / visibleCount)}%` }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.15 }
                  : { type: 'spring', stiffness: 250, damping: 30, mass: 0.9 }
              }
              className="flex items-stretch"
            >
              {TALKING_POINTS.map((pillar, idx) => (
                <div
                  key={pillar.index}
                  style={{ width: `${100 / visibleCount}%` }}
                  className="shrink-0 px-2.5 flex"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 30, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      duration: 0.58,
                      delay: Math.min(idx * 0.07, 0.28),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative flex w-full flex-col overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white shadow-[0_14px_38px_rgba(7,18,36,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0091F0]/60 hover:shadow-[0_24px_54px_rgba(7,18,36,0.13)]"
                  >
                    {/* Clean Unmerged Top AI Visual with Crisp Gold Cut */}
                    <div className="pointer-events-none relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/11] w-full shrink-0 overflow-hidden border-b-[2px] border-[#F4C542] bg-[#071224]">
                      <img
                        src={assetUrl(pillar.image)}
                        alt={pillar.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_18%] lg:object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    </div>

                    {/* Crisp White Card Body — Spacious 4-Up Editorial Framing */}
                    <div className="relative z-10 flex flex-1 flex-col bg-white px-5 py-5 sm:px-6 sm:py-6">
                      <h3 className="font-display text-[19px] xl:text-[20.5px] font-bold leading-[1.24] tracking-[-0.02em] text-[#071224] transition-colors duration-300 group-hover:text-[#0066B8]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.62] text-[#475569]">
                        {pillar.description}
                      </p>
                    </div>

                    {/* Golden Highlight Bottom Reveal Bar */}
                    <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left scale-x-0 bg-[#F4C542] transition-transform duration-300 group-hover:scale-x-100" />
                  </motion.article>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Sleek Slider Navigation Bar (z-40 on left/center so controls stay 100% clear of the right-side muse) */}
          <div className="relative z-40 mt-8 flex flex-wrap items-center gap-5 lg:pr-[340px]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleStep('prev')}
                aria-label="Previous talking point"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE4EE] bg-white text-[#071224] shadow-xs transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542] active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Agenda slide position">
                {Array.from({ length: maxIndex + 1 }, (_, slideIdx) => {
                  const isActive = slideIdx === currentIndex;
                  return (
                    <button
                      key={slideIdx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View slide ${slideIdx + 1}`}
                      onClick={() => setCurrentIndex(slideIdx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-9 bg-[#D49B00]'
                          : 'w-2 bg-[#071224]/20 hover:bg-[#071224]/45'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleStep('next')}
                aria-label="Next talking point"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE4EE] bg-white text-[#071224] shadow-xs transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542] active:scale-95"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setIsAutoPlay((prev) => !prev)}
                aria-label={isAutoPlay ? 'Pause agenda slider' : 'Play agenda slider'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE4EE] bg-white text-[#475569] shadow-xs transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542]"
              >
                {isAutoPlay ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#64748B] tabular-nums">
              Showing{' '}
              <span className="text-[#071224]">
                {visibleCount === 1 ? firstVisibleNum : `${firstVisibleNum}–${lastVisibleNum}`}
              </span>{' '}
              of 0{total} Pillars
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
