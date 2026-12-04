import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import academyHeroImg from '../assets/images/academy-hero.jpg';
import aaravImg from '../assets/images/student-aarav.jpg';
import ananyaImg from '../assets/images/student-ananya.jpg';
import kabirImg from '../assets/images/student-kabir.jpg';
import meghnaImg from '../assets/images/student-meghna.jpg';
import { SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface HeroSectionProps {
  onExploreKpis: () => void;
  onOpenReport: () => void;
  onViewResults?: () => void;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  meta: string;
  photo: string;
  mobileFrameClass: string;
  isGroupScene?: boolean;
}

const TOP_STUDENTS = [
  { id: 'aarav', name: 'Aarav Deshmukh', rank: 'AIR 18', photo: aaravImg },
  { id: 'ananya', name: 'Ananya Iyer', rank: 'AIR 42', photo: ananyaImg },
  { id: 'kabir', name: 'Kabir Malhotra', rank: '99.94 %ile', photo: kabirImg },
  { id: 'meghna', name: 'Meghna Reddy', rank: 'AIR 116', photo: meghnaImg },
];

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'academy-hall',
    eyebrow: 'SANKALP A1 · NTA 2026',
    title: 'NEET & JEE Study Hall',
    meta: '142 Top-1K · 18s OMR Sync',
    photo: academyHeroImg,
    mobileFrameClass: 'object-[55%_center] scale-[1.38] -translate-y-[16%]',
    isGroupScene: true,
  },
  {
    id: 'aarav',
    eyebrow: 'NEET UG · AIR 18',
    title: 'Aarav Deshmukh',
    meta: '710 / 720 · Sankalp A1',
    photo: aaravImg,
    mobileFrameClass: 'object-[50%_18%] scale-[1.24] -translate-y-[10.5%]',
  },
  {
    id: 'ananya',
    eyebrow: 'NEET UG · AIR 42',
    title: 'Ananya Iyer',
    meta: '702 / 720 · Sankalp A1',
    photo: ananyaImg,
    mobileFrameClass: 'object-[50%_18%] scale-[1.30] -translate-y-[14%]',
  },
  {
    id: 'kabir',
    eyebrow: 'JEE MAIN · 99.94 %ILE',
    title: 'Kabir Malhotra',
    meta: '292 / 300 · Arjuna M1',
    photo: kabirImg,
    mobileFrameClass: 'object-[50%_18%] scale-[1.20] -translate-y-[7%]',
  },
  {
    id: 'meghna',
    eyebrow: 'JEE ADV · AIR 116',
    title: 'Meghna Reddy',
    meta: '318 / 360 · Chanakya X',
    photo: meghnaImg,
    mobileFrameClass: 'object-[50%_18%] scale-[1.25] -translate-y-[11%]',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreKpis,
  onOpenReport,
  onViewResults,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section className="bg-surface-white relative border-b border-border-soft overflow-hidden">
      {/* Mobile Full-Bleed Editorial Hero (< md): Clear Upper Visual + Lower Headline & Foot CTAs */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="md:hidden relative bg-surface-white overflow-hidden"
      >
        <div className="relative min-h-[max(60svh,530px)] sm:min-h-[560px] px-4 pt-56 pb-5 flex flex-col justify-end">
          {/* Edge-to-Edge Popping Visual Across Full Top Showcase */}
          <div
            onClick={() => (onViewResults ? onViewResults() : onExploreKpis())}
            className="absolute inset-0 overflow-hidden cursor-pointer"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`m-${currentSlide.id}`}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.03, y: -8 }}
                transition={{ duration: 0.42, ease: SMOOTH_EASE }}
                className="absolute inset-0"
              >
                <img
                  src={currentSlide.photo}
                  alt={`${currentSlide.title} — ${currentSlide.eyebrow}`}
                  className={`w-full h-full object-cover origin-center ${currentSlide.mobileFrameClass}`}
                />
              </motion.div>
            </AnimatePresence>

            {/* Subtle Top Edge & Smooth Bottom Mist Blend */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-surface-white/60 to-transparent pointer-events-none z-10"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[295px] sm:h-[305px] bg-gradient-to-t from-surface-white via-surface-white/95 via-55% to-transparent pointer-events-none z-10"
            />
          </div>

          {/* Lower Editorial Typography & Foot CTA Stack Overlapping Bottom Mist */}
          <div className="relative z-20 flex flex-col items-start gap-2.5 pointer-events-none">
            <div className="flex items-center gap-2 pointer-events-auto">
              <div className="flex items-center -space-x-2">
                {TOP_STUDENTS.map((item, idx) => {
                  const slideIndex = idx + 1;
                  const isSelected = activeIndex === slideIndex;
                  return (
                    <button
                      key={`m-top-av-${item.id}`}
                      type="button"
                      onClick={() => setActiveIndex(slideIndex)}
                      aria-label={`Highlight ${item.name} (${item.rank})`}
                      className={`relative w-6 h-6 rounded-full overflow-hidden ring-2 transition-transform cursor-pointer ${
                        isSelected
                          ? 'ring-royal-vivid scale-110 z-10'
                          : 'ring-surface-white'
                      }`}
                    >
                      <img
                        src={item.photo}
                        alt={item.name}
                        className="w-full h-full object-cover object-[50%_18%]"
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold leading-[1.4] tracking-normal shadow-xs transition-colors cursor-pointer ${
                  activeIndex === 0
                    ? 'bg-royal-primary text-surface-white'
                    : 'bg-ink-primary text-surface-white'
                }`}
              >
                <span className="font-bold text-amber-badge tabular-nums">142</span>
                <span>Top-1K Scholars</span>
              </button>
            </div>

            <h1 className="type-hero text-ink-primary drop-shadow-[0_1px_14px_rgba(255,255,255,0.96)]">
              Predict Top Ranks.
              <br />
              <span className="text-royal-primary">Empower Every Batch.</span>
            </h1>

            <p className="text-[15px] font-normal leading-[1.55] tracking-normal text-ink-secondary max-w-[330px]">
              OMR &amp; CBT telemetry with calibrated AIR forecasts in 18s.
            </p>

            {/* Comfortable Dual CTA Row Without Crowding Dots */}
            <div className="w-full pt-1.5 grid grid-cols-2 gap-2.5 pointer-events-auto">
              <button
                type="button"
                onClick={onExploreKpis}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-royal-vivid text-surface-white text-[14px] font-semibold leading-[1.4] tracking-normal shadow-[0_12px_26px_-8px_rgba(29,78,216,0.55)] cursor-pointer whitespace-nowrap"
              >
                <span>Explore Live KPIs</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  north_east
                </span>
              </button>
              <button
                type="button"
                onClick={onOpenReport}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-white border border-border-soft text-ink-primary text-[14px] font-semibold leading-[1.4] tracking-normal shadow-2xs cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px] text-royal-vivid" aria-hidden="true">
                  upload_file
                </span>
                <span>OMR CSV</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Laptop / Desktop Modern Unified Feathered Hero (>= md) */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="hidden md:block relative bg-surface-white min-h-[510px] lg:min-h-[545px]"
      >
        {/* Seamless Feathered Right-Side Stage: Classroom First -> Top Student Portraits Pop In/Out */}
        <div
          onClick={() => (onViewResults ? onViewResults() : onExploreKpis())}
          className={`absolute inset-y-0 right-0 overflow-hidden cursor-pointer transition-all duration-500 ${
            currentSlide.isGroupScene ? 'w-[64%] lg:w-[62%]' : 'w-[56%] lg:w-[54%]'
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`hero-slide-${currentSlide.id}`}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.03, y: -10 }}
              transition={{ duration: 0.45, ease: SMOOTH_EASE }}
              className="absolute inset-0"
            >
              <img
                src={currentSlide.photo}
                alt={`${currentSlide.title} — ${currentSlide.eyebrow}`}
                className={`w-full h-full object-cover ${
                  currentSlide.isGroupScene ? 'object-center' : 'object-[50%_18%]'
                }`}
              />
            </motion.div>
          </AnimatePresence>

          {/* Left feather fade seamlessly blending photo into pure white canvas */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-44 lg:w-64 bg-gradient-to-r from-surface-white via-surface-white/85 to-transparent pointer-events-none z-10"
          />
          {/* Top & Bottom subtle white edge blends */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-surface-white/75 to-transparent pointer-events-none z-10"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface-white via-surface-white/85 to-transparent pointer-events-none z-10"
          />

          {/* Seamless Integrated Caption */}
          <div className="absolute bottom-7 right-8 z-20 text-right pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={`caption-${currentSlide.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                className="flex flex-col items-end gap-0.5"
              >
                <span className="type-label-upper text-royal-vivid">
                  {currentSlide.eyebrow}
                </span>
                <span className="type-h4 text-ink-primary leading-tight">
                  {currentSlide.title}
                </span>
                <span className="text-[14px] font-medium text-ink-secondary tabular-nums">
                  {currentSlide.meta}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Left Foreground Content Column */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 py-12 lg:py-16 flex items-center justify-between pointer-events-none">
          <StaggerGrid
            stagger={0.07}
            delayChildren={0.02}
            className="max-w-2xl flex flex-col gap-5 pointer-events-auto"
          >
            {/* Overlapping Avatar Stack + Scholar Pill */}
            <StaggerItem y={14}>
              <div className="flex items-center gap-3 w-fit">
                <div className="flex items-center -space-x-2.5">
                  {TOP_STUDENTS.map((item, idx) => {
                    const slideIndex = idx + 1;
                    const isSelected = activeIndex === slideIndex;
                    return (
                      <button
                        key={`top-av-${item.id}`}
                        type="button"
                        onClick={() => setActiveIndex(slideIndex)}
                        aria-label={`Highlight ${item.name} (${item.rank})`}
                        className={`relative w-9 h-9 rounded-full overflow-hidden ring-2 transition-transform cursor-pointer ${
                          isSelected
                            ? 'ring-royal-vivid scale-110 z-10'
                            : 'ring-surface-white hover:scale-105'
                        }`}
                      >
                        <img
                          src={item.photo}
                          alt={item.name}
                          className="w-full h-full object-cover object-[50%_18%]"
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex(0)}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12px] font-semibold leading-[1.4] shadow-sm transition-colors cursor-pointer ${
                    activeIndex === 0
                      ? 'bg-royal-primary text-surface-white'
                      : 'bg-ink-primary text-surface-white hover:bg-royal-primary'
                  }`}
                >
                  <span className="font-bold text-amber-badge tabular-nums">142</span>
                  <span>Top-1K AIR Scholars</span>
                </button>
              </div>
            </StaggerItem>

            {/* Editorial Display Headline */}
            <StaggerItem y={18}>
              <h1 className="type-hero text-ink-primary text-balance">
                Predict Top Ranks.
                <br />
                <span className="text-royal-primary">Empower Every Batch.</span>
              </h1>
            </StaggerItem>

            {/* Concise Subtitle */}
            <StaggerItem y={16}>
              <p className="text-[15px] md:text-[16px] text-ink-secondary max-w-lg leading-[1.7] tracking-normal font-normal">
                Turn Sunday OMR &amp; CBT mock tests into calibrated rank forecasts, NCERT heatmaps,
                and automated WhatsApp parent briefings.
              </p>
            </StaggerItem>

            {/* Rounded Pill CTAs */}
            <StaggerItem y={14}>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  onClick={onExploreKpis}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-royal-vivid text-surface-white text-[14px] font-semibold leading-[1.4] tracking-normal hover:bg-royal-primary transition-colors shadow-[0_12px_28px_-8px_rgba(29,78,216,0.5)] cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Live KPIs</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    north_east
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  onClick={onOpenReport}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface-white/95 border border-border-soft text-ink-primary text-[14px] font-semibold leading-[1.4] tracking-normal hover:border-royal-vivid hover:text-royal-primary transition-colors shadow-xs cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-base text-royal-vivid" aria-hidden="true">
                    upload_file
                  </span>
                  <span>Test Sample OMR CSV</span>
                </motion.button>
              </div>
            </StaggerItem>

            {/* Clean Editorial Bottom Metrics Strip */}
            <StaggerItem y={14}>
              <div className="flex items-center gap-8 pt-6 mt-2 border-t border-border-soft/80 max-w-lg">
                <div className="flex flex-col">
                  <span className="type-stat text-ink-primary">
                    140+
                  </span>
                  <span className="text-[12px] font-medium leading-[1.4] text-ink-secondary">Partner centers</span>
                </div>

                <div className="h-9 w-px bg-border-soft" aria-hidden="true" />

                <div className="flex flex-col">
                  <span className="type-stat text-ink-primary">
                    18 sec
                  </span>
                  <span className="text-[12px] font-medium leading-[1.4] text-ink-secondary">OMR sync time</span>
                </div>

                <div className="h-9 w-px bg-border-soft" aria-hidden="true" />

                <div className="flex flex-col">
                  <span className="type-stat text-emerald-pos">
                    94.2%
                  </span>
                  <span className="text-[12px] font-medium leading-[1.4] text-ink-secondary">AIR accuracy</span>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};
