import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, OFFICIAL_LINKS, SITE_META } from '../data/siteData';
import { SmartImage } from './SmartImage';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Hysteresis scroll morph (48px engage / 24px disengage)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > 24 : y > 48));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for active section indicator
  useEffect(() => {
    const ids = ['home', 'series-highlights', 'our-reach', 'aftermovie', 'speakers', 'agenda', 'networking', 'testimonials', 'partners', 'tickets', 'faq'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Mobile drawer Escape & scroll lock
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(() => {
      drawerRef.current?.focus();
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const isNavItemActive = (href: string) => {
    const id = href.replace('#', '');
    if (id === 'home') return activeSection === 'home' || activeSection === 'series-highlights' || activeSection === 'our-reach' || activeSection === 'aftermovie';
    if (id === 'agenda') return activeSection === 'agenda';
    if (id === 'partners') return activeSection === 'partners' || activeSection === 'testimonials';
    return activeSection === id;
  };

  const handleNavigate = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[4px] focus:bg-[#F4C542] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#030814]"
      >
        Skip to main content
      </a>

      {/* Section 1: Sticky Nav — Logo · Home · Agenda · Speakers · Partners · Networking [Book Tickets] [Enquire Now] */}
      <header
        className={`fixed inset-x-0 z-40 transition-all duration-300 ${
          isScrolled ? 'top-3 px-3 sm:px-5' : 'top-0 px-0'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-300 ${
            isScrolled
              ? 'h-16 sm:h-[72px] xl:h-20 2xl:h-[88px] max-w-[1320px] 2xl:max-w-[1440px] rounded-[8px] border border-white/14 bg-[#030814]/92 px-4 sm:px-6 xl:px-8 shadow-[0_16px_48px_rgba(0,0,0,0.48)] backdrop-blur-xl'
              : 'h-20 sm:h-[84px] xl:h-[92px] 2xl:h-24 max-w-none border-b border-white/10 bg-[#030814]/82 px-4 sm:px-8 lg:px-10 backdrop-blur-md'
          }`}
        >
          <div className={`mx-auto flex w-full items-center justify-between gap-4 ${isScrolled ? '' : 'max-w-[1320px] 2xl:max-w-[1440px]'}`}>
            {/* Brand Logo — White-ink twin of wais-27-enterprise-mumbai-b1.svg for dark header */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#home');
              }}
              className="flex shrink-0 items-center py-1"
              aria-label="World AI Show: Mumbai 2027 Home"
            >
              <SmartImage
                src={SITE_META.logos.footerWhite}
                fallbackSrc={SITE_META.logos.remoteFooterWhite}
                alt="World AI Show: The Enterprise Edition — Mumbai"
                fallbackText="WORLD AI SHOW"
                fallbackClassName="font-display text-sm font-bold tracking-tight text-white"
                width={186}
                height={64}
                loading="eager"
                className={`w-auto object-contain transition-all duration-300 ${
                  isScrolled
                    ? 'h-8 sm:h-10 lg:h-11 xl:h-[52px] 2xl:h-[60px]'
                    : 'h-9 sm:h-11 lg:h-12 xl:h-[56px] 2xl:h-[64px]'
                }`}
              />
            </a>

            {/* Persistent Desktop Navigation (>=1024px — Right-Aligned Beside CTAs) */}
            <nav aria-label="Primary navigation" className="hidden lg:flex ml-auto mr-2 xl:mr-5 items-center">
              <ul className="flex items-center gap-0.5 xl:gap-2.5 2xl:gap-3">
                {NAV_ITEMS.map((item) => {
                  const active = isNavItemActive(item.href);
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        aria-current={active ? 'location' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(item.href);
                        }}
                        className={`relative flex h-11 items-center whitespace-nowrap rounded-[4px] px-2.5 xl:px-3.5 text-[13.5px] xl:text-[15px] 2xl:text-[15.5px] font-medium transition-colors ${
                          active ? 'text-white' : 'text-[#B4C4DA] hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="absolute inset-x-2.5 xl:inset-x-3.5 bottom-1.5 h-[2px] bg-[#F4C542]" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right CTA Buttons: [Book Tickets] (Secondary) [Enquire Now] (Highlighted Primary) */}
            <div className="flex items-center gap-2 sm:gap-2.5 2xl:gap-3">
              <a
                href={OFFICIAL_LINKS.delegate}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex h-10 xl:h-11 2xl:h-12 items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-white/24 bg-white/[0.04] px-3.5 xl:px-4.5 2xl:px-5 text-[13px] xl:text-[14px] font-semibold text-[#F4F7FB] transition-all hover:border-[#F4C542] hover:text-[#F4C542] active:scale-[0.98]"
              >
                <span>Book Tickets</span>
              </a>

              <a
                href={OFFICIAL_LINKS.sponsor}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 sm:h-10 xl:h-11 2xl:h-12 items-center gap-1.5 whitespace-nowrap rounded-[4px] bg-[#F4C542] px-3 sm:px-3.5 xl:px-4.5 2xl:px-5 text-[12.5px] sm:text-[13px] xl:text-[14px] font-semibold text-[#030814] transition-all hover:bg-[#FAD364] active:scale-[0.98]"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="h-3.5 w-3.5 2xl:h-4 2xl:w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-[4px] border border-white/18 bg-white/[0.04] text-[#F4F7FB] transition-colors hover:border-[#F4C542] hover:text-[#F4C542]"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (<1024px) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          id="mobile-nav-drawer"
        >
          <div
            className="absolute inset-0 bg-[#020610]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div
            ref={drawerRef}
            tabIndex={-1}
            className="absolute right-0 top-0 flex h-[100dvh] w-[min(360px,90vw)] flex-col border-l border-white/14 bg-[#030814] shadow-2xl focus:outline-none"
          >
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
              <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#F4C542]">
                MUMBAI 2027 · NAVIGATION
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/15 text-[#F4F7FB] hover:border-[#F4C542]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-white/10">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(item.href);
                      }}
                      className="flex min-h-[52px] w-full items-center justify-between font-display text-[18px] font-semibold text-[#F4F7FB] transition-colors hover:text-[#F4C542]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#7E92AE]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-white/10 bg-[#061124] p-5 space-y-2.5">
              <a
                href={OFFICIAL_LINKS.sponsor}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#F4C542] text-sm font-semibold text-[#030814]"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.delegate}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-[4px] border border-white/24 text-sm font-semibold text-[#F4F7FB]"
              >
                <span>Book Tickets</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
