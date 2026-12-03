import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, OFFICIAL_LINKS } from '../data/siteData';
import { EXECUTIVE_EASE, REVEAL_VIEWPORT, ScrollReveal } from './ScrollReveal';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="relative border-t border-[#D8E2EE] bg-[#F6F8FC] py-[54px] sm:py-[62px] lg:py-[72px]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Swiss Reading Room Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 2xl:top-32 lg:self-start">
            <ScrollReveal y={26}>
              <h2 className="type-h2 text-[#071224]">
                Frequently asked{' '}
                <span className="text-[#D49B00]">
                  questions.
                </span>
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#3D4F69]">
                Key details on delegate qualification, the five content pillars, Mumbai 2027 scheduling, and sponsor commercial standards.
              </p>

              <div className="mt-7 rounded-[4px] border border-[#D8E2EE] bg-white p-5">
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#0052A8]">
                  MUMBAI 2027 CONCIERGE
                </span>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#3D4F69]">
                  Need direct guidance on qualification, speaking slots, or commercial boardrooms?
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={OFFICIAL_LINKS.delegate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-between rounded-[3px] bg-[#F4C542] px-4 text-[13px] font-semibold text-[#071224] transition-colors hover:bg-[#E7B62D]"
                  >
                    <span>Check Delegate Qualification</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={OFFICIAL_LINKS.standards}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-between rounded-[3px] border border-[#BCCBDF] bg-[#F6F8FC] px-4 text-[13px] font-semibold text-[#071224] transition-colors hover:border-[#0052A8] hover:text-[#0052A8]"
                  >
                    <span>Commercial Standards</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* 7-Item Accessible Accordion */}
          <ScrollReveal y={28} delay={0.08} className="lg:col-span-8">
            <div className="overflow-hidden rounded-[4px] border border-[#D8E2EE] bg-white divide-y divide-[#D8E2EE]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                const buttonId = `faq-btn-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={REVEAL_VIEWPORT}
                    transition={{ duration: 0.45, delay: idx * 0.045, ease: EXECUTIVE_EASE }}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="group flex w-full items-start justify-between gap-4 px-4 py-4 sm:px-7 sm:py-6 text-left transition-colors hover:bg-[#FAFBFD]"
                      >
                        <span className="font-display text-[16px] sm:text-[18.5px] font-semibold leading-snug text-[#071224] group-hover:text-[#0052A8]">
                          {item.question}
                        </span>

                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border transition-colors ${
                            isOpen
                              ? 'border-[#F4C542] bg-[#F4C542] text-[#071224]'
                              : 'border-[#BCCBDF] bg-[#F6F8FC] text-[#344660] group-hover:border-[#F4C542] group-hover:bg-[#F4C542]/20 group-hover:text-[#071224]'
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      className="accordion-grid"
                      data-open={isOpen}
                    >
                      <div>
                        <div className="px-4 pb-5 sm:px-7 sm:pb-7">
                          <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-[#3D4F69]">{item.answer}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
