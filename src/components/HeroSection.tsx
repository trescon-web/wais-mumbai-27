import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Pause, Play } from 'lucide-react';
import { HERO_EVENT_STATS, OFFICIAL_LINKS, SITE_META } from '../data/siteData';
import { SmartImage } from './SmartImage';
import { assetUrl } from '../utils/assetUrl';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const isVideoPausedRef = useRef(false);
  const [spotlight, setSpotlight] = useState({ x: 68, y: 42, active: false });

  isVideoPausedRef.current = isVideoPaused;

  // Subtle GPU scroll-linked cinematic parallax & zoom on the full-bleed video
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.05]);

  // Respect reduced-motion: hold on the still poster frame
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      isVideoPausedRef.current = true;
      setIsVideoPaused(true);
      videoRef.current?.pause();
    }
  }, []);

  // Pause hero background video automatically when scrolled out of view; resume on return unless user paused
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          if (!isVideoPausedRef.current) {
            video.play().catch(() => {});
          }
        } else {
          video.pause();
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
    if (isVideoPaused) {
      isVideoPausedRef.current = false;
      setIsVideoPaused(false);
      video.play().catch(() => {});
    } else {
      isVideoPausedRef.current = true;
      setIsVideoPaused(true);
      video.pause();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const scrollToAftermovie = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('aftermovie');
    if (target) {
      e.preventDefault();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', '#aftermovie');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="relative min-h-[100svh] md:h-[100dvh] md:min-h-[560px] overflow-hidden bg-[#F1F5FA] pt-[72px] sm:pt-[68px] lg:pt-[72px] pb-0 flex flex-col justify-between"
    >
      {/* ================= FULL-BLEED CINEMA VIDEO BACKGROUND + LAYERED EFFECTS ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Layer 1: Full-bleed live conference video with scroll parallax & cinema color grade */}
        <motion.div
          style={{ y: videoY, scale: videoScale }}
          className="absolute inset-0 h-full w-full will-change-transform isolate"
        >
          {/* Temporary Envato watermarked preview for local evaluation — replace with licensed file before production */}
          <video
            key="wais-mumbai-hero-envato-preview-2"
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="hero-video-grade h-full w-full object-cover object-center"
          >
            <source
              src="https://video-previews.elements.envatousercontent.com/4763b221-1521-4d15-b3b0-0dc55226edbe/watermarked_preview/watermarked_preview.mp4"
              type="video/mp4"
            />
            <source src={assetUrl('/videos/wais-mumbai-hero-ambient.mp4')} type="video/mp4" />
          </video>
          <div className="hero-brand-duotone absolute inset-0" />
        </motion.div>

        {/* Layer 3: Directional white readability scrim */}
        <div className="hero-cinema-scrim absolute inset-0" />
        {/* Mobile portrait contrast wash */}
        <div className="absolute inset-0 bg-[#F1F5FA]/48 sm:hidden" />

        {/* Layer 4: Whisper-light Logo Blue & Theme Yellow ambient accents */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: spotlight.active
              ? `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, rgba(244, 197, 66, 0.11), rgba(0, 145, 240, 0.08) 44%, transparent 72%)`
              : 'radial-gradient(560px circle at 84% 22%, rgba(244, 197, 66, 0.11), transparent 64%), radial-gradient(640px circle at 60% 80%, rgba(0, 145, 240, 0.11), transparent 68%)',
          }}
        />
      </div>

      {/* ================= FOREGROUND EDITORIAL CONFERENCE CONTENT ================= */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 flex flex-col justify-center px-5 sm:px-8 lg:px-10 py-7 sm:py-[clamp(16px,3vh,44px)]">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-12"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Official Hero Banner Dark-Ink SVG Logo + 50th Global Edition • India Badge */}
            <div className="mb-5 sm:mb-[clamp(18px,3.2vh,34px)] flex flex-col items-start gap-3">
              <SmartImage
                src={SITE_META.logos.headerDark}
                fallbackSrc={SITE_META.logos.remoteHeaderDark}
                alt="World AI Show: The Enterprise Edition — Mumbai 2027"
                fallbackText="WORLD AI SHOW MUMBAI 2027"
                fallbackClassName="font-display text-2xl font-bold text-[#071224]"
                width={420}
                height={145}
                loading="eager"
                className="w-full max-w-[270px] h-auto sm:w-auto sm:max-w-none sm:h-[clamp(86px,14.5vh,148px)] object-contain"
              />
              <span className="inline-flex items-center gap-2.5 rounded-[6px] border border-[#E7B62D] bg-white/80 px-3.5 py-1.5 text-[12px] sm:text-[13.5px] font-semibold tracking-[0.02em] text-[#071224] backdrop-blur-sm">
                <span>50th Global Edition</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#F4C542]" aria-hidden="true" />
                <span>India</span>
              </span>
            </div>

            {/* Proportional 2-Line Editorial Tagline */}
            <h1 className="font-display text-[24px] sm:text-[clamp(24px,min(3.35vw,5vh),48px)] font-bold leading-[1.22] sm:leading-[1.18] tracking-[-0.025em] text-[#071224]">
              <span className="block sm:whitespace-nowrap">
                The World&apos;s Longest Running
              </span>
              <span className="block sm:whitespace-nowrap">
                AI Show Series{' '}
                <span className="whitespace-nowrap text-[#D49B00]">comes back to India</span>
              </span>
            </h1>

            {/* Highlighted Date & Venue — Clean Minimal Scale + Icons */}
            <div className="mt-4 sm:mt-[clamp(18px,3.2vh,34px)] flex flex-wrap items-center gap-x-4 sm:gap-x-8 gap-y-2">
              <span className="inline-flex items-center gap-2 sm:gap-2.5 font-display text-[18px] sm:text-[clamp(20px,min(2.5vw,3.5vh),34px)] font-bold leading-none tracking-[-0.02em] text-[#071224]">
                <Calendar className="h-[18px] w-[18px] sm:h-[clamp(20px,2.8vh,28px)] sm:w-[clamp(20px,2.8vh,28px)] shrink-0 text-[#D49B00]" aria-hidden="true" />
                <span>{SITE_META.dates}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 sm:gap-2 font-display text-[18px] sm:text-[clamp(20px,min(2.5vw,3.5vh),34px)] font-bold leading-none tracking-[-0.02em] text-[#071224]">
                <MapPin className="h-[18px] w-[18px] sm:h-[clamp(20px,2.8vh,28px)] sm:w-[clamp(20px,2.8vh,28px)] shrink-0 text-[#D49B00]" aria-hidden="true" />
                <span>{SITE_META.location}</span>
              </span>
            </div>

            {/* Concise Executive Description */}
            <p className="mt-4 sm:mt-[clamp(16px,2.8vh,30px)] max-w-[60ch] text-[14px] sm:text-[clamp(14.5px,min(1.4vw,2.1vh),18px)] leading-[1.6] sm:leading-[1.68] text-[#3D4F69]">
              {SITE_META.subheadline}
            </p>

            {/* Primary & Secondary Event CTAs + Bottom-Right Watch Aftermovie Trigger */}
            <div className="mt-6 sm:mt-[clamp(22px,3.8vh,40px)] flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-9">
                <a
                  href={OFFICIAL_LINKS.sponsor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 sm:h-[clamp(46px,6vh,56px)] items-center gap-2 sm:gap-2.5 rounded-[4px] bg-[#F4C542] px-5 sm:px-8 text-[14px] sm:text-[16px] font-semibold text-[#060A12] shadow-[0_10px_28px_rgba(212,155,0,0.24)] transition-all hover:bg-[#FAD364] active:scale-[0.98]"
                >
                  <span>Enquire for Sponsorship</span>
                  <ArrowRight className="h-4 w-4 sm:h-4.5 sm:w-4.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>

                <a
                  href={OFFICIAL_LINKS.delegate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border-b border-[#071224]/45 pb-1.5 text-[14px] sm:text-[16px] font-semibold text-[#071224] transition-colors hover:border-[#0091F0] hover:text-[#0091F0]"
                >
                  <span>Book Tickets</span>
                  <ArrowRight className="h-4 w-4 sm:h-4.5 sm:w-4.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href="#aftermovie"
                  onClick={scrollToAftermovie}
                  className="inline-flex h-10 sm:h-11 items-center gap-2 rounded-full border border-[#CBD5E1] bg-white/80 px-5 text-[13px] sm:text-[13.5px] font-semibold text-[#071224] shadow-[0_4px_16px_rgba(7,18,36,0.06)] backdrop-blur-md transition-colors hover:border-[#0091F0] hover:bg-white hover:text-[#0091F0] active:scale-[0.98]"
                >
                  <Play className="h-3.5 w-3.5 shrink-0 fill-current text-[#D49B00]" aria-hidden="true" />
                  <span>Watch Aftermovie</span>
                </a>

                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={isVideoPaused ? 'Play background video' : 'Pause background video'}
                  aria-pressed={isVideoPaused}
                  className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-[#CBD5E1] bg-white/80 text-[#071224] shadow-[0_4px_16px_rgba(7,18,36,0.06)] backdrop-blur-md transition-colors hover:border-[#0091F0] hover:bg-white hover:text-[#0091F0] active:scale-[0.98]"
                >
                  {isVideoPaused ? (
                    <Play className="h-3.5 w-3.5 fill-current text-[#D49B00]" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ================= FULL-BLEED LIGHT-BLUE EVENT STATS BAR ================= */}
      <div className="relative z-10 shrink-0 border-t border-[#BFDFF9] bg-[#E2F2FE]">
        <div className="mx-auto max-w-[1320px] px-0 sm:px-8 lg:px-10">
          <div
            aria-label="Event key statistics"
            className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#BFDFF9]"
          >
            {HERO_EVENT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-baseline gap-x-3 gap-y-1 bg-[#E2F2FE] px-4 py-3.5 sm:px-6 sm:py-[clamp(12px,1.9vh,22px)] lg:first:pl-0"
              >
                <span className="font-display text-[clamp(22px,min(2.6vw,3.4vh),36px)] font-bold leading-none tracking-tight text-[#071224] tabular-nums">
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
