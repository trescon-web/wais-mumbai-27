import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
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
    // Stage height = 364px; substantial side cards = 280px vertically centered (top: 42px)
    // Symmetrical 3-card flush 0px-gap layout: [31% prev] [38% HERO] [31% next] = 100%
    if (rel === -1) {
      return { left: '0%', width: '31%', top: 42, height: 280, zIndex: 10, isHero: false };
    }
    if (rel === 0) {
      return { left: '31%', width: '38%', top: 0, height: 364, zIndex: 30, isHero: true };
    }
    return { left: '69%', width: '31%', top: 42, height: 280, zIndex: 12, isHero: false };
  }

  if (mode === 'tablet') {
    // Stage height = 328px; larger side cards = 252px vertically centered (top: 38px)
    // Symmetrical 3-card flush layout: [28% prev] [44% HERO] [28% next] = 100%
    if (rel === -1) {
      return { left: '0%', width: '28%', top: 38, height: 252, zIndex: 10, isHero: false };
    }
    if (rel === 0) {
      return { left: '28%', width: '44%', top: 0, height: 328, zIndex: 30, isHero: true };
    }
    return { left: '72%', width: '28%', top: 38, height: 252, zIndex: 12, isHero: false };
  }

  // Mobile: Stage height = 322px; fuller peeking side cards + centered hero
  // [12% prev peek] [76% HERO] [12% next peek] = 100%
  if (rel === -1) {
    return { left: '-12%', width: '24%', top: 36, height: 250, zIndex: 10, isHero: false };
  }
  if (rel === 0) {
    return { left: '12%', width: '76%', top: 0, height: 322, zIndex: 30, isHero: true };
  }
  return { left: '88%', width: '24%', top: 36, height: 250, zIndex: 12, isHero: false };
}

const VISIBLE_OFFSETS = [-1, 0, 1] as const;

export const AgendaSection: React.FC = () => {
  const [mode, setMode] = useState<BreakpointMode>(() =>
    typeof window !== 'undefined' ? getBreakpointMode(window.innerWidth) : 'desktop'
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHovered, setIsHovered] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const pointerStartX = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isScrubbingRef = useRef(false);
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
    if (isHovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      handleStep('next');
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isHovered, shouldReduceMotion, handleStep]);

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

  const scrubToClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.min(0.9999, Math.max(0, (clientX - rect.left) / rect.width));
      const targetIdx = Math.floor(ratio * total);
      goToIndex(targetIdx);
    },
    [goToIndex, total]
  );

  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    isScrubbingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientX(e.clientX);
  };

  const onTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    e.stopPropagation();
    scrubToClientX(e.clientX);
  };

  const onTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    e.stopPropagation();
    isScrubbingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const stageHeight = mode === 'desktop' ? 364 : mode === 'tablet' ? 328 : 322;
  const visibleCards = VISIBLE_OFFSETS.map((rel) => {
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
                  const restingTop = mode === 'desktop' ? 42 : mode === 'tablet' ? 38 : 36;
                  const restingHeight = mode === 'desktop' ? 280 : mode === 'tablet' ? 252 : 250;
                  const sideWidth = mode === 'desktop' ? '31%' : mode === 'tablet' ? '28%' : '24%';
                  const offLeft = mode === 'desktop' ? '-31%' : mode === 'tablet' ? '-28%' : '-24%';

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
                                left: customDir > 0 ? '100%' : offLeft,
                                width: sideWidth,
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
                                left: customDir > 0 ? offLeft : '100%',
                                width: sideWidth,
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
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-x-0 bottom-0 z-10 px-6 py-6 sm:px-8 sm:py-7 xl:px-10 xl:py-8"
                        >
                          {/* Sharp Emblem Index Badge + Day Label */}
                          <div className="mb-2 flex items-center gap-2.5">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] bg-[#F4C542] font-display text-[11px] font-bold tracking-tight text-[#071224]">
                              {pillar.index}
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4C542]">
                              {pillar.dayLabel}
                            </span>
                          </div>

                          <h3 className="font-display text-[19px] sm:text-[22px] xl:text-[24px] font-bold leading-[1.16] tracking-[-0.02em] text-white">
                            {pillar.title}
                          </h3>

                          <p className="mt-2 text-[13px] sm:text-[13.5px] xl:text-[14px] leading-[1.5] text-white/86">
                            {pillar.description}
                          </p>

                          {/* Signature Gold Accent Bottom Edge */}
                          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#F4C542]" />
                        </motion.div>
                      ) : (
                        <div className="hidden md:block absolute inset-x-0 bottom-0 z-10 px-6 py-5 sm:px-7 sm:py-6 xl:px-8 xl:py-7">
                          <span className="block font-display text-[11.5px] font-bold tracking-[0.12em] text-[#F4C542]">
                            {pillar.index}
                          </span>
                          <p className="mt-1 font-display text-[15px] xl:text-[16.5px] font-bold leading-[1.22] tracking-[-0.01em] text-white transition-colors group-hover:text-[#F4C542]">
                            {pillar.shortTitle}
                          </p>
                        </div>
                      )}
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Centered Clickable & Draggable Gold Slider Track */}
          <div className="relative z-30 mt-9 flex justify-center">
            <div
              ref={trackRef}
              role="tablist"
              aria-label="Select talking point slide"
              onPointerDown={onTrackPointerDown}
              onPointerMove={onTrackPointerMove}
              onPointerUp={onTrackPointerUp}
              onPointerCancel={onTrackPointerUp}
              className="group/slider relative flex h-8 w-56 sm:w-64 lg:w-72 cursor-pointer touch-none items-center"
            >
              {/* Sleek Hairline Track + Animated Gold Fill */}
              <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#DCE4EE] transition-all duration-200 group-hover/slider:h-[5px]">
                <motion.div
                  className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-[#D49B00]"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Subtle Interactive Hover Segments Inside Track */}
                <div className="absolute inset-0 grid grid-cols-5">
                  {TALKING_POINTS.map((pillar, idx) => (
                    <span
                      key={pillar.index}
                      className={`h-full transition-colors ${
                        idx > activeIndex ? 'group-hover/slider:hover:bg-[#071224]/20' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* 5 Accessible Full-Height Click/Tap Target Segments */}
              <div className="absolute inset-0 grid grid-cols-5">
                {TALKING_POINTS.map((pillar, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={pillar.index}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Show talking point ${idx + 1}: ${pillar.title}`}
                      title={`${pillar.index} — ${pillar.shortTitle}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        goToIndex(idx);
                      }}
                      className="h-full w-full cursor-pointer bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D49B00]"
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
