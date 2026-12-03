import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Pause, Play } from 'lucide-react';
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
            {/* Official Enlarged Hero Banner White Logo (includes 50th Global Edition • India badge) */}
            <div className="mb-5 sm:mb-6">
              <SmartImage
                src={SITE_META.logos.heroBannerWhite}
                fallbackSrc={SITE_META.logos.remoteHeroBannerWhite}
                alt="World AI Show: The Enterprise Edition — Mumbai 2027 (50th Global Edition • India)"
                fallbackText="WORLD AI SHOW MUMBAI 2027"
                fallbackClassName="font-display text-2xl font-bold text-white"
                width={380}
                height={168}
                loading="eager"
                className="h-28 sm:h-36 lg:h-[156px] xl:h-[168px] w-auto object-contain drop-shadow-[0_8px_28px_rgba(0,0,0,0.52)]"
              />
            </div>

            {/* Proportional 2-Line Editorial Tagline */}
            <h1 className="max-w-[24ch] font-display text-[24px] sm:text-[32px] lg:text-[38px] xl:text-[42px] font-bold leading-[1.14] tracking-[-0.025em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.48)]">
              The World&apos;s Longest Running AI Show Series{' '}
              <span className="text-[#F4C542]">
                comes back to India.
              </span>
            </h1>

            {/* Highlighted Date & Venue — Clean Minimal Scale + Icons + Gold Accent Underline */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-baseline gap-x-4 sm:gap-x-5 gap-y-2 drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)]">
              <div className="inline-flex flex-wrap items-center gap-x-3 sm:gap-x-3.5 border-b-[2.5px] border-[#F4C542] pb-1.5">
                <span className="inline-flex items-center gap-2 font-display text-[22px] sm:text-[26px] lg:text-[30px] font-bold leading-none tracking-[-0.02em] text-white">
                  <Calendar className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-[#F4C542]" aria-hidden="true" />
                  <span>{SITE_META.dates}</span>
                </span>
                <span className="h-2 w-2 rounded-full bg-[#F4C542]" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 font-display text-[22px] sm:text-[26px] lg:text-[30px] font-bold leading-none tracking-[-0.02em] text-[#F4C542]">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-[#F4C542]" aria-hidden="true" />
                  <span>{SITE_META.location}</span>
                </span>
              </div>
              <span className="hidden sm:inline-block self-center h-5 w-px bg-white/30" aria-hidden="true" />
              <span className="font-sans text-[15px] sm:text-[17px] lg:text-[19px] font-medium leading-none tracking-[0.01em] text-white/82">
                The Enterprise Edition
              </span>
            </div>

            {/* Concise Executive Description */}
            <p className="mt-4 max-w-[58ch] text-[14px] sm:text-[15.5px] lg:text-[16px] leading-[1.62] text-[#D4DCE8]">
              {SITE_META.subheadline}
            </p>

            {/* Primary & Secondary Event CTAs — Enquire for Sponsorship Highlighted */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-4 sm:gap-8">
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
