import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  GOVERNMENTS_AND_ASSOCIATIONS,
  OFFICIAL_LINKS,
  PAST_SPONSORS,
  TESTIMONIALS,
} from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';
import { SmartImage } from './SmartImage';
import { ScrollReveal } from './ScrollReveal';

const LOGO_WALL_AUTO_MS = 7000;
const SLOW_GLIDE_EASE: [number, number, number, number] = [0.25, 0.85, 0.3, 1];

const PARTNER_MONOGRAMS: Record<string, string> = {
  microsoft: 'MS',
  cloudflare: 'CF',
  sap: 'SAP',
  ddn: 'DDN',
};

// Optical weight normalization so wide/light lockups and heavy solid marks sit in visual balance
const SPONSOR_OPTICAL_SCALE: Record<string, string> = {
  'Dell Technologies & Intel': 'scale-[1.28] sm:scale-[1.52] contrast-[1.1] group-hover:scale-[1.36] sm:group-hover:scale-[1.60]',
  'Google Cloud': 'scale-[1.06] group-hover:scale-[1.12]',
  'Snowflake': 'scale-[1.04] group-hover:scale-[1.10]',
  'HCLTech': 'scale-[0.88] group-hover:scale-[0.94]',
  'KPMG': 'scale-[0.88] group-hover:scale-[0.94]',
  'Oracle': 'scale-[0.88] group-hover:scale-[0.94]',
  'Cisco': 'scale-[0.90] group-hover:scale-[0.96]',
};

