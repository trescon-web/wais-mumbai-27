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
  const heroStageRef = useRef<HTMLDivElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const [visibleCount, setVisibleCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getVisibleCards(window.innerWidth) : 4
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const total = TALKING_POINTS.length;
  const maxIndex = Math.max(0, total - visibleCount);

  useEffect(() => {
    const onResize = () => {
      const nextVisible = getVisibleCards(window.innerWidth);
      setVisibleCount(nextVisible);
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, total - nextVisible)));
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

  const firstVisibleNum = String(currentIndex + 1).padStart(2, '0');
  const lastVisibleNum = String(Math.min(total, currentIndex + visibleCount)).padStart(2, '0');

  return (
    <section
      id="agenda"
      className="relative overflow-hidden border-t border-[#D8E2EE] bg-white pb-20 sm:pb-24 lg:pb-28"
    >
      {/* ================= EDITORIAL CYBERNETIC AI SHOWCASE STAGE ================= */}
      <div
        ref={heroStageRef}
        className="relative overflow-hidden bg-gradient-to-b from-[#DCE2E8] via-[#E3E8EE] to-white"
      >
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-14 sm:pt-18 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Headline, Subtitle & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 lg:col-span-6 lg:pb-10"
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

            {/* Right Column: Cybernetic AI Muse Anchored Cleanly on the Right Side with Scroll Emergence + Parallax */}
            <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
              <motion.div
                style={shouldReduceMotion ? undefined : { y: museY, scale: museScale }}
                className="relative w-full max-w-[480px] sm:max-w-[540px] lg:max-w-[600px] xl:max-w-[640px] lg:-mr-6 xl:-mr-10 will-change-transform"
              >
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 46, scale: 0.94 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden"
                  style={{
                    maskImage:
                      'linear-gradient(90deg, transparent 0%, #000 18%, #000 84%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(90deg, transparent 0%, #000 18%, #000 84%, transparent 100%)',
                  }}
                >
                  <img
                    src={assetUrl('/images/agenda-cybernetic-muse.jpg')}
                    alt="Futuristic Enterprise AI cybernetic visual"
                    loading="lazy"
                    className="h-[280px] sm:h-[340px] lg:h-[370px] xl:h-[400px] w-full object-cover object-[54%_18%] select-none"
                  />
                  {/* Soft Top & Bottom Seamless Mist Transitions */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-12"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(220, 226, 232, 0.85) 0%, rgba(220, 226, 232, 0) 100%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.78) 62%, #FFFFFF 100%)',
                    }}
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Full-Width Bottom Pure-White Blend Leading Cleanly Into the 4-Up Slider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.85) 60%, #FFFFFF 100%)',
          }}
        />
      </div>

      {/* ================= 4-UP EDITORIAL PILLAR SLIDER (ALL 5 TALKING POINTS) ================= */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') handleStep('prev');
          if (e.key === 'ArrowRight') handleStep('next');
        }}
        className="relative z-20 mx-auto -mt-4 sm:-mt-6 lg:-mt-12 max-w-[1320px] px-4 sm:px-8 lg:px-10"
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

        {/* Sleek Slider Navigation Bar (Prev / Gold Progress Pills / Next / Pause + Range Count) */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#64748B] tabular-nums">
            Showing{' '}
            <span className="text-[#071224]">
              {visibleCount === 1 ? firstVisibleNum : `${firstVisibleNum}–${lastVisibleNum}`}
            </span>{' '}
            of 0{total} Pillars
          </div>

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
        </div>
      </div>
    </section>
  );
};
