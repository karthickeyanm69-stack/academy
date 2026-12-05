import React from 'react';
import { motion } from 'motion/react';
import academyHeroImg from '../assets/images/academy-hero.jpg';
import academyHeroWebp from '../assets/images/academy-hero.webp';
import { useTakshila } from '../context/TakshilaContext';
import { PageRoute } from '../router';
import type { CohortId } from '../types/takshila';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface AdmissionBannerProps {
  onNavigate: (route: PageRoute) => void;
}

export const AdmissionBanner: React.FC<AdmissionBannerProps> = ({ onNavigate }) => {
  return (
    <section id="admission-cta" className="py-10 md:py-16 bg-surface-white overflow-x-clip">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal y={20} scale={0.99}>
          <div className="relative overflow-hidden rounded-3xl border border-[#1E3A8A]/20 bg-[#0F172A] shadow-[0_24px_60px_-24px_rgba(15,23,42,0.45)]">
            {/* Ambient Classroom Backdrop + Deep Royal Overlay */}
            <picture className="pointer-events-none">
              <source srcSet={academyHeroWebp} type="image/webp" />
              <img
                src={academyHeroImg}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-15 scale-105 pointer-events-none"
              />
            </picture>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#1E3A8A]/90 to-[#1D4ED8]/85 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.09),transparent_45%),radial-gradient(circle_at_85%_85%,rgba(59,130,246,0.28),transparent_48%)] pointer-events-none"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none"
            />

            <div className="relative z-10 p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Left Narrative Column: Glides from Left */}
              <Reveal x={-42} y={8} duration={0.58} className="lg:col-span-7 flex flex-col items-start gap-3.5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-amber-badge text-[11px] font-bold uppercase tracking-[0.8px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-badge animate-pulse" />
                  <span>Admissions Open · Upcoming Batches</span>
                </div>

                <h2 className="text-[26px] sm:text-[32px] lg:text-[36px] font-extrabold tracking-[-0.6px] leading-[1.15] text-white max-w-[560px]">
                  Big Dreams Begin with the Right Preparation.
                </h2>

                <p className="text-[14.5px] sm:text-[15.5px] font-normal leading-[1.65] text-white/80 max-w-[540px]">
                  Join a learning community built on over 25 years of teaching excellence across
                  JEE, NEET, intensive crash courses and academic tuitions.
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {['25+ Years Legacy', 'JEE & NEET Focus', 'Academic Tuitions'].map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[12px] font-semibold text-white/95"
                    >
                      <span
                        className="material-symbols-outlined text-[14px] text-amber-badge"
                        aria-hidden="true"
                      >
                        verified
                      </span>
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Right Frosted Action Card: Glides from Right */}
              <Reveal x={42} y={8} delay={0.08} duration={0.58} className="lg:col-span-5">
                <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.5)] flex flex-col gap-3">
                  <div className="pb-1">
                    <div className="text-[14px] font-bold text-white">
                      Begin Your Admission Enquiry
                    </div>
                    <div className="text-[12.5px] text-white/75 mt-0.5">
                      Receive programme details and batch guidance from our team.
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onNavigate('/admissions')}
                    className="w-full px-5 py-3 rounded-full bg-white hover:bg-[#EEF2FF] text-royal-primary text-[14px] font-bold shadow-md transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span>Enquire Now</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      north_east
                    </span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onNavigate('/admissions')}
                    className="w-full px-5 py-3 rounded-full bg-[#0F172A]/65 hover:bg-[#0F172A]/90 text-white border border-white/25 text-[13.5px] font-semibold transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span>Talk to Our Academic Counsellor</span>
                    <span className="material-symbols-outlined text-[18px] text-amber-badge" aria-hidden="true">
                      support_agent
                    </span>
                  </motion.button>

                  <div className="pt-1 flex items-center gap-1.5 text-[11.5px] text-white/75">
                    <span className="material-symbols-outlined text-[14px] text-emerald-400" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Guided programme selection · Open for parents &amp; students</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

interface CtaBannerAndFooterProps {
  showBanner?: boolean;
  onScheduleAudit: (email: string) => void;
  onOpenDemo: (source: string) => void;
  onSelectExamTrack: (cohort: CohortId) => void;
  onNavigate: (route: PageRoute) => void;
}

