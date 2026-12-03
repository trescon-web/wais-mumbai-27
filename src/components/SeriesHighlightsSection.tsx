import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { REACH_METRICS, SERIES_HIGHLIGHTS } from '../data/siteData';
import { AnimatedCounter, EXECUTIVE_EASE, ScrollReveal } from './ScrollReveal';

type MetricsTab = 'highlights' | 'reach';

const AUTO_SHIFT_MS = 4500;

const SLIDES: Array<{
  key: MetricsTab;
  label: string;
  headingLead: string;
  headingAccent: string;
  description: string;
  metrics: typeof SERIES_HIGHLIGHTS;
}> = [
  {
    key: 'highlights',
    label: 'Series Highlights',
    headingLead: 'Series',
    headingAccent: 'Highlights',
    description:
      'A decade of institutional continuity convening C-suite buyers, sovereign leaders, and enterprise AI pioneers across global markets.',
    metrics: SERIES_HIGHLIGHTS,
  },
  {
    key: 'reach',
    label: 'Our Reach',
    headingLead: 'Our',
    headingAccent: 'Reach',
    description:
      'Amplifying enterprise thought leadership across global business media, targeted executive networks, and direct CXO channels.',
    metrics: REACH_METRICS,
  },
];

export const SeriesHighlightsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MetricsTab>('highlights');
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeIndex = activeTab === 'highlights' ? 0 : 1;
  const isAutoActive = !shouldReduceMotion && isInView && !isHovered && !isFocused && !isDragging;

  const selectTab = useCallback((nextTab: MetricsTab) => {
    setActiveTab(nextTab);
  }, []);

  const toggleTab = useCallback(() => {
    setActiveTab((prev) => (prev === 'highlights' ? 'reach' : 'highlights'));
  }, []);

  // Track viewport visibility so auto-sliding runs smoothly whenever on screen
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

  // Continuous slider auto-advance between Series Highlights and Our Reach
  useEffect(() => {
    if (!isAutoActive) return;

    const timer = window.setInterval(() => {
      toggleTab();
    }, AUTO_SHIFT_MS);

    return () => window.clearInterval(timer);
  }, [activeTab, isAutoActive, toggleTab]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
    setIsDragging(true);
    setDragOffsetPx(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const rawDelta = e.clientX - pointerStartX.current;
    // Soft elastic resistance when pulling past the active edge
    const atLeftEdge = activeIndex === 0 && rawDelta > 0;
    const atRightEdge = activeIndex === 1 && rawDelta < 0;
    const damped = atLeftEdge || atRightEdge ? rawDelta * 0.25 : rawDelta;
    setDragOffsetPx(Math.max(-180, Math.min(180, damped)));
  };

  const finishDrag = (clientX: number) => {
    if (pointerStartX.current === null) return;
    const delta = clientX - pointerStartX.current;
    pointerStartX.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
    if (Math.abs(delta) >= 42) {
      selectTab(delta < 0 ? 'reach' : 'highlights');
    }
  };

  const trackTransform = `translate3d(calc(${activeIndex === 0 ? '0%' : '-50%'} + ${dragOffsetPx}px), 0, 0)`;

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
        {/* Compact Header (2-Slide Synchronized Track) + Auto-Gliding Segmented Switcher */}
        <ScrollReveal
          y={24}
          className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div className="min-w-0 flex-1 overflow-hidden">
            <div
              className={`flex w-[200%] will-change-transform ${
                isDragging || shouldReduceMotion
                  ? ''
                  : 'transition-transform duration-[780ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
              style={{
                transform: `translate3d(${activeIndex === 0 ? '0%' : '-50%'}, 0, 0)`,
              }}
            >
              {SLIDES.map((slide) => {
                const isCurrent = activeTab === slide.key;
                return (
                  <div
                    key={slide.key}
                    aria-hidden={!isCurrent}
                    className={`w-1/2 shrink-0 pr-4 transition-opacity duration-500 ${
                      isCurrent ? 'opacity-100' : 'opacity-30'
                    }`}
                  >
                    <h2 className="type-h2 text-[#071224]">
                      {slide.headingLead}{' '}
                      <span className="text-[#D49B00]">{slide.headingAccent}</span>
                    </h2>
                    <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#475569]">
                      {slide.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Global series highlights and media reach"
            className="inline-flex w-full sm:w-auto shrink-0 rounded-full border border-[#DCE4EE] bg-[#F6F8FC] p-1 lg:self-end"
          >
            {SLIDES.map((slide) => {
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
                  className={`relative flex-1 sm:flex-initial whitespace-nowrap rounded-full px-4 sm:px-5 py-2 text-center text-[13px] sm:text-[13.5px] font-semibold transition-colors ${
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
                          : { type: 'spring', stiffness: 360, damping: 32 }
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

        {/* Continuous 2-Slide Physical Horizontal GPU Slider (Zero Blink, Drag-Responsive) */}
        <ScrollReveal y={26} delay={0.08}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Series highlights and media reach slider"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={(e) => finishDrag(e.clientX)}
            onPointerCancel={(e) => finishDrag(e.clientX)}
            className="relative overflow-hidden border-y border-[#E2E8F0] select-none touch-pan-y cursor-grab active:cursor-grabbing"
          >
            {/* Subtle Gold Auto-Slide Progress Hairline Along Top Edge */}
            {!shouldReduceMotion && (
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] overflow-hidden bg-transparent">
                <motion.div
                  key={`${activeTab}-${isAutoActive ? 'run' : 'hold'}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isAutoActive ? 1 : 0 }}
                  transition={
                    isAutoActive
                      ? { duration: AUTO_SHIFT_MS / 1000, ease: 'linear' }
                      : { duration: 0.25, ease: EXECUTIVE_EASE }
                  }
                  style={{ transformOrigin: '0% 50%' }}
                  className="h-full w-full bg-gradient-to-r from-[#D49B00]/65 via-[#F4C542] to-[#D49B00]"
                />
              </div>
            )}

            <div
              className={`flex w-[200%] will-change-transform ${
                isDragging || shouldReduceMotion
                  ? ''
                  : 'transition-transform duration-[780ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
              style={{ transform: trackTransform }}
            >
              {SLIDES.map((slide) => {
                const isCurrent = activeTab === slide.key;
                return (
                  <div
                    key={slide.key}
                    id={`metrics-panel-${slide.key}`}
                    role="tabpanel"
                    aria-labelledby={`metrics-tab-${slide.key}`}
                    aria-hidden={!isCurrent}
                    className={`grid w-1/2 shrink-0 grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-px bg-[#E2E8F0] transition-opacity duration-500 ${
                      isCurrent ? 'opacity-100' : 'opacity-45'
                    }`}
                  >
                    {slide.metrics.map((item, idx) => {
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
