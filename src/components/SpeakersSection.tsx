import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { OFFICIAL_LINKS, PAST_SPEAKERS } from '../data/siteData';
import { AnimatedVortex } from './AnimatedVortex';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';
import { assetUrl } from '../utils/assetUrl';

type StageTier = 'mobile' | 'tablet' | 'laptop' | 'desktop';

function getStageTier(width: number): StageTier {
  if (width >= 1280) return 'desktop';
  if (width >= 1024) return 'laptop';
  if (width >= 640) return 'tablet';
  return 'mobile';
}

const VISIBLE_OFFSETS: Record<StageTier, number[]> = {
  desktop: [-3, -2, -1, 0, 1, 2, 3],
  laptop: [-2, -1, 0, 1, 2],
  tablet: [-1, 0, 1],
  mobile: [-1, 0, 1],
};

// Luminous brand-harmonized iridescent auras behind each arched portrait (crisp white core -> logo cyan-aqua -> #F4C542 gold)
const ARCH_AURAS = [
  'radial-gradient(120% 95% at 50% 42%, #FFFFFF 0%, #EEF9FF 36%, #9EE3FF 68%, #F4C542 100%)',
  'radial-gradient(120% 95% at 44% 38%, #FFFFFF 0%, #F2FAFF 34%, #82D8FF 66%, #F9C74F 100%)',
  'radial-gradient(120% 95% at 56% 40%, #FFFFFF 0%, #ECFAFF 36%, #7BE0F5 66%, #F4C542 100%)',
  'radial-gradient(120% 95% at 50% 36%, #FFFFFF 0%, #F0F9FF 34%, #8CD6FF 66%, #FAD161 100%)',
];

