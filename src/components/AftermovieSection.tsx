import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import { SITE_META } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';
import { ScrollReveal } from './ScrollReveal';

interface YouTubeInfoPayload {
  playerState?: number;
  muted?: boolean;
  volume?: number;
}

interface YouTubeWidgetMessage {
  event?: string;
  id?: number | string;
  info?: YouTubeInfoPayload | number;
  channel?: string;
}

type PlaybackStatus = 'idle' | 'loading' | 'playing' | 'paused';

const YOUTUBE_HOST_RE = /(^|\.)(youtube\.com|youtube-nocookie\.com)$/;
const HANDSHAKE_INTERVAL_MS = 200;
const HANDSHAKE_MAX_ATTEMPTS = 20;
const POSTER_FALLBACK_REVEAL_MS = 1400;
const READY_REVEAL_DELAY_MS = 240;
const SYSTEM_CMD_GUARD_MS = 450;
const STAGE_MAX_WIDTH = 'min(94vw, 1320px, calc(65svh * 16 / 9))';

export const AftermovieSection: React.FC = () => {
  const [hasActivated, setHasActivated] = useState(false);
  const [startedMuted, setStartedMuted] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [playbackStatus, setPlaybackStatus] = useState<PlaybackStatus>('idle');
  const [isVideoRevealed, setIsVideoRevealed] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const hasActivatedRef = useRef(false);
  const isInViewRef = useRef(false);
  const isPlayerReadyRef = useRef(false);
  const playerStateRef = useRef(-1);
  const hasPlayedOnceRef = useRef(false);
  const userPausedRef = useRef(false);
  const pausedBySystemRef = useRef(false);
  const lastSystemCommandAtRef = useRef(0);

  const handshakeTimerRef = useRef<number | null>(null);
  const fallbackRevealTimerRef = useRef<number | null>(null);
  const readyRevealTimerRef = useRef<number | null>(null);

  const prefersReducedMotion = Boolean(useReducedMotion());
  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  prefersReducedMotionRef.current = prefersReducedMotion;
  hasActivatedRef.current = hasActivated;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsCompactViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Build YouTube embed URL with JS API, playsinline, loop, origin, and widgetid
  const { youtubeEmbedUrl, youtubeOrigin } = useMemo(() => {
    try {
      const url = new URL(SITE_META.youtubeReelUrl);
      const videoIdMatch = url.pathname.match(/\/embed\/([^/?&]+)/);
      const videoId = videoIdMatch ? videoIdMatch[1] : '';

      url.searchParams.set('enablejsapi', '1');
      url.searchParams.set('playsinline', '1');
      url.searchParams.set('autoplay', '1');
      url.searchParams.set('mute', startedMuted ? '1' : '0');
      url.searchParams.set('widgetid', '1');

      if (videoId) {
        url.searchParams.set('loop', '1');
        url.searchParams.set('playlist', videoId);
      }

      if (
        typeof window !== 'undefined' &&
        window.location.origin &&
        window.location.origin !== 'null'
      ) {
        url.searchParams.set('origin', window.location.origin);
      }

      return {
        youtubeEmbedUrl: url.toString(),
        youtubeOrigin: url.origin,
      };
    } catch {
      return {
        youtubeEmbedUrl: SITE_META.youtubeReelUrl,
        youtubeOrigin: 'https://www.youtube.com',
      };
    }
  }, [startedMuted]);

  const clearHandshakeRetry = useCallback(() => {
    if (handshakeTimerRef.current !== null) {
      window.clearInterval(handshakeTimerRef.current);
      handshakeTimerRef.current = null;
    }
  }, []);

  const clearRevealTimers = useCallback(() => {
    if (fallbackRevealTimerRef.current !== null) {
      window.clearTimeout(fallbackRevealTimerRef.current);
      fallbackRevealTimerRef.current = null;
    }
    if (readyRevealTimerRef.current !== null) {
      window.clearTimeout(readyRevealTimerRef.current);
      readyRevealTimerRef.current = null;
    }
  }, []);

  const revealVideo = useCallback(() => {
    clearRevealTimers();
    setIsVideoRevealed(true);
  }, [clearRevealTimers]);

  const sendYouTubeCommand = useCallback(
    (func: string, args: unknown[] = []) => {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      if (func === 'playVideo' || func === 'pauseVideo') {
        lastSystemCommandAtRef.current = performance.now();
      }
      win.postMessage(
        JSON.stringify({
          event: 'command',
          func,
          args,
          id: 1,
          channel: 'widget',
        }),
        youtubeOrigin
      );
    },
    [youtubeOrigin]
  );

  const sendListeningHandshake = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({
        event: 'listening',
        id: 1,
        channel: 'widget',
      }),
      youtubeOrigin
    );
  }, [youtubeOrigin]);

  const startHandshakeRetry = useCallback(() => {
    clearHandshakeRetry();
    if (isPlayerReadyRef.current) return;

    let attempts = 0;
    sendListeningHandshake();

    handshakeTimerRef.current = window.setInterval(() => {
      attempts += 1;
      if (isPlayerReadyRef.current || attempts >= HANDSHAKE_MAX_ATTEMPTS) {
        clearHandshakeRetry();
        return;
      }
      sendListeningHandshake();
    }, HANDSHAKE_INTERVAL_MS);
  }, [clearHandshakeRetry, sendListeningHandshake]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      clearHandshakeRetry();
      clearRevealTimers();
    };
  }, [clearHandshakeRetry, clearRevealTimers]);

  // Graceful poster crossfade fallback so poster can never stall if postMessage is slow/blocked
  useEffect(() => {
    if (!hasActivated || isVideoRevealed) return;

    fallbackRevealTimerRef.current = window.setTimeout(() => {
      fallbackRevealTimerRef.current = null;
      setIsVideoRevealed(true);
    }, POSTER_FALLBACK_REVEAL_MS);

    return () => {
      if (fallbackRevealTimerRef.current !== null) {
        window.clearTimeout(fallbackRevealTimerRef.current);
        fallbackRevealTimerRef.current = null;
      }
    };
  }, [hasActivated, isVideoRevealed]);

  // Listen to YouTube IFrame Widget API events for real ready, playback, and mute state sync
  useEffect(() => {
    if (!hasActivated) return;

    const handleMessage = (event: MessageEvent) => {
      if (!event.origin) return;
      try {
        const { hostname } = new URL(event.origin);
        if (!YOUTUBE_HOST_RE.test(hostname)) return;
      } catch {
        return;
      }

      const iframeWin = iframeRef.current?.contentWindow;
      if (iframeWin && event.source !== iframeWin) return;

      let payload: YouTubeWidgetMessage;
      if (typeof event.data === 'string') {
        try {
          payload = JSON.parse(event.data) as YouTubeWidgetMessage;
        } catch {
          return;
        }
      } else if (event.data && typeof event.data === 'object') {
        payload = event.data as YouTubeWidgetMessage;
      } else {
        return;
      }

      const eventName = payload.event;
      if (
        eventName !== 'onReady' &&
        eventName !== 'initialDelivery' &&
        eventName !== 'infoDelivery' &&
        eventName !== 'onStateChange'
      ) {
        return;
      }

      // First acknowledged YouTube message confirms API handshake is live
      const wasReady = isPlayerReadyRef.current;
      isPlayerReadyRef.current = true;
      clearHandshakeRetry();

      if (!wasReady) {
        if (isInViewRef.current && !document.hidden && !userPausedRef.current) {
          pausedBySystemRef.current = false;
          sendYouTubeCommand('playVideo');
        } else {
          pausedBySystemRef.current = true;
          sendYouTubeCommand('pauseVideo');
        }
      }

      if (eventName === 'onReady' && readyRevealTimerRef.current === null) {
        readyRevealTimerRef.current = window.setTimeout(() => {
          readyRevealTimerRef.current = null;
          revealVideo();
        }, READY_REVEAL_DELAY_MS);
      }

      const infoObj =
        payload.info && typeof payload.info === 'object' ? payload.info : undefined;

      // Sync mute status if user toggles volume/mute inside YouTube's native player
      if (infoObj && typeof infoObj.muted === 'boolean') {
        setIsMuted(infoObj.muted);
      }

      // Sync real playback state
      const nextState =
        eventName === 'onStateChange' && typeof payload.info === 'number'
          ? payload.info
          : typeof infoObj?.playerState === 'number'
            ? infoObj.playerState
            : undefined;

      if (typeof nextState !== 'number') return;

      const prevState = playerStateRef.current;
      playerStateRef.current = nextState;

      if (nextState === 1) {
        // Playing — guard against delayed autoplay firing after user already scrolled away or hid tab
        if (!isInViewRef.current || document.hidden) {
          pausedBySystemRef.current = true;
          sendYouTubeCommand('pauseVideo');
          setPlaybackStatus('paused');
        } else {
          hasPlayedOnceRef.current = true;
          userPausedRef.current = false;
          pausedBySystemRef.current = false;
          setPlaybackStatus('playing');
          revealVideo();
        }
      } else if (nextState === 2) {
        // Paused — only treat active playing->paused transitions outside system commands as user-initiated
        setPlaybackStatus('paused');
        if (
          prevState === 1 &&
          isInViewRef.current &&
          !document.hidden &&
          !pausedBySystemRef.current &&
          hasPlayedOnceRef.current &&
          performance.now() - lastSystemCommandAtRef.current > SYSTEM_CMD_GUARD_MS
        ) {
          userPausedRef.current = true;
        }
        revealVideo();
      } else if (nextState === 0) {
        setPlaybackStatus('paused');
      } else if (nextState === 3) {
        setPlaybackStatus((prev) => (prev === 'playing' ? 'playing' : 'loading'));
      } else if (nextState === 5) {
        setPlaybackStatus('loading');
        if (isInViewRef.current && !document.hidden && !userPausedRef.current) {
          pausedBySystemRef.current = false;
          sendYouTubeCommand('playVideo');
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [clearHandshakeRetry, hasActivated, revealVideo, sendYouTubeCommand]);

  // Autoplay when scrolled into view; auto-pause reliably whenever scrolled out (down OR up)
  useEffect(() => {
    const target = stageRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const shouldPlay = entry.isIntersecting && entry.intersectionRatio >= 0.35;
        const shouldPause = !entry.isIntersecting || entry.intersectionRatio < 0.2;

        if (shouldPlay) {
          const wasInView = isInViewRef.current;
          isInViewRef.current = true;

          if (!hasActivatedRef.current) {
            if (!prefersReducedMotionRef.current && !document.hidden) {
              hasActivatedRef.current = true;
              setStartedMuted(true);
              setIsMuted(true);
              setPlaybackStatus('loading');
              setHasActivated(true);
            }
          } else if (!wasInView && !document.hidden && !userPausedRef.current) {
            pausedBySystemRef.current = false;
            sendYouTubeCommand('playVideo');
          }
        } else if (shouldPause) {
          const wasInView = isInViewRef.current;
          isInViewRef.current = false;

          if (
            hasActivatedRef.current &&
            (wasInView || playerStateRef.current === 1 || playerStateRef.current === 3)
          ) {
            if (!userPausedRef.current) {
              pausedBySystemRef.current = true;
            }
            sendYouTubeCommand('pauseVideo');
          }
        }
      },
      { threshold: [0, 0.15, 0.2, 0.35, 0.5, 0.75] }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [sendYouTubeCommand]);

  // Pause cleanly when browser tab becomes hidden; resume on return if still in view and not user-paused
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (hasActivatedRef.current) {
          if (!userPausedRef.current) {
            pausedBySystemRef.current = true;
          }
          sendYouTubeCommand('pauseVideo');
        }
        return;
      }

      if (!hasActivatedRef.current) {
        if (isInViewRef.current && !prefersReducedMotionRef.current) {
          hasActivatedRef.current = true;
          setStartedMuted(true);
          setIsMuted(true);
          setPlaybackStatus('loading');
          setHasActivated(true);
        }
      } else if (isInViewRef.current && !userPausedRef.current) {
        pausedBySystemRef.current = false;
        sendYouTubeCommand('playVideo');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [sendYouTubeCommand]);

  const handleManualPlay = useCallback(() => {
    userPausedRef.current = false;
    pausedBySystemRef.current = false;
    hasActivatedRef.current = true;
    setStartedMuted(false);
    setIsMuted(false);
    setPlaybackStatus('loading');
    setHasActivated(true);
  }, []);

  // Track scroll progress so frameScale reaches crisp 1.0 by the time the stage settles in view (including 720p laptops)
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 94%', 'start 40%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 125,
    damping: 26,
    mass: 0.4,
    restDelta: 0.001,
  });

  // Pure GPU compositor transforms anchored at top-center for silky 60/120fps expansion
  const frameScale = useTransform(smoothProgress, [0, 1], [isCompactViewport ? 0.93 : 0.84, 1]);
  const frameY = useTransform(smoothProgress, [0, 1], [isCompactViewport ? 6 : 12, 0]);
  const posterScale = useTransform(smoothProgress, [0, 1], [isCompactViewport ? 1.05 : 1.1, 1]);

  return (
    <section
      id="aftermovie"
      className="relative scroll-mt-[60px] overflow-x-clip border-t border-[#E2E8F0] bg-white py-9 sm:py-10 lg:py-10"
    >
      {/* Editorial Header — Center Aligned Tightly Above Video Stage */}
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <ScrollReveal y={20} className="mb-4 sm:mb-5 text-center">
          <h2 className="type-h2 text-[#071224]">
            Highlights &amp;{' '}
            <span className="text-[#D49B00]">Event Aftermovie</span>
          </h2>
          <p className="mx-auto mt-1.5 max-w-[54ch] text-[15.5px] leading-relaxed text-[#475569]">
            Step inside the World AI Show India stage — direct voices from enterprise executives, speakers, and global technology partners.
          </p>
        </ScrollReveal>
      </div>

      {/* Exact 16:9 Scroll-Expanding Cinema Viewport — zero left/right black pillarbox bars across all viewports */}
      <div
        ref={stageRef}
        className="relative mx-auto w-full"
        style={{ maxWidth: STAGE_MAX_WIDTH }}
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  scale: frameScale,
                  y: frameY,
                  transformOrigin: 'top center',
                }
          }
          className="relative isolate overflow-hidden rounded-[10px] sm:rounded-[12px] bg-[#020610] ring-1 ring-[#071224]/10 shadow-[0_28px_80px_rgba(7,18,36,0.18)] [transform:translateZ(0)] will-change-transform"
        >
          <div className="relative aspect-video w-full overflow-hidden rounded-[inherit] bg-[#020610] [transform:translateZ(0)]">
            {hasActivated && (
              <iframe
                ref={iframeRef}
                className="absolute inset-0 z-0 h-full w-full border-0"
                src={youtubeEmbedUrl}
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={startHandshakeRetry}
                title="World AI Show India Edition Highlights Video & Event Aftermovie"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            )}

            {/* Persistent Stage Poster Layer — eliminates black-void flash while YouTube boots, then crossfades cleanly */}
            <div
              aria-hidden={hasActivated}
              className={`absolute inset-0 z-10 overflow-hidden transition-opacity duration-500 ease-out ${
                hasActivated ? 'pointer-events-none' : ''
              } ${isVideoRevealed ? 'opacity-0' : 'opacity-100'}`}
            >
              <motion.img
                src={assetUrl('/images/mumbai-stage-cinema.jpg')}
                alt="World AI Show India Edition Event Aftermovie"
                width={1408}
                height={768}
                decoding="async"
                style={prefersReducedMotion ? undefined : { scale: posterScale }}
                className="h-full w-full object-cover brightness-[0.84] contrast-[1.06] will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020610]/86 via-[#020610]/18 to-[#020610]/30" />
            </div>

            {/* Interactive Pre-Play Trigger Overlay (shown before scroll/click activation or when reduced motion is enabled) */}
            {!hasActivated && (
              <button
                type="button"
                onClick={handleManualPlay}
                aria-label="Play World AI Show India Highlights and Event Aftermovie"
                className="group absolute inset-0 z-20 block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] focus-visible:ring-inset"
              >
                <span className="absolute top-1/2 left-1/2 flex h-16 w-16 sm:h-20 sm:w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F4C542] bg-[#F4C542] text-[#030814] shadow-[0_14px_40px_rgba(244,197,66,0.36)] transition-transform duration-300 group-hover:scale-108 group-hover:bg-[#FAD364] group-active:scale-95">
                  <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8 fill-current" aria-hidden="true" />
                </span>

                <div className="absolute inset-x-4 sm:inset-x-8 bottom-3.5 sm:bottom-6 flex items-center font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-[0.11em] text-[#F4F7FB]">
                  <span className="truncate">WORLD AI SHOW INDIA — HIGHLIGHTS &amp; AFTERMOVIE</span>
                </div>
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* Zero-Overlap Cinema Utility Row — cleanly positioned beneath the 16:9 frame so it never collides with YouTube UI or captions */}
      <div
        className="mx-auto mt-3 sm:mt-3.5 flex min-h-9 w-full items-center justify-between gap-3 px-0.5"
        style={{ maxWidth: STAGE_MAX_WIDTH }}
      >
        <div className="flex min-w-0 items-center gap-2 text-[12px] sm:text-[13px] font-medium text-[#475569]">
          <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-300 ${
              playbackStatus === 'playing'
                ? 'bg-[#D49B00] shadow-[0_0_0_3px_rgba(212,155,0,0.18)]'
                : 'bg-[#CBD5E1]'
            }`}
          />
          <span className="truncate">
            {playbackStatus === 'playing'
              ? isMuted
                ? 'Playing muted'
                : 'Audio enabled'
              : playbackStatus === 'paused'
                ? 'Paused'
                : 'Official Aftermovie'}
            <span className="hidden sm:inline text-[#64748B]">
              {playbackStatus === 'idle' || playbackStatus === 'loading'
                ? ' · World AI Show India'
                : ' · Official Event Aftermovie'}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
};
