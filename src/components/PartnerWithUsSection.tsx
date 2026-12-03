import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { OFFICIAL_LINKS, STRATEGIC_MEDIA_PARTNERS } from '../data/siteData';
import { AnimatedVortex } from './AnimatedVortex';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';
import { assetUrl } from '../utils/assetUrl';

const MEDIA_DELIVERABLES = [
  'Accredited access to main-stage keynotes & closed executive briefings',
  'Curated 1-on-1 interview pipeline with enterprise CIOs, CTOs & CAIOs',
  'Co-branded distribution across official Mumbai 2027 channels',
];

const ASSOCIATION_DELIVERABLES = [
  'Priority member pass allocations for qualified enterprise leaders',
  'Institutional co-branding across digital and on-site Mumbai touchpoints',
  'Panel representation on national governance & sector tracks',
];

export const PartnerWithUsSection: React.FC = () => {
  return (
    <section
      id="partners"
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24"
    >
      {/* Official World AI Show Brandbook Vortex Background — Soft Compact Top-Right Arc */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden"
        aria-hidden="true"
      >
        <AnimatedVortex
          theme="light"
          className="ml-auto w-[82%] sm:w-[68%] lg:w-[56%] max-w-[880px] translate-x-[6%] -translate-y-[6%]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <h2 className="type-h2 text-[#0B1220]">
            Partner{' '}
            <span className="text-[#D49B00]">
              with us
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-[56ch] text-[15.5px] leading-relaxed text-[#475569]">
            Join leading publications, industry chambers, and global technology alliances shaping the Mumbai 2027 enterprise AI narrative.
          </p>
        </motion.div>

        {/* Matching Light Editorial Two-Tile Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
          {/* Tile 1: Media Partner (Clean Unmerged Photo Cut + Light Editorial Card) */}
          <motion.article
            initial={{ opacity: 0, y: 34, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white text-[#071224] shadow-[0_14px_38px_rgba(7,18,36,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0091F0]/55 hover:shadow-[0_22px_54px_rgba(7,18,36,0.10)]"
          >
            <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b-[2px] border-[#F4C542] bg-[#0B1220]">
              <img
                src={assetUrl('/images/media-partner-on-air.png')}
                alt="Live On Air executive media partner interview studio"
                loading="lazy"
                className="h-full w-full scale-[1.04] object-cover object-[50%_24%] transition-transform duration-700 ease-out group-hover:scale-[1.09]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-8 lg:p-9">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0066B8]">
                  Editorial &amp; Press Accreditation
                </span>
                <h3 className="mt-2 font-display text-[25px] sm:text-[32px] font-bold leading-tight tracking-[-0.025em] text-[#071224]">
                  Media Partner
                </h3>
                <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#475569]">
                  Collaborate with World AI Show: Mumbai 2027 for executive press access, on-site CXO interviews, keynote coverage, and cross-channel visibility across our global media footprint.
                </p>

                {/* Crisp Stat Callout Strip */}
                <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3.5 rounded-[6px] border border-[#DCEBFA] bg-[#F2F9FF] px-4 py-3.5">
                  <span className="font-display text-[30px] font-bold leading-none tracking-tight text-[#D49B00] tabular-nums">
                    35M+
                  </span>
                  <span className="text-[13px] font-medium text-[#334E68]">
                    Combined general &amp; targeted enterprise media reach
                  </span>
                </div>

                {/* Clean Editorial Dash List */}
                <ul className="mt-6 space-y-3">
                  {MEDIA_DELIVERABLES.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14px] leading-relaxed text-[#334155]">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-[2px] w-3.5 shrink-0 bg-[#F4C542]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={OFFICIAL_LINKS.partnership}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex h-12 items-center gap-2.5 rounded-[4px] bg-[#F4C542] px-6 text-[14px] font-semibold text-[#071224] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
                >
                  <span>Apply as Media Partner</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.article>

          {/* Tile 2: Association Partner (Clean Unmerged Photo Cut + Light Editorial Card) */}
          <motion.article
            initial={{ opacity: 0, y: 34, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.62, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col overflow-hidden rounded-[10px] border border-[#DCE4EE] bg-white text-[#071224] shadow-[0_14px_38px_rgba(7,18,36,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0091F0]/55 hover:shadow-[0_22px_54px_rgba(7,18,36,0.10)]"
          >
            <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b-[2px] border-[#F4C542] bg-[#0B1220]">
              <img
                src={assetUrl('/images/association-partner-dialogue.jpg?v=3')}
                alt="Senior association and enterprise leaders conversing at World AI Show"
                loading="lazy"
                className="h-full w-full object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-8 lg:p-9">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#0066B8]">
                  Industry Bodies &amp; Ecosystem Alliances
                </span>
                <h3 className="mt-2 font-display text-[25px] sm:text-[32px] font-bold leading-tight tracking-[-0.025em] text-[#071224]">
                  Association Partner
                </h3>
                <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#475569]">
                  Align your chamber, sovereign body, or technology alliance with India&apos;s flagship enterprise AI forum—unlocking priority member delegation privileges and joint industry policy perspectives.
                </p>

                {/* Crisp Stat Callout Strip */}
                <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3.5 rounded-[6px] border border-[#DCEBFA] bg-[#F2F9FF] px-4 py-3.5">
                  <span className="font-display text-[30px] font-bold leading-none tracking-tight text-[#D49B00] tabular-nums">
                    16+
                  </span>
                  <span className="text-[13px] font-medium text-[#334E68]">
                    Ministries, sovereign bodies &amp; trade chambers partnered globally
                  </span>
                </div>

                {/* Clean Editorial Dash List */}
                <ul className="mt-6 space-y-3">
                  {ASSOCIATION_DELIVERABLES.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14px] leading-relaxed text-[#334155]">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-[2px] w-3.5 shrink-0 bg-[#F4C542]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={OFFICIAL_LINKS.associationPartner}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex h-12 items-center gap-2.5 rounded-[4px] bg-[#F4C542] px-6 text-[14px] font-semibold text-[#071224] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
                >
                  <span>Apply as Association Partner</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Clean Strategic & Media Partners Strip */}
        <ScrollReveal y={26} delay={0.08} className="mt-12">
          <div className="mb-5 text-center">
            <h3 className="text-[13px] sm:text-[14px] font-bold uppercase tracking-[0.16em] text-[#0B1220]">
              Past Series Media Partners
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-[6px] border border-[#DCE4EE] bg-[#DCE4EE]">
            {STRATEGIC_MEDIA_PARTNERS.map((partner, idx) => {
              const opticalSizeClass =
                partner.name === 'International Business Times'
                  ? 'max-h-[14px] sm:max-h-[18px] max-w-[76%]'
                  : partner.name === 'ACN Newswire'
                  ? 'max-h-[16px] sm:max-h-[20px] max-w-[74%]'
                  : partner.name === 'Business Standard'
                  ? 'max-h-[15px] sm:max-h-[18px] max-w-[54%]'
                  : partner.name === 'Analytics Insight'
                  ? 'max-h-[16px] sm:max-h-[20px] max-w-[54%]'
                  : partner.name === 'The CEO Magazine'
                  ? 'max-h-[21px] sm:max-h-[26px] max-w-[45%]'
                  : partner.name === 'TICE'
                  ? 'max-h-[28px] sm:max-h-[34px] max-w-[50%]'
                  : partner.name === 'ZEX PR WIRE'
                  ? 'max-h-[28px] sm:max-h-[34px] max-w-[56%]'
                  : partner.name === 'MSME Reporter'
                  ? 'max-h-[34px] sm:max-h-[42px] max-w-[46%]'
                  : partner.name === 'CIO Tech Outlook' || partner.name === 'News Patrolling'
                  ? 'max-h-[30px] sm:max-h-[38px] max-w-[54%]'
                  : partner.name === 'Industry Outlook' || partner.name === 'Business Outreach'
                  ? 'max-h-[30px] sm:max-h-[38px] max-w-[64%]'
                  : partner.name === 'Dailyhunt' || partner.name === 'Metro TV'
                  ? 'max-h-[26px] sm:max-h-[34px] max-w-[65%]'
                  : 'max-h-[20px] sm:max-h-[26px] max-w-[50%]';

              return (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.48, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  title={partner.name}
                  className="group flex h-[72px] sm:h-[82px] items-center justify-center overflow-hidden bg-white px-4 sm:px-8 py-3 text-center transition-colors hover:bg-[#FAFBFD]"
                >
                  <SmartImage
                    src={partner.image}
                    fallbackSrc={partner.remoteImage}
                    alt={partner.name}
                    fallbackText={partner.name}
                    fallbackClassName="font-display text-xs font-semibold text-[#071224] text-center"
                    className={`${opticalSizeClass} w-auto h-auto object-contain opacity-92 transition-transform duration-300 group-hover:scale-[1.06] group-hover:opacity-100`}
                  />
                </motion.div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
