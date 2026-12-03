import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_META } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';

export const OrganizerSection: React.FC = () => {
  return (
    <section
      id="organizer"
      className="relative border-t border-white/10 bg-[#030814] py-11 sm:py-[54px] lg:py-[62px]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal
            y={26}
            className="flex flex-col items-start border-b border-white/12 pb-7 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10"
          >
            <span className="font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#A8BEDB]">
              ORGANISED BY
            </span>
            <div className="mt-4 flex flex-wrap items-center gap-5 sm:gap-6">
              <SmartImage
                src={SITE_META.logos.trescon}
                fallbackSrc={SITE_META.logos.remoteTrescon}
                alt="Trescon — 10 Years"
                fallbackText="TRESCON"
                fallbackClassName="font-display text-3xl font-bold tracking-tight text-[#C0F43C]"
                width={150}
                height={92}
                className="h-16 sm:h-20 w-auto object-contain"
              />
              <span className="h-14 sm:h-16 w-px bg-white/18" aria-hidden="true" />
              <SmartImage
                src={SITE_META.logos.footerWhite}
                fallbackSrc={SITE_META.logos.remoteFooterWhite}
                alt="World AI Show Global Series"
                fallbackText="WORLD AI SHOW GLOBAL SERIES"
                fallbackClassName="font-display text-sm font-bold text-white"
                width={92}
                height={113}
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal y={26} delay={0.1} className="lg:col-span-8">
            <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-white">
              Organised by Trescon
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#C2D0E3]">
              World AI Show: Mumbai 2027 is organised by Trescon, the team behind the world&apos;s longest-running AI summit series — convening 52,000+ C-level executives and 2,600+ speakers across 48+ global editions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="https://www.tresconglobal.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#F4C542] px-5 text-[13.5px] font-semibold text-[#030814] transition-all hover:bg-[#FAD364]"
              >
                <span>Learn more about Trescon</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a
                href="https://worldaishow.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-1.5 rounded-[4px] border border-white/22 bg-white/[0.03] px-5 text-[13.5px] font-medium text-[#D4E0F0] transition-colors hover:border-[#F4C542] hover:text-[#F4C542]"
              >
                <span>Learn more about World AI Show</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
