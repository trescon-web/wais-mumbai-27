import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { OFFICIAL_LINKS, TALKING_POINTS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

const GAP_PX = 20;

function getVisibleCount(width: number): number {
  if (width >= 1024) return 4;
  if (width >= 768) return 3;
  if (width >= 640) return 2;
  return 1;
}

export const AgendaSection: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getVisibleCount(window.innerWidth) : 4
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const total = TALKING_POINTS.length;
  const maxIndex = Math.max(0, total - visibleCount);

  useEffect(() => {
    const onResize = () => {
      const nextVisible = getVisibleCount(window.innerWidth);
      const nextMax = Math.max(0, total - nextVisible);
      setVisibleCount(nextVisible);
      setCurrentIndex((prev) => Math.min(prev, nextMax));
    };
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [total]);

  // Auto-pause background AI processor video when scrolled offscreen or under reduced motion
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = bgVideoRef.current;
        if (!video) return;
        if (entry.isIntersecting && !shouldReduceMotion) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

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

  // Gentle auto-advance every 5s (pauses on hover or reduced motion)
  useEffect(() => {
    if (!isAutoPlay || isHovered || shouldReduceMotion || maxIndex === 0) return;
    const timer = window.setInterval(() => {
      handleStep('next');
    }, 5000);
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

  const stopCount = maxIndex + 1;

  return (
    <section
      ref={sectionRef}
      id="agenda"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') handleStep('prev');
        if (e.key === 'ArrowRight') handleStep('next');
      }}
      className="relative overflow-hidden border-t border-white/15 bg-[#0A2252] py-20 sm:py-24 lg:py-28"
    >
      {/* Full-Bleed AI Silicon Processor Looping Video Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <video
          key="agenda-ai-processor-bg"
          ref={bgVideoRef}
          autoPlay={!shouldReduceMotion}
          loop
          muted
          playsInline
          poster={assetUrl('/images/speakers-ai-processor-bg.jpg')}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.64] brightness-[1.12] contrast-[1.06] saturate-[1.18]"
        >
          <source src={assetUrl('/videos/speakers-ai-processor-bg.mp4')} type="video/mp4" />
        </video>

        {/* Soft Translucent Sapphire Veil — lets the blue & gold AI silicon glow shine clearly behind crisp white cards */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10, 34, 82, 0.56) 0%, rgba(12, 44, 102, 0.42) 48%, rgba(8, 28, 70, 0.72) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Exact Approved Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="type-h2 text-white">
              Five Talking Points.{' '}
              <span className="text-[#F4C542]">Two Days.</span>
            </h2>
            <p className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-[#D8E7FA]">
              Workforce restructuring, operating-model change, and verified ROI run across all five.
            </p>
          </div>

          <a
            href={OFFICIAL_LINKS.agenda}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-[4px] bg-[#F4C542] px-6 text-[14.5px] font-semibold text-[#071224] shadow-[0_10px_28px_rgba(244,197,66,0.28)] transition-all hover:bg-[#FAD364] active:scale-[0.98]"
          >
            <span>Explore the Agenda</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Responsive 4-Card Interactive Slider (4-up Desktop, 3-up Tablet, 2-up Small Tablet, 1-up Mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Five Talking Points"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          className="select-none cursor-grab active:cursor-grabbing"
        >
          {/* Generous vertical padding inside clip wrapper so card hover lift & shadows never clip */}
          <div className="-mx-2 -my-4 overflow-hidden px-2 py-4">
            <div
              className="flex items-stretch transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                gap: `${GAP_PX}px`,
                transform: `translate3d(calc(-${currentIndex} * ((100% + ${GAP_PX}px) / ${visibleCount})), 0, 0)`,
              }}
            >
              {TALKING_POINTS.map((pillar) => (
                <article
                  key={pillar.index}
                  style={{
                    flex: `0 0 calc((100% - ${(visibleCount - 1) * GAP_PX}px) / ${visibleCount})`,
                  }}
                  className="group relative flex flex-col overflow-hidden rounded-[10px] border border-white/25 bg-white shadow-[0_20px_54px_rgba(3,12,32,0.36)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F4C542] hover:shadow-[0_28px_68px_rgba(3,12,32,0.48)]"
                >
                  {/* Clean Unmerged Top AI Visual with Crisp Gold Cut */}
                  <div className="pointer-events-none relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[1/0.86] w-full shrink-0 overflow-hidden border-b-[2px] border-[#F4C542] bg-[#071224]">
                    <img
                      src={assetUrl(pillar.image)}
                      alt={pillar.title}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover object-[50%_18%] lg:object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </div>

                  {/* Crisp White Card Body — Aligned Title & Description */}
                  <div className="relative z-10 flex flex-1 flex-col bg-white px-5 py-5 sm:px-6 sm:py-6">
                    <h3 className="font-display text-[19px] xl:text-[20px] font-bold leading-[1.24] tracking-[-0.02em] text-[#071224] transition-colors duration-300 group-hover:text-[#0066B8]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.62] text-[#475569]">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Golden Highlight Bottom Reveal Bar */}
                  <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left scale-x-0 bg-[#F4C542] transition-transform duration-300 group-hover:scale-x-100" />
                </article>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Centered Slider Navigation Controls & Gold Indicators */}
        {stopCount > 1 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => handleStep('prev')}
              aria-label="Previous talking point"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all hover:border-[#F4C542] hover:bg-[#F4C542] hover:text-[#06183D] active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Agenda slider pages">
              {Array.from({ length: stopCount }).map((_, idx) => {
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Show agenda slide ${idx + 1} of ${stopCount}`}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? 'w-9 bg-[#F4C542]'
                        : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStep('next')}
              aria-label="Next talking point"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all hover:border-[#F4C542] hover:bg-[#F4C542] hover:text-[#06183D] active:scale-95"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsAutoPlay((prev) => !prev)}
              aria-label={isAutoPlay ? 'Pause agenda slider' : 'Play agenda slider'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#D8E7FA] backdrop-blur-sm transition-all hover:border-[#F4C542] hover:bg-[#F4C542] hover:text-[#06183D]"
            >
              {isAutoPlay ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
