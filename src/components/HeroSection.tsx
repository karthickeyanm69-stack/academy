import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import academyHeroImg from '../assets/images/academy-hero.jpg';
import academyHeroWebp from '../assets/images/academy-hero.webp';
import aaravImg from '../assets/images/student-aarav.jpg';
import aaravWebp from '../assets/images/student-aarav.webp';
import ananyaImg from '../assets/images/student-ananya.jpg';
import ananyaWebp from '../assets/images/student-ananya.webp';
import kabirImg from '../assets/images/student-kabir.jpg';
import kabirWebp from '../assets/images/student-kabir.webp';
import meghnaImg from '../assets/images/student-meghna.jpg';
import meghnaWebp from '../assets/images/student-meghna.webp';
import { SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface HeroSectionProps {
  onEnquireNow: () => void;
  onExploreCourses: () => void;
  onViewResults?: () => void;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  meta: string;
  photo: string;
  webp: string;
  alt: string;
  mobileFrameClass: string;
  isGroupScene?: boolean;
}

const TOP_STUDENTS = [
  { id: 'aarav', name: 'JEE Coaching Student', rank: 'JEE Coaching', photo: aaravImg, webp: aaravWebp },
  { id: 'ananya', name: 'NEET Coaching Student', rank: 'NEET UG', photo: ananyaImg, webp: ananyaWebp },
  { id: 'kabir', name: 'Crash Course Student', rank: 'Crash Course', photo: kabirImg, webp: kabirWebp },
  { id: 'meghna', name: 'Academic Tuition Student', rank: 'Academic Tuition', photo: meghnaImg, webp: meghnaWebp },
];

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'academy-hall',
    eyebrow: 'VEL ACADEMY · 25+ YEARS',
    title: 'Classroom & Study Excellence',
    meta: 'JEE · NEET · Crash Courses · Tuitions',
    photo: academyHeroImg,
    webp: academyHeroWebp,
    alt: 'Students studying together in a Vel Academy classroom for JEE, NEET and board exams',
    mobileFrameClass: 'object-[55%_center] scale-[1.38] -translate-y-[16%]',
    isGroupScene: true,
  },
  {
    id: 'aarav',
    eyebrow: 'JEE COACHING',
    title: 'JEE Main & Advanced',
    meta: 'Physics · Chemistry · Mathematics',
    photo: aaravImg,
    webp: aaravWebp,
    alt: 'Engineering aspirant preparing for JEE Main and Advanced at Vel Academy',
    mobileFrameClass: 'object-[50%_18%] scale-[1.24] -translate-y-[10.5%]',
  },
  {
    id: 'ananya',
    eyebrow: 'NEET UG COACHING',
    title: 'Medical Entrance Prep',
    meta: 'Physics · Chemistry · Botany & Zoology',
    photo: ananyaImg,
    webp: ananyaWebp,
    alt: 'Medical aspirant preparing for NEET UG at Vel Academy',
    mobileFrameClass: 'object-[50%_18%] scale-[1.30] -translate-y-[14%]',
  },
  {
    id: 'kabir',
    eyebrow: 'INTENSIVE REVISION',
    title: 'JEE & NEET Crash Courses',
    meta: '5-Phase Revision & Mock Tests',
    photo: kabirImg,
    webp: kabirWebp,
    alt: 'Student solving entrance mock questions during Vel Academy crash course revision',
    mobileFrameClass: 'object-[50%_18%] scale-[1.20] -translate-y-[7%]',
  },
  {
    id: 'meghna',
    eyebrow: 'STRONG FOUNDATIONS',
    title: 'Academic Tuitions',
    meta: 'School · Higher Secondary · Boards',
    photo: meghnaImg,
    webp: meghnaWebp,
    alt: 'Student strengthening academic tuition fundamentals at Vel Academy',
    mobileFrameClass: 'object-[50%_18%] scale-[1.25] -translate-y-[11%]',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onEnquireNow,
  onExploreCourses,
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
        <div className="relative min-h-[max(60svh,520px)] sm:min-h-[560px] px-4 pt-60 pb-5 flex flex-col justify-end">
          {/* Edge-to-Edge Popping Visual Across Full Top Showcase */}
          <div
            onClick={() => (onViewResults ? onViewResults() : onExploreCourses())}
            className="absolute inset-0 overflow-hidden cursor-pointer"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={`m-${currentSlide.id}`}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                className="absolute inset-0"
              >
                <picture className="block w-full h-full">
                  <source srcSet={currentSlide.webp} type="image/webp" />
                  <img
                    src={currentSlide.photo}
                    alt={currentSlide.alt}
                    decoding="async"
                    fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
                    className={`w-full h-full object-cover origin-center ${currentSlide.mobileFrameClass}`}
                  />
                </picture>
              </motion.div>
            </AnimatePresence>

            {/* Subtle Top Edge & Smooth Bottom Mist Blend */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-surface-white/60 to-transparent pointer-events-none z-10"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[270px] sm:h-[280px] bg-gradient-to-t from-surface-white via-surface-white/97 via-60% to-transparent pointer-events-none z-10"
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
                      <picture className="block w-full h-full">
                        <source srcSet={item.webp} type="image/webp" />
                        <img
                          src={item.photo}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-[50%_18%]"
                        />
                      </picture>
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
                <span className="font-bold text-amber-badge tabular-nums">25+ Years</span>
                <span>Excellence in Teaching</span>
              </button>
            </div>

            <h1 className="font-extrabold text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.03em] text-ink-primary drop-shadow-[0_1px_14px_rgba(255,255,255,0.96)]">
              <span className="inline-block">Your Ambition.</span>{' '}
              <span className="inline-block">Our Guidance.</span>
              <span className="block mt-0.5 text-royal-primary">Your Success.</span>
            </h1>

            {/* Comfortable Dual CTA Row Without Crowding Dots */}
            <div className="w-full pt-1.5 grid grid-cols-2 gap-2.5 pointer-events-auto">
              <button
                type="button"
                onClick={onEnquireNow}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-royal-vivid text-surface-white text-[14px] font-semibold leading-[1.4] tracking-normal shadow-[0_12px_26px_-8px_rgba(29,78,216,0.55)] cursor-pointer whitespace-nowrap"
              >
                <span>Enquire Now</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  north_east
                </span>
              </button>
              <button
                type="button"
                onClick={onExploreCourses}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-white border border-border-soft text-ink-primary text-[14px] font-semibold leading-[1.4] tracking-normal shadow-2xs cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px] text-royal-vivid" aria-hidden="true">
                  menu_book
                </span>
                <span>Explore Courses</span>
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
        {/* Seamless Feathered Right-Side Stage: Classroom First -> Student Portraits Pop In/Out */}
        <div
          onClick={() => (onViewResults ? onViewResults() : onExploreCourses())}
          className={`absolute inset-y-0 right-0 overflow-hidden cursor-pointer transition-all duration-500 ${
            currentSlide.isGroupScene ? 'w-[64%] lg:w-[62%]' : 'w-[56%] lg:w-[54%]'
          }`}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={`hero-slide-${currentSlide.id}`}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: SMOOTH_EASE }}
              className="absolute inset-0"
            >
              <picture className="block w-full h-full">
                <source srcSet={currentSlide.webp} type="image/webp" />
                <img
                  src={currentSlide.photo}
                  alt={currentSlide.alt}
                  decoding="async"
                  fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
                  className={`w-full h-full object-cover ${
                    currentSlide.isGroupScene ? 'object-center' : 'object-[50%_18%]'
                  }`}
                />
              </picture>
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
            <AnimatePresence initial={false}>
              <motion.div
                key={`caption-${currentSlide.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: SMOOTH_EASE }}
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

        {/* Left Foreground Content Column (headline widens cleanly onto light wall background; prose stays over pure white) */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 py-12 lg:py-16 flex items-center justify-between pointer-events-none">
          <StaggerGrid
            stagger={0.07}
            delayChildren={0.02}
            className="w-full max-w-[780px] flex flex-col gap-5 pointer-events-auto"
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
                      <picture className="block w-full h-full">
                        <source srcSet={item.webp} type="image/webp" />
                        <img
                          src={item.photo}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-[50%_18%]"
                        />
                      </picture>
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
                  <span className="font-bold text-amber-badge tabular-nums">25+ Years</span>
                  <span>of Excellence in Teaching</span>
                </button>
              </div>
            </StaggerItem>

            {/* Editorial 2-Line Asymmetric Display Headline flowing across white mist onto open photo wall */}
            <StaggerItem y={18}>
              <div className="mb-2 flex items-center gap-2.5">
                <span className="h-[1.5px] w-6 bg-royal-vivid/65 rounded-full" aria-hidden="true" />
                <p className="type-label-upper text-royal-vivid">
                  Empowering Minds. Shaping Futures.
                </p>
              </div>
              <h1 className="font-extrabold text-[28px] lg:text-[40px] xl:text-[50px] leading-[1.08] tracking-[-0.03em] text-ink-primary [text-shadow:0_2px_18px_rgba(255,255,255,0.94)]">
                <span className="block md:whitespace-nowrap">
                  Your Ambition. Our Guidance.
                </span>
                <span className="block mt-1 text-royal-primary">
                  Your Success.
                </span>
              </h1>
            </StaggerItem>

            {/* Concise Subtitle (kept safely over left white feather zone) */}
            <StaggerItem y={16}>
              <p className="text-[14.5px] lg:text-[16px] text-ink-secondary max-w-[380px] lg:max-w-[500px] leading-[1.68] tracking-normal font-normal">
                More than a coaching centre — Vel Academy unites{' '}
                <strong className="font-semibold text-ink-primary">
                  25+ years of teaching legacy
                </strong>{' '}
                with focused JEE, NEET, intensive crash courses and academic tuition programmes.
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
                  onClick={onEnquireNow}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-royal-vivid text-surface-white text-[14px] font-semibold leading-[1.4] tracking-normal hover:bg-royal-primary transition-colors shadow-[0_12px_28px_-8px_rgba(29,78,216,0.5)] cursor-pointer whitespace-nowrap"
                >
                  <span>Admissions Open – Enquire Now</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    north_east
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  onClick={onExploreCourses}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface-white/95 border border-border-soft text-ink-primary text-[14px] font-semibold leading-[1.4] tracking-normal hover:border-royal-vivid hover:text-royal-primary transition-colors shadow-xs cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-base text-royal-vivid" aria-hidden="true">
                    menu_book
                  </span>
                  <span>Explore Our Courses</span>
                </motion.button>
              </div>
            </StaggerItem>

            {/* Clean Editorial Bottom Trust Indicators */}
            <StaggerItem y={14}>
              <div className="flex items-center gap-4 lg:gap-7 pt-5 lg:pt-6 mt-1 lg:mt-2 border-t border-border-soft/80 max-w-[390px] lg:max-w-[520px]">
                <div className="flex flex-col">
                  <span className="type-stat !text-[22px] lg:!text-[30px] text-ink-primary">
                    25+ Years
                  </span>
                  <span className="text-[11px] lg:text-[12px] font-medium leading-[1.35] text-ink-secondary">
                    Excellence in Teaching
                  </span>
                </div>

                <div className="h-8 lg:h-9 w-px bg-border-soft shrink-0" aria-hidden="true" />

                <div className="flex flex-col">
                  <span className="type-stat !text-[22px] lg:!text-[30px] text-royal-primary">
                    JEE &amp; NEET
                  </span>
                  <span className="text-[11px] lg:text-[12px] font-medium leading-[1.35] text-ink-secondary">
                    Focused Preparation
                  </span>
                </div>

                <div className="h-8 lg:h-9 w-px bg-border-soft shrink-0" aria-hidden="true" />

                <div className="flex flex-col">
                  <span className="type-stat !text-[22px] lg:!text-[30px] text-emerald-pos">
                    Student First
                  </span>
                  <span className="text-[11px] lg:text-[12px] font-medium leading-[1.35] text-ink-secondary">
                    Concept-Based Approach
                  </span>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};
