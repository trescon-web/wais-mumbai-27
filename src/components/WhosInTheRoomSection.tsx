import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Clapperboard,
  Cpu,
  Database,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Pause,
  Plane,
  Play,
  RadioTower,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Truck,
  Zap,
} from 'lucide-react';
import { AUDIENCE_PROFILES, OFFICIAL_LINKS, PRIORITY_SECTORS } from '../data/siteData';

const profileIcons = [Cpu, Database, Settings2, ShieldCheck];

const sectorIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'building-2': Building2,
  'shopping-bag': ShoppingBag,
  'radio-tower': RadioTower,
  'heart-pulse': HeartPulse,
  factory: Factory,
  landmark: Landmark,
  zap: Zap,
  truck: Truck,
  clapperboard: Clapperboard,
  plane: Plane,
  'graduation-cap': GraduationCap,
  sprout: Sprout,
};

export const WhosInTheRoomSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);

  const topRowSectors = PRIORITY_SECTORS.slice(0, 6);
  const bottomRowSectors = PRIORITY_SECTORS.slice(6, 12);

  // Double each half so even ultrawide viewports loop with zero visible seam
  const topTrackItems = [...topRowSectors, ...topRowSectors];
  const bottomTrackItems = [...bottomRowSectors, ...bottomRowSectors];

  return (
    <section
      id="networking"
      className="relative border-t border-[#D8E2EE] bg-[#F6F8FC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="type-h2 text-[#071224]">
              The complete enterprise{' '}
              <span className="text-[#D49B00]">
                buying unit.
              </span>
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15.5px] leading-relaxed text-[#3D4F69]">
              300+ qualified enterprise technology, data, operations, and risk leaders convening across 2 Days in Mumbai.
            </p>
          </div>

          <a
            href={OFFICIAL_LINKS.sponsor}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-[4px] bg-[#F4C542] px-6 text-[14px] font-semibold text-[#071224] transition-all hover:bg-[#E7B62D] active:scale-[0.98]"
          >
            <span>Enquire for Sponsorship</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Approved 4 Executive Leadership Columns (4x1 Desktop, 2x2 Tablet, 1fr Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-[4px] border border-[#D8E2EE] bg-[#D8E2EE]">
          {AUDIENCE_PROFILES.map((profile, idx) => {
            const Icon = profileIcons[idx] || Cpu;
            return (
              <motion.article
                key={profile.index}
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.56, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col justify-between bg-white p-6 transition-colors hover:bg-[#FAFBFD]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#F4C542]/60 bg-[#F4C542]/18 text-[#071224] transition-colors group-hover:border-[#F4C542] group-hover:bg-[#F4C542] group-hover:text-[#071224]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>

                  <p className="mt-5 font-sans text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0052A8]">
                    {profile.rolesSummary}
                  </p>
                  <h3 className="mt-2 font-display text-[20px] font-bold leading-snug tracking-[-0.02em] text-[#071224]">
                    {profile.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.62] text-[#3D4F69]">
                    {profile.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Approved 12 Priority Industries — Dual Counter-Scrolling Infinite Sliders */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#071224]">
              PRIORITY INDUSTRIES REPRESENTED
            </h3>
            <div className="flex items-center gap-3">
              <span className="font-sans text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#465872]">
                12 ENTERPRISE SECTORS
              </span>
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume sector sliders' : 'Pause sector sliders'}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8E2EE] bg-white text-[#465872] transition-colors hover:border-[#F4C542] hover:bg-[#F4C542] hover:text-[#071224]"
              >
                {isPaused ? (
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="relative space-y-3.5 overflow-hidden py-1">
            {/* Soft Left & Right Edge Fades */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r from-[#F6F8FC] via-[#F6F8FC]/80 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l from-[#F6F8FC] via-[#F6F8FC]/80 to-transparent"
              aria-hidden="true"
            />

            {/* Slider Row 1 — Glides Left */}
            <div className="overflow-hidden">
              <div
                className={`marquee-track animate-marquee-left flex w-max ${
                  isPaused ? 'marquee-paused' : ''
                }`}
              >
                {[0, 1].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    aria-hidden={dupIdx === 1}
                    className="flex shrink-0 items-center gap-3.5 pr-3.5"
                  >
                    {topTrackItems.map((sector, idx) => {
                      const Icon = sectorIconMap[sector.icon] || Building2;
                      return (
                        <div
                          key={`row1-${dupIdx}-${idx}-${sector.name}`}
                          className="group flex shrink-0 items-center gap-3.5 rounded-[6px] border border-[#D8E2EE] bg-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_2px_10px_rgba(7,18,36,0.03)] transition-all duration-200 hover:border-[#F4C542] hover:shadow-[0_6px_18px_rgba(7,18,36,0.07)]"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] border border-[#F4C542]/45 bg-[#F4C542]/16 text-[#071224] transition-all duration-200 group-hover:scale-105 group-hover:border-[#F4C542] group-hover:bg-[#F4C542] group-hover:text-[#071224]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <span className="whitespace-nowrap text-[14px] font-semibold text-[#071224]">
                            {sector.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Row 2 — Glides Right */}
            <div className="overflow-hidden">
              <div
                className={`marquee-track animate-marquee-right flex w-max ${
                  isPaused ? 'marquee-paused' : ''
                }`}
              >
                {[0, 1].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    aria-hidden={dupIdx === 1}
                    className="flex shrink-0 items-center gap-3.5 pr-3.5"
                  >
                    {bottomTrackItems.map((sector, idx) => {
                      const Icon = sectorIconMap[sector.icon] || Building2;
                      return (
                        <div
                          key={`row2-${dupIdx}-${idx}-${sector.name}`}
                          className="group flex shrink-0 items-center gap-3.5 rounded-[6px] border border-[#D8E2EE] bg-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_2px_10px_rgba(7,18,36,0.03)] transition-all duration-200 hover:border-[#F4C542] hover:shadow-[0_6px_18px_rgba(7,18,36,0.07)]"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] border border-[#F4C542]/45 bg-[#F4C542]/16 text-[#071224] transition-all duration-200 group-hover:scale-105 group-hover:border-[#F4C542] group-hover:bg-[#F4C542] group-hover:text-[#071224]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <span className="whitespace-nowrap text-[14px] font-semibold text-[#071224]">
                            {sector.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Sponsorship Callout Strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.56, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[4px] border border-[#D8E2EE] bg-white px-6 py-5 sm:flex-row sm:items-center sm:px-8"
        >
          <p className="text-[14.5px] font-medium text-[#344660]">
            Position your enterprise solutions in front of all four buying-unit functions through standardized 30-min stage slots and 15-CXO closed boardrooms.
          </p>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={OFFICIAL_LINKS.standards}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-[4px] border border-[#BCCBDF] bg-[#F6F8FC] px-4 text-[13px] font-semibold text-[#071224] transition-colors hover:border-[#0052A8] hover:text-[#0052A8]"
            >
              Commercial Standards
            </a>
            <a
              href={OFFICIAL_LINKS.sponsor}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-[4px] bg-[#F4C542] px-4 text-[13px] font-semibold text-[#071224] transition-colors hover:bg-[#E7B62D]"
            >
              <span>Enquire for Sponsorship</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
