import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { REACH_METRICS, SERIES_HIGHLIGHTS } from '../data/siteData';
import { AnimatedCounter, EXECUTIVE_EASE, REVEAL_VIEWPORT, ScrollReveal } from './ScrollReveal';

type MetricsTab = 'highlights' | 'reach';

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

export const SeriesHighlightsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MetricsTab>('highlights');
  const shouldReduceMotion = useReducedMotion();
  const current = TAB_CONFIG[activeTab];

  return (
    <section
      id="series-highlights"
      className="relative border-t border-[#E2E8F0] bg-white py-9 sm:py-11 lg:py-12"
    >
      <span id="our-reach" className="sr-only" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Compact Header + Segmented Tab Switcher */}
        <ScrollReveal
          y={24}
          className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="type-h2 text-[#071224]">
              {current.headingLead}{' '}
              <span className="text-[#D49B00]">{current.headingAccent}</span>
            </h2>
            <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#475569]">
              {current.description}
            </p>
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
                  onClick={() => setActiveTab(tabKey)}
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

        {/* Compact Unboxed 5-Column Typographic Ledger (Zero-Glitch Dividers Across Mobile/Tablet/Desktop) */}
        <ScrollReveal y={26} delay={0.08}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              id={`metrics-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`metrics-tab-${activeTab}`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EXECUTIVE_EASE }}
              className="grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-px border-y border-[#E2E8F0] bg-[#E2E8F0]"
            >
              {current.metrics.map((item, idx) => {
                const spanClass =
                  idx === 0
                    ? 'col-span-2 sm:col-span-2 lg:col-span-1'
                    : idx < 3
                      ? 'col-span-1 sm:col-span-2 lg:col-span-1'
                      : 'col-span-1 sm:col-span-3 lg:col-span-1';

                return (
                  <motion.div
                    key={item.label}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={REVEAL_VIEWPORT}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.06,
                      ease: EXECUTIVE_EASE,
                    }}
                    className={`${spanClass} group relative flex flex-col justify-center bg-white px-4 py-5 sm:px-6 sm:py-7 lg:first:pl-0 transition-colors hover:bg-[#FAFBFD]`}
                  >
                    <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#F4C542] transition-transform duration-300 group-hover:scale-x-100" />
                    <div className="font-display text-[28px] sm:text-[32px] lg:text-[36px] font-bold leading-none tracking-[-0.03em] tabular-nums text-[#071224]">
                      <AnimatedCounter value={item.value} />
                    </div>
                    <div className="mt-2 font-sans text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.09em] text-[#475569]">
                      {item.label}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </ScrollReveal>
      </div>
    </section>
  );
};
