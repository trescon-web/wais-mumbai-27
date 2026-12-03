import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { HERO_EVENT_STATS, OFFICIAL_LINKS, SITE_META } from '../data/siteData';
import { SmartImage } from './SmartImage';
import { assetUrl } from '../utils/assetUrl';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const manuallyPausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 68, y: 42, active: false });

  // Subtle GPU scroll-linked cinematic parallax & zoom on the full-bleed video
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  // Pause hero background video automatically when scrolled out of view; resume on return unless manually paused
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          if (!manuallyPausedRef.current) {
            video.play().catch(() => {});
            setIsPaused(false);
          }
        } else {
          video.pause();
          setIsPaused(true);
        }
      },
      { threshold: [0, 0.15, 0.4] }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      manuallyPausedRef.current = false;
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      manuallyPausedRef.current = true;
      video.pause();
      setIsPaused(true);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const scrollToAftermovie = () => {
    const target = document.getElementById('aftermovie');
    if (target) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="relative min-h-[min(840px,100svh)] overflow-hidden bg-[#060A12] pt-20 pb-0 sm:pt-24 lg:pt-26 flex flex-col justify-between"
    >
      {/* ================= FULL-BLEED CINEMA VIDEO BACKGROUND + LAYERED EFFECTS ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Layer 1: Full-bleed live conference video with scroll parallax & cinema color grade */}
        <motion.div
          style={{ y: videoY, scale: videoScale }}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <video
            key="wais-mumbai-hero-banner"
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster={assetUrl('/images/mumbai-stage-cinema.jpg')}
            className="hero-video-grade h-full w-full object-cover object-center"
          >
            <source src={assetUrl('/videos/wais-mumbai-hero-banner.mp4')} type="video/mp4" />
            <source
              src="https://worldaishow.com/mumbai/enterprise/videos/wais-mumbai-hero-banner.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>

        {/* Layer 2: Light editorial cobalt-slate wash (keeps live conference footage bright & clear) */}
        <div className="absolute inset-0 bg-[#0A1931]/16 mix-blend-multiply" />

        {/* Layer 3: Directional readability scrim + top/bottom cinema vignette */}
        <div className="hero-cinema-scrim absolute inset-0" />

        {/* Layer 4: Warm stage rim spotlight + subtle reactive ambient light */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: spotlight.active
              ? `radial-gradient(560px circle at ${spotlight.x}% ${spotlight.y}%, rgba(244, 197, 66, 0.14), rgba(0, 105, 184, 0.08) 42%, transparent 72%)`
              : 'radial-gradient(640px circle at 76% 42%, rgba(244, 197, 66, 0.13), rgba(0, 105, 184, 0.09) 45%, transparent 72%)',
          }}
        />

        {/* Layer 5: 35mm fine cinema film grain texture */}
        <div className="hero-cinema-grain absolute inset-0" />
      </div>

      {/* ================= FOREGROUND EDITORIAL CONFERENCE CONTENT ================= */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 flex flex-col justify-center px-4 sm:px-8 lg:px-10 pb-8 lg:pb-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9 xl:col-span-8">
            {/* Official Hero Banner White Logo Above the Tagline */}
            <div className="mb-4 sm:mb-5">
              <SmartImage
                src={SITE_META.logos.heroBannerWhite}
                fallbackSrc={SITE_META.logos.remoteHeroBannerWhite}
                alt="World AI Show: The Enterprise Edition — Mumbai 2027"
                fallbackText="WORLD AI SHOW MUMBAI 2027"
                fallbackClassName="font-display text-xl font-bold text-white"
                width={260}
                height={115}
                loading="eager"
                className="h-20 sm:h-24 lg:h-[104px] w-auto object-contain drop-shadow-[0_6px_24px_rgba(0,0,0,0.48)]"
              />
            </div>

            {/* Editorial Edition Kicker */}
            <div className="flex items-center gap-3.5">
              <span className="h-[2px] w-9 bg-[#F4C542]" aria-hidden="true" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#F4C542]">
                {SITE_META.editionTag}
              </span>
            </div>

            {/* Monumental Editorial Headline */}
            <h1 className="mt-3 sm:mt-3.5 font-display text-[30px] sm:text-[46px] lg:text-[54px] xl:text-[58px] font-bold leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
              The World&apos;s Longest Running AI Show Series{' '}
              <span className="text-[#F4C542]">
                comes back to India.
              </span>
            </h1>

            {/* Minimalist Typographic Event Date, Location & Edition Line — Scale-Driven Hierarchy */}
            <div className="mt-6 sm:mt-7 inline-flex flex-wrap items-baseline gap-x-3.5 sm:gap-x-5 gap-y-2 border-b border-white/20 pb-4 sm:pb-5 drop-shadow-[0_2px_16px_rgba(0,0,0,0.48)]">
              <span className="font-display text-[22px] sm:text-[28px] lg:text-[32px] font-bold leading-none tracking-[-0.02em] text-white">
                {SITE_META.dates}
              </span>
              <span className="self-center h-1.5 w-1.5 rounded-full bg-white/55" aria-hidden="true" />
              <span className="font-display text-[22px] sm:text-[28px] lg:text-[32px] font-bold leading-none tracking-[-0.02em] text-white">
                {SITE_META.location}
              </span>
              <span className="hidden sm:inline-block self-center h-6 w-px bg-white/28" aria-hidden="true" />
              <span className="font-sans text-[15px] sm:text-[18px] lg:text-[20px] font-medium leading-none tracking-[0.01em] text-white/78">
                The Enterprise Edition
              </span>
            </div>

            {/* Concise Executive Description */}
            <p className="mt-3.5 sm:mt-4 max-w-[56ch] text-[14.5px] sm:text-[16.5px] lg:text-[17px] leading-[1.64] text-[#D4DCE8]">
              {SITE_META.subheadline}
            </p>

            {/* Primary & Secondary Event CTAs — Enquire for Sponsorship Highlighted */}
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-8">
              <a
                href={OFFICIAL_LINKS.sponsor}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 sm:h-13 items-center gap-2.5 rounded-[3px] bg-[#F4C542] px-6 sm:px-7 text-[14.5px] sm:text-[15px] font-semibold text-[#060A12] shadow-[0_12px_32px_rgba(244,197,66,0.28)] transition-all hover:bg-[#FAD364] active:scale-[0.98]"
              >
                <span>Enquire for Sponsorship</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>

              <a
                href={OFFICIAL_LINKS.delegate}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border-b border-white/55 pb-1.5 text-[14.5px] sm:text-[15px] font-semibold text-white transition-colors hover:border-[#F4C542] hover:text-[#F4C542]"
              >
                <span>Book Tickets</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bottom-Right Subtle Cinema Reel Controls */}
          <div className="flex flex-wrap items-center gap-2.5 lg:col-span-3 xl:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={scrollToAftermovie}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/24 bg-[#060A12]/65 px-4 text-[12.5px] font-semibold text-white backdrop-blur-md transition-colors hover:border-[#F4C542] hover:bg-[#060A12]/85"
            >
              <Play className="h-3.5 w-3.5 fill-current text-[#F4C542]" aria-hidden="true" />
              <span>Watch Aftermovie</span>
            </button>

            <button
              type="button"
              onClick={toggleVideo}
              aria-label={isPaused ? 'Play background video' : 'Pause background video'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/24 bg-[#060A12]/65 text-white backdrop-blur-md transition-colors hover:border-[#F4C542] hover:bg-[#F4C542] hover:text-[#060A12]"
            >
              {isPaused ? (
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ================= FULL-BLEED LIGHT-BLUE EVENT STATS BAR ================= */}
      <div className="relative z-10 border-t border-[#BFDFF9] bg-[#E2F2FE]">
        <div className="mx-auto max-w-[1320px] px-0 sm:px-8 lg:px-10">
          <div
            aria-label="Event key statistics"
            className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#BFDFF9]"
          >
            {HERO_EVENT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-baseline gap-x-3 gap-y-1 bg-[#E2F2FE] px-4 py-4.5 sm:px-6 sm:py-6 lg:first:pl-0"
              >
                <span className="font-display text-[26px] sm:text-[32px] lg:text-[36px] font-bold leading-none tracking-tight text-[#071224] tabular-nums">
                  {stat.value}
                </span>
                <span className="text-[12.5px] sm:text-[14px] lg:text-[14.5px] font-medium leading-snug text-[#2C4766]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
