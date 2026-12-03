import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { REACH_METRICS, SERIES_HIGHLIGHTS } from '../data/siteData';
import { AnimatedCounter, EXECUTIVE_EASE, ScrollReveal } from './ScrollReveal';

type MetricsTab = 'highlights' | 'reach';

const AUTO_SHIFT_MS = 4500;

const TAB_CONFIG: Record<
  MetricsTab,
  {
    label: string;
    headingLead: string;
    headingAccent: string;
    description: string;
    metrics: typeof SERIES_HIGHLIGHTS;
  }
> = {
  highlights: {
    label: 'Series Highlights',
    headingLead: 'Series',
    headingAccent: 'Highlights',
    description:
      'A decade of institutional continuity convening C-suite buyers, sovereign leaders, and enterprise AI pioneers across global markets.',
    metrics: SERIES_HIGHLIGHTS,
  },
  reach: {
    label: 'Our Reach',
    headingLead: 'Our',
    headingAccent: 'Reach',
    description:
      'Amplifying enterprise thought leadership across global business media, targeted executive networks, and direct CXO channels.',
    metrics: REACH_METRICS,
  },
};

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 56 : -56,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -56 : 56,
  }),
};

const headingVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 28 : -28,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -28 : 28,
  }),
};

export const SeriesHighlightsSection: React.FC = () => {
  const [[activeTab, direction], setSlide] = useState<[MetricsTab, number]>(['highlights', 1]);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const current = TAB_CONFIG[activeTab];

  const selectTab = useCallback((nextTab: MetricsTab) => {
    setSlide(([prev, prevDir]) =>
      prev === nextTab ? [prev, prevDir] : [nextTab, nextTab === 'reach' ? 1 : -1]
    );
  }, []);

  const toggleTab = useCallback(() => {
    setSlide(([prev]) =>
      prev === 'highlights' ? ['reach', 1] : ['highlights', -1]
    );
  }, []);

  // Track viewport visibility so auto-shifting runs smoothly while on screen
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

  // Continuous slider-style auto-shift between Series Highlights and Our Reach
  useEffect(() => {
    if (shouldReduceMotion || !isInView || isHovered || isFocused) return;

    const timer = window.setInterval(() => {
      toggleTab();
    }, AUTO_SHIFT_MS);

    return () => window.clearInterval(timer);
  }, [activeTab, isFocused, isHovered, isInView, shouldReduceMotion, toggleTab]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) >= 40) {
      selectTab(delta < 0 ? 'reach' : 'highlights');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="series-highlights"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className="relative border-t border-[#E2E8F0] bg-white py-14 sm:py-16 lg:py-[72px]"
    >
      <span id="our-reach" className="sr-only" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Compact Header + Auto-Gliding Segmented Switcher */}
        <ScrollReveal
          y={24}
          className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div className="min-w-0 overflow-hidden">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={activeTab}
                custom={direction}
                variants={shouldReduceMotion ? undefined : headingVariants}
                initial={shouldReduceMotion ? { opacity: 1 } : 'enter'}
                animate={shouldReduceMotion ? { opacity: 1 } : 'center'}
                exit={shouldReduceMotion ? { opacity: 1 } : 'exit'}
                transition={{ duration: 0.32, ease: EXECUTIVE_EASE }}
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
            {(['highlights', 'reach'] as MetricsTab[]).map((tabKey) => {
              const isSelected = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`metrics-panel-${tabKey}`}
                  id={`metrics-tab-${tabKey}`}
                  onClick={() => selectTab(tabKey)}
                  className={`relative flex-1 sm:flex-initial rounded-full px-4 sm:px-5 py-2 text-center text-[13px] sm:text-[13.5px] font-semibold transition-colors ${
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
                          ? { duration: 0.1 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-[#071224] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{TAB_CONFIG[tabKey].label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Horizontal Auto-Shifting 5-Column Typographic Ledger (Swipeable & Zero-Glitch) */}
        <ScrollReveal y={26} delay={0.08}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Series highlights and media reach slider"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            className="overflow-hidden border-y border-[#E2E8F0] select-none cursor-grab active:cursor-grabbing"
          >
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={activeTab}
                id={`metrics-panel-${activeTab}`}
                role="tabpanel"
                aria-labelledby={`metrics-tab-${activeTab}`}
                custom={direction}
                variants={shouldReduceMotion ? undefined : slideVariants}
                initial={shouldReduceMotion ? { opacity: 1 } : 'enter'}
                animate={shouldReduceMotion ? { opacity: 1 } : 'center'}
                exit={shouldReduceMotion ? { opacity: 1 } : 'exit'}
                transition={{ duration: 0.36, ease: EXECUTIVE_EASE }}
                className="grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-px bg-[#E2E8F0]"
              >
                {current.metrics.map((item, idx) => {
                  const spanClass =
                    idx === 0
                      ? 'col-span-2 sm:col-span-2 lg:col-span-1'
                      : idx < 3
                        ? 'col-span-1 sm:col-span-2 lg:col-span-1'
                        : 'col-span-1 sm:col-span-3 lg:col-span-1';

                  return (
                    <div
                      key={item.label}
                      className={`${spanClass} group relative flex flex-col justify-center bg-white px-4 py-5 sm:px-6 sm:py-7 lg:first:pl-0 transition-colors hover:bg-[#FAFBFD]`}
                    >
                      <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#F4C542] transition-transform duration-300 group-hover:scale-x-100" />
                      <div className="font-display text-[28px] sm:text-[32px] lg:text-[36px] font-bold leading-none tracking-[-0.03em] tabular-nums text-[#071224]">
                        <AnimatedCounter value={item.value} />
                      </div>
                      <div className="mt-2 font-sans text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.09em] text-[#475569]">
                        {item.label}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