export const TestimonialsSection: React.FC = () => {
  const [logoWallTab, setLogoWallTab] = useState<'sponsors' | 'governments'>('sponsors');
  const [isLogoWallHovered, setIsLogoWallHovered] = useState(false);
  const [isLogoWallFocused, setIsLogoWallFocused] = useState(false);
  const [isLogoWallInView, setIsLogoWallInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const logoWallRef = useRef<HTMLDivElement>(null);
  const partnersBandRef = useRef<HTMLDivElement>(null);
  const partnersVideoRef = useRef<HTMLVideoElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const total = TESTIMONIALS.length;

  const isLogoWallAutoActive =
    !shouldReduceMotion && isLogoWallInView && !isLogoWallHovered && !isLogoWallFocused;

  // Pause partner testimonials background video when scrolled offscreen or under reduced motion
  useEffect(() => {
    const band = partnersBandRef.current;
    if (!band) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = partnersVideoRef.current;
        if (!video) return;
        if (entry.isIntersecting && !shouldReduceMotion) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(band);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  // Track viewport visibility so bottom-to-top logo auto-slides run cleanly while visible
  useEffect(() => {
    const el = logoWallRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsLogoWallInView(entry.isIntersecting),
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Preload Governments & Bodies logos once near viewport so first upward slide is instant
  useEffect(() => {
    if (!isLogoWallInView) return;
    GOVERNMENTS_AND_ASSOCIATIONS.forEach((partner) => {
      const img = new Image();
      img.src = assetUrl(partner.image);
    });
  }, [isLogoWallInView]);

  // Auto-slide logo wall smoothly bottom-to-top between Sponsors & Partners and Governments & Bodies
  useEffect(() => {
    if (!isLogoWallAutoActive) return;
    const timer = window.setInterval(() => {
      setLogoWallTab((prev) => (prev === 'sponsors' ? 'governments' : 'sponsors'));
    }, LOGO_WALL_AUTO_MS);
    return () => window.clearInterval(timer);
  }, [isLogoWallAutoActive, logoWallTab]);

  const handleStep = useCallback(
    (direction: 'prev' | 'next') => {
      setActiveIndex((prev) =>
        direction === 'next' ? (prev + 1) % total : (prev - 1 + total) % total
      );
    },
    [total]
  );

  // Gentle auto-advance every 5.5s (pauses automatically on hover or reduced motion)
  useEffect(() => {
    if (isHovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      handleStep('next');
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isHovered, shouldReduceMotion, handleStep]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 45) {
      handleStep(dx < 0 ? 'next' : 'prev');
    }
  };

  const getSlot = (idx: number): 'center' | 'right' | 'left' | 'back' => {
    const offset = (idx - activeIndex + total) % total;
    if (offset === 0) return 'center';
    if (offset === 1) return 'right';
    if (offset === total - 1) return 'left';
    return 'back';
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-t border-[#D2EAFC] bg-[#EBF6FE]"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-16 sm:pt-20 lg:pt-24 pb-14 sm:pb-16 lg:pb-20">
        {/* Section Heading for Past Series Sponsors & Partners */}
        <ScrollReveal y={24} className="mb-8 sm:mb-9 text-center">
          <h2 className="type-h2 text-[#071224]">
            Past Series{' '}
            <span className="text-[#D49B00]">Sponsors &amp; Partners</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[54ch] text-[15.5px] leading-relaxed text-[#3D4F69]">
            Global enterprise technology leaders and public sector institutions
          </p>
        </ScrollReveal>

        {/* ================= PART 1: AUTO-SLIDING TABBED LOGO WALL ================= */}
        <ScrollReveal
          y={32}
          scale={0.985}
          duration={0.65}
          className="rounded-[10px] border border-[#C7E4FA] bg-white/95 p-5 sm:p-7 shadow-[0_14px_40px_rgba(7,18,36,0.06)] backdrop-blur-md"
        >
          <div
            ref={logoWallRef}
            onMouseEnter={() => setIsLogoWallHovered(true)}
            onMouseLeave={() => setIsLogoWallHovered(false)}
            onFocus={() => setIsLogoWallFocused(true)}
            onBlur={() => setIsLogoWallFocused(false)}
          >
            <div className="mb-5 flex justify-center">
              <div
                role="tablist"
                aria-label="Past series sponsors, partners, and governments"
                className="inline-flex max-w-full rounded-[6px] border border-[#D2EAFC] bg-[#F2F9FF] p-1"
              >
                {(
                  [
                    { key: 'sponsors', label: 'Sponsors & Partners' },
                    { key: 'governments', label: 'Governments & Bodies' },
                  ] as const
                ).map((tab) => {
                  const isSelected = logoWallTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      id={`logo-wall-tab-${tab.key}`}
                      aria-controls={`logo-wall-panel-${tab.key}`}
                      aria-selected={isSelected}
                      onClick={() => setLogoWallTab(tab.key)}
                      className={`relative whitespace-nowrap rounded-[4px] px-2.5 sm:px-4 py-1.5 text-[11.5px] sm:text-[12.5px] font-semibold transition-colors ${
                        isSelected
                          ? 'text-[#F4C542]'
                          : 'text-[#475569] hover:text-[#071224]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="logo-wall-tab-pill"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0.1 }
                              : { duration: 0.65, ease: SLOW_GLIDE_EASE }
                          }
                          className="absolute inset-0 rounded-[4px] bg-[#071224] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stationary 4x4 Logo Ledger with Smooth Masked Bottom-to-Top Wave Slide (Zero Layout Shift) */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Past series sponsors, partners, and government bodies"
              aria-live="polite"
              className="relative overflow-hidden rounded-[6px] border border-[#DCE4EE] bg-[#DCE4EE]"
            >
              <div
                id={`logo-wall-panel-${logoWallTab}`}
                role="tabpanel"
                aria-labelledby={`logo-wall-tab-${logoWallTab}`}
                className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#DCE4EE]"
              >
                {(logoWallTab === 'sponsors' ? PAST_SPONSORS : GOVERNMENTS_AND_ASSOCIATIONS).map(
                  (partner, idx) => {
                    const isSponsor = logoWallTab === 'sponsors';
                    const sponsorScale = isSponsor
                      ? (SPONSOR_OPTICAL_SCALE[partner.name] ?? 'scale-100 group-hover:scale-[1.06]')
                      : '';
                    const row = Math.floor(idx / 4);
                    const col = idx % 4;
                    const cellDelay = shouldReduceMotion ? 0 : row * 0.095 + col * 0.035;
                    const slideDuration = shouldReduceMotion ? 0.01 : 1.05;

                    return (
                      <div
                        key={idx}
                        className="group relative h-[104px] sm:h-[114px] overflow-hidden bg-white transition-colors duration-300 hover:bg-[#FAFBFD]"
                        title={partner.name}
                      >
                        <AnimatePresence initial={false} mode="sync">
                          <motion.div
                            key={`${logoWallTab}-${partner.name}`}
                            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 42 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -42 }}
                            transition={{
                              duration: slideDuration,
                              delay: cellDelay,
                              ease: SLOW_GLIDE_EASE,
                            }}
                            className="absolute inset-0 flex items-center justify-center px-3 sm:px-5 py-3 text-center will-change-transform"
                          >
                            <SmartImage
                              src={partner.image}
                              fallbackSrc={partner.remoteImage}
                              alt={partner.name}
                              fallbackText={partner.name}
                              fallbackClassName="font-display text-xs font-semibold text-[#071224] text-center"
                              loading="eager"
                              className={
                                isSponsor
                                  ? `h-[64px] sm:h-[76px] w-auto max-w-[82%] object-contain mix-blend-multiply opacity-90 transition-transform duration-300 group-hover:opacity-100 ${sponsorScale}`
                                  : 'max-h-[64px] sm:max-h-[76px] max-w-[82%] w-auto h-auto object-contain mix-blend-multiply opacity-92 transition-transform duration-300 group-hover:scale-[1.06] group-hover:opacity-100'
                              }
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Centered Enquire Now CTA Below Logo Wall */}
        <ScrollReveal y={18} delay={0.06} className="mt-8 flex justify-center">
          <a
            href={OFFICIAL_LINKS.sponsor}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-7 text-[14.5px] font-semibold text-[#071224] shadow-[0_10px_28px_rgba(244,197,66,0.26)] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
          >
            <span>Enquire Now</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </ScrollReveal>
      </div>

      {/* ================= PART 2: 3D DEPTH COVERFLOW PARTNER TESTIMONIALS ================= */}
      <div
        ref={partnersBandRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') handleStep('prev');
          if (e.key === 'ArrowRight') handleStep('next');
        }}
        className="relative overflow-hidden border-t border-[#D2EAFC] bg-[#EBF6FE] py-16 sm:py-20 lg:py-24"
      >
        {/* Full-Bleed Live Conference Video Background + Light-Blue Tint Veil */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <video
            key="partners-say-bg-video"
            ref={partnersVideoRef}
            autoPlay={!shouldReduceMotion}
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover object-center brightness-[1.08] contrast-[1.02] saturate-[0.85]"
          >
            <source
              src="https://worldaishow.com/mumbai/enterprise/videos/wais-mumbai-hero-banner.mp4"
              type="video/mp4"
            />
            <source src={assetUrl('/videos/wais-mumbai-hero-banner.mp4')} type="video/mp4" />
          </video>
          {/* Light-blue tint veil matching Past Series Sponsors & Partners (#EBF6FE) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(235, 246, 254, 0.92) 0%, rgba(235, 246, 254, 0.72) 24%, rgba(235, 246, 254, 0.7) 74%, rgba(235, 246, 254, 0.92) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          {/* Centered Main-Style Heading */}
          <ScrollReveal y={24} className="mb-8 text-center">
            <h3 className="type-h2 text-[#071224]">
              What our{' '}
              <span className="text-[#D49B00]">partners say</span>
            </h3>
          </ScrollReveal>

          {/* 3D Depth Coverflow Stage */}
          <ScrollReveal y={34} scale={0.96} duration={0.68} delay={0.08}>
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Partner testimonials"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              className="relative mx-auto flex min-h-[455px] sm:min-h-[450px] max-w-[980px] select-none items-center justify-center py-4 sm:py-6 cursor-grab active:cursor-grabbing"
            >
            {/* Cards Stack */}
            {TESTIMONIALS.map((item, idx) => {
              const slot = getSlot(idx);
              const isCenter = slot === 'center';
              const isFlank = slot === 'left' || slot === 'right';
              const monogram = PARTNER_MONOGRAMS[item.id] || item.organization.slice(0, 2).toUpperCase();

              const animateState =
                slot === 'center'
                  ? {
                      x: '0%',
                      scale: 1,
                      opacity: 1,
                      zIndex: 30,
                      filter: 'blur(0px)',
                    }
                  : slot === 'left'
                    ? {
                        x: '-64%',
                        scale: 0.84,
                        opacity: 0.76,
                        zIndex: 10,
                        filter: 'blur(2.5px)',
                      }
                    : slot === 'right'
                      ? {
                          x: '64%',
                          scale: 0.84,
                          opacity: 0.76,
                          zIndex: 10,
                          filter: 'blur(2.5px)',
                        }
                      : {
                          x: '0%',
                          scale: 0.72,
                          opacity: 0,
                          zIndex: 0,
                          filter: 'blur(6px)',
                        };

              return (
                <motion.article
                  key={item.id}
                  initial={false}
                  animate={animateState}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.2 }
                      : { type: 'spring', stiffness: 250, damping: 28, mass: 0.9 }
                  }
                  onClick={() => {
                    if (isFlank) setActiveIndex(idx);
                  }}
                  aria-hidden={!isCenter}
                  className={`absolute w-[90vw] max-w-[395px] sm:w-[405px] ${
                    isFlank ? 'cursor-pointer hover:!opacity-90' : ''
                  } ${slot === 'back' ? 'pointer-events-none' : ''}`}
                >
                  {/* Card Surface: Dimensional Midnight Sapphire Gradient Built on #030814 (Center) vs. Crisp White Depth Card (Flanks) */}
                  <div
                    className={`relative flex min-h-[360px] sm:min-h-[395px] flex-col justify-between overflow-hidden rounded-[20px] sm:rounded-[24px] p-5 sm:p-8 transition-colors duration-300 ${
                      isCenter
                        ? 'border border-white/20 text-white shadow-[0_28px_72px_rgba(3,8,20,0.38)]'
                        : 'border border-[#D2EAFC] bg-white/95 text-[#0B1220] shadow-[0_18px_46px_rgba(7,18,36,0.10)]'
                    }`}
                    style={
                      isCenter
                        ? {
                            background:
                              'linear-gradient(148deg, #16305A 0%, #0A1935 45%, #030814 100%)',
                          }
                        : undefined
                    }
                  >
                    {/* Subtle Glass Specular Top Edge + Fine Micro-Grain Overlay on Active Card */}
                    {isCenter && (
                      <>
                        <div
                          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F4C542]/65 to-transparent"
                          aria-hidden="true"
                        />
                        <div
                          className="hero-cinema-grain pointer-events-none absolute inset-0 opacity-[0.06]"
                          aria-hidden="true"
                        />
                      </>
                    )}

                    {/* Giant Subtle Watermark Double-Quote Behind Text */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute right-5 bottom-12 select-none font-display text-[210px] font-bold leading-[0.65] ${
                        isCenter ? 'text-white/[0.05]' : 'text-[#0B1220]/[0.05]'
                      }`}
                    >
                      &ldquo;
                    </span>

                    {/* Card Top Header: Opening Quote Mark + Partner Emblem & Title */}
                    <div className="relative z-10 flex items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className={`font-display text-[54px] font-bold leading-[0.6] select-none translate-y-2 ${
                          isCenter ? 'text-[#F4C542]' : 'text-[#1E344D]'
                        }`}
                      >
                        &ldquo;
                      </span>

                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-bold tracking-tight ${
                          isCenter
                            ? 'border border-[#F4C542]/55 bg-[#081224] text-[#F4C542] shadow-[0_6px_18px_rgba(0,0,0,0.35)]'
                            : 'border border-[#D8E2EE] bg-[#0B1220] text-[#F4C542]'
                        }`}
                      >
                        {monogram}
                      </div>

                      <div className="min-w-0">
                        <div
                          className={`font-display text-[18px] font-bold leading-tight tracking-[-0.02em] ${
                            isCenter ? 'text-white' : 'text-[#0B1220]'
                          }`}
                        >
                          {item.organization}
                        </div>
                        <div
                          className={`mt-0.5 truncate text-[12.5px] font-medium ${
                            isCenter ? 'text-[#B8CAE0]' : 'text-[#526075]'
                          }`}
                        >
                          {item.partnerType}
                        </div>
                      </div>
                    </div>

                    {/* Prominent Quote Body */}
                    <blockquote
                      className={`relative z-10 my-5 sm:my-7 font-display text-[16.5px] sm:text-[19.5px] font-medium leading-[1.5] sm:leading-[1.52] tracking-[-0.01em] ${
                        isCenter ? 'text-white/95' : 'text-[#1E293B]'
                      }`}
                    >
                      {item.quote}
                    </blockquote>

                    {/* Bottom Partner Theme & Slide Counter */}
                    <footer
                      className={`relative z-10 flex items-center justify-between gap-3 border-t pt-4 ${
                        isCenter ? 'border-white/14' : 'border-[#E4DFD4]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ShieldCheck
                          className={`h-4 w-4 shrink-0 ${
                            isCenter ? 'text-[#F4C542]' : 'text-[#8A6700]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`text-[12px] font-semibold ${
                            isCenter ? 'text-[#F4C542]' : 'text-[#8A6700]'
                          }`}
                        >
                          {item.theme}
                        </span>
                      </div>

                      <span
                        className={`text-[12px] font-semibold tabular-nums ${
                          isCenter ? 'text-[#9FB2C9]' : 'text-[#64748B]'
                        }`}
                      >
                        0{idx + 1} / 0{total}
                      </span>
                    </footer>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Centered Prev / Next Controls */}
          <div className="mt-5 flex items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => handleStep('prev')}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C7E4FA] bg-white/95 text-[#071224] shadow-xs backdrop-blur-md transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542] active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleStep('next')}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C7E4FA] bg-white/95 text-[#071224] shadow-xs backdrop-blur-md transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542] active:scale-95"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Centered Book Tickets CTA Below Partner Testimonials */}
          <div className="mt-8 flex justify-center">
            <a
              href={OFFICIAL_LINKS.delegate}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-7 text-[14.5px] font-semibold text-[#071224] shadow-[0_10px_28px_rgba(244,197,66,0.26)] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
            >
              <span>Book Tickets</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