export const SpeakersSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(2); // CP Gurnani / balanced center start
  const [hoveredRel, setHoveredRel] = useState<number | null>(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [tier, setTier] = useState<StageTier>(() =>
    typeof window !== 'undefined' ? getStageTier(window.innerWidth) : 'desktop'
  );

  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const total = PAST_SPEAKERS.length;

  // Pause background AI processor video when scrolled offscreen or under reduced motion
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = bgVideoRef.current;
        if (!video) return;
        if (entry.isIntersecting && !shouldReduceMotion) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  useEffect(() => {
    const onResize = () => setTier(getStageTier(window.innerWidth));
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleStep = useCallback(
    (direction: 'prev' | 'next') => {
      setActiveIndex((prev) =>
        direction === 'next' ? (prev + 1) % total : (prev - 1 + total) % total
      );
    },
    [total]
  );

  // Gentle auto-advance every 4.5s (auto-pauses on hover or reduced motion)
  useEffect(() => {
    if (!isAutoPlay || isHovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      handleStep('next');
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isAutoPlay, isHovered, shouldReduceMotion, handleStep]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 42) {
      handleStep(dx < 0 ? 'next' : 'prev');
    }
  };

  const offsets = VISIBLE_OFFSETS[tier];
  const activeSpeaker = PAST_SPEAKERS[activeIndex];

  const getCardDimensions = (
    absRel: number
  ): { cardWidth: string; frameHeight: string } => {
    if (tier === 'mobile') {
      if (absRel === 0) return { cardWidth: 'w-[152px]', frameHeight: 'h-[180px]' };
      return { cardWidth: 'w-[78px]', frameHeight: 'h-[116px]' };
    }
    if (tier === 'tablet') {
      if (absRel === 0)
        return {
          cardWidth: 'w-[204px] md:w-[232px]',
          frameHeight: 'h-[240px] md:h-[272px]',
        };
      return {
        cardWidth: 'w-[158px] md:w-[182px]',
        frameHeight: 'h-[188px] md:h-[216px]',
      };
    }
    if (tier === 'laptop') {
      if (absRel === 0) return { cardWidth: 'w-[206px]', frameHeight: 'h-[242px]' };
      if (absRel === 1) return { cardWidth: 'w-[172px]', frameHeight: 'h-[206px]' };
      return { cardWidth: 'w-[148px]', frameHeight: 'h-[176px]' };
    }
    // desktop (1280px+): 7-across stepped rectangular keynote lineup — exact fit inside 1200px @ 1280px and 1320px @ 1536px+
    if (absRel === 0)
      return {
        cardWidth: 'w-[196px] 2xl:w-[222px]',
        frameHeight: 'h-[230px] 2xl:h-[260px]',
      };
    if (absRel === 1)
      return {
        cardWidth: 'w-[166px] 2xl:w-[188px]',
        frameHeight: 'h-[198px] 2xl:h-[224px]',
      };
    if (absRel === 2)
      return {
        cardWidth: 'w-[146px] 2xl:w-[164px]',
        frameHeight: 'h-[172px] 2xl:h-[196px]',
      };
    return {
      cardWidth: 'w-[130px] 2xl:w-[146px]',
      frameHeight: 'h-[152px] 2xl:h-[174px]',
    };
  };

  return (
    <section
      ref={sectionRef}
      id="speakers"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') handleStep('prev');
        if (e.key === 'ArrowRight') handleStep('next');
      }}
      className="relative overflow-hidden border-t border-[#1A4B9C]/50 bg-[#061D4A] py-12 sm:py-14 lg:py-16 text-white"
    >
      {/* Full-Bleed AI Silicon Processor Background Video + Cobalt Glaze + Animated Brandbook Vortex */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <video
          key="speakers-ai-processor-bg"
          ref={bgVideoRef}
          autoPlay={!shouldReduceMotion}
          loop
          muted
          playsInline
          poster={assetUrl('/images/speakers-ai-processor-bg.jpg')}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.48] contrast-[1.08] saturate-[1.15]"
        >
          <source src={assetUrl('/videos/speakers-ai-processor-bg.mp4')} type="video/mp4" />
        </video>

        {/* Royal Cobalt Sapphire Stage Glaze — preserves blue-and-gold AI silicon glow while keeping portraits & text razor crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(85% 65% at 50% 18%, rgba(14, 78, 168, 0.62) 0%, rgba(9, 50, 117, 0.72) 52%, rgba(6, 29, 74, 0.88) 100%)',
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(165, 224, 255, 0.55) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
            maskImage: 'radial-gradient(90% 75% at 50% 35%, #000 20%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(90% 75% at 50% 35%, #000 20%, transparent 100%)',
          }}
        />

        <AnimatedVortex
          theme="dark"
          speed={1.75}
          className="relative ml-auto w-[86%] sm:w-[72%] lg:w-[60%] max-w-[920px] translate-x-[6%] -translate-y-[6%]"
        />

        {/* Soft bottom radial stage floor illumination */}
        <div
          className="absolute inset-x-0 bottom-0 h-56"
          style={{
            background:
              'linear-gradient(180deg, rgba(6, 29, 74, 0) 0%, rgba(4, 18, 48, 0.78) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
        {/* Centered Executive Stage Header */}
        <ScrollReveal y={28} className="mx-auto max-w-[740px] text-center">
          <h2 className="type-h2 text-white">
            Past Series{' '}
            <span className="text-[#F4C542]">Speakers</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[58ch] text-[15px] sm:text-[16px] leading-relaxed text-[#CDE1FA]">
            Senior government directors, bank managing directors, CIOs, CTOs, and enterprise AI leaders who have anchored World AI Show stages across India.
          </p>
        </ScrollReveal>

        {/* Stepped Keynote Lineup Stage */}
        <ScrollReveal y={36} scale={0.97} duration={0.68} delay={0.1}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Past Series Speakers"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onMouseLeave={() => setHoveredRel(null)}
            className="mt-12 sm:mt-14 select-none cursor-grab active:cursor-grabbing"
          >
          <div className="flex min-h-[280px] sm:min-h-[340px] 2xl:min-h-[364px] items-end justify-center gap-2.5 sm:gap-4 lg:gap-3 2xl:gap-3.5">
            {offsets.map((rel) => {
              const idx = (activeIndex + rel + total) % total;
              const speaker = PAST_SPEAKERS[idx];
              const focusRel = tier !== 'mobile' && hoveredRel !== null ? hoveredRel : 0;
              const focusDist = Math.abs(rel - focusRel);
              const isCenter = rel === 0;
              const isFocused = rel === focusRel;
              const dims = getCardDimensions(focusDist);
              const aura = ARCH_AURAS[idx % ARCH_AURAS.length];

              return (
                <motion.button
                  key={speaker.id}
                  type="button"
                  layout={shouldReduceMotion ? false : 'position'}
                  onMouseEnter={() => {
                    if (tier !== 'mobile') setHoveredRel(rel);
                  }}
                  onFocus={() => {
                    if (tier !== 'mobile') setHoveredRel(rel);
                  }}
                  onBlur={() => setHoveredRel(null)}
                  onClick={() => {
                    setActiveIndex(idx);
                    if (tier !== 'mobile') setHoveredRel(0);
                  }}
                  aria-label={`Spotlight ${speaker.name}, ${speaker.role}, ${speaker.shortOrg}`}
                  aria-pressed={isCenter}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.15 }
                      : { type: 'spring', stiffness: 280, damping: 30, mass: 0.9 }
                  }
                  className={`group relative flex shrink-0 flex-col items-center text-center transition-[width] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none ${
                    isFocused ? 'z-20' : 'z-10'
                  } ${dims.cardWidth}`}
                >
                  {/* Crisp Sharp-Cornered Rectangular Portrait Card with Luminous Cyan-White-Gold Backdrop */}
                  <div
                    className={`relative w-full overflow-hidden rounded-none transition-[height,border-color,box-shadow,opacity,transform] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${dims.frameHeight} ${
                      isFocused
                        ? 'border-[2.5px] border-white opacity-100 shadow-[0_24px_60px_rgba(0,18,56,0.58),0_0_32px_rgba(142,216,255,0.36)]'
                        : 'border-[1.5px] border-white/65 opacity-90 shadow-[0_14px_34px_rgba(0,18,56,0.42)]'
                    }`}
                    style={{ background: aura }}
                  >
                    {/* Subtle Crisp Inner Highlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/55"
                    />

                    {/* Full-Color Cutout Executive Portrait (Edge-to-edge shoulders, balanced headroom) */}
                    <SmartImage
                      src={speaker.image}
                      fallbackSrc={speaker.remoteImage}
                      alt={`${speaker.name}, ${speaker.shortOrg}`}
                      fallbackText={speaker.initials}
                      fallbackClassName="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold text-[#093275]/45"
                      className={`pointer-events-none absolute bottom-0 left-1/2 h-auto w-[106%] max-w-none -translate-x-1/2 contrast-[1.03] saturate-[1.05] transition-transform duration-500 ease-out ${
                        isFocused ? 'scale-[1.03]' : 'scale-100'
                      }`}
                    />
                  </div>

                  {/* Fixed-Height Caption Block so ALL Portraits Share a Laser-Straight Horizontal Baseline */}
                  {tier !== 'mobile' && (
                    <div className="flex h-[96px] w-full flex-col items-center justify-start px-1 pt-3.5">
                      <div
                        className={`font-company font-bold uppercase leading-none tracking-[0.06em] text-[#F4C542] transition-all duration-300 ${
                          isFocused ? 'text-[12px] opacity-100' : 'text-[10.5px] opacity-90'
                        }`}
                      >
                        {speaker.shortOrg}
                      </div>
                      <h3
                        className={`mt-1.5 font-display font-bold leading-tight tracking-[-0.02em] text-white transition-all duration-300 ${
                          isFocused
                            ? 'text-[16.5px] 2xl:text-[18px]'
                            : focusDist === 1
                              ? 'text-[14px] 2xl:text-[15.5px]'
                              : 'text-[12.5px] 2xl:text-[13.5px]'
                        }`}
                      >
                        {speaker.name}
                      </h3>
                      <p
                        className={`mt-1 line-clamp-2 leading-[1.35] text-[#C4DBF8] transition-all duration-300 ${
                          isFocused ? 'text-[12px] opacity-100' : 'text-[10.5px] opacity-85'
                        }`}
                      >
                        {speaker.role}
                      </p>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Mobile Active Speaker Caption (Clean, Uncramped Below the 3-Card Trio) */}
          {tier === 'mobile' && (
            <div className="mx-auto mt-5 max-w-[300px] text-center">
              <div className="font-company text-[12.5px] font-bold uppercase leading-none tracking-[0.07em] text-[#F4C542]">
                {activeSpeaker.shortOrg}
              </div>
              <h3 className="mt-1.5 font-display text-[20px] font-bold leading-snug tracking-[-0.02em] text-white">
                {activeSpeaker.name}
              </h3>
              <p className="mt-1 text-[13.5px] leading-[1.48] text-[#C4DBF8]">
                {activeSpeaker.role}
              </p>
            </div>
          )}
          </div>
        </ScrollReveal>

        {/* Centered Navigation Controls & Expanding Gold Indicators */}
        <ScrollReveal y={18} delay={0.18} className="mt-9 sm:mt-11 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => handleStep('prev')}
            aria-label="Previous speaker"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.08] text-white backdrop-blur-sm transition-all hover:border-[#F4C542] hover:bg-[#F4C542] hover:text-[#06183D] active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Jump to speaker">
            {PAST_SPEAKERS.map((speaker, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={speaker.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show ${speaker.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'w-9 bg-[#F4C542]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleStep('next')}
            aria-label="Next speaker"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.08] text-white backdrop-blur-sm transition-all hover:border-[#F4C542] hover:bg-[#F4C542] hover:text-[#06183D] active:scale-95"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setIsAutoPlay((prev) => !prev)}
            aria-label={isAutoPlay ? 'Pause speaker rotation' : 'Play speaker rotation'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.08] text-[#CDE1FA] backdrop-blur-sm transition-all hover:border-[#F4C542] hover:bg-[#F4C542] hover:text-[#06183D]"
          >
            {isAutoPlay ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            )}
          </button>
        </ScrollReveal>

        {/* Centered Apply to Speak CTA Below Speaker Lineup */}
        <ScrollReveal y={18} delay={0.22} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={OFFICIAL_LINKS.speaker}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#F4C542] px-7 text-[14.5px] font-semibold text-[#06183D] shadow-[0_12px_32px_rgba(244,197,66,0.28)] transition-all hover:bg-[#FAD364] active:scale-[0.98]"
          >
            <span>Apply to Speak</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
};
