import React from 'react';
import { ArrowUpRight, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { FOOTER_LINKS, SITE_META } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';
import { ScrollToTopButton } from './ScrollToTopButton';

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
};

export const FooterSection: React.FC = () => {
  return (
    <>
      <footer
        id="footer"
        className="relative border-t border-[#F4C542]/30 bg-[#030814] pt-14 sm:pt-16 pb-24 lg:pb-12 text-[#C2D0E3]"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          {/* 4-Column Primary Footer Grid */}
          <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Brand Bio */}
            <ScrollReveal y={22} className="lg:col-span-5">
              <div className="flex items-center">
                <SmartImage
                  src={SITE_META.logos.footerWhite}
                  fallbackSrc={SITE_META.logos.remoteFooterWhite}
                  alt="World AI Show: The Enterprise Edition — Mumbai"
                  fallbackText="WORLD AI SHOW"
                  fallbackClassName="font-display text-lg font-bold text-white"
                  width={168}
                  height={58}
                  className="h-11 sm:h-12 w-auto object-contain"
                />
              </div>
              <p className="mt-5 max-w-[46ch] text-[14.5px] leading-[1.68] text-[#9FB0C9]">
                The World&apos;s Longest Running AI Show Series comes back to India. 20–21 April 2027 in Mumbai — convening 300+ qualified CXOs across five core enterprise AI pillars.
              </p>
            </ScrollReveal>

            {/* Column 2: EVENT */}
            <ScrollReveal y={22} delay={0.06} className="lg:col-span-2">
              <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                EVENT
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {FOOTER_LINKS.event.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex items-center text-[#9FB0C9] transition-colors hover:text-[#F4C542]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Column 3: ENQUIRIES */}
            <ScrollReveal y={22} delay={0.12} className="lg:col-span-3">
              <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                ENQUIRIES
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {FOOTER_LINKS.enquiries.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#9FB0C9] transition-colors hover:text-[#F4C542]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Column 4: ORGANISER */}
            <ScrollReveal y={22} delay={0.18} className="lg:col-span-2">
              <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                ORGANISER
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {FOOTER_LINKS.organiser.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#9FB0C9] transition-colors hover:text-[#F4C542]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          {/* Bottom Legal & Social Utility Bar */}
          <ScrollReveal y={16} delay={0.2}>
            <div
              id="footer-bottom-bar"
              className="flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center"
            >
              <p className="text-[12.5px] leading-relaxed text-[#7E92AE]">
                © 2026–2027 World AI Show: Mumbai 2027. All rights reserved. Organised by Trescon.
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
