import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { OFFICIAL_LINKS, TALKING_POINTS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

type BreakpointMode = 'desktop' | 'tablet' | 'mobile';

function getBreakpointMode(width: number): BreakpointMode {
  if (width >= 1024) return 'desktop';
  if (width >= 768) return 'tablet';
  return 'mobile';
}

interface SlotGeometry {
  left: string;
  width: string;
  top: number;
  height: number;
  zIndex: number;
  isHero: boolean;
}

function getSlotGeometry(rel: number, mode: BreakpointMode): SlotGeometry {
  if (mode === 'desktop') {
    // Stage height = 400px; inactive ribbon = 244px vertically centered (top: 78px)
    // Flush 0px-gap layout: [21% prev] [35% HERO] [22% next1] [22% next2] = 100%
    if (rel === -1) {
      return { left: '0%', width: '21%', top: 78, height: 244, zIndex: 10, isHero: false };
    }
    if (rel === 0) {
      return { left: '21%', width: '35%', top: 0, height: 400, zIndex: 30, isHero: true };
    }
    if (rel === 1) {
      return { left: '56%', width: '22%', top: 78, height: 244, zIndex: 12, isHero: false };
    }
    return { left: '78%', width: '22%', top: 78, height: 244, zIndex: 11, isHero: false };
  }

  if (mode === 'tablet') {
    // Stage height = 360px; inactive ribbon = 228px vertically centered (top: 66px)
    // Flush 3-slot layout: [20% prev] [54% HERO] [26% next1] = 100%
    if (rel === -1) {
      return { left: '0%', width: '20%', top: 66, height: 228, zIndex: 10, isHero: false };
    }
    if (rel === 0) {
      return { left: '20%', width: '54%', top: 0, height: 360, zIndex: 30, isHero: true };
    }
    return { left: '74%', width: '26%', top: 66, height: 228, zIndex: 12, isHero: false };
  }

  // Mobile: Stage height = 335px; flush peeking side cards + compact center hero
  // [9% prev peek] [82% HERO] [9% next peek] = 100%
  if (rel === -1) {
    return { left: '-12%', width: '21%', top: 56, height: 223, zIndex: 10, isHero: false };
  }
  if (rel === 0) {
    return { left: '9%', width: '82%', top: 0, height: 335, zIndex: 30, isHero: true };
  }
  return { left: '91%', width: '21%', top: 56, height: 223, zIndex: 12, isHero: false };
}

function getVisibleOffsets(mode: BreakpointMode): number[] {
  if (mode === 'desktop') return [-1, 0, 1, 2];
  return [-1, 0, 1];
}

export const AgendaSection: React.FC = () => {
  const [mode, setMode] = useState<BreakpointMode>(() =>
    typeof window !== 'undefined' ? getBreakpointMode(window.innerWidth) : 'desktop'
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const pointerStartX = useRef<number | null>(null);
  const total = TALKING_POINTS.length;

  useEffect(() => {
    const onResize = () => setMode(getBreakpointMode(window.innerWidth));
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const goToIndex = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeIndex) return;
      const forwardSteps = (targetIdx - activeIndex + total) % total;
      const backwardSteps = (activeIndex - targetIdx + total) % total;
      setDirection(forwardSteps <= backwardSteps ? 1 : -1);
      setActiveIndex(targetIdx);
    },
    [activeIndex, total]
  );

  const handleStep = useCallback(
    (stepDir: 'prev' | 'next') => {
      setDirection(stepDir === 'next' ? 1 : -1);
      setActiveIndex((prev) =>
        stepDir === 'next' ? (prev + 1) % total : (prev - 1 + total) % total
      );
    },
    [total]
  );

  // Gentle auto-advance every 5.5s (pauses on hover or reduced motion)
  useEffect(() => {
    if (!isAutoPlay || isHovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      handleStep('next');
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isAutoPlay, isHovered, shouldReduceMotion, handleStep]);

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

  const stageHeight = mode === 'desktop' ? 400 : mode === 'tablet' ? 360 : 335;
  const visibleOffsets = getVisibleOffsets(mode);
  const visibleCards = visibleOffsets.map((rel) => {
    const idx = (activeIndex + rel + total) % total;
    return {
      rel,
      idx,
      pillar: TALKING_POINTS[idx],
      geom: getSlotGeometry(rel, mode),
    };
  });

  const progressPercent = ((activeIndex + 1) / total) * 100;

  return (
    <section
      id="agenda"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') handleStep('prev');
        if (e.key === 'ArrowRight') handleStep('next');
      }}
      className="relative scroll-mt-24 overflow-x-clip border-t border-[#E2E8F0] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Exact Approved Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="type-h2 text-[#071224]">
              Five Talking Points.{' '}
              <span className="text-[#D49B00]">Two Days.</span>
            </h2>
            <p className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-[#475569]">
              Workforce restructuring, operating-model change, and verified ROI run across all five.
            </p>
          </div>

          <a
            href={OFFICIAL_LINKS.agenda}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-[4px] bg-[#F4C542] px-6 text-[14.5px] font-semibold text-[#071224] shadow-[0_10px_28px_rgba(244,197,66,0.22)] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
          >
            <span>Explore the Agenda</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Flush Asymmetric Editorial Spotlight Stage (Matches Reference Architecture) */}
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
          className="relative select-none"
        >
          {/* Generous vertical room prevents any clipping of the active spotlight drop shadow */}
          <div className="relative overflow-x-clip py-10 -my-10">
            <div
              className="relative w-full cursor-grab active:cursor-grabbing"
              style={{ height: `${stageHeight}px` }}
            >
              <AnimatePresence initial={false} custom={direction}>
                {visibleCards.map(({ idx, pillar, geom }) => {
                  const isHero = geom.isHero;
                  const restingTop = mode === 'desktop' ? 78 : mode === 'tablet' ? 66 : 56;
                  const restingHeight = mode === 'desktop' ? 244 : mode === 'tablet' ? 228 : 223;

                  return (
                    <motion.article
                      key={pillar.index}
                      custom={direction}
                      variants={{
                        enter: (customDir: number) =>
                          shouldReduceMotion
                            ? {
                                opacity: 0,
                                left: geom.left,
                                width: geom.width,
                                top: geom.top,
                                height: geom.height,
                                zIndex: geom.zIndex,
                              }
                            : {
                                left: customDir > 0 ? '100%' : '-22%',
                                width: '22%',
                                top: restingTop,
                                height: restingHeight,
                                opacity: 0,
                                zIndex: 5,
                              },
                        center: {
                          left: geom.left,
                          width: geom.width,
                          top: geom.top,
                          height: geom.height,
                          opacity: 1,
                          zIndex: geom.zIndex,
                        },
                        exit: (customDir: number) =>
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : {
                                left: customDir > 0 ? '-22%' : '100%',
                                width: '22%',
                                top: restingTop,
                                height: restingHeight,
                                opacity: 0,
                                zIndex: 4,
                              },
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.2 }
                          : {
                              duration: 0.68,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                      onClick={() => {
                        if (!isHero) goToIndex(idx);
                      }}
                      className={`group absolute overflow-hidden rounded-none bg-[#071224] will-change-transform ${
                        isHero
                          ? 'shadow-[0_34px_70px_-16px_rgba(7,18,36,0.38),-18px_22px_48px_-18px_rgba(7,18,36,0.22)]'
                          : 'cursor-pointer'
                      }`}
                    >
                      {/* Full-bleed Pillar Visual */}
                      <img
                        src={assetUrl(pillar.image)}
                        alt={pillar.title}
                        loading="eager"
                        draggable={false}
                        className={`h-full w-full object-cover object-center transition-transform duration-700 ease-out ${
                          isHero ? 'scale-[1.01]' : 'scale-100 group-hover:scale-[1.06]'
                        }`}
                      />

                      {/* Atmospheric Scrim: rich bottom gradient on active hero, subtle dark wash on adjacent slots */}
                      {isHero ? (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030814]/98 via-[#030814]/76 via-[46%] to-[#030814]/10"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030814]/88 via-[#030814]/34 to-[#030814]/20 transition-opacity duration-300 group-hover:opacity-75"
                        />
                      )}

                      {/* Subtle hairline divider on flush side cards so adjacent dark photos stay crisp */}
                      {!isHero && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 border-r border-white/10"
                        />
                      )}

                      {/* Card Typography Overlay */}
                      {isHero ? (
                        <motion.div
                          key={`hero-copy-${pillar.index}`}
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 xl:p-7"
                        >
                          {/* Sharp Emblem Index Badge + Day Label */}
                          <div className="mb-2.5 flex items-center gap-2.5">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] bg-[#F4C542] font-display text-[11.5px] font-bold tracking-tight text-[#071224]">
                              {pillar.index}
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4C542]">
                              {pillar.dayLabel}
                            </span>
                          </div>

                          <h3 className="font-display text-[20px] sm:text-[23px] xl:text-[25px] font-bold leading-[1.16] tracking-[-0.025em] text-white">
                            {pillar.title}
                          </h3>

                          <p className="mt-2 text-[13px] sm:text-[13.5px] xl:text-[14px] leading-[1.52] text-white/86">
                            {pillar.description}
                          </p>

                          {/* Signature Gold Accent Bottom Edge */}
                          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#F4C542]" />
                        </motion.div>
                      ) : (
                        <div className="hidden md:block absolute inset-x-0 bottom-0 z-10 p-4">
                          <span className="block font-display text-[11px] font-bold tracking-[0.12em] text-[#F4C542]">
                            {pillar.index}
                          </span>
                          <p className="mt-0.5 font-display text-[14px] xl:text-[15px] font-bold leading-[1.22] tracking-[-0.01em] text-white transition-colors group-hover:text-[#F4C542]">
                            {pillar.shortTitle}
                          </p>
                        </div>
                      )}
                    </motion.article>
                  );
                })}
              </AnimatePresence>

              {/* Desktop Bottom Pockets — tucked cleanly into the space beneath the shorter side cards */}
              {mode === 'desktop' && (
                <>
                  {/* Bottom-Left Pocket (under Slot 0: 0%..21%) — Prev / Next / Play-Pause */}
                  <div className="pointer-events-auto absolute bottom-2 left-0 z-20 flex w-[21%] items-center gap-2 pr-4">
                    <button
                      type="button"
                      onClick={() => handleStep('prev')}
                      aria-label="Previous talking point"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE4EE] bg-white text-[#071224] transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542] active:scale-95"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep('next')}
                      aria-label="Next talking point"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE4EE] bg-white text-[#071224] transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542] active:scale-95"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAutoPlay((prev) => !prev)}
                      aria-label={isAutoPlay ? 'Pause agenda slider' : 'Play agenda slider'}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE4EE] bg-white text-[#64748B] transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542]"
                    >
                      {isAutoPlay ? (
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Bottom-Right Pocket (under Slots 2 & 3: 56%..100%) — Exact Reference Progress Line + 1 2 3 4 5 */}
                  <div className="pointer-events-auto absolute right-0 bottom-2 z-20 flex w-[44%] items-center justify-end gap-7 pl-6">
                    {/* Thin Progress Track with Brand Gold Active Fill */}
                    <div
                      aria-hidden="true"
                      className="relative h-[2px] flex-1 max-w-[230px] overflow-hidden bg-[#DCE4EE]"
                    >
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-[#D49B00]"
                        animate={{ width: `${progressPercent}%` }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>

                    {/* Oversized Active Number + Subtle Sibling Numbers */}
                    <div
                      role="tablist"
                      aria-label="Talking points navigation"
                      className="flex items-baseline gap-3.5"
                    >
                      {TALKING_POINTS.map((pillar, idx) => {
                        const isCurrent = idx === activeIndex;
                        return (
                          <button
                            key={pillar.index}
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            aria-label={`Show talking point ${idx + 1}: ${pillar.title}`}
                            onClick={() => goToIndex(idx)}
                            className={`font-display leading-none transition-all duration-300 ${
                              isCurrent
                                ? 'text-[34px] xl:text-[38px] font-bold text-[#071224]'
                                : 'text-[15px] font-medium text-[#94A3B8] hover:text-[#071224]'
                            }`}
                          >
                            {idx + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile & Tablet Navigation Bar (Same Reference Progress Line + Oversized Active Number) */}
          {mode !== 'desktop' && (
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep('prev')}
                  aria-label="Previous talking point"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE4EE] bg-white text-[#071224] transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542] active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep('next')}
                  aria-label="Next talking point"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE4EE] bg-white text-[#071224] transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542] active:scale-95"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsAutoPlay((prev) => !prev)}
                  aria-label={isAutoPlay ? 'Pause agenda slider' : 'Play agenda slider'}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE4EE] bg-white text-[#64748B] transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542]"
                >
                  {isAutoPlay ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex flex-1 items-center justify-end gap-4 sm:gap-6">
                <div
                  aria-hidden="true"
                  className="relative h-[2px] flex-1 max-w-[140px] sm:max-w-[190px] overflow-hidden bg-[#DCE4EE]"
                >
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-[#D49B00]"
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                <div
                  role="tablist"
                  aria-label="Talking points navigation"
                  className="flex items-baseline gap-2.5 sm:gap-3"
                >
                  {TALKING_POINTS.map((pillar, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={pillar.index}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Show talking point ${idx + 1}: ${pillar.title}`}
                        onClick={() => goToIndex(idx)}
                        className={`font-display leading-none transition-all duration-300 ${
                          isCurrent
                            ? 'text-[28px] sm:text-[32px] font-bold text-[#071224]'
                            : 'text-[14px] font-medium text-[#94A3B8] hover:text-[#071224]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