export const CtaBannerAndFooter: React.FC<CtaBannerAndFooterProps> = ({
  showBanner = true,
  onOpenDemo,
  onSelectExamTrack,
  onNavigate,
}) => {
  const { user } = useTakshila();

  return (
    <>
      {showBanner && <AdmissionBanner onNavigate={onNavigate} />}

      <footer className="pt-10 pb-24 lg:py-12 hero-wash border-t border-border-soft overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <StaggerGrid
            stagger={0.05}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-border-hairline"
          >
            <StaggerItem y={12} className="col-span-2 md:col-span-1 flex flex-col gap-2.5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="flex items-center gap-2.5 w-fit cursor-pointer"
              >
                <div className="w-8 h-8 rounded-DEFAULT bg-royal-primary flex items-center justify-center text-surface-white">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-base"
                    aria-hidden="true"
                  >
                    school
                  </span>
                </div>
                <span className="text-[16px] font-extrabold tracking-tight text-ink-primary uppercase">
                  VEL ACADEMY
                </span>
              </a>
              <div className="text-[11px] font-bold text-royal-vivid uppercase tracking-[0.7px]">
                25+ YEARS OF EXCELLENCE IN TEACHING
              </div>
              <div className="text-[13.5px] font-bold text-ink-primary">
                Empowering Minds. Shaping Futures.
              </div>
              <p className="text-[12.5px] font-semibold text-royal-primary">
                JEE • NEET • Crash Courses • Academic Tuitions
              </p>
            </StaggerItem>

            <StaggerItem y={12} className="flex flex-col gap-2">
              <span className="text-[13px] font-bold text-ink-primary mb-1">Quick Links</span>
              {[
                { label: 'Home', route: '/' as PageRoute },
                { label: 'About Us', route: '/about-us' as PageRoute },
                { label: 'Testimonials', route: '/testimonials' as PageRoute },
                { label: 'Learning Hub (Blog)', route: '/blog' as PageRoute },
                { label: 'FAQs', route: '/faq' as PageRoute },
                { label: 'Admissions & Contact', route: '/admissions' as PageRoute },
                ...(user ? [{ label: 'Member Resources', route: '/resources' as PageRoute }] : []),
              ].map((item) => (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.route);
                  }}
                  className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </StaggerItem>

            <StaggerItem y={12} className="flex flex-col gap-2">
              <span className="text-[13px] font-bold text-ink-primary mb-1">Our Programmes</span>
              <a
                href="/courses/jee-coaching"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectExamTrack('jee-main');
                  onNavigate('/courses/jee-coaching');
                }}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                JEE Coaching
              </a>
              <a
                href="/courses/neet-coaching"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectExamTrack('neet');
                  onNavigate('/courses/neet-coaching');
                }}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                NEET Coaching
              </a>
              <a
                href="/courses/jee-crash-course"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/courses/jee-crash-course');
                }}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                JEE Crash Course 2027
              </a>
              <a
                href="/courses/neet-crash-course"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/courses/neet-crash-course');
                }}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                NEET Crash Course 2027
              </a>
              <a
                href="/courses/academic-tuitions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/courses/academic-tuitions');
                }}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                Academic Tuitions
              </a>
            </StaggerItem>

            <StaggerItem y={12} className="flex flex-col gap-2">
              <span className="text-[13px] font-bold text-ink-primary mb-1">Admissions &amp; Contact</span>
              <a
                href="/admissions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/admissions');
                }}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                Admissions &amp; Enquiry Form
              </a>
              <button
                type="button"
                onClick={() => onOpenDemo('Vel Academy Admission Enquiry')}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                Request Callback
              </button>
              <a
                href="/admissions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/admissions');
                }}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                Talk to Academic Counsellor
              </a>
              {user && (
                <a
                  href="/console"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/console');
                  }}
                  className="text-left text-[13px] text-royal-vivid font-semibold hover:text-royal-primary cursor-pointer transition-colors"
                >
                  Open Academy Console
                </a>
              )}
            </StaggerItem>
          </StaggerGrid>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-ink-secondary">
            <span>Copyright © 2026 Vel Academy. All Rights Reserved.</span>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy-policy');
                }}
                className="hover:text-royal-primary cursor-pointer"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms-and-conditions');
                }}
                className="hover:text-royal-primary cursor-pointer"
              >
                Terms &amp; Conditions
              </a>
              <a
                href="/refund-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/refund-policy');
                }}
                className="hover:text-royal-primary cursor-pointer"
              >
                Fee &amp; Refund Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
