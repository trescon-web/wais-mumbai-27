import React from 'react';
import { ArrowRight } from 'lucide-react';
import { OFFICIAL_LINKS, SITE_META } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';

const PASS_DETAILS = [
  { label: 'Dates', value: '20–21 April 2027 (Two Days)' },
  { label: 'Location', value: 'Mumbai, India' },
  { label: 'Access', value: 'All 5 Content Pillars & Executive Roundtables' },
  { label: 'Eligibility', value: 'Senior Enterprise Leaders (CIO, CTO, CAIO, CDO, COO, CISO)' },
];

export const TicketsSection: React.FC = () => {
  return (
    <section
      id="tickets"
      className="relative border-t border-white/10 bg-[#0B101B] py-[54px] sm:py-[62px] lg:py-[72px]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 4 Columns: Calm Human Editorial Context */}
          <ScrollReveal y={28} className="lg:col-span-4">
            <h2 className="type-h2 text-white">Tickets</h2>
            <p className="mt-3 font-display text-[22px] sm:text-[24px] font-semibold leading-snug tracking-[-0.015em] text-[#F4C542]">
              Curated rooms, not open doors.
            </p>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#B8C4D4]">
              Every enterprise delegate seat in Mumbai is reviewed to preserve candid peer-level dialogue among leaders actively funding and deploying AI in production.
            </p>

            <div className="mt-8 border-t border-white/12 pt-6">
              <p className="text-[13px] text-[#8FA0B8]">
                Representing a technology vendor or solution provider?
              </p>
              <a
                href={OFFICIAL_LINKS.sponsor}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[14px] font-semibold text-white transition-colors hover:border-[#F4C542] hover:text-[#F4C542]"
              >
                <span>Solution Provider / Sponsor Access</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>

          {/* Right 8 Columns: Tactile Physical Conference Pass (Ivory Paper Stock + Perforated Gold Stub) */}
          <ScrollReveal y={38} scale={0.96} duration={0.7} delay={0.1} className="lg:col-span-8">
            <div className="relative flex flex-col overflow-hidden rounded-[12px] shadow-[0_32px_80px_rgba(0,0,0,0.55)] md:flex-row">
              {/* Main Credential Body — Warm Ivory Editorial Print Stock */}
              <div className="relative flex-1 bg-[#FAF8F3] p-5 sm:p-8 xl:p-10 text-[#0B1220]">
                {/* Top Credential Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DDD2] pb-5">
                  <SmartImage
                    src={SITE_META.logos.headerDark}
                    fallbackSrc={SITE_META.logos.remoteHeaderDark}
                    alt="World AI Show: The Enterprise Edition — Mumbai"
                    fallbackText="WORLD AI SHOW"
                    fallbackClassName="font-display text-xs font-bold text-[#0B1220]"
                    width={145}
                    height={50}
                    className="h-9 sm:h-11 w-auto object-contain"
                  />

                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C6778]">
                    ADMIT ONE
                  </span>
                </div>

                {/* Pass Title & Exact Approved Copy */}
                <div className="mt-6 sm:mt-7">
                  <h3 className="font-display text-[28px] sm:text-[38px] font-bold leading-none tracking-[-0.03em] text-[#0B1220]">
                    Delegate Pass
                  </h3>
                  <p className="mt-3 sm:mt-3.5 max-w-[46ch] text-[14.5px] sm:text-[15.5px] leading-[1.62] text-[#3B4657]">
                    By invitation and qualification, for senior leaders with an active mandate to deploy enterprise AI.
                  </p>
                </div>

                {/* Swiss Tabular Metadata Rows (Fixed Min-Width Label Column Prevents 1024px Collision) */}
                <dl className="mt-7 divide-y divide-[#E4DFD4] border-y border-[#E4DFD4] text-[13.5px]">
                  {PASS_DETAILS.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[104px_minmax(0,1fr)] sm:items-baseline sm:gap-x-4"
                    >
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#667284]">
                        {row.label}
                      </dt>
                      <dd className="font-semibold text-[#0B1220]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Perforated Ticket Tear-Line with Scalloped Half-Notches */}
              <div className="relative flex h-7 md:h-auto items-center justify-center bg-gradient-to-b from-[#FAF8F3] from-50% to-[#F4C542] to-50% md:bg-none md:bg-[#FAF8F3] md:w-0">
                {/* Desktop vertical notches (top & bottom) */}
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -top-3.5 left-0 z-20 h-7 w-7 -translate-x-1/2 rounded-full bg-[#0B101B]"
                />
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -bottom-3.5 left-0 z-20 h-7 w-7 -translate-x-1/2 rounded-full bg-[#0B101B]"
                />
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute inset-y-4 left-0 z-10 border-l-2 border-dashed border-[#0B1220]/25"
                />

                {/* Mobile horizontal notches (left & right) */}
                <span
                  aria-hidden="true"
                  className="md:hidden absolute -left-3.5 top-1/2 z-20 h-7 w-7 -translate-y-1/2 rounded-full bg-[#0B101B]"
                />
                <span
                  aria-hidden="true"
                  className="md:hidden absolute -right-3.5 top-1/2 z-20 h-7 w-7 -translate-y-1/2 rounded-full bg-[#0B101B]"
                />
                <span
                  aria-hidden="true"
                  className="md:hidden mx-5 w-full border-t-2 border-dashed border-[#0B1220]/25"
                />
              </div>

              {/* Detachable Right Ticket Stub — Rich Imperial Gold (#F4C542) */}
              <div className="relative flex flex-col justify-between bg-[#F4C542] p-5 sm:p-7 xl:p-8 text-[#0B1220] md:w-[235px] xl:w-[265px] shrink-0">
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0B1220]/75">
                    EXECUTIVE CREDENTIAL
                  </div>
                  <div className="mt-2 font-display text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#0B1220]">
                    Invitation &amp; Qualification
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#0B1220]/80">
                    Subject to rapid executive verification by the Mumbai 2027 committee.
                  </p>
                </div>

                {/* Minimal Graphic Pass Barcode */}
                <div className="my-6 py-3 border-y border-[#0B1220]/15">
                  <div
                    className="flex h-9 w-full items-stretch justify-between gap-[2px]"
                    aria-hidden="true"
                  >
                    {[3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2].map(
                      (weight, idx) => (
                        <span
                          key={idx}
                          style={{ flexGrow: weight }}
                          className={`rounded-[0.5px] ${
                            idx % 2 === 0 ? 'bg-[#0B1220]' : 'bg-transparent'
                          }`}
                        />
                      )
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2 font-sans text-[9.5px] xl:text-[10.5px] font-bold tracking-[0.06em] xl:tracking-[0.12em] text-[#0B1220]/75">
                    <span className="whitespace-nowrap">WAIS · MUM</span>
                    <span className="whitespace-nowrap">APR 20–21, 2027</span>
                  </div>
                </div>

                {/* Primary Obsidian CTA on Gold Stub */}
                <a
                  href={OFFICIAL_LINKS.delegate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#0B1220] px-5 text-[14px] font-semibold text-white shadow-sm transition-all hover:bg-[#19253D] active:scale-[0.98]"
                >
                  <span>Book Tickets</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
