import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTopButton: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [liftPixels, setLiftPixels] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setShowScrollTop(y >= 560);
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      // Dynamic anti-collision lift across ALL viewports (390px, 1000px, 1440px+):
      // Keeps button >= 20px above #footer-bottom-bar whenever the bottom bar enters the viewport
      const footerBar = document.getElementById('footer-bottom-bar');
      if (footerBar) {
        const rect = footerBar.getBoundingClientRect();
        const buttonBottomOffset = window.innerWidth >= 640 ? 24 : 16;
        const intrusion = window.innerHeight - buttonBottomOffset - rect.top + 20;
        setLiftPixels(intrusion > 0 ? Math.ceil(intrusion) : 0);
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const visible = showScrollTop;
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollProgress);

  const handleScrollTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label="Scroll to top of page"
      style={{
        transform: visible ? `translateY(-${liftPixels}px)` : 'translateY(16px)',
      }}
      className={`fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#061A3A]/95 text-white shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-200 hover:bg-[#F4C542] hover:text-[#030814] ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 44 44"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="2"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#F4C542"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <ArrowUp className="relative h-4.5 w-4.5" aria-hidden="true" />
    </button>
  );
};
