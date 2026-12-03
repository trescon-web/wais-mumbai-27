import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { REACH_METRICS, SERIES_HIGHLIGHTS } from '../data/siteData';
import { AnimatedCounter, EXECUTIVE_EASE, ScrollReveal } from './ScrollReveal';

type MetricsTab = 'highlights' | 'reach';

const AUTO_SHIFT_MS = 4800;

const SLIDES: Record<
  MetricsTab,
  {
    key: MetricsTab;
    label: string;
    headingLead: string;
    headingAccent: string;
    description: string;
    metrics: typeof SERIES_HIGHLIGHTS;
  }
> = {
  highlights: {
    key: 'highlights',
    label: 'Series Highlights',
    headingLead: 'Series',
    headingAccent: 'Highlights',
    description:
      'A decade of institutional continuity convening C-suite buyers, sovereign leaders, and enterprise AI pioneers across global markets.',
    metrics: SERIES_HIGHLIGHTS,
  },
  reach: {
    key: 'reach',
    label: 'Our Reach',
    headingLead: 'Our',
    headingAccent: 'Reach',
    description:
      'Amplifying enterprise thought leadership across global business media, targeted executive networks, and direct CXO channels.',
    metrics: REACH_METRICS,
  },
};

const SLIDE_LIST = [SLIDES.highlights, SLIDES.reach];

