import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play, ShieldCheck } from 'lucide-react';
import {
  GOVERNMENTS_AND_ASSOCIATIONS,
  OFFICIAL_LINKS,
  PAST_SPONSORS,
  TESTIMONIALS,
} from '../data/siteData';
import { SmartImage } from './SmartImage';
import { ScrollReveal } from './ScrollReveal';
import { assetUrl } from '../utils/assetUrl';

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const activeLogos = logoWallTab === 'sponsors' ? PAST_SPONSORS : GOVERNMENTS_AND_ASSOCIATIONS;
  const total = TESTIMONIALS.length;

  // Pause testimonials ambient background video when scrolled out of view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = bgVideoRef.current;
        if (!video) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.1, 0.3] }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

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
    if (!isAutoPlay || isHovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      handleStep('next');
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isAutoPlay, isHovered, shouldReduceMotion, handleStep]);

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
      ref={sectionRef}
      id="testimonials"
      className="relative overflow-hidden border-t border-[#D2EAFC] bg-[#EBF6FE] py-20 sm:py-24 lg:py-28"
    >
      {/* Full-Bleed Animated Motion Video Background — Luminous Flowing Azure Silk Currents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <video
          key="testimonials-azure-waves"
          ref={bgVideoRef}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-center opacity-[0.30] brightness-[1.22] saturate-[0.82]"
        >
          <source src={assetUrl('/videos/testimonials-azure-waves.mp4')} type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(235, 246, 254, 0.72) 0%, rgba(235, 246, 254, 0.34) 38%, rgba(235, 246, 254, 0.30) 64%, rgba(235, 246, 254, 0.76) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Section Header + CTA */}
        <ScrollReveal
          y={26}
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="type-h2 text-[#071224]">Testimonials</h2>
            <p className="mt-3 max-w-[54ch] text-[15.5px] leading-relaxed text-[#3D4F69]">
              Trusted by global technology leaders and sovereign institutions for structured organisation, disciplined follow-up, and measurable executive outcomes.
            </p>
          </div>

          <a
            href={OFFICIAL_LINKS.delegate}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-[4px] bg-[#F4C542] px-6 text-[14px] font-semibold text-[#071224] shadow-xs transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
          >
            <span>Book Tickets</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </ScrollReveal>

        {/* ================= PART 1: LOGO WALL OF PAST SERIES PARTNERS & SPONSORS ================= */}
        <ScrollReveal
          y={32}
          scale={0.985}
          duration={0.65}
          delay={0.06}
          className="mb-14 rounded-[10px] border border-[#C7E4FA] bg-white/95 p-5 sm:p-7 shadow-[0_14px_40px_rgba(7,18,36,0.06)] backdrop-blur-md"
        >
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#071224]">
                Past Series Partners &amp; Sponsors
              </h3>
              <p className="mt-1 text-[13.5px] text-[#475569]">
                Global enterprise technology leaders and public sector institutions
              </p>
            </div>

            <div className="inline-flex rounded-[6px] border border-[#D2EAFC] bg-[#F2F9FF] p-1">
              <button
                type="button"
                aria-pressed={logoWallTab === 'sponsors'}
                onClick={() => setLogoWallTab('sponsors')}
                className={`rounded-[4px] px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  logoWallTab === 'sponsors'
                    ? 'bg-[#071224] text-[#F4C542] shadow-xs'
                    : 'text-[#475569] hover:text-[#071224]'
                }`}
              >
                Enterprise Sponsors
              </button>
              <button
                type="button"
                aria-pressed={logoWallTab === 'governments'}
                onClick={() => setLogoWallTab('governments')}
                className={`rounded-[4px] px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  logoWallTab === 'governments'
                    ? 'bg-[#071224] text-[#F4C542] shadow-xs'
                    : 'text-[#475569] hover:text-[#071224]'
                }`}
              >
                Governments &amp; Bodies
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-[6px] border border-[#DCE4EE] bg-[#DCE4EE]">
            {activeLogos.map((partner) => {
              const sponsorScale =
                SPONSOR_OPTICAL_SCALE[partner.name] ?? 'scale-100 group-hover:scale-[1.06]';
              return (
                <div
                  key={partner.name}
                  className={`group flex flex-col items-center justify-center overflow-hidden bg-white px-3 sm:px-5 py-3 text-center transition-colors hover:bg-[#FAFBFD] ${
                    logoWallTab === 'sponsors'
                      ? 'h-[88px] sm:h-[104px]'
                      : 'h-[104px] sm:h-[116px]'
                  }`}
                  title={partner.name}
                >
                  <SmartImage
                    src={partner.image}
                    fallbackSrc={partner.remoteImage}
                    alt={partner.name}
                    fallbackText={partner.name}
                    fallbackClassName="font-display text-xs font-semibold text-[#071224] text-center"
                    className={
                      logoWallTab === 'sponsors'
                        ? `h-[64px] sm:h-[76px] w-auto max-w-[82%] object-contain mix-blend-multiply opacity-90 transition-transform duration-300 group-hover:opacity-100 ${sponsorScale}`
                        : 'max-h-[52px] sm:max-h-[58px] max-w-[78%] w-auto h-auto object-contain mix-blend-multiply opacity-92 transition-transform duration-300 group-hover:scale-[1.05] group-hover:opacity-100'
                    }
                  />
                  {logoWallTab === 'governments' && (
                    <span className="mt-2 line-clamp-1 text-[11px] font-medium text-[#526075]">
                      {partner.name}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* ================= PART 2: 3D DEPTH COVERFLOW PARTNER TESTIMONIALS ================= */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') handleStep('prev');
            if (e.key === 'ArrowRight') handleStep('next');
          }}
        >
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
                  {/* Card Surface: Dark Tactile Metallic Glass (Center) vs. Crisp White Depth Card (Flanks) */}
                  <div
                    className={`relative flex min-h-[360px] sm:min-h-[395px] flex-col justify-between overflow-hidden rounded-[20px] sm:rounded-[24px] p-5 sm:p-8 transition-colors duration-300 ${
                      isCenter
                        ? 'border border-white/22 text-white shadow-[0_28px_72px_rgba(7,18,36,0.34)]'
                        : 'border border-[#D2EAFC] bg-white/95 text-[#0B1220] shadow-[0_18px_46px_rgba(7,18,36,0.10)]'
                    }`}
                    style={
                      isCenter
                        ? {
                            background:
                              'linear-gradient(150deg, rgba(44, 72, 96, 0.94) 0%, rgba(19, 34, 54, 0.96) 46%, rgba(8, 15, 29, 0.99) 100%)',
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

          {/* Centered Controls & Expanding Gold Pill Indicators */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleStep('prev')}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C7E4FA] bg-white text-[#071224] shadow-xs transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542] active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              className="flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Jump to testimonial"
            >
              {TESTIMONIALS.map((item, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Show ${item.organization} testimonial`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? 'w-9 bg-[#D49B00]'
                        : 'w-2 bg-[#071224]/20 hover:bg-[#071224]/45'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStep('next')}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C7E4FA] bg-white text-[#071224] shadow-xs transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542] active:scale-95"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsAutoPlay((prev) => !prev)}
              aria-label={isAutoPlay ? 'Pause testimonials autoplay' : 'Play testimonials autoplay'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C7E4FA] bg-white text-[#071224] shadow-xs transition-all hover:border-[#071224] hover:bg-[#071224] hover:text-[#F4C542]"
            >
              {isAutoPlay ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
              )}
            </button>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
