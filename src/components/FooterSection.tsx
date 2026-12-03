import React from 'react';
import { ArrowUpRight, Instagram, Linkedin, Youtube } from 'lucide-react';
import { FOOTER_LINKS, SITE_META } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';
import { ScrollToTopButton } from './ScrollToTopButton';

const XLogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={`${className ?? ''} scale-[0.88]`}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin: Linkedin,
  twitter: XLogoIcon,
  instagram: Instagram,
  youtube: Youtube,
};

export const FooterSection: React.FC = () => {
  return (
    <>
      <footer
        id="footer"
        className="relative border-t border-[#F4C542]/30 bg-[#030814] pt-14 sm:pt-16 pb-20 lg:pb-14 text-[#C2D0E3]"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          {/* Top Footer Bar: Brand Bio + Stacked Horizontal Navigation Rows */}
          <div className="flex flex-col gap-10 pb-12 lg:flex-row lg:items-center lg:justify-between lg:gap-8 xl:gap-12">
            {/* Brand Bio */}
            <ScrollReveal y={22} className="shrink-0">
              <div className="inline-block">
                <div className="w-0 min-w-full">
                  <SmartImage
                    src={SITE_META.logos.heroWhite}
                    fallbackSrc={SITE_META.logos.remoteHeroWhite}
                    alt="World AI Show: The Enterprise Edition — Mumbai"
                    fallbackText="WORLD AI SHOW"
                    fallbackClassName="font-display text-lg font-bold text-white"
                    width={290}
                    height={100}
                    className="block w-full h-auto object-contain"
                  />
                </div>
                <p className="mt-4 whitespace-nowrap text-[13px] sm:text-[14px] leading-[1.55] text-[#9FB0C9]">
                  The World&apos;s Longest Running AI Show Series
                </p>
              </div>
            </ScrollReveal>

            {/* Stacked Horizontal Navigation Rows: EVENT & ENQUIRIES */}
            <div className="flex flex-col gap-6">
              <ScrollReveal y={22} delay={0.06}>
                <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                  EVENT
                </h3>
                <ul className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px]">
                  {FOOTER_LINKS.event.map((link, index) => (
                    <li key={link.label} className="inline-flex items-center gap-x-3">
                      <a
                        href={link.href}
                        className="inline-flex items-center text-[#9FB0C9] transition-colors hover:text-[#F4C542]"
                      >
                        {link.label}
                      </a>
                      {index < FOOTER_LINKS.event.length - 1 && (
                        <span aria-hidden="true" className="select-none text-white/25">
                          |
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal y={22} delay={0.12}>
                <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                  ENQUIRIES
                </h3>
                <ul className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px]">
                  {FOOTER_LINKS.enquiries.map((item, index) => (
                    <li key={item.label} className="inline-flex items-center gap-x-3">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#9FB0C9] transition-colors hover:text-[#F4C542]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </a>
                      {index < FOOTER_LINKS.enquiries.length - 1 && (
                        <span aria-hidden="true" className="select-none text-white/25">
                          |
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          </div>

          {/* Bottom Legal & Social Utility Bar */}
          <ScrollReveal y={16} delay={0.2}>
            <div
              id="footer-bottom-bar"
              className="flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center"
            >
              <p className="text-[12.5px] leading-relaxed text-[#7E92AE]">
                © 2026–2027 World AI Show: Mumbai 2027. All rights reserved. Organised by Trescon
              </p>

              <nav aria-label="Social media links" className="flex items-center gap-2.5">
                {FOOTER_LINKS.socials.map((social) => {
                  const Icon = socialIcons[social.icon] || Linkedin;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-white/[0.03] text-[#C2D0E3] transition-all hover:border-[#F4C542] hover:bg-[#F4C542]/14 hover:text-[#F4C542]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </nav>
            </div>
          </ScrollReveal>
        </div>
      </footer>

      {/* Isolated Anti-Collision Scroll-to-Top Button (never re-renders Footer) */}
      <ScrollToTopButton />
    </>
  );
};