export const SeriesHighlightsSection: React.FC = () => {
  const [{ activeTab, hasSwitched }, setTabState] = useState<{
    activeTab: MetricsTab;
    hasSwitched: boolean;
  }>({ activeTab: 'highlights', hasSwitched: false });
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const current = SLIDES[activeTab];
  const isAutoActive = !shouldReduceMotion && isInView && !isHovered && !isFocused;

  const selectTab = useCallback((nextTab: MetricsTab) => {
    setTabState((prev) =>
      prev.activeTab === nextTab ? prev : { activeTab: nextTab, hasSwitched: true }
    );
  }, []);

  const toggleTab = useCallback(() => {
    setTabState((prev) => ({
      activeTab: prev.activeTab === 'highlights' ? 'reach' : 'highlights',
      hasSwitched: true,
    }));
  }, []);

  // Track viewport visibility so upward auto-transitions run cleanly while on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth periodic upward slide transition between Series Highlights and Our Reach
  useEffect(() => {
    if (!isAutoActive) return;

    const timer = window.setInterval(() => {
      toggleTab();
    }, AUTO_SHIFT_MS);

    return () => window.clearInterval(timer);
  }, [activeTab, isAutoActive, toggleTab]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) >= 42) {
      selectTab(delta < 0 ? 'reach' : 'highlights');
    }
  };

  const slideDuration = shouldReduceMotion ? 0.01 : 0.58;

  return (
    <section
      ref={sectionRef}
      id="series-highlights"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') selectTab('reach');
        if (e.key === 'ArrowLeft') selectTab('highlights');
      }}
      className="relative border-t border-[#E2E8F0] bg-white pt-14 sm:pt-16 lg:pt-[72px] pb-6 sm:pb-8 lg:pb-9"
    >
      <span id="our-reach" className="sr-only" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Masked Upward-Slide Header (Zero Layout Shift) + Segmented Tab Switcher */}
        <ScrollReveal
          y={24}
          className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          {/* Invisible 1x1 grid sizers guarantee rock-steady height (CLS = 0) across mobile/desktop */}
          <div className="grid min-w-0 flex-1 overflow-hidden">
            {SLIDE_LIST.map((slide) => (
              <div
                key={`sizer-${slide.key}`}
                aria-hidden="true"
                className="invisible pointer-events-none select-none col-start-1 row-start-1 pr-2"
              >
                <div className="type-h2">{slide.headingLead} {slide.headingAccent}</div>
                <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed">{slide.description}</p>
              </div>
            ))}

            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={activeTab}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -26 }}
                transition={{ duration: slideDuration, ease: EXECUTIVE_EASE }}
                className="col-start-1 row-start-1 pr-2 will-change-transform"
              >
                <h2 className="type-h2 text-[#071224]">
                  {current.headingLead}{' '}
                  <span className="text-[#D49B00]">{current.headingAccent}</span>
                </h2>
                <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#475569]">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            role="tablist"
            aria-label="Global series highlights and media reach"
            className="inline-flex w-full sm:w-auto shrink-0 rounded-full border border-[#DCE4EE] bg-[#F6F8FC] p-1 lg:self-end"
          >
            {SLIDE_LIST.map((slide) => {
              const isSelected = activeTab === slide.key;
              return (
                <button
                  key={slide.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`metrics-panel-${slide.key}`}
                  id={`metrics-tab-${slide.key}`}
                  onClick={() => selectTab(slide.key)}
                  className={`relative flex-1 sm:flex-initial whitespace-nowrap rounded-full px-4 sm:px-5 py-2 text-center text-[13px] sm:text-[13.5px] font-semibold transition-colors duration-300 ${
                    isSelected
                      ? 'text-[#F4C542]'
                      : 'text-[#475569] hover:text-[#071224]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="impact-tab-pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[#071224] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{slide.label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Persistent 5-Column Ledger with Masked Staggered Upward-Slide Cells (Zero Layout Shift) */}
        <ScrollReveal y={26} delay={0.08}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Series highlights and media reach"
            aria-live="polite"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            className="relative overflow-hidden border-y border-[#E2E8F0]"
          >
            {/* Subtle Gold Auto-Advance Progress Hairline Along Top Edge */}
            {!shouldReduceMotion && (
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] overflow-hidden bg-transparent">
                <motion.div
                  key={`${activeTab}-${isAutoActive ? 'run' : 'hold'}`}
                  initial={{ scaleX: 0, opacity: isAutoActive ? 1 : 0 }}
                  animate={{
                    scaleX: isAutoActive ? 1 : 0,
                    opacity: isAutoActive ? 1 : 0,
                  }}
                  transition={
                    isAutoActive
                      ? {
                          scaleX: { duration: AUTO_SHIFT_MS / 1000, ease: 'linear' },
                          opacity: { duration: 0.35, ease: EXECUTIVE_EASE },
                        }
                      : { duration: 0.25, ease: EXECUTIVE_EASE }
                  }
                  style={{ transformOrigin: '0% 50%' }}
                  className="h-full w-full bg-gradient-to-r from-[#D49B00]/65 via-[#F4C542] to-[#D49B00]"
                />
              </div>
            )}

            <div
              id={`metrics-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`metrics-tab-${activeTab}`}
              className="grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-px bg-[#E2E8F0]"
            >
              {current.metrics.map((item, idx) => {
                const spanClass =
                  idx === 0
                    ? 'col-span-2 sm:col-span-2 lg:col-span-1'
                    : idx < 3
                      ? 'col-span-1 sm:col-span-2 lg:col-span-1'
                      : 'col-span-1 sm:col-span-3 lg:col-span-1';

                const cellDelay = shouldReduceMotion ? 0 : idx * 0.045;

                return (
                  <div
                    key={idx}
                    className={`${spanClass} group relative overflow-hidden bg-white px-4 py-5 sm:px-6 sm:py-7 lg:first:pl-0 transition-colors duration-300 hover:bg-[#FAFBFD]`}
                  >
                    <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#F4C542] transition-transform duration-300 group-hover:scale-x-100" />

                    {/* Masked 1x1 Grid Cell prevents height shifts while items glide upward */}
                    <div className="grid overflow-hidden">
                      {SLIDE_LIST.map((slide) => (
                        <div
                          key={`cell-sizer-${slide.key}-${idx}`}
                          aria-hidden="true"
                          className="invisible pointer-events-none select-none col-start-1 row-start-1 flex flex-col justify-center"
                        >
                          <div className="font-display text-[28px] sm:text-[32px] lg:text-[36px] font-bold leading-none tracking-[-0.03em] tabular-nums">
                            {slide.metrics[idx].value}
                          </div>
                          <div className="mt-2 font-sans text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.09em]">
                            {slide.metrics[idx].label}
                          </div>
                        </div>
                      ))}

                      <AnimatePresence initial={false} mode="sync">
                        <motion.div
                          key={`${activeTab}-${item.label}`}
                          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -28 }}
                          transition={{
                            duration: slideDuration,
                            delay: cellDelay,
                            ease: EXECUTIVE_EASE,
                          }}
                          className="col-start-1 row-start-1 flex flex-col justify-center will-change-transform"
                        >
                          <div className="font-display text-[28px] sm:text-[32px] lg:text-[36px] font-bold leading-none tracking-[-0.03em] tabular-nums text-[#071224]">
                            {hasSwitched ? item.value : <AnimatedCounter value={item.value} />}
                          </div>
                          <div className="mt-2 font-sans text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.09em] text-[#475569]">
                            {item.label}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
