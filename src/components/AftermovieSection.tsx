import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { SITE_META } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';
import { ScrollReveal } from './ScrollReveal';

export const AftermovieSection: React.FC = () => {
  const [hasActivated, setHasActivated] = useState(false);
  const [startedMuted, setStartedMuted] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const isInViewRef = useRef(false);
  const isIframeLoadedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsCompactViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Build YouTube embed URL with JS API + playsinline + loop so scroll autoplay works across all browsers
  const youtubeEmbedUrl = useMemo(() => {
    const base = SITE_META.youtubeReelUrl;
    const videoIdMatch = base.match(/\/embed\/([^?&/]+)/);
    const videoId = videoIdMatch ? videoIdMatch[1] : '';
    const separator = base.includes('?') ? '&' : '?';
    const originParam =
      typeof window !== 'undefined' && window.location.origin
        ? `&origin=${encodeURIComponent(window.location.origin)}`
        : '';
    const muteParam = startedMuted ? '&mute=1' : '&mute=0';
    const loopParam = videoId ? `&loop=1&playlist=${videoId}` : '';
    return `${base}${separator}enablejsapi=1&playsinline=1${muteParam}${loopParam}${originParam}`;
  }, [startedMuted]);

  const sendYouTubeCommand = useCallback((func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({
        event: 'command',
        func,
        args,
      }),
      '*'
    );
  }, []);

  // Autoplay when scrolled into view; automatically pause whenever scrolled past (down or up)
  useEffect(() => {
    const target = stageRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const shouldPlay = entry.isIntersecting && entry.intersectionRatio >= 0.35;
        const shouldPause = !entry.isIntersecting || entry.intersectionRatio < 0.25;

        if (shouldPlay) {
          isInViewRef.current = true;
          if (!hasActivated) {
            if (!prefersReducedMotion) {
              setStartedMuted(true);
              setIsMuted(true);
              setHasActivated(true);
            }
          } else if (isIframeLoadedRef.current) {
            sendYouTubeCommand('playVideo');
          }
        } else if (shouldPause) {
          isInViewRef.current = false;
          if (hasActivated && isIframeLoadedRef.current) {
            sendYouTubeCommand('pauseVideo');
          }
        }
      },
      { threshold: [0, 0.2, 0.25, 0.35, 0.5, 0.75] }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasActivated, prefersReducedMotion, sendYouTubeCommand]);

  const handleManualPlay = () => {
    setStartedMuted(false);
    setIsMuted(false);
    setHasActivated(true);
  };

  const toggleMute = () => {
    if (isMuted) {
      sendYouTubeCommand('unMute');
      sendYouTubeCommand('playVideo');
      setIsMuted(false);
    } else {
      sendYouTubeCommand('mute');
      setIsMuted(true);
    }
  };

  // Track scroll progress from bottom entry to viewport center (Apple-style dramatic expansion)
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 96%', 'center 50%'],
  });

  // Spring-damped silkiness so mouse-wheel scrolling expands smoothly without jitter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 24,
    mass: 0.45,
  });

  // Dramatic Apple-style expansion anchored to top-center so there is never an awkward white gap below the heading
  const frameScale = useTransform(smoothProgress, [0, 1], [isCompactViewport ? 0.9 : 0.76, 1]);
  const frameRadius = useTransform(smoothProgress, [0, 1], [isCompactViewport ? 14 : 26, 8]);
  const frameY = useTransform(smoothProgress, [0, 1], [isCompactViewport ? 4 : 8, 0]);
  const posterScale = useTransform(smoothProgress, [0, 1], [isCompactViewport ? 1.06 : 1.14, 1.0]);

  return (
    <section
      id="aftermovie"
      className="relative overflow-x-clip border-t border-[#E2E8F0] bg-white py-10 sm:py-12 lg:py-14"
    >
      {/* Editorial Header — Center Aligned Tightly Above Video Stage */}
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <ScrollReveal y={20} className="mb-5 sm:mb-6 text-center">
          <h2 className="type-h2 text-[#071224]">
            Highlights &amp;{' '}
            <span className="text-[#D49B00]">Event Aftermovie</span>
          </h2>
          <p className="mx-auto mt-2 max-w-[54ch] text-[15.5px] leading-relaxed text-[#475569]">
            Step inside the World AI Show India stage — direct voices from enterprise executives, speakers, and global technology partners.
          </p>
        </ScrollReveal>
      </div>

      {/* Exact 16:9 Scroll-Expanding Cinema Viewport — width locked to min(94vw, 1320px, 76svh*16/9) so zero left/right black bars ever appear */}
      <div
        ref={stageRef}
        className="relative mx-auto w-full"
        style={{ maxWidth: 'min(94vw, 1320px, calc(76svh * 16 / 9))' }}
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  scale: frameScale,
                  y: frameY,
                  borderRadius: frameRadius,
                  transformOrigin: 'top center',
                }
          }
          className="overflow-hidden bg-[#020610] shadow-[0_32px_90px_rgba(7,18,36,0.22)] will-change-transform"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#020610]">
            {hasActivated ? (
              <>
                <iframe
                  ref={iframeRef}
                  className="absolute inset-0 h-full w-full border-0"
                  src={youtubeEmbedUrl}
                  onLoad={() => {
                    isIframeLoadedRef.current = true;
                    const win = iframeRef.current?.contentWindow;
                    if (win) {
                      win.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*');
                    }
                    if (isInViewRef.current) {
                      sendYouTubeCommand('playVideo');
                    } else {
                      sendYouTubeCommand('pauseVideo');
                    }
                  }}
                  title="World AI Show India Edition Highlights Video & Event Aftermovie"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />

                {/* Unobtrusive Sound Toggle Pill (positioned cleanly clear of YouTube's top-right icons) */}
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute aftermovie audio' : 'Mute aftermovie audio'}
                  className="absolute right-3.5 bottom-14 sm:right-5 sm:bottom-16 z-20 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-[#030814]/84 px-3.5 text-[12px] font-semibold text-white backdrop-blur-md transition-all hover:border-[#F4C542] hover:text-[#F4C542] active:scale-95"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5 text-[#F4C542]" aria-hidden="true" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-[#F4C542]" aria-hidden="true" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleManualPlay}
                aria-label="Play World AI Show India Highlights and Event Aftermovie"
                className="group relative block h-full w-full text-left"
              >
                <motion.img
                  src={assetUrl('/images/mumbai-stage-cinema.jpg')}
                  alt="World AI Show India Edition Event Aftermovie"
                  width={1408}
                  height={768}
                  loading="lazy"
                  style={prefersReducedMotion ? undefined : { scale: posterScale }}
                  className="h-full w-full object-cover brightness-[0.84] contrast-[1.06] will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020610]/88 via-[#020610]/16 to-[#020610]/32" />

                {/* Centered Luminous Gold Play Trigger */}
                <span className="absolute top-1/2 left-1/2 flex h-16 w-16 sm:h-20 sm:w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F4C542] bg-[#F4C542] text-[#030814] shadow-[0_14px_40px_rgba(244,197,66,0.36)] transition-all duration-300 group-hover:scale-108 group-hover:bg-[#FAD364]">
                  <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8 fill-current" aria-hidden="true" />
                </span>

                {/* Bottom Screening Caption Bar */}
                <div className="absolute inset-x-4 sm:inset-x-8 bottom-3.5 sm:bottom-6 flex items-center font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-[0.11em] text-[#F4F7FB]">
                  <span className="truncate">WORLD AI SHOW INDIA — HIGHLIGHTS &amp; AFTERMOVIE</span>
                </div>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
